import { reactive, ref, watch, nextTick, onMounted, onBeforeUnmount } from 'vue/dist/vue.esm-bundler.js'
import { createChart, ColorType, CrosshairMode, CandlestickSeries, HistogramSeries, LineSeries, AreaSeries, createSeriesMarkers } from 'lightweight-charts'
import { DrawingManager } from 'lightweight-charts-drawing'
import { marketColorStore } from './quant/store.js'
import { L, isEn, newsTitle } from './i18n.js'

const O2_CHART_FONT = '"Inter", "PingFang SC", "Microsoft YaHei UI", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif'
import { pushUndoToast } from './undo_toast.js'

export const DRAWING_TOOLS = [
  {
    kind: null,
    label: '选择 / 移动 (Esc)',
    label_en: 'Select / Move (Esc)',
    svg: '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 2.5l4.2 11 1.6-4.2 4.2-1.6-10-5.2z"/></svg>',
  },
  {
    kind: 'trend-line',
    label: '趋势线',
    label_en: 'Trend Line',
    svg: '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><line x1="2.5" y1="12.5" x2="13.5" y2="3.5"/><circle cx="3" cy="12" r="1.4" fill="currentColor"/><circle cx="13" cy="4" r="1.4" fill="currentColor"/></svg>',
  },
  {
    kind: 'ray',
    label: '射线',
    label_en: 'Ray',
    svg: '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><line x1="2.5" y1="12.5" x2="14" y2="3"/><circle cx="3" cy="12" r="1.4" fill="currentColor"/><polyline points="10.5,3 14,3 13.5,6.5"/></svg>',
  },
  {
    kind: 'horizontal-line',
    label: '水平支撑/阻力线',
    label_en: 'Horizontal Support/Resistance',
    svg: '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><line x1="1.5" y1="8" x2="14.5" y2="8"/><circle cx="8" cy="8" r="1.5" fill="currentColor"/></svg>',
  },
  {
    kind: 'parallel-channel',
    label: '平行通道 (3点)',
    label_en: 'Parallel Channel (3-pt)',
    svg: '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><line x1="2" y1="9.5" x2="12" y2="3"/><line x1="4" y1="13" x2="14" y2="6.5"/><line x1="3" y1="11.2" x2="13" y2="4.8" stroke-dasharray="2 2" opacity="0.65"/></svg>',
  },
  {
    kind: 'rectangle',
    label: '矩形区间',
    label_en: 'Rectangle',
    svg: '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><rect x="2.5" y="4" width="11" height="8" rx="1" fill="currentColor" fill-opacity="0.14"/></svg>',
  },
  {
    kind: 'fib-retracement',
    label: '斐波那契回撤',
    label_en: 'Fib Retracement',
    svg: '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><line x1="2" y1="3" x2="14" y2="3"/><line x1="2" y1="6.5" x2="14" y2="6.5" stroke-dasharray="2 1.5"/><line x1="2" y1="9.8" x2="14" y2="9.8" stroke-dasharray="2 1.5"/><line x1="2" y1="13" x2="14" y2="13"/></svg>',
  },
  {
    kind: 'price-range',
    label: '价格测距',
    label_en: 'Price Range',
    svg: '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="2.5" x2="8" y2="13.5"/><polyline points="5.5,5 8,2.5 10.5,5"/><polyline points="5.5,11 8,13.5 10.5,11"/><line x1="3" y1="2.5" x2="13" y2="2.5" opacity="0.45"/><line x1="3" y1="13.5" x2="13" y2="13.5" opacity="0.45"/></svg>',
  },
  {
    kind: 'long-position',
    label: '多头仓位 (Long)',
    label_en: 'Long Position',
    svg: '<svg viewBox="0 0 16 16" width="13" height="13" fill="none"><rect x="2.5" y="2.5" width="11" height="6" rx="0.8" fill="#10b981" fill-opacity="0.26" stroke="#10b981" stroke-width="1.3"/><rect x="2.5" y="8.5" width="11" height="5" rx="0.8" fill="#ef4444" fill-opacity="0.22" stroke="#ef4444" stroke-width="1.3"/><line x1="2" y1="8.5" x2="14" y2="8.5" stroke="currentColor" stroke-width="1.3"/></svg>',
  },
  {
    kind: 'short-position',
    label: '空头仓位 (Short)',
    label_en: 'Short Position',
    svg: '<svg viewBox="0 0 16 16" width="13" height="13" fill="none"><rect x="2.5" y="2.5" width="11" height="5" rx="0.8" fill="#ef4444" fill-opacity="0.22" stroke="#ef4444" stroke-width="1.3"/><rect x="2.5" y="7.5" width="11" height="6" rx="0.8" fill="#10b981" fill-opacity="0.26" stroke="#10b981" stroke-width="1.3"/><line x1="2" y1="7.5" x2="14" y2="7.5" stroke="currentColor" stroke-width="1.3"/></svg>',
  },
  {
    kind: 'text',
    label: '文字标注',
    label_en: 'Text Note',
    svg: '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 4h9M8 4v9M6 13h4"/></svg>',
  },
]

const ICO_PENCIL = '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11.3 2.7a1.5 1.5 0 0 1 2.1 2.1L5.8 12.4 2.5 13.5l1.1-3.3 7.7-7.5z"/></svg>'
const ICO_MAGNET = '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 3v5a3.5 3.5 0 0 0 7 0V3"/><line x1="4.5" y1="5.5" x2="6.5" y2="5.5"/><line x1="9.5" y1="5.5" x2="11.5" y2="5.5"/></svg>'
const ICO_EYE = '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M1.8 8s2.3-4.2 6.2-4.2S14.2 8 14.2 8s-2.3 4.2-6.2 4.2S1.8 8 1.8 8z"/><circle cx="8" cy="8" r="1.7"/></svg>'
const ICO_EYE_OFF = '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 2l12 12M6.7 6.8a1.8 1.8 0 0 0 2.5 2.5M4.4 4.6C2.8 5.7 1.8 8 1.8 8s2.3 4.2 6.2 4.2c1.2 0 2.3-.3 3.2-.9M11.7 11.3C13.3 10.2 14.2 8 14.2 8s-2.3-4.2-6.2-4.2c-.5 0-1 .1-1.5.2"/></svg>'
const ICO_TRASH = '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4.5h10M6 4.5V3h4v1.5M4.5 4.5l.7 8.5h5.6l.7-8.5"/></svg>'
const ICO_CLEAR = '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4.5h10M6 4.5V3h4v1.5M4.5 4.5l.7 8.5h5.6l.7-8.5M6.8 7.2l2.4 3.6M9.2 7.2l-2.4 3.6"/></svg>'
const ICO_CLEAR_AI = '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 2.5l1.2 2.8 2.8 1.2-2.8 1.2-1.2 2.8-1.2-2.8-2.8-1.2 2.8-1.2z"/><path d="M10.5 10.5l3 3M13.5 10.5l-3 3"/></svg>'

