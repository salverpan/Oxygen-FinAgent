import { ref, watch, onMounted, onBeforeUnmount, nextTick } from 'vue/dist/vue.esm-bundler.js'
import { useO2Context } from '../core/context.js'
import { i18nStore, setUiLanguage } from '../i18n.js'
import { marketColorStore } from '../quant/store.js'
import { klineDrawingBus } from '../kline_bus.js'
import { registerChartInstance, notifyChartChanged, markChartActive } from '../chart_bridge.js'
import { ensureTradingViewStyles } from './tradingview_styles.js'
import { ChatSurface } from './chat_surface.js'

async function fetchOlderKlineBars({ secid, interval = '1d', before = '', limit = 300, adj = 'qfq' }) {
  if (!secid || !before) return { ok: false, bars: [], has_more: false }
  const qs = new URLSearchParams({
    secid: String(secid), interval: String(interval || '1d'), before: String(before),
    limit: String(limit || 300), adj: String(adj || 'qfq'), include_news: '0',
  })
  const resp = await fetch('/api/market/kline?' + qs.toString())
  if (!resp.ok) return { ok: false, bars: [], has_more: false }
  const data = await resp.json()
  return {
    ok: !!(data && data.ok !== false),
    bars: (data && Array.isArray(data.bars)) ? data.bars : [],
    has_more: !!(data && data.has_more),
  }
}
import {
  TV_I18N, DRAWING_TOOLS, CHART_STYLES, COMPARE_PALETTE, SWATCH_COLORS, HUD_COLORS,
  INDICATOR_CATALOG, PINE_TEMPLATES, EVENT_TYPES_I18N,
  computeIndicatorInstance,
  normalizeO2Bars, alignOverlayBarsToPrimary, o2DrawingsToCanvas, canvasDrawingsToO2, indDisplayTitle,
  timeToBarIdx, parseChartTimeMs, getFutureTimeline,
} from './tradingview_engine.js'
import {
  PINE_ENGINE_INFO, executePineScriptAsync, getPineResultFast, getPineFallbackResult,
  getPineInputsMeta, pineEngineKey,
} from './pine_engine.js'

const SVG_EYE = '<svg width="13" height="13" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 9s2.6-4.5 7-4.5S16 9 16 9s-2.6 4.5-7 4.5S2 9 2 9z"/><circle cx="9" cy="9" r="2"/></svg>'
const SVG_EYE_OFF = '<svg viewBox="0 0 18 18" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M2.5 2.5l13 13M7.5 7.6a2 2 0 0 0 2.9 2.9M4.8 5.2C3 6.5 2 9 2 9s2.6 4.5 7 4.5c1.3 0 2.6-.3 3.6-1M13.2 12.8C15 11.5 16 9 16 9s-2.6-4.5-7-4.5c-.6 0-1.1.1-1.7.2"/></svg>'
const SVG_EYE_OFF_SM = '<svg width="13" height="13" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M2.5 2.5l13 13M7.5 7.6a2 2 0 0 0 2.9 2.9M4.8 5.2C3 6.5 2 9 2 9s2.6 4.5 7 4.5c1.3 0 2.6-.3 3.6-1M13.2 12.8C15 11.5 16 9 16 9s-2.6-4.5-7-4.5c-.6 0-1.1.1-1.7.2"/></svg>'
const SVG_GEAR = '<svg width="12" height="12" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="9" cy="9" r="2.5"/><path d="M9 2.5v2M9 13.5v2M2.5 9h2M13.5 9h2M4.4 4.4l1.4 1.4M12.2 12.2l1.4 1.4M13.6 4.4l-1.4 1.4M5.8 12.2l-1.4 1.4" stroke-linecap="round"/></svg>'
const SVG_X = '<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4.5 4.5l7 7M11.5 4.5l-7 7"/></svg>'
const SVG_TRASH = '<svg width="13" height="13" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 5h11M7 5V3.5h4V5M5 5l.8 9.5h6.4L13 5"/></svg>'
const SVG_GRIP = '<svg width="9" height="12" viewBox="0 0 10 14" fill="currentColor"><circle cx="3" cy="3" r="1.15"/><circle cx="7" cy="3" r="1.15"/><circle cx="3" cy="7" r="1.15"/><circle cx="7" cy="7" r="1.15"/><circle cx="3" cy="11" r="1.15"/><circle cx="7" cy="11" r="1.15"/></svg>'

const AXIS_RIGHT_W = 68
const AXIS_LEFT_W = 64
const AXIS_BOTTOM_H = 26
const COLLAPSED_SUB_H = 26

function priceDecimals(val) {
  const av = Math.abs(Number(val) || 0)
  if (av === 0) return 2
  if (av >= 1000) return 2
  if (av >= 1) return 2
  if (av >= 0.01) return 4
  return 6
}

function fmtCompactMcap(v, lang) {
  const n = Number(v)
  if (!Number.isFinite(n) || n <= 0) return '--'
  if (lang === 'zh') {
    if (n >= 1e12) return (n / 1e12).toFixed(2) + '万亿'
    if (n >= 1e8) return (n / 1e8).toFixed(1) + '亿'
    return (n / 1e4).toFixed(0) + '万'
  }
  if (n >= 1e12) return (n / 1e12).toFixed(2) + 'T'
  if (n >= 1e9) return (n / 1e9).toFixed(1) + 'B'
  if (n >= 1e6) return (n / 1e6).toFixed(1) + 'M'
  return String(Math.round(n))
}

function fmtMult(v) {
  const n = Number(v)
  return Number.isFinite(n) ? `${n.toFixed(1)}x` : '--'
}

function fmtPctPlain(v, signed = false) {
  const n = Number(v)
  if (!Number.isFinite(n)) return '--'
  // Backend stores ratios like 0.246 or already percentages > 1.5 depending on feed
  const val = Math.abs(n) <= 1.5 ? n * 100 : n
  return `${signed && val > 0 ? '+' : ''}${val.toFixed(1)}%`
}

