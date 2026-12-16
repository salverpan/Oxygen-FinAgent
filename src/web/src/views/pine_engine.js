// PineTS-powered Pine Script adapter for O2 SuperChart.
// Primary engine: PineTS (AGPL-3.0, https://github.com/LuxAlgo/PineTS).
// Legacy local interpreter is kept only as a synchronous fallback/placeholder.
import { PineTS, Indicator } from 'pinets'
import { executePineScript as executePineScriptLocal } from './tradingview_engine.js'

export const PINE_ENGINE_INFO = {
  name: 'PineTS',
  version: '0.13.1',
  license: 'AGPL-3.0-only',
}

const CACHE_LIMIT = 64
const INTERVAL_MS = {
  '5m': 5 * 60 * 1000,
  '15m': 15 * 60 * 1000,
  '60m': 60 * 60 * 1000,
  '1d': 24 * 60 * 60 * 1000,
  '1w': 7 * 24 * 60 * 60 * 1000,
  '1M': 30 * 24 * 60 * 60 * 1000,
}
const PINE_TIMEFRAME = {
  '5m': '5m',
  '15m': '15m',
  '60m': '1h',
  '1d': '1d',
  '1w': '1w',
  '1M': '1M',
}
const DEFAULT_PLOT_COLORS = ['#2962ff', '#f59e0b', '#6d28d9', '#089981', '#f23645', '#06b6d4', '#ec4899']

const resultCache = new Map()
const inFlight = new Map()
const barsVersionMap = new WeakMap()
let barsVersionSeq = 0

function barsVersion(bars) {
  if (!bars || typeof bars !== 'object') return 0
  let id = barsVersionMap.get(bars)
  if (!id) { id = ++barsVersionSeq; barsVersionMap.set(bars, id) }
  return id
}

function stableOverrides(overrides) {
  if (!overrides || typeof overrides !== 'object') return ''
  const keys = Object.keys(overrides).sort()
  const out = {}
  for (const k of keys) out[k] = overrides[k]
  try { return JSON.stringify(out) } catch (_e) { return String(keys.length) }
}

export function pineEngineKey(code, bars, overrides = {}, opts = {}) {
  const arr = Array.isArray(bars) ? bars : []
  const first = arr[0] || null
  const last = arr[arr.length - 1] || null
  return [
    barsVersion(arr), arr.length,
    first ? first.time : '', last ? last.time : '', last ? last.close : '',
    opts.timeframe || '', opts.symbol || opts.secid || '', opts.lang || '',
    String(code || ''), stableOverrides(overrides),
  ].join('|')
}

function engineText(opts, zh, en) {
  return opts && opts.lang === 'en' ? en : zh
}

function pruneCache() {
  while (resultCache.size > CACHE_LIMIT) {
    const oldest = resultCache.keys().next().value
    resultCache.delete(oldest)
  }
}

function parseBarTimeMs(t) {
  if (typeof t === 'number' && Number.isFinite(t)) return t
  const s = String(t == null ? '' : t).trim()
  if (!s) return NaN
  const m = s.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2}))?)?/)
  if (m) return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), Number(m[4] || 0), Number(m[5] || 0), Number(m[6] || 0))
  const parsed = Date.parse(s)
  return Number.isFinite(parsed) ? parsed : NaN
}

function formatTimeMs(ms) {
  const d = new Date(Number(ms))
  if (Number.isNaN(d.getTime())) return '--'
  const p2 = (n) => String(n).padStart(2, '0')
  return `${d.getUTCFullYear()}-${p2(d.getUTCMonth() + 1)}-${p2(d.getUTCDate())} ${p2(d.getUTCHours())}:${p2(d.getUTCMinutes())}`
}