function _shiftIsoDateStr(iso, days) {
  if (typeof iso !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso
  const dt = new Date(iso + 'T00:00:00Z')
  if (Number.isNaN(dt.getTime())) return iso
  dt.setUTCDate(dt.getUTCDate() + days)
  return dt.toISOString().slice(0, 10)
}

function _timeToMs(t) {
  if (typeof t === 'number' && Number.isFinite(t)) {
    return t > 1e11 ? t : t * 1000
  }
  if (typeof t === 'string') {
    const s = t.trim()
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return Date.parse(s + 'T00:00:00Z')
    const parsed = Date.parse(s)
    return Number.isFinite(parsed) ? parsed : NaN
  }
  if (t && typeof t === 'object' && Number.isFinite(t.year) && Number.isFinite(t.month) && Number.isFinite(t.day)) {
    return Date.UTC(t.year, t.month - 1, t.day)
  }
  return NaN
}

function _intervalDefaultHoldDays(interval) {
  if (interval === '1w') return 70
  if (interval === '1M') return 240
  return 14
}

function _intervalBarDays(interval) {
  if (interval === '1w') return 7
  if (interval === '1M') return 30
  return 1.42 // ~5 trading days per 7 calendar days
}

function _sanitizeDrawingsForDisplay(list, interval = '1d') {
  if (!Array.isArray(list)) return []
  const fallbackDays = _intervalDefaultHoldDays(interval)
  return list.map((raw) => {
    if (!raw || typeof raw !== 'object') return raw
    const d = { ...raw, style: raw.style ? { ...raw.style } : undefined }
    if ((d.kind === 'long-position' || d.kind === 'short-position') && Array.isArray(d.points) && d.points.length >= 1) {
      const p0 = d.points[0]
      const p1 = d.points[1] || p0
      let t1 = p1.time
      const ms0 = _timeToMs(p0.time)
      const ms1 = _timeToMs(t1)
      if (Number.isFinite(ms0)) {
        // Only widen genuinely 0-width (same-day / invalid) boxes; respect short-term 3d~7d plans!
        if (!Number.isFinite(ms1) || (ms1 - ms0) < 2 * 86400000) {
          t1 = typeof p0.time === 'string'
            ? _shiftIsoDateStr(p0.time, fallbackDays)
            : (Math.floor(ms0 / 1000) + fallbackDays * 86400)
        }
      }
      const st = { ...(d.style || {}) }
      if (st.profitLevel == null && p1 && Number.isFinite(Number(p1.price)) && Number(p1.price) !== Number(p0.price)) {
        st.profitLevel = Math.abs(Number(p1.price) - Number(p0.price))
      }
      if (st.stopLevel == null && st.profitLevel != null) {
        st.stopLevel = Number((st.profitLevel * 0.5).toFixed(4))
      }
      if (!st.targetColor) st.targetColor = '#089981'
      if (!st.stopColor) st.stopColor = '#f23645'
      if (st.targetTransparency == null) st.targetTransparency = 78
      if (st.stopTransparency == null) st.stopTransparency = 78
      st.fontSize = st.fontSize || 11
      d.points = [{ time: p0.time, price: Number(p0.price) }, { time: t1, price: Number(p0.price) }]
      d.style = st
    } else if (d.kind === 'horizontal-line' || d.kind === 'horizontal-ray') {
      const st = { ...(d.style || {}) }
      if (!st.horzLabelsAlign) st.horzLabelsAlign = 'left'
      if (!st.vertLabelsAlign) st.vertLabelsAlign = 'top'
      if (!st.fontSize) st.fontSize = 11
      d.style = st
    }
    return d
  })
}

// ---------------------------------------------------------------------------
// Cross-view drawing sync bus (Dashboard / Markets / Symbol Detail / Chat)
// ---------------------------------------------------------------------------
const _subscribers = new Set()
const _flushers = new Set()
const _cache = new Map()
let _instanceSeq = 1

function _busKey(secid, interval) {
  return `${String(secid || '').trim()}|${String(interval || '1d').trim() || '1d'}`
}

export const klineDrawingBus = {
  getCached(secid, interval = '1d') {
    const k = _busKey(secid, interval)
    return _cache.has(k) ? _cache.get(k) : null
  },
  notifyDrawingsChanged(secid, interval = '1d', drawings = [], sourceId = '') {
    const sid = String(secid || '').trim()
    const iv = String(interval || '1d').trim() || '1d'
    if (!sid) return
    const list = Array.isArray(drawings) ? drawings : []
    _cache.set(_busKey(sid, iv), list)
    for (const cb of _subscribers) {
      try {
        cb({ secid: sid, interval: iv, drawings: list, sourceId })
      } catch (_e) {}
    }
  },
  subscribe(cb) {
    _subscribers.add(cb)
    return () => _subscribers.delete(cb)
  },
  registerFlusher(fn) {
    if (typeof fn !== 'function') return () => {}
    _flushers.add(fn)
    return () => _flushers.delete(fn)
  },
  async flushAll() {
    const tasks = []
    for (const fn of Array.from(_flushers)) {
      try {
        const p = fn()
        if (p && typeof p.then === 'function') tasks.push(p)
      } catch (_e) {}
    }
    if (tasks.length) {
      await Promise.allSettled(tasks)
    }
  },
}

async function _apiGetDrawings(secid, interval = '1d') {
  const url = `/api/market/drawings?secid=${encodeURIComponent(secid)}&interval=${encodeURIComponent(interval)}`
  const r = await fetch(url)
  const d = await r.json()
  return (d && d.ok && Array.isArray(d.drawings)) ? d.drawings : []
}

async function _apiSaveDrawings(secid, interval = '1d', drawings = []) {
  const r = await fetch('/api/market/drawings', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ secid, interval, drawings }),
  })
  const d = await r.json()
  return (d && d.ok && Array.isArray(d.drawings)) ? d.drawings : drawings
}

