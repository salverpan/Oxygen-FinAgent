import { reactive, ref, nextTick } from 'vue/dist/vue.esm-bundler.js'
import { DrawingManager } from 'lightweight-charts-drawing'
import { L, isEn } from './i18n.js'
import { pushUndoToast } from './undo_toast.js'
import { klineDrawingBus } from './kline_bus.js'
export { klineDrawingBus }

const O2_CHART_FONT = '"Inter", "PingFang SC", "Microsoft YaHei UI", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif'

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
// Cross-view drawing sync bus (re-exported from ./kline_bus.js)
// ---------------------------------------------------------------------------
let _instanceSeq = 1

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