function hexToRgba(hex, a) {
  const h = String(hex || '#2962ff').replace('#', '')
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h.slice(0, 6)
  const n = parseInt(full, 16)
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`
}

function niceTicks(minV, maxV, cnt) {
  const span = maxV - minV
  if (!Number.isFinite(span) || span <= 0) return [minV]
  const rough = span / Math.max(2, cnt)
  const pow10 = Math.pow(10, Math.floor(Math.log10(rough)))
  const norm = rough / pow10
  const step = norm >= 5 ? 5 * pow10 : norm >= 2.5 ? 2.5 * pow10 : norm >= 2 ? 2 * pow10 : norm >= 1.5 ? 1.5 * pow10 : pow10
  const out = []
  for (let v = Math.ceil(minV / step) * step; v <= maxV + step * 1e-6; v += step) out.push(+v.toFixed(6))
  return out
}

function roundRect(c, x, y, w, h, r) {
  c.beginPath()
  c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r)
  c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  c.lineTo(x + r, y + h); c.quadraticCurveTo(x, y + h, x, y + h - r)
  c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y)
  c.closePath()
}

export const TradingViewWorkbench = {
  name: 'TradingViewWorkbench',
  components: { ChatSurface },
  props: {
    instanceId: { type: String, default: '' },
    embedded: { type: Boolean, default: false },
    initialSecid: { type: String, default: '' },
    initialSymbol: { type: String, default: '' },
    initialName: { type: String, default: '' },
    initialInterval: { type: String, default: '' },
    initialAdj: { type: String, default: '' },
    initialIndicators: { type: Array, default: null },
    initialCompares: { type: Array, default: null },
    initialScaleMode: { type: String, default: '' },
    initialChartStyle: { type: String, default: '' },
    initialRange: { type: [String, Number], default: '' },
  },
  setup(props) {
    ensureTradingViewStyles()
    const ctx = useO2Context()
    const rootRef = ref(null)
    const canvasRef = ref(null)
    const canvasWrapRef = ref(null)

    let indSeq = 1
    let klineGen = 0
    let fundGen = 0
    let searchTimer = 0
    let saveDrawTimer = 0
    let pendingDrawingSave = null
    let clockTimer = 0
    let liveTimer = 0
    let staleRetryTimer = 0
    let ro = null
    let busUnsub = null
    let termEventUnsub = null
    let drawingFlusherUnsub = null
    let unregisterBridge = null
    let portalHost = null
    let editingTextId = null
    let draftStartPx = null
    let renderRaf = 0
    let renderedDrawingIds = new Set()
    let lastRenderAt = 0
    let lastExternalDrawingSyncAt = 0
    let userPineTemplates = []
    let componentUnmounted = false
    let pineRunning = false
    const pinePlaceholders = new Map()

    function loadPineUserScripts() {
      try {
        const raw = JSON.parse(localStorage.getItem('o2-pine-user-scripts') || '[]')
        if (Array.isArray(raw)) {
          userPineTemplates = raw.filter((x) => x && x.id && x.code != null).map((x) => ({
            id: String(x.id), name: String(x.name || (i18nStore.lang === 'zh' ? '未命名脚本' : 'Untitled Script')), code: String(x.code || ''),
            tag: { zh: '我的', en: 'Mine' }, user: true, updatedAt: Number(x.updatedAt) || 0,
          }))
        }
      } catch (_e) { userPineTemplates = [] }
    }
    function persistPineUserScripts() {
      try {
        localStorage.setItem('o2-pine-user-scripts', JSON.stringify(userPineTemplates.map((x) => ({
          id: x.id, name: x.name, code: x.code, updatedAt: x.updatedAt || 0,
        }))))
      } catch (_e) {}
    }
    function findPineTemplate(id) {
      return userPineTemplates.find((x) => x.id === id) || PINE_TEMPLATES.find((x) => x.id === id) || null
    }
    function pineTplName(tpl) {
      if (!tpl) return ''
      return typeof tpl.name === 'string' ? tpl.name : (tpl.name[lang()] || tpl.name.zh || '')
    }
    function pineTplTag(tpl) {
      if (!tpl || !tpl.tag) return ''
      return typeof tpl.tag === 'string' ? tpl.tag : (tpl.tag[lang()] || tpl.tag.zh || '')
    }
    loadPineUserScripts()
    const sourceId = 'tvw_' + Math.random().toString(36).slice(2, 8)
    const instanceId = String(props.instanceId || (props.embedded ? sourceId : 'main'))

    const st = {
      secid: '',
      symbol: '',
      name: '',
      exchange: '',
      currency: '',
      interval: '1d',
      adj: 'qfq',
      adjPref: 'qfq',
      chartStyle: 'candle',
      scaleMode: 'normal',
      autoScale: true,
      manualYMin: null,
      manualYMax: null,
      leftAutoScale: true,
      leftYMin: null,
      leftYMax: null,
      showMarkers: true,
      markerScope: 'all',
      layerFilter: 'all',
      rightPanelOpen: true,
      rightTab: 'watchlist',
      cmpDefaultMode: 'pct',

      bars: [],
      markers: [],
      newsEvents: [],
      adjActual: 'qfq',
      adjMethod: '',
      source: '',
      hasMoreHistory: true,
      loadingBars: false,
      loadingOlder: false,
      errorMsg: '',
      fundamentals: null,

      // Overlays: { id, secid, symbol, name, scaleMode: 'pct'|'left'|'pane', color, visible, rawBars, bars }
      compares: [],
      comparesBySymbol: {},
      subPaneOrder: [],
      prefsUpdatedAt: 0,

      indicators: [
        { id: 'ind_ma5', type: 'ma', pane: 'main', visible: true, params: { length: 5, source: 'close' }, style: { color: '#2962ff', width: 1.3, dash: false } },
        { id: 'ind_ma20', type: 'ma', pane: 'main', visible: true, params: { length: 20, source: 'close' }, style: { color: '#f59e0b', width: 1.3, dash: false } },
        { id: 'ind_ma60', type: 'ma', pane: 'main', visible: true, params: { length: 60, source: 'close' }, style: { color: '#6d28d9', width: 1.3, dash: false } },
        { id: 'ind_vol', type: 'vol', pane: 'sub', visible: true, params: { maLen: 20 }, style: { color: '#f59e0b', width: 1.1, dash: false } },
        { id: 'ind_macd', type: 'macd', pane: 'sub', visible: true, params: { fast: 12, slow: 26, signal: 9, source: 'close' }, style: { color: '#2962ff', width: 1.25, dash: false } },
      ],

      pineOpen: false,
      pineTab: 'code',
      pineTemplateId: PINE_TEMPLATES[0].id,
      pineCode: PINE_TEMPLATES[0].code,
      activePineIndId: null,
      lastStrategyStats: null,

      editingIndId: null,
      editingSetTab: 'inputs',
      activeIndCat: 'all',

      activeTool: null,
      magnet: false,
      drawingsVisible: true,
      selectedDrawingId: null,
      draftDrawing: null,
      pendingTextPoint: null,
      drawings: [],

      dragMode: null,
      dragPayload: null,
      viewStart: 0,
      viewEnd: 80,
      hoverX: null,
      hoverY: null,
      hoverIdx: null,
      activeEventKey: null,
      pinnedEventKey: null,
      layout: null,
      lastLegendSig: '',

      searchItems: [],
      searchLoading: false,
      cmpSearchItems: [],

      barLimit: 1000,
      dataQuality: null,
      volumeUnit: 'share',
      lastBarClosed: false,
      adjApplicable: true,
      lastFetchedAt: 0,
      lastResponseStale: false,
      silentRefreshing: false,
      lastTickRefreshAt: 0,
    }

    function normalizeCompareSpecs(rawList, primarySecid = '', fallbackScale = 'pct') {
      if (!Array.isArray(rawList) || !rawList.length) return []
      const pSid = String(primarySecid || '').trim()
      const defScale = ['pct', 'left', 'pane'].includes(String(fallbackScale || '').toLowerCase())
        ? String(fallbackScale).toLowerCase()
        : 'pct'
      const seen = new Set(pSid ? [pSid] : [])
      const out = []
      for (const item of rawList) {
        if (!item) continue
        const obj = typeof item === 'string' ? { secid: item } : item
        const sid = String(obj.secid || obj.id || '').trim()
        if (!sid || seen.has(sid)) continue
        seen.add(sid)
        const smRaw = String(obj.scale_mode || obj.scaleMode || defScale).trim().toLowerCase()
        const sm = ['pct', 'left', 'pane'].includes(smRaw) ? smRaw : defScale
        out.push({
          secid: sid,
          symbol: String(obj.symbol || sid).trim(),
          name: String(obj.name || '').trim(),
          scaleMode: sm,
        })
      }
      return out.slice(0, 6)
    }

    function resolveRangeBarCount(rng, bars) {
      const len = Array.isArray(bars) ? bars.length : 0
      const defCnt = Math.min(72, Math.max(24, len))
      if (!len || rng == null || rng === '') return defCnt
      if (typeof rng === 'number' && Number.isFinite(rng) && rng > 0) {
        return Math.max(16, Math.min(len, Math.round(rng)))
      }
      const s = String(rng).trim().toUpperCase()
      if (!s) return defCnt
      if (s === 'ALL' || s === 'MAX') return len
      if (s === '1M') return Math.min(len, 22)
      if (s === '3M') return Math.min(len, 66)
      if (s === '6M') return Math.min(len, 130)
      if (s === '1Y') return Math.min(len, 252)
      if (s === 'YTD') {
        const yr = String(new Date().getFullYear())
        const idx = bars.findIndex((b) => String(b.time || '').slice(0, 4) >= yr)
        return idx >= 0 ? Math.max(16, len - idx) : defCnt
      }
      const mDay = s.match(/^(\d+)D?$/)
      if (mDay) {
        const n = Number(mDay[1])
        if (Number.isFinite(n) && n > 0) return Math.max(16, Math.min(len, n))
      }
      return defCnt
    }

    // Initial configuration for embedded instances (dashboard widget / chat card)
    const initCompareSpecs = normalizeCompareSpecs(
      props.initialCompares,
      props.initialSecid,
      props.initialScaleMode === 'left' || props.initialScaleMode === 'pane' ? props.initialScaleMode : 'pct',
    )
    if (props.initialInterval) st.interval = String(props.initialInterval)
    if (props.initialAdj) st.adj = String(props.initialAdj)
    if (props.initialSymbol) st.symbol = String(props.initialSymbol)
    if (props.initialName) st.name = String(props.initialName)
    const initScale = String(props.initialScaleMode || '').trim().toLowerCase()
    if (['normal', 'log', 'pct'].includes(initScale)) {
      st.scaleMode = initScale
    } else if (initCompareSpecs.length) {
      st.scaleMode = 'pct'
    }
    const initStyle = String(props.initialChartStyle || '').trim()
    if (initStyle && CHART_STYLES.some((x) => x.id === initStyle)) {
      st.chartStyle = initStyle
    } else if (initCompareSpecs.length) {
      st.chartStyle = 'line'
    }
    if (Array.isArray(props.initialIndicators)) {
      const initList = []
      for (const spec of props.initialIndicators) {
        if (!spec || !spec.type) continue
        const cat = INDICATOR_CATALOG.find((x) => x.type === spec.type)
        if (!cat) continue
        initList.push({
          id: 'ind_' + spec.type + '_' + (indSeq++),
          type: spec.type,
          pane: spec.pane || cat.pane,
          visible: spec.visible !== false,
          params: { ...(cat.defaults && cat.defaults.params || {}), ...(spec.params || {}) },
          style: { ...(cat.defaults && cat.defaults.style || {}), ...(spec.style || {}) },
        })
      }
      st.indicators = initList
    } else if (initCompareSpecs.length) {
      // Multi-symbol comparison mode: start clean without default MA/VOL/MACD clutter
      st.indicators = []
    }

    const lang = () => (i18nStore.lang === 'zh' ? 'zh' : 'en')
    const t = (k) => (TV_I18N[lang()] && TV_I18N[lang()][k]) || TV_I18N.zh[k] || k
    const q = (sel) => (rootRef.value && rootRef.value.querySelector(sel)) || (portalHost && portalHost.querySelector(sel))
    const qa = (sel) => {
      const out = []
      if (rootRef.value) out.push(...rootRef.value.querySelectorAll(sel))
      if (portalHost) out.push(...portalHost.querySelectorAll(sel))
      return out
    }
    const cssVar = (n) => (rootRef.value ? getComputedStyle(rootRef.value).getPropertyValue(n).trim() : '')

    function fmtPrice(v, refVal) {
      const n = Number(v)
      if (!Number.isFinite(n)) return '--'
      return n.toFixed(priceDecimals(refVal != null ? refVal : n))
    }

    function fmtVol(v) {
      const n = Number(v)
      if (!Number.isFinite(n)) return '--'
      const av = Math.abs(n), sg = n < 0 ? '-' : ''
      if (lang() === 'zh') return av >= 1e8 ? sg + (av / 1e8).toFixed(2) + '亿' : av >= 1e4 ? sg + (av / 1e4).toFixed(1) + '万' : sg + Math.round(av)
      return av >= 1e9 ? sg + (av / 1e9).toFixed(2) + 'B' : av >= 1e6 ? sg + (av / 1e6).toFixed(2) + 'M' : av >= 1e3 ? sg + (av / 1e3).toFixed(1) + 'K' : sg + Math.round(av)
    }

    function watchlistItems() {
      const ov = ctx.marketOverview && (ctx.marketOverview.value || ctx.marketOverview)
      const wl = ov && ov.watchlist
      return Array.isArray(wl) ? wl : []
    }

    function effectiveMainScaleMode() {
      if (st.compares.some((c) => c.visible && c.scaleMode === 'pct')) return 'pct'
      return st.scaleMode
    }

    function hasLeftPriceAxis() {
      return st.compares.some((c) => c.visible && c.scaleMode === 'left')
    }

    function visibleDrawings() {
      if (!st.drawingsVisible) return []
      return st.layerFilter === 'all' ? st.drawings : st.drawings.filter((d) => (d.owner || 'user') === st.layerFilter)
    }

    const CHART_PREFS_LS_KEY = 'o2-superchart-prefs-v1'
    let prefsHydrated = false
    let savePrefsTimer = 0
    let lastSavedPrefsSig = ''
    let pendingPrefsPayload = ''

    function serializeComparesList(list) {
      if (!Array.isArray(list)) return []
      const seen = new Set()
      const out = []
      for (const c of list) {
        if (!c || !c.secid) continue
        const sid = String(c.secid).trim()
        if (!sid || seen.has(sid)) continue
        seen.add(sid)
        out.push({
          id: String(c.id || ('cmp_' + sid)),
          secid: sid,
          symbol: String(c.symbol || sid),
          name: String(c.name || ''),
          scaleMode: ['pct', 'left', 'pane'].includes(c.scaleMode) ? c.scaleMode : 'pct',
          color: String(c.color || COMPARE_PALETTE[out.length % COMPARE_PALETTE.length]),
          visible: c.visible !== false,
        })
      }
      return out
    }

    function saveCurrentSymbolCompares() {
      if (props.embedded || !st.secid) return
      const cleaned = serializeComparesList(st.compares)
      if (cleaned.length) st.comparesBySymbol[st.secid] = cleaned
      else delete st.comparesBySymbol[st.secid]
    }

    function restoreSymbolCompares(secid) {
      if (props.embedded) return
      const sid = String(secid || '').trim()
      const saved = (sid && Array.isArray(st.comparesBySymbol[sid])) ? st.comparesBySymbol[sid] : []
      st.compares = saved
        .filter((c) => c && c.secid && c.secid !== sid)
        .map((c, idx) => ({
          id: String(c.id || ('cmp_' + Date.now() + '_' + idx + '_' + Math.random().toString(36).slice(2, 5))),
          secid: String(c.secid),
          symbol: String(c.symbol || c.secid),
          name: String(c.name || ''),
          scaleMode: ['pct', 'left', 'pane'].includes(c.scaleMode) ? c.scaleMode : 'pct',
          color: String(c.color || COMPARE_PALETTE[idx % COMPARE_PALETTE.length]),
          visible: c.visible !== false,
          interval: '',
          rawBars: [],
          bars: [],
        }))
      syncTopCompareBadge()
      syncScaleButtons()
    }

    function serializeIndicatorsList(list) {
      if (!Array.isArray(list)) return []
      const out = []
      for (const x of list) {
        if (!x || !x.type) continue
        const item = {
          id: String(x.id || ('ind_' + x.type + '_' + (indSeq++))),
          type: String(x.type),
          pane: x.pane === 'main' ? 'main' : 'sub',
          visible: x.visible !== false,
          params: x.params && typeof x.params === 'object' ? { ...x.params } : {},
          style: x.style && typeof x.style === 'object' ? { ...x.style } : { color: '#2962ff', width: 1.3, dash: false },
        }
        if (x.type === 'pine') {
          item.title = String(x.title || 'Pine Script')
          item.code = String(x.code || '')
          item.paramOverrides = x.paramOverrides && typeof x.paramOverrides === 'object' ? { ...x.paramOverrides } : {}
        }
        out.push(item)
      }
      return out
    }

    function buildChartPrefsBody() {
      saveCurrentSymbolCompares()
      const comparesBySymbol = {}
      for (const [k, arr] of Object.entries(st.comparesBySymbol || {})) {
        const sid = String(k || '').trim()
        if (!sid) continue
        const list = serializeComparesList(arr).filter((c) => c.secid !== sid)
        if (list.length) comparesBySymbol[sid] = list
      }
      return {
        version: 1,
        lastSecid: String(st.secid || ''),
        lastSymbol: String(st.symbol || ''),
        lastName: String(st.name || ''),
        interval: ['5m', '15m', '30m', '60m', '1d', '1w', '1M'].includes(st.interval) ? st.interval : '1d',
        adjPref: ['qfq', 'none', 'hfq'].includes(st.adjPref) ? st.adjPref : 'qfq',
        chartStyle: CHART_STYLES.some((s) => s.id === st.chartStyle) ? st.chartStyle : 'candle',
        scaleMode: ['normal', 'log', 'pct'].includes(st.scaleMode) ? st.scaleMode : 'normal',
        showMarkers: !!st.showMarkers,
        markerScope: ['all', 'company', 'macro'].includes(st.markerScope) ? st.markerScope : 'all',
        layerFilter: ['all', 'user'].includes(st.layerFilter) ? st.layerFilter : 'all',
        drawingsVisible: !!st.drawingsVisible,
        magnet: !!st.magnet,
        cmpDefaultMode: ['pct', 'left', 'pane'].includes(st.cmpDefaultMode) ? st.cmpDefaultMode : 'pct',
        rightPanelOpen: !!st.rightPanelOpen,
        rightTab: st.rightTab === 'objects' ? 'objects' : 'watchlist',
        indicators: serializeIndicatorsList(st.indicators),
        subPaneOrder: Array.isArray(st.subPaneOrder) ? st.subPaneOrder.map((x) => String(x)).filter(Boolean) : [],
        comparesBySymbol,
      }
    }

    function applyChartPrefsSnapshot(prefs) {
      if (!prefs || typeof prefs !== 'object') return null
      if (['5m', '15m', '30m', '60m', '1d', '1w', '1M'].includes(prefs.interval)) st.interval = prefs.interval
      if (['qfq', 'none', 'hfq'].includes(prefs.adjPref)) {
        st.adjPref = prefs.adjPref
        st.adj = prefs.adjPref
      }
      if (CHART_STYLES.some((s) => s.id === prefs.chartStyle)) st.chartStyle = prefs.chartStyle
      if (['normal', 'log', 'pct'].includes(prefs.scaleMode)) st.scaleMode = prefs.scaleMode
      if (typeof prefs.showMarkers === 'boolean') st.showMarkers = prefs.showMarkers
      if (['all', 'company', 'macro'].includes(prefs.markerScope)) st.markerScope = prefs.markerScope
      if (['all', 'user'].includes(prefs.layerFilter)) st.layerFilter = prefs.layerFilter
      if (typeof prefs.drawingsVisible === 'boolean') st.drawingsVisible = prefs.drawingsVisible
      if (typeof prefs.magnet === 'boolean') st.magnet = prefs.magnet
      if (['pct', 'left', 'pane'].includes(prefs.cmpDefaultMode)) st.cmpDefaultMode = prefs.cmpDefaultMode
      if (typeof prefs.rightPanelOpen === 'boolean') st.rightPanelOpen = prefs.rightPanelOpen
      if (prefs.rightTab === 'watchlist' || prefs.rightTab === 'objects') st.rightTab = prefs.rightTab
      if (Array.isArray(prefs.indicators)) {
        const restored = []
        for (const raw of prefs.indicators) {
          if (!raw || !raw.type) continue
          const type = String(raw.type)
          const def = INDICATOR_CATALOG.find((c) => c.type === type)
          if (!def && type !== 'pine') continue
          const id = String(raw.id || ('ind_' + type + '_' + (indSeq++)))
          const numM = id.match(/(\d+)$/)
          if (numM) indSeq = Math.max(indSeq, Number(numM[1]) + 1)
          if (type === 'pine') {
            restored.push({
              id, type: 'pine',
              pane: raw.pane === 'main' ? 'main' : 'sub',
              visible: raw.visible !== false,
              title: String(raw.title || 'Pine Script'),
              code: String(raw.code || ''),
              paramOverrides: raw.paramOverrides && typeof raw.paramOverrides === 'object' ? { ...raw.paramOverrides } : {},
              style: { color: '#2962ff', width: 1.4, dash: false, ...(raw.style && typeof raw.style === 'object' ? raw.style : {}) },
            })
          } else {
            restored.push({
              id, type,
              pane: raw.pane === 'main' || raw.pane === 'sub' ? raw.pane : def.pane,
              visible: raw.visible !== false,
              params: { ...(def.defaults.params || {}), ...(raw.params && typeof raw.params === 'object' ? raw.params : {}) },
              style: { ...(def.defaults.style || { color: '#2962ff', width: 1.3, dash: false }), ...(raw.style && typeof raw.style === 'object' ? raw.style : {}) },
            })
          }
        }
        st.indicators = restored
      }
      if (Array.isArray(prefs.subPaneOrder)) {
        st.subPaneOrder = prefs.subPaneOrder.map((x) => String(x)).filter(Boolean)
      }
      if (prefs.comparesBySymbol && typeof prefs.comparesBySymbol === 'object') {
        const map = {}
        for (const [k, arr] of Object.entries(prefs.comparesBySymbol)) {
          const sid = String(k || '').trim()
          if (!sid) continue
          const list = serializeComparesList(arr).filter((c) => c.secid !== sid)
          if (list.length) map[sid] = list
        }
        st.comparesBySymbol = map
      }
      st.prefsUpdatedAt = Number(prefs.updatedAt) || 0
      const lastSecid = String(prefs.lastSecid || '').trim()
      return lastSecid ? { secid: lastSecid, symbol: String(prefs.lastSymbol || ''), name: String(prefs.lastName || '') } : null
    }

    function applyRightPanelDom() {
      const panel = q('[data-el="right-panel"]'), tw = q('[data-el="rp-tab-watchlist"]'), to = q('[data-el="rp-tab-objects"]'), ta = q('[data-el="rp-tab-ai"]'), rpHead = q('[data-el="rp-head"]')
      if (!panel) return
      panel.classList.toggle('collapsed', !st.rightPanelOpen)
      panel.classList.toggle('ai-mode', st.rightPanelOpen && st.rightTab === 'ai')
      if (tw) tw.style.display = st.rightTab === 'watchlist' ? 'flex' : 'none'
      if (to) to.style.display = st.rightTab === 'objects' ? 'flex' : 'none'
      if (ta) ta.style.display = st.rightTab === 'ai' ? 'flex' : 'none'
      if (rpHead) rpHead.style.display = st.rightTab === 'ai' ? 'none' : 'flex'
      const rpTitle = q('[data-el="rp-title"]')
      if (rpTitle) rpTitle.textContent = st.rightTab === 'watchlist' ? t('wl_title') : t('obj_title')
      q('[data-el="rr-watchlist"]')?.classList.toggle('active', st.rightPanelOpen && st.rightTab === 'watchlist')
      q('[data-el="rr-objects"]')?.classList.toggle('active', st.rightPanelOpen && st.rightTab === 'objects')
      q('[data-el="rr-ai"]')?.classList.toggle('active', st.rightPanelOpen && st.rightTab === 'ai')
    }

    function syncControlsToState() {
      qa('[data-tf]').forEach((x) => x.classList.toggle('active', x.dataset.tf === st.interval))
      renderStyleButtonAndMenu()
      syncAdjButton()
      syncScaleButtons()
      syncTopCompareBadge()
      buildLeftRail()
      applyRightPanelDom()
    }

    function postChartPrefsToBackend(payloadStr, useKeepalive = false) {
      if (!payloadStr) return
      try {
        const opts = {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: payloadStr,
        }
        if (useKeepalive && payloadStr.length < 60000) opts.keepalive = true
        fetch('/api/market/chart_prefs', opts).catch(() => {})
      } catch (_e) {}
    }

    function scheduleSaveChartPrefs(immediate = false) {
      if (props.embedded || !prefsHydrated) return
      const body = buildChartPrefsBody()
      const sig = JSON.stringify(body)
      if (sig === lastSavedPrefsSig && !immediate) return
      if (sig !== lastSavedPrefsSig) {
        lastSavedPrefsSig = sig
        st.prefsUpdatedAt = Date.now()
        const full = { ...body, updatedAt: st.prefsUpdatedAt }
        const fullStr = JSON.stringify(full)
        try { localStorage.setItem(CHART_PREFS_LS_KEY, fullStr) } catch (_e) {}
        pendingPrefsPayload = JSON.stringify({ prefs: full })
      }
      if (!pendingPrefsPayload) return
      clearTimeout(savePrefsTimer)
      if (immediate) {
        const toSend = pendingPrefsPayload
        pendingPrefsPayload = ''
        postChartPrefsToBackend(toSend, true)
      } else {
        savePrefsTimer = setTimeout(() => {
          savePrefsTimer = 0
          const toSend = pendingPrefsPayload
          pendingPrefsPayload = ''
          if (toSend) postChartPrefsToBackend(toSend, false)
        }, 350)
      }
    }

    function notifyState(immediate = false) {
      try { notifyChartChanged(instanceId, immediate) } catch (_e) {}
      if (!props.embedded && prefsHydrated) scheduleSaveChartPrefs(false)
    }

    function parseLocalWallMs(raw) {
      const s = String(raw || '').trim()
      const m = s.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2}))?)?/)
      if (!m) return NaN
      return new Date(
        Number(m[1]), Number(m[2]) - 1, Number(m[3]),
        Number(m[4] || 0), Number(m[5] || 0), Number(m[6] || 0),
      ).getTime()
    }

    function localTodayIso() {
      const d = new Date()
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    }

    function intervalStepMs(iv) {
      return ({ '5m': 300000, '15m': 900000, '30m': 1800000, '60m': 3600000 })[iv] || 0
    }

    function syncRefreshButton() {
      const btn = q('[data-el="btn-refresh"]')
      if (!btn) return
      btn.classList.toggle('refreshing', !!(st.loadingBars || st.silentRefreshing))
      let tip = t('tip_refresh')
      if (st.lastFetchedAt > 0) {
        const d = new Date(st.lastFetchedAt)
        const hm = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}`
        tip += ` · ${t('tip_updated')} ${hm}`
      }
      if (st.source) tip += ` (${st.source})`
      btn.title = tip
      btn.setAttribute('aria-label', tip)
    }

    function scheduleStaleFallbackRetry() {
      clearTimeout(staleRetryTimer)
      staleRetryTimer = setTimeout(() => {
        staleRetryTimer = 0
        if (componentUnmounted || !st.lastResponseStale || !st.secid) return
        refreshPrimaryKlineSilent({ force: false })
      }, 2400)
    }

    function reportActiveSymbolToBackend(secid, symbol) {
      if (props.embedded || !secid) return
      try {
        fetch('/api/market/active_symbol', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ secid: String(secid), symbol: String(symbol || secid) }),
        }).catch(() => {})
      } catch (_e) {}
    }

    // -----------------------------------------------------------------------
    // Live O2 Backend API Fetchers
    // -----------------------------------------------------------------------
    async function loadPrimaryKline(secid, opts = {}) {
      const sid = String(secid || st.secid || '').trim()
      if (!sid) return
      const gen = ++klineGen
      clearTimeout(staleRetryTimer)
      staleRetryTimer = 0
      const prevSecid = st.secid
      if (!props.embedded && prevSecid && prevSecid !== sid) {
        saveCurrentSymbolCompares()
      }
      st.secid = sid
      if (prevSecid !== sid) {
        st.symbol = opts.symbol ? String(opts.symbol) : ''
        st.name = opts.name ? String(opts.name) : ''
        if (!props.embedded) {
          st.adj = st.adjPref || 'qfq'
          restoreSymbolCompares(sid)
        }
      }
      if (prevSecid && prevSecid !== sid) {
        st.drawings = []
        st.selectedDrawingId = null
        updateDrawingCountsAndHud()
      }
      if (opts.symbol) st.symbol = opts.symbol
      if (opts.name) st.name = opts.name
      renderTopSymbol()
      reportActiveSymbolToBackend(sid, st.symbol || sid)
      st.loadingBars = true
      st.errorMsg = ''
      syncLoadingBadge()
      syncRefreshButton()
      const pendingSave = flushPendingDrawingSave()

      try {
        const qs = new URLSearchParams({
          secid: sid,
          interval: st.interval,
          limit: String(st.barLimit || 1000),
          adj: st.adj,
          name: opts.name ? String(opts.name) : '',
        })
        if (opts.force) qs.set('force', '1')
        const r = await fetch('/api/market/kline?' + qs.toString())
        const res = await r.json()
        if (gen !== klineGen) return
        if (!res || !res.ok || !Array.isArray(res.bars) || !res.bars.length) {
          st.bars = []
          st.markers = []
          st.newsEvents = []
          st.errorMsg = (res && res.error) || t('no_bars')
          st.loadingBars = false
          st.lastResponseStale = false
          syncLoadingBadge()
          syncRefreshButton()
          renderChart()
          notifyState(true)
          return
        }
        st.symbol = res.symbol || st.symbol || sid
        st.name = res.name || st.name || st.symbol
        st.exchange = res.exchange || res.market || ''
        st.currency = res.currency || ''
        st.bars = normalizeO2Bars(res.bars, st.interval)
        st.markers = Array.isArray(res.markers) ? res.markers : []
        st.newsEvents = Array.isArray(res.news_events) ? res.news_events : []
        st.adjActual = res.adj_actual || st.adj
        st.adjMethod = res.adj_method || ''
        if (res.adj_applicable === false || st.adjActual === 'n/a') {
          st.adjApplicable = false
          st.adj = 'none'
        } else {
          st.adjApplicable = true
          if (res.adj && ['qfq', 'none', 'hfq'].includes(String(res.adj))) st.adj = String(res.adj)
        }
        st.source = res.source || ''
        st.dataQuality = res.data_quality || null
        st.volumeUnit = res.volume_unit || (res.data_quality && res.data_quality.volume_unit) || 'share'
        st.lastBarClosed = typeof res.last_bar_closed === 'boolean'
          ? res.last_bar_closed
          : !!(res.data_quality && res.data_quality.last_bar_closed)
        st.lastFetchedAt = Date.now()
        st.lastResponseStale = !!res._stale
        syncAdjButton()
        st.hasMoreHistory = res.has_more !== false
        st.loadingBars = false
        st.autoScale = true
        st.manualYMin = st.manualYMax = null
        st.selectedDrawingId = null
        st.draftDrawing = null

        // Re-align or reload compare overlays on new primary bars
        for (const cmp of st.compares) {
          if (cmp.interval !== st.interval) {
            fetchCompareOverlayBars(cmp)
          } else if (cmp.rawBars && cmp.rawBars.length) {
            cmp.bars = alignOverlayBarsToPrimary(st.bars, cmp.rawBars)
          }
        }

        applyBarRange(
          props.embedded && props.initialRange
            ? resolveRangeBarCount(props.initialRange, st.bars)
            : Math.min(72, Math.max(24, st.bars.length)),
          false,
        )
        syncLoadingBadge()
        syncRefreshButton()
        syncScaleButtons()
        renderTopSymbol()
        renderWatchlistAndDetail()
        const cachedDrawings = klineDrawingBus.getSymbolCached(sid)
        if (Array.isArray(cachedDrawings)) {
          st.drawings = o2DrawingsToCanvas(cachedDrawings, st.bars, st.interval)
          updateDrawingCountsAndHud()
        }
        try { await pendingSave } catch (_e) {}
        loadDrawingsFromApi(sid, st.interval)
        if (!opts.skipFund) loadFundamentalsFromApi(sid, !!opts.force)
        renderStrategyPanel()
        renderChart()
        notifyState(true)
        if (st.lastResponseStale) scheduleStaleFallbackRetry()
      } catch (err) {
        if (gen !== klineGen) return
        st.loadingBars = false
        st.lastResponseStale = false
        st.errorMsg = String((err && err.message) || t('no_bars'))
        syncLoadingBadge()
        syncRefreshButton()
        renderChart()
        notifyState(true)
      }
    }

    async function refreshPrimaryKlineSilent(opts = {}) {
      if (componentUnmounted || !st.secid || st.loadingBars || st.silentRefreshing) return
      if (!opts.allowDuringDrag && (st.dragMode || st.draftDrawing)) return
      const sid = st.secid
      const iv = st.interval
      const adj = st.adj
      const gen = klineGen
      st.silentRefreshing = true
      syncRefreshButton()
      try {
        const qs = new URLSearchParams({
          secid: sid,
          interval: iv,
          limit: String(st.barLimit || 1000),
          adj,
          name: st.name || '',
          include_news: opts.includeNews ? '1' : '0',
        })
        if (opts.force) qs.set('force', '1')
        const r = await fetch('/api/market/kline?' + qs.toString())
        const res = await r.json()
        if (componentUnmounted || gen !== klineGen || sid !== st.secid || iv !== st.interval) return
        if (!res || !res.ok || !Array.isArray(res.bars) || !res.bars.length) return

        let nextBars = normalizeO2Bars(res.bars, iv)
        if (!nextBars.length) return

        // Preserve newer live-streamed/aggregated 5m bars when upstream REST is exchange-delayed
        // (e.g. Yahoo ^FTSE has a 15-min exchange delay while EastMoney SSE / 3s quotes are real-time)
        if (iv === '5m' && st.bars.length && st.adj !== 'hfq' && st.adjActual !== 'hfq') {
          const restLastT = String(nextBars[nextBars.length - 1].time || '')
          const newerLive = st.bars.filter((b) => b && b._liveAgg && String(b.time || '') > restLastT)
          if (newerLive.length) {
            nextBars = normalizeO2Bars([...nextBars, ...newerLive], iv).map((b) => {
              if (String(b.time || '') > restLastT) b._liveAgg = true
              return b
            })
          }
        }

        const prevLen = st.bars.length
        const prevLastTime = prevLen ? st.bars[prevLen - 1].time : ''
        const wasPinnedRight = prevLen > 0 && st.viewEnd >= prevLen - 2

        st.symbol = res.symbol || st.symbol || sid
        st.name = res.name || st.name || st.symbol
        st.bars = nextBars
        st.source = res.source || st.source
        st.dataQuality = res.data_quality || st.dataQuality
        st.volumeUnit = res.volume_unit || (res.data_quality && res.data_quality.volume_unit) || st.volumeUnit
        st.lastBarClosed = typeof res.last_bar_closed === 'boolean'
          ? res.last_bar_closed
          : !!(res.data_quality && res.data_quality.last_bar_closed)
        st.adjActual = res.adj_actual || st.adjActual
        st.adjMethod = res.adj_method || st.adjMethod
        if (res.adj_applicable === false || st.adjActual === 'n/a') {
          st.adjApplicable = false
          st.adj = 'none'
        }
        if (opts.includeNews) {
          if (Array.isArray(res.markers)) st.markers = res.markers
          if (Array.isArray(res.news_events)) st.newsEvents = res.news_events
        }
        st.lastFetchedAt = Date.now()
        st.lastResponseStale = !!res._stale

        if (prevLen === 0) {
          applyBarRange(Math.min(72, Math.max(24, nextBars.length)), false)
        } else if (prevLastTime) {
          const matchedIdx = nextBars.findIndex((b) => b.time === prevLastTime)
          if (matchedIdx >= 0) {
            const headOffset = matchedIdx - (prevLen - 1)
            const tailAdded = (nextBars.length - 1) - matchedIdx
            if (headOffset !== 0) {
              for (const d of st.drawings) {
                if (d.p1) {
                  d.p1.idx += headOffset
                  if (d.p1.anchorIdx != null) d.p1.anchorIdx += headOffset
                }
                if (d.p2) {
                  d.p2.idx += headOffset
                  if (d.p2.anchorIdx != null) d.p2.anchorIdx += headOffset
                }
              }
            }
            const viewShift = wasPinnedRight ? (headOffset + tailAdded) : headOffset
            if (viewShift !== 0) {
              st.viewStart += viewShift
              st.viewEnd += viewShift
            }
          }
        }

        for (const cmp of st.compares) {
          if (cmp.rawBars && cmp.rawBars.length) {
            cmp.bars = alignOverlayBarsToPrimary(st.bars, cmp.rawBars)
          }
        }

        syncAdjButton()
        syncLoadingBadge()
        renderTopSymbol()
        renderWatchlistAndDetail()
        renderStrategyPanel()
        renderChart()
        notifyState(false)
        if (st.lastResponseStale) scheduleStaleFallbackRetry()
        else { clearTimeout(staleRetryTimer); staleRetryTimer = 0 }
      } catch (_e) {
        /* keep current bars intact on transient silent refresh error */
      } finally {
        st.silentRefreshing = false
        syncRefreshButton()
      }
    }

    function applyLiveBarTick(ticks) {
      if (componentUnmounted || !ticks || typeof ticks !== 'object') return
      if (!st.secid || !st.bars.length || st.loadingBars) return
      // Raw live quote price is not comparable to backward-adjusted (hfq) scale
      if (st.adj === 'hfq' || st.adjActual === 'hfq') return
      let tick = ticks[st.secid]
      if (!tick && st.symbol) {
        const up = String(st.symbol).toUpperCase()
        for (const k of Object.keys(ticks)) {
          const cand = ticks[k]
          if (cand && cand.symbol && String(cand.symbol).toUpperCase() === up) {
            tick = cand
            break
          }
        }
      }
      if (!tick) return
      const px = Number(tick.price)
      if (!Number.isFinite(px) || px <= 0) return

      const last = st.bars[st.bars.length - 1]
      const tickMs = Number(tick.ts) ? Number(tick.ts) * 1000 : Date.now()
      const stepMs = intervalStepMs(st.interval)

      if (stepMs > 0) {
        const lastMs = parseLocalWallMs(last.time)
        if (Number.isFinite(lastMs)) {
          // Crossed into a new intraday bar (or stale session bar): trigger silent full bar fetch
          if ((tickMs - lastMs) >= stepMs * 1.05) {
            if (Date.now() - st.lastTickRefreshAt > 20000) {
              st.lastTickRefreshAt = Date.now()
              refreshPrimaryKlineSilent({ force: true })
            }
            return
          }
          if ((tickMs - lastMs) < -stepMs * 2) return
        }
      } else if (st.interval === '1d') {
        const lastDay = String(last.time || '').slice(0, 10)
        const today = localTodayIso()
        if (lastDay && lastDay < today && Math.abs(Number(last.close) - px) > 1e-6) {
          if (Date.now() - st.lastTickRefreshAt > 30000) {
            st.lastTickRefreshAt = Date.now()
            refreshPrimaryKlineSilent({ force: true })
          }
          return
        }
      }

      if (Number(last.close) === px && px <= Number(last.high) && px >= Number(last.low)) return
      st.bars[st.bars.length - 1] = {
        ...last,
        close: px,
        high: Math.max(Number(last.high) || px, px),
        low: Math.min(Number(last.low) || px, px),
      }
      renderChart()
    }

    function applyLive5mBar(barsMap) {
      if (componentUnmounted || !barsMap || typeof barsMap !== 'object') return
      if (!st.secid || !st.bars.length || st.loadingBars) return
      if (st.interval !== '5m') return
      if (st.adj === 'hfq' || st.adjActual === 'hfq') return

      let lb = barsMap[st.secid]
      if (!lb && st.symbol) {
        const up = String(st.symbol).toUpperCase()
        for (const k of Object.keys(barsMap)) {
          const cand = barsMap[k]
          if (cand && cand.symbol && String(cand.symbol).toUpperCase() === up) {
            lb = cand
            break
          }
        }
      }
      if (!lb || !lb.time) return
      const c = Number(lb.close)
      if (!Number.isFinite(c) || c <= 0) return
      const o = Number.isFinite(Number(lb.open)) ? Number(lb.open) : c
      const h = Number.isFinite(Number(lb.high)) ? Number(lb.high) : Math.max(o, c)
      const l = Number.isFinite(Number(lb.low)) ? Number(lb.low) : Math.min(o, c)
      const v = Number.isFinite(Number(lb.volume)) ? Math.max(0, Number(lb.volume)) : 0
      const tStr = String(lb.time).trim()
      const last = st.bars[st.bars.length - 1]
      const lastT = String(last.time || '').trim()

      if (tStr === lastT) {
        // Same forming 5m bar: merge OHLCV cleanly (keep REST open & high/low envelope if already wider)
        const isNativeWs = String(lb.source || '').endsWith('_ws')
        const nextBar = {
          ...last,
          open: isNativeWs ? o : last.open,
          high: isNativeWs ? h : Math.max(Number(last.high) || h, h),
          low: isNativeWs ? l : Math.min(Number(last.low) || l, l),
          close: c,
          volume: isNativeWs ? v : Math.max(Number(last.volume) || 0, v),
        }
        if (
          nextBar.close === last.close && nextBar.high === last.high
          && nextBar.low === last.low && nextBar.volume === last.volume
        ) return
        st.bars[st.bars.length - 1] = nextBar
        renderChart()
      } else if (tStr > lastT) {
        // Exact 5m rollover: append new forming bar immediately without waiting for REST
        const prevLen = st.bars.length
        const wasPinnedRight = st.viewEnd >= prevLen - 2
        const shortTime = tStr.length >= 16 ? tStr.slice(11, 16) : tStr
        st.bars.push({
          idx: prevLen,
          time: tStr,
          shortTime,
          open: o,
          high: h,
          low: l,
          close: c,
          volume: v,
          _liveAgg: true,
        })
        if (wasPinnedRight) {
          st.viewStart += 1
          st.viewEnd += 1
        }
        renderChart()
      }
    }

    function handleTerminalEvent(topic, data) {
      if (componentUnmounted || !data) return
      if (topic === 'live_bars') {
        applyLive5mBar(data)
        return
      }
      if (topic === 'bar_ticks') {
        applyLiveBarTick(data)
        return
      }
      if (topic === 'kline_updated') {
        const evIv = String(data.interval || '')
        if (!evIv || evIv !== st.interval) return
        const matchPrimary = (data.secid && data.secid === st.secid)
          || (data.symbol && st.symbol && String(data.symbol).toUpperCase() === String(st.symbol).toUpperCase())
        if (matchPrimary) {
          const adjOk = !data.adj || data.adj === st.adj || data.adj_applicable === false || !st.adjApplicable
          if (adjOk) {
            clearTimeout(staleRetryTimer)
            staleRetryTimer = 0
            const isVisible = props.embedded || !ctx.tab || ctx.tab.value === 'tradingview'
            if (isVisible || st.lastResponseStale) {
              refreshPrimaryKlineSilent({ force: false })
            }
          }
        }
        for (const cmp of st.compares) {
          if (cmp.secid === data.secid && cmp.interval === evIv) {
            fetchCompareOverlayBars(cmp)
          }
        }
      }
    }

    async function loadOlderHistory() {
      if (st.loadingOlder || !st.hasMoreHistory || !st.bars.length || st.bars.length >= 3000) return
      st.loadingOlder = true
      const sid = st.secid, iv = st.interval, earliest = st.bars[0].time
      try {
        const res = await fetchOlderKlineBars({ secid: sid, interval: iv, before: earliest, limit: 500, adj: st.adj })
        if (sid !== st.secid || iv !== st.interval) return
        if (!res || !res.ok || !Array.isArray(res.bars) || !res.bars.length) {
          st.hasMoreHistory = false
          return
        }
        st.hasMoreHistory = !!res.has_more
        const prevCount = st.bars.length
        const merged = normalizeO2Bars([...res.bars, ...st.bars], iv)
        const added = merged.length - prevCount
        if (added > 0) {
          st.bars = merged
          st.viewStart += added
          st.viewEnd += added
          for (const d of st.drawings) {
            if (d.p1) {
              d.p1.idx += added
              if (d.p1.anchorIdx != null) d.p1.anchorIdx += added
            }
            if (d.p2) {
              d.p2.idx += added
              if (d.p2.anchorIdx != null) d.p2.anchorIdx += added
            }
          }
          for (const cmp of st.compares) {
            if (cmp.rawBars && cmp.rawBars.length) cmp.bars = alignOverlayBarsToPrimary(st.bars, cmp.rawBars)
          }
          renderChart()
          notifyState(true)
          // If the user is still pinned to the left edge, keep filling older pages automatically.
          if (st.hasMoreHistory && st.viewStart < 8 && st.bars.length < 3000) {
            setTimeout(() => loadOlderHistory(), 80)
          }
        }
      } catch (_e) {
        // Keep hasMoreHistory unchanged so the next drag/zoom can retry after transient errors.
      } finally {
        st.loadingOlder = false
      }
    }

    async function loadFundamentalsFromApi(secid, force = false) {
      const sid = String(secid || st.secid || '').trim()
      if (!sid) return
      const gen = ++fundGen
      try {
        const qs = new URLSearchParams({ secid: sid })
        if (force) qs.set('force', '1')
        const r = await fetch('/api/market/fundamentals?' + qs.toString())
        const res = await r.json()
        if (gen !== fundGen) return
        st.fundamentals = (res && res.ok) ? res : null
        renderWatchlistAndDetail()
      } catch (_e) {}
    }

    async function fetchCompareOverlayBars(cmp) {
      const reqSecid = st.secid
      const reqIv = st.interval
      try {
        const qs = new URLSearchParams({ secid: cmp.secid, interval: reqIv, limit: String(Math.min(st.barLimit || 1000, 1000)), adj: st.adj, include_news: '0' })
        const r = await fetch('/api/market/kline?' + qs.toString())
        const res = await r.json()
        if (componentUnmounted || reqSecid !== st.secid || reqIv !== st.interval || !st.compares.includes(cmp)) return
        if (res && res.ok && Array.isArray(res.bars) && res.bars.length) {
          if (res.symbol && (!cmp.symbol || cmp.symbol === cmp.secid)) cmp.symbol = String(res.symbol)
          if (res.name && (!cmp.name || cmp.name === cmp.secid || cmp.name === cmp.symbol)) cmp.name = String(res.name)
          cmp.interval = reqIv
          cmp.rawBars = normalizeO2Bars(res.bars, reqIv)
          cmp.bars = alignOverlayBarsToPrimary(st.bars, cmp.rawBars)
          renderChart()
          notifyState(true)
        }
      } catch (_e) {}
    }

    function syncEmbeddedCompares(rawList, primarySecid = st.secid, fallbackScale = 'pct') {
      const specs = normalizeCompareSpecs(rawList, primarySecid, fallbackScale)
      const prevBySecid = new Map(st.compares.map((c) => [c.secid, c]))
      const next = []
      const toFetch = []
      specs.forEach((sp, idx) => {
        const ex = prevBySecid.get(sp.secid)
        if (ex) {
          ex.scaleMode = sp.scaleMode
          if (sp.name && (!ex.name || ex.name === ex.secid)) ex.name = sp.name
          if (sp.symbol && (!ex.symbol || ex.symbol === ex.secid)) ex.symbol = sp.symbol
          ex.visible = true
          next.push(ex)
          if (ex.interval !== st.interval || !ex.rawBars || !ex.rawBars.length) toFetch.push(ex)
        } else {
          const cmp = {
            id: 'cmp_' + Date.now() + '_' + idx + '_' + Math.random().toString(36).slice(2, 5),
            secid: sp.secid,
            symbol: sp.symbol || sp.secid,
            name: sp.name || '',
            scaleMode: sp.scaleMode,
            color: COMPARE_PALETTE[idx % COMPARE_PALETTE.length],
            visible: true,
            interval: '',
            rawBars: [],
            bars: [],
          }
          next.push(cmp)
          toFetch.push(cmp)
        }
      })
      st.compares = next
      st.autoScale = true
      st.leftAutoScale = true
      st.manualYMin = st.manualYMax = null
      syncTopCompareBadge()
      syncScaleButtons()
      for (const cmp of toFetch) fetchCompareOverlayBars(cmp)
      renderChart()
    }

    async function loadDrawingsFromApi(secid, interval) {
      try {
        const r = await fetch(`/api/market/drawings?secid=${encodeURIComponent(secid)}&interval=${encodeURIComponent(interval)}`)
        const d = await r.json()
        if (secid !== st.secid || interval !== st.interval) return
        const rawList = (d && d.ok && Array.isArray(d.drawings)) ? d.drawings : []
        st.drawings = o2DrawingsToCanvas(rawList, st.bars, st.interval)
        klineDrawingBus.notifyDrawingsChanged(secid, interval, rawList, sourceId)
        updateDrawingCountsAndHud()
        renderChart()
        notifyState(true)
      } catch (_e) {}
    }

    function flushPendingDrawingSave() {
      if (saveDrawTimer) { clearTimeout(saveDrawTimer); saveDrawTimer = 0 }
      const job = pendingDrawingSave
      pendingDrawingSave = null
      if (!job) return Promise.resolve()
      return fetch('/api/market/drawings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(job),
      }).then(() => notifyState(true)).catch(() => {})
    }

    function scheduleSaveDrawings() {
      if (!st.secid || !st.bars.length) return
      const sid = st.secid, iv = st.interval
      const payload = canvasDrawingsToO2(st.drawings, st.bars, st.interval)
      klineDrawingBus.notifyDrawingsChanged(sid, iv, payload, sourceId)
      notifyState()
      // note: payload marks user-owned / edited drawings so backend can expose user_modified;
      // drawings are stored per symbol and re-anchored by absolute time on every interval.
      pendingDrawingSave = { secid: sid, interval: iv, drawings: payload }
      clearTimeout(saveDrawTimer)
      saveDrawTimer = setTimeout(() => {
        saveDrawTimer = 0
        flushPendingDrawingSave()
      }, 320)
    }

    async function runSymbolSearch(query, target) {
      const qs = String(query || '').trim()
      if (!qs) {
        if (target === 'cmp') { st.cmpSearchItems = []; renderCompareModal('') }
        else { st.searchItems = []; renderSymbolSearchModal('') }
        return
      }
      st.searchLoading = true
      try {
        const r = await fetch('/api/market/search?q=' + encodeURIComponent(qs))
        const res = await r.json()
        const items = (res && res.ok && Array.isArray(res.items)) ? res.items : []
        if (target === 'cmp') { st.cmpSearchItems = items; renderCompareModal(qs) }
        else { st.searchItems = items; renderSymbolSearchModal(qs) }
      } catch (_e) {} finally {
        st.searchLoading = false
      }
    }

    // -----------------------------------------------------------------------
    // Layout & Coordinate Projection
    // -----------------------------------------------------------------------
    function getOrderedSubPanes() {
      const items = []
      for (const c of st.compares) {
        if (c.scaleMode === 'pane') {
          items.push({ kind: 'compare_pane', cmp: c, paneKey: 'cmp:' + c.id, collapsed: !c.visible })
        }
      }
      for (const ind of st.indicators) {
        if (ind.type === 'news_flow') {
          if (!ind.params || ind.params.showSub !== false) {
            items.push({ kind: 'indicator_pane', ind, paneKey: 'ind:' + ind.id, collapsed: !ind.visible })
          }
        } else if (ind.pane === 'sub') {
          items.push({ kind: 'indicator_pane', ind, paneKey: 'ind:' + ind.id, collapsed: !ind.visible })
        }
      }
      const byKey = new Map(items.map((x) => [x.paneKey, x]))
      const knownCmpKeys = new Set(st.compares.map((c) => 'cmp:' + c.id))
      for (const arr of Object.values(st.comparesBySymbol || {})) {
        for (const c of (arr || [])) if (c && c.id) knownCmpKeys.add('cmp:' + c.id)
      }
      const nextOrder = []
      for (const k of (st.subPaneOrder || [])) {
        if (nextOrder.includes(k)) continue
        if (byKey.has(k) || (k.startsWith('cmp:') && knownCmpKeys.has(k))) nextOrder.push(k)
      }
      for (const x of items) {
        if (!nextOrder.includes(x.paneKey)) nextOrder.push(x.paneKey)
      }
      st.subPaneOrder = nextOrder
      return nextOrder.filter((k) => byKey.has(k)).map((k) => byKey.get(k))
    }

    function computeLayout(W, H) {
      const leftAxisW = hasLeftPriceAxis() ? AXIS_LEFT_W : 0
      const plotLeft = leftAxisW
      const plotW = Math.max(120, W - AXIS_RIGHT_W - leftAxisW)
      const availH = Math.max(120, H - AXIS_BOTTOM_H)
      const subs = getOrderedSubPanes()
      const expandedSubs = subs.filter((s) => !s.collapsed)
      const collapsedCnt = subs.length - expandedSubs.length
      const collapsedTotalH = collapsedCnt * COLLAPSED_SUB_H
      const flexAvailH = Math.max(120, availH - collapsedTotalH)
      const subWeight = expandedSubs.length === 0 ? 0 : expandedSubs.length === 1 ? 0.21 : expandedSubs.length === 2 ? 0.17 : 0.135
      const mainH = Math.floor(flexAvailH * Math.max(0.42, 1 - subWeight * expandedSubs.length))
      const panes = [{ kind: 'main', top: 0, height: mainH }]
      let y = mainH
      const expandedRemH = Math.max(0, flexAvailH - mainH)
      let expIdx = 0
      let expUsed = 0
      subs.forEach((s) => {
        let h
        if (s.collapsed) {
          h = COLLAPSED_SUB_H
        } else {
          expIdx++
          h = expIdx === expandedSubs.length
            ? Math.max(36, expandedRemH - expUsed)
            : Math.floor(expandedRemH / expandedSubs.length)
          expUsed += h
        }
        panes.push({ ...s, top: y, height: h })
        y += h
      })
      return { W, H, leftAxisW, plotLeft, plotW, availH, panes }
    }

    function idxToX(idx, layout) { return layout.plotLeft + ((idx - st.viewStart) / Math.max(1e-6, st.viewEnd - st.viewStart)) * layout.plotW }
    function xToIdx(x, layout) { return st.viewStart + ((x - layout.plotLeft) / Math.max(1, layout.plotW)) * (st.viewEnd - st.viewStart) }
    function priceToY(val, pane, range, sm = 'normal') {
      const frac = sm === 'log'
        ? (Math.log(Math.max(1e-6, val)) - Math.log(Math.max(1e-6, range.minP))) / Math.max(1e-9, Math.log(Math.max(1e-6, range.maxP)) - Math.log(Math.max(1e-6, range.minP)))
        : (val - range.minP) / Math.max(1e-9, range.maxP - range.minP)
      return pane.top + pane.height * (1 - frac)
    }
    function yToPrice(y, pane, range, sm = 'normal') {
      const frac = 1 - (y - pane.top) / Math.max(1, pane.height)
      if (sm === 'log') {
        const a = Math.log(Math.max(1e-6, range.minP)), b = Math.log(Math.max(1e-6, range.maxP))
        return Math.exp(a + frac * (b - a))
      }
      return range.minP + frac * (range.maxP - range.minP)
    }

    // -----------------------------------------------------------------------
    // Drawing Handles & Canvas Rendering
    // -----------------------------------------------------------------------
    function getDrawingHandles(d, layout, mainPane, range, sm) {
      const mapP = (pr) => sm === 'pct' ? ((pr - range.baseClose) / range.baseClose) * 100 : pr
      const x1 = idxToX(d.p1.idx + 0.5, layout), y1 = priceToY(mapP(d.p1.price), mainPane, range, sm)
      if (d.kind === 'horizontal-line') return [{ key: 'p1', x: layout.plotLeft + layout.plotW * 0.5, y: y1, cursor: 'ns-resize' }]
      if (d.kind === 'text') return [{ key: 'p1', x: x1, y: y1, cursor: 'move' }]
      const x2 = d.p2 ? idxToX(d.p2.idx + 0.5, layout) : x1
      const y2 = d.p2 ? priceToY(mapP(d.p2.price), mainPane, range, sm) : y1
      if (d.kind === 'long-position' || d.kind === 'short-position') {
        const isLong = d.kind === 'long-position'
        const stopP = d.stop != null ? d.stop : (isLong ? d.p1.price - Math.abs(d.p2.price - d.p1.price) * 0.45 : d.p1.price + Math.abs(d.p2.price - d.p1.price) * 0.45)
        const yStop = priceToY(mapP(stopP), mainPane, range, sm)
        const lx = Math.min(x1, x2), rx = Math.max(lx + 40, Math.max(x1, x2)), mx = (lx + rx) / 2
        return [
          { key: 'entry', x: lx, y: y1, cursor: 'move' },
          { key: 'width', x: rx, y: y1, cursor: 'ew-resize' },
          { key: 'target', x: mx, y: y2, cursor: 'ns-resize' },
          { key: 'stop', x: mx, y: yStop, cursor: 'ns-resize' },
        ]
      }
      if (d.kind === 'parallel-channel') {
        const refPx = st.bars.length ? st.bars[st.bars.length - 1].close : 100
        const offP = d.offsetPrice != null ? d.offsetPrice : refPx * 0.04
        const yMidOff = priceToY(mapP((d.p1.price + d.p2.price) / 2 + offP), mainPane, range, sm)
        return [
          { key: 'p1', x: x1, y: y1, cursor: 'move' },
          { key: 'p2', x: x2, y: y2, cursor: 'move' },
          { key: 'offset', x: (x1 + x2) / 2, y: yMidOff, cursor: 'ns-resize' },
        ]
      }
      return [{ key: 'p1', x: x1, y: y1, cursor: 'move' }, { key: 'p2', x: x2, y: y2, cursor: 'move' }]
    }

    function scheduleChartRender() {
      if (renderRaf) return
      renderRaf = requestAnimationFrame(() => {
        renderRaf = 0
        renderChart()
      })
    }

    function renderChart() {
      const c = canvasRef.value, wrap = canvasWrapRef.value
      if (!c || !wrap) return
      const rect = wrap.getBoundingClientRect()
      const W = Math.floor(rect.width), H = Math.floor(rect.height)
      if (W <= 0 || H <= 0) return

      const dpr = window.devicePixelRatio || 1
      if (c.width !== Math.round(W * dpr) || c.height !== Math.round(H * dpr)) {
        c.width = Math.round(W * dpr); c.height = Math.round(H * dpr)
      }
      const g = c.getContext('2d')
      g.setTransform(dpr, 0, 0, dpr, 0, 0)

      const bg = cssVar('--tv-bg') || '#ffffff'
      const gridCol = cssVar('--tv-grid') || 'rgba(19,23,34,0.06)'
      const borderCol = cssVar('--tv-border') || '#e0e3eb'
      const text3 = cssVar('--tv-text-3') || '#787b86'
      const upCol = cssVar('--tv-up') || '#089981'
      const dnCol = cssVar('--tv-dn') || '#f23645'
      const blueCol = cssVar('--tv-blue') || '#2962ff'
      const fontMono = cssVar('--tv-font-mono') || '"Consolas", "Microsoft YaHei", "PingFang SC", "Noto Sans SC", sans-serif'
      const fontSans = cssVar('--tv-font-sans') || '"Microsoft YaHei", "PingFang SC", "Noto Sans SC", sans-serif'

      g.fillStyle = bg
      g.fillRect(0, 0, W, H)

      const bars = st.bars
      if (!bars.length) return

      const layout = computeLayout(W, H)
      st.layout = layout
      const sm = effectiveMainScaleMode()
      const legEl = q('.tvw-legend')
      if (legEl) legEl.classList.toggle('has-left-axis', layout.leftAxisW > 0)

      const scopeFilter = st.markerScope || 'all'
      const visibleMarkersAll = (st.markers || []).filter((mk) => scopeFilter === 'all' || (mk.scope || 'company') === scopeFilter)
      const newsIndCtx = { markers: visibleMarkersAll, interval: st.interval, timeToBarIdx }
      const computedInds = new Map()
      for (const inst of st.indicators) {
        if (!inst.visible) continue
        try {
          computedInds.set(inst.id, inst.type === 'pine' ? getPineInstResult(inst, bars) : computeIndicatorInstance(inst, bars, newsIndCtx))
        } catch (_e) {}
      }

      const loIdx = Math.max(0, Math.floor(st.viewStart) - 1)
      const hiIdx = Math.min(bars.length - 1, Math.ceil(st.viewEnd) + 1)
      const anchorIdx = Math.max(0, Math.min(bars.length - 1, Math.floor(st.viewStart)))
      const baseClose = bars[anchorIdx] ? bars[anchorIdx].close : bars[0].close
      const visibleSpan = Math.max(1, st.viewEnd - st.viewStart)
      const barW = layout.plotW / visibleSpan
      const candleW = Math.max(1.5, Math.min(22, barW * 0.68))

      const drawRightPill = (x, y, text, pillBg, pillFg) => {
        const h = 18, py = Math.round(y - h / 2)
        g.save(); g.fillStyle = pillBg; g.fillRect(x, py, AXIS_RIGHT_W, h)
        g.font = '600 10.5px ' + fontMono; g.fillStyle = pillFg; g.textAlign = 'left'
        g.fillText(text, x + 6, py + 12.5); g.restore()
      }
      const drawLeftPill = (y, text, pillBg, pillFg) => {
        const h = 18, py = Math.round(y - h / 2)
        g.save(); g.fillStyle = pillBg; g.fillRect(0, py, AXIS_LEFT_W, h)
        g.font = '600 10.5px ' + fontMono; g.fillStyle = pillFg; g.textAlign = 'right'
        g.fillText(text, AXIS_LEFT_W - 6, py + 12.5); g.textAlign = 'left'; g.restore()
      }
      const drawLine = (arr, color, width, dash, pane, range, mode, tf = null) => {
        g.save(); g.strokeStyle = color; g.lineWidth = width; g.setLineDash(dash || []); g.beginPath()
        let started = false
        for (let i = loIdx; i <= hiIdx; i++) {
          const raw = arr[i]; if (raw == null || !Number.isFinite(raw)) { started = false; continue }
          const x = idxToX(i + 0.5, layout), y = priceToY(tf ? tf(raw, i) : raw, pane, range, mode)
          if (!started) { g.moveTo(x, y); started = true } else g.lineTo(x, y)
        }
        g.stroke(); g.restore()
      }
      const drawBand = (up, mid, dn, color, width, dash, pane, range, mode, tf) => {
        g.save(); g.fillStyle = hexToRgba(color, 0.06); g.beginPath()
        let started = false; const dnPts = []
        for (let i = loIdx; i <= hiIdx; i++) {
          if (up[i] == null || dn[i] == null) continue
          const x = idxToX(i + 0.5, layout), yu = priceToY(tf(up[i]), pane, range, mode), yd = priceToY(tf(dn[i]), pane, range, mode)
          if (!started) { g.moveTo(x, yu); started = true } else g.lineTo(x, yu)
          dnPts.push([x, yd])
        }
        for (let j = dnPts.length - 1; j >= 0; j--) g.lineTo(dnPts[j][0], dnPts[j][1])
        g.closePath(); g.fill(); g.restore()
        drawLine(up, color, width, dash, pane, range, mode, tf)
        if (mid) drawLine(mid, color, 1, [3, 3], pane, range, mode, tf)
        drawLine(dn, color, width, dash, pane, range, mode, tf)
      }

      // ---- News Sentiment Flow helpers (Fritsch-Carlson Monotone Cubic Spline + 3-state coloring) ----
      const splitCol = '#d97706'
      const traceMonotoneNews = (pts, smooth, startWithMove = true) => {
        const len = pts.length
        if (!len) return
        if (startWithMove) g.moveTo(pts[0].x, pts[0].y)
        else g.lineTo(pts[0].x, pts[0].y)
        if (len === 1) return
        if (!smooth || len === 2) {
          for (let i = 1; i < len; i++) g.lineTo(pts[i].x, pts[i].y)
          return
        }
        const dx = new Array(len - 1), dy = new Array(len - 1), m = new Array(len - 1)
        for (let i = 0; i < len - 1; i++) {
          dx[i] = pts[i + 1].x - pts[i].x
          dy[i] = pts[i + 1].y - pts[i].y
          m[i] = dx[i] ? dy[i] / dx[i] : 0
        }
        const tang = new Array(len)
        tang[0] = m[0]; tang[len - 1] = m[len - 2]
        for (let i = 1; i < len - 1; i++) {
          if (m[i - 1] * m[i] <= 0) tang[i] = 0
          else {
            const w1 = 2 * dx[i] + dx[i - 1], w2 = dx[i] + 2 * dx[i - 1]
            tang[i] = (w1 + w2) / (w1 / m[i - 1] + w2 / m[i])
          }
        }
        for (let i = 0; i < len - 1; i++) {
          const h = dx[i] / 3
          g.bezierCurveTo(
            pts[i].x + h, pts[i].y + tang[i] * h,
            pts[i + 1].x - h, pts[i + 1].y - tang[i + 1] * h,
            pts[i + 1].x, pts[i + 1].y,
          )
        }
      }
      const clipNewsSplitMask = (splitMask, wantSplit, top, bottom) => {
        const rightEdge = layout.plotLeft + layout.plotW
        g.beginPath()
        let i = loIdx
        while (i <= hiIdx) {
          if (!!splitMask[i] !== wantSplit) { i++; continue }
          const start = i
          while (i <= hiIdx && !!splitMask[i] === wantSplit) i++
          const x0 = start === loIdx ? layout.plotLeft : idxToX(start, layout)
          const x1 = i > hiIdx ? rightEdge : idxToX(i, layout)
          g.rect(x0, top, Math.max(0, x1 - x0), bottom - top)
        }
        g.clip()
      }
      const drawNewsRegimeShading = (res, top, bottom) => {
        const h = bottom - top
        for (let i = loIdx; i <= hiIdx; i++) {
          const v = res.flowScore[i] || 0
          const x = idxToX(i, layout)
          if (res.splitRegime[i]) {
            g.fillStyle = hexToRgba(splitCol, 0.11)
            g.fillRect(x, top, Math.max(1, barW), h)
          } else if (Math.abs(v) >= 0.18) {
            const alpha = Math.min(0.14, Math.abs(v) * 0.12)
            g.fillStyle = hexToRgba(v > 0 ? upCol : dnCol, alpha)
            g.fillRect(x, top, Math.max(1, barW), h)
          }
        }
      }
      const drawNewsFlowBand = (res, params, top, bottom, isOverlay) => {
        const h = bottom - top
        if (h < 16) return
        const midY = top + h * 0.5
        const valToY = (v) => midY - Math.max(-1, Math.min(1, v)) * (h * 0.44)
        const smooth = params.smoothCurve !== false
        const pts = []
        for (let i = loIdx; i <= hiIdx; i++) pts.push({ x: idxToX(i + 0.5, layout), y: valToY(res.flowScore[i] || 0) })
        if (!pts.length) return

        // Reference guides
        if (!isOverlay) {
          g.save()
          g.strokeStyle = gridCol; g.lineWidth = 1; g.setLineDash([3, 3])
          for (const lv of [0.45, -0.45]) {
            const y = Math.round(valToY(lv)) + 0.5
            g.beginPath(); g.moveTo(layout.plotLeft, y); g.lineTo(layout.plotLeft + layout.plotW, y); g.stroke()
          }
          g.setLineDash([])
          g.strokeStyle = borderCol
          g.beginPath(); g.moveTo(layout.plotLeft, Math.round(midY) + 0.5); g.lineTo(layout.plotLeft + layout.plotW, Math.round(midY) + 0.5); g.stroke()
          g.restore()
        } else {
          g.save()
          g.strokeStyle = gridCol; g.lineWidth = 1; g.setLineDash([3, 3])
          g.beginPath(); g.moveTo(layout.plotLeft, Math.round(midY) + 0.5); g.lineTo(layout.plotLeft + layout.plotW, Math.round(midY) + 0.5); g.stroke()
          g.restore()
        }

        // Layer 1: 3-state baseline area fill
        if (params.layerArea !== false) {
          const aTop = isOverlay ? 0.26 : 0.36, aBot = isOverlay ? 0.02 : 0.035
          const yPeakUp = valToY(1), yPeakDn = valToY(-1)
          const fillClippedArea = (wantSplit, upper, colHex) => {
            g.save()
            clipNewsSplitMask(res.splitRegime, wantSplit, top, bottom)
            g.beginPath()
            if (upper) g.rect(layout.plotLeft, top, layout.plotW, midY - top)
            else g.rect(layout.plotLeft, midY, layout.plotW, bottom - midY)
            g.clip()
            const gr = upper ? g.createLinearGradient(0, yPeakUp, 0, midY) : g.createLinearGradient(0, midY, 0, yPeakDn)
            gr.addColorStop(0, hexToRgba(colHex, upper ? aTop : aBot))
            gr.addColorStop(1, hexToRgba(colHex, upper ? aBot : aTop))
            g.fillStyle = gr
            g.beginPath()
            g.moveTo(pts[0].x, midY)
            traceMonotoneNews(pts, smooth, false)
            g.lineTo(pts[pts.length - 1].x, midY)
            g.closePath(); g.fill()
            g.restore()
          }
          fillClippedArea(false, true, upCol)
          fillClippedArea(false, false, dnCol)
          fillClippedArea(true, true, splitCol)
          fillClippedArea(true, false, splitCol)
        }

        // Layer 2: Impulse histogram bars
        if (params.layerImpulse) {
          const hw = Math.max(2.5, Math.min(8, barW * 0.4))
          for (let i = loIdx; i <= hiIdx; i++) {
            const mk = res.markerByBar[i]; if (!mk) continue
            const x = idxToX(i + 0.5, layout)
            if (res.conflicted[i]) {
              const halfH = Math.min(h * 0.36, ((res.strength[i] || 1) / 2.6) * (h * 0.34))
              g.fillStyle = hexToRgba(splitCol, isOverlay ? 0.52 : 0.78)
              g.fillRect(x - hw / 2, midY - halfH, hw, halfH * 2)
            } else if (Math.abs(res.impulse[i] || 0) > 0.05) {
              const y = valToY(res.impulse[i])
              g.fillStyle = hexToRgba(res.impulse[i] > 0 ? upCol : dnCol, isOverlay ? 0.46 : 0.72)
              g.fillRect(x - hw / 2, Math.min(midY, y), hw, Math.max(2, Math.abs(y - midY)))
            }
          }
        }

        // Layer 3: 3-state smooth flow curve (skip flat 0.0 runs so zero baseline is never tinted red/green)
        if (params.layerLine) {
          const lw = isOverlay ? 1.4 : 1.9
          const activeRuns = []
          let rIdx = 0
          while (rIdx < pts.length) {
            if (Math.abs(res.flowScore[loIdx + rIdx] || 0) <= 0.005) { rIdx++; continue }
            const a = Math.max(0, rIdx - 1)
            while (rIdx < pts.length && Math.abs(res.flowScore[loIdx + rIdx] || 0) > 0.005) rIdx++
            const b = Math.min(pts.length - 1, rIdx)
            if (b > a) activeRuns.push(pts.slice(a, b + 1))
          }
          const strokeClipped = (wantSplit, upper, colHex) => {
            if (!activeRuns.length) return
            g.save()
            clipNewsSplitMask(res.splitRegime, wantSplit, top - 2, bottom + 2)
            if (!wantSplit) {
              g.beginPath()
              if (upper) g.rect(layout.plotLeft, top - 2, layout.plotW, midY - top + 2)
              else g.rect(layout.plotLeft, midY, layout.plotW, bottom - midY + 2)
              g.clip()
            }
            g.strokeStyle = colHex; g.lineWidth = lw; g.lineJoin = 'round'; g.lineCap = 'round'
            for (const run of activeRuns) {
              g.beginPath(); traceMonotoneNews(run, smooth, true); g.stroke()
            }
            g.restore()
          }
          strokeClipped(false, true, upCol)
          strokeClipped(false, false, dnCol)
          strokeClipped(true, true, splitCol)
        }

        // Layer 3b: Slow Narrative Trend curve (20-bar EMA dashed regime line)
        if (params.layerNarrative !== false && Array.isArray(res.narrativeScore) && res.narrativeScore.length) {
          const slowRuns = []
          let slowRun = []
          for (let i = loIdx; i <= hiIdx; i++) {
            const v = Number(res.narrativeScore[i] || 0)
            if (Math.abs(v) > 0.008) {
              slowRun.push({ x: idxToX(i + 0.5, layout), y: valToY(v) })
            } else {
              if (slowRun.length >= 2) slowRuns.push(slowRun)
              slowRun = []
            }
          }
          if (slowRun.length >= 2) slowRuns.push(slowRun)
          if (slowRuns.length) {
            const isDarkTheme = rootRef.value && rootRef.value.getAttribute('data-theme') === 'dark'
            g.save()
            g.setLineDash([4, 3])
            g.strokeStyle = isDarkTheme ? 'rgba(148, 163, 184, 0.78)' : 'rgba(71, 85, 105, 0.72)'
            g.lineWidth = isOverlay ? 1.1 : 1.35
            g.lineJoin = 'round'
            for (const seg of slowRuns) {
              g.beginPath()
              traceMonotoneNews(seg, smooth, true)
              g.stroke()
            }
            g.restore()
          }
        }

        // Layer 4: Event dots (borderless by default; white outline only on toggle or active focus)
        if (params.layerDots !== false) {
          for (let i = loIdx; i <= hiIdx; i++) {
            const mk = res.markerByBar[i]; if (!mk) continue
            const isRev = !!res.reversed[i]
            const x = idxToX(i + 0.5, layout), y = valToY(res.flowScore[i] || 0)
            const r = isRev ? (isOverlay ? 3.4 : 4.2) : Math.min(4.2, 2.2 + (res.strength[i] || 0.8) * 0.65)
            const col = isRev
              ? ((res.flowScore[i] || 0) >= 0 ? upCol : dnCol)
              : (res.conflicted[i] ? splitCol : ((res.impulse[i] || 0) >= 0 ? upCol : dnCol))
            const key = `${st.secid}|${String(mk.time || '').trim()}`
            const focused = st.activeEventKey === key || st.hoverIdx === i
            g.save()
            g.fillStyle = col
            g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill()
            if (params.layerDotStroke || focused) {
              g.strokeStyle = bg; g.lineWidth = focused ? 1.8 : 1.5; g.stroke()
            }
            g.restore()
            if (!isOverlay) {
              layout.eventHitboxes.push({ x, y, r: 10, mk, bar: bars[i], key, flowScore: res.flowScore[i], horizonHours: res.activeHorizon[i] })
            }
          }
        }

        // Layer 5: Reversal labels
        if (params.layerRevLabel !== false && !isOverlay) {
          for (let i = loIdx; i <= hiIdx; i++) {
            if (!res.reversed[i]) continue
            const x = idxToX(i + 0.5, layout), y = valToY(res.flowScore[i] || 0)
            const col = (res.flowScore[i] || 0) >= 0 ? upCol : dnCol
            g.save()
            g.font = '500 11px ' + fontSans; g.fillStyle = col; g.textAlign = 'center'
            g.fillText(lang() === 'en' ? 'Flip' : '逆转', x, (res.flowScore[i] || 0) >= 0 ? y - 9 : y + 15)
            g.restore()
          }
        }
      }

      // Vertical time grid (including reserved future timeline slots on the right)
      const stepBars = Math.max(1, Math.round(visibleSpan / Math.max(4, Math.floor(layout.plotW / 108))))
      const lastTickIdx = Math.max(bars.length - 1, Math.floor(st.viewEnd))
      const futureTimeline = getFutureTimeline(bars, st.interval, Math.max(48, lastTickIdx - bars.length + 8))
      const tickLabelForIdx = (i) => i < bars.length ? bars[i].shortTime : (futureTimeline[i - bars.length]?.shortTime || '')
      const xTicks = []
      for (let i = Math.max(0, Math.ceil(st.viewStart / stepBars) * stepBars); i <= lastTickIdx; i += stepBars) xTicks.push(i)
      if (bars.length <= lastTickIdx) {
        const xf = idxToX(bars.length + 0.5, layout)
        const near = xTicks.findIndex((i) => Math.abs(idxToX(i + 0.5, layout) - xf) < 72)
        if (near >= 0) xTicks[near] = bars.length
        else xTicks.push(bars.length)
        xTicks.sort((a, b) => a - b)
      }
      g.strokeStyle = gridCol; g.lineWidth = 1
      for (const i of xTicks) {
        const x = Math.round(idxToX(i + 0.5, layout)) + 0.5
        g.beginPath(); g.moveTo(x, 0); g.lineTo(x, layout.availH); g.stroke()
      }

      // Main pane range
      const mainPane = layout.panes[0]
      const mapVal = (p) => sm === 'pct' ? ((p - baseClose) / Math.max(1e-9, baseClose)) * 100 : p
      let mainRange
      if (!st.autoScale && Number.isFinite(st.manualYMin) && Number.isFinite(st.manualYMax) && st.manualYMax > st.manualYMin) {
        mainRange = { minP: st.manualYMin, maxP: st.manualYMax, baseClose }
      } else {
        let minP = Infinity, maxP = -Infinity
        for (let i = loIdx; i <= hiIdx; i++) {
          const b = bars[i]
          if (st.chartStyle === 'line' || st.chartStyle === 'area') { const v = mapVal(b.close); minP = Math.min(minP, v); maxP = Math.max(maxP, v) }
          else { minP = Math.min(minP, mapVal(b.low)); maxP = Math.max(maxP, mapVal(b.high)) }
        }
        for (const cmp of st.compares) {
          if (!cmp.visible || cmp.scaleMode !== 'pct' || !cmp.bars || !cmp.bars.length) continue
          const cBase = cmp.bars[anchorIdx] ? cmp.bars[anchorIdx].close : cmp.bars[0].close
          for (let i = loIdx; i <= hiIdx; i++) if (cmp.bars[i]) { const pv = ((cmp.bars[i].close - cBase) / Math.max(1e-9, cBase)) * 100; minP = Math.min(minP, pv); maxP = Math.max(maxP, pv) }
        }
        for (const inst of st.indicators) {
          if (!inst.visible || inst.pane !== 'main') continue
          const res = computedInds.get(inst.id); if (!res) continue
          if (inst.type === 'pine') {
            for (const pl of (res.plots || [])) {
              const s = pl.series || []
              for (let i = loIdx; i <= hiIdx; i++) {
                const v = s[i]
                if (v != null && Number.isFinite(v)) { const mv = mapVal(v); minP = Math.min(minP, mv); maxP = Math.max(maxP, mv) }
              }
            }
            for (const hl of (res.hlines || [])) {
              if (hl.price != null && Number.isFinite(hl.price)) { const mv = mapVal(hl.price); minP = Math.min(minP, mv); maxP = Math.max(maxP, mv) }
            }
            continue
          }
          if (!res.up || !res.dn) continue
          for (let i = loIdx; i <= hiIdx; i++) {
            if (res.up[i] != null) maxP = Math.max(maxP, mapVal(res.up[i]))
            if (res.dn[i] != null) minP = Math.min(minP, mapVal(res.dn[i]))
          }
        }
        if (!Number.isFinite(minP) || !Number.isFinite(maxP) || maxP <= minP) { minP = -10; maxP = 10 }
        const sp = maxP - minP
        const lCnt = st.indicators.filter((x) => x.visible && x.pane === 'main').length + st.compares.filter((c) => c.visible && c.scaleMode !== 'pane').length
        mainRange = { minP: sm === 'log' ? Math.max(0.01, minP - sp * 0.11) : minP - sp * 0.11, maxP: maxP + sp * (lCnt >= 4 ? 0.25 : 0.18), baseClose }
      }
      mainPane.range = mainRange

      // Y ticks
      g.font = '500 10.5px ' + fontMono; g.textAlign = 'left'
      for (const v of niceTicks(mainRange.minP, mainRange.maxP, Math.max(4, Math.floor(mainPane.height / 54)))) {
        const y = Math.round(priceToY(v, mainPane, mainRange, sm)) + 0.5
        if (y < mainPane.top + 12 || y > mainPane.top + mainPane.height - 8) continue
        g.strokeStyle = gridCol; g.beginPath(); g.moveTo(layout.plotLeft, y); g.lineTo(layout.plotLeft + layout.plotW, y); g.stroke()
        g.fillStyle = text3; g.fillText(sm === 'pct' ? `${v >= 0 ? '+' : ''}${v.toFixed(1)}%` : fmtPrice(v, baseClose), layout.plotLeft + layout.plotW + 6, y + 3.5)
      }
      if (sm === 'pct') {
        const y0 = Math.round(priceToY(0, mainPane, mainRange, 'normal')) + 0.5
        if (y0 > mainPane.top && y0 < mainPane.top + mainPane.height) {
          g.strokeStyle = borderCol; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(layout.plotLeft, y0); g.lineTo(layout.plotLeft + layout.plotW, y0); g.stroke(); g.setLineDash([])
        }
      }

      // Main Plot Clip
      layout.eventHitboxes = []
      g.save(); g.beginPath(); g.rect(layout.plotLeft, mainPane.top, layout.plotW, mainPane.height); g.clip()

      // Main-Pane News Flow Overlays (rendered behind candlesticks)
      for (const inst of st.indicators) {
        if (!inst.visible || inst.type !== 'news_flow') continue
        const res = computedInds.get(inst.id); if (!res) continue
        const np = inst.params || {}
        if (np.showMainBg) drawNewsRegimeShading(res, mainPane.top, mainPane.top + mainPane.height)
        if (np.showMainBand) {
          const bandH = Math.round(mainPane.height * 0.22)
          drawNewsFlowBand(res, np, mainPane.top + mainPane.height - bandH - 4, mainPane.top + mainPane.height - 4, true)
        }
      }

      // Main Price Series
      if (st.chartStyle === 'line' || st.chartStyle === 'area') {
        if (st.chartStyle === 'area') {
          const grad = g.createLinearGradient(0, mainPane.top, 0, mainPane.top + mainPane.height)
          grad.addColorStop(0, hexToRgba(blueCol, 0.22)); grad.addColorStop(1, hexToRgba(blueCol, 0.0))
          g.fillStyle = grad; g.beginPath(); let fx = null, lx = null
          for (let i = loIdx; i <= hiIdx; i++) { const x = idxToX(i + 0.5, layout), y = priceToY(mapVal(bars[i].close), mainPane, mainRange, sm); if (fx === null) { g.moveTo(x, y); fx = x } else g.lineTo(x, y); lx = x }
          if (fx !== null) { g.lineTo(lx, mainPane.top + mainPane.height); g.lineTo(fx, mainPane.top + mainPane.height); g.closePath(); g.fill() }
        }
        g.strokeStyle = blueCol; g.lineWidth = 1.8; g.beginPath()
        for (let i = loIdx; i <= hiIdx; i++) { const x = idxToX(i + 0.5, layout), y = priceToY(mapVal(bars[i].close), mainPane, mainRange, sm); if (i === loIdx) g.moveTo(x, y); else g.lineTo(x, y) }
        g.stroke()
      } else {
        const hollow = st.chartStyle === 'hollow'
        for (let i = loIdx; i <= hiIdx; i++) {
          const b = bars[i], isUp = b.close >= b.open, col = isUp ? upCol : dnCol, cx = Math.round(idxToX(i + 0.5, layout)) + 0.5
          const yO = priceToY(mapVal(b.open), mainPane, mainRange, sm), yC = priceToY(mapVal(b.close), mainPane, mainRange, sm)
          const yH = priceToY(mapVal(b.high), mainPane, mainRange, sm), yL = priceToY(mapVal(b.low), mainPane, mainRange, sm)
          g.strokeStyle = col; g.lineWidth = 1; g.beginPath(); g.moveTo(cx, yH); g.lineTo(cx, yL); g.stroke()
          const bx = Math.round(cx - candleW / 2), bw = Math.max(1, Math.round(candleW)), bt = Math.min(yO, yC), bh = Math.max(1, Math.abs(yC - yO))
          if (hollow && isUp) { g.fillStyle = bg; g.fillRect(bx, bt, bw, bh); g.strokeStyle = col; g.lineWidth = 1.1; g.strokeRect(bx + 0.5, bt + 0.5, Math.max(1, bw - 1), Math.max(1, bh - 1)) }
          else { g.fillStyle = col; g.fillRect(bx, bt, bw, bh) }
        }
      }

      // Main Overlay Indicators + Pine Overlay Scripts
      for (const inst of st.indicators) {
        if (!inst.visible || inst.pane !== 'main') continue
        const res = computedInds.get(inst.id); if (!res) continue
        const dash = inst.style && inst.style.dash ? [4, 4] : [], w = (inst.style && inst.style.width) || 1.3, col = (inst.style && inst.style.color) || '#2962ff', stUp = (inst.style && inst.style.upColor) || upCol, stDn = (inst.style && inst.style.dnColor) || dnCol, c2 = (inst.style && inst.style.color2) || '#f23645'
        if (['ma', 'ema', 'wma', 'hma', 'vwma', 'dema', 'vwap'].includes(inst.type)) drawLine(res.line, col, w, dash, mainPane, mainRange, sm, mapVal)
        else if (['boll', 'kc', 'dc', 'env'].includes(inst.type)) drawBand(res.up, res.mid, res.dn, col, w, dash, mainPane, mainRange, sm, mapVal)
        else if (inst.type === 'supertrend') {
          for (let i = Math.max(1, loIdx); i <= hiIdx; i++) {
            if (res.line[i] == null || res.line[i - 1] == null) continue
            g.strokeStyle = res.dir[i] === 1 ? stUp : stDn; g.lineWidth = w
            g.beginPath(); g.moveTo(idxToX(i - 0.5, layout), priceToY(mapVal(res.line[i - 1]), mainPane, mainRange, sm)); g.lineTo(idxToX(i + 0.5, layout), priceToY(mapVal(res.line[i]), mainPane, mainRange, sm)); g.stroke()
          }
        } else if (inst.type === 'sar') {
          for (let i = loIdx; i <= hiIdx; i++) { if (res.line[i] == null) continue; g.fillStyle = res.dir[i] === 1 ? stUp : stDn; g.beginPath(); g.arc(idxToX(i + 0.5, layout), priceToY(mapVal(res.line[i]), mainPane, mainRange, sm), 2.1, 0, Math.PI * 2); g.fill() }
        } else if (inst.type === 'ichimoku') {
          for (let i = Math.max(1, loIdx); i <= hiIdx; i++) {
            if (res.spanA[i] == null || res.spanB[i] == null || res.spanA[i - 1] == null || res.spanB[i - 1] == null) continue
            const x0 = idxToX(i - 0.5, layout), x1 = idxToX(i + 0.5, layout)
            g.fillStyle = hexToRgba(res.spanA[i] >= res.spanB[i] ? upCol : dnCol, 0.10)
            g.beginPath(); g.moveTo(x0, priceToY(mapVal(res.spanA[i - 1]), mainPane, mainRange, sm)); g.lineTo(x1, priceToY(mapVal(res.spanA[i]), mainPane, mainRange, sm))
            g.lineTo(x1, priceToY(mapVal(res.spanB[i]), mainPane, mainRange, sm)); g.lineTo(x0, priceToY(mapVal(res.spanB[i - 1]), mainPane, mainRange, sm)); g.closePath(); g.fill()
          }
          drawLine(res.tenkan, col, w, [], mainPane, mainRange, sm, mapVal)
          drawLine(res.kijun, c2, w, [], [], mainPane, mainRange, sm, mapVal)
        } else if (inst.type === 'pine') {
          for (const pl of res.plots) drawLine(pl.series, pl.color, pl.width, [], mainPane, mainRange, sm, mapVal)
          for (const sh of res.shapes) {
            for (let i = loIdx; i <= hiIdx; i++) {
              if (!sh.cond[i]) continue
              const b = bars[i], cx = idxToX(i + 0.5, layout), below = sh.location.includes('below')
              const yb = priceToY(mapVal(below ? b.low : b.high), mainPane, mainRange, sm), y = below ? yb + 12 : yb - 12
              g.fillStyle = sh.color; g.beginPath()
              if (below) { g.moveTo(cx, y - 6); g.lineTo(cx - 5, y + 3); g.lineTo(cx + 5, y + 3) }
              else { g.moveTo(cx, y + 6); g.lineTo(cx - 5, y - 3); g.lineTo(cx + 5, y - 3) }
              g.closePath(); g.fill()
              if (sh.text) { g.font = '700 9.5px ' + fontMono; g.textAlign = 'center'; g.fillText(sh.text, cx, below ? y + 13 : y - 6); g.textAlign = 'left' }
            }
          }
        }
      }

      // Multi-Symbol Overlays on Main Pane
      let leftAxisOwner = null
      const rightOverlayPills = []
      for (const cmp of st.compares) {
        if (!cmp.visible || cmp.scaleMode === 'pane' || !cmp.bars || !cmp.bars.length) continue
        const cBars = cmp.bars, cAnchor = cBars[anchorIdx] ? cBars[anchorIdx].close : cBars[0].close
        if (cmp.scaleMode === 'pct') {
          const pctArr = cBars.map((b) => ((b.close - cAnchor) / Math.max(1e-9, cAnchor)) * 100)
          drawLine(pctArr, cmp.color, 1.8, [], mainPane, mainRange, 'normal')
          const lp = pctArr[cBars.length - 1]
          rightOverlayPills.push({ y: priceToY(lp, mainPane, mainRange, 'normal'), lbl: `${lp >= 0 ? '+' : ''}${lp.toFixed(1)}%`, color: cmp.color })
        } else if (cmp.scaleMode === 'left') {
          let cRange
          if (!leftAxisOwner && !st.leftAutoScale && Number.isFinite(st.leftYMin) && Number.isFinite(st.leftYMax)) {
            cRange = { minP: st.leftYMin, maxP: st.leftYMax }
          } else {
            let cMin = Infinity, cMax = -Infinity
            for (let i = loIdx; i <= hiIdx; i++) if (cBars[i]) { cMin = Math.min(cMin, cBars[i].low); cMax = Math.max(cMax, cBars[i].high) }
            const sp = Math.max(1e-4, cMax - cMin); cRange = { minP: cMin - sp * 0.12, maxP: cMax + sp * 0.18 }
          }
          if (!leftAxisOwner) leftAxisOwner = { cmp, cBars, cRange }
          drawLine(cBars.map((b) => b.close), cmp.color, 1.8, [], mainPane, cRange, 'normal')
        }
      }

      // Last Price Dashed Line
      const lastBar = bars[bars.length - 1], lastCol = lastBar.close >= lastBar.open ? upCol : dnCol
      const lastY = Math.round(priceToY(mapVal(lastBar.close), mainPane, mainRange, sm)) + 0.5
      if (lastY >= mainPane.top && lastY <= mainPane.top + mainPane.height) {
        g.strokeStyle = hexToRgba(lastCol, 0.72); g.lineWidth = 1; g.setLineDash([2, 3])
        g.beginPath(); g.moveTo(layout.plotLeft, lastY); g.lineTo(layout.plotLeft + layout.plotW, lastY); g.stroke(); g.setLineDash([])
      }

      // Real O2 Event Markers (from /api/market/kline markers)
      const visibleMarkers = visibleMarkersAll
      if (st.showMarkers && visibleMarkers.length) {
        const seenIdx = new Set()
        for (const mk of visibleMarkers) {
          const mt = String(mk.time || '').trim()
          if (!mt || !Number.isFinite(parseChartTimeMs(mt))) continue
          const bIdx = timeToBarIdx(mt, bars, st.interval)
          if (bIdx == null || bIdx < loIdx || bIdx > hiIdx || seenIdx.has(bIdx)) continue
          seenIdx.add(bIdx)
          const ex = idxToX(bIdx + 0.5, layout), ey = mainPane.top + mainPane.height - 26
          const sent = mk.sentiment || 'neutral'
          const conflicted = !!mk.conflicted
          const ec = sent === 'bullish'
            ? upCol
            : (sent === 'bearish' ? dnCol : (conflicted ? '#f59e0b' : (mk.color || '#64748b')))
          const key = `${st.secid}|${mt}`
          const act = st.activeEventKey === key
          g.fillStyle = act ? ec : bg; g.strokeStyle = ec; g.lineWidth = 1.4
          g.beginPath(); g.arc(ex, ey, 9, 0, Math.PI * 2); g.fill(); g.stroke()
          const badge = lang() === 'zh' ? '讯' : 'N'
          g.font = '600 10px ' + fontSans; g.fillStyle = act ? '#fff' : ec; g.textAlign = 'center'
          g.fillText(badge, ex, ey + 3.5)
          if (sent === 'bullish' || sent === 'bearish') {
            g.font = '700 9px ' + fontSans
            g.fillText(sent === 'bullish' ? '▲' : '▼', ex, ey - 11)
          } else if (conflicted) {
            g.font = '700 8px ' + fontSans
            g.fillText('◆', ex, ey - 11)
          }
          g.textAlign = 'left'
          layout.eventHitboxes.push({ x: ex, y: ey, r: 12, mk, bar: bars[bIdx], key })
        }
      }
      g.restore() // end main clip

      // Left Price Axis
      if (layout.leftAxisW > 0 && leftAxisOwner) {
        const { cmp, cBars, cRange } = leftAxisOwner
        mainPane.leftRange = cRange; mainPane.leftRef = cBars[cBars.length - 1].close
        g.strokeStyle = borderCol; g.lineWidth = 1; g.beginPath(); g.moveTo(layout.leftAxisW - 0.5, 0); g.lineTo(layout.leftAxisW - 0.5, layout.availH); g.stroke()
        g.font = '500 10.5px ' + fontMono; g.fillStyle = cmp.color; g.textAlign = 'right'
        for (const v of niceTicks(cRange.minP, cRange.maxP, Math.max(4, Math.floor(mainPane.height / 54)))) {
          const y = Math.round(priceToY(v, mainPane, cRange)) + 0.5
          if (y >= mainPane.top + 12 && y <= mainPane.top + mainPane.height - 8) g.fillText(fmtPrice(v, mainPane.leftRef), layout.leftAxisW - 6, y + 3.5)
        }
        g.textAlign = 'left'
        const ly = priceToY(cBars[cBars.length - 1].close, mainPane, cRange)
        if (ly >= mainPane.top + 8 && ly <= mainPane.top + mainPane.height - 8) drawLeftPill(ly, fmtPrice(cBars[cBars.length - 1].close), cmp.color, '#fff')
      }

      // Drawings
      const drawOne = (d, isSel, isDraft) => {
        const col = d.color || (d.owner === 'ai' ? cssVar('--tv-ai') : blueCol)
        const mapP = (pr) => sm === 'pct' ? ((pr - mainRange.baseClose) / Math.max(1e-9, mainRange.baseClose)) * 100 : pr
        const x1 = idxToX(d.p1.idx + 0.5, layout), y1 = priceToY(mapP(d.p1.price), mainPane, mainRange, sm)
        const x2 = d.p2 ? idxToX(d.p2.idx + 0.5, layout) : x1, y2 = d.p2 ? priceToY(mapP(d.p2.price), mainPane, mainRange, sm) : y1
        const lblText = d.label || d.text || ''
        g.save(); g.beginPath(); g.rect(layout.plotLeft, mainPane.top, layout.plotW, mainPane.height); g.clip()

        if (d.kind === 'horizontal-line') {
          g.strokeStyle = col; g.lineWidth = isSel ? 2 : 1.3; g.setLineDash(d.owner === 'ai' ? [5, 4] : [])
          g.beginPath(); g.moveTo(layout.plotLeft, y1); g.lineTo(layout.plotLeft + layout.plotW, y1); g.stroke(); g.setLineDash([])
          if (lblText) {
            g.font = '600 10.5px ' + fontSans; const tw = g.measureText(lblText).width, bx = layout.plotLeft + 12, by = y1 - 19
            g.fillStyle = bg; roundRect(g, bx, by, tw + 12, 16, 3); g.fill()
            g.fillStyle = hexToRgba(col, 0.13); roundRect(g, bx, by, tw + 12, 16, 3); g.fill()
            g.strokeStyle = hexToRgba(col, 0.38); g.lineWidth = 1; g.stroke()
            g.fillStyle = col; g.fillText(lblText, bx + 6, by + 11.5)
          }
        } else if (d.kind === 'trend-line' || d.kind === 'ray') {
          let ex = x2, ey = y2
          if (d.kind === 'ray' && Math.abs(x2 - x1) > 1) { const sl = (y2 - y1) / (x2 - x1); ex = x2 >= x1 ? layout.plotLeft + layout.plotW : layout.plotLeft; ey = y1 + sl * (ex - x1) }
          g.strokeStyle = col; g.lineWidth = isSel ? 2.2 : 1.5; g.beginPath(); g.moveTo(x1, y1); g.lineTo(ex, ey); g.stroke()
          if (lblText) {
            g.font = '600 10.5px ' + fontSans; const tw = g.measureText(lblText).width, lx = (x1 + x2) * 0.5 - tw * 0.5, ly = (y1 + y2) * 0.5 + 8
            g.fillStyle = bg; roundRect(g, lx - 5, ly, tw + 10, 16, 3); g.fill()
            g.fillStyle = hexToRgba(col, 0.12); roundRect(g, lx - 5, ly, tw + 10, 16, 3); g.fill()
            g.fillStyle = col; g.fillText(lblText, lx, ly + 11.5)
          }
        } else if (d.kind === 'parallel-channel') {
          const offP = d.offsetPrice != null ? d.offsetPrice : lastBar.close * 0.04
          const y1b = priceToY(mapP(d.p1.price + offP), mainPane, mainRange, sm), y2b = priceToY(mapP(d.p2.price + offP), mainPane, mainRange, sm)
          g.fillStyle = hexToRgba(col, 0.08); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.lineTo(x2, y2b); g.lineTo(x1, y1b); g.closePath(); g.fill()
          g.strokeStyle = col; g.lineWidth = isSel ? 2 : 1.4; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.moveTo(x1, y1b); g.lineTo(x2, y2b); g.stroke()
          g.setLineDash([4, 4]); g.strokeStyle = hexToRgba(col, 0.5); g.beginPath(); g.moveTo(x1, (y1 + y1b) / 2); g.lineTo(x2, (y2 + y2b) / 2); g.stroke(); g.setLineDash([])
        } else if (d.kind === 'rectangle') {
          const rx = Math.min(x1, x2), ry = Math.min(y1, y2), rw = Math.abs(x2 - x1), rh = Math.abs(y2 - y1)
          g.fillStyle = hexToRgba(col, 0.09); g.strokeStyle = col; g.lineWidth = isSel ? 2 : 1.25; g.fillRect(rx, ry, rw, rh); g.strokeRect(rx, ry, rw, rh)
          if (lblText) { g.font = '600 10.5px ' + fontSans; g.fillStyle = col; g.fillText(lblText, rx + 6, ry + 13) }
        } else if (d.kind === 'fib-retracement') {
          const levels = [0, 0.236, 0.382, 0.5, 0.618, 0.786, 1], cols = ['#787b86', '#f23645', '#f59e0b', '#089981', '#2962ff', '#6d28d9', '#787b86']
          const lx = Math.min(x1, x2), rx = Math.max(x1, x2)
          for (let i = 0; i < levels.length; i++) {
            const lv = levels[i], pr = d.p1.price + (d.p2.price - d.p1.price) * lv, ly = priceToY(mapP(pr), mainPane, mainRange, sm)
            if (i < levels.length - 1) {
              const lyN = priceToY(mapP(d.p1.price + (d.p2.price - d.p1.price) * levels[i + 1]), mainPane, mainRange, sm)
              g.fillStyle = hexToRgba(cols[i], 0.055); g.fillRect(lx, Math.min(ly, lyN), Math.max(24, rx - lx), Math.abs(lyN - ly))
            }
            g.strokeStyle = cols[i]; g.lineWidth = (lv === 0 || lv === 0.618 || lv === 1) ? 1.3 : 1; g.setLineDash(lv === 0 || lv === 1 ? [] : [3, 3])
            g.beginPath(); g.moveTo(lx, ly); g.lineTo(Math.max(lx + 40, rx), ly); g.stroke(); g.setLineDash([])
            g.font = '500 10px ' + fontMono; g.fillStyle = cols[i]; g.fillText(`${lv.toFixed(lv === 0 || lv === 1 ? 0 : 3)} (${fmtPrice(pr, baseClose)})`, lx + 4, ly - 3)
          }
        } else if (d.kind === 'price-range') {
          const rx = Math.min(x1, x2), ry = Math.min(y1, y2), rw = Math.abs(x2 - x1), rh = Math.abs(y2 - y1)
          const diff = d.p2.price - d.p1.price, pct = (diff / Math.max(1e-6, d.p1.price)) * 100, barsCnt = Math.abs(Math.round(d.p2.idx - d.p1.idx))
          const bc = diff >= 0 ? upCol : dnCol
          g.fillStyle = hexToRgba(bc, 0.13); g.strokeStyle = bc; g.lineWidth = 1.2; g.fillRect(rx, ry, rw, rh); g.strokeRect(rx, ry, rw, rh)
          const txt = `${diff >= 0 ? '+' : ''}${fmtPrice(diff, baseClose)} (${pct >= 0 ? '+' : ''}${pct.toFixed(2)}%) · ${barsCnt} ${t('bars_unit')}`
          g.font = '600 11px ' + fontMono; const tw = g.measureText(txt).width + 14, bx = rx + rw / 2 - tw / 2, by = diff >= 0 ? ry - 24 : ry + rh + 6
          g.fillStyle = bc; roundRect(g, bx, by, tw, 20, 4); g.fill(); g.fillStyle = '#fff'; g.fillText(txt, bx + 7, by + 13.5)
        } else if (d.kind === 'long-position' || d.kind === 'short-position') {
          const isLong = d.kind === 'long-position', entry = d.p1.price, target = d.p2.price
          const stop = d.stop != null ? d.stop : (isLong ? entry - Math.abs(target - entry) * 0.45 : entry + Math.abs(target - entry) * 0.45)
          const yE = priceToY(mapP(entry), mainPane, mainRange, sm), yT = priceToY(mapP(target), mainPane, mainRange, sm), yS = priceToY(mapP(stop), mainPane, mainRange, sm)
          const lx = Math.min(x1, x2), rw = Math.max(40, Math.abs(x2 - x1)), profCol = '#089981', lossCol = '#f23645'
          g.fillStyle = hexToRgba(profCol, 0.15); g.fillRect(lx, Math.min(yE, yT), rw, Math.abs(yT - yE))
          g.strokeStyle = hexToRgba(profCol, isSel ? 0.9 : 0.6); g.lineWidth = isSel ? 1.4 : 1; g.strokeRect(lx, Math.min(yE, yT), rw, Math.abs(yT - yE))
          g.fillStyle = hexToRgba(lossCol, 0.14); g.fillRect(lx, Math.min(yE, yS), rw, Math.abs(yS - yE))
          g.strokeStyle = hexToRgba(lossCol, isSel ? 0.9 : 0.6); g.strokeRect(lx, Math.min(yE, yS), rw, Math.abs(yS - yE))
          g.strokeStyle = cssVar('--tv-text-2'); g.lineWidth = 1.25; g.beginPath(); g.moveTo(lx, yE); g.lineTo(lx + rw, yE); g.stroke()
          const rr = (Math.abs(target - entry) / Math.max(1e-6, Math.abs(entry - stop))).toFixed(2)
          const tPct = ((target - entry) / Math.max(1e-6, entry) * 100).toFixed(1), sPct = ((stop - entry) / Math.max(1e-6, entry) * 100).toFixed(1)
          g.font = '600 10.5px ' + fontMono
          const ml = `${isLong ? t('long_lbl') : t('short_lbl')} ${t('rr_lbl')} ${rr}`, mlw = g.measureText(ml).width + 10
          g.fillStyle = cssVar('--tv-pill-bg'); roundRect(g, lx + 8, yE - 9, mlw, 17, 3); g.fill(); g.fillStyle = '#fff'; g.fillText(ml, lx + 13, yE + 3)
          g.fillStyle = profCol; g.fillText(`${t('target_lbl')} ${fmtPrice(target, baseClose)} (${Number(tPct) >= 0 ? '+' : ''}${tPct}%)`, lx + 6, isLong ? Math.max(mainPane.top + 14, yT + 13) : Math.min(mainPane.top + mainPane.height - 6, yT - 5))
          g.fillStyle = lossCol; g.fillText(`${t('stop_lbl')} ${fmtPrice(stop, baseClose)} (${Number(sPct) >= 0 ? '+' : ''}${sPct}%)`, lx + 6, isLong ? Math.min(mainPane.top + mainPane.height - 6, yS - 5) : Math.max(mainPane.top + 14, yS + 13))
        } else if (d.kind === 'text') {
          const txt = d.text || 'Note'; g.font = '600 11.5px ' + fontSans; const tw = g.measureText(txt).width + 14
          g.fillStyle = hexToRgba(col, 0.14); g.strokeStyle = col; g.lineWidth = 1; roundRect(g, x1, y1 - 11, tw, 22, 4); g.fill(); g.stroke(); g.fillStyle = col; g.fillText(txt, x1 + 7, y1 + 4)
        }

        if (isSel || isDraft) {
          for (const h of getDrawingHandles(d, layout, mainPane, mainRange, sm)) {
            g.fillStyle = cssVar('--tv-panel'); g.strokeStyle = h.key === 'target' ? '#089981' : h.key === 'stop' ? '#f23645' : col; g.lineWidth = 2
            g.beginPath(); g.arc(h.x, h.y, isDraft ? 5.5 : 5, 0, Math.PI * 2); g.fill(); g.stroke()
          }
        }
        g.restore()
        if (d.kind === 'horizontal-line' && y1 >= mainPane.top && y1 <= mainPane.top + mainPane.height) {
          drawRightPill(layout.plotLeft + layout.plotW, y1, sm === 'pct' ? `${mapP(d.p1.price).toFixed(1)}%` : fmtPrice(d.p1.price, baseClose), col, '#fff')
        }
      }

      const renderedNow = new Set()
      for (const d of visibleDrawings()) { renderedNow.add(d.id); drawOne(d, d.id === st.selectedDrawingId, false) }
      renderedDrawingIds = renderedNow
      lastRenderAt = Date.now()
      if (st.draftDrawing) drawOne(st.draftDrawing, false, true)

      for (const p of rightOverlayPills) if (p.y >= mainPane.top + 8 && p.y <= mainPane.top + mainPane.height - 8) drawRightPill(layout.plotLeft + layout.plotW, p.y, p.lbl, p.color, '#fff')
      if (lastY >= mainPane.top + 8 && lastY <= mainPane.top + mainPane.height - 8) {
        drawRightPill(layout.plotLeft + layout.plotW, lastY, sm === 'pct' ? `${mapVal(lastBar.close) >= 0 ? '+' : ''}${mapVal(lastBar.close).toFixed(1)}%` : fmtPrice(lastBar.close), lastCol, '#fff')
      }

      // Sub-Panes
      const draggingPaneKey = (st.dragMode === 'reorder-pane' && st.dragPayload && st.dragPayload.moved) ? st.dragPayload.paneKey : ''
      for (let p = 1; p < layout.panes.length; p++) {
        const pane = layout.panes[p]
        if (pane.collapsed) {
          g.fillStyle = bg
          g.fillRect(0, pane.top, W, pane.height)
          g.fillStyle = pane.paneKey === draggingPaneKey ? hexToRgba(blueCol, 0.08) : hexToRgba(borderCol, 0.22)
          g.fillRect(0, pane.top, W, pane.height)
        } else if (pane.paneKey === draggingPaneKey) {
          g.fillStyle = hexToRgba(blueCol, 0.05)
          g.fillRect(0, pane.top, W, pane.height)
        }
        g.strokeStyle = borderCol; g.lineWidth = 1; g.beginPath(); g.moveTo(0, pane.top + 0.5); g.lineTo(W, pane.top + 0.5); g.stroke()
        if (pane.paneKey === draggingPaneKey) {
          g.fillStyle = blueCol
          g.fillRect(0, pane.top + 1, 2.5, Math.max(0, pane.height - 1))
        }
        if (pane.collapsed) continue

        if (pane.kind === 'compare_pane') {
          const cmp = pane.cmp, cBars = cmp.bars || []
          if (!cBars.length) continue
          let mn = Infinity, mx = -Infinity
          for (let i = loIdx; i <= hiIdx; i++) if (cBars[i]) { mn = Math.min(mn, cBars[i].low); mx = Math.max(mx, cBars[i].high) }
          const sp = Math.max(1e-4, mx - mn); pane.range = { minP: mn - sp * 0.14, maxP: mx + sp * 0.22 }; pane.refVal = cBars[cBars.length - 1].close
          g.font = '500 10px ' + fontMono
          for (const v of niceTicks(pane.range.minP, pane.range.maxP, 3)) {
            const y = Math.round(priceToY(v, pane, pane.range)) + 0.5
            if (y < pane.top + 14 || y > pane.top + pane.height - 8) continue
            g.strokeStyle = gridCol; g.beginPath(); g.moveTo(layout.plotLeft, y); g.lineTo(layout.plotLeft + layout.plotW, y); g.stroke()
            g.fillStyle = text3; g.fillText(fmtPrice(v, pane.refVal), layout.plotLeft + layout.plotW + 6, y + 3.5)
          }
          g.save(); g.beginPath(); g.rect(layout.plotLeft, pane.top + 1, layout.plotW, pane.height - 1); g.clip()
          for (let i = loIdx; i <= hiIdx; i++) {
            const b = cBars[i]; if (!b) continue
            const col = b.close >= b.open ? upCol : dnCol, cx = Math.round(idxToX(i + 0.5, layout)) + 0.5
            const yO = priceToY(b.open, pane, pane.range), yC = priceToY(b.close, pane, pane.range), yH = priceToY(b.high, pane, pane.range), yL = priceToY(b.low, pane, pane.range)
            g.strokeStyle = col; g.beginPath(); g.moveTo(cx, yH); g.lineTo(cx, yL); g.stroke()
            g.fillStyle = col; g.fillRect(Math.round(cx - candleW / 2), Math.min(yO, yC), Math.max(1, Math.round(candleW)), Math.max(1, Math.abs(yC - yO)))
          }
          g.restore()
          drawRightPill(layout.plotLeft + layout.plotW, priceToY(cBars[cBars.length - 1].close, pane, pane.range), fmtPrice(cBars[cBars.length - 1].close), cmp.color, '#fff')
        } else if (pane.kind === 'indicator_pane') {
          const inst = pane.ind, res = computedInds.get(inst.id); if (!res) continue
          const col = (inst.style && inst.style.color) || '#2962ff', w = (inst.style && inst.style.width) || 1.3
          const sc2 = (inst.style && inst.style.color2) || '#f59e0b', sc3 = (inst.style && inst.style.color3) || '#a855f7'
          const drawHRef = (val, label) => {
            const y = Math.round(priceToY(val, pane, pane.range)) + 0.5
            if (y < pane.top + 8 || y > pane.top + pane.height - 6) return
            g.strokeStyle = borderCol; g.setLineDash([3, 3]); g.beginPath(); g.moveTo(layout.plotLeft, y); g.lineTo(layout.plotLeft + layout.plotW, y); g.stroke(); g.setLineDash([])
            g.font = '500 10px ' + fontMono; g.fillStyle = text3; g.fillText(label != null ? label : String(val), layout.plotLeft + layout.plotW + 6, y + 3.5)
          }
          const autoSub = (arrays, pad = 0.2) => {
            let mn = Infinity, mx = -Infinity
            for (const a of arrays) if (a) for (let i = loIdx; i <= hiIdx; i++) if (a[i] != null && Number.isFinite(a[i])) { mn = Math.min(mn, a[i]); mx = Math.max(mx, a[i]) }
            if (!Number.isFinite(mn) || !Number.isFinite(mx) || mx <= mn) { mn = -1; mx = 1 }
            const sp = mx - mn; return { minP: mn - sp * pad, maxP: mx + sp * (pad + 0.08) }
          }

          if (inst.type === 'vol') {
            let maxV = 1; for (let i = loIdx; i <= hiIdx; i++) maxV = Math.max(maxV, res.vols[i] || 0); maxV *= 1.25
            pane.range = { minP: 0, maxP: maxV }; drawHRef(maxV * 0.48, fmtVol(maxV * 0.48))
            g.save(); g.beginPath(); g.rect(layout.plotLeft, pane.top + 1, layout.plotW, pane.height - 1); g.clip()
            for (let i = loIdx; i <= hiIdx; i++) {
              const b = bars[i], cx = Math.round(idxToX(i + 0.5, layout)) + 0.5, h = ((b.volume || 0) / maxV) * (pane.height - 14)
              g.fillStyle = hexToRgba(b.close >= b.open ? upCol : dnCol, 0.46)
              g.fillRect(Math.round(cx - candleW / 2), pane.top + pane.height - h, Math.max(1, Math.round(candleW)), h)
            }
            if (res.ma) drawLine(res.ma, col, w, [], pane, pane.range, 'normal')
            g.restore()
          } else if (inst.type === 'macd') {
            let am = 0.01; for (let i = loIdx; i <= hiIdx; i++) am = Math.max(am, Math.abs(res.dif[i] || 0), Math.abs(res.dea[i] || 0), Math.abs(res.hist[i] || 0))
            pane.range = { minP: -am * 1.28, maxP: am * 1.28 }; const zY = Math.round(priceToY(0, pane, pane.range)) + 0.5; drawHRef(0, '0.00')
            g.save(); g.beginPath(); g.rect(layout.plotLeft, pane.top + 1, layout.plotW, pane.height - 1); g.clip()
            for (let i = loIdx; i <= hiIdx; i++) {
              const hv = res.hist[i]; if (hv == null) continue
              const cx = Math.round(idxToX(i + 0.5, layout)) + 0.5, yv = priceToY(hv, pane, pane.range)
              const strong = Math.abs(hv) >= Math.abs(i > 0 ? (res.hist[i - 1] ?? 0) : 0)
              g.fillStyle = hexToRgba(hv >= 0 ? upCol : dnCol, strong ? 0.72 : 0.34)
              g.fillRect(Math.round(cx - candleW / 2), Math.min(zY, yv), Math.max(1, Math.round(candleW)), Math.max(1, Math.abs(yv - zY)))
            }
            drawLine(res.dif, col, w, [], pane, pane.range, 'normal')
            drawLine(res.dea, sc2, 1.2, [], pane, pane.range, 'normal')
            g.restore()
          } else if (inst.type === 'rsi' || inst.type === 'mfi') {
            pane.range = { minP: 0, maxP: 100 }
            const ob = inst.type === 'mfi' ? 80 : (inst.params.upper || 70), os = inst.type === 'mfi' ? 20 : (inst.params.lower || 30)
            g.fillStyle = hexToRgba(col, 0.06); g.fillRect(layout.plotLeft, priceToY(ob, pane, pane.range), layout.plotW, priceToY(os, pane, pane.range) - priceToY(ob, pane, pane.range))
            drawHRef(ob); drawHRef(os)
            g.save(); g.beginPath(); g.rect(layout.plotLeft, pane.top + 1, layout.plotW, pane.height - 1); g.clip()
            drawLine(res.line, col, w, [], pane, pane.range, 'normal'); g.restore()
          } else if (inst.type === 'stoch' || inst.type === 'stochrsi' || inst.type === 'kdj') {
            pane.range = inst.type === 'kdj' ? { minP: -10, maxP: 110 } : { minP: 0, maxP: 100 }; drawHRef(80); drawHRef(20)
            g.save(); g.beginPath(); g.rect(layout.plotLeft, pane.top + 1, layout.plotW, pane.height - 1); g.clip()
            drawLine(res.K, col, w, [], pane, pane.range, 'normal'); drawLine(res.D, sc2, 1.2, [], pane, pane.range, 'normal')
            if (res.J) drawLine(res.J, sc3, 1.1, [], pane, pane.range, 'normal')
            g.restore()
          } else if (inst.type === 'wr') {
            pane.range = { minP: -100, maxP: 0 }; drawHRef(-20); drawHRef(-80)
            g.save(); g.beginPath(); g.rect(layout.plotLeft, pane.top + 1, layout.plotW, pane.height - 1); g.clip()
            drawLine(res.line, col, w, [], pane, pane.range, 'normal'); g.restore()
          } else if (inst.type === 'cci') {
            pane.range = autoSub([res.line], 0.16); drawHRef(100); drawHRef(-100)
            g.save(); g.beginPath(); g.rect(layout.plotLeft, pane.top + 1, layout.plotW, pane.height - 1); g.clip()
            drawLine(res.line, col, w, [], pane, pane.range, 'normal'); g.restore()
          } else if (inst.type === 'adx') {
            pane.range = { minP: 0, maxP: 65 }; drawHRef(25)
            g.save(); g.beginPath(); g.rect(layout.plotLeft, pane.top + 1, layout.plotW, pane.height - 1); g.clip()
            drawLine(res.adx, col, w, [], pane, pane.range, 'normal'); drawLine(res.pdi, upCol, 1.1, [], pane, pane.range, 'normal'); drawLine(res.mdi, dnCol, 1.1, [], pane, pane.range, 'normal'); g.restore()
          } else if (['roc', 'mom', 'cmf', 'atr', 'bbw', 'obv'].includes(inst.type)) {
            pane.range = autoSub([res.line, res.ma], 0.18)
            if (['roc', 'mom', 'cmf'].includes(inst.type)) drawHRef(0, '0')
            else { const mid = (pane.range.minP + pane.range.maxP) / 2; drawHRef(mid, inst.type === 'obv' ? fmtVol(mid) : mid.toFixed(2)) }
            g.save(); g.beginPath(); g.rect(layout.plotLeft, pane.top + 1, layout.plotW, pane.height - 1); g.clip()
            drawLine(res.line, col, w, [], pane, pane.range, 'normal')
            if (res.ma) drawLine(res.ma, sc2, 1.1, [], pane, pane.range, 'normal')
            g.restore()
          } else if (inst.type === 'news_flow') {
            pane.range = { minP: -1.14, maxP: 1.14 }
            const topPad = pane.top + 20, botPad = pane.top + pane.height - 6
            g.font = '500 10px ' + fontMono; g.textAlign = 'left'
            g.fillStyle = upCol; g.fillText('+1.0', layout.plotLeft + layout.plotW + 6, topPad + 8)
            g.fillStyle = text3; g.fillText(' 0.0', layout.plotLeft + layout.plotW + 6, (topPad + botPad) * 0.5 + 3.5)
            g.fillStyle = dnCol; g.fillText('-1.0', layout.plotLeft + layout.plotW + 6, botPad)
            g.save(); g.beginPath(); g.rect(layout.plotLeft, pane.top + 1, layout.plotW, pane.height - 1); g.clip()
            drawNewsFlowBand(res, inst.params || {}, topPad, botPad, false)
            g.restore()
          } else if (inst.type === 'pine') {
            pane.range = autoSub((res.plots || []).map((x) => x.series), 0.18)
            for (const hl of (res.hlines || [])) drawHRef(hl.price)
            g.save(); g.beginPath(); g.rect(layout.plotLeft, pane.top + 1, layout.plotW, pane.height - 1); g.clip()
            for (const pl of (res.plots || [])) drawLine(pl.series, pl.color, pl.width, [], pane, pane.range, 'normal')
            for (const sh of (res.shapes || [])) {
              for (let i = loIdx; i <= hiIdx; i++) {
                if (!sh.cond || !sh.cond[i]) continue
                const cx = idxToX(i + 0.5, layout), below = String(sh.location || '').includes('below')
                const cy = below ? pane.top + pane.height - 15 : pane.top + 15
                g.fillStyle = sh.color; g.beginPath()
                if (below) { g.moveTo(cx, cy - 6); g.lineTo(cx - 5, cy + 3); g.lineTo(cx + 5, cy + 3) }
                else { g.moveTo(cx, cy + 6); g.lineTo(cx - 5, cy - 3); g.lineTo(cx + 5, cy - 3) }
                g.closePath(); g.fill()
                if (sh.text) { g.font = '700 9.5px ' + fontMono; g.textAlign = 'center'; g.fillText(sh.text, cx, below ? cy + 13 : cy - 6); g.textAlign = 'left' }
              }
            }
            g.restore()
          }
        }
      }

      // Axis borders & bottom time labels
      g.strokeStyle = borderCol; g.lineWidth = 1
      g.beginPath(); g.moveTo(layout.plotLeft + layout.plotW + 0.5, 0); g.lineTo(layout.plotLeft + layout.plotW + 0.5, H)
      g.moveTo(0, layout.availH + 0.5); g.lineTo(W, layout.availH + 0.5); g.stroke()

      g.font = '500 10.5px ' + fontMono; g.fillStyle = text3; g.textAlign = 'center'
      let lastAxisLabelX = -Infinity
      for (const i of xTicks) {
        const x = idxToX(i + 0.5, layout)
        const label = tickLabelForIdx(i)
        if (!label) continue
        if (x >= layout.plotLeft + 26 && x <= layout.plotLeft + layout.plotW - 26 && x - lastAxisLabelX >= 56) {
          g.fillText(label, x, layout.availH + 17)
          lastAxisLabelX = x
        }
      }
      g.textAlign = 'left'

      // Crosshair & dynamic axis pills
      if (st.hoverX != null && st.hoverY != null && st.hoverX >= layout.plotLeft && st.hoverX < layout.plotLeft + layout.plotW && st.hoverY < layout.availH) {
        const rawSnapIdx = Math.floor(xToIdx(st.hoverX, layout))
        const inFutureSnap = rawSnapIdx >= bars.length
        const snapIdx = Math.max(0, Math.min(bars.length - 1, rawSnapIdx))
        const cx = (st.magnet && !inFutureSnap) ? Math.round(idxToX(snapIdx + 0.5, layout)) + 0.5 : Math.round(st.hoverX) + 0.5
        let cy = Math.round(st.hoverY) + 0.5
        if (st.magnet && !inFutureSnap && st.hoverY <= mainPane.height && bars[snapIdx]) {
          const b = bars[snapIdx]; let bestY = cy, bestD = Infinity
          for (const cv of [b.open, b.high, b.low, b.close]) { const py = priceToY(mapVal(cv), mainPane, mainRange, sm); if (Math.abs(py - st.hoverY) < bestD) { bestD = Math.abs(py - st.hoverY); bestY = py } }
          cy = Math.round(bestY) + 0.5
        }
        g.strokeStyle = cssVar('--tv-crosshair'); g.lineWidth = 1; g.setLineDash([4, 4])
        g.beginPath(); g.moveTo(cx, 0); g.lineTo(cx, layout.availH); g.moveTo(layout.plotLeft, cy); g.lineTo(layout.plotLeft + layout.plotW, cy); g.stroke(); g.setLineDash([])

        const hp = layout.panes.find((p) => cy >= p.top && cy <= p.top + p.height)
        if (hp && hp.range) {
          let lbl = ''
          if (hp.kind === 'main') {
            const v = yToPrice(cy, hp, hp.range, sm)
            lbl = sm === 'pct' ? `${v >= 0 ? '+' : ''}${v.toFixed(1)}%` : fmtPrice(v, baseClose)
            if (hp.leftRange) drawLeftPill(cy, fmtPrice(yToPrice(cy, hp, hp.leftRange), hp.leftRef), cssVar('--tv-pill-bg'), cssVar('--tv-pill-text'))
          } else if (hp.kind === 'compare_pane') lbl = fmtPrice(yToPrice(cy, hp, hp.range), hp.refVal)
          else if (hp.ind && (hp.ind.type === 'vol' || hp.ind.type === 'obv')) lbl = fmtVol(yToPrice(cy, hp, hp.range))
          else lbl = yToPrice(cy, hp, hp.range).toFixed(2)
          drawRightPill(layout.plotLeft + layout.plotW, cy, lbl, cssVar('--tv-pill-bg'), cssVar('--tv-pill-text'))
        }
        const pillTime = inFutureSnap
          ? (futureTimeline[rawSnapIdx - bars.length]?.time || '')
          : ((bars[snapIdx] && bars[snapIdx].time) || '')
        if (pillTime) {
          g.font = '600 10.5px ' + fontMono; const tw = g.measureText(pillTime).width + 14
          const bx = Math.max(layout.plotLeft + 2, Math.min(layout.plotLeft + layout.plotW - tw - 2, cx - tw / 2))
          g.fillStyle = cssVar('--tv-pill-bg'); roundRect(g, bx, layout.availH + 3, tw, 20, 3); g.fill()
          g.fillStyle = cssVar('--tv-pill-text'); g.fillText(pillTime, bx + 7, layout.availH + 16.5)
        }
      }

      updateFloatingLegendsZeroFlicker(layout, bars, computedInds, anchorIdx)
    }

    // -----------------------------------------------------------------------
    // Zero-Flicker Legend DOM Updates
    // -----------------------------------------------------------------------
    function updateFloatingLegendsZeroFlicker(layout, bars, computedInds, anchorIdx) {
      const idx = (st.hoverIdx != null && bars[st.hoverIdx]) ? st.hoverIdx : (bars.length - 1)
      const b = bars[idx], prev = bars[Math.max(0, idx - 1)]
      const chg = b.close - prev.close, chgPct = (chg / Math.max(1e-6, prev.close)) * 100, cls = chg >= 0 ? 'tv-up' : 'tv-dn'

      const titleEl = q('[data-el="leg-title"]'), metaEl = q('[data-el="leg-meta"]'), ohlcEl = q('[data-el="leg-ohlc"]')
      if (titleEl) titleEl.textContent = st.name || st.symbol
      if (metaEl) metaEl.textContent = `${st.symbol} · ${st.interval.toUpperCase()}${st.exchange ? ' · ' + st.exchange : ''}`
      if (ohlcEl) {
        ohlcEl.innerHTML = `
          <span class="tvw-ohlc-item"><span class="k">${t('o')}</span><span class="v ${cls}">${fmtPrice(b.open, b.close)}</span></span>
          <span class="tvw-ohlc-item"><span class="k">${t('h')}</span><span class="v ${cls}">${fmtPrice(b.high, b.close)}</span></span>
          <span class="tvw-ohlc-item"><span class="k">${t('l')}</span><span class="v ${cls}">${fmtPrice(b.low, b.close)}</span></span>
          <span class="tvw-ohlc-item"><span class="k">${t('c')}</span><span class="v ${cls}">${fmtPrice(b.close)}</span></span>
          <span class="tvw-ohlc-item"><span class="v ${cls}">${chg >= 0 ? '+' : ''}${fmtPrice(chg, b.close)} (${chgPct >= 0 ? '+' : ''}${chgPct.toFixed(2)}%)</span></span>
        `
      }

      const draggingPaneKey = (st.dragMode === 'reorder-pane' && st.dragPayload && st.dragPayload.moved) ? st.dragPayload.paneKey : ''
      const sig = JSON.stringify({
        lang: lang(), left: layout.leftAxisW,
        cmps: st.compares.map((c) => [c.id, c.secid, c.scaleMode, c.visible, c.color]),
        inds: st.indicators.map((x) => [x.id, indDisplayTitle(x), x.pane, x.visible, x.style && x.style.color, x.type === 'news_flow' ? !!(x.params && x.params.showSub !== false) : null]),
        subOrder: st.subPaneOrder || [],
        dragPane: draggingPaneKey,
        tops: layout.panes.slice(1).map((p) => [p.paneKey, p.top, !!p.collapsed]),
      })

      const indsHost = q('[data-el="leg-inds"]'), subHost = q('[data-el="sub-legends-host"]')
      if (sig !== st.lastLegendSig && indsHost && subHost) {
        st.lastLegendSig = sig
        const rows = []
        for (const cmp of st.compares) {
          if (cmp.scaleMode === 'pane') continue
          rows.push(`
            <div class="tvw-ind-row${cmp.visible ? '' : ' hidden-ind'}">
              <span class="tvw-ind-dot" style="background:${cmp.color}"></span>
              <span class="tvw-ind-name">${cmp.symbol} ${cmp.name || ''}</span>
              <span class="tvw-ind-scale-tag" data-cycle-cmp="${cmp.id}" title="${t('act_switch_scale')}">${cmp.scaleMode === 'pct' ? t('scale_badge_pct') : t('scale_badge_left')}</span>
              <span class="tvw-ind-vals" data-val-slot="cmp_${cmp.id}" style="color:${cmp.color}"></span>
              <span class="tvw-ind-act">
                <button data-toggle-cmp="${cmp.id}" title="${t('act_eye')}">${cmp.visible ? SVG_EYE : SVG_EYE_OFF_SM}</button>
                <button data-rm-cmp="${cmp.id}" title="${t('act_remove')}">${SVG_X}</button>
              </span>
            </div>
          `)
        }
        for (const inst of st.indicators) {
          const isMainRow = inst.pane === 'main' || (inst.type === 'news_flow' && inst.params && inst.params.showSub === false)
          if (!isMainRow) continue
          rows.push(`
            <div class="tvw-ind-row${inst.visible ? '' : ' hidden-ind'}">
              <span class="tvw-ind-dot" style="background:${(inst.style && inst.style.color) || '#2962ff'}"></span>
              <span class="tvw-ind-name">${indDisplayTitle(inst)}</span>
              <span class="tvw-ind-vals" data-val-slot="${inst.id}"></span>
              <span class="tvw-ind-act">
                <button data-toggle-ind="${inst.id}" title="${t('act_eye')}">${inst.visible ? SVG_EYE : SVG_EYE_OFF_SM}</button>
                <button data-edit-ind="${inst.id}" title="${t('act_settings')}">${SVG_GEAR}</button>
                <button data-rm-ind="${inst.id}" title="${t('act_remove')}">${SVG_X}</button>
              </span>
            </div>
          `)
        }
        indsHost.innerHTML = rows.join('')

        const leftCls = layout.leftAxisW > 0 ? ' has-left-axis' : ''
        const canReorder = layout.panes.length > 2
        const subHtml = []
        for (let p = 1; p < layout.panes.length; p++) {
          const pane = layout.panes[p]
          const stateCls = `${pane.collapsed ? ' is-collapsed' : ''}${canReorder ? ' is-draggable' : ''}${pane.paneKey === draggingPaneKey ? ' is-dragging' : ''}`
          const gripHtml = canReorder ? `<span class="tvw-sub-grip" title="${t('act_drag_pane')}">${SVG_GRIP}</span>` : ''
          const topPx = pane.top + (pane.collapsed ? 3 : 4)
          if (pane.kind === 'compare_pane') {
            const cmp = pane.cmp
            subHtml.push(`
              <div class="tvw-sub-legend${leftCls}${stateCls}" data-pane-key="${pane.paneKey}" style="top:${topPx}px">
                ${gripHtml}
                <span class="tvw-ind-dot" style="background:${cmp.color}"></span>
                <span class="tvw-ind-name">${cmp.symbol} ${cmp.name || ''}</span>
                <span class="tvw-ind-scale-tag" data-cycle-cmp="${cmp.id}" title="${t('act_switch_scale')}">${t('scale_badge_pane')}</span>
                ${pane.collapsed ? '' : `<span class="tvw-ind-vals" data-val-slot="cmp_${cmp.id}" style="color:${cmp.color};font-weight:600"></span>`}
                <span class="tvw-ind-act">
                  <button data-toggle-cmp="${cmp.id}" title="${t('act_eye')}">${cmp.visible ? SVG_EYE : SVG_EYE_OFF_SM}</button>
                  <button data-rm-cmp="${cmp.id}" title="${t('act_remove')}">${SVG_X}</button>
                </span>
              </div>
            `)
          } else if (pane.kind === 'indicator_pane') {
            const inst = pane.ind
            subHtml.push(`
              <div class="tvw-sub-legend${leftCls}${stateCls}" data-pane-key="${pane.paneKey}" style="top:${topPx}px">
                ${gripHtml}
                <span class="tvw-ind-name">${indDisplayTitle(inst)}</span>
                ${pane.collapsed ? '' : `<span class="tvw-ind-vals" data-val-slot="${inst.id}"></span>`}
                <span class="tvw-ind-act">
                  <button data-toggle-ind="${inst.id}" title="${t('act_eye')}">${inst.visible ? SVG_EYE : SVG_EYE_OFF_SM}</button>
                  <button data-edit-ind="${inst.id}" title="${t('act_settings')}">${SVG_GEAR}</button>
                  <button data-rm-ind="${inst.id}" title="${t('act_remove')}">${SVG_X}</button>
                </span>
              </div>
            `)
          }
        }
        subHost.innerHTML = subHtml.join('')
      }

      const wrap = canvasWrapRef.value
      if (!wrap) return
      for (const cmp of st.compares) {
        const slot = wrap.querySelector(`[data-val-slot="cmp_${cmp.id}"]`); if (!slot || !cmp.bars || !cmp.bars.length) continue
        const cb = cmp.bars[idx] || cmp.bars[cmp.bars.length - 1], cAnc = cmp.bars[anchorIdx] ? cmp.bars[anchorIdx].close : cmp.bars[0].close
        const rel = ((cb.close - cAnc) / Math.max(1e-9, cAnc)) * 100
        slot.textContent = cmp.scaleMode === 'pane' ? fmtPrice(cb.close) : `${fmtPrice(cb.close)} (${rel >= 0 ? '+' : ''}${rel.toFixed(2)}%)`
      }
      for (const inst of st.indicators) {
        const slot = wrap.querySelector(`[data-val-slot="${inst.id}"]`); if (!slot) continue
        const res = computedInds.get(inst.id); if (!res) { slot.textContent = ''; continue }
        const col = (inst.style && inst.style.color) || '#2962ff'
        if (['ma', 'ema', 'wma', 'hma', 'vwma', 'dema', 'vwap', 'supertrend', 'sar'].includes(inst.type)) {
          slot.style.color = (inst.type === 'supertrend' || inst.type === 'sar') ? (res.dir[idx] === 1 ? cssVar('--tv-up') : cssVar('--tv-dn')) : col
          slot.textContent = res.line[idx] != null ? fmtPrice(res.line[idx], b.close) : '--'
        } else if (['boll', 'kc', 'dc', 'env'].includes(inst.type)) {
          slot.style.color = col
          slot.textContent = res.up[idx] != null ? `${fmtPrice(res.up[idx], b.close)} / ${fmtPrice(res.mid[idx], b.close)} / ${fmtPrice(res.dn[idx], b.close)}` : '--'
        } else if (inst.type === 'ichimoku') {
          slot.style.color = '#2962ff'
          slot.textContent = res.tenkan[idx] != null ? `T ${fmtPrice(res.tenkan[idx], b.close)}  K ${fmtPrice(res.kijun[idx], b.close)}` : '--'
        } else if (inst.type === 'vol') {
          slot.innerHTML = `<span class="${b.close >= b.open ? 'tv-up' : 'tv-dn'}">${fmtVol(b.volume)}</span>` + (res.ma && res.ma[idx] != null ? `<span style="color:${col}">MA ${fmtVol(res.ma[idx])}</span>` : '')
        } else if (inst.type === 'macd') {
          slot.innerHTML = `<span class="${(res.hist[idx] ?? 0) >= 0 ? 'tv-up' : 'tv-dn'}">${res.hist[idx] != null ? res.hist[idx].toFixed(2) : '--'}</span><span style="color:${col}">DIF ${res.dif[idx] != null ? res.dif[idx].toFixed(2) : '--'}</span><span style="color:#f59e0b">DEA ${res.dea[idx] != null ? res.dea[idx].toFixed(2) : '--'}</span>`
        } else if (inst.type === 'stoch' || inst.type === 'stochrsi' || inst.type === 'kdj') {
          slot.innerHTML = `<span style="color:${col}">K ${res.K[idx] != null ? res.K[idx].toFixed(1) : '--'}</span><span style="color:#f59e0b">D ${res.D[idx] != null ? res.D[idx].toFixed(1) : '--'}</span>` + (res.J ? `<span style="color:#a855f7">J ${res.J[idx] != null ? res.J[idx].toFixed(1) : '--'}</span>` : '')
        } else if (inst.type === 'adx') {
          slot.innerHTML = `<span style="color:${col}">ADX ${res.adx[idx] != null ? res.adx[idx].toFixed(1) : '--'}</span><span class="tv-up">+DI ${res.pdi[idx] != null ? res.pdi[idx].toFixed(1) : '--'}</span><span class="tv-dn">-DI ${res.mdi[idx] != null ? res.mdi[idx].toFixed(1) : '--'}</span>`
        } else if (inst.type === 'obv') {
          slot.style.color = col; slot.textContent = res.line[idx] != null ? fmtVol(res.line[idx]) : '--'
        } else if (inst.type === 'news_flow') {
          const fs = Number(res.flowScore[idx] || 0)
          const isSplit = !!(res.conflicted[idx] || res.splitRegime[idx])
          const isRev = !!res.reversed[idx]
          const en = lang() === 'en'
          const verdict = isSplit
            ? (en ? 'Split' : '多空分歧')
            : (isRev ? (fs >= 0 ? (en ? 'Flip Bull' : '逆转偏多') : (en ? 'Flip Bear' : '逆转偏空'))
              : (fs >= 0.22 ? (en ? 'Bull' : '偏多') : (fs <= -0.22 ? (en ? 'Bear' : '偏空') : (en ? 'Neutral' : '中性'))))
          const vc = isSplit ? '#d97706' : (fs >= 0.15 ? cssVar('--tv-up') : (fs <= -0.15 ? cssVar('--tv-dn') : cssVar('--tv-text-3')))
          const impV = Number(res.impulse[idx] || 0)
          slot.innerHTML = `<span style="color:${vc}">${en ? 'Flow' : '情绪'} ${fs >= 0 ? '+' : ''}${fs.toFixed(2)} · ${verdict}</span>` + (Math.abs(impV) > 0.05 ? `<span style="color:var(--tv-text-3)">${en ? 'Imp' : '脉冲'} ${impV > 0 ? '+' : ''}${impV.toFixed(2)}</span>` : '')
        } else if (inst.type === 'pine') {
          slot.innerHTML = res.plots.map((pl) => `<span style="color:${pl.color}">${pl.title} ${pl.series[idx] != null ? (inst.pane === 'main' ? fmtPrice(pl.series[idx], b.close) : pl.series[idx].toFixed(2)) : '--'}</span>`).join('')
        } else if (res.line) {
          slot.style.color = col; slot.textContent = res.line[idx] != null ? res.line[idx].toFixed(2) : '--'
        }
      }
    }

    // -----------------------------------------------------------------------
    // Hit Testing & Mouse Interaction (Y-Axis Drag, Full Drawing Edit, 2D Pan)
    // -----------------------------------------------------------------------
    function pointToSegDist(px, py, x1, y1, x2, y2) {
      const dx = x2 - x1, dy = y2 - y1, l2 = dx * dx + dy * dy
      if (l2 < 1e-4) return Math.hypot(px - x1, py - y1)
      const k = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / l2))
      return Math.hypot(px - (x1 + k * dx), py - (y1 + k * dy))
    }

    function hitTestDrawingHandles(d, mx, my, radius = 12) {
      if (!d || !st.layout) return null
      const mp = st.layout.panes[0], sm = effectiveMainScaleMode()
      for (const h of getDrawingHandles(d, st.layout, mp, mp.range, sm)) {
        if (Math.hypot(mx - h.x, my - h.y) <= radius) return { d, handle: h }
      }
      return null
    }

    function hitTestSelectedHandle(mx, my) {
      if (!st.selectedDrawingId || !st.layout) return null
      const d = visibleDrawings().find((x) => x.id === st.selectedDrawingId)
      if (!d) return null
      return hitTestDrawingHandles(d, mx, my)
    }

    function finishDraftDrawing(pt) {
      const d = st.draftDrawing
      if (!d) return
      if (pt) d.p2 = pt
      if (d.kind === 'long-position' || d.kind === 'short-position') {
        const isLong = d.kind === 'long-position'
        const delta = Math.abs(d.p2.price - d.p1.price) || st.bars[st.bars.length - 1].close * 0.02
        d.stop = +(d.p1.price + (isLong ? -delta * 0.5 : delta * 0.5)).toFixed(priceDecimals(d.p1.price))
      }
      st.drawings.push(d)
      st.selectedDrawingId = d.id
      st.draftDrawing = null
      draftStartPx = null
      setActiveTool(null)
      scheduleSaveDrawings()
      renderChart()
    }

    function hitTestDrawing(mx, my) {
      if (!st.layout) return null
      const mp = st.layout.panes[0]; if (!mp || my > mp.height) return null
      const range = mp.range, sm = effectiveMainScaleMode()
      const mapP = (pr) => sm === 'pct' ? ((pr - range.baseClose) / Math.max(1e-9, range.baseClose)) * 100 : pr
      const list = visibleDrawings()
      for (let i = list.length - 1; i >= 0; i--) {
        const d = list[i]
        const x1 = idxToX(d.p1.idx + 0.5, st.layout), y1 = priceToY(mapP(d.p1.price), mp, range, sm)
        const x2 = d.p2 ? idxToX(d.p2.idx + 0.5, st.layout) : x1, y2 = d.p2 ? priceToY(mapP(d.p2.price), mp, range, sm) : y1
        if (d.kind === 'horizontal-line') { if (Math.abs(my - y1) <= 8) return d }
        else if (d.kind === 'trend-line' || d.kind === 'ray') { if (pointToSegDist(mx, my, x1, y1, x2, y2) <= 9) return d }
        else if (d.kind === 'text') { if (mx >= x1 - 4 && mx <= x1 + 120 && my >= y1 - 14 && my <= y1 + 14) return d }
        else if (d.kind === 'long-position' || d.kind === 'short-position') {
          const lx = Math.min(x1, x2), rx = Math.max(lx + 40, Math.max(x1, x2))
          const yS = priceToY(mapP(d.stop ?? d.p1.price), mp, range, sm)
          if (mx >= lx - 4 && mx <= rx + 4 && my >= Math.min(y1, y2, yS) - 6 && my <= Math.max(y1, y2, yS) + 6) return d
        } else if (mx >= Math.min(x1, x2) - 6 && mx <= Math.max(x1, x2) + 6 && my >= Math.min(y1, y2) - 24 && my <= Math.max(y1, y2) + 24) {
          return d
        }
      }
      return null
    }

    function getPointFromMouse(mx, my) {
      const layout = st.layout, mp = layout.panes[0], sm = effectiveMainScaleMode(), bars = st.bars
      const rawIdx = xToIdx(mx, layout) - 0.5
      const rawVal = yToPrice(Math.max(mp.top + 2, Math.min(mp.height - 2, my)), mp, mp.range, sm)
      const idx = st.magnet ? Math.round(rawIdx) : +rawIdx.toFixed(3)
      let price = sm === 'pct' ? mp.range.baseClose * (1 + rawVal / 100) : rawVal
      if (st.magnet && bars[idx]) {
        const b = bars[idx]; let best = price, bestD = Infinity
        for (const c of [b.open, b.high, b.low, b.close]) {
          const cv = sm === 'pct' ? ((c - mp.range.baseClose) / Math.max(1e-9, mp.range.baseClose)) * 100 : c
          const d = Math.abs(priceToY(cv, mp, mp.range, sm) - my)
          if (d < bestD) { bestD = d; best = c }
        }
        price = best
      }
      const dec = priceDecimals(bars.length ? bars[bars.length - 1].close : price)
      return { idx, price: +price.toFixed(dec) }
    }

    // -----------------------------------------------------------------------
    // UI Builders (Modals, Panels, Pine Drawer, HUD)
    // -----------------------------------------------------------------------
    const ADJ_METHOD = {
      zh: { native: '上游按所选口径直供', factor: '原始价 + 复权因子本地换算', tdx_xdxr: '通达信原始价 + 除权除息事件本地换算', tdx_xdxr_no_event: '通达信原始价，区间内无除权事件', raw_unadjusted: '通达信仅提供不复权价，未取得除权事件', raw: '原始行情（不复权）', yahoo_adjclose: 'Yahoo 复权收盘价口径（含分红再投资）', yahoo_unadjusted: 'Yahoo 已还原为不复权', warehouse: '本地数据仓按复权因子动态计算', not_applicable: '该标的无需复权', pre_adjusted: '上游已前复权，无法还原' },
      en: { native: 'Served natively upstream', factor: 'Raw price × adj. factor, computed locally', tdx_xdxr: 'TDX raw price + ex-rights events, computed locally', tdx_xdxr_no_event: 'TDX raw price, no ex-rights event in range', raw_unadjusted: 'TDX only serves unadjusted prices; no ex-rights events available', raw: 'Raw quotes (unadjusted)', yahoo_adjclose: 'Yahoo adj-close basis (dividends reinvested)', yahoo_unadjusted: 'Yahoo restored to unadjusted', warehouse: 'Local warehouse, factor applied on the fly', not_applicable: 'Adjustment not applicable', pre_adjusted: 'Upstream is already forward-adjusted' },
    }
    function syncAdjButton() {
      const b = q('[data-el="btn-adj"]'); if (!b) return
      const na = st.adjActual === 'n/a'
      b.textContent = na ? t('adj_na') : t('adj_' + st.adj)
      b.disabled = na
      const mismatch = !na && st.adjActual && st.adjActual !== st.adj
      b.classList.toggle('tvw-adj-warn', !!mismatch)
      const m = (ADJ_METHOD[lang()] || ADJ_METHOD.zh)[st.adjMethod] || ''
      const tip = []
      if (mismatch) tip.push((lang() === 'zh' ? '实际口径：' : 'Actual basis: ') + t('adj_' + st.adjActual))
      if (m) tip.push(m)
      if (st.source) tip.push((lang() === 'zh' ? '数据源：' : 'Source: ') + st.source)
      b.title = tip.join(' · ')
    }

    function syncLoadingBadge() {
      const el = q('[data-el="loading-badge"]'), sk = q('[data-el="skel"]')
      if (sk) {
        const candlesHost = sk.querySelector('.tvw-skel-candles')
        if (candlesHost && !candlesHost.children.length) {
          const n = 44
          let cHtml = '', vHtml = ''
          for (let i = 0; i < n; i++) {
            const tNorm = i / (n - 1)
            const trend = 48 - Math.sin(tNorm * Math.PI * 2.35 + 0.4) * 20 - tNorm * 14 + Math.cos(i * 0.9) * 5
            const bodyH = 7 + ((i * 19 + 7) % 15)
            const wickTop = Math.max(4, trend - bodyH * 0.5 - (3 + ((i * 13) % 8)))
            const wickH = bodyH + 6 + ((i * 11) % 12)
            const bodyTop = Math.max(wickTop + 2, trend - bodyH * 0.5)
            const volH = 18 + ((i * 29 + 11) % 72)
            const delay = (i * 22) % 950
            cHtml += `<div class="tvw-skel-c" style="--d:${delay}ms"><span class="tvw-skel-wick" style="top:${wickTop.toFixed(1)}%;height:${wickH.toFixed(1)}%"></span><span class="tvw-skel-body" style="top:${bodyTop.toFixed(1)}%;height:${bodyH.toFixed(1)}%"></span></div>`
            vHtml += `<i style="height:${volH}%;--d:${delay}ms"></i>`
          }
          candlesHost.innerHTML = cHtml
          const volHost = sk.querySelector('.tvw-skel-vol')
          if (volHost) volHost.innerHTML = vHtml
        }
        sk.classList.toggle('show', !!st.loadingBars)
      }
      if (!el) return
      if (!st.loadingBars && !st.bars.length) { el.style.display = 'block'; el.textContent = st.errorMsg || t('no_bars') }
      else el.style.display = 'none'
    }

    function renderTopSymbol() {
      const c = q('[data-el="top-sym-code"]'), n = q('[data-el="top-sym-name"]')
      if (c) c.textContent = st.symbol || st.secid
      if (n) n.textContent = st.name && st.name !== st.symbol ? st.name : ''
    }

    function buildLeftRail() {
      const rail = q('[data-el="left-rail"]'); if (!rail) return
      const parts = DRAWING_TOOLS.map((tl) => `<button class="tvw-tool-btn${tl.kind === st.activeTool ? ' active' : ''}" data-tool="${tl.kind || ''}" data-tip="${t(tl.i18n)}">${tl.svg}</button>`)
      parts.push('<div class="tvw-rail-sep"></div>')
      parts.push(`<button class="tvw-tool-btn${st.magnet ? ' magnet-on' : ''}" data-action="magnet" data-tip="${t('tool_magnet')}"><svg viewBox="0 0 18 18" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M5 3.5v5.5a4 4 0 0 0 8 0V3.5"/><line x1="5" y1="6.5" x2="7.5" y2="6.5"/><line x1="10.5" y1="6.5" x2="13" y2="6.5"/></svg></button>`)
      parts.push(`<button class="tvw-tool-btn" data-action="vis" data-tip="${t('tool_vis')}">${st.drawingsVisible ? SVG_EYE : SVG_EYE_OFF}</button>`)
      parts.push(`<button class="tvw-tool-btn ai-clear" data-action="clear-ai" data-tip="${t('tool_clear_ai')}"><svg viewBox="0 0 18 18" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2.5l1.3 3 3 1.3-3 1.3L8 11.1 6.7 8.1l-3-1.3 3-1.3z"/><path d="M11.5 11.5l3.5 3.5M15 11.5l-3.5 3.5"/></svg></button>`)
      parts.push(`<button class="tvw-tool-btn danger" data-action="clear-all" data-tip="${t('tool_clear_all')}">${SVG_TRASH}</button>`)
      rail.innerHTML = parts.join('')
    }

    function renderStyleButtonAndMenu() {
      const cur = CHART_STYLES.find((s) => s.id === st.chartStyle) || CHART_STYLES[0]
      const ico = q('[data-el="style-icon"]'), menu = q('[data-el="style-menu-list"]')
      if (ico) ico.innerHTML = cur.svg
      if (menu) menu.innerHTML = CHART_STYLES.map((s) => `<button class="tvw-menu-item${s.id === st.chartStyle ? ' active' : ''}" data-style="${s.id}"><span class="tvw-menu-left">${s.svg}<span>${t(s.i18n)}</span></span></button>`).join('')
    }

    function updateDrawingCountsAndHud() {
      const cntEl = q('[data-el="rr-obj-cnt"]')
      if (cntEl) cntEl.textContent = String(st.drawings.length)
      const hud = q('[data-el="draw-hud"]'); if (!hud) return
      if (st.activeTool) {
        const tool = DRAWING_TOOLS.find((x) => x.kind === st.activeTool)
        const hint = (st.activeTool === 'horizontal-line' || st.activeTool === 'text') ? t('hud_click_one') : (st.draftDrawing ? t('hud_click_end') : t('hud_click_start'))
        hud.innerHTML = `<span class="tvw-hud-label">${tool ? t(tool.i18n) : ''}</span><span class="tvw-hud-sep"></span><span style="color:var(--tv-text-3)">${hint}</span><button class="tvw-hud-icon-btn" data-hud="cancel" title="${t('hud_cancel')}">${SVG_X}</button>`
        hud.classList.add('show')
      } else if (st.selectedDrawingId) {
        const d = st.drawings.find((x) => x.id === st.selectedDrawingId)
        if (d) {
          const tool = DRAWING_TOOLS.find((x) => x.kind === d.kind)
          const curCol = d.color || (d.owner === 'ai' ? '#6d28d9' : '#2962ff')
          const dots = HUD_COLORS.map((c) => `<button class="tvw-hud-dot${c === curCol ? ' active' : ''}" style="background:${c}" data-hud-col="${c}"></button>`).join('')
          hud.innerHTML = `<div class="tvw-hud-swatches">${dots}</div><span class="tvw-hud-sep"></span><span class="tvw-hud-label">${d.label || d.text || (tool ? t(tool.i18n) : d.kind)}</span><span class="tvw-hud-sep"></span><button class="tvw-hud-icon-btn del" data-hud="del" title="${t('hud_del')}">${SVG_TRASH}</button>`
          hud.classList.add('show')
        } else hud.classList.remove('show')
      } else hud.classList.remove('show')
      if (st.rightTab === 'objects') renderObjectTree()
    }

    function renderWatchlistAndDetail() {
      const wlEl = q('[data-el="wl-rows"]'), detEl = q('[data-el="detail-wrap"]')
      const wl = watchlistItems()
      if (wlEl) {
        if (!wl.length) {
          wlEl.innerHTML = `<div style="padding:12px;color:var(--tv-text-3);font-size:11px">${t('wl_empty')}</div>`
        } else {
          wlEl.innerHTML = wl.map((it) => {
            const pct = Number(it.pct)
            const px = Number(it.price)
            const active = it.secid === st.secid
            return `
              <div class="tvw-wl-row${active ? ' active' : ''}" data-pick-wl="${it.secid}" data-wl-sym="${it.symbol || it.secid}" data-wl-name="${it.name || ''}">
                <div><div class="tvw-wl-sym">${it.symbol || it.secid}</div><div class="tvw-wl-name">${it.name || ''}</div></div>
                <div class="tvw-wl-px tv-num">${Number.isFinite(px) ? fmtPrice(px) : '--'}</div>
                <div class="tvw-wl-chg tv-num ${Number.isFinite(pct) ? (pct >= 0 ? 'tv-up' : 'tv-dn') : ''}">${Number.isFinite(pct) ? (pct >= 0 ? '+' : '') + pct.toFixed(2) + '%' : '--'}</div>
              </div>
            `
          }).join('')
        }
      }
      if (!detEl) return
      const f = st.fundamentals || {}
      const lastBar = st.bars.length ? st.bars[st.bars.length - 1] : null
      const prevBar = st.bars.length > 1 ? st.bars[st.bars.length - 2] : lastBar
      const px = f.price != null ? Number(f.price) : (lastBar ? lastBar.close : null)
      const pct = f.pct != null ? Number(f.pct) : (lastBar && prevBar && prevBar.close ? ((lastBar.close - prevBar.close) / prevBar.close) * 100 : null)
      const w52L = Number(f.week52_low), w52H = Number(f.week52_high)
      const hasW52 = Number.isFinite(w52L) && Number.isFinite(w52H) && w52H > w52L && Number.isFinite(px)
      const w52Pos = hasW52 ? Math.max(2, Math.min(98, ((px - w52L) / (w52H - w52L)) * 100)) : 50

      const anns = Array.isArray(f.announcements) ? f.announcements.slice(0, 4) : []
      const evHtml = [
        ...st.newsEvents.slice(0, 3).map((ev) => `
          <div class="tvw-det-ev-item" data-focus-time="${esc(ev.time)}">
            <div class="tvw-det-ev-top"><span class="tvw-event-tag news">${esc(ev.attribution_tag || t('ev_news'))}${ev.event_type ? ' · ' + esc(eventTypeText(ev.event_type)) : ''}</span><span class="tvw-event-date tv-num">${esc(String(ev.time || '').slice(0, 10))}</span></div>
            <div class="tvw-det-ev-txt">${esc(ev.title)}</div>
            <button type="button" class="tvw-ev-open" data-open-news="${esc(ev.id)}" title="${t('act_open_news')}">${t('act_open_news')} ↗</button>
          </div>
        `),
        ...anns.map((an) => `
          <div class="tvw-det-ev-item" data-focus-time="${an.date || ''}">
            <div class="tvw-det-ev-top"><span class="tvw-event-tag earn">${t('ev_ann')}</span><span class="tvw-event-date tv-num">${String(an.date || '').slice(0, 10)}</span></div>
            <div class="tvw-det-ev-txt">${esc(an.title || '')}</div>
          </div>
        `),
      ].slice(0, 5).join('')

      detEl.innerHTML = `
        <div class="tvw-det-top">
          <div class="tvw-det-name-row"><span class="tvw-det-name">${f.name || st.name || st.symbol}</span><span class="tvw-det-exch">${f.symbol || st.symbol}${st.exchange ? ' · ' + st.exchange : ''}</span></div>
          <div class="tvw-det-price-row">
            <span class="tvw-det-price tv-num">${f.currency || st.currency || ''}${px != null ? fmtPrice(px) : '--'}</span>
            ${pct != null && Number.isFinite(pct) ? `<span class="tvw-det-chg tv-num ${pct >= 0 ? 'tv-up' : 'tv-dn'}">${pct >= 0 ? '+' : ''}${pct.toFixed(2)}%</span>` : ''}
          </div>
        </div>
        ${hasW52 ? `
          <div class="tvw-range-bar-box">
            <div class="tvw-rb-labels"><span class="tv-num">${t('det_w52_low')} ${fmtPrice(w52L, px)}</span><span class="tv-num">${w52Pos.toFixed(0)}%</span><span class="tv-num">${t('det_w52_high')} ${fmtPrice(w52H, px)}</span></div>
            <div class="tvw-rb-track"><div class="tvw-rb-fill" style="width:${w52Pos.toFixed(1)}%"></div><div class="tvw-rb-dot" style="left:${w52Pos.toFixed(1)}%"></div></div>
          </div>
        ` : ''}
        <div class="tvw-kv-grid">
          <div class="tvw-kv"><span class="k">${t('det_mktcap')}</span><span class="v tv-num">${fmtCompactMcap(f.market_cap, lang())}</span></div>
          <div class="tvw-kv"><span class="k">${t('det_pe')}</span><span class="v tv-num">${fmtMult(f.pe_ttm)}</span></div>
          <div class="tvw-kv"><span class="k">${t('det_pb')}</span><span class="v tv-num">${fmtMult(f.pb)}</span></div>
          <div class="tvw-kv"><span class="k">${t('det_roe')}</span><span class="v tv-num">${fmtPctPlain(f.roe)}</span></div>
          <div class="tvw-kv"><span class="k">${t('det_gm')}</span><span class="v tv-num">${fmtPctPlain(f.gross_margin)}</span></div>
          <div class="tvw-kv"><span class="k">${t('det_rev')}</span><span class="v tv-num">${fmtPctPlain(f.rev_yoy, true)}</span></div>
          <div class="tvw-kv"><span class="k">${t('det_div')}</span><span class="v tv-num">${fmtPctPlain(f.div_yield)}</span></div>
          <div class="tvw-kv"><span class="k">${t('det_beta')}</span><span class="v tv-num">${f.beta != null && Number.isFinite(Number(f.beta)) ? Number(f.beta).toFixed(2) : '--'}</span></div>
        </div>
        ${evHtml ? `<div class="tvw-det-events"><div class="tvw-det-sec-title">${t('det_events')}</div>${evHtml}</div>` : ''}
      `
    }

    function renderObjectTree() {
      const wrap = q('[data-el="rp-tab-objects"]'); if (!wrap) return
      const aiList = st.drawings.filter((d) => d.owner === 'ai')
      const userList = st.drawings.filter((d) => d.owner !== 'ai')
      const row = (d) => {
        const tool = DRAWING_TOOLS.find((x) => x.kind === d.kind)
        const col = d.color || (d.owner === 'ai' ? 'var(--tv-ai)' : 'var(--tv-blue)')
        return `<div class="tvw-obj-item${d.id === st.selectedDrawingId ? ' selected' : ''}" data-obj-id="${d.id}"><span class="tvw-obj-dot" style="background:${col}"></span><div class="tvw-obj-info"><div class="tvw-obj-name">${d.label || d.text || (tool ? t(tool.i18n) : d.kind)}</div><div class="tvw-obj-sub tv-num">${fmtPrice(d.p1.price)}${d.p2 ? ' → ' + fmtPrice(d.p2.price) : ''}</div></div><button class="tvw-obj-del" data-del-obj="${d.id}">×</button></div>`
      }
      wrap.innerHTML = `
        <div class="tvw-obj-filter">
          <button class="${st.layerFilter === 'all' ? 'active' : ''}" data-obj-layer="all">${t('layer_all')} ${st.drawings.length}</button>
          <button class="${st.layerFilter === 'user' ? 'active' : ''}" data-obj-layer="user">${t('layer_user')} ${userList.length}</button>
          <button class="${st.layerFilter === 'ai' ? 'active' : ''}" data-obj-layer="ai">AI ${aiList.length}</button>
        </div>
        <div class="tvw-obj-group-title"><span>${t('obj_ai')}</span><span class="tv-num">${aiList.length}</span></div>
        ${aiList.length ? aiList.map(row).join('') : `<div style="padding:6px 8px;color:var(--tv-text-3);font-size:11px">${t('obj_empty_ai')}</div>`}
        <div class="tvw-obj-group-title" style="margin-top:8px"><span>${t('obj_user')}</span><span class="tv-num">${userList.length}</span></div>
        ${userList.length ? userList.map(row).join('') : `<div style="padding:6px 8px;color:var(--tv-text-3);font-size:11px">${t('obj_empty_user')}</div>`}
      `
    }

    function toggleSymbolWatchlistLocal(it) {
      if (!it || !it.secid) return
      const query = (q('[data-el="sym-search-input"]') || {}).value || ''
      let ret = null
      try {
        if (typeof ctx.toggleWatchlistSymbol === 'function') ret = ctx.toggleWatchlistSymbol(it)
        else {
          const inWl = watchlistItems().some((x) => x.secid === it.secid)
          ret = fetch('/api/market/watchlist', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: inWl ? 'remove' : 'add', secid: it.secid, symbol: it.symbol || it.secid, name: it.name || it.symbol || it.secid }),
          }).then(() => { if (typeof ctx.loadMarketOverview === 'function') return ctx.loadMarketOverview(false) }).catch(() => {})
        }
      } catch (_e) {}
      renderSymbolSearchModal(query)
      if (ret && typeof ret.then === 'function') {
        ret.then(() => { renderSymbolSearchModal((q('[data-el="sym-search-input"]') || {}).value || ''); renderWatchlistAndDetail() }).catch(() => {})
      }
      notifyState()
    }

    function renderSymbolSearchModal(query = '') {
      const host = q('[data-el="sym-search-list"]'); if (!host) return
      const list = query.trim() ? st.searchItems : watchlistItems()
      if (!list.length) {
        host.innerHTML = `<div style="padding:18px;text-align:center;color:var(--tv-text-3);font-size:12px">${st.searchLoading ? t('searching') : t('wl_empty')}</div>`
        return
      }
      const wlSet = new Set(watchlistItems().map((x) => x.secid))
      host.innerHTML = list.map((s) => {
        const pct = Number(s.pct)
        const inWl = wlSet.has(s.secid)
        return `<div class="tvw-sym-row with-wl${s.secid === st.secid ? ' active' : ''}" data-pick-sym="${s.secid}" data-pick-symbol="${s.symbol || s.secid}" data-pick-name="${s.name || ''}">
          <span class="tvw-sym-code">${s.symbol || s.secid}</span>
          <span class="tvw-sym-cname">${s.name || ''}</span>
          <span class="tvw-sym-mkt">${s.market || s.exchange || ''}</span>
          <button type="button" class="tvw-sym-wl-btn${inWl ? ' on' : ''}" data-toggle-sym-wl="${esc(s.secid)}" data-wl-symbol="${esc(s.symbol || s.secid)}" data-wl-name="${esc(s.name || '')}" title="${inWl ? '移出自选' : '加入自选'}" aria-label="${inWl ? '移出自选' : '加入自选'}">${inWl ? '★' : '☆'}</button>
          <span class="tvw-sym-rchg tv-num ${Number.isFinite(pct) ? (pct >= 0 ? 'tv-up' : 'tv-dn') : ''}">${Number.isFinite(pct) ? (pct >= 0 ? '+' : '') + pct.toFixed(2) + '%' : ''}</span>
        </div>`
      }).join('')
    }

    function renderCompareModal(query = '') {
      const seg = q('[data-el="cmp-mode-seg"]'), bar = q('[data-el="cmp-active-bar"]'), listEl = q('[data-el="cmp-list"]')
      if (seg) {
        seg.innerHTML = [['pct', t('scale_pct_same')], ['left', t('scale_left_axis')], ['pane', t('scale_new_pane')]]
          .map(([m, lbl]) => `<button class="${st.cmpDefaultMode === m ? 'active' : ''}" data-set-cmp-mode="${m}">${lbl}</button>`).join('')
      }
      if (bar) {
        if (st.compares.length) {
          bar.style.display = 'flex'
          bar.innerHTML = st.compares.map((c) => {
            const tag = c.scaleMode === 'pct' ? t('scale_badge_pct') : c.scaleMode === 'left' ? t('scale_badge_left') : t('scale_badge_pane')
            return `<span class="tvw-cmp-chip"><i style="width:8px;height:8px;border-radius:2px;background:${c.color};display:inline-block"></i><strong>${c.symbol}</strong><span style="color:var(--tv-text-3)">${tag}</span><button data-rm-cmp="${c.id}">×</button></span>`
          }).join('')
        } else bar.style.display = 'none'
      }
      if (!listEl) return
      const items = (query.trim() ? st.cmpSearchItems : watchlistItems()).filter((s) => s.secid !== st.secid)
      listEl.innerHTML = items.map((s) => {
        const ex = st.compares.find((c) => c.secid === s.secid)
        const pct = Number(s.pct)
        return `<div class="tvw-sym-row${ex ? ' active' : ''}" data-add-cmp="${s.secid}" data-cmp-sym="${s.symbol || s.secid}" data-cmp-name="${s.name || ''}">
          <span class="tvw-sym-code">${s.symbol || s.secid}</span>
          <span class="tvw-sym-cname">${s.name || ''}</span>
          <span class="tvw-sym-mkt tv-num ${Number.isFinite(pct) ? (pct >= 0 ? 'tv-up' : 'tv-dn') : ''}">${Number.isFinite(pct) ? (pct >= 0 ? '+' : '') + pct.toFixed(2) + '%' : ''}</span>
          <span class="tvw-sym-rchg" style="color:${ex ? 'var(--tv-blue)' : 'var(--tv-text-3)'};font-weight:500">${ex ? t('cmp_added') : t('cmp_add')}</span>
        </div>`
      }).join('')
    }

    function addCompareOverlay(secid, symbol, name, scaleMode = st.cmpDefaultMode) {
      const ex = st.compares.find((c) => c.secid === secid)
      let cmp
      if (ex) { ex.scaleMode = scaleMode; ex.visible = true; cmp = ex }
      else {
        cmp = { id: 'cmp_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5), secid, symbol: symbol || secid, name: name || '', scaleMode, color: COMPARE_PALETTE[st.compares.length % COMPARE_PALETTE.length], visible: true, interval: '', rawBars: [], bars: [] }
        st.compares.push(cmp)
      }
      st.autoScale = true; st.leftAutoScale = true; st.manualYMin = st.manualYMax = null
      saveCurrentSymbolCompares()
      syncTopCompareBadge(); syncScaleButtons()
      const inp = q('[data-el="cmp-search-input"]')
      renderCompareModal(inp ? inp.value : '')
      fetchCompareOverlayBars(cmp)
      notifyState(true)
    }

    function syncTopCompareBadge() {
      const el = q('[data-el="cmp-count"]'); if (!el) return
      if (st.compares.length) { el.style.display = 'inline'; el.textContent = String(st.compares.length) } else el.style.display = 'none'
    }

    function renderIndicatorsModal(query = '') {
      const tabs = q('[data-el="ind-cat-tabs"]'), listEl = q('[data-el="ind-cat-list"]')
      if (tabs) {
        tabs.innerHTML = [['all', t('cat_all')], ['trend', t('cat_trend')], ['mom', t('cat_mom')], ['volat', t('cat_volat')], ['vol', t('cat_vol')], ['extra', t('cat_extra')]]
          .map(([id, lbl]) => `<button class="tvw-tab-chip${st.activeIndCat === id ? ' active' : ''}" data-ind-cat="${id}">${lbl}</button>`).join('')
      }
      if (!listEl) return
      const qq = query.trim().toLowerCase(), html = []
      if (st.activeIndCat !== 'extra') {
        const list = INDICATOR_CATALOG.filter((c) => (st.activeIndCat === 'all' || c.cat === st.activeIndCat) && (!qq || c.name.zh.toLowerCase().includes(qq) || c.name.en.toLowerCase().includes(qq) || c.type.includes(qq) || c.desc.zh.toLowerCase().includes(qq)))
        for (const item of list) {
          html.push(`<div class="tvw-ind-cat-row" data-add-ind="${item.type}"><div><div class="tvw-ind-cat-title">${item.name[lang()]}</div><div class="tvw-ind-cat-sub">${item.desc[lang()]}</div></div><span class="tvw-ind-cat-tag">${item.pane === 'main' ? t('overlay_main_tag') : t('overlay_sub_tag')}</span></div>`)
        }
      }
      if (st.activeIndCat === 'all' || st.activeIndCat === 'extra') {
        html.push(`<div class="tvw-ind-cat-row" data-toggle-extra="markers"><div><div class="tvw-ind-cat-title">${t('layer_markers')}</div></div><span class="tvw-ind-cat-tag">${st.showMarkers ? 'ON' : 'OFF'}</span></div>`)
        const scCur = st.markerScope || 'all'
        const scLabel = scCur === 'company' ? t('scope_company') : (scCur === 'macro' ? t('scope_macro') : t('scope_all'))
        html.push(`<div class="tvw-ind-cat-row" data-marker-scope-cycle="1"><div><div class="tvw-ind-cat-title">${t('layer_markers_scope')}</div></div><span class="tvw-ind-cat-tag">${scLabel}</span></div>`)
        html.push(`<div class="tvw-ind-cat-row" data-open-pine="1"><div><div class="tvw-ind-cat-title">${t('open_pine_cta')}</div><div class="tvw-ind-cat-sub">Pine Script v5 · Top 10 Strategies</div></div><span class="tvw-ind-cat-tag">Pine v5</span></div>`)
      }
      listEl.innerHTML = html.join('')
    }

    function addIndicatorFromCatalog(type) {
      const def = INDICATOR_CATALOG.find((x) => x.type === type); if (!def) return
      const same = st.indicators.filter((x) => x.type === type).length
      const color = type === 'news_flow' ? ((def.defaults.style && def.defaults.style.color) || '#089981') : SWATCH_COLORS[(st.indicators.length + same) % SWATCH_COLORS.length]
      const params = { ...def.defaults.params }
      if (type === 'ma' && same > 0) params.length = [5, 10, 20, 60, 120, 200][same % 6]
      if (type === 'ema' && same > 0) params.length = [9, 21, 55, 100][same % 4]
      const inst = { id: `ind_${type}_${indSeq++}`, type, pane: def.pane, visible: true, params, style: { ...def.defaults.style, color } }
      st.indicators.push(inst)
      closeModal('modal-indicators'); renderChart(); notifyState(true); openIndicatorSettings(inst.id)
    }

    function openIndicatorSettings(indId) {
      const inst = st.indicators.find((x) => x.id === indId); if (!inst) return
      st.editingIndId = indId; st.editingSetTab = 'inputs'
      const titleEl = q('[data-el="ind-set-title"]'); if (titleEl) titleEl.textContent = indDisplayTitle(inst)
      qa('[data-set-tab]').forEach((b) => b.classList.toggle('active', b.dataset.setTab === 'inputs'))
      renderIndicatorSettingsForm(inst)
      openModal('modal-ind-settings')
    }

    function renderIndicatorSettingsForm(inst) {
      const body = q('[data-el="ind-set-body"]'); if (!body) return
      const p = inst.params || {}
      const srcOpts = ['close', 'open', 'high', 'low', 'hl2', 'hlc3', 'ohlc4'].map((s) => `<option value="${s}"${p.source === s ? ' selected' : ''}>${s}</option>`).join('')
      if (st.editingSetTab === 'inputs') {
        const rows = []
        const addNum = (key, lbl, min, max, step = 1) => rows.push(`<div class="tvw-form-row"><label>${lbl}</label><input type="number" min="${min}" max="${max}" step="${step}" data-param="${key}" value="${p[key]}"></div>`)
        if ('length' in p) addNum('length', t('param_length'), 1, 500)
        if ('mult' in p) addNum('mult', t('param_mult'), 0.5, 10, 0.1)
        if ('pct' in p) addNum('pct', t('param_pct'), 0.5, 25, 0.5)
        if ('fast' in p) addNum('fast', t('param_fast'), 2, 100)
        if ('slow' in p) addNum('slow', t('param_slow'), 5, 200)
        if ('signal' in p) addNum('signal', t('param_signal'), 2, 100)
        if ('upper' in p) addNum('upper', t('param_upper'), 50, 95)
        if ('lower' in p) addNum('lower', t('param_lower'), 5, 50)
        if ('kLen' in p) addNum('kLen', t('param_k'), 2, 60)
        if ('dSmooth' in p) addNum('dSmooth', t('param_d'), 2, 20)
        if ('maLen' in p) addNum('maLen', t('param_ma_len'), 0, 200)
        if ('step' in p) addNum('step', t('param_step'), 0.005, 0.1, 0.005)
        if ('maxStep' in p) addNum('maxStep', t('param_max'), 0.05, 0.5, 0.05)
        if ('tenkan' in p) { addNum('tenkan', t('param_tenkan'), 2, 50); addNum('kijun', t('param_kijun'), 5, 100); addNum('senkouB', t('param_senkou'), 10, 200) }
        if ('source' in p) rows.push(`<div class="tvw-form-row"><label>${t('param_source')}</label><select data-param="source">${srcOpts}</select></div>`)
        if (inst.type === 'news_flow') {
          const en = lang() === 'en'
          const chip = (key, zhLbl, enLbl) => {
            const on = !!p[key]
            return `<button type="button" class="tvw-news-chip${on ? ' on' : ''}" data-bool-param="${key}"><span class="dot"></span><span>${en ? enLbl : zhLbl}</span></button>`
          }
          rows.push(`<div class="tvw-news-cfg-sec"><div class="tvw-news-cfg-lbl">${en ? 'Placement' : '显示位置'}</div><div class="tvw-news-cfg-chips">${chip('showSub', '副图', 'Sub-pane')}${chip('showMainBand', '主图底部', 'Main Bottom')}${chip('showMainBg', '主图背景色带', 'Main Shading')}</div></div>`)
          rows.push(`<div class="tvw-news-cfg-sec"><div class="tvw-news-cfg-lbl">${en ? 'Layers' : '展示图层'}</div><div class="tvw-news-cfg-chips">${chip('layerArea', '面积填充', 'Area Fill')}${chip('layerLine', '快轨脉冲线', 'Fast Curve')}${chip('layerNarrative', '慢轨叙事线', 'Narrative Trend')}${chip('layerImpulse', '脉冲柱', 'Impulse Bars')}${chip('layerDots', '事件圆点', 'Event Dots')}${chip('layerDotStroke', '圆点白边', 'Dot Outline')}${chip('layerRevLabel', '逆转标注', 'Flip Label')}</div></div>`)
          rows.push(`<div class="tvw-news-cfg-sec"><div class="tvw-news-cfg-lbl">${en ? 'Behavior' : '计算行为'}</div><div class="tvw-news-cfg-chips">${chip('reversalReset', '强反向逆转', 'Reversal Reset')}${chip('smoothCurve', '顺滑曲线', 'Smooth Spline')}${chip('priceConfirm', '价格印证衰减', 'Price Confirm')}</div></div>`)
          rows.push(`<div class="tvw-form-row" style="margin-top:6px"><label>${en ? 'Half-life Scale' : '半衰期倍率'}</label><input type="number" min="0.4" max="2.5" step="0.2" data-param="horizonScale" value="${Number(p.horizonScale ?? 1.0).toFixed(1)}"></div>`)
        }
        if (inst.type === 'pine' && st.bars.length) {
          let pineInputs = []
          try {
            const cached = getPineResultFast(inst.code, st.bars, inst.paramOverrides || {}, pineRunOpts(), onPineResultReady)
            pineInputs = (cached && Array.isArray(cached.inputs) && cached.inputs.length)
              ? cached.inputs
              : getPineInputsMeta(inst.code, inst.paramOverrides || {})
          } catch (_e) { pineInputs = [] }
          for (const inp of pineInputs) {
            const kind = inp.kind || 'float'
            const cur = inp.value
            if (kind === 'bool') {
              rows.push(`<div class="tvw-form-row"><label>${esc(inp.title)}</label><select data-pine-param="${esc(inp.key)}" data-pine-kind="bool"><option value="true"${cur === true || cur === 'true' ? ' selected' : ''}>true</option><option value="false"${cur === false || cur === 'false' || cur == null ? ' selected' : ''}>false</option></select></div>`)
            } else if (kind === 'source') {
              const srcList = (Array.isArray(inp.options) && inp.options.length) ? inp.options : ['open', 'high', 'low', 'close', 'hl2', 'hlc3', 'hlcc4', 'ohlc4']
              rows.push(`<div class="tvw-form-row"><label>${esc(inp.title)}</label><select data-pine-param="${esc(inp.key)}" data-pine-kind="string">${srcList.map((o) => `<option value="${esc(o)}"${String(cur) === String(o) ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select></div>`)
            } else if (Array.isArray(inp.options) && inp.options.length) {
              rows.push(`<div class="tvw-form-row"><label>${esc(inp.title)}</label><select data-pine-param="${esc(inp.key)}" data-pine-kind="string">${inp.options.map((o) => `<option value="${esc(o)}"${String(cur) === String(o) ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select></div>`)
            } else if (kind === 'string') {
              rows.push(`<div class="tvw-form-row"><label>${esc(inp.title)}</label><input type="text" data-pine-param="${esc(inp.key)}" data-pine-kind="string" value="${esc(cur == null ? '' : String(cur))}"></div>`)
            } else if (kind === 'color') {
              const cval = /^#[0-9a-fA-F]{6}$/.test(String(cur || '')) ? String(cur) : '#2962ff'
              rows.push(`<div class="tvw-form-row"><label>${esc(inp.title)}</label><input type="color" data-pine-param="${esc(inp.key)}" data-pine-kind="color" value="${esc(cval)}"></div>`)
            } else {
              const step = kind === 'int' ? '1' : (Number(inp.step) > 0 ? String(inp.step) : '0.1')
              const minAttr = inp.min != null ? ` min="${esc(inp.min)}"` : ''
              const maxAttr = inp.max != null ? ` max="${esc(inp.max)}"` : ''
              rows.push(`<div class="tvw-form-row"><label>${esc(inp.title)}</label><input type="number" step="${step}"${minAttr}${maxAttr} data-pine-param="${esc(inp.key)}" data-pine-kind="${kind}" value="${esc(cur == null ? '' : String(cur))}"></div>`)
            }
          }
        }
        body.innerHTML = rows.length ? rows.join('') : `<div style="color:var(--tv-text-3);font-size:12px">${indDisplayTitle(inst)}</div>`
      } else {
        const curCol = (inst.style && inst.style.color) || '#2962ff', curW = (inst.style && inst.style.width) || 1.3, curDash = !!(inst.style && inst.style.dash)
        const swRow = (lbl, key, cur) => `<div class="tvw-form-row"><label>${lbl}</label><div class="tvw-color-swatches">${SWATCH_COLORS.map((c) => `<button type="button" class="tvw-swatch-btn${c === cur ? ' active' : ''}" style="background:${c}" data-pick-col="${c}" data-col-key="${key}"></button>`).join('')}</div></div>`
        const stl = inst.style || {}
        let colorRows = ''
        if (inst.type === 'supertrend' || inst.type === 'sar') colorRows = swRow(t('param_up'), 'upColor', stl.upColor || '') + swRow(t('param_down'), 'dnColor', stl.dnColor || '')
        else {
          colorRows = swRow(['macd', 'stoch', 'stochrsi', 'kdj'].includes(inst.type) ? t('param_color_main') : t('param_color'), 'color', curCol)
          if (['macd', 'stoch', 'stochrsi', 'kdj', 'roc', 'mom', 'cmf', 'atr', 'bbw', 'obv', 'ichimoku', 'vol'].includes(inst.type)) colorRows += swRow(t('param_color_signal'), 'color2', stl.color2 || '')
          if (inst.type === 'kdj') colorRows += swRow('J', 'color3', stl.color3 || '')
        }
        body.innerHTML = `
          ${colorRows}
          <div class="tvw-form-row"><label>${t('param_width')}</label><select data-style-key="width"><option value="1"${curW <= 1 ? ' selected' : ''}>1.0 px</option><option value="1.4"${curW > 1 && curW < 1.8 ? ' selected' : ''}>1.4 px</option><option value="2"${curW >= 1.8 ? ' selected' : ''}>2.0 px</option></select></div>
          <div class="tvw-form-row"><label>${t('param_dash')}</label><select data-style-key="dash"><option value="0"${!curDash ? ' selected' : ''}>${t('param_solid')}</option><option value="1"${curDash ? ' selected' : ''}>${t('param_dashed')}</option></select></div>
        `
      }
    }

    // Pine Script Drawer & Multi-Strategy Stacking
    function pineRunOpts() {
      return { timeframe: st.interval, symbol: st.symbol || st.secid || 'O2', secid: st.secid || '', lang: lang() }
    }
    function onPineResultReady() {
      if (componentUnmounted) return
      renderStrategyPanel()
      renderChart()
      notifyState(true)
    }
    function getPineInstResult(inst, bars) {
      const opts = pineRunOpts()
      const overrides = inst.paramOverrides || {}
      const ready = getPineResultFast(inst.code, bars, overrides, opts, onPineResultReady)
      if (ready) return ready
      const key = pineEngineKey(inst.code, bars, overrides, opts)
      if (pinePlaceholders.has(key)) return pinePlaceholders.get(key)
      const placeholder = getPineFallbackResult(inst.code, bars, overrides)
      pinePlaceholders.set(key, placeholder)
      while (pinePlaceholders.size > 32) {
        const oldest = pinePlaceholders.keys().next().value
        pinePlaceholders.delete(oldest)
      }
      return placeholder
    }

    function renderPineTemplatesMenu() {
      const cur = findPineTemplate(st.pineTemplateId) || PINE_TEMPLATES[0]
      const lbl = q('[data-el="pine-tpl-label"]'), menu = q('[data-el="pine-tpl-menu"]')
      if (lbl) lbl.textContent = pineTplName(cur)
      if (menu) {
        const blank = PINE_TEMPLATES.filter((tpl) => tpl.id === 'new_blank')
        const templates = PINE_TEMPLATES.filter((tpl) => tpl.id !== 'new_blank')
        const itemHtml = (tpl) => {
          const picked = tpl.id === st.pineTemplateId
          const showTag = !tpl.user && tpl.id !== 'new_blank'
          return `<button class="tvw-menu-item tvw-tpl-item${picked ? ' tvw-tpl-item-active' : ''}" data-pick-tpl="${esc(tpl.id)}">
            <span class="tvw-menu-left">${esc(pineTplName(tpl))}</span>
            ${showTag ? `<span class="tvw-menu-badge">${esc(pineTplTag(tpl))}</span>` : ''}
            <span class="tvw-tpl-check">${picked ? '✓' : ''}</span>
            ${tpl.user ? `<span class="tvw-tpl-del" data-del-tpl="${esc(tpl.id)}" title="${esc(t('pine_delete_script'))}">×</span>` : ''}
          </button>`
        }
        menu.innerHTML = `
          <div class="tvw-tpl-section">
            <div class="tvw-tpl-section-label">${lang() === 'zh' ? '新建' : 'New'}</div>
            ${blank.map(itemHtml).join('')}
          </div>
          ${userPineTemplates.length ? `<div class="tvw-tpl-sep"></div>
          <div class="tvw-tpl-section">
            <div class="tvw-tpl-section-label">${esc(t('pine_my_scripts'))}<span>${userPineTemplates.length}</span></div>
            ${userPineTemplates.map(itemHtml).join('')}
          </div>` : ''}
          <div class="tvw-tpl-sep"></div>
          <div class="tvw-tpl-section">
            <div class="tvw-tpl-section-label">${lang() === 'zh' ? '策略模板' : 'Strategy templates'}<span>${templates.length}</span></div>
            ${templates.map(itemHtml).join('')}
          </div>`
      }
    }

    function openPineSaveModal() {
      const ta = q('[data-el="pine-textarea"]')
      const code = ta ? ta.value : ''
      if (!code.trim()) { showPineButtonFeedback(false, t('pine_empty')); return }
      const cur = findPineTemplate(st.pineTemplateId)
      let defaultName = cur && cur.user ? pineTplName(cur) : ''
      if (!defaultName) {
        const m = code.match(/(?:indicator|strategy)\(\s*["']([^"']+)["']/)
        defaultName = m ? m[1] : (lang() === 'zh' ? '我的脚本' : 'My Script')
      }
      const inp = q('[data-el="pine-save-name"]')
      if (inp) { inp.value = defaultName; inp.classList.remove('tvw-input-err') }
      openModal('modal-pine-save')
      setTimeout(() => { if (inp) { inp.focus(); if (inp.select) inp.select() } }, 30)
    }

    function commitPineSave() {
      const inp = q('[data-el="pine-save-name"]')
      const name = String((inp && inp.value) || '').trim()
      if (!name) {
        if (inp) { inp.classList.add('tvw-input-err'); inp.focus() }
        return
      }
      const ta = q('[data-el="pine-textarea"]')
      const code = ta ? ta.value : ''
      if (!code.trim()) { closeModal('modal-pine-save'); showPineButtonFeedback(false, t('pine_empty')); return }
      const existing = userPineTemplates.find((x) => x.id === st.pineTemplateId)
      if (existing) {
        existing.name = name; existing.code = code; existing.updatedAt = Date.now()
        st.pineCode = code
      } else {
        const id = 'user_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6)
        userPineTemplates.unshift({ id, name, code, tag: { zh: '我的', en: 'Mine' }, user: true, updatedAt: Date.now() })
        st.pineTemplateId = id; st.pineCode = code
      }
      persistPineUserScripts()
      renderPineTemplatesMenu()
      closeModal('modal-pine-save')
      showPineButtonFeedback(true, t('pine_saved'))
    }

    function syncPineGutter() {
      const ta = q('[data-el="pine-textarea"]'), gt = q('[data-el="pine-gutter"]')
      if (!ta || !gt) return
      const lines = ta.value.split('\n').length
      let out = ''; for (let i = 1; i <= lines; i++) out += i + '\n'
      gt.textContent = out
    }

    function showPineButtonFeedback(ok, msg) {
      const runBtn = q('[data-el="btn-pine-run"]')
      if (!runBtn) return
      clearTimeout(runBtn._t)
      if (ok) {
        runBtn.textContent = msg || t('pine_add_chart')
        runBtn.title = ''
        runBtn.classList.remove('tvw-pine-err')
        runBtn._t = setTimeout(() => { runBtn.textContent = t('pine_add_chart') }, 1200)
      } else {
        runBtn.textContent = msg || t('pine_error')
        runBtn.title = msg || ''
        runBtn.classList.add('tvw-pine-err')
        runBtn._t = setTimeout(() => {
          runBtn.textContent = t('pine_add_chart')
          runBtn.title = ''
          runBtn.classList.remove('tvw-pine-err')
        }, 2600)
      }
    }

    async function runPineScriptToChart(opts = {}) {
      const ta = q('[data-el="pine-textarea"]')
      if (!ta || !st.bars.length) return
      const code = ta.value; st.pineCode = code
      if (!code.trim()) {
        if (!opts.silent) showPineButtonFeedback(false, t('pine_empty'))
        return
      }
      if (pineRunning) return
      pineRunning = true
      const runBtn = q('[data-el="btn-pine-run"]')
      if (runBtn) {
        runBtn.disabled = true
        if (!opts.silent) runBtn.textContent = t('pine_running')
      }
      try {
        const res = await executePineScriptAsync(code, st.bars, {}, pineRunOpts())
        if (res.meta && res.meta.error) {
          if (!opts.silent) showPineButtonFeedback(false, t('pine_error'))
          if (runBtn) runBtn.title = String(res.meta.error)
          renderStrategyPanel(); renderChart(); notifyState(true)
          return
        }
        const existing = st.indicators.find((x) => x.type === 'pine' && x.title === res.meta.title)
        let actionLabel
        if (existing) {
          existing.code = code; existing.pane = res.meta.overlay ? 'main' : 'sub'; existing.visible = true
          existing.style = { color: (res.plots[0] && res.plots[0].color) || '#2962ff', width: 1.4, dash: false }
          st.activePineIndId = existing.id; actionLabel = t('pine_updated')
        } else {
          const id = 'ind_pine_' + indSeq++; st.activePineIndId = id
          st.indicators.push({ id, type: 'pine', pane: res.meta.overlay ? 'main' : 'sub', title: res.meta.title, code, paramOverrides: {}, visible: true, style: { color: (res.plots[0] && res.plots[0].color) || '#2962ff', width: 1.4, dash: false } })
          actionLabel = t('pine_compiled')
        }
        st.lastStrategyStats = res.strategyStats
        if (res.meta && res.meta.degraded) {
          console.warn('[PineTS] Fallback to local interpreter:', res.meta.engineError || '')
          if (!opts.silent) showPineButtonFeedback(true, actionLabel + ' · ' + t('pine_degraded'))
          if (runBtn) runBtn.title = t('pine_degraded') + ': ' + String(res.meta.engineError || '')
        } else {
          if (!opts.silent) showPineButtonFeedback(true, actionLabel + ' ✓')
          if (runBtn) runBtn.title = `PineTS v${(res.meta && res.meta.engineVersion) || PINE_ENGINE_INFO.version}`
        }
        renderStrategyPanel(); renderChart(); notifyState(true)
      } catch (err) {
        if (!opts.silent) showPineButtonFeedback(false, t('pine_error'))
        const btn = q('[data-el="btn-pine-run"]')
        if (btn) btn.title = String((err && err.message) || err)
        notifyState(true)
      } finally {
        pineRunning = false
        const btn = q('[data-el="btn-pine-run"]')
        if (btn) btn.disabled = false
      }
    }

    function renderStrategyPanel() {
      const el = q('[data-el="pine-strategy-panel"]'); if (!el) return
      const pineInsts = st.indicators.filter((x) => x.type === 'pine')
      const activeInst = pineInsts.find((x) => x.id === st.activePineIndId) || pineInsts[pineInsts.length - 1] || null
      let stats = null
      let pineRes = null
      if (activeInst && st.bars.length) {
        try { pineRes = getPineInstResult(activeInst, st.bars); stats = pineRes.strategyStats } catch (_e) {}
      } else stats = st.lastStrategyStats
      const pmeta = (pineRes && pineRes.meta) || {}
      let engineHtml = ''
      if (activeInst && st.bars.length) {
        if (pmeta.error) {
          const msg = String(pmeta.error)
          engineHtml = `<div class="tvw-strat-meta is-error" title="${esc(msg)}"><span class="name">${esc(t('pine_engine_error'))}</span><span class="msg">${esc(msg)}</span></div>`
        } else if (pmeta.degraded) {
          const msg = String(pmeta.engineError || '')
          engineHtml = `<div class="tvw-strat-meta is-warn" title="${esc(msg)}"><span class="name">${esc(t('pine_engine_degraded'))}</span><span class="msg">${esc(msg)}</span></div>`
        }
      }
      const switcher = pineInsts.length > 1
        ? `<div style="display:flex;gap:4px;flex-wrap:wrap">${pineInsts.map((p) => `<button class="tvw-tab-chip${activeInst && p.id === activeInst.id ? ' active' : ''}" data-pick-strat-ind="${p.id}">${esc(p.title)}</button>`).join('')}</div>`
        : ''
      if (!stats) {
        const emptyMsg = pmeta.error
          ? ''
          : (activeInst && st.bars.length && pmeta.isStrategy === false ? t('pine_no_strategy_script') : t('pine_no_strat'))
        el.innerHTML = `${switcher}${engineHtml}${emptyMsg ? `<div class="tvw-strat-empty">${esc(emptyMsg)}</div>` : ''}`
        return
      }
      const num = (v, d = 0) => Number.isFinite(Number(v)) ? Number(v) : d
      const netPct = num(stats.netPct), winRate = num(stats.winRate), pf = num(stats.profitFactor), dd = num(stats.maxDDPct), cnt = num(stats.count)
      const nc = netPct >= 0 ? 'tv-up' : 'tv-dn'
      el.innerHTML = `
        ${switcher}
        ${engineHtml}
        <div class="tvw-strat-kpis">
          <div class="tvw-strat-kpi"><div class="k">${t('strat_net')}</div><div class="v tv-num ${nc}">${netPct >= 0 ? '+' : ''}${netPct.toFixed(2)}%</div></div>
          <div class="tvw-strat-kpi"><div class="k">${t('strat_win')}</div><div class="v tv-num">${winRate.toFixed(1)}%</div></div>
          <div class="tvw-strat-kpi"><div class="k">${t('strat_pf')}</div><div class="v tv-num">${pf >= 99.99 ? '∞' : pf.toFixed(2)}</div></div>
          <div class="tvw-strat-kpi"><div class="k">${t('strat_dd')}</div><div class="v tv-num">${dd.toFixed(2)}%</div></div>
          <div class="tvw-strat-kpi"><div class="k">${t('strat_cnt')}</div><div class="v tv-num">${cnt}</div></div>
        </div>
        <div class="tvw-strat-section-title">${t('strat_trades')}</div>
        <div class="tvw-strat-table-wrap">
          <div class="tvw-strat-table">
            <span class="th">${t('strat_dir')}</span><span class="th">${t('strat_time')}</span><span class="th r c-entry">${t('strat_entry')}</span><span class="th r c-exit">${t('strat_exit')}</span><span class="th r">${t('strat_pnl')}</span>
            ${(stats.trades || []).map((tr) => {
              const ret = num(tr.retPct)
              const isShort = tr.side === 'short'
              return `<span class="${isShort ? 'tv-dn' : 'tv-up'}" style="font-weight:500">${esc(isShort ? t('short_lbl') : t('long_lbl'))}</span><span class="time tv-num">${esc(tr.entryTime)} → ${esc(tr.exitTime)}</span><span class="tv-num r c-entry">${fmtPrice(tr.entryPx)}</span><span class="tv-num r c-exit">${fmtPrice(tr.exitPx)}</span><span class="tv-num r ${ret >= 0 ? 'tv-up' : 'tv-dn'}" style="font-weight:500">${ret >= 0 ? '+' : ''}${ret.toFixed(2)}%</span>`
            }).join('')}
          </div>
        </div>
      `
    }

    // Helpers
    function openModal(name) { const m = q(`[data-modal="${name}"]`); if (m) m.classList.add('open') }
    function closeModal(name) { const m = q(`[data-modal="${name}"]`); if (m) m.classList.remove('open') }
    function closeAllPopovers() { qa('.tvw-popover').forEach((p) => p.classList.remove('open')) }
    function setActiveTool(kind) {
      st.activeTool = kind || null; st.draftDrawing = null; draftStartPx = null
      qa('[data-tool]').forEach((b) => b.classList.toggle('active', (b.dataset.tool || null) === st.activeTool))
      updateDrawingCountsAndHud()
    }
    function deleteDrawing(id) {
      st.drawings = st.drawings.filter((d) => d.id !== id)
      if (st.selectedDrawingId === id) st.selectedDrawingId = null
      updateDrawingCountsAndHud(); scheduleSaveDrawings(); renderChart()
    }
    function applyBarRange(barCount, doRender = true) {
      const len = st.bars.length; if (!len) return
      st.viewEnd = len + 12
      st.viewStart = Math.max(-2, len - Math.min(len, barCount))
      qa('[data-bars]').forEach((b) => b.classList.toggle('active', Number(b.dataset.bars) === barCount))
      if (doRender) { renderChart(); notifyState(true) }
    }
    function syncScaleButtons() {
      const sm = effectiveMainScaleMode()
      const bp = q('[data-el="btn-scale-pct"]'), bl = q('[data-el="btn-scale-log"]'), ba = q('[data-el="btn-scale-auto"]')
      if (bp) bp.classList.toggle('active', sm === 'pct')
      if (bl) bl.classList.toggle('active', sm === 'log')
      if (ba) ba.classList.toggle('active', st.autoScale)
    }
    function syncThemeAndSchemeAttrs() {
      const root = rootRef.value; if (!root) return
      const isDark = ctx.cfg && ctx.cfg.ui_theme === 'dark'
      root.setAttribute('data-theme', isDark ? 'dark' : 'light')
      root.setAttribute('data-scheme', marketColorStore.isCn ? 'cn' : '')
      if (portalHost) {
        portalHost.setAttribute('data-theme', isDark ? 'dark' : 'light')
        portalHost.setAttribute('data-scheme', marketColorStore.isCn ? 'cn' : '')
      }
      const sl = q('[data-el="scheme-label"]'); if (sl) sl.textContent = t(marketColorStore.isCn ? 'scheme_cn' : 'scheme_global')
      const ti = q('[data-el="theme-icon"]')
      if (ti) {
        ti.innerHTML = isDark
          ? '<circle cx="9" cy="9" r="3.2"/><path d="M9 2v2M9 14v2M2 9h2M14 9h2M4.1 4.1l1.4 1.4M12.5 12.5l1.4 1.4M13.9 4.1l-1.4 1.4M5.5 12.5l-1.4 1.4"/>'
          : '<path d="M14.6 10.7A5.8 5.8 0 1 1 7.3 3.4a4.6 4.6 0 0 0 7.3 7.3z"/>'
      }
    }
    function applyI18n() {
      qa('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n) })
      syncAdjButton()
      const rp = q('[data-el="rp-title"]'); if (rp) rp.textContent = st.rightTab === 'watchlist' ? t('wl_title') : t('obj_title')
      const si = q('[data-el="sym-search-input"]'); if (si) si.placeholder = t('search_sym_ph')
      const ci = q('[data-el="cmp-search-input"]'); if (ci) ci.placeholder = t('search_sym_ph')
      const ii = q('[data-el="ind-search-input"]'); if (ii) ii.placeholder = t('search_ind_ph')
      const ti = q('[data-el="text-note-input"]'); if (ti) ti.placeholder = t('text_ph')
      const tk = q('[data-el="text-note-ok"]'); if (tk) tk.textContent = t('btn_ok')
      const ps = q('[data-el="pine-status-msg"]'); if (ps && !ps.textContent) ps.textContent = t('pine_ready')
      qa('[data-i18n-ph]').forEach((el) => { el.placeholder = t(el.dataset.i18nPh) })
      qa('[data-i18n-title]').forEach((el) => { el.title = t(el.dataset.i18nTitle) })
      qa('[data-i18n-aria]').forEach((el) => { el.setAttribute('aria-label', t(el.dataset.i18nAria)) })
      syncRefreshButton()
      syncThemeAndSchemeAttrs(); buildLeftRail(); renderStyleButtonAndMenu(); renderPineTemplatesMenu()
      renderWatchlistAndDetail(); renderStrategyPanel(); updateDrawingCountsAndHud(); renderChart()
    }
    function setPineOpen(open) {
      st.pineOpen = open
      const dr = q('[data-el="pine-drawer"]'), btn = q('[data-el="btn-pine-drawer"]')
      if (dr) dr.classList.toggle('open', open)
      if (btn) btn.classList.toggle('active', open)
      requestAnimationFrame(renderChart)
    }
    function ensurePineStrategyHeight() {
      const dr = q('[data-el="pine-drawer"]')
      if (!dr) return
      const h = dr.getBoundingClientRect().height
      const headH = (q('.tvw-pine-head') || {}).offsetHeight || 44
      const target = Math.min(480, Math.ceil((headH + 276) / 4) * 4)
      if (h > 0 && h < target) dr.style.height = target + 'px'
      requestAnimationFrame(renderChart)
    }
    const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
    const SENT_COLOR = { bullish: '#089981', bearish: '#f23645', neutral: '#94a3b8' }
    function sentBadgeMeta(mk) {
      const en = lang() === 'en'
      const s = (mk && mk.sentiment) || 'neutral'
      if (s === 'bullish') return { text: en ? 'Bullish' : '偏多', cls: 'is-bull' }
      if (s === 'bearish') return { text: en ? 'Bearish' : '偏空', cls: 'is-bear' }
      if (mk && mk.conflicted) return { text: en ? 'Split' : '多空分歧', cls: 'is-split' }
      return { text: en ? 'Neutral' : '中性催化', cls: 'is-neutral' }
    }
    function openNewsItem(id) {
      if (!id || !ctx.tab) return
      ctx.tab.value = 'news'
      if (typeof ctx.selectNewsItem === 'function') ctx.selectNewsItem({ id })
    }
    function eventTypeText(et) {
      if (!et) return ''
      const m = EVENT_TYPES_I18N[lang() === 'en' ? 'en' : 'zh'] || EVENT_TYPES_I18N.zh
      return m[et] || et
    }
    function showEventPopover(hb) {
      const pop = q('[data-el="event-pop"]'); if (!pop) return
      const en = lang() === 'en'
      const evs = (hb.mk.events && hb.mk.events.length) ? hb.mk.events : [{ id: hb.mk.news_id, title: hb.mk.title || '', sentiment: 'neutral' }]
      const scopePart = hb.mk.attribution_tag
        ? ` · ${hb.mk.attribution_tag}`
        : (hb.mk.scope === 'macro' ? ` · ${t('scope_macro')}` : '')
      const countPart = evs.length > 1 ? `<span class="tvw-event-count">${evs.length}</span>` : ''
      const meta = sentBadgeMeta(hb.mk)
      const head = `<div class="tvw-event-pop-head"><span class="tvw-event-head-l"><span class="tvw-event-kind">${esc(t('ev_news'))}${esc(scopePart)}</span>${countPart}<span class="tvw-event-verdict ${meta.cls}">${esc(meta.text)}</span></span><span class="tvw-event-date">${esc(hb.bar.time)}</span></div>`
      const muteLabel = en ? 'Mute' : '屏蔽'
      const rows = `<div class="tvw-event-list">${evs.slice(0, 4).map((e) => {
        const dotCol = SENT_COLOR[e.sentiment] || SENT_COLOR.neutral
        const attrTxt = e.attribution_tag ? `<span style="color:var(--primary);font-weight:500">${esc(e.attribution_tag)}</span>` : ''
        const catTxt = e.event_type ? eventTypeText(e.event_type) : ''
        const tierTxt = e.tier ? `<span class="tv-num">T${esc(e.tier)}</span>` : ''
        const srcTxt = Number(e.source_count || 0) > 1 ? `<span class="tv-num">${esc(e.source_count)}</span> ${en ? 'sources' : '源印证'}` : ''
        const subParts = [attrTxt, catTxt, tierTxt, srcTxt].filter(Boolean)
        const subHtml = subParts.length ? `<span class="tvw-event-sub">${subParts.join(' · ')}</span>` : ''
        const muteBtn = e.id ? `<button type="button" class="tvw-event-row-mute" data-fb-news="${esc(e.id)}" data-fb-secid="${esc(st.secid)}" title="${esc(t('ev_irrelevant'))}">${esc(muteLabel)}</button>` : ''
        return `<div class="tvw-event-row" role="button" tabindex="0" data-open-news="${esc(e.id)}"><span class="tvw-event-dot" style="background:${dotCol}" aria-hidden="true"></span><span class="tvw-event-body"><span class="tvw-event-headline">${esc(e.title)}</span>${subHtml}</span>${muteBtn}</div>`
      }).join('')}</div>`
      const fsVal = Number.isFinite(Number(hb.flowScore)) ? Number(hb.flowScore) : (Number.isFinite(Number(hb.mk.sentiment_score)) ? Number(hb.mk.sentiment_score) : null)
      const hhVal = Number(hb.horizonHours || hb.mk.horizon_hours || 0)
      const hzTxt = hhVal >= 48
        ? `<span class="tv-num">${(hhVal / 24).toFixed(1)}</span> ${en ? 'd' : '天'}`
        : (hhVal > 0 ? `<span class="tv-num">${Math.round(hhVal)}</span> ${en ? 'h' : '小时'}` : '')
      const footMeta = [
        fsVal != null ? `${en ? 'Sentiment' : '情绪'} <span class="tv-num">${fsVal >= 0 ? '+' : ''}${fsVal.toFixed(2)}</span>` : '',
        hzTxt ? `${en ? 'Half-life' : '半衰期'} ${hzTxt}` : '',
      ].filter(Boolean).join(' · ')
      const hintText = footMeta || (en ? 'Click item to read' : '点击条目查看全文')
      const foot = `<div class="tvw-event-pop-foot"><span class="tvw-event-hint">${hintText}</span><span class="tvw-event-hint">${en ? 'Hover row to mute' : '悬停单条可屏蔽'}</span></div>`
      pop.innerHTML = head + rows + foot
      pop.classList.add('show')
      const popW = pop.offsetWidth || 320
      const popH = pop.offsetHeight || 200
      const minLeft = st.layout.plotLeft + 8
      const maxLeft = Math.max(minLeft, st.layout.plotLeft + st.layout.plotW - popW - 8)
      pop.style.left = Math.max(minLeft, Math.min(maxLeft, Math.round(hb.x - popW / 2))) + 'px'
      pop.style.top = Math.max(12, Math.round(hb.y - popH - 22)) + 'px'
    }

    // -----------------------------------------------------------------------
    // SuperChart Control Bridge: live state snapshot + full remote control
    // -----------------------------------------------------------------------
    function roundNum(v, digits = 4) {
      const n = Number(v)
      if (!Number.isFinite(n)) return null
      const p = Math.pow(10, digits)
      return Math.round(n * p) / p
    }
    function lastFiniteValue(arr) {
      if (!Array.isArray(arr)) return null
      for (let i = arr.length - 1; i >= 0; i--) {
        const v = arr[i]
        if (v != null && Number.isFinite(Number(v))) return Number(v)
      }
      return null
    }
    function barTimeAtIdx(idx) {
      const bars = st.bars || []
      if (!bars.length) return ''
      const i = Math.max(0, Math.min(bars.length - 1, Math.round(Number(idx) || 0)))
      return bars[i] ? bars[i].time : ''
    }
    function findIndicatorBySelector(sel) {
      const a = sel || {}
      const id = a.id || a.indicator_id
      if (id) return st.indicators.find((x) => x.id === id) || null
      const type = a.type || a.indicator_type
      const title = a.title || a.name
      if (type) {
        const list = st.indicators.filter((x) => x.type === type)
        if (title) {
          const hit = list.find((x) => x.title === title)
          if (hit) return hit
        }
        return list[list.length - 1] || null
      }
      if (title) {
        return st.indicators.find((x) => x.title === title || indDisplayTitle(x) === title) || null
      }
      return null
    }
    function summarizeIndicatorForBridge(inst) {
      const bars = st.bars || []
      const idx = bars.length - 1
      const base = {
        id: inst.id,
        type: inst.type,
        title: inst.title || indDisplayTitle(inst),
        display_title: indDisplayTitle(inst),
        pane: inst.pane,
        visible: inst.visible !== false,
        params: inst.params || {},
        style: inst.style || {},
      }
      if (inst.type === 'pine') {
        base.kind = 'pine'
        base.title = inst.title || 'Pine'
        base.code = inst.code || ''
        base.param_overrides = inst.paramOverrides || {}
      }
      if (!bars.length) return base
      try {
        const scopeFilterSnap = st.markerScope || 'all'
        const visMkSnap = (st.markers || []).filter((mk) => scopeFilterSnap === 'all' || (mk.scope || 'company') === scopeFilterSnap)
        const res = inst.type === 'pine' ? getPineInstResult(inst, bars) : computeIndicatorInstance(inst, bars, { markers: visMkSnap, interval: st.interval, timeToBarIdx })
        if (inst.type === 'pine') {
          const meta = res.meta || {}
          base.kind = meta.isStrategy ? 'strategy' : 'pine_indicator'
          base.title = meta.title || inst.title || 'Pine'
          base.overlay = !!meta.overlay
          base.is_strategy = !!meta.isStrategy
          base.engine = meta.engine || 'local-fallback'
          base.engine_version = meta.engineVersion || ''
          base.degraded = !!meta.degraded
          if (meta.pending) base.pending = true
          if (meta.error) base.error = meta.error
          if (meta.engineError) base.engine_error = meta.engineError
          if (Array.isArray(meta.warnings) && meta.warnings.length) base.warnings = meta.warnings
          base.inputs = res.inputs || []
          base.plots = (res.plots || []).map((pl) => ({
            title: pl.title, color: pl.color, width: pl.width,
            current: roundNum(pl.series[idx]),
            prev: roundNum(pl.series[idx - 1]),
            latest: roundNum(lastFiniteValue(pl.series)),
            recent: pl.series.slice(-16).map((v) => roundNum(v)),
          }))
          base.hlines = (res.hlines || []).map((hl) => ({ title: hl.title, price: roundNum(hl.price), color: hl.color }))
          base.signals = (res.shapes || []).map((sh, si) => {
            const recent = []
            let total = 0
            for (let i = 0; i < bars.length; i++) {
              if (sh.cond && sh.cond[i]) {
                total++
                if (i >= bars.length - 80) recent.push({ time: bars[i].time, price: roundNum(bars[i].close) })
              }
            }
            return {
              index: si, text: sh.text || '', location: sh.location || '', color: sh.color || '',
              total, latest_signal: recent.length ? recent[recent.length - 1] : null,
              recent_signals: recent.slice(-8),
            }
          })
          if (res.strategyStats) {
            base.strategy_stats = {
              net_pct: roundNum(res.strategyStats.netPct, 3),
              win_rate: roundNum(res.strategyStats.winRate, 2),
              profit_factor: roundNum(res.strategyStats.profitFactor, 3),
              max_drawdown_pct: roundNum(res.strategyStats.maxDDPct, 3),
              trade_count: res.strategyStats.count,
              trades: (res.strategyStats.trades || []).map((tr) => ({
                side: tr.side || 'long',
                entry_time: tr.entryTime, exit_time: tr.exitTime,
                entry_price: roundNum(tr.entryPx), exit_price: roundNum(tr.exitPx),
                return_pct: roundNum(tr.retPct, 3),
                profit: tr.profit != null ? roundNum(tr.profit) : undefined,
              })),
            }
          }
          base.computed_ms = roundNum(res.elapsedMs, 2)
        } else {
          const metrics = {}
          for (const [k, arr] of Object.entries(res || {})) {
            if (!Array.isArray(arr)) continue
            const cur = arr[idx] == null ? null : roundNum(arr[idx])
            const prev = arr[idx - 1] == null ? null : roundNum(arr[idx - 1])
            const latest = roundNum(lastFiniteValue(arr))
            metrics[k] = {
              current: cur,
              prev,
              delta: (cur != null && prev != null) ? roundNum(cur - prev) : null,
              latest: latest,
            }
          }
          base.metrics = metrics
        }
      } catch (e) {
        base.error = String((e && e.message) || e)
      }
      return base
    }
    function getChartState() {
      const bars = st.bars || []
      const idx = bars.length - 1
      const last = idx >= 0 ? bars[idx] : null
      const prev = idx > 0 ? bars[idx - 1] : null
      const pct = (last && prev && prev.close) ? ((last.close - prev.close) / prev.close) * 100 : null
      const vs = Math.max(0, Math.floor(Number(st.viewStart) || 0))
      const ve = Math.min(Math.max(0, bars.length - 1), Math.ceil(Number(st.viewEnd) || 0))
      const indicators = (st.indicators || []).map((inst) => summarizeIndicatorForBridge(inst))
      const isBarClosed = (i) => (i < bars.length - 1 ? true : !!st.lastBarClosed)
      const barOut = (b, i) => ({
        time: b.time, open: roundNum(b.open), high: roundNum(b.high), low: roundNum(b.low), close: roundNum(b.close),
        volume: roundNum(b.volume, 2), closed: isBarClosed(i),
      })
      const drawings = (st.drawings || []).map((d) => {
        const pointTime = (p) => {
          if (!p) return ''
          if (p.time && p.anchorIdx != null && Math.round(Number(p.idx)) === Math.round(Number(p.anchorIdx))) return String(p.time)
          return barTimeAtIdx(p.idx)
        }
        const p1Out = d.p1 ? { time: pointTime(d.p1), price: roundNum(d.p1.price), index: roundNum(d.p1.idx, 2) } : null
        const p2Out = d.p2 ? { time: pointTime(d.p2), price: roundNum(d.p2.price), index: roundNum(d.p2.idx, 2) } : null
        const ptsOut = []
        if (p1Out) ptsOut.push({ time: p1Out.time, price: p1Out.price })
        if (p2Out) ptsOut.push({ time: p2Out.time, price: p2Out.price })
        return {
          id: d.id,
          kind: d.kind,
          owner: d.owner || 'user',
          label: d.label || d.text || '',
          text: d.text || '',
          color: d.color || '',
          points: ptsOut,
          p1: p1Out,
          p2: p2Out,
          stop: d.stop != null ? roundNum(d.stop) : null,
          offset_price: d.offsetPrice != null ? roundNum(d.offsetPrice) : null,
          rendered: renderedDrawingIds.has(d.id),
          user_modified: d.owner !== 'ai' || !!d.userModified,
          updated_at: d.updatedAt || null,
        }
      })
      const renderedList = drawings.filter((d) => d.rendered)
      const recBars = bars.slice(-8).map((b) => barOut(b, bars.indexOf(b)))
      const visibleBars = []
      for (let i = vs; i <= ve; i++) if (bars[i]) visibleBars.push(barOut(bars[i], i))
      const lastClosed = last ? isBarClosed(idx) : false
      const dq = st.dataQuality || {}
      const dataQuality = {
        source: st.source,
        sources: dq.sources || (st.source ? String(st.source).split('+').filter(Boolean) : []),
        provider_attempts: dq.provider_attempts || [],
        fallback_used: !!dq.fallback_used,
        bar_count: bars.length,
        first_bar_time: bars.length ? bars[0].time : '',
        last_bar_time: last ? last.time : '',
        gaps: Array.isArray(dq.gaps) ? dq.gaps : [],
        gap_count: Number(dq.gap_count) || 0,
        missing_bars_est: Number(dq.missing_bars_est) || 0,
        gap_policy: dq.gap_policy || (['1d', '1w', '1M'].includes(st.interval) ? 'weekday_heuristic' : 'not_checked_intraday'),
        adjustment: {
          requested: st.adj,
          actual: st.adjActual,
          method: st.adjMethod,
          applicable: st.adjApplicable !== false && st.adjActual !== 'n/a',
        },
        volume_unit: st.volumeUnit || dq.volume_unit || 'share',
        volume_scale_to_share: (st.volumeUnit || dq.volume_unit) === 'lot' ? 100 : 1,
        last_bar_closed: lastClosed,
        last_bar_status: lastClosed ? 'confirmed_closed' : 'forming_or_unconfirmed',
        as_of: dq.as_of || new Date().toISOString(),
      }
      const drawingReceipt = {
        rendered_at: lastRenderAt,
        total: drawings.length,
        rendered_count: renderedList.length,
        rendered_ai_count: renderedList.filter((d) => d.owner === 'ai').length,
        rendered_user_count: renderedList.filter((d) => d.owner !== 'ai').length,
        unrendered_ids: drawings.filter((d) => !d.rendered).map((d) => d.id),
        user_modified_count: drawings.filter((d) => d.user_modified || d.owner !== 'ai').length,
        drawings_visible: !!st.drawingsVisible,
        layer_filter: st.layerFilter,
        last_external_sync_at: lastExternalDrawingSyncAt || null,
      }
      return {
        alive: true,
        instance_id: instanceId,
        embedded: !!props.embedded,
        is_main_workbench: !props.embedded,
        secid: st.secid,
        symbol: st.symbol,
        name: st.name,
        exchange: st.exchange,
        currency: st.currency,
        interval: st.interval,
        adj: st.adjApplicable === false ? 'none' : st.adj,
        adj_actual: st.adjActual,
        adj_method: st.adjMethod,
        adj_applicable: st.adjApplicable !== false && st.adjActual !== 'n/a',
        volume_unit: st.volumeUnit || 'share',
        last_bar_closed: lastClosed,
        bar_limit: st.barLimit || 1000,
        data_quality: dataQuality,
        source: st.source,
        chart_style: st.chartStyle,
        scale_mode: st.scaleMode,
        auto_scale: st.autoScale,
        manual_y_min: st.manualYMin,
        manual_y_max: st.manualYMax,
        loading: !!st.loadingBars,
        error: st.errorMsg || '',
        bar_count: bars.length,
        first_bar_time: bars.length ? bars[0].time : '',
        last_bar_time: last ? last.time : '',
        price: last ? roundNum(last.close) : null,
        pct: roundNum(pct, 4),
        last_bar: last ? barOut(last, idx) : null,
        recent_bars: recBars,
        visible_bars: visibleBars,
        visible_range: {
          start_index: vs,
          end_index: ve,
          start_time: bars[vs] ? bars[vs].time : '',
          end_time: bars[ve] ? bars[ve].time : '',
          visible_bar_count: bars.length ? Math.max(0, ve - vs + 1) : 0,
          returned_bar_count: visibleBars.length,
          zoom_span: roundNum((Number(st.viewEnd) || 0) - (Number(st.viewStart) || 0), 2),
        },
        indicators,
        active_pine_id: st.activePineIndId,
        pine_template_id: st.pineTemplateId,
        pine_code: st.pineCode,
        pine_open: !!st.pineOpen,
        strategies: indicators.filter((x) => x.kind === 'strategy').map((x) => ({
          id: x.id, title: x.title, params: x.params, param_overrides: x.param_overrides,
          inputs: x.inputs, strategy_stats: x.strategy_stats || null,
          plots: (x.plots || []).map((pl) => ({ title: pl.title, current: pl.current, latest: pl.latest })),
          signals: (x.signals || []).map((sg) => ({ text: sg.text, total: sg.total, latest_signal: sg.latest_signal })),
        })),
        drawings,
        drawing_count: drawings.length,
        drawing_receipt: drawingReceipt,
        drawings_visible: !!st.drawingsVisible,
        layer_filter: st.layerFilter,
        compares: (st.compares || []).map((c) => ({
          id: c.id, secid: c.secid, symbol: c.symbol, name: c.name,
          scale_mode: c.scaleMode, visible: !!c.visible, color: c.color,
          bars_loaded: Array.isArray(c.bars) ? c.bars.length : 0,
        })),
        show_markers: !!st.showMarkers,
        right_panel_open: !!st.rightPanelOpen,
        right_tab: st.rightTab,
        updated_at: Date.now(),
      }
    }
    function makeIndicatorInstanceFromSpec(spec) {
      const type = String((spec && spec.type) || '').trim()
      const cat = INDICATOR_CATALOG.find((x) => x.type === type)
      if (!cat) throw new Error(`未知指标类型: ${type}`)
      return {
        id: (spec && spec.id) || ('ind_' + type + '_' + (indSeq++)),
        type,
        pane: (spec && spec.pane) || cat.pane,
        visible: !spec || spec.visible !== false,
        params: { ...(cat.defaults && cat.defaults.params || {}), ...(spec && spec.params || {}) },
        style: { ...(cat.defaults && cat.defaults.style || {}), ...(spec && spec.style || {}) },
      }
    }
    async function executeChartAction(action, rawArgs = {}) {
      const act = String(action || 'get_state').trim().toLowerCase()
      const a = rawArgs && typeof rawArgs === 'object' ? rawArgs : {}
      if (act === 'get_state' || act === 'state') return getChartState()
      if (act === 'set_bar_limit') {
        const rawLim = Number(a.limit || a.bars || a.value || 1000)
        const nextLim = Math.max(100, Math.min(3000, Math.round(Number.isFinite(rawLim) ? rawLim : 1000)))
        st.barLimit = nextLim
        await loadPrimaryKline(st.secid, { skipFund: true, name: st.name || '' })
        notifyState(true)
        return getChartState()
      }
      if (act === 'open') {
        if (!props.embedded) {
          if (typeof ctx.switchNavTab === 'function') ctx.switchNavTab('tradingview')
          else if (ctx.tab && 'value' in ctx.tab) ctx.tab.value = 'tradingview'
        }
        markChartActive(instanceId)
        notifyState(true)
        return getChartState()
      }
      if (act === 'set_symbol') {
        const sid = String(a.secid || a.symbol || '').trim()
        if (!sid) throw new Error('set_symbol 需要 secid')
        if (a.interval) {
          const iv = String(a.interval)
          if (!['5m', '15m', '60m', '1d', '1w', '1M'].includes(iv)) throw new Error('无效周期: ' + iv)
          st.interval = iv
          qa('[data-tf]').forEach((x) => x.classList.toggle('active', x.dataset.tf === iv))
        }
        if (a.adj) {
          const adj = String(a.adj)
          if (!['qfq', 'none', 'hfq'].includes(adj)) throw new Error('无效复权口径: ' + adj)
          st.adjPref = adj
          st.adj = adj
          syncAdjButton()
        }
        await loadPrimaryKline(sid, {
          symbol: a.symbol || a.secid_symbol || props.initialSymbol || '',
          name: a.name || '',
          skipFund: true,
          force: a.force !== false,
        })
        notifyState(true)
        return getChartState()
      }
      if (act === 'set_interval') {
        const iv = String(a.interval || a.value || '').trim()
        if (!['5m', '15m', '60m', '1d', '1w', '1M'].includes(iv)) throw new Error('无效周期: ' + iv)
        st.interval = iv
        qa('[data-tf]').forEach((x) => x.classList.toggle('active', x.dataset.tf === iv))
        await loadPrimaryKline(st.secid, { skipFund: true, force: true })
        notifyState(true)
        return getChartState()
      }
      if (act === 'set_adj') {
        const adj = String(a.adj || a.value || '').trim().toLowerCase()
        if (!['qfq', 'none', 'hfq'].includes(adj)) throw new Error('无效复权口径: ' + adj)
        st.adjPref = adj
        st.adj = adj
        syncAdjButton()
        await loadPrimaryKline(st.secid, { skipFund: true, force: true })
        notifyState(true)
        return getChartState()
      }
      if (act === 'set_chart_style') {
        const style = String(a.style || a.value || '').trim()
        if (!CHART_STYLES.some((x) => x.id === style)) throw new Error('无效图表样式: ' + style)
        st.chartStyle = style
        renderStyleButtonAndMenu()
        closeAllPopovers()
        renderChart()
        notifyState(true)
        return getChartState()
      }
      if (act === 'set_scale_mode') {
        const mode = String(a.mode || a.value || 'normal').trim().toLowerCase()
        if (!['normal', 'log', 'pct'].includes(mode)) throw new Error('无效坐标模式: ' + mode)
        st.scaleMode = mode
        st.autoScale = true
        st.manualYMin = st.manualYMax = null
        syncScaleButtons()
        renderChart()
        notifyState(true)
        return getChartState()
      }
      if (act === 'add_indicator') {
        const inst = makeIndicatorInstanceFromSpec(a)
        st.indicators.push(inst)
        renderIndicatorsModal((q('[data-el="ind-search-input"]') || {}).value || '')
        renderChart()
        notifyState(true)
        return getChartState()
      }
      if (act === 'set_indicators') {
        const specs = Array.isArray(a.indicators) ? a.indicators : (Array.isArray(a.items) ? a.items : [])
        const next = []
        for (const spec of specs) {
          if (!spec || !spec.type) continue
          if (spec.type === 'pine' && spec.code) {
            const res = await executePineScriptAsync(String(spec.code), st.bars, spec.params || {}, pineRunOpts())
            if (res.meta && res.meta.error) throw new Error(res.meta.error)
            next.push({
              id: spec.id || ('ind_pine_' + (indSeq++)), type: 'pine',
              pane: spec.pane || (res.meta.overlay ? 'main' : 'sub'), visible: spec.visible !== false,
              title: res.meta.title, code: String(spec.code), paramOverrides: spec.params || {},
              style: { color: (res.plots[0] && res.plots[0].color) || '#2962ff', width: 1.4, dash: false, ...(spec.style || {}) },
            })
          } else {
            next.push(makeIndicatorInstanceFromSpec(spec))
          }
        }
        st.indicators = next
        renderStrategyPanel()
        renderChart()
        notifyState(true)
        return getChartState()
      }
      if (act === 'clear_indicators') {
        st.indicators = []
        st.activePineIndId = null
        renderStrategyPanel()
        renderChart()
        notifyState(true)
        return getChartState()
      }
      if (act === 'update_indicator') {
        const inst = findIndicatorBySelector(a)
        if (!inst) throw new Error('未找到指标: ' + JSON.stringify({ id: a.id, type: a.type, title: a.title }))
        if (a.params && typeof a.params === 'object') {
          inst.params = a.replace_params ? { ...a.params } : { ...(inst.params || {}), ...a.params }
        }
        if (a.param_overrides && typeof a.param_overrides === 'object') {
          inst.paramOverrides = { ...(inst.paramOverrides || {}), ...a.param_overrides }
        }
        if (a.style && typeof a.style === 'object') inst.style = { ...(inst.style || {}), ...a.style }
        if (a.visible != null) inst.visible = !!a.visible
        if (a.pane) inst.pane = String(a.pane)
        if (a.title && inst.type === 'pine') {
          const oldTitle = inst.title
          inst.title = String(a.title)
          if (a.title_update_code) inst.code = String(inst.code || '').replace(oldTitle, String(a.title))
        }
        if (a.code && inst.type === 'pine') {
          const res = await executePineScriptAsync(String(a.code), st.bars, inst.paramOverrides || {}, pineRunOpts())
          if (res.meta && res.meta.error) throw new Error(res.meta.error)
          inst.code = String(a.code)
          inst.title = res.meta.title
          inst.pane = res.meta.overlay ? 'main' : 'sub'
        }
        renderStrategyPanel()
        renderChart()
        notifyState(true)
        return getChartState()
      }
      if (act === 'set_indicator_visibility') {
        const inst = findIndicatorBySelector(a)
        if (!inst) throw new Error('未找到指标')
        inst.visible = a.visible != null ? !!a.visible : !inst.visible
        renderChart()
        notifyState(true)
        return getChartState()
      }
      if (act === 'remove_indicator') {
        const inst = findIndicatorBySelector(a)
        if (!inst) throw new Error('未找到指标')
        st.indicators = st.indicators.filter((x) => x.id !== inst.id)
        if (st.activePineIndId === inst.id) {
          const rem = st.indicators.filter((x) => x.type === 'pine')
          st.activePineIndId = rem.length ? rem[rem.length - 1].id : null
        }
        renderStrategyPanel()
        renderChart()
        notifyState(true)
        return getChartState()
      }
      if (act === 'set_pine') {
        const code = String(a.code || '').trim()
        if (!code) throw new Error(lang() === 'zh' ? 'set_pine 需要 code' : 'set_pine requires code')
        if (!st.bars.length) throw new Error(lang() === 'zh' ? '图表尚无 K 线数据，无法执行 Pine 脚本' : 'No chart bars available to run Pine script')
        const res = await executePineScriptAsync(code, st.bars, a.params || {}, pineRunOpts())
        if (res.meta && res.meta.error) throw new Error(res.meta.error)
        const title = res.meta.title || String(a.title || 'Pine Script')
        let target = st.indicators.find((x) => x.type === 'pine' && x.title === title)
        if (!target && a.id) target = st.indicators.find((x) => x.id === a.id)
        if (target) {
          target.code = code
          target.title = title
          target.pane = res.meta.overlay ? 'main' : 'sub'
          target.visible = true
          if (a.params) target.paramOverrides = { ...(a.params || {}) }
          target.style = { ...(target.style || {}), color: (res.plots[0] && res.plots[0].color) || (target.style && target.style.color) || '#2962ff', width: 1.4, dash: false }
        } else {
          target = {
            id: 'ind_pine_' + (indSeq++), type: 'pine', title, code,
            pane: res.meta.overlay ? 'main' : 'sub', visible: true,
            paramOverrides: a.params || {},
            style: { color: (res.plots[0] && res.plots[0].color) || '#2962ff', width: 1.4, dash: false },
          }
          st.indicators.push(target)
        }
        st.activePineIndId = target.id
        st.pineCode = code
        st.lastStrategyStats = res.strategyStats
        const ta = q('[data-el="pine-textarea"]')
        if (ta) { ta.value = code; syncPineGutter() }
        const cEl = q('[data-el="pine-console"]'), mEl = q('[data-el="pine-status-msg"]')
        if (cEl) cEl.className = 'tvw-pine-console ok'
        if (mEl) mEl.textContent = (res.meta && res.meta.degraded) ? t('pine_degraded') : ''
        renderStrategyPanel()
        renderChart()
        notifyState(true)
        return getChartState()
      }
      if (act === 'update_pine_params') {
        const inst = findIndicatorBySelector(a) || st.indicators.find((x) => x.type === 'pine' && x.id === st.activePineIndId)
        if (!inst || inst.type !== 'pine') throw new Error(lang() === 'zh' ? '未找到 Pine 脚本' : 'Pine script not found')
        if (a.params && typeof a.params === 'object') {
          inst.paramOverrides = a.replace ? { ...a.params } : { ...(inst.paramOverrides || {}), ...a.params }
        }
        renderStrategyPanel()
        renderChart()
        notifyState(true)
        return getChartState()
      }
      if (act === 'remove_pine') {
        if (a.all) st.indicators = st.indicators.filter((x) => x.type !== 'pine')
        else {
          const inst = findIndicatorBySelector(a) || st.indicators.find((x) => x.type === 'pine' && x.id === st.activePineIndId)
          if (!inst || inst.type !== 'pine') throw new Error(lang() === 'zh' ? '未找到 Pine 脚本' : 'Pine script not found')
          st.indicators = st.indicators.filter((x) => x.id !== inst.id)
        }
        const rem = st.indicators.filter((x) => x.type === 'pine')
        st.activePineIndId = rem.length ? rem[rem.length - 1].id : null
        renderStrategyPanel()
        renderChart()
        notifyState(true)
        return getChartState()
      }
      if (act === 'set_range' || act === 'fit_bars') {
        const bars = st.bars || []
        if (!bars.length) throw new Error('图表尚无 K 线数据')
        const stTime = a.start_time || a.from
        const enTime = a.end_time || a.to
        if (stTime || enTime) {
          const si = stTime ? Math.max(0, bars.findIndex((b) => b.time.slice(0, 10) >= String(stTime).slice(0, 10))) : 0
          let ei = enTime ? bars.findIndex((b) => b.time.slice(0, 10) >= String(enTime).slice(0, 10)) : bars.length - 1
          if (ei < 0) ei = bars.length - 1
          st.viewStart = Math.max(0, Math.min(si, ei))
          st.viewEnd = Math.min(bars.length - 1, Math.max(si, ei) + 1)
        } else {
          const n = Math.max(16, Math.min(400, Number(a.bars || a.count) || 120))
          st.viewStart = Math.max(0, bars.length - n)
          st.viewEnd = bars.length
        }
        renderChart()
        notifyState(true)
        return getChartState()
      }
      if (act === 'focus_time') {
        const bars = st.bars || []
        if (!bars.length) throw new Error('图表尚无 K 线数据')
        const target = String(a.time || a.date || '').slice(0, 10)
        if (!target) throw new Error('focus_time 需要 time')
        let idx = bars.findIndex((b) => b.time.slice(0, 10) >= target)
        if (idx < 0) idx = bars.length - 1
        const span = Math.max(40, Number(a.bars || a.count) || Math.max(60, Number(st.viewEnd) - Number(st.viewStart) || 90))
        const pad = Number(a.padding ?? 0.55)
        st.viewStart = Math.max(0, idx - span * pad)
        st.viewEnd = Math.min(bars.length - 1, st.viewStart + span)
        renderChart()
        notifyState(true)
        return getChartState()
      }
      if (act === 'set_markers_visible') {
        st.showMarkers = a.visible != null ? !!a.visible : !st.showMarkers
        renderChart()
        notifyState(true)
        return getChartState()
      }
      if (act === 'set_drawings_visible') {
        st.drawingsVisible = a.visible != null ? !!a.visible : !st.drawingsVisible
        renderChart()
        notifyState(true)
        return getChartState()
      }
      if (act === 'add_compare') {
        const sid = String(a.secid || '').trim()
        if (!sid) throw new Error('add_compare 需要 secid')
        addCompareOverlay(sid, a.symbol || sid, a.name || '', a.scale_mode || st.cmpDefaultMode)
        const cmp = st.compares.find((x) => x.secid === sid)
        if (cmp) await fetchCompareOverlayBars(cmp)
        renderChart()
        notifyState(true)
        return getChartState()
      }
      if (act === 'remove_compare') {
        const secid = String(a.secid || '').trim()
        const cid = String(a.id || '').trim()
        const cmp = st.compares.find((x) => (cid && x.id === cid) || (secid && x.secid === secid))
        if (!cmp) throw new Error('未找到叠加对比')
        st.compares = st.compares.filter((x) => x.id !== cmp.id)
        saveCurrentSymbolCompares()
        syncTopCompareBadge(); syncScaleButtons(); renderCompareModal((q('[data-el="cmp-search-input"]') || {}).value || '')
        renderChart()
        notifyState(true)
        return getChartState()
      }
      throw new Error('未知 SuperChart 操作: ' + act)
    }
    function captureChartPng(pixelRatio = 1.5) {
      try {
        const c = canvasRef.value
        return c ? c.toDataURL('image/png') : ''
      } catch (_e) { return '' }
    }

    // -----------------------------------------------------------------------
    // Mount & Event Binding
    // -----------------------------------------------------------------------
    let cleanupFns = []

    onMounted(() => {
      const root = rootRef.value, canvas = canvasRef.value, wrap = canvasWrapRef.value
      if (!root || !canvas || !wrap) return

      // Move fixed overlays (modals/popovers/tooltips) to a body portal so they are never
      // clipped by chat cards / dashboard cards with overflow:hidden or containment.
      portalHost = document.createElement('div')
      portalHost.className = 'tvw-root tvw-portal'
      portalHost.setAttribute('data-theme', root.getAttribute('data-theme') || 'light')
      portalHost.setAttribute('data-i18n-skip', '')
      portalHost.dataset.instance = sourceId
      document.body.appendChild(portalHost)
      root.querySelectorAll('.tvw-modal-mask, .tvw-popover, .tvw-tooltip').forEach((node) => {
        portalHost.appendChild(node)
      })

      const markActive = () => markChartActive(instanceId)
      root.addEventListener('pointerdown', markActive, true)
      root.addEventListener('wheel', markActive, { capture: true, passive: true })
      root.addEventListener('keydown', markActive, true)

      const ta = q('[data-el="pine-textarea"]')
      if (ta) { ta.value = st.pineCode; syncPineGutter() }

      const onWinMove = (e) => {
        if (pineResizing) {
          const dr = q('[data-el="pine-drawer"]')
          if (dr) dr.style.height = Math.max(184, Math.min(480, pineStartH + (pineStartY - e.clientY))) + 'px'
          renderChart(); return
        }
        const r = canvas.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top
        const layout = st.layout; if (!layout || !st.bars.length) return
        const mp = layout.panes[0]

        if (st.dragMode === 'reorder-pane') {
          const p = st.dragPayload
          if (!p.moved && Math.abs(e.clientY - p.startY) >= 4) {
            p.moved = true
            wrap.classList.add('reordering')
          }
          if (p.moved) {
            const subPanes = layout.panes.slice(1)
            const curIdx = subPanes.findIndex((sp) => sp.paneKey === p.paneKey)
            if (curIdx >= 0) {
              let swapWith = -1
              if (curIdx > 0 && my < subPanes[curIdx - 1].top + subPanes[curIdx - 1].height * 0.5) {
                swapWith = curIdx - 1
              } else if (curIdx < subPanes.length - 1 && my > subPanes[curIdx + 1].top + subPanes[curIdx + 1].height * 0.5) {
                swapWith = curIdx + 1
              }
              if (swapWith >= 0) {
                const order = [...(st.subPaneOrder || subPanes.map((sp) => sp.paneKey))]
                const fromKey = subPanes[curIdx].paneKey
                const toKey = subPanes[swapWith].paneKey
                const fromPos = order.indexOf(fromKey)
                const toPos = order.indexOf(toKey)
                if (fromPos >= 0 && toPos >= 0) {
                  const [item] = order.splice(fromPos, 1)
                  order.splice(toPos, 0, item)
                  st.subPaneOrder = order
                }
              }
            }
            scheduleChartRender()
          }
          return
        }
        if (st.dragMode === 'y-right') {
          const p = st.dragPayload, factor = Math.exp((my - p.startY) * 0.006)
          const mid = (p.minP + p.maxP) / 2, half = Math.max(1e-4, ((p.maxP - p.minP) / 2) * factor)
          st.manualYMin = mid - half; st.manualYMax = mid + half; scheduleChartRender(); return
        }
        if (st.dragMode === 'y-left') {
          const p = st.dragPayload, factor = Math.exp((my - p.startY) * 0.006)
          const mid = (p.minP + p.maxP) / 2, half = Math.max(1e-4, ((p.maxP - p.minP) / 2) * factor)
          st.leftYMin = mid - half; st.leftYMax = mid + half; scheduleChartRender(); return
        }
        if (st.dragMode === 'handle') {
          const { d, handleKey } = st.dragPayload, pt = getPointFromMouse(mx, my)
          const dec = priceDecimals(st.bars[st.bars.length - 1].close)
          if (handleKey === 'p1') d.p1 = { ...d.p1, idx: pt.idx, price: pt.price }
          else if (handleKey === 'p2') d.p2 = { ...d.p2, idx: pt.idx, price: pt.price }
          else if (handleKey === 'entry') {
            const dp = pt.price - d.p1.price, di = pt.idx - d.p1.idx
            d.p1 = { ...d.p1, idx: pt.idx, price: pt.price }
            if (d.p2) d.p2 = { ...d.p2, idx: +(d.p2.idx + di).toFixed(3), price: +(d.p2.price + dp).toFixed(dec) }
            if (d.stop != null) d.stop = +(d.stop + dp).toFixed(dec)
          } else if (handleKey === 'width') d.p2 = { ...d.p2, idx: pt.idx }
          else if (handleKey === 'target') d.p2 = { ...d.p2, price: pt.price }
          else if (handleKey === 'stop') d.stop = pt.price
          else if (handleKey === 'offset') d.offsetPrice = +(pt.price - (d.p1.price + d.p2.price) / 2).toFixed(dec)
          if (d.kind === 'horizontal-line' && d.owner !== 'ai') d.label = fmtPrice(d.p1.price)
          d.userModified = true; d.updatedAt = Date.now()
          scheduleChartRender(); return
        }
        if (st.dragMode === 'body') {
          const { d, startPt, origP1, origP2, origStop } = st.dragPayload
          const curPt = getPointFromMouse(mx, my), dec = priceDecimals(st.bars[st.bars.length - 1].close)
          const di = curPt.idx - startPt.idx, dp = curPt.price - startPt.price
          d.p1 = { ...d.p1, idx: +(origP1.idx + di).toFixed(3), price: +(origP1.price + dp).toFixed(dec) }
          if (origP2) d.p2 = { ...d.p2, idx: +(origP2.idx + di).toFixed(3), price: +(origP2.price + dp).toFixed(dec) }
          if (origStop != null) d.stop = +(origStop + dp).toFixed(dec)
          if (d.kind === 'horizontal-line' && d.owner !== 'ai') d.label = fmtPrice(d.p1.price)
          d.userModified = true; d.updatedAt = Date.now()
          scheduleChartRender(); return
        }
        if (st.dragMode === 'pan') {
          const p = st.dragPayload, span = p.viewEnd - p.viewStart, dxBars = ((mx - p.startX) / layout.plotW) * span
          let ns = p.viewStart - dxBars, ne = p.viewEnd - dxBars
          if (ns < -10) { ne += (-10 - ns); ns = -10 }
          if (ne > st.bars.length + 36) { ns -= (ne - (st.bars.length + 36)); ne = st.bars.length + 36 }
          st.viewStart = ns; st.viewEnd = ne
          if (!st.autoScale) {
            const dyPrice = ((my - p.startY) / Math.max(1, mp.height)) * (p.maxP - p.minP)
            st.manualYMin = p.minP + dyPrice; st.manualYMax = p.maxP + dyPrice
          }
          const needOlder = Math.min(30, Math.max(12, (st.viewEnd - st.viewStart) * 0.25))
          if (st.viewStart < needOlder) loadOlderHistory()
          scheduleChartRender(); return
        }

        if (mx >= 0 && mx <= r.width && my >= 0 && my <= r.height) {
          st.hoverX = mx; st.hoverY = my
          st.hoverIdx = Math.max(0, Math.min(st.bars.length - 1, Math.floor(xToIdx(mx, layout))))
          if (st.draftDrawing && my <= mp.height) {
            const pt = getPointFromMouse(mx, my); st.draftDrawing.p2 = pt
            if (draftStartPx && Math.hypot(mx - draftStartPx.x, my - draftStartPx.y) > 6) draftStartPx.moved = true
            if (st.draftDrawing.kind === 'long-position' || st.draftDrawing.kind === 'short-position') {
              const isLong = st.draftDrawing.kind === 'long-position'
              const delta = Math.abs(pt.price - st.draftDrawing.p1.price) || st.bars[st.bars.length - 1].close * 0.02
              st.draftDrawing.stop = +(st.draftDrawing.p1.price + (isLong ? -delta * 0.5 : delta * 0.5)).toFixed(priceDecimals(pt.price))
            }
          }
          wrap.classList.remove('ns-resize', 'move', 'grab', 'pointer')
          if ((mx >= layout.plotLeft + layout.plotW || (layout.leftAxisW > 0 && mx < layout.leftAxisW)) && my <= mp.height) wrap.classList.add('ns-resize')
          else if (!st.activeTool) {
            const hh = hitTestSelectedHandle(mx, my)
            if (hh) wrap.classList.add(hh.handle.cursor === 'ns-resize' ? 'ns-resize' : 'move')
            else {
              const hoverD = hitTestDrawing(mx, my)
              if (hoverD) {
                const hoverH = hitTestDrawingHandles(hoverD, mx, my)
                if (hoverH) wrap.classList.add(hoverH.handle.cursor === 'ns-resize' ? 'ns-resize' : 'move')
                else wrap.classList.add('grab')
              }
            }
          }
          if (!st.pinnedEventKey && layout.eventHitboxes) {
            const found = layout.eventHitboxes.find((hb) => Math.hypot(mx - hb.x, my - hb.y) <= hb.r)
            if (found) { st.activeEventKey = found.key; showEventPopover(found); wrap.classList.add('pointer') }
            else { st.activeEventKey = null; const ep = q('[data-el="event-pop"]'); if (ep) ep.classList.remove('show') }
          }
          scheduleChartRender()
        }
      }

      let pineResizing = false, pineStartY = 0, pineStartH = 280
      const onWinUp = (e) => {
        // Drag-to-draw: press on start point, drag, release on end point -> finalize draft.
        // A plain click (no drag) still keeps the two-click workflow alive.
        if (st.draftDrawing && st.activeTool && draftStartPx && draftStartPx.moved) {
          const layout = st.layout, mp = layout && layout.panes[0]
          let pt = null
          if (e && layout && mp) {
            const r = canvas.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top
            if (mx >= layout.plotLeft && mx < layout.plotLeft + layout.plotW && my >= 0 && my <= mp.height) {
              pt = getPointFromMouse(mx, my)
            }
          }
          finishDraftDrawing(pt)
        }
        const wasReorder = st.dragMode === 'reorder-pane' && st.dragPayload && st.dragPayload.moved
        if (st.dragMode === 'handle' || st.dragMode === 'body') scheduleSaveDrawings()
        if (st.dragMode) { st.dragMode = null; st.dragPayload = null; wrap.classList.remove('panning', 'reordering') }
        if (wasReorder) { renderChart(); notifyState(true) }
        pineResizing = false
      }
      const onWinKey = (e) => {
        if (!root.offsetParent || e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return
        if (e.key === 'Escape') {
          setActiveTool(null); closeAllPopovers()
          qa('.tvw-modal-mask').forEach((m) => m.classList.remove('open'))
          st.selectedDrawingId = null; updateDrawingCountsAndHud(); renderChart()
        } else if ((e.key === 'Delete' || e.key === 'Backspace') && st.selectedDrawingId) {
          deleteDrawing(st.selectedDrawingId)
        }
      }
      const onDocClick = (e) => {
        if (!e.target.closest('.tvw-popover') && !e.target.closest('[data-el="btn-style"]') && !e.target.closest('[data-el="btn-pine-tpl"]')) closeAllPopovers()
      }

      window.addEventListener('mousemove', onWinMove)
      window.addEventListener('mouseup', onWinUp)
      window.addEventListener('keydown', onWinKey)
      document.addEventListener('click', onDocClick)
      cleanupFns.push(() => {
        window.removeEventListener('mousemove', onWinMove)
        window.removeEventListener('mouseup', onWinUp)
        window.removeEventListener('keydown', onWinKey)
        document.removeEventListener('click', onDocClick)
      })

      const subLegendsHost = q('[data-el="sub-legends-host"]')
      if (subLegendsHost) {
        subLegendsHost.addEventListener('mousedown', (e) => {
          if (e.button !== 0) return
          if (e.target.closest('button') || e.target.closest('[data-cycle-cmp]')) return
          const leg = e.target.closest('.tvw-sub-legend[data-pane-key]')
          if (!leg || !st.layout || st.layout.panes.length <= 2) return
          e.preventDefault()
          e.stopPropagation()
          st.dragMode = 'reorder-pane'
          st.dragPayload = { paneKey: leg.dataset.paneKey, startY: e.clientY, moved: false }
        })
      }

      canvas.addEventListener('mousedown', (e) => {
        closeAllPopovers()
        const tipPop = q('[data-el="text-input-pop"]')
        if (tipPop && tipPop.classList.contains('show')) {
          tipPop.classList.remove('show')
          st.pendingTextPoint = null; editingTextId = null; setActiveTool(null)
        }
        const r = canvas.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top
        const layout = st.layout; if (!layout || !st.bars.length) return
        const mp = layout.panes[0]

        if (my > mp.height && my < layout.availH && layout.panes.length > 2) {
          const hitSub = layout.panes.slice(1).find((p) => my >= p.top && my <= p.top + p.height)
          if (hitSub && hitSub.collapsed) {
            e.preventDefault()
            st.dragMode = 'reorder-pane'
            st.dragPayload = { paneKey: hitSub.paneKey, startY: e.clientY, moved: false }
            return
          }
        }

        if (mx >= layout.plotLeft + layout.plotW && my <= mp.height) {
          st.autoScale = false; st.manualYMin = mp.range.minP; st.manualYMax = mp.range.maxP; syncScaleButtons()
          st.dragMode = 'y-right'; st.dragPayload = { startY: my, minP: mp.range.minP, maxP: mp.range.maxP }; return
        }
        if (layout.leftAxisW > 0 && mx < layout.leftAxisW && my <= mp.height && mp.leftRange) {
          st.leftAutoScale = false; st.leftYMin = mp.leftRange.minP; st.leftYMax = mp.leftRange.maxP
          st.dragMode = 'y-left'; st.dragPayload = { startY: my, minP: mp.leftRange.minP, maxP: mp.leftRange.maxP }; return
        }
        if (mx < layout.plotLeft || mx >= layout.plotLeft + layout.plotW) return

        if (layout.eventHitboxes) {
          for (const hb of layout.eventHitboxes) {
            if (Math.hypot(mx - hb.x, my - hb.y) <= hb.r) {
              st.pinnedEventKey = st.pinnedEventKey === hb.key ? null : hb.key; st.activeEventKey = st.pinnedEventKey
              const ep = q('[data-el="event-pop"]')
              if (st.pinnedEventKey) showEventPopover(hb); else if (ep) ep.classList.remove('show')
              renderChart(); return
            }
          }
        }
        st.pinnedEventKey = null; const ep = q('[data-el="event-pop"]'); if (ep) ep.classList.remove('show')

        if (st.activeTool && my <= mp.height) {
          const pt = getPointFromMouse(mx, my)
          if (st.activeTool === 'horizontal-line') {
            const it = { id: 'usr_' + Date.now(), kind: 'horizontal-line', owner: 'user', color: '#2962ff', label: fmtPrice(pt.price), p1: pt }
            st.drawings.push(it); st.selectedDrawingId = it.id; setActiveTool(null); scheduleSaveDrawings(); renderChart(); return
          }
          if (st.activeTool === 'text') {
            st.pendingTextPoint = pt; editingTextId = null
            const pop = q('[data-el="text-input-pop"]'), inp = q('[data-el="text-note-input"]')
            if (pop && inp) {
              pop.style.left = Math.min(layout.plotLeft + layout.plotW - 230, Math.max(12, mx)) + 'px'
              pop.style.top = Math.max(12, my - 16) + 'px'; pop.classList.add('show')
              inp.value = ''; setTimeout(() => inp.focus(), 10)
            }
            return
          }
          if (!st.draftDrawing) {
            st.draftDrawing = { id: 'usr_' + Date.now(), kind: st.activeTool, owner: 'user', color: '#2962ff', p1: pt, p2: { ...pt } }
            draftStartPx = { x: mx, y: my, moved: false }
            if (st.activeTool === 'long-position' || st.activeTool === 'short-position') {
              const isLong = st.activeTool === 'long-position', step = st.bars[st.bars.length - 1].close * 0.03, dec = priceDecimals(pt.price)
              st.draftDrawing.p2 = { idx: pt.idx + 12, price: +(pt.price + (isLong ? step : -step)).toFixed(dec) }
              st.draftDrawing.stop = +(pt.price + (isLong ? -step * 0.5 : step * 0.5)).toFixed(dec)
            }
            updateDrawingCountsAndHud(); renderChart()
          } else {
            finishDraftDrawing(pt)
          }
          return
        }

        let hitH = hitTestSelectedHandle(mx, my)
        let hitD = null
        if (!hitH) {
          hitD = hitTestDrawing(mx, my)
          if (hitD) {
            st.selectedDrawingId = hitD.id; updateDrawingCountsAndHud()
            // Endpoint handles take priority even on the first click after selecting a drawing.
            hitH = hitTestDrawingHandles(hitD, mx, my)
            if (!hitH) hitD = hitTestDrawing(mx, my)
          }
        }
        if (hitH) { st.dragMode = 'handle'; st.dragPayload = { d: hitH.d, handleKey: hitH.handle.key }; renderChart(); return }

        if (hitD) {
          st.selectedDrawingId = hitD.id; updateDrawingCountsAndHud()
          st.dragMode = 'body'; st.dragPayload = { d: hitD, startPt: getPointFromMouse(mx, my), origP1: { ...hitD.p1 }, origP2: hitD.p2 ? { ...hitD.p2 } : null, origStop: hitD.stop }
          renderChart(); return
        }

        st.selectedDrawingId = null; updateDrawingCountsAndHud()
        st.dragMode = 'pan'
        st.dragPayload = { startX: mx, startY: my, viewStart: st.viewStart, viewEnd: st.viewEnd, minP: mp.range.minP, maxP: mp.range.maxP }
        wrap.classList.add('panning'); renderChart()
      })

      canvas.addEventListener('mouseleave', () => {
        if (!st.dragMode) {
          st.hoverX = st.hoverY = st.hoverIdx = null
          if (!st.pinnedEventKey) { st.activeEventKey = null; const ep = q('[data-el="event-pop"]'); if (ep) ep.classList.remove('show') }
          renderChart()
        }
      })

      canvas.addEventListener('wheel', (e) => {
        e.preventDefault(); if (!st.layout || !st.bars.length) return
        const r = canvas.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top
        const layout = st.layout, mp = layout.panes[0]
        if (mx >= layout.plotLeft + layout.plotW && my <= mp.height) {
          st.autoScale = false; syncScaleButtons()
          const cMin = st.manualYMin ?? mp.range.minP, cMax = st.manualYMax ?? mp.range.maxP
          const mid = (cMin + cMax) / 2, half = Math.max(1e-4, ((cMax - cMin) / 2) * (e.deltaY > 0 ? 1.12 : 0.89))
          st.manualYMin = mid - half; st.manualYMax = mid + half; renderChart(); return
        }
        if (layout.leftAxisW > 0 && mx < layout.leftAxisW && my <= mp.height && mp.leftRange) {
          st.leftAutoScale = false
          const cMin = st.leftYMin ?? mp.leftRange.minP, cMax = st.leftYMax ?? mp.leftRange.maxP
          const mid = (cMin + cMax) / 2, half = Math.max(1e-4, ((cMax - cMin) / 2) * (e.deltaY > 0 ? 1.12 : 0.89))
          st.leftYMin = mid - half; st.leftYMax = mid + half; renderChart(); return
        }
        const frac = Math.max(0, Math.min(1, (mx - layout.plotLeft) / layout.plotW))
        const span = st.viewEnd - st.viewStart, nextSpan = Math.max(16, Math.min(400, span * (e.deltaY > 0 ? 1.14 : 0.88)))
        const anchor = st.viewStart + span * frac
        let ns = anchor - nextSpan * frac, ne = ns + nextSpan
        if (ne > st.bars.length + 36) { ns -= (ne - (st.bars.length + 36)); ne = st.bars.length + 36 }
        if (ns < -8) { ne += (-8 - ns); ns = -8 }
        st.viewStart = ns; st.viewEnd = ne
        const needOlder = Math.min(30, Math.max(12, (st.viewEnd - st.viewStart) * 0.25))
        if (st.viewStart < needOlder) loadOlderHistory()
        renderChart()
      }, { passive: false })

      canvas.addEventListener('dblclick', (e) => {
        const r = canvas.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top
        if (st.layout) {
          const hitText = hitTestDrawing(mx, my)
          if (hitText && hitText.kind === 'text') {
            st.selectedDrawingId = hitText.id; st.pendingTextPoint = null; editingTextId = hitText.id
            const pop = q('[data-el="text-input-pop"]'), inp = q('[data-el="text-note-input"]')
            if (pop && inp) {
              const layout = st.layout
              pop.style.left = Math.min(layout.plotLeft + layout.plotW - 230, Math.max(12, mx)) + 'px'
              pop.style.top = Math.max(12, my - 16) + 'px'
              pop.classList.add('show')
              inp.value = hitText.text || hitText.label || ''
              setTimeout(() => { inp.focus(); if (inp.select) inp.select() }, 10)
            }
            updateDrawingCountsAndHud(); renderChart()
            return
          }
        }
        st.autoScale = true; st.leftAutoScale = true; st.manualYMin = st.manualYMax = st.leftYMin = st.leftYMax = null
        syncScaleButtons()
        if (st.layout && mx < st.layout.plotLeft + st.layout.plotW && mx >= st.layout.plotLeft) applyBarRange(72)
        else renderChart()
      })

      // Delegated clicks inside root + body portal overlays
      const onRootDelegatedClick = (e) => {
        const fbBtn = e.target.closest('[data-fb-news]')
        if (fbBtn) {
          e.stopPropagation()
          const sid = fbBtn.dataset.fbSecid || st.secid
          const nid = Number(fbBtn.dataset.fbNews || 0)
          if (sid && nid) {
            fetch('/api/market/news_feedback', {
              method: 'POST', headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ secid: sid, item_id: nid, verdict: 'irrelevant' }),
            }).then(() => {
              const ep = q('[data-el="event-pop"]'); if (ep) ep.classList.remove('show')
              st.pinnedEventKey = null; st.activeEventKey = null
              loadPrimaryKline(st.secid, { skipFund: true })
            }).catch(() => {})
          }
          return
        }
        const onw = e.target.closest('[data-open-news]'); if (onw) { e.stopPropagation(); openNewsItem(onw.dataset.openNews); return }
        const scCycle = e.target.closest('[data-marker-scope-cycle]')
        if (scCycle) {
          const order = ['all', 'company', 'macro']
          st.markerScope = order[(order.indexOf(st.markerScope || 'all') + 1) % 3]
          renderIndicatorsModal((q('[data-el="ind-search-input"]') || {}).value || '')
          renderChart(); notifyState(true); return
        }
        const tInd = e.target.closest('[data-toggle-ind]'); if (tInd) { e.stopPropagation(); const it = st.indicators.find((x) => x.id === tInd.dataset.toggleInd); if (it) { it.visible = !it.visible; renderChart(); notifyState(true) } return }
        const eInd = e.target.closest('[data-edit-ind]'); if (eInd) { e.stopPropagation(); openIndicatorSettings(eInd.dataset.editInd); return }
        const rInd = e.target.closest('[data-rm-ind]'); if (rInd) { e.stopPropagation(); st.indicators = st.indicators.filter((x) => x.id !== rInd.dataset.rmInd); renderStrategyPanel(); renderChart(); notifyState(true); return }
        const tCmp = e.target.closest('[data-toggle-cmp]'); if (tCmp) { e.stopPropagation(); const c = st.compares.find((x) => x.id === tCmp.dataset.toggleCmp); if (c) { c.visible = !c.visible; saveCurrentSymbolCompares(); syncScaleButtons(); renderChart(); notifyState(true) } return }
        const rCmp = e.target.closest('[data-rm-cmp]'); if (rCmp) { e.stopPropagation(); st.compares = st.compares.filter((x) => x.id !== rCmp.dataset.rmCmp); saveCurrentSymbolCompares(); syncTopCompareBadge(); syncScaleButtons(); renderCompareModal((q('[data-el="cmp-search-input"]') || {}).value || ''); renderChart(); notifyState(true); return }
        const cyc = e.target.closest('[data-cycle-cmp]'); if (cyc) { e.stopPropagation(); const c = st.compares.find((x) => x.id === cyc.dataset.cycleCmp); if (c) { const o = ['pct', 'left', 'pane']; c.scaleMode = o[(o.indexOf(c.scaleMode) + 1) % 3]; st.autoScale = true; st.manualYMin = st.manualYMax = null; saveCurrentSymbolCompares(); syncScaleButtons(); renderChart(); notifyState(true) } return }

        const closeM = e.target.closest('[data-close-modal]'); if (closeM) { closeModal(closeM.dataset.closeModal); return }
        if (e.target.classList.contains('tvw-modal-mask')) { e.target.classList.remove('open'); return }

        const tf = e.target.closest('[data-tf]'); if (tf) { st.interval = tf.dataset.tf; qa('[data-tf]').forEach((x) => x.classList.toggle('active', x === tf)); loadPrimaryKline(st.secid, { skipFund: true }); notifyState(true); return }
        const styleIt = e.target.closest('[data-style]'); if (styleIt) { st.chartStyle = styleIt.dataset.style; renderStyleButtonAndMenu(); closeAllPopovers(); renderChart(); notifyState(true); return }
        const toolB = e.target.closest('[data-tool]'); if (toolB) { const k = toolB.dataset.tool || null; setActiveTool(st.activeTool === k && k !== null ? null : k); return }
        const actB = e.target.closest('[data-action]')
        if (actB) {
          const a = actB.dataset.action
          if (a === 'magnet') { st.magnet = !st.magnet; actB.classList.toggle('magnet-on', st.magnet); scheduleSaveChartPrefs() }
          else if (a === 'vis') { st.drawingsVisible = !st.drawingsVisible; actB.innerHTML = st.drawingsVisible ? SVG_EYE : SVG_EYE_OFF; renderChart(); notifyState(true) }
          else if (a === 'clear-ai') { st.drawings = st.drawings.filter((d) => d.owner !== 'ai'); st.selectedDrawingId = null; updateDrawingCountsAndHud(); scheduleSaveDrawings(); renderChart(); notifyState(true) }
          else if (a === 'clear-all') { st.drawings = []; st.selectedDrawingId = null; updateDrawingCountsAndHud(); scheduleSaveDrawings(); renderChart(); notifyState(true) }
          return
        }
        const hudCol = e.target.closest('[data-hud-col]')
        if (hudCol && st.selectedDrawingId) { const d = st.drawings.find((x) => x.id === st.selectedDrawingId); if (d) { d.color = hudCol.dataset.hudCol; updateDrawingCountsAndHud(); scheduleSaveDrawings(); renderChart() } return }
        const hudAct = e.target.closest('[data-hud]')
        if (hudAct) { if (hudAct.dataset.hud === 'cancel') setActiveTool(null); else if (hudAct.dataset.hud === 'del' && st.selectedDrawingId) deleteDrawing(st.selectedDrawingId); return }

        const br = e.target.closest('[data-bars]'); if (br) { applyBarRange(Number(br.dataset.bars)); return }
        const wl = e.target.closest('[data-pick-wl]'); if (wl) { loadPrimaryKline(wl.dataset.pickWl, { symbol: wl.dataset.wlSym, name: wl.dataset.wlName }); return }
        const wlTgl = e.target.closest('[data-toggle-sym-wl]')
        if (wlTgl) {
          e.stopPropagation()
          const sid = wlTgl.dataset.toggleSymWl
          const hit = [...watchlistItems(), ...st.searchItems].find((x) => x.secid === sid) || {
            secid: sid, symbol: wlTgl.dataset.wlSymbol || sid, name: wlTgl.dataset.wlName || '',
          }
          toggleSymbolWatchlistLocal(hit)
          return
        }
        const ps = e.target.closest('[data-pick-sym]'); if (ps) { closeModal('modal-symbol'); loadPrimaryKline(ps.dataset.pickSym, { symbol: ps.dataset.pickSymbol, name: ps.dataset.pickName }); return }
        const smBtn = e.target.closest('[data-set-cmp-mode]'); if (smBtn) { st.cmpDefaultMode = smBtn.dataset.setCmpMode; renderCompareModal((q('[data-el="cmp-search-input"]') || {}).value || ''); scheduleSaveChartPrefs(); return }
        const addCmp = e.target.closest('[data-add-cmp]'); if (addCmp) { addCompareOverlay(addCmp.dataset.addCmp, addCmp.dataset.cmpSym, addCmp.dataset.cmpName, st.cmpDefaultMode); return }
        const icat = e.target.closest('[data-ind-cat]'); if (icat) { st.activeIndCat = icat.dataset.indCat; renderIndicatorsModal((q('[data-el="ind-search-input"]') || {}).value || ''); return }
        const addInd = e.target.closest('[data-add-ind]'); if (addInd) { addIndicatorFromCatalog(addInd.dataset.addInd); return }
        const ex = e.target.closest('[data-toggle-extra]'); if (ex) { st.showMarkers = !st.showMarkers; renderIndicatorsModal((q('[data-el="ind-search-input"]') || {}).value || ''); renderChart(); notifyState(true); return }
        if (e.target.closest('[data-open-pine]')) { closeModal('modal-indicators'); setPineOpen(true); return }
        const stab = e.target.closest('[data-set-tab]'); if (stab) { st.editingSetTab = stab.dataset.setTab; qa('[data-set-tab]').forEach((x) => x.classList.toggle('active', x === stab)); const it = st.indicators.find((x) => x.id === st.editingIndId); if (it) renderIndicatorSettingsForm(it); return }
        const sw = e.target.closest('[data-pick-col]'); if (sw) { const it = st.indicators.find((x) => x.id === st.editingIndId); if (it) { it.style[sw.dataset.colKey || 'color'] = sw.dataset.pickCol; renderIndicatorSettingsForm(it); renderChart(); notifyState() } return }
        const bp = e.target.closest('[data-bool-param]'); if (bp) { const it = st.indicators.find((x) => x.id === st.editingIndId); if (it) { it.params = it.params || {}; it.params[bp.dataset.boolParam] = !it.params[bp.dataset.boolParam]; renderIndicatorSettingsForm(it); renderChart(); notifyState() } return }
        const ptab = e.target.closest('[data-pine-tab]'); if (ptab) { st.pineTab = ptab.dataset.pineTab; qa('[data-pine-tab]').forEach((x) => x.classList.toggle('active', x === ptab)); const cp = q('[data-el="pine-code-panel"]'), sp = q('[data-el="pine-strategy-panel"]'); if (cp) cp.style.display = st.pineTab === 'code' ? 'flex' : 'none'; if (sp) sp.classList.toggle('show', st.pineTab === 'strategy'); if (st.pineTab === 'strategy') { ensurePineStrategyHeight(); renderStrategyPanel() } return }
        const delTpl = e.target.closest('[data-del-tpl]')
        if (delTpl) {
          e.stopPropagation()
          const id = delTpl.dataset.delTpl
          userPineTemplates = userPineTemplates.filter((x) => x.id !== id)
          if (st.pineTemplateId === id) st.pineTemplateId = 'new_blank'
          persistPineUserScripts(); renderPineTemplatesMenu(); closeAllPopovers()
          return
        }
        const ptpl = e.target.closest('[data-pick-tpl]'); if (ptpl) { const tpl = findPineTemplate(ptpl.dataset.pickTpl); if (tpl) { st.pineTemplateId = tpl.id; st.pineCode = tpl.code || ''; const tta = q('[data-el="pine-textarea"]'); if (tta) { tta.value = tpl.code || ''; syncPineGutter(); if (tpl.id === 'new_blank') tta.focus() } renderPineTemplatesMenu(); closeAllPopovers() } return }
        const pstrat = e.target.closest('[data-pick-strat-ind]'); if (pstrat) { st.activePineIndId = pstrat.dataset.pickStratInd; renderStrategyPanel(); return }
        const foc = e.target.closest('[data-focus-time]')
        if (foc && st.bars.length) {
          const ft = String(foc.dataset.focusTime || '').slice(0, 10)
          const idx = st.bars.findIndex((b) => b.time.slice(0, 10) >= ft)
          if (idx >= 0) { const sp = Math.max(40, st.viewEnd - st.viewStart); st.viewStart = Math.max(-2, idx - sp * 0.55); st.viewEnd = Math.min(st.bars.length + 18, st.viewStart + sp); renderChart(); notifyState(true) }
          return
        }
        const ol = e.target.closest('[data-obj-layer]'); if (ol) { st.layerFilter = ol.dataset.objLayer; renderObjectTree(); renderChart(); scheduleSaveChartPrefs(); return }
        const delObj = e.target.closest('[data-del-obj]'); if (delObj) { e.stopPropagation(); deleteDrawing(delObj.dataset.delObj); return }
        const objIt = e.target.closest('[data-obj-id]'); if (objIt) { st.selectedDrawingId = objIt.dataset.objId; updateDrawingCountsAndHud(); renderChart(); return }
      }
      root.addEventListener('click', onRootDelegatedClick)
      if (portalHost) portalHost.addEventListener('click', onRootDelegatedClick)

      // Direct button wiring
      q('[data-el="btn-symbol"]').addEventListener('click', () => { closeAllPopovers(); st.searchItems = []; renderSymbolSearchModal(''); openModal('modal-symbol'); const i = q('[data-el="sym-search-input"]'); if (i) { i.value = ''; setTimeout(() => i.focus(), 10) } })
      q('[data-el="btn-compare"]').addEventListener('click', () => { closeAllPopovers(); st.cmpSearchItems = []; renderCompareModal(''); openModal('modal-compare'); const i = q('[data-el="cmp-search-input"]'); if (i) { i.value = ''; setTimeout(() => i.focus(), 10) } })
      q('[data-el="btn-indicators"]').addEventListener('click', () => { closeAllPopovers(); renderIndicatorsModal(''); openModal('modal-indicators'); const i = q('[data-el="ind-search-input"]'); if (i) { i.value = ''; setTimeout(() => i.focus(), 10) } })
      q('[data-el="btn-style"]').addEventListener('click', (e) => { e.stopPropagation(); const p = q('[data-el="pop-style"]'), was = p.classList.contains('open'); closeAllPopovers(); if (was) return; const r = e.currentTarget.getBoundingClientRect(); p.style.left = r.left + 'px'; p.style.top = (r.bottom + 4) + 'px'; p.classList.add('open') })
      q('[data-el="btn-adj"]').addEventListener('click', () => { const s = ['qfq', 'none', 'hfq']; st.adj = s[(s.indexOf(st.adj) + 1) % 3]; st.adjPref = st.adj; syncAdjButton(); notifyState(true); loadPrimaryKline(st.secid, { skipFund: true, force: true }) })
      const btnRefresh = q('[data-el="btn-refresh"]')
      if (btnRefresh) {
        btnRefresh.addEventListener('click', () => {
          refreshPrimaryKlineSilent({ force: true, includeNews: true, allowDuringDrag: true })
          if (typeof ctx.loadMarketOverview === 'function') ctx.loadMarketOverview(true)
        })
      }
      q('[data-el="btn-snap"]').addEventListener('click', () => { const a = document.createElement('a'); a.download = `${st.symbol || 'chart'}_${st.interval}.png`; a.href = canvas.toDataURL('image/png'); a.click() })
      q('[data-el="btn-fullscreen"]').addEventListener('click', () => { if (!document.fullscreenElement) root.requestFullscreen?.(); else document.exitFullscreen?.() })

      q('[data-el="btn-pine-drawer"]').addEventListener('click', () => setPineOpen(!st.pineOpen))
      q('[data-el="btn-pine-close"]').addEventListener('click', () => setPineOpen(false))
      q('[data-el="btn-pine-tpl"]').addEventListener('click', (e) => {
        e.stopPropagation(); const p = q('[data-el="pop-pine-tpl"]'), was = p.classList.contains('open'); closeAllPopovers(); if (was) return
        renderPineTemplatesMenu(); const r = e.currentTarget.getBoundingClientRect()
        p.style.visibility = 'hidden'; p.classList.add('open')
        const ph = p.offsetHeight || 320
        p.style.left = Math.min(window.innerWidth - 332, Math.max(8, r.left)) + 'px'
        p.style.top = Math.max(8, r.top - ph - 6) + 'px'; p.style.visibility = 'visible'
      })
      q('[data-el="btn-pine-run"]').addEventListener('click', () => runPineScriptToChart())
      q('[data-el="btn-pine-save"]').addEventListener('click', () => openPineSaveModal())
      q('[data-el="btn-pine-save-ok"]').addEventListener('click', () => commitPineSave())
      const pineSaveInput = q('[data-el="pine-save-name"]')
      if (pineSaveInput) {
        pineSaveInput.addEventListener('input', () => pineSaveInput.classList.remove('tvw-input-err'))
        pineSaveInput.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') { e.preventDefault(); commitPineSave() }
          else if (e.key === 'Escape') { e.preventDefault(); closeModal('modal-pine-save') }
        })
      }
      q('[data-el="btn-pine-remove"]').addEventListener('click', () => {
        const code = (q('[data-el="pine-textarea"]') || {}).value || ''
        const m = code.match(/(?:indicator|strategy)\(\s*["']([^"']+)["']/)
        const title = m ? m[1] : '', before = st.indicators.length
        if (title && st.indicators.some((x) => x.type === 'pine' && x.title === title)) st.indicators = st.indicators.filter((x) => !(x.type === 'pine' && x.title === title))
        else st.indicators = st.indicators.filter((x) => x.type !== 'pine')
        if (st.indicators.length !== before) {
          const rem = st.indicators.filter((x) => x.type === 'pine')
          st.activePineIndId = rem.length ? rem[rem.length - 1].id : null
          const cEl = q('[data-el="pine-console"]'), mEl = q('[data-el="pine-status-msg"]')
          if (cEl) cEl.className = 'tvw-pine-console'
          if (mEl) mEl.textContent = `${t('pine_removed')} (${rem.length} ${t('pine_scripts_cnt')})`
          renderStrategyPanel(); renderChart(); notifyState(true)
        }
      })
      q('[data-el="pine-resizer"]').addEventListener('mousedown', (e) => { pineResizing = true; pineStartY = e.clientY; pineStartH = q('[data-el="pine-drawer"]').offsetHeight })
      if (ta) {
        ta.addEventListener('input', syncPineGutter)
        ta.addEventListener('scroll', () => { const gt = q('[data-el="pine-gutter"]'); if (gt) gt.scrollTop = ta.scrollTop })
      }

      // Search inputs (debounced live /api/market/search)
      q('[data-el="sym-search-input"]').addEventListener('input', (e) => {
        clearTimeout(searchTimer); const v = e.target.value
        searchTimer = setTimeout(() => runSymbolSearch(v, 'sym'), 180)
      })
      q('[data-el="cmp-search-input"]').addEventListener('input', (e) => {
        clearTimeout(searchTimer); const v = e.target.value
        searchTimer = setTimeout(() => runSymbolSearch(v, 'cmp'), 180)
      })
      q('[data-el="ind-search-input"]').addEventListener('input', (e) => renderIndicatorsModal(e.target.value))

      // Indicator settings inputs
      q('[data-el="ind-set-body"]').addEventListener('input', (e) => {
        const inst = st.indicators.find((x) => x.id === st.editingIndId); if (!inst) return
        if (e.target.dataset.param) { inst.params[e.target.dataset.param] = e.target.type === 'number' ? Number(e.target.value) : e.target.value; const te = q('[data-el="ind-set-title"]'); if (te) te.textContent = indDisplayTitle(inst); renderChart(); notifyState() }
        else if (e.target.dataset.pineParam) {
          inst.paramOverrides = inst.paramOverrides || {}
          const kind = e.target.dataset.pineKind || 'float'
          let val = e.target.value
          if (kind === 'int') val = Number.isFinite(Number(val)) ? Math.trunc(Number(val)) : 0
          else if (kind === 'float') val = Number.isFinite(Number(val)) ? Number(val) : 0
          else if (kind === 'bool') val = val === 'true' || val === '1' || e.target.checked === true
          inst.paramOverrides[e.target.dataset.pineParam] = val
          renderStrategyPanel(); renderChart(); notifyState()
        }
        else if (e.target.dataset.styleKey) { inst.style[e.target.dataset.styleKey] = e.target.dataset.styleKey === 'dash' ? e.target.value === '1' : Number(e.target.value); renderChart(); notifyState() }
      })
      q('[data-el="btn-ind-set-reset"]').addEventListener('click', () => {
        const inst = st.indicators.find((x) => x.id === st.editingIndId); if (!inst) return
        const def = INDICATOR_CATALOG.find((x) => x.type === inst.type)
        if (def) { inst.params = { ...def.defaults.params }; inst.style = { ...def.defaults.style } }
        else if (inst.type === 'pine') inst.paramOverrides = {}
        renderIndicatorSettingsForm(inst); renderChart(); notifyState(true)
      })
      q('[data-el="btn-ind-set-ok"]').addEventListener('click', () => closeModal('modal-ind-settings'))

      // Text note confirm / edit existing text annotation
      const commitTextNote = () => {
        const pop = q('[data-el="text-input-pop"]'), inp = q('[data-el="text-note-input"]')
        const txt = inp ? inp.value.trim() : ''
        if (pop) pop.classList.remove('show')
        if (editingTextId) {
          const ex = st.drawings.find((d) => d.id === editingTextId)
          if (ex && txt) {
            ex.text = txt; ex.label = txt; st.selectedDrawingId = ex.id; scheduleSaveDrawings()
          }
        } else if (txt && st.pendingTextPoint) {
          const it = { id: 'usr_' + Date.now(), kind: 'text', owner: 'user', color: '#2962ff', text: txt, label: txt, p1: st.pendingTextPoint }
          st.drawings.push(it); st.selectedDrawingId = it.id; scheduleSaveDrawings()
        }
        st.pendingTextPoint = null; editingTextId = null; setActiveTool(null); renderChart()
      }
      q('[data-el="text-note-ok"]').addEventListener('click', commitTextNote)
      q('[data-el="text-note-input"]').addEventListener('keydown', (e) => { if (e.key === 'Enter') commitTextNote(); if (e.key === 'Escape') { q('[data-el="text-input-pop"]').classList.remove('show'); st.pendingTextPoint = null; editingTextId = null; setActiveTool(null) } })

      // Scale buttons
      q('[data-el="btn-scale-pct"]').addEventListener('click', () => { st.scaleMode = st.scaleMode === 'pct' ? 'normal' : 'pct'; st.autoScale = true; st.manualYMin = st.manualYMax = null; syncScaleButtons(); renderChart(); notifyState(true) })
      q('[data-el="btn-scale-log"]').addEventListener('click', () => { st.scaleMode = st.scaleMode === 'log' ? 'normal' : 'log'; st.autoScale = true; st.manualYMin = st.manualYMax = null; syncScaleButtons(); renderChart(); notifyState(true) })
      q('[data-el="btn-scale-auto"]').addEventListener('click', () => { st.autoScale = true; st.leftAutoScale = true; st.manualYMin = st.manualYMax = st.leftYMin = st.leftYMax = null; syncScaleButtons(); renderChart(); notifyState(true) })

      // Right rail tabs
      const setRightTab = (tab) => {
        const panel = q('[data-el="right-panel"]'), tw = q('[data-el="rp-tab-watchlist"]'), to = q('[data-el="rp-tab-objects"]'), ta = q('[data-el="rp-tab-ai"]'), rpHead = q('[data-el="rp-head"]')
        if (!panel) return
        if (st.rightPanelOpen && st.rightTab === tab) {
          st.rightPanelOpen = false; panel.classList.add('collapsed')
          if (tab === 'ai' && ctx.setActiveChatHost) ctx.setActiveChatHost('main')
        } else {
          st.rightPanelOpen = true; st.rightTab = tab; panel.classList.remove('collapsed')
          panel.classList.toggle('ai-mode', tab === 'ai')
          if (tw) tw.style.display = tab === 'watchlist' ? 'flex' : 'none'
          if (to) to.style.display = tab === 'objects' ? 'flex' : 'none'
          if (ta) ta.style.display = tab === 'ai' ? 'flex' : 'none'
          if (rpHead) rpHead.style.display = tab === 'ai' ? 'none' : 'flex'
          const rpTitle = q('[data-el="rp-title"]'); if (rpTitle) rpTitle.textContent = tab === 'watchlist' ? t('wl_title') : t('obj_title')
          if (tab === 'objects') renderObjectTree()
          if (tab === 'ai') {
            if (ctx.setActiveChatHost) ctx.setActiveChatHost('rail')
          } else if (ctx.setActiveChatHost) {
            ctx.setActiveChatHost('main')
          }
        }
        q('[data-el="rr-watchlist"]')?.classList.toggle('active', st.rightPanelOpen && st.rightTab === 'watchlist')
        q('[data-el="rr-objects"]')?.classList.toggle('active', st.rightPanelOpen && st.rightTab === 'objects')
        q('[data-el="rr-ai"]')?.classList.toggle('active', st.rightPanelOpen && st.rightTab === 'ai')
        scheduleSaveChartPrefs()
        requestAnimationFrame(renderChart)
      }
      const rrWl = q('[data-el="rr-watchlist"]'), rrObj = q('[data-el="rr-objects"]'), rrAi = q('[data-el="rr-ai"]'), btnRpClose = q('[data-el="btn-rp-close"]')
      if (rrWl) rrWl.addEventListener('click', () => setRightTab('watchlist'))
      if (rrObj) rrObj.addEventListener('click', () => setRightTab('objects'))
      if (rrAi) rrAi.addEventListener('click', () => setRightTab('ai'))
      if (btnRpClose) btnRpClose.addEventListener('click', () => {
        st.rightPanelOpen = false; q('[data-el="right-panel"]')?.classList.add('collapsed')
        rrWl?.classList.remove('active'); rrObj?.classList.remove('active'); rrAi?.classList.remove('active')
        if (st.rightTab === 'ai' && ctx.setActiveChatHost) ctx.setActiveChatHost('main')
        scheduleSaveChartPrefs()
        requestAnimationFrame(renderChart)
      })

      // Left rail hover tooltip
      const tooltip = q('[data-el="tooltip"]')
      q('[data-el="left-rail"]').addEventListener('mouseover', (e) => {
        const b = e.target.closest('[data-tip]'); if (!b || !tooltip) return
        const r = b.getBoundingClientRect()
        tooltip.textContent = b.dataset.tip; tooltip.style.left = (r.right + 8) + 'px'; tooltip.style.top = (r.top + r.height / 2) + 'px'; tooltip.classList.add('show')
      })
      q('[data-el="left-rail"]').addEventListener('mouseout', () => { if (tooltip) tooltip.classList.remove('show') })

      // ResizeObserver for buttery container responsiveness
      if (typeof ResizeObserver !== 'undefined') {
        ro = new ResizeObserver(() => requestAnimationFrame(renderChart))
        ro.observe(wrap)
      }

      // Cross-view drawing bus sync (receives AI drawings from Chat live!)
      busUnsub = klineDrawingBus.subscribe((ev) => {
        if (ev.sourceId === sourceId) return
        if (ev.secid === st.secid && st.bars.length) {
          st.drawings = o2DrawingsToCanvas(ev.drawings, st.bars, st.interval)
          lastExternalDrawingSyncAt = Date.now()
          updateDrawingCountsAndHud(); renderChart(); notifyState(true)
        }
      })
      drawingFlusherUnsub = klineDrawingBus.registerFlusher(flushPendingDrawingSave)
      if (typeof ctx.subscribeTerminalEvent === 'function') {
        termEventUnsub = ctx.subscribeTerminalEvent(handleTerminalEvent)
      }
      if (typeof document !== 'undefined') {
        const onVisChange = () => {
          if (componentUnmounted || document.hidden) return
          if (!props.embedded && ctx.tab && ctx.tab.value !== 'tradingview') return
          if (st.secid) reportActiveSymbolToBackend(st.secid, st.symbol || st.secid)
          if (st.secid && (!st.bars.length || st.lastResponseStale || (Date.now() - st.lastFetchedAt) >= 15000)) {
            refreshPrimaryKlineSilent({ force: true })
          }
        }
        document.addEventListener('visibilitychange', onVisChange)
        window.addEventListener('focus', onVisChange)
        cleanupFns.push(() => {
          document.removeEventListener('visibilitychange', onVisChange)
          window.removeEventListener('focus', onVisChange)
        })
      }

      // Clock & live periodic K-line auto-refresh (30s for 5m, 45s for 15m/60m, 90s for 1d+)
      const tickClock = () => {
        const el = q('[data-el="clock"]'); if (!el) return
        const d = new Date()
        el.textContent = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')} (UTC+8)`
      }
      tickClock()
      clockTimer = setInterval(tickClock, 1000)
      liveTimer = setInterval(() => {
        if (componentUnmounted || (typeof document !== 'undefined' && document.hidden)) return
        if (!props.embedded && ctx.tab && ctx.tab.value !== 'tradingview') return
        if (!st.secid || st.loadingBars || st.silentRefreshing) return
        const cadenceMs = st.interval === '5m' ? 30000
          : (st.interval === '15m' || st.interval === '30m' || st.interval === '60m') ? 45000
          : 90000
        if ((Date.now() - st.lastFetchedAt) >= cadenceMs) {
          refreshPrimaryKlineSilent({ force: true })
        }
      }, 15000)

      // Restore persisted workspace prefs synchronously from localStorage (main SuperChart only)
      let savedLastSym = null
      let localPrefsTs = 0
      if (!props.embedded) {
        try {
          const raw = localStorage.getItem(CHART_PREFS_LS_KEY)
          if (raw) {
            const parsed = JSON.parse(raw)
            if (parsed && typeof parsed === 'object') {
              localPrefsTs = Number(parsed.updatedAt) || 0
              savedLastSym = applyChartPrefsSnapshot(parsed)
            }
          }
        } catch (_e) {}
      }

      applyI18n()
      syncControlsToState()
      syncRefreshButton()

      unregisterBridge = registerChartInstance(instanceId, {
        getState: getChartState,
        execute: executeChartAction,
        capturePng: captureChartPng,
      })

      // Pick initial symbol: explicit embedded props > saved last symbol > dashboard selection > watchlist > fallback
      const wl = watchlistItems()
      const initSym = props.initialSecid
        || (savedLastSym && savedLastSym.secid)
        || (ctx.mktSelectedSecid && ctx.mktSelectedSecid.value)
        || (ctx.dashWlSelected && ctx.dashWlSelected.value && ctx.dashWlSelected.value.secid)
        || (wl[0] && wl[0].secid)
        || 'YF.NVDA'
      const wlHit = wl.find((x) => x.secid === initSym)
      if (!props.embedded) {
        const onPageHide = () => { scheduleSaveChartPrefs(true) }
        window.addEventListener('pagehide', onPageHide)
        window.addEventListener('beforeunload', onPageHide)
        cleanupFns.push(() => {
          window.removeEventListener('pagehide', onPageHide)
          window.removeEventListener('beforeunload', onPageHide)
        })
      }
      loadPrimaryKline(initSym, {
        symbol: props.initialSymbol || (savedLastSym && savedLastSym.secid === initSym && savedLastSym.symbol) || (wlHit && wlHit.symbol) || '',
        name: props.initialName || (savedLastSym && savedLastSym.secid === initSym && savedLastSym.name) || (wlHit && wlHit.name) || '',
      })
      if (!props.embedded) {
        // Hydrate from unified backend %LOCALAPPDATA%\O2\chart_prefs.json (shared across bat/exe/ports)
        // Keep prefsHydrated=false until this completes so initial boot never overwrites server prefs with defaults.
        const bootLocalTs = localPrefsTs
        fetch('/api/market/chart_prefs').then((r) => r.json()).then((res) => {
          if (componentUnmounted) return
          const srv = (res && res.ok && res.prefs && typeof res.prefs === 'object') ? res.prefs : null
          if (!srv) {
            lastSavedPrefsSig = JSON.stringify(buildChartPrefsBody())
            prefsHydrated = true
            if (bootLocalTs > 0) scheduleSaveChartPrefs(true)
            return
          }
          const srvTs = Number(srv.updatedAt) || 0
          if (srvTs > bootLocalTs) {
            const prevIv = st.interval
            const prevAdj = st.adjPref
            const prevSid = st.secid
            const srvSym = applyChartPrefsSnapshot(srv)
            try { localStorage.setItem(CHART_PREFS_LS_KEY, JSON.stringify(srv)) } catch (_e) {}
            syncControlsToState()
            const targetSid = (srvSym && srvSym.secid) || st.secid
            const needReload = (targetSid && targetSid !== prevSid) || st.interval !== prevIv || st.adjPref !== prevAdj
            lastSavedPrefsSig = JSON.stringify(buildChartPrefsBody())
            prefsHydrated = true
            if (needReload && targetSid) {
              const hit = watchlistItems().find((x) => x.secid === targetSid)
              loadPrimaryKline(targetSid, {
                symbol: (srvSym && srvSym.symbol) || (hit && hit.symbol) || '',
                name: (srvSym && srvSym.name) || (hit && hit.name) || '',
              })
            } else {
              restoreSymbolCompares(st.secid)
              for (const cmp of st.compares) fetchCompareOverlayBars(cmp)
              renderChart()
            }
          } else {
            lastSavedPrefsSig = JSON.stringify(buildChartPrefsBody())
            prefsHydrated = true
            if (bootLocalTs > srvTs) scheduleSaveChartPrefs(true)
          }
        }).catch(() => {
          if (componentUnmounted) return
          lastSavedPrefsSig = JSON.stringify(buildChartPrefsBody())
          prefsHydrated = true
        })
      }
      if (Array.isArray(props.initialCompares) && props.initialCompares.length) {
        syncEmbeddedCompares(
          props.initialCompares,
          initSym,
          props.initialScaleMode === 'left' || props.initialScaleMode === 'pane' ? props.initialScaleMode : 'pct',
        )
        renderStyleButtonAndMenu()
      }
    })

    // Reactive watches for app-level theme, language, color scheme & watchlist updates
    watch(() => ctx.cfg && ctx.cfg.ui_theme, () => { syncThemeAndSchemeAttrs(); renderChart() })
    watch(() => marketColorStore.scheme, () => { syncThemeAndSchemeAttrs(); renderWatchlistAndDetail(); renderChart() })
    watch(() => i18nStore.lang, () => { applyI18n() })
    watch(() => {
      const ov = ctx.marketOverview && (ctx.marketOverview.value || ctx.marketOverview)
      return ov && ov.watchlist
    }, () => { renderWatchlistAndDetail() }, { deep: true })
    watch(() => ctx.tab && ctx.tab.value, (v) => {
      if (v === 'tradingview') {
        nextTick(() => requestAnimationFrame(renderChart))
        if (st.rightPanelOpen && st.rightTab === 'ai' && ctx.setActiveChatHost) ctx.setActiveChatHost('rail')
        if (st.secid) reportActiveSymbolToBackend(st.secid, st.symbol || st.secid)
        if (st.secid && (!st.bars.length || st.lastResponseStale || (Date.now() - st.lastFetchedAt) >= 15000)) {
          refreshPrimaryKlineSilent({ force: true })
        }
      }
    })
    // Embedded instances follow their host widget/card config changes
    if (props.embedded) {
      watch(
        () => [props.initialSecid, props.initialInterval, props.initialAdj, props.initialSymbol, props.initialName],
        ([sid, iv, adj, sym, nm]) => {
          let needLoad = false
          if (iv && iv !== st.interval) {
            st.interval = String(iv)
            qa('[data-tf]').forEach((x) => x.classList.toggle('active', x.dataset.tf === st.interval))
            needLoad = true
          }
          if (adj && adj !== st.adj) {
            st.adj = String(adj)
            syncAdjButton()
            needLoad = true
          }
          if (sid && sid !== st.secid) needLoad = true
          if (needLoad) {
            const targetSid = sid || st.secid
            if (targetSid) loadPrimaryKline(String(targetSid), { symbol: sym || '', name: nm || '', skipFund: true })
          } else {
            let metaChanged = false
            if (sym && (!st.symbol || st.symbol === st.secid) && sym !== st.symbol) {
              st.symbol = String(sym)
              metaChanged = true
            }
            if (nm && (!st.name || st.name === st.symbol || st.name === st.secid) && nm !== st.name) {
              st.name = String(nm)
              metaChanged = true
            }
            if (metaChanged) {
              renderTopSymbol()
              renderChart()
            }
          }
        },
      )
      watch(
        () => JSON.stringify(props.initialCompares || []),
        () => {
          if (!Array.isArray(props.initialCompares)) return
          syncEmbeddedCompares(
            props.initialCompares,
            props.initialSecid || st.secid,
            props.initialScaleMode === 'left' || props.initialScaleMode === 'pane' ? props.initialScaleMode : 'pct',
          )
        },
      )
      watch(
        () => props.initialScaleMode,
        (sm) => {
          const m = String(sm || '').trim().toLowerCase()
          if (['normal', 'log', 'pct'].includes(m) && m !== st.scaleMode) {
            st.scaleMode = m
            st.autoScale = true
            st.manualYMin = st.manualYMax = null
            syncScaleButtons()
            renderChart()
          }
        },
      )
      watch(
        () => props.initialChartStyle,
        (cs) => {
          const s = String(cs || '').trim()
          if (s && CHART_STYLES.some((x) => x.id === s) && s !== st.chartStyle) {
            st.chartStyle = s
            renderStyleButtonAndMenu()
            renderChart()
          }
        },
      )
      watch(
        () => props.initialRange,
        (rng) => {
          if (rng != null && rng !== '' && st.bars.length) {
            applyBarRange(resolveRangeBarCount(rng, st.bars), true)
          }
        },
      )
    }

    onBeforeUnmount(() => {
      if (!props.embedded && prefsHydrated) scheduleSaveChartPrefs(true)
      componentUnmounted = true
      if (renderRaf) { cancelAnimationFrame(renderRaf); renderRaf = 0 }
      cleanupFns.forEach((fn) => fn())
      cleanupFns = []
      if (unregisterBridge) { unregisterBridge(); unregisterBridge = null }
      if (ro) { ro.disconnect(); ro = null }
      if (busUnsub) { busUnsub(); busUnsub = null }
      if (termEventUnsub) { termEventUnsub(); termEventUnsub = null }
      if (drawingFlusherUnsub) { drawingFlusherUnsub(); drawingFlusherUnsub = null }
      if (portalHost) { portalHost.remove(); portalHost = null }
      clearInterval(clockTimer)
      clearInterval(liveTimer)
      clearTimeout(staleRetryTimer)
      clearTimeout(searchTimer)
      clearTimeout(saveDrawTimer)
      clearTimeout(savePrefsTimer)
    })

    function closeAiRail() {
      st.rightPanelOpen = false
      if (st.rightTab === 'ai') st.rightTab = 'watchlist'
      const panel = q('[data-el="right-panel"]')
      if (panel) {
        panel.classList.add('collapsed')
        panel.classList.remove('ai-mode')
      }
      qa('.tvw-rr-btn').forEach((b) => b.classList.remove('active'))
      if (ctx.setActiveChatHost) ctx.setActiveChatHost('main')
      scheduleSaveChartPrefs()
      requestAnimationFrame(() => { try { renderChart() } catch (_e) {} })
    }

    return { rootRef, canvasRef, canvasWrapRef, embedded: props.embedded, instanceId, closeAiRail }
  },
  template: `
<div ref="rootRef" class="tvw-root" :class="{ 'tvw-embedded': embedded }" data-theme="light" data-i18n-skip>
  <div class="tvw-shell">
    <!-- 1. TOP TOOLBAR -->
    <header class="tvw-topbar">
      <button type="button" class="tvw-btn tvw-sym-btn" data-el="btn-symbol">
        <svg width="15" height="15" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="8" cy="8" r="5.2"/><path d="M12 12l4 4" stroke-linecap="round"/></svg>
        <span data-el="top-sym-code">--</span>
        <span class="sym-tag" data-el="top-sym-name"></span>
      </button>

      <button type="button" class="tvw-btn" data-el="btn-compare">
        <svg width="15" height="15" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="9" cy="9" r="6.5"/><path d="M9 6v6M6 9h6"/></svg>
        <span data-i18n="compare">叠加</span>
        <span class="tvw-count-meta" data-el="cmp-count" style="display:none"></span>
      </button>

      <span class="tvw-sep"></span>

      <div class="tvw-tf-group">
        <button type="button" class="tvw-tf-btn" data-tf="5m">5m</button>
        <button type="button" class="tvw-tf-btn" data-tf="15m">15m</button>
        <button type="button" class="tvw-tf-btn" data-tf="60m">1H</button>
        <button type="button" class="tvw-tf-btn active" data-tf="1d">1D</button>
        <button type="button" class="tvw-tf-btn" data-tf="1w">1W</button>
        <button type="button" class="tvw-tf-btn" data-tf="1M">1M</button>
      </div>

      <span class="tvw-sep"></span>

      <button type="button" class="tvw-btn" data-el="btn-style">
        <span data-el="style-icon"></span>
        <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 4.5l3 3 3-3" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>

      <span class="tvw-sep"></span>

      <button type="button" class="tvw-btn" data-el="btn-indicators">
        <svg width="15" height="15" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 13.5l3.5-4.5 3.2 2.5 4.8-6.5 1.5 1.2"/><path d="M2.5 15.5h13" opacity="0.4"/></svg>
        <span data-i18n="indicators">指标</span>
        <span class="tvw-count-meta" style="color:var(--tv-text-3);font-weight:500">30</span>
      </button>

      <button type="button" class="tvw-btn" data-el="btn-adj"></button>

      <div class="tvw-spacer"></div>

      <span class="tvw-sep"></span>

      <button type="button" class="tvw-btn icon-only" data-el="btn-refresh" data-i18n-title="tip_refresh" data-i18n-aria="tip_refresh" title="刷新行情 K 线" aria-label="刷新行情 K 线">
        <svg width="15" height="15" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14.8 9a5.8 5.8 0 1 1-1.5-3.9"/><path d="M14.8 3.6v2.6h-2.6"/></svg>
      </button>

      <button type="button" class="tvw-btn icon-only" data-el="btn-snap">
        <svg width="15" height="15" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6.2A1.7 1.7 0 0 1 4.7 4.5h1.5l1-1.5h3.6l1 1.5h1.5A1.7 1.7 0 0 1 15 6.2v6.6a1.7 1.7 0 0 1-1.7 1.7H4.7A1.7 1.7 0 0 1 3 12.8V6.2z"/><circle cx="9" cy="9.4" r="2.4"/></svg>
      </button>

      <button type="button" class="tvw-btn icon-only" data-el="btn-fullscreen">
        <svg width="15" height="15" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6.5V3h3.5M11.5 3H15v3.5M15 11.5V15h-3.5M6.5 15H3v-3.5"/></svg>
      </button>
    </header>

    <!-- 2. LEFT DRAWING RAIL -->
    <aside class="tvw-left-rail" data-el="left-rail"></aside>

    <!-- 3. CENTER CHART + PINE SCRIPT DRAWER -->
    <main class="tvw-center">
      <div ref="canvasWrapRef" class="tvw-canvas-wrap">
        <canvas ref="canvasRef" class="tvw-canvas"></canvas>
        <div class="tvw-skel" data-el="skel" aria-hidden="true">
          <div class="tvw-skel-grid"><i></i><i></i><i></i><i></i></div>
          <div class="tvw-skel-head"><i></i><i></i><i></i></div>
          <div class="tvw-skel-candles"></div>
          <div class="tvw-skel-vol"></div>
          <div class="tvw-skel-axis"><i></i><i></i><i></i><i></i><i></i></div>
          <div class="tvw-skel-sheen"></div>
        </div>
        <div class="tvw-loading-badge" data-el="loading-badge" style="display:none"></div>

        <div class="tvw-legend">
          <div class="tvw-legend-main">
            <span class="tvw-legend-title" data-el="leg-title"></span>
            <span class="tvw-legend-meta" data-el="leg-meta"></span>
            <div class="tvw-ohlc-row" data-el="leg-ohlc"></div>
          </div>
          <div class="tvw-legend-inds" data-el="leg-inds"></div>
        </div>

        <div data-el="sub-legends-host"></div>
        <div class="tvw-draw-hud" data-el="draw-hud"></div>
        <div class="tvw-event-pop" data-el="event-pop"></div>

        <div class="tvw-text-input-pop" data-el="text-input-pop">
          <input type="text" data-el="text-note-input" maxlength="40" />
          <button type="button" data-el="text-note-ok"></button>
        </div>
      </div>

      <footer class="tvw-bottombar">
        <div class="tvw-bottom-left">
          <div class="tvw-range-group">
            <button type="button" class="tvw-range-btn" data-bars="22">1M</button>
            <button type="button" class="tvw-range-btn active" data-bars="72">3M</button>
            <button type="button" class="tvw-range-btn tvw-range-secondary" data-bars="130">6M</button>
            <button type="button" class="tvw-range-btn tvw-range-secondary" data-bars="180">YTD</button>
            <button type="button" class="tvw-range-btn" data-bars="250">1Y</button>
            <button type="button" class="tvw-range-btn tvw-range-secondary" data-bars="9999" data-i18n="range_all">全部</button>
          </div>
          <span class="tvw-sep tvw-range-sep" style="height:14px"></span>
          <button type="button" class="tvw-pine-toggle-btn" data-el="btn-pine-drawer">
            <svg width="14" height="14" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6,5 2.5,9 6,13"/><polyline points="12,5 15.5,9 12,13"/><line x1="10.2" y1="3.8" x2="7.8" y2="14.2"/></svg>
            <span data-i18n="pine_editor">Pine 编辑器</span>
          </button>
        </div>
        <div class="tvw-scale-group">
          <span class="tvw-clock tv-num" data-el="clock">--:--:-- (UTC+8)</span>
          <span class="tvw-sep tvw-clock-sep" style="height:14px"></span>
          <button type="button" class="tvw-scale-btn" data-el="btn-scale-pct">%</button>
          <button type="button" class="tvw-scale-btn" data-el="btn-scale-log" data-i18n="scale_log" title="对数坐标" aria-label="log10" style="font-family:'Cambria Math','Times New Roman',serif;font-style:italic;font-size:12.5px">log₁₀</button>
          <button type="button" class="tvw-scale-btn active" data-el="btn-scale-auto" data-i18n="scale_auto">自动</button>
        </div>
      </footer>

      <section class="tvw-pine-drawer" data-el="pine-drawer">
        <div class="tvw-pine-resizer" data-el="pine-resizer"></div>
        <div class="tvw-pine-head">
          <div class="tvw-pine-head-l">
            <div class="tvw-pine-tabs">
              <button type="button" class="tvw-pine-tab active" data-pine-tab="code" data-i18n="pine_tab_code">Pine v5</button>
              <button type="button" class="tvw-pine-tab" data-pine-tab="strategy" data-i18n="pine_tab_strat">策略回测</button>
            </div>
            <button type="button" class="tvw-tpl-trigger" data-el="btn-pine-tpl">
              <span class="tvw-tpl-trigger-txt" data-el="pine-tpl-label"></span>
              <svg width="14" height="14" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" style="flex-shrink:0"><path d="M3 4.5l3 3 3-3" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
          </div>
          <div class="tvw-pine-head-r">
            <button type="button" class="tvw-btn-ghost tvw-pine-save-btn" data-el="btn-pine-save" data-i18n-title="pine_save_title" data-i18n-aria="pine_save_title" title="保存脚本" aria-label="保存脚本">
              <svg width="14" height="14" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3h9l3 3v9H3z"/><path d="M6 3v4h5V3"/><path d="M6 15v-4h6v4"/></svg>
              <span data-i18n="pine_save">保存</span>
            </button>
            <button type="button" class="tvw-btn-ghost tvw-pine-remove-btn" data-el="btn-pine-remove" data-i18n-title="pine_remove_title" data-i18n-aria="pine_remove_title" title="移除脚本" aria-label="移除脚本">
              <svg width="14" height="14" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 5h11M7 5V3.5h4V5M5 5l.8 9.5h6.4L13 5"/></svg>
              <span data-i18n="pine_remove">移除</span>
            </button>
            <button type="button" class="tvw-btn-primary" data-el="btn-pine-run" data-i18n="pine_add_chart">添加到图表</button>
            <button type="button" class="tvw-btn icon-only" data-el="btn-pine-close" data-i18n-title="pine_collapse" data-i18n-aria="pine_collapse" title="收起 Pine 编辑器" aria-label="收起 Pine 编辑器">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M4 6l4 4 4-4"/></svg>
            </button>
          </div>
        </div>

        <div class="tvw-pine-body" data-el="pine-code-panel">
          <div class="tvw-pine-editor-wrap">
            <pre class="tvw-pine-gutter" data-el="pine-gutter">1</pre>
            <textarea class="tvw-pine-textarea" data-el="pine-textarea" spellcheck="false" placeholder="//@version=5&#10;indicator(&quot;My Indicator&quot;, overlay=true)&#10;plot(ta.sma(close, 20))&#10;// or: strategy(&quot;My Strategy&quot;, overlay=true)"></textarea>
          </div>
        </div>

        <div class="tvw-strategy-panel" data-el="pine-strategy-panel"></div>
      </section>
    </main>

    <!-- 4. RIGHT COLLAPSIBLE PANEL -->
    <aside v-if="!embedded" class="tvw-right-panel" data-el="right-panel">
      <div class="tvw-rp-head" data-el="rp-head">
        <span class="tvw-rp-title" data-el="rp-title"></span>
        <button type="button" class="tvw-btn icon-only" data-el="btn-rp-close" style="width:24px;height:24px">
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M4 4l8 8M12 4l-8 8"/></svg>
        </button>
      </div>
      <div data-el="rp-tab-watchlist" style="display:flex;flex-direction:column;flex:1;min-height:0;">
        <div class="tvw-wl-wrap">
          <div class="tvw-wl-cols"><span data-i18n="wl_symbol">标的</span><span data-i18n="wl_last">最新</span><span data-i18n="wl_chg">涨跌%</span></div>
          <div data-el="wl-rows"></div>
        </div>
        <div class="tvw-detail-wrap" data-el="detail-wrap"></div>
      </div>
      <div data-el="rp-tab-objects" class="tvw-obj-wrap" style="display:none;"></div>
      <div data-el="rp-tab-ai" class="tvw-ai-wrap" style="display:none;">
        <chat-surface host="rail" narrow @close="closeAiRail" />
      </div>
    </aside>

    <!-- 5. FAR-RIGHT ICON STRIP -->
    <aside v-if="!embedded" class="tvw-right-rail">
      <button type="button" class="tvw-rr-btn ai" data-el="rr-ai" title="AI 对话" aria-label="AI 对话">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3z"/></svg>
      </button>
      <button type="button" class="tvw-rr-btn active" data-el="rr-watchlist">
        <svg width="16" height="16" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M3 4.5h12M3 9h12M3 13.5h8"/></svg>
      </button>
      <button type="button" class="tvw-rr-btn" data-el="rr-objects">
        <svg width="16" height="16" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 2.5L2.5 6 9 9.5 15.5 6 9 2.5z"/><path d="M2.5 9.5L9 13l6.5-3.5"/><path d="M2.5 13L9 16.5l6.5-3.5"/></svg>
        <span class="tvw-rr-count" data-el="rr-obj-cnt">0</span>
      </button>
    </aside>
  </div>

  <div class="tvw-tooltip" data-el="tooltip"></div>
  <div class="tvw-popover" data-el="pop-style"><div class="tvw-menu-list" data-el="style-menu-list"></div></div>
  <div class="tvw-popover" data-el="pop-pine-tpl"><div class="tvw-tpl-menu" data-el="pine-tpl-menu"></div></div>

  <div class="tvw-modal-mask" data-modal="modal-pine-save">
    <div class="tvw-modal narrow">
      <div class="tvw-modal-head">
        <span class="tvw-modal-title" data-i18n="pine_save_title">保存 Pine 脚本</span>
        <button type="button" class="tvw-btn icon-only" data-close-modal="modal-pine-save"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 4l8 8M12 4l-8 8"/></svg></button>
      </div>
      <div class="tvw-form-body">
        <div class="tvw-form-row">
          <label data-i18n="pine_save_name">脚本名称</label>
          <input type="text" data-el="pine-save-name" data-i18n-ph="pine_save_ph" placeholder="输入脚本名称（如：我的均线策略）" maxlength="60" autocomplete="off" />
        </div>
      </div>
      <div class="tvw-modal-foot">
        <span class="hint tvw-kbd-hint"><kbd class="tvw-kbd">Enter</kbd><span data-i18n="pine_save_kbd_save">保存</span><span class="sep">·</span><kbd class="tvw-kbd">Esc</kbd><span data-i18n="pine_save_kbd_cancel">取消</span></span>
        <div class="tvw-modal-foot-r">
          <button type="button" class="tvw-btn-ghost" data-close-modal="modal-pine-save" data-i18n="btn_cancel">取消</button>
          <button type="button" class="tvw-btn-primary" data-el="btn-pine-save-ok" data-i18n="pine_save">保存</button>
        </div>
      </div>
    </div>
  </div>

  <div class="tvw-modal-mask" data-modal="modal-symbol">
    <div class="tvw-modal">
      <div class="tvw-modal-head"><span class="tvw-modal-title" data-i18n="modal_sym_title">标的</span><button type="button" class="tvw-btn icon-only" data-close-modal="modal-symbol"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 4l8 8M12 4l-8 8"/></svg></button></div>
      <div class="tvw-modal-search"><svg width="15" height="15" viewBox="0 0 18 18" fill="none" stroke="var(--tv-text-3)" stroke-width="1.6"><circle cx="8" cy="8" r="5.2"/><path d="M12 12l4 4" stroke-linecap="round"/></svg><input type="text" data-el="sym-search-input" autocomplete="off" /></div>
      <div class="tvw-modal-scroll" data-el="sym-search-list"></div>
    </div>
  </div>

  <div class="tvw-modal-mask" data-modal="modal-compare">
    <div class="tvw-modal">
      <div class="tvw-modal-head"><span class="tvw-modal-title" data-i18n="modal_cmp_title">叠加对比标的</span><button type="button" class="tvw-btn icon-only" data-close-modal="modal-compare"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 4l8 8M12 4l-8 8"/></svg></button></div>
      <div class="tvw-modal-search"><svg width="15" height="15" viewBox="0 0 18 18" fill="none" stroke="var(--tv-text-3)" stroke-width="1.6"><circle cx="8" cy="8" r="5.2"/><path d="M12 12l4 4" stroke-linecap="round"/></svg><input type="text" data-el="cmp-search-input" autocomplete="off" /></div>
      <div class="tvw-cmp-mode-bar"><span class="tvw-cmp-mode-label" data-i18n="cmp_scale_label">叠加坐标系</span><div class="tvw-cmp-seg" data-el="cmp-mode-seg"></div></div>
      <div class="tvw-cmp-active-bar" data-el="cmp-active-bar" style="display:none"></div>
      <div class="tvw-modal-scroll" data-el="cmp-list"></div>
    </div>
  </div>

  <div class="tvw-modal-mask" data-modal="modal-indicators">
    <div class="tvw-modal">
      <div class="tvw-modal-head"><span class="tvw-modal-title" data-i18n="modal_ind_title">技术指标库 (30)</span><button type="button" class="tvw-btn icon-only" data-close-modal="modal-indicators"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 4l8 8M12 4l-8 8"/></svg></button></div>
      <div class="tvw-modal-search"><svg width="15" height="15" viewBox="0 0 18 18" fill="none" stroke="var(--tv-text-3)" stroke-width="1.6"><circle cx="8" cy="8" r="5.2"/><path d="M12 12l4 4" stroke-linecap="round"/></svg><input type="text" data-el="ind-search-input" autocomplete="off" /></div>
      <div class="tvw-modal-tabs" data-el="ind-cat-tabs"></div>
      <div class="tvw-modal-scroll" data-el="ind-cat-list"></div>
    </div>
  </div>

  <div class="tvw-modal-mask" data-modal="modal-ind-settings">
    <div class="tvw-modal narrow">
      <div class="tvw-modal-head"><span class="tvw-modal-title" data-el="ind-set-title"></span><button type="button" class="tvw-btn icon-only" data-close-modal="modal-ind-settings"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 4l8 8M12 4l-8 8"/></svg></button></div>
      <div class="tvw-modal-tabs"><button type="button" class="tvw-tab-chip active" data-set-tab="inputs" data-i18n="tab_inputs">参数输入</button><button type="button" class="tvw-tab-chip" data-set-tab="style" data-i18n="tab_style">样式颜色</button></div>
      <div class="tvw-form-body" data-el="ind-set-body"></div>
      <div class="tvw-modal-foot"><button type="button" class="tvw-btn-ghost" data-el="btn-ind-set-reset" data-i18n="btn_reset">恢复默认</button><div class="tvw-modal-foot-r"><button type="button" class="tvw-btn-ghost" data-close-modal="modal-ind-settings" data-i18n="btn_cancel">取消</button><button type="button" class="tvw-btn-primary" data-el="btn-ind-set-ok" data-i18n="btn_ok">确定</button></div></div>
    </div>
  </div>
</div>
`,
}