// ---------------------------------------------------------------------------
// Shared Drawing Controller for any Lightweight Charts v5 Candlestick series
// ---------------------------------------------------------------------------
export function createKlineDrawingController(options = {}) {
  const persist = options.persist !== false
  const sourceId = `kdrw_${_instanceSeq++}`
  let dm = null
  let unsubs = []
  let busUnsub = null
  let flusherUnsub = null
  let saveTimer = null
  let pendingSave = null
  let inFlightSave = null
  let applyingRemote = false
  let currentSecid = ''
  let currentInterval = '1d'
  let loadSeq = 0
  const ownerById = new Map()

  const state = reactive({
    expanded: false,
    activeTool: null,
    magnet: 'off',
    visible: true,
    selectedCount: 0,
    drawingCount: 0,
    aiCount: 0,
    extraRightBars: 0,
    textEditor: { open: false, id: '', x: 0, y: 0, value: '' },
  })

  function _refreshCounts() {
    let ai = 0
    for (const v of ownerById.values()) {
      if (v === 'ai') ai++
    }
    state.aiCount = ai
  }

  function _exportWithOwners() {
    if (!dm) return []
    try {
      const parsed = JSON.parse(dm.exportJSON() || '[]')
      if (!Array.isArray(parsed)) return []
      return parsed.map((d) => {
        if (d && d.id && ownerById.has(d.id) && !d.owner) {
          return { ...d, owner: ownerById.get(d.id) }
        }
        return d
      })
    } catch (_e) {
      return []
    }
  }

  function _applyRemoteList(list) {
    if (!dm) return
    const arr = _sanitizeDrawingsForDisplay(Array.isArray(list) ? list : [], currentInterval)
    ownerById.clear()
    let maxSpanDays = 0
    for (const d of arr) {
      if (d && d.id && d.owner) ownerById.set(d.id, d.owner)
      if (d && (d.kind === 'long-position' || d.kind === 'short-position') && Array.isArray(d.points) && d.points.length >= 2) {
        const ms0 = _timeToMs(d.points[0].time)
        const ms1 = _timeToMs(d.points[1].time)
        if (Number.isFinite(ms0) && Number.isFinite(ms1) && ms1 > ms0) {
          maxSpanDays = Math.max(maxSpanDays, (ms1 - ms0) / 86400000)
        }
      }
    }
    const estBars = maxSpanDays > 0 ? Math.ceil(maxSpanDays / _intervalBarDays(currentInterval)) + 4 : 0
    state.extraRightBars = Math.min(36, Math.max(0, estBars))
    _refreshCounts()
    applyingRemote = true
    try {
      if (!arr.length) {
        dm.clear()
      } else {
        dm.importJSON(arr)
      }
      state.drawingCount = dm.drawings().length
      state.selectedCount = dm.selection().length
    } catch (_e) {
      // Fallback: add items individually if any single item fails validation
      try {
        dm.clear()
        for (const item of arr) {
          try { dm.add(item) } catch (__e) {}
        }
        state.drawingCount = dm.drawings().length
      } catch (__e) {}
    } finally {
      applyingRemote = false
    }
  }

  function _flushSaveNow() {
    if (saveTimer) {
      clearTimeout(saveTimer)
      saveTimer = null
    }
    if (!pendingSave) return inFlightSave || Promise.resolve()
    const job = pendingSave
    pendingSave = null
    const p = _apiSaveDrawings(job.sid, job.iv, job.snapshot)
      .catch(() => {})
      .finally(() => {
        if (inFlightSave === p) inFlightSave = null
      })
    inFlightSave = p
    return p
  }

  function _scheduleSave() {
    if (!persist || !currentSecid || !dm) return
    const sid = currentSecid
    const iv = currentInterval
    const snapshot = _exportWithOwners()
    klineDrawingBus.notifyDrawingsChanged(sid, iv, snapshot, sourceId)
    pendingSave = { sid, iv, snapshot }
    if (saveTimer) clearTimeout(saveTimer)
    saveTimer = setTimeout(() => {
      saveTimer = null
      _flushSaveNow()
    }, 320)
  }

  function attach(chart, series, barsGetter = null) {
    detach()
    if (!chart || !series) return
    const opts = {
      magnet: state.magnet,
      dragToPlace: true,
      clampToPane: true,
      keyboard: true,
      interval: currentInterval || '1d',
      fontFamily: O2_CHART_FONT,
    }
    if (typeof barsGetter === 'function') opts.bars = barsGetter
    dm = new DrawingManager(chart, series, opts)
    dm.setDrawingsVisible(state.visible)

    unsubs = [
      dm.on('tool', (kind) => {
        state.activeTool = kind || null
      }),
      dm.on('selection', (ids) => {
        state.selectedCount = Array.isArray(ids) ? ids.length : 0
      }),
      dm.on('visibility', (vis) => {
        state.visible = !!vis
      }),
      dm.on('change', (list) => {
        state.drawingCount = Array.isArray(list) ? list.length : 0
        if (!applyingRemote) _scheduleSave()
      }),
      dm.on('gestureEnd', () => {
        if (!applyingRemote && pendingSave) _flushSaveNow()
      }),
      dm.on('textEdit', (d, screen) => {
        if (!d || !d.id) return
        state.textEditor.open = true
        state.textEditor.id = d.id
        state.textEditor.x = Math.max(8, Math.round((screen && screen.x) || 40))
        state.textEditor.y = Math.max(8, Math.round((screen && screen.y) || 40))
        state.textEditor.value = String(d.text || (d.style && d.style.text) || '')
      }),
    ]

    busUnsub = klineDrawingBus.subscribe((ev) => {
      if (!dm || ev.sourceId === sourceId) return
      if (ev.secid === currentSecid && ev.interval === currentInterval) {
        _applyRemoteList(ev.drawings)
      }
    })
    flusherUnsub = klineDrawingBus.registerFlusher(_flushSaveNow)

    if (currentSecid) {
      load(currentSecid, currentInterval)
    }
  }

  async function load(secid, interval = '1d') {
    const sid = String(secid || '').trim()
    const iv = String(interval || '1d').trim() || '1d'
    currentSecid = sid
    currentInterval = iv
    if (dm && typeof dm.setInterval === 'function') {
      try { dm.setInterval(iv) } catch (_e) {}
    }
    if (!dm) return
    if (!persist || !sid) {
      _applyRemoteList([])
      return
    }
    const cached = klineDrawingBus.getCached(sid, iv)
    if (cached) {
      _applyRemoteList(cached)
    }
    const seq = ++loadSeq
    try {
      const list = await _apiGetDrawings(sid, iv)
      if (seq !== loadSeq || currentSecid !== sid || currentInterval !== iv) return
      klineDrawingBus.notifyDrawingsChanged(sid, iv, list, sourceId)
      _applyRemoteList(list)
    } catch (_e) {}
  }

  function setTool(kind) {
    if (!dm) return
    const next = state.activeTool === kind && kind !== null ? null : kind
    dm.setTool(next)
    state.activeTool = dm.tool()
  }

  function toggleMagnet() {
    state.magnet = state.magnet === 'off' ? 'weak' : 'off'
    if (dm) dm.setMagnet(state.magnet)
  }

  function toggleVisible() {
    const next = !state.visible
    state.visible = next
    if (dm) dm.setDrawingsVisible(next)
  }

  function removeSelected() {
    if (!dm) return
    const sel = dm.selection().slice()
    if (!sel.length) return
    const prevSnapshot = _exportWithOwners()
    for (const id of sel) {
      ownerById.delete(id)
      dm.remove(id)
    }
    _refreshCounts()
    pushUndoToast({
      message: sel.length === 1
        ? L('Selected drawing deleted', '选中的 K 线画线已被删除')
        : L(`${sel.length} drawings deleted`, `${sel.length} 条 K 线画线已被删除`),
      onUndo() {
        if (!dm) return
        _applyRemoteList(prevSnapshot)
        _scheduleSave()
      },
    })
  }

  function clearAi() {
    if (!dm) return
    const aiIds = []
    for (const [id, own] of ownerById.entries()) {
      if (own === 'ai') aiIds.push(id)
    }
    if (!aiIds.length) return
    const prevSnapshot = _exportWithOwners()
    for (const id of aiIds) {
      ownerById.delete(id)
      try { dm.remove(id) } catch (_e) {}
    }
    _refreshCounts()
    pushUndoToast({
      message: L(`${aiIds.length} AI drawings cleared`, `${aiIds.length} 条 AI 画线已被清除`),
      onUndo() {
        if (!dm) return
        _applyRemoteList(prevSnapshot)
        _scheduleSave()
      },
    })
  }

  function clearAll() {
    if (!dm) return
    const prevSnapshot = _exportWithOwners()
    if (!prevSnapshot.length) return
    ownerById.clear()
    _refreshCounts()
    dm.clear()
    pushUndoToast({
      message: L(`All ${prevSnapshot.length} drawings cleared`, `全部 ${prevSnapshot.length} 条 K 线画线已被清空`),
      onUndo() {
        if (!dm) return
        _applyRemoteList(prevSnapshot)
        _scheduleSave()
      },
    })
  }

  function commitTextEdit() {
    if (!state.textEditor.open) return
    const id = state.textEditor.id
    const val = String(state.textEditor.value || '').trim()
    state.textEditor.open = false
    if (!dm || !id) return
    const cur = dm.get(id)
    if (!cur) return
    const nextStyle = { ...(cur.style || {}), text: val }
    dm.update({ ...cur, text: val, style: nextStyle })
  }

  function cancelTextEdit() {
    state.textEditor.open = false
  }

  function toggleExpanded() {
    state.expanded = !state.expanded
    if (!state.expanded && dm && dm.tool()) {
      dm.setTool(null)
    }
  }

  function detach() {
    _flushSaveNow()
    if (flusherUnsub) { try { flusherUnsub() } catch (_e) {}; flusherUnsub = null }
    for (const u of unsubs) { try { u() } catch (_e) {} }
    unsubs = []
    if (busUnsub) { try { busUnsub() } catch (_e) {}; busUnsub = null }
    if (dm) { try { dm.destroy() } catch (_e) {}; dm = null }
    state.activeTool = null
    state.selectedCount = 0
    state.textEditor.open = false
  }

  return {
    state,
    attach,
    load,
    setTool,
    toggleMagnet,
    toggleVisible,
    removeSelected,
    clearAi,
    clearAll,
    commitTextEdit,
    cancelTextEdit,
    toggleExpanded,
    detach,
  }
}