function barsToCandles(bars, timeframe) {
  const step = INTERVAL_MS[timeframe] || INTERVAL_MS['1d']
  const times = bars.map((b) => parseBarTimeMs(b && b.time))
  const out = new Array(bars.length)
  for (let i = 0; i < bars.length; i++) {
    const b = bars[i] || {}
    let ot = times[i]
    if (!Number.isFinite(ot)) ot = i > 0 && Number.isFinite(times[i - 1]) ? times[i - 1] + step : Date.UTC(2020, 0, 1) + i * step
    let ct = (i + 1 < times.length && Number.isFinite(times[i + 1]) && times[i + 1] > ot) ? times[i + 1] - 1 : ot + step - 1
    if (!(ct > ot)) ct = ot + step - 1
    out[i] = {
      open: Number(b.open) || 0,
      high: Number(b.high) || 0,
      low: Number(b.low) || 0,
      close: Number(b.close) || 0,
      volume: Number(b.volume) || 0,
      openTime: ot,
      closeTime: ct,
    }
  }
  return out
}

function parseDeclMeta(code) {
  const txt = String(code || '')
  const isStrategy = /(^|\n)\s*strategy\s*\(/.test(txt)
  const titleM = txt.match(/(?:^|\n)\s*(?:indicator|strategy)\s*\(\s*["']([^"']*)["']/)
  const overlayM = txt.match(/\boverlay\s*=\s*(true|false)\b/)
  return {
    title: (titleM && titleM[1]) || 'Pine Script',
    overlay: overlayM ? overlayM[1] === 'true' : false,
    isStrategy,
  }
}

function normalizeColor(raw, fallback = '#2962ff') {
  if (raw == null) return fallback
  let s = String(raw).trim()
  if (!s) return fallback
  // PineTS may store colors as #RRGGBB, #RRGGBBAA, rgb(), or rgba()
  if (/^[0-9a-fA-F]{6}$/.test(s)) return '#' + s
  if (/^[0-9a-fA-F]{8}$/.test(s)) return '#' + s
  if (/^#[0-9a-fA-F]{3,8}$/.test(s)) return s
  if (/^rgba?\(/i.test(s)) return s
  return fallback
}

function mapInputKind(type) {
  const t = String(type || '').toLowerCase()
  if (t === 'int' || t === 'float' || t === 'price') return t === 'int' ? 'int' : 'float'
  if (t === 'bool') return 'bool'
  if (t === 'source') return 'source'
  if (t === 'color') return 'color'
  if (t === 'string' || t === 'text_area') return 'string'
  if (t === 'time' || t === 'session' || t === 'symbol' || t === 'timeframe' || t === 'enum') return 'string'
  return 'string'
}

function coerceInputValue(value, type) {
  const t = String(type || '').toLowerCase()
  if (t === 'int') { const n = Number(value); return Number.isFinite(n) ? Math.trunc(n) : value }
  if (t === 'float' || t === 'price') { const n = Number(value); return Number.isFinite(n) ? n : value }
  if (t === 'bool') return value === true || value === 'true' || value === 1 || value === '1'
  return value
}

function inputAliases(m) {
  return [m.varId, m.title, m.name, m.id].filter((x) => x != null && x !== '')
}

function pickOverride(overrides, m) {
  if (!overrides || typeof overrides !== 'object') return { found: false, value: undefined }
  for (const a of inputAliases(m)) {
    if (Object.prototype.hasOwnProperty.call(overrides, a) && overrides[a] !== '' && overrides[a] != null) {
      return { found: true, value: overrides[a] }
    }
  }
  return { found: false, value: undefined }
}

function buildInputsMeta(metaList, overrides) {
  const out = []
  for (const m of metaList || []) {
    const key = m.varId || m.title || m.name || m.id
    const picked = pickOverride(overrides, m)
    const value = coerceInputValue(picked.found ? picked.value : m.defval, m.type)
    out.push({
      key,
      id: m.id || '',
      varId: m.varId || '',
      title: m.title || m.name || key,
      name: m.name || key,
      defVal: m.defval,
      value,
      kind: mapInputKind(m.type),
      pineType: m.type || '',
      options: Array.isArray(m.options) ? m.options.slice() : null,
      min: m.minval,
      max: m.maxval,
      step: m.step,
      group: m.group || '',
    })
  }
  return out
}

function buildRuntimeOverrides(metaList, overrides) {
  const out = {}
  for (const m of metaList || []) {
    const picked = pickOverride(overrides, m)
    if (!picked.found) continue
    const val = coerceInputValue(picked.value, m.type)
    // Use the canonical input id/key so PineTS resolveInput always matches.
    const key = m.id || m.varId || m.title || m.name
    if (key != null) out[key] = val
    if (m.varId) out[m.varId] = val
    if (m.title) out[m.title] = val
  }
  return out
}

function safeInputsMeta(script) {
  try {
    const list = script.getInputsMeta ? script.getInputsMeta() : null
    return Array.isArray(list) ? list : []
  } catch (_e) { return [] }
}

// Synchronous metadata scan for settings UI. Never runs the script.
export function getPineInputsMeta(code, overrides = {}) {
  try {
    const source = String(code || '')
    if (!source.trim()) return []
    const probe = new Indicator(source, {})
    const list = safeInputsMeta(probe)
    if (list.length) return buildInputsMeta(list, overrides)
  } catch (_e) {}
  try {
    const legacy = executePineScriptLocal(String(code || ''), [], overrides || {})
    return (legacy.inputs || []).map((x) => ({
      key: x.key, id: x.key, varId: x.key, title: x.title, name: x.key,
      defVal: x.defVal, value: x.value, kind: x.kind || 'int', pineType: x.kind || 'int',
      options: null, min: undefined, max: undefined, step: undefined, group: '',
    }))
  } catch (_e) { return [] }
}

function seriesFromData(data, times, timeToIndex, length) {
  const arr = new Array(length).fill(null)
  if (!Array.isArray(data) || !data.length) return arr
  let matched = 0
  for (const pt of data) {
    if (!pt) continue
    const idx = timeToIndex.has(pt.time) ? timeToIndex.get(pt.time) : -1
    if (idx >= 0) { arr[idx] = pt.value; matched++ }
  }
  if (!matched && data.length === length) {
    for (let i = 0; i < length; i++) arr[i] = data[i] ? data[i].value : null
  }
  return arr
}

function lastFinite(arr) {
  for (let i = arr.length - 1; i >= 0; i--) {
    if (arr[i] != null && Number.isFinite(Number(arr[i]))) return Number(arr[i])
  }
  return null
}

function normalizeLocation(loc) {
  const s = String(loc || 'AboveBar').toLowerCase()
  if (s.includes('below')) return 'location.belowbar'
  if (s.includes('above')) return 'location.abovebar'
  if (s.includes('top')) return 'location.top'
  if (s.includes('bottom')) return 'location.bottom'
  if (s.includes('absolute')) return 'location.absolute'
  return 'location.abovebar'
}

function normalizeShape(shape) {
  const s = String(shape || 'shape_triangle_up').toLowerCase()
  if (s.includes('triangle') && s.includes('down')) return 'shape.triangledown'
  if (s.includes('triangle')) return 'shape.triangleup'
  if (s.includes('circle')) return 'shape.circle'
  if (s.includes('diamond')) return 'shape.diamond'
  if (s.includes('square')) return 'shape.square'
  if (s.includes('xcross') || s.includes('cross')) return 'shape.xcross'
  if (s.includes('arrow') && s.includes('down')) return 'shape.arrowdown'
  if (s.includes('arrow')) return 'shape.arrowup'
  if (s.includes('flag')) return 'shape.flag'
  if (s.includes('label') && s.includes('down')) return 'shape.labeldown'
  if (s.includes('label')) return 'shape.labelup'
  return 'shape.triangleup'
}

function truthy(v) {
  if (v == null) return false
  if (typeof v === 'number') return v !== 0 && Number.isFinite(v)
  if (typeof v === 'boolean') return v
  if (typeof v === 'string') return v.length > 0 && v !== 'false' && v !== '0'
  return !!v
}

function buildPlotsAndShapes(ctx, bars, candles) {
  const length = bars.length
  const times = candles.map((c) => c.openTime)
  const timeToIndex = new Map()
  for (let i = 0; i < times.length; i++) timeToIndex.set(times[i], i)
  const plots = []
  const hlines = []
  const shapes = []
  let invalidPlots = 0
  const rawPlots = ctx && ctx.plots && typeof ctx.plots === 'object' ? ctx.plots : {}
  for (const [key, plot] of Object.entries(rawPlots)) {
    if (!plot || key.startsWith('__')) continue
    const options = plot.options || {}
    const style = String(options.style || 'plot').toLowerCase()
    const title = plot.title || key
    if (style === 'shape' || style === 'plotshape' || style === 'char') {
      const vals = seriesFromData(plot.data, times, timeToIndex, length)
      const cond = vals.map((v) => truthy(v))
      shapes.push({
        title,
        cond,
        style: normalizeShape(options.shape || options.style),
        location: normalizeLocation(options.location),
        color: normalizeColor(options.color, '#089981'),
        text: options.text != null ? String(options.text) : '',
      })
      continue
    }
    if (style === 'hline' || style === 'horizontal_line') {
      const vals = seriesFromData(plot.data, times, timeToIndex, length)
      const price = lastFinite(vals)
      if (price != null) hlines.push({ title, price, color: normalizeColor(options.color, '#787b86') })
      continue
    }
    if (style === 'background' || style === 'bgcolor' || style === 'barcolor' || style === 'fill' ||
      style === 'label' || style === 'table' || style === 'linefill' || style === 'candle' || style === 'plotcandle' ||
      style === 'bar' || style === 'plotbar' || style.startsWith('drawing_')) continue
    const raw = seriesFromData(plot.data, times, timeToIndex, length)
    // PineTS returns `undefined` values when a plot receives an invalid type (e.g. an un-unpacked tuple).
    if (raw.length && raw.every((v) => v === undefined)) { invalidPlots++; continue }
    const nums = raw.map((v) => {
      if (typeof v === 'number' && Number.isFinite(v)) return v
      if (typeof v === 'boolean') return v ? 1 : 0
      if (v == null || v === '') return null
      const n = Number(v)
      return Number.isFinite(n) ? n : null
    })
    const hasNumericSlot = raw.some((v) => typeof v === 'number')
    if (!nums.some((v) => v != null) && !hasNumericSlot) continue
    let perPointColor = null
    if (Array.isArray(plot.data)) {
      for (const pt of plot.data) {
        if (pt && pt.options && pt.options.color) { perPointColor = pt.options.color; break }
      }
    }
    const color = normalizeColor(perPointColor || options.color, DEFAULT_PLOT_COLORS[plots.length % DEFAULT_PLOT_COLORS.length])
    const width = Number(options.linewidth || options.lineWidth || 1.4) || 1.4
    plots.push({ title, series: nums, color, width })
  }
  return { plots, hlines, shapes, invalidPlots }
}

function barTimeAt(bars, idx, fallbackMs) {
  if (Number.isInteger(idx) && idx >= 0 && idx < bars.length && bars[idx]) return String(bars[idx].time)
  if (fallbackMs != null && Number.isFinite(Number(fallbackMs))) return formatTimeMs(fallbackMs)
  return '--'
}

function buildStrategyStats(strategyState, bars) {
  if (!strategyState) return null
  const closed = Array.isArray(strategyState.closedtrades) ? strategyState.closedtrades : []
  const open = Array.isArray(strategyState.opentrades) ? strategyState.opentrades : []
  const cfg = strategyState.config || {}
  const initCapRaw = Number(strategyState.initial_capital != null ? strategyState.initial_capital : cfg.initial_capital)
  const initCap = Number.isFinite(initCapRaw) && initCapRaw > 0 ? initCapRaw : 100000
  const netProfit = Number(strategyState.netprofit)
  const grossProfit = Number(strategyState.grossprofit)
  const grossLoss = Number(strategyState.grossloss)
  const winTrades = Number.isFinite(Number(strategyState.wintrades)) ? Number(strategyState.wintrades) : closed.filter((t) => Number(t.profit) > 0).length
  const lossTrades = Number.isFinite(Number(strategyState.losstrades)) ? Number(strategyState.losstrades) : closed.filter((t) => Number(t.profit) < 0).length
  const netPct = Number.isFinite(netProfit) ? (netProfit / initCap) * 100 : 0
  const winRate = closed.length ? (winTrades / closed.length) * 100 : 0
  const gp = Number.isFinite(grossProfit) ? grossProfit : 0
  const gl = Math.abs(Number.isFinite(grossLoss) ? grossLoss : 0)
  const profitFactor = gl > 0 ? gp / gl : (gp > 0 ? 99.99 : 0)
  let maxDDPct = Number(strategyState.max_drawdown_percent_value)
  if (!Number.isFinite(maxDDPct)) maxDDPct = initCap > 0 ? (Math.abs(Number(strategyState.max_drawdown) || 0) / initCap) * 100 : 0
  const trades = closed.slice(-8).reverse().map((tr) => {
    const size = Number(tr.size) || 0
    const side = size < 0 ? 'short' : 'long'
    const entryPx = Number(tr.entry_price)
    const exitPx = Number(tr.exit_price)
    let retPct = 0
    if (Number.isFinite(entryPx) && entryPx !== 0 && Number.isFinite(exitPx)) {
      retPct = side === 'long' ? ((exitPx - entryPx) / entryPx) * 100 : ((entryPx - exitPx) / entryPx) * 100
    }
    return {
      side,
      entryId: tr.entry_id || '',
      exitId: tr.exit_id || '',
      entryTime: barTimeAt(bars, tr.entry_bar_index, tr.entry_time),
      exitTime: barTimeAt(bars, tr.exit_bar_index, tr.exit_time),
      entryPx,
      exitPx,
      retPct,
      profit: Number.isFinite(Number(tr.profit)) ? Number(tr.profit) : null,
      status: tr.status || 'closed',
    }
  })
  return {
    netPct,
    winRate,
    profitFactor,
    maxDDPct,
    count: closed.length,
    trades,
    netProfit: Number.isFinite(netProfit) ? netProfit : 0,
    grossProfit: gp,
    grossLoss: gl,
    initialCapital: initCap,
    winTrades,
    lossTrades,
    openTrades: open.length,
  }
}

// Strategy templates that only plot B/S markers (no explicit strategy.entry/exit calls)
// are backtested synthetically from the first two plotshape series, matching the old behavior.
function buildShapeStats(shapes, bars) {
  if (!Array.isArray(shapes) || shapes.length < 2) return null
  const buys = shapes[0] && shapes[0].cond ? shapes[0].cond : []
  const sells = shapes[1] && shapes[1].cond ? shapes[1].cond : []
  const n = bars.length
  if (!n) return null
  let pos = null, eq = 100, pk = 100, dd = 0
  let wins = 0, losses = 0, gpPct = 0, glPct = 0
  const trades = []
  for (let i = 0; i < n; i++) {
    if (!pos && buys[i]) {
      pos = { entryPx: Number(bars[i].close), entryTime: bars[i].time, entryBar: i }
    } else if (pos && (sells[i] || i === n - 1)) {
      const exitPx = Number(bars[i].close)
      const r = (exitPx - pos.entryPx) / Math.max(1e-9, Math.abs(pos.entryPx))
      const retPct = r * 100
      if (retPct > 0) { wins++; gpPct += retPct } else { losses++; glPct += Math.abs(retPct) }
      eq *= (1 + r); pk = Math.max(pk, eq); dd = Math.min(dd, (eq - pk) / pk)
      trades.push({
        side: 'long', entryId: 'Long', exitId: 'Exit',
        entryTime: String(pos.entryTime), exitTime: String(bars[i].time),
        entryBar: pos.entryBar, exitBar: i,
        entryPx: pos.entryPx, exitPx, retPct, profit: null, status: 'closed',
      })
      pos = null
    }
  }
  if (!trades.length) return null
  return {
    netPct: eq - 100,
    winRate: (wins / trades.length) * 100,
    profitFactor: glPct > 0 ? gpPct / glPct : (gpPct > 0 ? 99.99 : 0),
    maxDDPct: Math.abs(dd) * 100,
    count: trades.length,
    trades: trades.slice(-8).reverse(),
    netProfit: null,
    grossProfit: gpPct,
    grossLoss: glPct,
    initialCapital: 100,
    winTrades: wins,
    lossTrades: losses,
    openTrades: 0,
    synthetic: true,
  }
}

export async function executePineScriptPineTS(code, bars, overrides = {}, opts = {}) {
  const t0 = (typeof performance !== 'undefined' ? performance.now() : Date.now())
  const source = String(code || '')
  if (!source.trim()) throw new Error(engineText(opts, '请先输入 Pine 脚本代码', 'Enter Pine Script code first'))
  if (!Array.isArray(bars) || !bars.length) throw new Error(engineText(opts, '暂无 K 线数据，无法执行 Pine 脚本', 'No K-line data available to run the Pine script'))

  const timeframe = opts.timeframe || '1d'
  const candles = barsToCandles(bars, timeframe)
  const ticker = String(opts.symbol || opts.secid || 'O2')
  const tf = PINE_TIMEFRAME[timeframe] || '1d'

  const probe = new Indicator(source, {})
  const metaList = safeInputsMeta(probe)
  const runtimeOverrides = buildRuntimeOverrides(metaList, overrides || {})
  const script = Object.keys(runtimeOverrides).length ? new Indicator(source, runtimeOverrides) : probe

  const engine = new PineTS(candles, ticker, tf, candles.length)
  let ctx
  try {
    ctx = await engine.run(script)
  } catch (err) {
    const raw = String((err && err.message) || err || engineText(opts, 'PineTS 执行失败', 'PineTS execution failed'))
    const e = new Error(raw)
    e.cause = err
    throw e
  }

  const strategyState = ctx && ctx.strategy ? ctx.strategy : null
  const cfg = (strategyState && strategyState.config) || (ctx && ctx.indicator) || {}
  const parsed = parseDeclMeta(source)
  const isStrategy = !!strategyState || parsed.isStrategy
  const title = cfg.title || parsed.title || 'Pine Script'
  const overlay = cfg.overlay != null ? !!cfg.overlay : parsed.overlay
  const { plots, hlines, shapes, invalidPlots } = buildPlotsAndShapes(ctx, bars, candles)
  if (invalidPlots > 0 && plots.length === 0 && hlines.length === 0 && shapes.length === 0 &&
    /(^|\n)\s*(plot|plotshape|plotchar|plotarrow|hline)\s*\(/.test(source)) {
    throw new Error(engineText(opts, 'PineTS 未生成有效绘图输出（可能是元组未解包或参数类型不匹配）', 'PineTS produced no valid drawable output (check tuple unpacking and argument types)'))
  }
  const inputs = buildInputsMeta(metaList, overrides || {})
  let strategyStats = buildStrategyStats(strategyState, bars)
  const hasStrategyCalls = /\bstrategy\.(entry|order|exit|close|close_all|exit_all)\s*\(/.test(source)
  let syntheticStats = false
  if (isStrategy && !hasStrategyCalls && (!strategyStats || strategyStats.count === 0) && shapes.length >= 2) {
    const synthetic = buildShapeStats(shapes, bars)
    if (synthetic) { strategyStats = synthetic; syntheticStats = true }
  }
  const warnings = Array.isArray(ctx && ctx.warnings)
    ? ctx.warnings.slice(0, 20).map((w) => (w && typeof w === 'object') ? ({ message: String(w.message || ''), method: w.method || '', bar: w.bar }) : ({ message: String(w || ''), method: '', bar: null }))
    : []
  const elapsedMs = +(((typeof performance !== 'undefined' ? performance.now() : Date.now()) - t0)).toFixed(1)

  return {
    meta: {
      title,
      overlay,
      isStrategy,
      engine: 'pinets',
      engineVersion: PINE_ENGINE_INFO.version,
      degraded: false,
      warnings,
      execution: isStrategy
        ? (syntheticStats
          ? 'PineTS runtime + synthetic signal-pair stats (script has no strategy.entry/exit calls)'
          : 'PineTS broker emulator: TradingView-compatible order fills, stop/limit, commission, slippage, margin & pyramiding according to strategy() settings')
        : 'PineTS runtime: native Pine Script v5/v6 series semantics',
    },
    inputs,
    plots,
    hlines,
    shapes,
    strategyStats,
    warnings,
    elapsedMs,
  }
}

function makePendingResult(code) {
  const decl = parseDeclMeta(code)
  return {
    meta: {
      title: decl.title, overlay: decl.overlay, isStrategy: decl.isStrategy,
      engine: 'pinets', engineVersion: PINE_ENGINE_INFO.version,
      degraded: false, pending: true, warnings: [],
      execution: 'PineTS runtime is compiling/executing the script…',
    },
    inputs: [], plots: [], hlines: [], shapes: [], strategyStats: null, warnings: [], elapsedMs: 0,
  }
}

function makeErrorResult(code, err, fallbackErr, opts = {}) {
  const decl = parseDeclMeta(code)
  const primary = String((err && err.message) || err || engineText(opts, 'Pine Script 执行失败', 'Pine Script execution failed'))
  const fallbackMsg = fallbackErr ? String((fallbackErr && fallbackErr.message) || fallbackErr) : ''
  const message = fallbackMsg && fallbackMsg !== primary
    ? engineText(opts, `${primary}（本地降级解释器也无法执行：${fallbackMsg}）`, `${primary} (local fallback interpreter also failed: ${fallbackMsg})`)
    : primary
  return {
    meta: {
      title: decl.title, overlay: decl.overlay, isStrategy: decl.isStrategy,
      engine: 'pinets', engineVersion: PINE_ENGINE_INFO.version,
      degraded: false, error: message, warnings: [],
      execution: 'PineTS execution failed',
    },
    inputs: [], plots: [], hlines: [], shapes: [], strategyStats: null, warnings: [], elapsedMs: 0,
    error: message,
  }
}

// Synchronous placeholder while PineTS is still running (or if PineTS is unavailable).
export function getPineFallbackResult(code, bars, overrides = {}) {
  if (!Array.isArray(bars) || !bars.length) return makePendingResult(code)
  try {
    const legacy = executePineScriptLocal(String(code || ''), bars, overrides || {})
    legacy.meta = Object.assign({}, legacy.meta || {}, {
      engine: 'local-fallback', degraded: true, pending: true, warnings: [],
    })
    legacy.degraded = true
    return legacy
  } catch (_e) {
    return makePendingResult(code)
  }
}

export function getCachedPineResult(code, bars, overrides = {}, opts = {}) {
  return resultCache.get(pineEngineKey(code, bars, overrides, opts)) || null
}

export function isPinePending(code, bars, overrides = {}, opts = {}) {
  return inFlight.has(pineEngineKey(code, bars, overrides, opts))
}

// Returns cached result if ready; otherwise schedules PineTS execution and returns null.
// onReady is invoked once the result lands in cache.
export function getPineResultFast(code, bars, overrides = {}, opts = {}, onReady = null) {
  const key = pineEngineKey(code, bars, overrides, opts)
  const hit = resultCache.get(key)
  if (hit) return hit
  ensurePineResult(code, bars, overrides, opts, onReady)
  return null
}

export function ensurePineResult(code, bars, overrides = {}, opts = {}, onReady = null) {
  const key = pineEngineKey(code, bars, overrides, opts)
  const hit = resultCache.get(key)
  if (hit) {
    if (onReady) {
      try { onReady(hit) } catch (_e) {}
    }
    return Promise.resolve(hit)
  }
  let entry = inFlight.get(key)
  if (!entry) {
    entry = { listeners: new Set(), promise: null }
    entry.promise = (async () => {
      let res
      try {
        res = await executePineScriptPineTS(code, bars, overrides || {}, opts || {})
      } catch (err) {
        // Degrade to the local interpreter only if it can execute the script.
        let legacy = null
        let legacyErr = null
        try {
          legacy = executePineScriptLocal(String(code || ''), bars, overrides || {})
        } catch (e2) { legacyErr = e2 }
        if (legacy) {
          legacy.meta = Object.assign({}, legacy.meta || {}, {
            engine: 'local-fallback',
            degraded: true,
            engineError: String((err && err.message) || err),
            warnings: [],
          })
          legacy.degraded = true
          res = legacy
        } else {
          res = makeErrorResult(code, err, legacyErr, opts || {})
        }
      }
      resultCache.set(key, res)
      pruneCache()
      inFlight.delete(key)
      for (const cb of entry.listeners) {
        try { cb(res) } catch (_e) {}
      }
      return res
    })()
    inFlight.set(key, entry)
  }
  if (onReady) entry.listeners.add(onReady)
  return entry.promise
}

// Awaitable execution for explicit user actions / backend tools. Never rejects:
// failed scripts are returned with meta.error so callers can surface diagnostics.
export async function executePineScriptAsync(code, bars, overrides = {}, opts = {}) {
  return ensurePineResult(code, bars, overrides || {}, opts || {})
}