// ---------------------------------------------------------------------------
// Reusable Floating Drawing Toolbar + Inline Text Editor Component
// ---------------------------------------------------------------------------
export const KlineDrawBar = {
  name: 'KlineDrawBar',
  props: {
    ctrl: { type: Object, required: true },
  },
  setup(props) {
    const textInputRef = ref(null)
    function focusInput() {
      nextTick(() => {
        if (textInputRef.value) {
          textInputRef.value.focus()
          textInputRef.value.select()
        }
      })
    }
    return {
      tools: DRAWING_TOOLS,
      ICO_PENCIL,
      ICO_MAGNET,
      ICO_EYE,
      ICO_EYE_OFF,
      ICO_TRASH,
      ICO_CLEAR,
      ICO_CLEAR_AI,
      textInputRef,
      focusInput,
      L,
      isEn,
    }
  },
  watch: {
    'ctrl.state.textEditor.open'(val) {
      if (val) this.focusInput()
    },
  },
  template: `
    <div class="kl-draw-bar" :class="{ 'is-open': ctrl.state.expanded || !!ctrl.state.activeTool || ctrl.state.selectedCount > 0 }" @click.stop @mousedown.stop>
      <button type="button" class="kl-d-btn kl-d-toggle" :class="{ active: ctrl.state.expanded || !!ctrl.state.activeTool }"
              :title="ctrl.state.expanded ? L('Collapse Drawing Bar', '收起画线工具栏') : (L('K-Line Drawing Tools', 'K线画线工具') + (ctrl.state.drawingCount ? ' (' + ctrl.state.drawingCount + ')' : ''))"
              @click="ctrl.toggleExpanded()">
        <span v-html="ICO_PENCIL"></span>
        <span v-if="!ctrl.state.expanded && ctrl.state.drawingCount > 0" class="kl-d-badge">{{ ctrl.state.drawingCount }}</span>
      </button>
      <template v-if="ctrl.state.expanded || !!ctrl.state.activeTool || ctrl.state.selectedCount > 0">
        <span class="kl-d-sep"></span>
        <button v-for="t in tools" :key="String(t.kind)" type="button" class="kl-d-btn"
                :class="{ active: ctrl.state.activeTool === t.kind }"
                :title="isEn ? t.label_en : t.label" :aria-label="isEn ? t.label_en : t.label"
                @click="ctrl.setTool(t.kind)" v-html="t.svg"></button>
        <span class="kl-d-sep"></span>
        <button type="button" class="kl-d-btn" :class="{ active: ctrl.state.magnet !== 'off' }"
                :title="ctrl.state.magnet !== 'off' ? L('OHLC Magnet: On', '磁吸吸附 OHLC：开') : L('OHLC Magnet: Off', '磁吸吸附 OHLC：关')"
                @click="ctrl.toggleMagnet()" v-html="ICO_MAGNET"></button>
        <button type="button" class="kl-d-btn" :class="{ muted: !ctrl.state.visible }"
                :title="ctrl.state.visible ? L('Hide All Drawings', '隐藏全部画线') : L('Show All Drawings', '显示全部画线')"
                @click="ctrl.toggleVisible()" v-html="ctrl.state.visible ? ICO_EYE : ICO_EYE_OFF"></button>
        <button v-if="ctrl.state.selectedCount > 0" type="button" class="kl-d-btn danger"
                :title="L('Delete Selected (Delete)', '删除选中画线 (Delete)')" @click="ctrl.removeSelected()" v-html="ICO_TRASH"></button>
        <button v-if="ctrl.state.aiCount > 0" type="button" class="kl-d-btn danger"
                :title="L('Clear AI Drawings Only', '仅清除 AI 画线（保留手工画线）')" @click="ctrl.clearAi()" v-html="ICO_CLEAR_AI"></button>
        <button v-if="ctrl.state.drawingCount > 0" type="button" class="kl-d-btn danger"
                :title="L('Clear All Drawings', '清空本图全部画线')" @click="ctrl.clearAll()" v-html="ICO_CLEAR"></button>
      </template>
    </div>
    <div v-if="ctrl.state.textEditor.open" class="kl-draw-text-pop"
         :style="{ left: ctrl.state.textEditor.x + 'px', top: ctrl.state.textEditor.y + 'px' }"
         @click.stop @mousedown.stop>
      <input ref="textInputRef" v-model="ctrl.state.textEditor.value" class="kl-draw-text-inp"
             :placeholder="L('Enter label text, press Enter', '输入标注文字，回车确认')"
             @keydown.enter.prevent="ctrl.commitTextEdit()"
             @keydown.esc.prevent="ctrl.cancelTextEdit()"
             @blur="ctrl.commitTextEdit()" />
    </div>
  `,
}

// ---------------------------------------------------------------------------
// ProKlineV5: Unified Lightweight Charts v5 Multi-Pane K-Line + Drawing Tools
// Used by pro_kline in Dashboard, Markets, and Chat cite_widget(pro_kline)
// ---------------------------------------------------------------------------
function _dedupSortBars(list) {
  const seen = new Set()
  return (list || []).slice().sort((a, b) => (a.time < b.time ? -1 : a.time > b.time ? 1 : 0)).filter((x) => {
    if (!x || !x.time || seen.has(x.time)) return false
    seen.add(x.time)
    return true
  })
}

function _calcSmaPoints(bars, period) {
  const out = []
  let sum = 0
  for (let i = 0; i < bars.length; i++) {
    sum += Number(bars[i].close) || 0
    if (i >= period) sum -= Number(bars[i - period].close) || 0
    if (i >= period - 1) out.push({ time: bars[i].time, value: Number((sum / period).toFixed(4)) })
  }
  return out
}

function _calcEmaPoints(bars, period) {
  const out = []
  const k = 2 / (period + 1)
  let prev = null
  for (let i = 0; i < bars.length; i++) {
    const c = Number(bars[i].close) || 0
    prev = prev === null ? c : (c * k + prev * (1 - k))
    if (i >= period - 1) out.push({ time: bars[i].time, value: Number(prev.toFixed(4)) })
  }
  return out
}

function _toLwcTime(t) {
  if (typeof t === 'number' && Number.isFinite(t)) return t
  if (t && typeof t === 'object' && t.year && t.month && t.day) return t
  const s = String(t || '').trim()
  if (!s) return null
  if (s.length <= 10) return s
  const iso = s.replace(' ', 'T') + (s.length === 16 ? ':00Z' : 'Z')
  const ms = Date.parse(iso)
  return Number.isFinite(ms) ? Math.floor(ms / 1000) : s.slice(0, 10)
}

export function normLwcTimeKey(t) {
  if (t == null) return ''
  if (typeof t === 'number') return String(t)
  if (typeof t === 'object' && t.year && t.month && t.day) {
    return `${t.year}-${String(t.month).padStart(2, '0')}-${String(t.day).padStart(2, '0')}`
  }
  return String(t)
}

export const ProKlineV5 = {
  name: 'ProKlineV5',
  components: { KlineDrawBar },
  props: {
    data: { type: Object, default: null },
    theme: { type: String, default: 'light' },
    secid: { type: String, default: '' },
    interval: { type: String, default: '1d' },
    overlays: { type: Object, default: () => ({ ma5: true, ma20: true, boll: true, vol: true, macd: true, rsi: false }) },
    redlines: { type: Array, default: () => [] },
    loading: { type: Boolean, default: false },
    wantSnapshot: { type: Boolean, default: false },
  },
  emits: ['pick-marker', 'snapshot'],
  setup(props, { emit, expose }) {
    const elRef = ref(null)
    const drawCtrl = createKlineDrawingController({ persist: true })
    let chart = null
    let candleSeries = null
    let markersApi = null
    let markersByTime = {}
    let seriesMap = {}
    let activePriceLines = []
    let ro = null
    let rafId = 0
    let snapTimer = 0
    let lastPaneSig = ''
    let lastFitKey = ''
    let lastDrawingKey = ''
    let lastRenderedBars = []
    const subPaneLabels = ref([])
    const activeMarker = ref(null)
    const pinnedMarker = ref(false)

    function activeSubPanes(height) {
      const ov = props.overlays || {}
      const list = []
      if (ov.vol) list.push('vol')
      if (ov.macd) list.push('macd')
      if (ov.rsi) list.push('rsi')
      const maxSubs = height < 200 ? 1 : (height < 285 ? 2 : 3)
      return list.slice(0, maxSubs)
    }

    function updateSubPaneLabels(subs) {
      if (!subs.length) {
        subPaneLabels.value = []
        return
      }
      const mainFactor = subs.length === 1 ? 3.5 : (subs.length === 2 ? 2.8 : 2.4)
      const total = mainFactor + subs.length
      const nameMap = { vol: 'VOL', macd: 'MACD(12,26,9)', rsi: 'RSI(14)' }
      const out = []
      let acc = mainFactor
      for (const kind of subs) {
        // Account for bottom time axis (~24px) by mapping within top 92%
        const topPct = Number(((acc / total) * 92).toFixed(1))
        out.push({ kind, label: nameMap[kind] || kind.toUpperCase(), topPct })
        acc += 1
      }
      subPaneLabels.value = out
    }

    function themeOptions() {
      const dark = props.theme === 'dark'
      return {
        layout: {
          attributionLogo: false,
          background: { type: ColorType.Solid, color: dark ? '#131924' : '#ffffff' },
          textColor: dark ? '#94a3b8' : '#64748b',
          fontSize: 10,
          fontFamily: O2_CHART_FONT,
          panes: {
            separatorColor: dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.09)',
            separatorHoverColor: dark ? 'rgba(59,130,246,0.35)' : 'rgba(0,122,255,0.28)',
            enableResize: true,
          },
        },
        grid: {
          vertLines: { color: dark ? 'rgba(255,255,255,0.045)' : 'rgba(15,23,42,0.045)' },
          horzLines: { color: dark ? 'rgba(255,255,255,0.045)' : 'rgba(15,23,42,0.045)' },
        },
        crosshair: { mode: CrosshairMode.Normal },
        rightPriceScale: {
          borderColor: dark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.08)',
          scaleMargins: { top: 0.14, bottom: 0.08 },
        },
        timeScale: {
          borderColor: dark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.08)',
          timeVisible: false,
          rightOffset: Math.max(8, drawCtrl.state.extraRightBars || 0),
          minBarSpacing: 1.5,
        },
      }
    }

    function destroyChart() {
      drawCtrl.detach()
      markersApi = null
      candleSeries = null
      seriesMap = {}
      activePriceLines = []
      lastPaneSig = ''
      lastDrawingKey = ''
      if (chart) {
        try { chart.remove() } catch (_e) {}
        chart = null
      }
    }

    function buildChart(width, height, subs) {
      destroyChart()
      const el = elRef.value
      if (!el || width <= 0 || height <= 0) return
      const upHex = marketColorStore.upHex
      const dnHex = marketColorStore.downHex

      chart = createChart(el, { width, height, ...themeOptions() })
      candleSeries = chart.addSeries(CandlestickSeries, {
        upColor: upHex,
        downColor: dnHex,
        borderVisible: false,
        wickUpColor: upHex,
        wickDownColor: dnHex,
      }, 0)
      markersApi = createSeriesMarkers(candleSeries, [])
      chart.subscribeClick((param) => {
        if (!param || !param.time) {
          pinnedMarker.value = false
          activeMarker.value = null
          return
        }
        const mk = markersByTime[normLwcTimeKey(param.time)]
        if (mk) {
          if (mk.events && mk.events.length > 1) {
            activeMarker.value = mk
            pinnedMarker.value = true
          } else {
            emit('pick-marker', mk)
          }
        } else {
          pinnedMarker.value = false
          activeMarker.value = null
        }
      })
      chart.subscribeCrosshairMove((param) => {
        if (pinnedMarker.value) return
        if (!param || !param.time) {
          activeMarker.value = null
          return
        }
        const mk = markersByTime[normLwcTimeKey(param.time)]
        activeMarker.value = mk || null
      })

      // Overlay line series on pane 0
      seriesMap.ma5 = chart.addSeries(LineSeries, { color: '#007aff', lineWidth: 1.2, priceLineVisible: false, lastValueVisible: false }, 0)
      seriesMap.ma10 = chart.addSeries(LineSeries, { color: '#06b6d4', lineWidth: 1.2, priceLineVisible: false, lastValueVisible: false }, 0)
      seriesMap.ma20 = chart.addSeries(LineSeries, { color: '#f59e0b', lineWidth: 1.2, priceLineVisible: false, lastValueVisible: false }, 0)
      seriesMap.ma60 = chart.addSeries(LineSeries, { color: '#a855f7', lineWidth: 1.2, priceLineVisible: false, lastValueVisible: false }, 0)
      seriesMap.ema12 = chart.addSeries(LineSeries, { color: '#14b8a6', lineWidth: 1, lineStyle: 3, priceLineVisible: false, lastValueVisible: false }, 0)
      seriesMap.ema26 = chart.addSeries(LineSeries, { color: '#f97316', lineWidth: 1, lineStyle: 3, priceLineVisible: false, lastValueVisible: false }, 0)
      seriesMap.bollUp = chart.addSeries(LineSeries, { color: '#38bdf8', lineWidth: 1, lineStyle: 2, priceLineVisible: false, lastValueVisible: false }, 0)
      seriesMap.bollDn = chart.addSeries(LineSeries, { color: '#38bdf8', lineWidth: 1, lineStyle: 2, priceLineVisible: false, lastValueVisible: false }, 0)

      // Sub-panes (paneIndex 1..N)
      subs.forEach((kind, idx) => {
        const pi = idx + 1
        if (kind === 'vol') {
          seriesMap.vol = chart.addSeries(HistogramSeries, {
            priceFormat: { type: 'volume' },
            priceLineVisible: false,
            lastValueVisible: false,
          }, pi)
        } else if (kind === 'macd') {
          seriesMap.macdHist = chart.addSeries(HistogramSeries, { priceLineVisible: false, lastValueVisible: false }, pi)
          seriesMap.macdDif = chart.addSeries(LineSeries, { color: '#007aff', lineWidth: 1.1, priceLineVisible: false, lastValueVisible: false }, pi)
          seriesMap.macdDea = chart.addSeries(LineSeries, { color: '#f59e0b', lineWidth: 1.1, priceLineVisible: false, lastValueVisible: false }, pi)
        } else if (kind === 'rsi') {
          seriesMap.rsi = chart.addSeries(LineSeries, { color: '#8b5cf6', lineWidth: 1.3, priceLineVisible: false, lastValueVisible: true }, pi)
          try {
            seriesMap.rsi.createPriceLine({ price: 70, color: 'rgba(148,163,184,0.45)', lineWidth: 1, lineStyle: 3, axisLabelVisible: false })
            seriesMap.rsi.createPriceLine({ price: 30, color: 'rgba(148,163,184,0.45)', lineWidth: 1, lineStyle: 3, axisLabelVisible: false })
          } catch (_e) {}
        }
      })

      // Apply balanced stretch factors across panes
      try {
        const panes = chart.panes()
        if (panes && panes.length > 1) {
          const mainFactor = subs.length === 1 ? 3.5 : (subs.length === 2 ? 2.8 : 2.4)
          panes[0].setStretchFactor(mainFactor)
          for (let i = 1; i < panes.length; i++) {
            panes[i].setStretchFactor(1.0)
          }
        }
      } catch (_e) {}

      updateSubPaneLabels(subs)
      lastPaneSig = subs.join('|')
      drawCtrl.attach(chart, candleSeries, () => lastRenderedBars)
    }

    function renderAll() {
      const el = elRef.value
      const d = props.data
      if (!el || !d || !Array.isArray(d.bars) || !d.bars.length) return
      const w = el.clientWidth
      const h = el.clientHeight
      if (w <= 0 || h <= 0) return

      const subs = activeSubPanes(h)
      const paneSig = subs.join('|')
      if (!chart || paneSig !== lastPaneSig) {
        buildChart(w, h, subs)
      } else {
        chart.applyOptions(themeOptions())
      }
      if (!chart || !candleSeries) return

      const upHex = marketColorStore.upHex
      const dnHex = marketColorStore.downHex
      candleSeries.applyOptions({ upColor: upHex, downColor: dnHex, wickUpColor: upHex, wickDownColor: dnHex })

      const bars = _dedupSortBars(d.bars)
      lastRenderedBars = bars
      candleSeries.setData(bars.map((b) => ({
        time: b.time, open: Number(b.open), high: Number(b.high), low: Number(b.low), close: Number(b.close),
      })))

      const ov = props.overlays || {}
      const ind = d.indicators || {}
      const cleanLine = (arr, key = 'value') => _dedupSortBars(arr || [])
        .map((x) => ({ time: x.time, value: Number(x[key]) }))
        .filter((x) => Number.isFinite(x.value))

      seriesMap.ma5.setData(ov.ma5 !== false ? cleanLine(ind.ma5) : [])
      seriesMap.ma10.setData(ov.ma10 ? _calcSmaPoints(bars, 10) : [])
      seriesMap.ma20.setData(ov.ma20 !== false ? cleanLine(ind.ma20) : [])
      seriesMap.ma60.setData(ov.ma60 ? cleanLine(ind.ma60) : [])
      seriesMap.ema12.setData(ov.ema12 ? _calcEmaPoints(bars, 12) : [])
      seriesMap.ema26.setData(ov.ema26 ? _calcEmaPoints(bars, 26) : [])
      const bollArr = ov.boll ? _dedupSortBars(ind.boll || []) : []
      seriesMap.bollUp.setData(bollArr.map((x) => ({ time: x.time, value: Number(x.upper) })).filter((x) => Number.isFinite(x.value)))
      seriesMap.bollDn.setData(bollArr.map((x) => ({ time: x.time, value: Number(x.lower) })).filter((x) => Number.isFinite(x.value)))

      const upAlpha = marketColorStore.isCn ? 'rgba(225,29,72,0.52)' : 'rgba(16,185,129,0.52)'
      const dnAlpha = marketColorStore.isCn ? 'rgba(16,185,129,0.52)' : 'rgba(225,29,72,0.52)'
      if (seriesMap.vol) {
        seriesMap.vol.setData(bars.map((b) => ({
          time: b.time,
          value: Number(b.volume) || 0,
          color: b.close >= b.open ? upAlpha : dnAlpha,
        })))
      }
      if (seriesMap.macdHist) {
        const macdArr = _dedupSortBars(ind.macd || [])
        seriesMap.macdHist.setData(macdArr.map((x) => {
          const v = Number(x.hist)
          return Number.isFinite(v) ? { time: x.time, value: v, color: v >= 0 ? upAlpha : dnAlpha } : null
        }).filter(Boolean))
        seriesMap.macdDif.setData(macdArr.map((x) => ({ time: x.time, value: Number(x.dif) })).filter((x) => Number.isFinite(x.value)))
        seriesMap.macdDea.setData(macdArr.map((x) => ({ time: x.time, value: Number(x.dea) })).filter((x) => Number.isFinite(x.value)))
      }
      if (seriesMap.rsi) {
        seriesMap.rsi.setData(cleanLine(ind.rsi14))
      }

      // Price redlines
      for (const pl of activePriceLines) {
        try { candleSeries.removePriceLine(pl) } catch (_e) {}
      }
      activePriceLines = []
      for (const rl of (props.redlines || [])) {
        const pr = Number(rl && rl.price)
        if (!Number.isFinite(pr)) continue
        try {
          activePriceLines.push(candleSeries.createPriceLine({
            price: pr,
            color: (rl && rl.color) || '#f43f5e',
            lineWidth: 1.5,
            lineStyle: 2,
            axisLabelVisible: true,
            title: (rl && rl.label) || L('Alert', '预警线'),
          }))
        } catch (_e) {}
      }

      markersByTime = {}
      const normMarkers = Array.isArray(d.markers)
        ? d.markers.map((m) => ({ ...m, time: _toLwcTime(m.time) })).filter((m) => m && m.time != null)
        : []
      for (const m of normMarkers) {
        const k = normLwcTimeKey(m.time)
        if (k && !markersByTime[k]) markersByTime[k] = m
      }
      if (markersApi) {
        markersApi.setMarkers(normMarkers)
      }

      const sid = props.secid || (d && d.secid) || ''
      const iv = props.interval || (d && d.interval) || '1d'
      const drawKey = `${sid}|${iv}`
      if (sid && drawKey !== lastDrawingKey) {
        lastDrawingKey = drawKey
        drawCtrl.load(sid, iv)
      }

      const fitKey = `${sid}|${iv}|${bars.length}|${bars[bars.length - 1].time}`
      if (fitKey !== lastFitKey) {
        lastFitKey = fitKey
        chart.timeScale().fitContent()
      }
      if (props.wantSnapshot && bars.length) {
        clearTimeout(snapTimer)
        snapTimer = setTimeout(() => {
          const url = capturePng()
          if (url) emit('snapshot', url)
        }, 420)
      }
    }

    function zoomChart(factor) {
      if (!chart) return
      const ts = chart.timeScale()
      const range = ts.getVisibleLogicalRange()
      if (!range) return
      const center = (range.from + range.to) / 2
      const half = Math.max(4, ((range.to - range.from) / 2) * factor)
      ts.setVisibleLogicalRange({ from: center - half, to: center + half })
    }

    function resetZoom() {
      if (chart) chart.timeScale().fitContent()
    }

    function capturePng() {
      if (!chart || typeof chart.takeScreenshot !== 'function') return ''
      try {
        return chart.takeScreenshot(true, false).toDataURL('image/png')
      } catch (_e) {
        return ''
      }
    }

    expose({ capturePng })

    onMounted(() => {
      nextTick(() => {
        renderAll()
        if (elRef.value && typeof ResizeObserver !== 'undefined') {
          ro = new ResizeObserver((entries) => {
            const cr = entries[0] && entries[0].contentRect
            if (!cr || cr.width <= 0 || cr.height <= 0) return
            const w = Math.floor(cr.width)
            const h = Math.floor(cr.height)
            if (rafId) cancelAnimationFrame(rafId)
            rafId = requestAnimationFrame(() => {
              rafId = 0
              if (!elRef.value) return
              const wantSig = activeSubPanes(h).join('|')
              if (!chart || wantSig !== lastPaneSig) renderAll()
              else chart.applyOptions({ width: w, height: h })
            })
          })
          ro.observe(elRef.value)
        }
      })
    })

    watch(
      () => [props.data, props.theme, props.secid, props.interval, props.overlays, props.redlines, marketColorStore.scheme],
      () => nextTick(renderAll),
      { deep: true },
    )
    watch(
      () => drawCtrl.state.extraRightBars,
      (bars) => {
        if (chart) {
          chart.applyOptions({ timeScale: { rightOffset: Math.max(8, bars || 0) } })
          chart.timeScale().fitContent()
        }
      },
    )

    onBeforeUnmount(() => {
      clearTimeout(snapTimer)
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0 }
      if (ro) { ro.disconnect(); ro = null }
      destroyChart()
    })

    function onPickClusterEvent(ev) {
      pinnedMarker.value = false
      activeMarker.value = null
      emit('pick-marker', { news_id: ev.id, id: ev.id, time: ev.time, title: ev.title })
    }

    return { elRef, drawCtrl, subPaneLabels, activeMarker, pinnedMarker, onPickClusterEvent, zoomChart, resetZoom, L, newsTitle }
  },
  template: `
    <div class="kl-wrap" style="position:relative;width:100%;height:100%;min-height:0" @wheel.stop>
      <div v-if="!data || !data.bars || !data.bars.length" class="hint"
           style="position:absolute;inset:0;z-index:2;display:flex;align-items:center;justify-content:center;font-size:12px;pointer-events:none">
        {{ loading ? L('Loading K-line…', '加载 K 线中…') : ((data && data.error) || L('No K-line data', '暂无 K 线数据')) }}
      </div>
      <div ref="elRef" style="width:100%;height:100%;min-height:0"></div>
      <kline-draw-bar v-if="data && data.bars && data.bars.length" :ctrl="drawCtrl" />
      <div v-if="activeMarker && activeMarker.events && activeMarker.events.length" class="kl-ev-pop" @click.stop>
        <div class="kl-ev-head">
          <span class="ft-mono">{{ activeMarker.time }}</span>
          <span v-if="activeMarker.anomaly" class="kl-ev-anom">{{ L('Catalyst', '异动催化') }}</span>
          <span class="hint ft-mono" style="margin-left:auto">{{ activeMarker.events.length }} {{ L('items', '条') }}</span>
          <button v-if="pinnedMarker" type="button" class="kl-ev-x" @click="pinnedMarker = false; activeMarker = null">×</button>
        </div>
        <div v-for="ev in activeMarker.events" :key="ev.id" class="kl-ev-row" @click="onPickClusterEvent(ev)">
          <span class="kl-ev-dot" :style="{ background: ev.sentiment === 'bullish' ? 'var(--up)' : (ev.sentiment === 'bearish' ? 'var(--down)' : '#3b82f6') }"></span>
          <span class="kl-ev-ttl">{{ newsTitle(ev) }}</span>
        </div>
      </div>
      <div v-if="data && data.bars && data.bars.length && !drawCtrl.state.expanded && !drawCtrl.state.activeTool" class="kl-ma-legend">
        <span v-if="overlays && overlays.ma5 !== false" style="color:#007aff">MA5</span>
        <span v-if="overlays && overlays.ma10" style="color:#06b6d4">MA10</span>
        <span v-if="overlays && overlays.ma20 !== false" style="color:#f59e0b">MA20</span>
        <span v-if="overlays && overlays.ma60" style="color:#a855f7">MA60</span>
        <span v-if="overlays && overlays.boll" style="color:#38bdf8">BOLL</span>
      </div>
      <span v-for="sp in subPaneLabels" :key="sp.kind" class="kl-pane-tag" :style="{ top: sp.topPct + '%' }">{{ sp.label }}</span>
      <div v-if="data && data.bars && data.bars.length" class="kl-zoom-tools">
        <button type="button" class="kl-z-btn" :title="L('Zoom In', '放大')" :aria-label="L('Zoom In', '放大')" @click.stop="zoomChart(0.72)">+</button>
        <button type="button" class="kl-z-btn" :title="L('Zoom Out', '缩小')" :aria-label="L('Zoom Out', '缩小')" @click.stop="zoomChart(1.38)">−</button>
        <button type="button" class="kl-z-btn" style="width:auto;padding:0 5px;font-size:10px" :title="L('Reset View', '还原缩放视图')" :aria-label="L('Reset View', '还原缩放视图')" @click.stop="resetZoom">1:1</button>
      </div>
    </div>
  `,
}

// ---------------------------------------------------------------------------
// LightweightLiveChart: Custom Python Live Script Renderer for Lightweight Charts v5
// Supports custom bars (OHLC / line / area), overlays, markers, multi-subpanes,
// dynamic priceLines, and full persistent drawing tools.
// ---------------------------------------------------------------------------
function _lwLineStyleCode(ls) {
  if (ls === 'dashed') return 2
  if (ls === 'dotted') return 3
  return 0
}

export const LightweightLiveChart = {
  name: 'LightweightLiveChart',
  components: { KlineDrawBar },
  props: {
    spec: { type: Object, required: true },
    theme: { type: String, default: 'light' },
    widgetId: { type: String, default: '' },
    height: { type: String, default: '100%' },
    wantSnapshot: { type: Boolean, default: false },
  },
  emits: ['snapshot'],
  setup(props, { emit, expose }) {
    const elRef = ref(null)
    const drawCtrl = createKlineDrawingController({ persist: true })
    const subPaneLabels = ref([])
    let chart = null
    let mainSeries = null
    let markersApi = null
    let ro = null
    let rafId = 0
    let snapTimer = 0
    let lastRenderedBars = []
    let lastDrawingKey = ''
    let lastFitKey = ''

    function destroyChart() {
      drawCtrl.detach()
      markersApi = null
      mainSeries = null
      lastDrawingKey = ''
      if (chart) {
        try { chart.remove() } catch (_e) {}
        chart = null
      }
    }

    function themeOptions() {
      const dark = props.theme === 'dark'
      return {
        layout: {
          attributionLogo: false,
          background: { type: ColorType.Solid, color: dark ? '#131924' : '#ffffff' },
          textColor: dark ? '#94a3b8' : '#64748b',
          fontSize: 10,
          fontFamily: O2_CHART_FONT,
          panes: {
            separatorColor: dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.09)',
            separatorHoverColor: dark ? 'rgba(59,130,246,0.35)' : 'rgba(0,122,255,0.28)',
            enableResize: true,
          },
        },
        grid: {
          vertLines: { color: dark ? 'rgba(255,255,255,0.045)' : 'rgba(15,23,42,0.045)' },
          horzLines: { color: dark ? 'rgba(255,255,255,0.045)' : 'rgba(15,23,42,0.045)' },
        },
        crosshair: { mode: CrosshairMode.Normal },
        rightPriceScale: {
          borderColor: dark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.08)',
          scaleMargins: { top: 0.14, bottom: 0.08 },
        },
        timeScale: {
          borderColor: dark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.08)',
          timeVisible: false,
          rightOffset: Math.max(8, drawCtrl.state.extraRightBars || 0),
          minBarSpacing: 1.5,
        },
      }
    }

    function renderAll() {
      const el = elRef.value
      const sp = props.spec
      if (!el || !sp || !Array.isArray(sp.bars) || !sp.bars.length) return
      const w = el.clientWidth
      const h = el.clientHeight
      if (w <= 0 || h <= 0) return

      destroyChart()
      const upHex = marketColorStore.upHex
      const dnHex = marketColorStore.downHex
      const upAlpha = marketColorStore.isCn ? 'rgba(225,29,72,0.52)' : 'rgba(16,185,129,0.52)'
      const dnAlpha = marketColorStore.isCn ? 'rgba(16,185,129,0.52)' : 'rgba(225,29,72,0.52)'

      chart = createChart(el, { width: w, height: h, ...themeOptions() })
      const bars = _dedupSortBars(sp.bars)
      lastRenderedBars = bars

      const cType = String(sp.chartType || 'candlestick').toLowerCase()
      if (cType === 'area') {
        mainSeries = chart.addSeries(AreaSeries, {
          lineColor: '#007aff',
          topColor: 'rgba(0,122,255,0.22)',
          bottomColor: 'rgba(0,122,255,0.01)',
          lineWidth: 2,
        }, 0)
        mainSeries.setData(bars.map((b) => ({ time: b.time, value: Number(b.close ?? b.value) })))
      } else if (cType === 'line') {
        mainSeries = chart.addSeries(LineSeries, { color: '#007aff', lineWidth: 2 }, 0)
        mainSeries.setData(bars.map((b) => ({ time: b.time, value: Number(b.close ?? b.value) })))
      } else {
        mainSeries = chart.addSeries(CandlestickSeries, {
          upColor: upHex,
          downColor: dnHex,
          borderVisible: false,
          wickUpColor: upHex,
          wickDownColor: dnHex,
        }, 0)
        mainSeries.setData(bars.map((b) => ({
          time: b.time,
          open: Number(b.open),
          high: Number(b.high),
          low: Number(b.low),
          close: Number(b.close),
        })))
      }

      // Custom overlays on pane 0
      for (const ov of (sp.overlays || [])) {
        const pts = _dedupSortBars(ov.data || [])
          .map((x) => ({ time: x.time, value: Number(x.value) }))
          .filter((x) => Number.isFinite(x.value))
        if (!pts.length) continue
        const s = ov.kind === 'area'
          ? chart.addSeries(AreaSeries, {
              lineColor: ov.color || '#007aff',
              topColor: (ov.color || '#007aff') + '30',
              bottomColor: 'rgba(0,0,0,0)',
              lineWidth: Number(ov.lineWidth) || 1.4,
              priceLineVisible: false,
              lastValueVisible: false,
            }, 0)
          : chart.addSeries(LineSeries, {
              color: ov.color || '#007aff',
              lineWidth: Number(ov.lineWidth) || 1.4,
              lineStyle: _lwLineStyleCode(ov.lineStyle),
              priceLineVisible: false,
              lastValueVisible: false,
            }, 0)
        s.setData(pts)
      }

      // Dynamic priceLines
      for (const pl of (sp.priceLines || [])) {
        const pr = Number(pl && pl.price)
        if (!Number.isFinite(pr)) continue
        try {
          mainSeries.createPriceLine({
            price: pr,
            color: (pl && pl.color) || '#f43f5e',
            lineWidth: 1.5,
            lineStyle: _lwLineStyleCode(pl && pl.lineStyle),
            axisLabelVisible: true,
            title: (pl && pl.label) || '',
          })
        } catch (_e) {}
      }

      // Markers (signals / buy-sell arrows)
      markersApi = createSeriesMarkers(mainSeries, [])
      if (Array.isArray(sp.markers) && sp.markers.length) {
        const sortedMk = sp.markers.slice().sort((a, b) => (a.time < b.time ? -1 : a.time > b.time ? 1 : 0))
        markersApi.setMarkers(sortedMk)
      }

      // Sub-panes: optional volume + custom subpanes
      const paneEntries = []
      if (sp.showVolume) {
        paneEntries.push({ kind: '__vol__', name: 'VOL' })
      }
      for (const sub of (sp.subpanes || [])) {
        if (sub && Array.isArray(sub.series) && sub.series.length) {
          paneEntries.push({ kind: '__custom__', name: sub.name || L('Factor', '因子'), sub })
        }
      }
      const maxSubs = h < 200 ? 1 : (h < 285 ? 2 : 3)
      const activeEntries = paneEntries.slice(0, maxSubs)

      activeEntries.forEach((entry, idx) => {
        const pi = idx + 1
        if (entry.kind === '__vol__') {
          const vs = chart.addSeries(HistogramSeries, {
            priceFormat: { type: 'volume' },
            priceLineVisible: false,
            lastValueVisible: false,
          }, pi)
          vs.setData(bars.map((b) => ({
            time: b.time,
            value: Number(b.volume) || 0,
            color: b.close >= b.open ? upAlpha : dnAlpha,
          })))
        } else {
          const sub = entry.sub
          let firstSer = null
          for (const ss of (sub.series || [])) {
            const pts = _dedupSortBars(ss.data || [])
              .map((x) => ({ time: x.time, value: Number(x.value), color: x.color }))
              .filter((x) => Number.isFinite(x.value))
            if (!pts.length) continue
            if (ss.kind === 'bar') {
              const hs = chart.addSeries(HistogramSeries, {
                color: ss.color || '#8b5cf6',
                priceLineVisible: false,
                lastValueVisible: false,
              }, pi)
              hs.setData(pts.map((p) => ({
                time: p.time,
                value: p.value,
                color: p.color || (p.value >= 0 ? upAlpha : dnAlpha),
              })))
              if (!firstSer) firstSer = hs
            } else {
              const ls = chart.addSeries(LineSeries, {
                color: ss.color || '#8b5cf6',
                lineWidth: 1.4,
                priceLineVisible: false,
                lastValueVisible: true,
              }, pi)
              ls.setData(pts.map((p) => ({ time: p.time, value: p.value })))
              if (!firstSer) firstSer = ls
            }
          }
          if (firstSer && Array.isArray(sub.levels)) {
            for (const lv of sub.levels) {
              const n = Number(lv)
              if (!Number.isFinite(n)) continue
              try {
                firstSer.createPriceLine({ price: n, color: 'rgba(148,163,184,0.45)', lineWidth: 1, lineStyle: 3, axisLabelVisible: false })
              } catch (_e) {}
            }
          }
        }
      })

      // Pane stretch factors + sub-pane corner labels
      const labels = []
      try {
        const panes = chart.panes()
        if (panes && panes.length > 1) {
          const mainFactor = activeEntries.length === 1 ? 3.5 : (activeEntries.length === 2 ? 2.8 : 2.4)
          const total = mainFactor + activeEntries.length
          panes[0].setStretchFactor(mainFactor)
          for (let i = 1; i < panes.length; i++) {
            panes[i].setStretchFactor(1.0)
          }
          let acc = mainFactor
          for (let i = 0; i < activeEntries.length; i++) {
            labels.push({ key: i, label: activeEntries[i].name, topPct: Number(((acc / total) * 92).toFixed(1)) })
            acc += 1
          }
        }
      } catch (_e) {}
      subPaneLabels.value = labels

      // Attach interactive drawing tools (synced by secid or widgetId)
      drawCtrl.attach(chart, mainSeries, () => lastRenderedBars)
      const drawSecid = sp.secid || (props.widgetId ? `cw:${props.widgetId}` : '')
      const drawIv = sp.interval || '1d'
      const dKey = `${drawSecid}|${drawIv}`
      if (drawSecid) {
        lastDrawingKey = dKey
        drawCtrl.load(drawSecid, drawIv)
      }

      const fitKey = `${drawSecid}|${drawIv}|${bars.length}|${bars[bars.length - 1].time}`
      if (fitKey !== lastFitKey) {
        lastFitKey = fitKey
      }
      chart.timeScale().fitContent()
      if (props.wantSnapshot && bars.length) {
        clearTimeout(snapTimer)
        snapTimer = setTimeout(() => {
          const url = capturePng()
          if (url) emit('snapshot', url)
        }, 420)
      }
    }

    function zoomChart(factor) {
      if (!chart) return
      const ts = chart.timeScale()
      const range = ts.getVisibleLogicalRange()
      if (!range) return
      const center = (range.from + range.to) / 2
      const half = Math.max(4, ((range.to - range.from) / 2) * factor)
      ts.setVisibleLogicalRange({ from: center - half, to: center + half })
    }

    function resetZoom() {
      if (chart) chart.timeScale().fitContent()
    }

    function capturePng() {
      if (!chart || typeof chart.takeScreenshot !== 'function') return ''
      try {
        return chart.takeScreenshot(true, false).toDataURL('image/png')
      } catch (_e) {
        return ''
      }
    }

    expose({ capturePng })

    onMounted(() => {
      nextTick(() => {
        renderAll()
        if (elRef.value && typeof ResizeObserver !== 'undefined') {
          ro = new ResizeObserver((entries) => {
            const cr = entries[0] && entries[0].contentRect
            if (!cr || cr.width <= 0 || cr.height <= 0) return
            const w = Math.floor(cr.width)
            const h = Math.floor(cr.height)
            if (rafId) cancelAnimationFrame(rafId)
            rafId = requestAnimationFrame(() => {
              rafId = 0
              if (!elRef.value) return
              if (!chart) renderAll()
              else chart.applyOptions({ width: w, height: h })
            })
          })
          ro.observe(elRef.value)
        }
      })
    })

    watch(() => [props.spec, props.theme, marketColorStore.scheme], () => nextTick(renderAll))
    watch(() => drawCtrl.state.extraRightBars, (bars) => {
      if (chart) {
        chart.applyOptions({ timeScale: { rightOffset: Math.max(8, bars || 0) } })
        chart.timeScale().fitContent()
      }
    })

    onBeforeUnmount(() => {
      clearTimeout(snapTimer)
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0 }
      if (ro) { ro.disconnect(); ro = null }
      destroyChart()
    })

    return { elRef, drawCtrl, subPaneLabels, zoomChart, resetZoom, L }
  },
  template: `
    <div class="kl-wrap" :style="{ position: 'relative', width: '100%', height: height, minHeight: 0 }" @wheel.stop>
      <div ref="elRef" style="width:100%;height:100%;min-height:0"></div>
      <kline-draw-bar v-if="spec && spec.bars && spec.bars.length" :ctrl="drawCtrl" />
      <div v-if="spec && spec.overlays && spec.overlays.length && !drawCtrl.state.expanded && !drawCtrl.state.activeTool" class="kl-ma-legend">
        <span v-for="ov in spec.overlays" :key="ov.name" :style="{ color: ov.color || '#007aff' }">{{ ov.name }}</span>
      </div>
      <span v-for="sp in subPaneLabels" :key="sp.key" class="kl-pane-tag" :style="{ top: sp.topPct + '%' }">{{ sp.label }}</span>
      <div v-if="spec && spec.bars && spec.bars.length" class="kl-zoom-tools">
        <button type="button" class="kl-z-btn" :title="L('Zoom In', '放大')" :aria-label="L('Zoom In', '放大')" @click.stop="zoomChart(0.72)">+</button>
        <button type="button" class="kl-z-btn" :title="L('Zoom Out', '缩小')" :aria-label="L('Zoom Out', '缩小')" @click.stop="zoomChart(1.38)">−</button>
        <button type="button" class="kl-z-btn" style="width:auto;padding:0 5px;font-size:10px" :title="L('Reset View', '还原缩放视图')" :aria-label="L('Reset View', '还原缩放视图')" @click.stop="resetZoom">1:1</button>
      </div>
    </div>
  `,
}
