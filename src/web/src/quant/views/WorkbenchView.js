import { ref, reactive, computed, watch } from 'vue/dist/vue.esm-bundler.js'
import { O2Echarts, SymbolPicker } from '../../widgets_hub.js'
import {
  TradeKlineReplay,
  QuantStatsSyncedChart,
  buildRollingChartOpt,
  buildRetHistOpt,
  buildIndustryExposureOpt,
  buildImportanceChartOpt,
  buildSweepHeatmapOpt,
} from '../charts.js'
import {
  STRATEGY_PRESETS,
  QUICK_SYMBOLS,
  BENCHMARK_OPTIONS,
  INTERVAL_OPTIONS,
  FACTOR_SETS,
  CODE_SNIPPETS,
  SWEEP_DEFAULTS,
  ICONS,
} from '../constants.js'
import {
  fmtSigned,
  clsVal,
  formatJobSnapshot,
  isFormOutOfSyncWithJob,
  summarizeRunDiff,
} from '../store.js'
import { qGet } from '../api.js'
import { L, isEn, i18nStore } from '../../i18n.js'

const SPARKLE_ICO = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="M8 1.8l1.35 3.65L13 6.8l-3.65 1.35L8 11.8l-1.35-3.65L3 6.8l3.65-1.35L8 1.8z"/><path d="M12.7 11.2l.55 1.5 1.5.55-1.5.55-.55 1.5-.55-1.5-1.5-.55 1.5-.55.55-1.5z"/></svg>'

export const WorkbenchView = {
  name: 'WorkbenchView',
  components: { O2Echarts, SymbolPicker, TradeKlineReplay, QuantStatsSyncedChart },
  props: {
    dark: { type: Boolean, default: false },
    colorScheme: { type: String, default: 'cn' },
    watchlist: { type: Array, default: () => [] },
    showRunsRail: { type: Boolean, default: true },
    showRightRail: { type: Boolean, default: true },
    showBottomDock: { type: Boolean, default: true },
    leftWidth: { type: Number, default: 236 },
    rightWidth: { type: Number, default: 316 },
    dockHeight: { type: Number, default: 210 },
    btForm: { type: Object, required: true },
    btJobs: { type: Array, default: () => [] },
    activeBtJob: { type: Object, default: null },
    activeSweepJob: { type: Object, default: null },
    compareIds: { type: Array, default: () => [] },
    compareRuns: { type: Array, default: () => [] },
    pinnedJobIds: { type: Array, default: () => [] },
    customJobTitles: { type: Object, default: () => ({}) },
    allFactors: { type: Array, default: () => [] },
    vectorbtTemplates: { type: Array, default: () => [] },
    universeOptions: { type: Array, default: () => [] },
    isBtRunning: { type: Boolean, default: false },
    isSweepRunning: { type: Boolean, default: false },
  },
  emits: [
    'update:leftWidth',
    'update:rightWidth',
    'update:dockHeight',
    'select-job',
    'delete-job',
    'toggle-compare',
    'clear-compare',
    'toggle-pin-job',
    'rename-job',
    'restore-job-params',
    'set-quick-date',
    'apply-preset',
    'run-backtest',
    'run-sweep',
    'apply-sweep-cell',
    'export-report',
    'ask-ai',
    'toggle-bottom-dock',
  ],
  setup(props, { emit }) {
    const runsFilter = ref('all')
    const runsSort = ref('time')
    const runsQuery = ref('')
    const editingJobId = ref('')
    const editingTitle = ref('')

    const rightRailMode = ref('config')
    const mainView = ref('equity')
    const dockTab = ref('trades')
    const tradeFilter = ref('all')
    const equityLogScale = ref(false)
    const equityRange = ref('ALL')
    const equityFocusRange = ref(null)
    const sweepMetric = ref('sharpe')
    const showCodePane = ref(false)
    const codeAreaRef = ref(null)
    const codeGutterRef = ref(null)

    // K-line Replay State (supports both built-in single-asset replay and on-demand multi-asset symbol replay)
    const focusedTrade = ref(null)
    const selectedKlineSymbol = ref('')
    const dynamicReplay = ref(null)
    const klineLoading = ref(false)

    // Sweep Custom Grid Config
    const sweepCfg = reactive({ xMin: 4, xMax: 28, xStep: 4, yMin: 20, yMax: 120, yStep: 20, xLabel: '快线', yLabel: '慢线' })
    function syncSweepDefaults(strat) {
      const def = SWEEP_DEFAULTS[strat] || SWEEP_DEFAULTS.dual_ma
      sweepCfg.xLabel = isEn.value ? (def.xLabel_en || def.xLabel) : def.xLabel
      sweepCfg.xMin = def.xMin; sweepCfg.xMax = def.xMax; sweepCfg.xStep = def.xStep
      sweepCfg.yLabel = isEn.value ? (def.yLabel_en || def.yLabel) : def.yLabel
      sweepCfg.yMin = def.yMin; sweepCfg.yMax = def.yMax; sweepCfg.yStep = def.yStep
    }
    syncSweepDefaults(props.btForm.strategy)
    watch(() => i18nStore.lang, () => syncSweepDefaults(props.btForm.strategy))
    watch(() => props.btForm.strategy, (s) => {
      syncSweepDefaults(s)
      if (s === 'custom_code') showCodePane.value = true
    })

    const btResult = computed(() => (props.activeBtJob && props.activeBtJob.result && props.activeBtJob.result.ok ? props.activeBtJob.result : null))
    const sweepResult = computed(() => (props.activeSweepJob && props.activeSweepJob.result && props.activeSweepJob.result.ok ? props.activeSweepJob.result : null))
    const isSingleAssetStrategy = computed(() => props.btForm.engine === 'vectorbt' && props.btForm.strategy !== 'etf_momentum_rotation')
    const canSweep = computed(() => props.btForm.engine === 'vectorbt' && !['factor_timing', 'custom_code'].includes(props.btForm.strategy))

    const jobSnapshotText = computed(() => formatJobSnapshot(props.activeBtJob))
    const isFormDirty = computed(() => isFormOutOfSyncWithJob(props.btForm, props.activeBtJob))
    const jobEngineTag = computed(() => {
      const p = props.activeBtJob && props.activeBtJob.params
      if (!p) return ''
      if (p.engine === 'qlib') return L('Multi-Factor', '多因子')
      if (p.strategy === 'custom_python') return L('Custom', '自定义')
      if (p.strategy === 'etf_momentum_rotation') return L('Rotation', '轮动')
      return L('Timing', '择时')
    })
    const jobMetaChips = computed(() => {
      const chips = []
      const res = btResult.value
      const job = props.activeBtJob
      const titleStr = String((job && props.customJobTitles[job.id]) || (res && res.meta && res.meta.strategy_label) || (job && job.title) || '')
      if (res && res.series && res.series.dates && res.series.dates.length >= 2) {
        chips.push({ kind: 'date', text: `${res.series.dates[0]} → ${res.series.dates[res.series.dates.length - 1]}` })
      }
      const snap = jobSnapshotText.value || ''
      if (snap) {
        for (const rawPart of snap.split(' · ')) {
          const part = rawPart.trim()
          if (!part) continue
          // Avoid repeating tokens already displayed in the title (e.g. ta_rsi14, 120D)
          if (titleStr.includes(part)) continue
          const isCost = /bps$/i.test(part)
          const formatted = isCost
            ? part.replace(/佣金\s*([0-9.]+)\s*\/\s*滑点\s*([0-9.]+)\s*bps/, (_, c, s) => L(`Cost ${c}/${s} bps`, `佣金 ${c} / 滑点 ${s} bps`))
            : part
          chips.push({ kind: isCost ? 'cost' : 'param', text: formatted })
        }
      }
      return chips
    })

    // Runs filtering, pinning & sorting
    const displayJobs = computed(() => {
      const q = runsQuery.value.trim().toLowerCase()
      const pinnedSet = new Set(props.pinnedJobIds || [])
      const list = (props.btJobs || []).filter((j) => {
        if (runsFilter.value !== 'all' && !(j.engine || '').toLowerCase().includes(runsFilter.value)) return false
        if (!q) return true
        const title = (props.customJobTitles[j.id] || j.title || '').toLowerCase()
        return title.includes(q)
      })
      return list.sort((a, b) => {
        const pa = pinnedSet.has(a.id) ? 1 : 0
        const pb = pinnedSet.has(b.id) ? 1 : 0
        if (pa !== pb) return pb - pa
        if (runsSort.value === 'sharpe') {
          const sa = a.summary && a.summary.sharpe != null ? Number(a.summary.sharpe) : -999
          const sb = b.summary && b.summary.sharpe != null ? Number(b.summary.sharpe) : -999
          return sb - sa
        }
        if (runsSort.value === 'return') {
          const ra = a.summary && a.summary.total_return != null ? Number(a.summary.total_return) : -9999
          const rb = b.summary && b.summary.total_return != null ? Number(b.summary.total_return) : -9999
          return rb - ra
        }
        return (b.created_at || 0) - (a.created_at || 0)
      })
    })

    // Traded symbols list for K-line replay selector
    const klineSymbolOptions = computed(() => {
      const r = btResult.value
      if (!r) return []
      if (r.kline_replay && r.kline_replay.symbol) {
        return [{ symbol: r.kline_replay.symbol, name: r.kline_replay.name || r.kline_replay.symbol }]
      }
      const seen = new Map()
      for (const tr of (r.trades || [])) {
        if (tr.symbol && !seen.has(tr.symbol)) seen.set(tr.symbol, tr.name || tr.symbol)
      }
      for (const h of (r.latest_holdings || [])) {
        if (h.symbol && !seen.has(h.symbol)) seen.set(h.symbol, h.name || h.symbol)
      }
      return [...seen.entries()].slice(0, 40).map(([symbol, name]) => ({ symbol, name }))
    })

    const activeReplay = computed(() => {
      const r = btResult.value
      if (!r) return null
      if (r.kline_replay && (!selectedKlineSymbol.value || selectedKlineSymbol.value === r.kline_replay.symbol)) {
        return r.kline_replay
      }
      return dynamicReplay.value
    })

    function toMarketSecid(sym) {
      if (sym.endsWith('.SH')) return '1.' + sym.slice(0, -3)
      if (sym.endsWith('.SZ')) return '0.' + sym.slice(0, -3)
      if (sym.endsWith('.HK')) return '116.' + sym.slice(0, -3).padStart(5, '0')
      return sym
    }

    function computeEmaOverlay(bars, span, color, name) {
      if (!bars.length) return null
      const alpha = 2 / (span + 1)
      let cur = bars[0].close
      const data = bars.map((b, i) => {
        cur = i === 0 ? b.close : (b.close * alpha + cur * (1 - alpha))
        return { time: b.time, value: Number(cur.toFixed(4)) }
      })
      return { name, color, data }
    }

    async function loadSymbolReplay(sym, tradeToFocus = null) {
      if (!sym || !btResult.value) return
      const r = btResult.value
      selectedKlineSymbol.value = sym
      if (r.kline_replay && r.kline_replay.symbol === sym) {
        dynamicReplay.value = null
        if (tradeToFocus) focusedTrade.value = { ...tradeToFocus, _ts: Date.now() }
        return
      }
      klineLoading.value = true
      try {
        const dates = (r.series && r.series.dates) || []
        const start = dates[0] || ''
        const end = dates[dates.length - 1] || ''
        const iv = (r.meta && r.meta.interval) || '1d'
        let res = await qGet(`/api/quant/bars?symbol=${encodeURIComponent(sym)}&start=${encodeURIComponent(start)}&end=${encodeURIComponent(end)}&interval=${encodeURIComponent(iv)}`)
        let bars = (res && res.ok && Array.isArray(res.bars)) ? res.bars : null
        let name = (res && res.name) || sym
        let overlays = (res && res.overlays) || []

        // Fallback to existing /api/market/kline if /api/quant/bars is not yet loaded in running process
        if (!bars) {
          const mRes = await qGet(`/api/market/kline?secid=${encodeURIComponent(toMarketSecid(sym))}&interval=1d&limit=800`)
          const rawBars = (mRes && (mRes.bars || mRes.klines)) || []
          if (Array.isArray(rawBars) && rawBars.length) {
            name = mRes.name || sym
            bars = rawBars
              .map((b) => ({
                time: String(b.time || b.date || '').slice(0, 10),
                open: Number(b.open),
                high: Number(b.high),
                low: Number(b.low),
                close: Number(b.close),
                volume: Number(b.volume || 0),
              }))
              .filter((b) => b.time && (!start || b.time >= start) && (!end || b.time <= end))
            overlays = [
              computeEmaOverlay(bars, 20, '#3b82f6', 'EMA20'),
              computeEmaOverlay(bars, 60, '#f59e0b', 'EMA60'),
            ].filter(Boolean)
          }
        }

        if (bars && bars.length) {
          const symTrades = (r.trades || []).filter((t) => t.symbol === sym)
          const markers = []
          for (const tr of symTrades) {
            if (tr.entry_date) {
              markers.push({ time: tr.entry_date, position: 'belowBar', shape: 'arrowUp', text: `B ${tr.entry_price}` })
            }
            if (tr.exit_date && tr.status !== 'Open') {
              const rp = Number(tr.return_pct || 0)
              markers.push({ time: tr.exit_date, position: 'aboveBar', shape: 'arrowDown', text: `S ${rp >= 0 ? '+' : ''}${rp.toFixed(1)}%` })
            }
          }
          markers.sort((a, b) => a.time.localeCompare(b.time))
          dynamicReplay.value = {
            symbol: sym,
            name,
            bars,
            overlays,
            markers,
            subpane: null,
          }
          if (tradeToFocus) focusedTrade.value = { ...tradeToFocus, _ts: Date.now() }
        }
      } finally {
        klineLoading.value = false
      }
    }

    watch(btResult, (r) => {
      equityFocusRange.value = null
      dynamicReplay.value = null
      selectedKlineSymbol.value = r && r.kline_replay ? r.kline_replay.symbol : ''
      if (r && r.feature_importance && r.feature_importance.length && dockTab.value === 'trades' && !(r.trades && r.trades.length)) {
        dockTab.value = 'importance'
      }
      if (mainView.value === 'kline' && r && !r.kline_replay) {
        const firstOpt = klineSymbolOptions.value[0]
        if (firstOpt) loadSymbolReplay(firstOpt.symbol)
        else mainView.value = 'equity'
      }
    })

    watch(() => props.activeSweepJob, (sj) => {
      if (sj && (sj.status === 'running' || sj.status === 'done')) {
        mainView.value = 'sweep'
      }
    })

    function onSwitchMainView(v) {
      mainView.value = v
      if (v === 'kline' && btResult.value && !btResult.value.kline_replay && !dynamicReplay.value) {
        const firstOpt = klineSymbolOptions.value[0]
        if (firstOpt) loadSymbolReplay(firstOpt.symbol)
      }
    }

    function onClickTradeRow(tr) {
      if (!tr || !tr.symbol) return
      mainView.value = 'kline'
      loadSymbolReplay(tr.symbol, tr)
    }

    function onClickDrawdownRow(wd) {
      if (!wd || !wd.start) return
      mainView.value = 'equity'
      equityFocusRange.value = { start: wd.start, end: wd.recovery, _ts: Date.now() }
    }

    function selectEngine(eng) {
      props.btForm.engine = eng
      if (eng === 'qlib') {
        props.btForm.strategy = 'qlib_multifactor'
        if (!['hs300', 'zz500', 'us_stocks', 'hk_stocks', 'all_cn_stocks'].includes(props.btForm.universe)) {
          props.btForm.universe = 'hs300'
        }
        showCodePane.value = false
      } else if (props.btForm.strategy === 'qlib_multifactor') {
        props.btForm.strategy = 'dual_ma'
      }
    }

    function onStrategyChange(sid) {
      props.btForm.strategy = sid
      props.btForm.engine = sid === 'qlib_multifactor' ? 'qlib' : 'vectorbt'
      if (sid === 'custom_code') showCodePane.value = true
    }

    function onPickSymbol(item) {
      if (!item) return
      const sid = String(item.secid || '')
      if (sid.startsWith('1.') && /^\d+$/.test(sid.slice(2))) props.btForm.symbol = sid.slice(2) + '.SH'
      else if (sid.startsWith('0.') && /^\d+$/.test(sid.slice(2))) props.btForm.symbol = sid.slice(2) + '.SZ'
      else if (sid.startsWith('116.') && /^\d+$/.test(sid.slice(4))) props.btForm.symbol = String(parseInt(sid.slice(4), 10)).padStart(4, '0') + '.HK'
      else props.btForm.symbol = item.symbol || sid
    }

    // Code Editor Helpers
    const codeLineCount = computed(() => Math.max(1, String(props.btForm.sp.code || '').split('\n').length))
    function onCodeKeydown(e) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault()
        emit('run-backtest')
        return
      }
      if (e.key === 'Tab') {
        e.preventDefault()
        const el = e.target
        const start = el.selectionStart
        const end = el.selectionEnd
        const val = props.btForm.sp.code || ''
        props.btForm.sp.code = val.slice(0, start) + '    ' + val.slice(end)
        requestAnimationFrame(() => {
          el.selectionStart = el.selectionEnd = start + 4
        })
      }
    }
    function onCodeScroll(e) {
      if (codeGutterRef.value) codeGutterRef.value.scrollTop = e.target.scrollTop
    }
    function insertCodeSnippet(snip) {
      const el = codeAreaRef.value
      const val = props.btForm.sp.code || ''
      if (!el) {
        props.btForm.sp.code = val + '\n' + snip
        return
      }
      const start = el.selectionStart ?? val.length
      const end = el.selectionEnd ?? val.length
      props.btForm.sp.code = val.slice(0, start) + snip + val.slice(end)
      requestAnimationFrame(() => {
        el.focus()
        el.selectionStart = el.selectionEnd = start + snip.length
      })
    }

    // Sweep Trigger with Custom Grid
    function triggerSweep() {
      const buildGrid = (minV, maxV, stepV) => {
        const out = []
        const s = Math.max(1, Number(stepV) || 1)
        const lo = Number(minV) || 1
        const hi = Math.max(lo + s, Number(maxV) || lo + s * 4)
        for (let v = lo; v <= hi && out.length < 12; v += s) out.push(Math.round(v))
        return out
      }
      emit('run-sweep', {
        x_vals: buildGrid(sweepCfg.xMin, sweepCfg.xMax, sweepCfg.xStep),
        y_vals: buildGrid(sweepCfg.yMin, sweepCfg.yMax, sweepCfg.yStep),
      })
    }

    // Resizable Split Drag Handlers
    function startResizeLeft(e) {
      e.preventDefault()
      const startX = e.clientX
      const startW = props.leftWidth
      const onMove = (ev) => emit('update:leftWidth', Math.max(190, Math.min(350, startW + (ev.clientX - startX))))
      const onUp = () => { window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp) }
      window.addEventListener('pointermove', onMove)
      window.addEventListener('pointerup', onUp)
    }
    function startResizeRight(e) {
      e.preventDefault()
      const startX = e.clientX
      const startW = props.rightWidth
      const onMove = (ev) => emit('update:rightWidth', Math.max(276, Math.min(440, startW + (startX - ev.clientX))))
      const onUp = () => { window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp) }
      window.addEventListener('pointermove', onMove)
      window.addEventListener('pointerup', onUp)
    }
    function startResizeDock(e) {
      e.preventDefault()
      const startY = e.clientY
      const startH = props.dockHeight
      const onMove = (ev) => emit('update:dockHeight', Math.max(130, Math.min(460, startH + (startY - ev.clientY))))
      const onUp = () => { window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp) }
      window.addEventListener('pointermove', onMove)
      window.addEventListener('pointerup', onUp)
    }

    function startEditJobTitle(j) {
      editingJobId.value = j.id
      editingTitle.value = props.customJobTitles[j.id] || j.title || ''
    }
    function commitEditJobTitle(j) {
      if (editingJobId.value !== j.id) return
      const trimmed = editingTitle.value.trim()
      emit('rename-job', { id: j.id, title: trimmed })
      editingJobId.value = ''
    }

    // Filtered Trades & Compare Diff
    const filteredTrades = computed(() => {
      const arr = [...((btResult.value && btResult.value.trades) || [])].reverse()
      if (tradeFilter.value === 'win') return arr.filter((t) => Number(t.return_pct) > 0)
      if (tradeFilter.value === 'loss') return arr.filter((t) => Number(t.return_pct) <= 0)
      return arr
    })

    const allComparedJobs = computed(() => {
      if (!props.activeBtJob) return []
      return [props.activeBtJob, ...(props.compareRuns || [])]
    })
    const compareDiffRows = computed(() => summarizeRunDiff(allComparedJobs.value))

    // Charts
    const rollingChartOpt = computed(() => buildRollingChartOpt(btResult.value, props.dark, props.colorScheme))
    const retHistOpt = computed(() => buildRetHistOpt(btResult.value, props.dark, props.colorScheme))
    const industryExposureOpt = computed(() => buildIndustryExposureOpt(btResult.value, props.dark, props.colorScheme))
    const importanceChartOpt = computed(() => buildImportanceChartOpt(btResult.value, props.dark, props.colorScheme))
    const sweepHeatmapOpt = computed(() => buildSweepHeatmapOpt(sweepResult.value, sweepMetric.value, props.dark, props.colorScheme))

    function monthlyCellStyle(v) {
      if (v == null) return {}
      const alpha = Math.min(0.28, Math.abs(Number(v)) / 18 + 0.04).toFixed(2)
      const isUp = Number(v) >= 0
      if (props.colorScheme === 'intl') {
        return { background: isUp ? `rgba(15,157,88,${alpha})` : `rgba(217,45,32,${alpha})` }
      }
      return { background: isUp ? `rgba(217,45,32,${alpha})` : `rgba(15,157,88,${alpha})` }
    }

    return {
      ICONS, STRATEGY_PRESETS, QUICK_SYMBOLS, BENCHMARK_OPTIONS, INTERVAL_OPTIONS, FACTOR_SETS, CODE_SNIPPETS,
      runsFilter, runsSort, runsQuery, editingJobId, editingTitle, displayJobs,
      rightRailMode, mainView, dockTab, tradeFilter, equityLogScale, equityRange, equityFocusRange,
      sweepMetric, sweepCfg, showCodePane, codeAreaRef, codeGutterRef, codeLineCount,
      focusedTrade, selectedKlineSymbol, klineSymbolOptions, activeReplay, klineLoading,
      btResult, sweepResult, isSingleAssetStrategy, canSweep, jobSnapshotText, jobEngineTag, jobMetaChips, isFormDirty, L, isEn, SPARKLE_ICO,
      filteredTrades, allComparedJobs, compareDiffRows,
      rollingChartOpt, retHistOpt, industryExposureOpt, importanceChartOpt, sweepHeatmapOpt,
      onSwitchMainView, loadSymbolReplay, onClickTradeRow, onClickDrawdownRow,
      selectEngine, onStrategyChange, onPickSymbol,
      onCodeKeydown, onCodeScroll, insertCodeSnippet, triggerSweep,
      startResizeLeft, startResizeRight, startResizeDock,
      startEditJobTitle, commitEditJobTitle, monthlyCellStyle,
      fmtSigned, clsVal,
    }
  },
  template: `
  <div class="bt-ide">
    <!-- Left Navigator: Experiment Runs -->
    <template v-if="showRunsRail">
      <aside class="bt-rail-left" :style="{ width: leftWidth + 'px' }">
        <div class="bt-pane-head">
          <span class="bt-pane-title">{{ L('Runs', '实验记录') }}</span>
          <aui-highlight class="bt-apple-seg-hl" mode="parent" container-class-name="bt-seg" data-aui-hl="1"
                         :model-value="runsFilter" :controlled-items="true" :click="false">
            <aui-highlight-item v-for="rf in [{k:'all',l:L('All','全部')},{k:'vectorbt',l:L('Timing','择时')},{k:'qlib',l:L('Multi-F','选股')}]" :key="rf.k" :value="rf.k" as-child>
              <button type="button" :class="['bt-seg-btn', runsFilter === rf.k ? 'on' : '']" @click="runsFilter = rf.k">{{ rf.l }}</button>
            </aui-highlight-item>
          </aui-highlight>
        </div>

        <div class="bt-runs-filter-row">
          <input v-model="runsQuery" type="text" class="bt-search-mini" :placeholder="L('Search runs', '搜索实验')" />
          <div class="bt-seg">
            <button v-for="sk in [{k:'time',l:L('Time','时间')},{k:'sharpe',l:L('Sharpe','夏普')},{k:'return',l:L('Ret','收益')}]" :key="sk.k"
                    type="button" :class="['bt-seg-btn', runsSort === sk.k ? 'on' : '']"
                    @click="runsSort = sk.k">{{ sk.l }}</button>
          </div>
        </div>

        <div v-if="compareIds.length" class="bt-cmp-strip">
          <span>{{ L('Compare (' + compareIds.length + ')', '已选 ' + compareIds.length + ' 项对比') }}</span>
          <button type="button" class="bt-text-btn" @click="$emit('clear-compare')">{{ L('Clear', '清空') }}</button>
        </div>

        <div class="bt-runs-scroll">
          <div v-if="!displayJobs.length" class="bt-empty">{{ L('No runs yet', '暂无实验') }}</div>
          <div v-for="j in displayJobs" :key="j.id"
               :class="['bt-run-row', activeBtJob && activeBtJob.id === j.id ? 'on' : '']"
               @click="$emit('select-job', j.id)"
               @dblclick.stop="startEditJobTitle(j)">
            <div class="bt-run-top">
              <ui-checkbox v-if="j.status === 'done'"
                           :checked="compareIds.includes(j.id)"
                           @click.stop
                           @change="$emit('toggle-compare', j)" />
              <input v-if="editingJobId === j.id" v-model="editingTitle" type="text" class="bt-search-mini"
                     @click.stop @blur="commitEditJobTitle(j)" @keydown.enter.prevent="commitEditJobTitle(j)" />
              <span v-else class="bt-run-title" :title="customJobTitles[j.id] || j.title">{{ customJobTitles[j.id] || j.title }}</span>
              <div :class="['bt-run-actions', pinnedJobIds.includes(j.id) ? 'has-pin' : '']">
                <button type="button" :class="['bt-mini-act', pinnedJobIds.includes(j.id) ? 'pinned' : '']"
                        @click.stop="$emit('toggle-pin-job', j.id)"
                        v-html="pinnedJobIds.includes(j.id) ? ICONS.pinFill : ICONS.pin"></button>
                <button type="button" class="bt-mini-act del" @click.stop="$emit('delete-job', j.id)">×</button>
              </div>
            </div>
            <div class="bt-run-bot ft-mono">
              <template v-if="j.status === 'done' && j.summary && j.summary.total_return != null">
                <span :class="clsVal(j.summary.total_return)">{{ fmtSigned(j.summary.total_return, '%', 1) }}</span>
                <span>SR {{ j.summary.sharpe }}</span>
                <span class="bt-down">{{ j.summary.max_drawdown }}%</span>
              </template>
              <span v-else-if="j.status === 'failed'" class="bt-up">{{ L('Failed', '失败') }}</span>
              <span v-else>{{ j.progress }}%</span>
            </div>
          </div>
        </div>
      </aside>
      <div class="bt-split-v" @pointerdown="startResizeLeft"></div>
    </template>

    <!-- Center Tearsheet & Canvas -->
    <section class="bt-center">
      <!-- Quiet Progress Bar -->
      <div v-if="isBtRunning || isSweepRunning" class="bt-progress-strip">
        <span>{{ (isBtRunning ? activeBtJob.stage : activeSweepJob.stage) || L('Computing', '正在计算') }}</span>
        <div class="bt-prog-track">
          <div class="bt-prog-fill" :style="{ width: ((isBtRunning ? activeBtJob.progress : activeSweepJob.progress) || 5) + '%' }"></div>
        </div>
        <span class="ft-mono">{{ (isBtRunning ? activeBtJob.progress : activeSweepJob.progress) || 0 }}%</span>
      </div>
      <div v-else-if="activeBtJob && activeBtJob.status === 'failed'" class="bt-progress-strip err">
        <span>{{ activeBtJob.error }}</span>
      </div>

      <!-- Tearsheet Header (Redesigned Institutional Quant Bar) -->
      <div v-if="btResult" class="bt-tearsheet-head">
        <div class="bt-th-meta">
          <div class="bt-th-identity">
            <div class="bt-th-title-row">
              <span class="bt-th-name">{{ (activeBtJob && customJobTitles[activeBtJob.id]) || btResult.meta.strategy_label || activeBtJob.title }}</span>
              <span v-if="jobEngineTag" class="bt-th-mode-pill">{{ jobEngineTag }}</span>
            </div>
            <div v-if="jobMetaChips.length" class="bt-th-chips ft-mono">
              <span v-for="(chip, ci) in jobMetaChips" :key="'mc-' + ci" :class="['bt-th-chip', 'is-' + chip.kind]">
                {{ chip.text }}
              </span>
            </div>
          </div>
          <div class="bt-th-actions">
            <button type="button" class="bt-th-btn" @click="$emit('export-report')">
              <span class="bt-th-btn-ico" v-html="ICONS.download"></span>
              <span>{{ L('Export', '导出') }}</span>
            </button>
            <button type="button" class="bt-th-btn is-ai" @click="$emit('ask-ai')">
              <span class="bt-th-btn-ico" v-html="SPARKLE_ICO"></span>
              <span>{{ L('AI Diagnose', 'AI 诊断') }}</span>
            </button>
          </div>
        </div>

        <div class="bt-kpi-strip ft-mono">
          <div class="bt-kpi-item">
            <span class="bt-kpi-lbl">{{ L('Total Return', '累计收益') }}</span>
            <span :class="['bt-kpi-val', clsVal(btResult.kpis.total_return)]">
              <aui-metric-number :value="btResult.kpis.total_return" :decimals="2" signed suffix="%" :fallback="fmtSigned(btResult.kpis.total_return)" />
            </span>
          </div>
          <div class="bt-kpi-item">
            <span class="bt-kpi-lbl">{{ L('Annual Return', '年化收益') }}</span>
            <span :class="['bt-kpi-val', clsVal(btResult.kpis.annual_return)]">
              <aui-metric-number :value="btResult.kpis.annual_return" :decimals="2" signed suffix="%" :fallback="fmtSigned(btResult.kpis.annual_return)" />
            </span>
          </div>
          <div class="bt-kpi-item">
            <span class="bt-kpi-lbl">{{ L('Benchmark', '基准收益') }}</span>
            <span class="bt-kpi-val">
              <aui-metric-number :value="btResult.kpis.benchmark_return" :decimals="2" signed suffix="%" :fallback="fmtSigned(btResult.kpis.benchmark_return)" />
            </span>
          </div>
          <div class="bt-kpi-item">
            <span class="bt-kpi-lbl">{{ L('Excess Annual', '超额年化') }}</span>
            <span :class="['bt-kpi-val', clsVal(btResult.kpis.excess_annual)]">
              <aui-metric-number :value="btResult.kpis.excess_annual" :decimals="2" signed suffix="%" :fallback="fmtSigned(btResult.kpis.excess_annual)" />
            </span>
          </div>
          <div class="bt-kpi-item">
            <span class="bt-kpi-lbl">{{ L('Sharpe', '夏普比率') }}</span>
            <span class="bt-kpi-val"><aui-metric-number :value="btResult.kpis.sharpe" :decimals="2" /></span>
          </div>
          <div class="bt-kpi-item">
            <span class="bt-kpi-lbl">{{ L('Max Drawdown', '最大回撤') }}</span>
            <span class="bt-kpi-val bt-down"><aui-metric-number :value="btResult.kpis.max_drawdown" :decimals="2" suffix="%" /></span>
          </div>
          <div class="bt-kpi-item">
            <span class="bt-kpi-lbl">{{ L('Win% / PF', '胜率 / 盈亏比') }}</span>
            <span class="bt-kpi-val">{{ btResult.kpis.win_rate }}% / {{ btResult.kpis.profit_factor }}</span>
          </div>
          <div class="bt-kpi-item">
            <span class="bt-kpi-lbl">{{ btResult.meta.oos_rank_ic != null ? L('OOS IC', '样本外 IC') : L('Trades', '成交笔数') }}</span>
            <span class="bt-kpi-val">
              <template v-if="btResult.meta.oos_rank_ic != null">{{ fmtSigned(btResult.meta.oos_rank_ic, '', 4) }}</template>
              <template v-else>{{ btResult.kpis.total_trades }}</template>
            </span>
          </div>
        </div>
      </div>

      <!-- Canvas Panel -->
      <div class="bt-canvas-panel">
        <div class="bt-canvas-bar bt-canvas-bar-clean">
          <div class="bt-underline-tabs" role="tablist">
            <button type="button" role="tab" :aria-selected="mainView === 'equity'"
                    :class="['bt-u-tab', mainView === 'equity' ? 'on' : '']"
                    @click="onSwitchMainView('equity')">{{ L('Equity & DD', '净值与回撤') }}</button>
            <button type="button" role="tab" :aria-selected="mainView === 'kline'"
                    :class="['bt-u-tab', mainView === 'kline' ? 'on' : '']"
                    :disabled="!btResult || (!btResult.kline_replay && !klineSymbolOptions.length)"
                    @click="onSwitchMainView('kline')">{{ L('K-Line Replay', 'K线复盘') }}</button>
            <button type="button" role="tab" :aria-selected="mainView === 'risk'"
                    :class="['bt-u-tab', mainView === 'risk' ? 'on' : '']"
                    @click="onSwitchMainView('risk')">{{ L('Risk & Attribution', '风险与归因') }}</button>
            <button type="button" role="tab" :aria-selected="mainView === 'sweep'"
                    :class="['bt-u-tab', mainView === 'sweep' ? 'on' : '']"
                    @click="onSwitchMainView('sweep')">{{ L('Param Sweep', '参数扫描') }}</button>
          </div>

          <div class="bt-canvas-tools">
            <button v-if="btForm.strategy === 'custom_code'" type="button"
                    :class="['o2-text-tab', showCodePane ? 'on' : '']"
                    @click="showCodePane = !showCodePane">{{ L('Code', '策略代码') }}</button>

            <template v-if="mainView === 'equity' && btResult">
              <div class="o2-text-tabs">
                <button v-for="rk in [{k:'1M',l:'1M'},{k:'3M',l:'3M'},{k:'6M',l:'6M'},{k:'1Y',l:'1Y'},{k:'ALL',l:L('ALL','全部')}]"
                        :key="rk.k" type="button"
                        :class="['o2-text-tab', equityRange === rk.k ? 'on' : '']"
                        @click="equityRange = rk.k; equityFocusRange = null">{{ rk.l }}</button>
              </div>
              <span class="o2-vsep"></span>
              <button type="button" :class="['o2-text-tab', equityLogScale ? 'on' : '']"
                      @click="equityLogScale = !equityLogScale">{{ L('Log', '对数') }}</button>
            </template>

            <template v-else-if="mainView === 'kline' && klineSymbolOptions.length > 1">
              <ui-select :value="selectedKlineSymbol || klineSymbolOptions[0].symbol" size="small" show-search style="width:168px"
                        @change="(s) => loadSymbolReplay(s)">
                <ui-select-option v-for="so in klineSymbolOptions" :key="so.symbol" :value="so.symbol">
                  {{ so.name }} · {{ so.symbol }}
                </ui-select-option>
              </ui-select>
            </template>

            <template v-else-if="mainView === 'sweep'">
              <div class="o2-text-tabs">
                <button type="button" :class="['o2-text-tab', sweepMetric === 'sharpe' ? 'on' : '']" @click="sweepMetric = 'sharpe'">{{ L('Sharpe', '夏普') }}</button>
                <button type="button" :class="['o2-text-tab', sweepMetric === 'return' ? 'on' : '']" @click="sweepMetric = 'return'">{{ L('Annual', '年化') }}</button>
                <button type="button" :class="['o2-text-tab', sweepMetric === 'maxdd' ? 'on' : '']" @click="sweepMetric = 'maxdd'">{{ L('MaxDD', '回撤') }}</button>
              </div>
            </template>
          </div>
        </div>

        <div class="bt-canvas-stage">
          <!-- Side-by-Side Python Code Workbench -->
          <div v-if="btForm.strategy === 'custom_code' && showCodePane" class="bt-code-pane">
            <div class="bt-code-bar">
              <div class="bt-chip-strip">
                <button v-for="sn in CODE_SNIPPETS" :key="sn.label" type="button" class="bt-chip-btn"
                        @click="insertCodeSnippet(sn.insert)">{{ isEn ? (sn.label_en || sn.label) : sn.label }}</button>
              </div>
              <button type="button" class="bt-primary-btn" :disabled="isBtRunning" @click="$emit('run-backtest')">{{ L('Run', '运行') }}</button>
            </div>
            <div class="bt-code-InputWrap">
              <div ref="codeGutterRef" class="bt-code-gutter ft-mono">
                <div v-for="ln in codeLineCount" :key="ln">{{ ln }}</div>
              </div>
              <textarea ref="codeAreaRef" v-model="btForm.sp.code" class="bt-code-area ft-mono" spellcheck="false"
                        @keydown="onCodeKeydown" @scroll="onCodeScroll"></textarea>
            </div>
          </div>

          <div class="bt-canvas-main">
            <div v-if="!btResult && mainView !== 'sweep'" class="bt-empty">{{ L('No backtest results yet', '暂无回测结果') }}</div>

            <quant-stats-synced-chart
              v-else-if="mainView === 'equity' && btResult"
              :result="btResult"
              :compare-runs="compareRuns"
              :dark="dark"
              :color-scheme="colorScheme"
              :log-scale="equityLogScale"
              :range-key="equityRange"
              :focus-range="equityFocusRange"
            />

            <template v-else-if="mainView === 'kline'">
              <div v-if="klineLoading" class="bt-empty">{{ L('Loading K-line...', '加载 K 线中...') }}</div>
              <trade-kline-replay
                v-else-if="activeReplay"
                :replay="activeReplay"
                :dark="dark"
                :color-scheme="colorScheme"
                :focus-trade="focusedTrade"
              />
              <div v-else class="bt-empty">{{ L('No K-line replay available', '暂无可复盘 K 线') }}</div>
            </template>

            <div v-else-if="mainView === 'risk' && btResult" class="bt-grid-scroll">
              <div class="bt-card-grid">
                <div class="bt-card">
                  <div class="bt-card-head"><span>{{ L('Monthly Returns %', '月度收益 %') }}</span></div>
                  <div class="bt-card-body bt-scroll">
                    <table class="bt-tbl bt-mheat">
                      <thead><tr><th>{{ L('Year', '年份') }}</th><th v-for="m in 12" :key="m">{{ isEn ? m : (m + '月') }}</th><th>{{ L('YTD', '全年') }}</th></tr></thead>
                      <tbody>
                        <tr v-for="row in (btResult.monthly_returns || [])" :key="row.year">
                          <td class="ft-mono"><b>{{ row.year }}</b></td>
                          <td v-for="(v, i) in row.months" :key="i" class="ft-mono" :style="monthlyCellStyle(v)">
                            {{ v == null ? '-' : v.toFixed(1) }}
                          </td>
                          <td class="ft-mono" :class="clsVal(row.ytd)"><b>{{ fmtSigned(row.ytd, '%', 1) }}</b></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div class="bt-card">
                  <div class="bt-card-head"><span>{{ L('Worst Drawdowns', '最差回撤区间') }}</span></div>
                  <div class="bt-card-body bt-scroll">
                    <table class="bt-tbl">
                      <thead><tr><th>#</th><th>{{ L('Start', '起跌') }}</th><th>{{ L('Trough', '谷底') }}</th><th>{{ L('Recovery', '修复') }}</th><th class="num">{{ L('Depth', '深度') }}</th><th class="num">{{ L('Days', '历时') }}</th></tr></thead>
                      <tbody>
                        <tr v-for="wd in (btResult.worst_drawdowns || [])" :key="wd.rank" class="clickable" @click="onClickDrawdownRow(wd)">
                          <td class="ft-mono">{{ wd.rank }}</td>
                          <td class="ft-mono">{{ wd.start }}</td>
                          <td class="ft-mono">{{ wd.valley }}</td>
                          <td class="ft-mono">{{ wd.recovery }}</td>
                          <td class="ft-mono num bt-down"><b>{{ wd.depth_pct }}%</b></td>
                          <td class="ft-mono num">{{ wd.duration_days }}d</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div class="bt-card">
                  <div class="bt-card-head"><span>{{ L('Rolling Sharpe & Beta', '滚动夏普与 Beta') }}</span></div>
                  <div class="bt-card-body"><o2-echarts :option="rollingChartOpt" :theme="dark ? 'dark' : 'light'" /></div>
                </div>

                <div class="bt-card">
                  <div class="bt-card-head">
                    <span>{{ L('Daily Return Dist', '日收益分布') }}</span>
                    <span class="ft-mono bt-muted" style="font-weight:400;font-size:11px">VaR95 {{ btResult.kpis.var_95 }}% · CVaR95 {{ btResult.kpis.cvar_95 }}%</span>
                  </div>
                  <div class="bt-card-body"><o2-echarts :option="retHistOpt" :theme="dark ? 'dark' : 'light'" /></div>
                </div>

                <div v-if="industryExposureOpt" class="bt-card" style="grid-column: span 2">
                  <div class="bt-card-head"><span>{{ L('Latest Sector Weights', '最新持仓行业权重') }}</span></div>
                  <div class="bt-card-body"><o2-echarts :option="industryExposureOpt" :theme="dark ? 'dark' : 'light'" /></div>
                </div>
              </div>
            </div>

            <div v-else-if="mainView === 'sweep'" class="bt-sweep-wrap">
              <div v-if="canSweep" class="bt-sweep-cfg ft-mono">
                <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap">
                  <div class="bt-sweep-axis">
                    <span class="bt-muted">{{ sweepCfg.xLabel }}</span>
                    <input v-model.number="sweepCfg.xMin" type="number" class="bt-num-mini" />
                    <span class="bt-subtle">–</span>
                    <input v-model.number="sweepCfg.xMax" type="number" class="bt-num-mini" />
                    <span class="bt-subtle">{{ L('step', '步') }}</span>
                    <input v-model.number="sweepCfg.xStep" type="number" class="bt-num-mini" />
                  </div>
                  <div class="bt-sweep-axis">
                    <span class="bt-muted">{{ sweepCfg.yLabel }}</span>
                    <input v-model.number="sweepCfg.yMin" type="number" class="bt-num-mini" />
                    <span class="bt-subtle">–</span>
                    <input v-model.number="sweepCfg.yMax" type="number" class="bt-num-mini" />
                    <span class="bt-subtle">{{ L('step', '步') }}</span>
                    <input v-model.number="sweepCfg.yStep" type="number" class="bt-num-mini" />
                  </div>
                </div>
                <div style="display:flex;align-items:center;gap:10px">
                  <span v-if="sweepResult && sweepResult.best" class="bt-muted">
                    {{ L('Best', '最优') }} {{ sweepResult.x_label }} {{ sweepResult.best.x }} · {{ sweepResult.y_label }} {{ sweepResult.best.y }} · SR {{ sweepResult.best.sharpe }}
                  </span>
                  <button type="button" class="bt-primary-btn" :disabled="isSweepRunning" @click="triggerSweep">{{ L('Run Sweep', '开始扫描') }}</button>
                </div>
              </div>
              <div v-if="!sweepResult" class="bt-empty">{{ canSweep ? L('No parameter sweep generated yet', '未生成参数扫描') : L('2D grid sweep not supported for this strategy', '当前策略不支持二维网格扫描') }}</div>
              <div v-else style="flex:1;min-height:0">
                <o2-echarts :option="sweepHeatmapOpt" :theme="dark ? 'dark' : 'light'" @chart-click="(p) => $emit('apply-sweep-cell', p)" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Dock (Collapsible: slim 30px summary bar when collapsed) -->
      <template v-if="showBottomDock">
        <div class="bt-split-h" @pointerdown="startResizeDock"></div>
        <div class="bt-dock" :style="{ height: dockHeight + 'px' }">
          <div class="bt-canvas-bar">
            <div class="bt-dock-tabs">
              <button type="button" :class="['bt-tab-btn', dockTab === 'trades' ? 'on' : '']" @click="dockTab = 'trades'">{{ L('Trades', '成交明细') }}</button>
              <button type="button" :class="['bt-tab-btn', dockTab === 'positions' ? 'on' : '']" @click="dockTab = 'positions'">{{ L('Daily Positions', '每日持仓') }}</button>
              <button v-if="btResult && btResult.latest_holdings && btResult.latest_holdings.length" type="button"
                      :class="['bt-tab-btn', dockTab === 'holdings' ? 'on' : '']" @click="dockTab = 'holdings'">{{ L('Holdings', '最新持仓') }}</button>
              <button v-if="btResult && btResult.rebalance_log && btResult.rebalance_log.length" type="button"
                      :class="['bt-tab-btn', dockTab === 'rebalance' ? 'on' : '']" @click="dockTab = 'rebalance'">{{ L('Rebalances', '调仓记录') }}</button>
              <button v-if="btResult && btResult.feature_importance && btResult.feature_importance.length" type="button"
                      :class="['bt-tab-btn', dockTab === 'importance' ? 'on' : '']" @click="dockTab = 'importance'">{{ L('Factor Contrib', '因子贡献') }}</button>
              <button v-if="btResult && compareRuns.length" type="button"
                      :class="['bt-tab-btn', dockTab === 'compare' ? 'on' : '']" @click="dockTab = 'compare'">{{ L('Compare', '实验对比') }}</button>
              <button type="button" :class="['bt-tab-btn', dockTab === 'logs' ? 'on' : '']" @click="dockTab = 'logs'">{{ L('Logs', '日志') }}</button>
            </div>

            <div class="bt-canvas-tools">
              <div v-if="btResult && dockTab === 'trades'" class="bt-seg">
                <button type="button" :class="['bt-seg-btn', tradeFilter === 'all' ? 'on' : '']" @click="tradeFilter = 'all'">{{ L('All', '全部') }}</button>
                <button type="button" :class="['bt-seg-btn', tradeFilter === 'win' ? 'on' : '']" @click="tradeFilter = 'win'">{{ L('Win', '盈利') }}</button>
                <button type="button" :class="['bt-seg-btn', tradeFilter === 'loss' ? 'on' : '']" @click="tradeFilter = 'loss'">{{ L('Loss', '亏损') }}</button>
              </div>
              <button type="button" class="bt-text-btn" @click="$emit('toggle-bottom-dock')">{{ L('Collapse ▾', '收起 ▾') }}</button>
            </div>
          </div>

          <div class="bt-dock-body">
            <div v-if="!btResult" class="bt-empty">{{ L('No details available', '暂无明细') }}</div>

            <table v-else-if="dockTab === 'trades'" class="bt-tbl">
              <thead>
                <tr>
                  <th>{{ L('Symbol', '标的') }}</th><th>{{ L('Entry', '买入日') }}</th><th>{{ L('Exit', '卖出日') }}</th>
                  <th class="num">{{ L('Entry Px', '买价') }}</th><th class="num">{{ L('Exit Px', '卖价') }}</th><th class="num">{{ L('Qty', '数量') }}</th>
                  <th class="num">{{ L('PnL', '盈亏') }}</th><th class="num">{{ L('Return', '收益率') }}</th><th class="num">{{ L('Fees', '费用') }}</th><th class="num">{{ L('Days', '天数') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-if="!filteredTrades.length"><td colspan="10" class="bt-empty">{{ L('No matching trades', '无匹配成交') }}</td></tr>
                <tr v-for="(tr, i) in filteredTrades" :key="i" class="clickable" @click="onClickTradeRow(tr)">
                  <td><b>{{ tr.name }}</b> <span class="bt-muted ft-mono">{{ tr.symbol }}</span></td>
                  <td class="ft-mono">{{ tr.entry_date }}</td>
                  <td class="ft-mono">{{ tr.exit_date || '-' }}</td>
                  <td class="ft-mono num">{{ tr.entry_price }}</td>
                  <td class="ft-mono num">{{ tr.exit_price }}</td>
                  <td class="ft-mono num">{{ tr.size }}</td>
                  <td class="ft-mono num" :class="clsVal(tr.pnl)">{{ fmtSigned(tr.pnl, '', 1) }}</td>
                  <td class="ft-mono num" :class="clsVal(tr.return_pct)"><b>{{ fmtSigned(tr.return_pct) }}</b></td>
                  <td class="ft-mono num">{{ tr.fees }}</td>
                  <td class="ft-mono num">{{ tr.holding_days }}d</td>
                </tr>
              </tbody>
            </table>

            <table v-else-if="dockTab === 'positions'" class="bt-tbl">
              <thead>
                <tr>
                  <th>{{ L('Date', '日期') }}</th><th class="num">{{ L('Equity', '总权益') }}</th><th class="num">{{ L('Market Val', '持仓市值') }}</th>
                  <th class="num">{{ L('Cash', '现金') }}</th><th class="num">{{ L('Weight', '仓位') }}</th><th class="num">{{ L('Daily Ret', '当日涨跌') }}</th><th>{{ L('Holdings', '持仓组合') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="dp in (btResult.daily_positions || [])" :key="dp.date">
                  <td class="ft-mono">{{ dp.date }}</td>
                  <td class="ft-mono num">{{ Number(dp.equity).toLocaleString() }}</td>
                  <td class="ft-mono num">{{ Number(dp.pos_value).toLocaleString() }}</td>
                  <td class="ft-mono num">{{ Number(dp.cash).toLocaleString() }}</td>
                  <td class="ft-mono num">{{ dp.pos_pct }}%</td>
                  <td class="ft-mono num" :class="clsVal(dp.day_ret)"><b>{{ fmtSigned(dp.day_ret) }}</b></td>
                  <td class="bt-muted">{{ dp.summary }}</td>
                </tr>
              </tbody>
            </table>

            <table v-else-if="dockTab === 'holdings'" class="bt-tbl">
              <thead>
                <tr><th>#</th><th>{{ L('Symbol', '代码') }}</th><th>{{ L('Name', '名称') }}</th><th>{{ L('Sector', '行业') }}</th><th class="num">{{ L('Last Px', '最新价') }}</th><th class="num">{{ L('Score', '得分') }}</th><th class="num">{{ L('Target Wt', '目标权重') }}</th></tr>
              </thead>
              <tbody>
                <tr v-for="(h, i) in (btResult.latest_holdings || [])" :key="h.symbol" class="clickable"
                    @click="mainView = 'kline'; loadSymbolReplay(h.symbol)">
                  <td class="ft-mono">{{ i + 1 }}</td>
                  <td class="ft-mono">{{ h.symbol }}</td>
                  <td><b>{{ h.name }}</b></td>
                  <td class="bt-muted">{{ h.industry || '-' }}</td>
                  <td class="ft-mono num">{{ h.price != null ? h.price : '-' }}</td>
                  <td class="ft-mono num">{{ h.score != null ? h.score : '-' }}</td>
                  <td class="ft-mono num">{{ h.weight != null ? (h.weight + '%') : '-' }}</td>
                </tr>
              </tbody>
            </table>

            <table v-else-if="dockTab === 'rebalance'" class="bt-tbl">
              <thead><tr><th>{{ L('Rebalance Date', '调仓日期') }}</th><th class="num">{{ L('Positions', '持仓数') }}</th><th>{{ L('Portfolio', '组合标的') }}</th></tr></thead>
              <tbody>
                <tr v-for="rb in [...(btResult.rebalance_log || [])].reverse()" :key="rb.date">
                  <td class="ft-mono">{{ rb.date }}</td>
                  <td class="ft-mono num">{{ (rb.holdings && rb.holdings.length) || rb.count || 0 }}</td>
                  <td class="bt-muted">{{ (rb.holdings || []).map((x) => x.name).join(' · ') || L('Cash / Flat', '现金空仓') }}</td>
                </tr>
              </tbody>
            </table>

            <div v-else-if="dockTab === 'importance'" style="height:100%;width:100%">
              <o2-echarts :option="importanceChartOpt" :theme="dark ? 'dark' : 'light'" />
            </div>

            <table v-else-if="dockTab === 'compare'" class="bt-tbl">
              <thead>
                <tr>
                  <th>{{ L('Experiment', '实验') }}</th><th class="num">{{ L('Total Ret', '累计收益') }}</th><th class="num">{{ L('Annual', '年化') }}</th><th class="num">{{ L('Excess', '超额') }}</th>
                  <th class="num">{{ L('Sharpe', '夏普') }}</th><th class="num">{{ L('Sortino', '索提诺') }}</th><th class="num">{{ L('MaxDD', '最大回撤') }}</th><th class="num">{{ L('Win%', '胜率') }}</th>
                  <th v-for="df in compareDiffRows" :key="df.key">{{ df.key }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(cj, rIdx) in allComparedJobs" :key="cj.id">
                  <td><b>{{ customJobTitles[cj.id] || cj.title }}</b></td>
                  <td class="ft-mono num" :class="clsVal(cj.result.kpis.total_return)">{{ fmtSigned(cj.result.kpis.total_return) }}</td>
                  <td class="ft-mono num" :class="clsVal(cj.result.kpis.annual_return)">{{ fmtSigned(cj.result.kpis.annual_return) }}</td>
                  <td class="ft-mono num" :class="clsVal(cj.result.kpis.excess_return)">{{ fmtSigned(cj.result.kpis.excess_return) }}</td>
                  <td class="ft-mono num">{{ cj.result.kpis.sharpe }}</td>
                  <td class="ft-mono num">{{ cj.result.kpis.sortino }}</td>
                  <td class="ft-mono num bt-down">{{ cj.result.kpis.max_drawdown }}%</td>
                  <td class="ft-mono num">{{ cj.result.kpis.win_rate }}%</td>
                  <td v-for="df in compareDiffRows" :key="df.key" class="ft-mono bt-muted">{{ df.values[rIdx] }}</td>
                </tr>
              </tbody>
            </table>

            <div v-else-if="dockTab === 'logs'" class="bt-log-box ft-mono">
              <div v-for="(ln, idx) in (btResult.run_logs || [])" :key="idx" class="bt-log-line">{{ ln }}</div>
            </div>
          </div>
        </div>
      </template>
      <div v-else class="bt-dock-collapsed">
        <div class="bt-dock-collapsed-tabs">
          <button type="button" class="bt-dock-mini-btn" @click="dockTab = 'trades'; $emit('toggle-bottom-dock')">
            {{ L('Trades', '成交明细') }}<span v-if="btResult && btResult.trades" class="ft-mono bt-muted"> ({{ btResult.trades.length }})</span>
          </button>
          <button type="button" class="bt-dock-mini-btn" @click="dockTab = 'positions'; $emit('toggle-bottom-dock')">{{ L('Positions', '每日持仓') }}</button>
          <button v-if="btResult && btResult.rebalance_log && btResult.rebalance_log.length" type="button" class="bt-dock-mini-btn"
                  @click="dockTab = 'rebalance'; $emit('toggle-bottom-dock')">{{ L('Rebalances', '调仓记录') }}</button>
          <button v-if="btResult && compareRuns.length" type="button" class="bt-dock-mini-btn"
                  @click="dockTab = 'compare'; $emit('toggle-bottom-dock')">{{ L('Compare', '对比') }} ({{ compareRuns.length + 1 }})</button>
          <button type="button" class="bt-dock-mini-btn" @click="dockTab = 'logs'; $emit('toggle-bottom-dock')">{{ L('Logs', '日志') }}</button>
        </div>
        <button type="button" class="bt-text-btn" @click="$emit('toggle-bottom-dock')">{{ L('Expand ▴', '展开明细 ▴') }}</button>
      </div>
    </section>

    <!-- Right Inspector: Unified Config / Runs / Metrics -->
    <template v-if="showRightRail">
      <div class="bt-split-v" @pointerdown="startResizeRight"></div>
      <aside class="bt-rail-right" :style="{ width: rightWidth + 'px' }">
        <div class="bt-pane-head bt-pane-head-tabs">
          <div class="bt-underline-tabs bt-underline-tabs-full" role="tablist">
            <button type="button" :class="['bt-u-tab', rightRailMode === 'config' ? 'on' : '']" @click="rightRailMode = 'config'">{{ L('Parameters', '参数配置') }}</button>
            <button type="button" :class="['bt-u-tab', rightRailMode === 'runs' ? 'on' : '']" @click="rightRailMode = 'runs'">{{ L('Runs', '实验记录') }}<span v-if="btJobs.length" class="ft-mono bt-muted" style="margin-left:3px;font-size:10.5px">{{ btJobs.length }}</span></button>
            <button type="button" :class="['bt-u-tab', rightRailMode === 'metrics' ? 'on' : '']" @click="rightRailMode = 'metrics'">{{ L('Metrics', '绩效明细') }}</button>
          </div>
        </div>

        <!-- Tab 1: Apple Inset Grouped Configuration Inspector -->
        <div v-if="rightRailMode === 'config'" class="bt-inspector-scroll">
          <div class="bt-inspector-sec">
            <div class="bt-sec-label"><span>{{ L('Presets', '预设模板') }}</span></div>
            <div class="bt-preset-grid">
              <button v-for="p in STRATEGY_PRESETS" :key="p.id" type="button" class="bt-preset-btn"
                      @click="$emit('apply-preset', p)">{{ isEn ? (p.title_en || p.title) : p.title }}</button>
            </div>
          </div>

          <div class="bt-inspector-sec">
            <div class="bt-sec-label">
              <span>{{ L('Date Range', '时间区间') }}</span>
              <div class="bt-chip-strip">
                <button v-for="rk in ['6M','1Y','2Y','3Y','5Y','ALL']" :key="rk" type="button" class="bt-chip-btn"
                        @click="$emit('set-quick-date', rk)">{{ rk === 'ALL' ? L('All', '全部') : rk }}</button>
              </div>
            </div>
            <div class="bt-inset-group">
              <div class="bt-form-row">
                <span class="bt-row-lbl">{{ L('Start Date', '开始日期') }}</span>
                <div class="bt-row-ctrl"><input v-model="btForm.start_date" type="date" class="bt-date-native ft-mono" /></div>
              </div>
              <div class="bt-form-row">
                <span class="bt-row-lbl">{{ L('End Date', '结束日期') }}</span>
                <div class="bt-row-ctrl"><input v-model="btForm.end_date" type="date" class="bt-date-native ft-mono" /></div>
              </div>
            </div>
          </div>

          <div class="bt-inspector-sec">
            <div class="bt-sec-label"><span>{{ L('Strategy & Universe', '策略与标的') }}</span></div>
            <div class="bt-inset-group">
              <div class="bt-form-row">
                <span class="bt-row-lbl">{{ L('Engine', '回测引擎') }}</span>
                <div class="bt-row-ctrl">
                  <div class="bt-seg">
                    <button type="button" :class="['bt-seg-btn', btForm.engine === 'vectorbt' ? 'on' : '']" @click="selectEngine('vectorbt')">{{ L('Timing / Rot.', '择时轮动') }}</button>
                    <button type="button" :class="['bt-seg-btn', btForm.engine === 'qlib' ? 'on' : '']" @click="selectEngine('qlib')">{{ L('Multi-Factor', '多因子') }}</button>
                  </div>
                </div>
              </div>

              <div v-if="btForm.engine === 'vectorbt'" class="bt-form-row">
                <span class="bt-row-lbl">{{ L('Strategy', '策略模型') }}</span>
                <div class="bt-row-ctrl">
                  <ui-select :value="btForm.strategy" size="small" style="width:168px" @change="onStrategyChange">
                    <ui-select-option v-for="t in vectorbtTemplates" :key="t.id" :value="t.id">{{ t.name }}</ui-select-option>
                  </ui-select>
                </div>
              </div>

              <div v-if="btForm.engine === 'vectorbt'" class="bt-form-row">
                <span class="bt-row-lbl">{{ L('Interval', 'K线周期') }}</span>
                <div class="bt-row-ctrl">
                  <ui-select v-model:value="btForm.interval" size="small" style="width:168px">
                    <ui-select-option v-for="iv in INTERVAL_OPTIONS" :key="iv.value" :value="iv.value">{{ isEn ? (iv.label_en || iv.label) : iv.label }}</ui-select-option>
                  </ui-select>
                </div>
              </div>

              <template v-if="isSingleAssetStrategy">
                <div class="bt-form-row col">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                    <span class="bt-row-lbl">{{ L('Symbol', '交易标的') }}</span>
                    <div style="display:flex;flex:1;justify-content:flex-end">
                      <symbol-picker mode="select" compact width="196px" :model-value="btForm.symbol" :label="btForm.symbol" :watchlist="watchlist" :placeholder="L('Search ticker or name…', '输入代码或名称搜索…')" @pick="onPickSymbol" />
                    </div>
                  </div>
                  <div class="bt-chip-strip">
                    <button v-for="qs in QUICK_SYMBOLS" :key="qs.code" type="button"
                            :class="['bt-chip-btn', btForm.symbol === qs.code ? 'on' : '']"
                            @click="btForm.symbol = qs.code">{{ isEn ? (qs.label_en || qs.label) : qs.label }}</button>
                  </div>
                </div>
              </template>
              <div v-else class="bt-form-row">
                <span class="bt-row-lbl">{{ L('Universe', '资产池') }}</span>
                <div class="bt-row-ctrl">
                  <ui-select v-model:value="btForm.universe" size="small" style="width:168px">
                    <ui-select-option v-for="u in universeOptions" :key="u.value" :value="u.value">{{ u.label }}</ui-select-option>
                  </ui-select>
                </div>
              </div>

              <!-- Strategy-Specific Rows -->
              <template v-if="btForm.strategy === 'dual_ma'">
                <div class="bt-form-row"><span class="bt-row-lbl">快线周期</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.fast" :min="2" :max="120" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">慢线周期</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.slow" :min="5" :max="250" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">指数均线 EMA</span><div class="bt-row-ctrl"><ui-switch v-model:checked="btForm.sp.ema" size="small" /></div></div>
              </template>

              <template v-else-if="btForm.strategy === 'macd_trend'">
                <div class="bt-form-row"><span class="bt-row-lbl">快线周期</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.fast" :min="4" :max="50" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">慢线周期</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.slow" :min="10" :max="100" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">信号周期</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.signal" :min="3" :max="30" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">长期过滤均线</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.ma_filter" :min="0" :max="250" size="small" style="width:92px" /></div></div>
              </template>

              <template v-else-if="btForm.strategy === 'rsi_boll_reversion'">
                <div class="bt-form-row"><span class="bt-row-lbl">RSI 周期</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.rsi_window" :min="4" :max="30" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">布林周期</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.boll_window" :min="10" :max="60" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">超卖阈值</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.rsi_low" :min="10" :max="50" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">超买阈值</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.rsi_high" :min="50" :max="90" size="small" style="width:92px" /></div></div>
              </template>

              <template v-else-if="btForm.strategy === 'turtle_breakout'">
                <div class="bt-form-row"><span class="bt-row-lbl">突破周期</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.entry_window" :min="5" :max="120" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">离场周期</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.exit_window" :min="3" :max="60" size="small" style="width:92px" /></div></div>
              </template>

              <template v-else-if="btForm.strategy === 'etf_momentum_rotation'">
                <div class="bt-form-row"><span class="bt-row-lbl">动量回看</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.lookback" :min="5" :max="120" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">调仓间隔</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.rebalance_days" :min="1" :max="60" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">持仓数量</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.top_k" :min="1" :max="15" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">空仓避险</span><div class="bt-row-ctrl"><ui-switch v-model:checked="btForm.sp.abs_momentum_filter" size="small" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">风险调整动量</span><div class="bt-row-ctrl"><ui-switch v-model:checked="btForm.sp.risk_adjusted" size="small" /></div></div>
              </template>

              <template v-else-if="btForm.strategy === 'factor_timing'">
                <div class="bt-form-row">
                  <span class="bt-row-lbl">信号因子</span>
                  <div class="bt-row-ctrl">
                    <ui-select v-model:value="btForm.sp.factor_id" size="small" show-search style="width:168px">
                      <ui-select-option v-for="f in allFactors" :key="f.id" :value="f.id">{{ f.name }}</ui-select-option>
                    </ui-select>
                  </div>
                </div>
                <div class="bt-form-row"><span class="bt-row-lbl">分位窗口</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.pct_window" :min="20" :max="500" :step="10" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">买入分位</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.buy_quantile" :min="0.05" :max="0.98" :step="0.05" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">卖出分位</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.sell_quantile" :min="0.02" :max="0.95" :step="0.05" size="small" style="width:92px" /></div></div>
              </template>

              <template v-else-if="btForm.strategy === 'custom_code'">
                <div class="bt-form-row">
                  <span class="bt-row-lbl">策略名称</span>
                  <div class="bt-row-ctrl"><ui-input v-model:value="btForm.sp.code_name" size="small" style="width:160px" /></div>
                </div>
                <div class="bt-form-row">
                  <span class="bt-row-lbl">代码工作区</span>
                  <div class="bt-row-ctrl">
                    <button type="button" class="bt-text-btn" @click="showCodePane = !showCodePane">{{ showCodePane ? '收起分屏' : '展开分屏' }}</button>
                  </div>
                </div>
              </template>

              <template v-else-if="btForm.engine === 'qlib'">
                <div class="bt-form-row">
                  <span class="bt-row-lbl">合成模型</span>
                  <div class="bt-row-ctrl">
                    <ui-select v-model:value="btForm.sp.model_type" size="small" style="width:160px">
                      <ui-select-option value="lightgbm">LightGBM</ui-select-option>
                      <ui-select-option value="linear_ic">RankIC 加权</ui-select-option>
                    </ui-select>
                  </div>
                </div>
                <div v-if="btForm.custom_factor_ids.length" class="bt-form-row">
                  <span class="bt-row-lbl">自选因子篮</span>
                  <div class="bt-row-ctrl">
                    <span class="ft-mono bt-muted">{{ btForm.custom_factor_ids.length }} 项</span>
                    <button type="button" class="bt-text-btn" @click="btForm.custom_factor_ids = []">重置</button>
                  </div>
                </div>
                <div v-else class="bt-form-row">
                  <span class="bt-row-lbl">特征集合</span>
                  <div class="bt-row-ctrl">
                    <ui-select v-model:value="btForm.sp.factor_set" size="small" style="width:160px">
                      <ui-select-option v-for="fs in FACTOR_SETS" :key="fs.id" :value="fs.id">{{ isEn ? (fs.label_en || fs.label) : fs.label }}</ui-select-option>
                    </ui-select>
                  </div>
                </div>
                <div class="bt-form-row"><span class="bt-row-lbl">持仓数量</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.topk" :min="3" :max="50" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">单次轮换</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.n_drop" :min="1" :max="20" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">调仓间隔</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.rebalance_days" :min="1" :max="30" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">预测周期</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.label_horizon" :min="1" :max="20" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">训练集比例</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.train_ratio" :min="0.35" :max="0.75" :step="0.05" size="small" style="width:92px" /></div></div>
              </template>
            </div>
          </div>

          <div class="bt-inspector-sec">
            <div class="bt-sec-label"><span>交易成本</span></div>
            <div class="bt-inset-group">
              <div class="bt-form-row"><span class="bt-row-lbl">初始资金</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.init_cash" :min="10000" :step="100000" size="small" style="width:126px" /></div></div>
              <div class="bt-form-row">
                <span class="bt-row-lbl">业绩基准</span>
                <div class="bt-row-ctrl">
                  <ui-select v-model:value="btForm.benchmark" size="small" style="width:126px">
                    <ui-select-option v-for="bm in BENCHMARK_OPTIONS" :key="bm.value" :value="bm.value">{{ isEn ? (bm.label_en || bm.label) : bm.label }}</ui-select-option>
                    <ui-select-option v-if="isSingleAssetStrategy" value="self">{{ L('Buy & Hold', '标的持有') }}</ui-select-option>
                  </ui-select>
                </div>
              </div>
              <div class="bt-form-row"><span class="bt-row-lbl">佣金 bps</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.fees_bps" :min="0" :max="50" :step="0.5" size="small" style="width:92px" /></div></div>
              <div v-if="btForm.engine === 'qlib'" class="bt-form-row"><span class="bt-row-lbl">印花税 bps</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.stamp_duty_bps" :min="0" :max="50" :step="0.5" size="small" style="width:92px" /></div></div>
              <div class="bt-form-row"><span class="bt-row-lbl">滑点 bps</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.slippage_bps" :min="0" :max="50" :step="1" size="small" style="width:92px" /></div></div>
            </div>
          </div>

          <div v-if="isSingleAssetStrategy" class="bt-inspector-sec">
            <div class="bt-sec-label"><span>风控阈值</span></div>
            <div class="bt-inset-group">
              <div class="bt-form-row"><span class="bt-row-lbl">止损 %</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.stop_loss_pct" :min="0" :max="50" size="small" style="width:92px" /></div></div>
              <div class="bt-form-row"><span class="bt-row-lbl">止盈 %</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.take_profit_pct" :min="0" :max="200" size="small" style="width:92px" /></div></div>
            </div>
          </div>
        </div>

        <!-- Tab 2: Integrated Experiment Runs (enables clean 2-column mode) -->
        <div v-else-if="rightRailMode === 'runs'" class="bt-inspector-runs">
          <div class="bt-runs-filter-row">
            <input v-model="runsQuery" type="text" class="bt-search-mini" :placeholder="L('Search runs', '搜索实验')" />
            <div class="bt-seg">
              <button v-for="sk in [{k:'time',l:L('Time','时间')},{k:'sharpe',l:L('Sharpe','夏普')},{k:'return',l:L('Ret','收益')}]" :key="'rrs-' + sk.k"
                      type="button" :class="['bt-seg-btn', runsSort === sk.k ? 'on' : '']"
                      @click="runsSort = sk.k">{{ sk.l }}</button>
            </div>
          </div>
          <div v-if="compareIds.length" class="bt-cmp-strip">
            <span>{{ L('Compare (' + compareIds.length + ')', '已选 ' + compareIds.length + ' 项对比') }}</span>
            <button type="button" class="bt-text-btn" @click="$emit('clear-compare')">{{ L('Clear', '清空') }}</button>
          </div>
          <div class="bt-runs-scroll">
            <div v-if="!displayJobs.length" class="bt-empty">{{ L('No runs yet', '暂无实验') }}</div>
            <div v-for="j in displayJobs" :key="'rr-' + j.id"
                 :class="['bt-run-row', activeBtJob && activeBtJob.id === j.id ? 'on' : '']"
                 @click="$emit('select-job', j.id)"
                 @dblclick.stop="startEditJobTitle(j)">
              <div class="bt-run-top">
                <ui-checkbox v-if="j.status === 'done'"
                             :checked="compareIds.includes(j.id)"
                             @click.stop
                             @change="$emit('toggle-compare', j)" />
                <input v-if="editingJobId === j.id" v-model="editingTitle" type="text" class="bt-search-mini"
                       @click.stop @blur="commitEditJobTitle(j)" @keydown.enter.prevent="commitEditJobTitle(j)" />
                <span v-else class="bt-run-title" :title="customJobTitles[j.id] || j.title">{{ customJobTitles[j.id] || j.title }}</span>
                <div :class="['bt-run-actions', pinnedJobIds.includes(j.id) ? 'has-pin' : '']">
                  <button type="button" :class="['bt-mini-act', pinnedJobIds.includes(j.id) ? 'pinned' : '']"
                          @click.stop="$emit('toggle-pin-job', j.id)"
                          v-html="pinnedJobIds.includes(j.id) ? ICONS.pinFill : ICONS.pin"></button>
                  <button type="button" class="bt-mini-act del" @click.stop="$emit('delete-job', j.id)">×</button>
                </div>
              </div>
              <div class="bt-run-bot ft-mono">
                <template v-if="j.status === 'done' && j.summary && j.summary.total_return != null">
                  <span :class="clsVal(j.summary.total_return)">{{ fmtSigned(j.summary.total_return, '%', 1) }}</span>
                  <span>SR {{ j.summary.sharpe }}</span>
                  <span class="bt-down">{{ j.summary.max_drawdown }}%</span>
                </template>
                <span v-else-if="j.status === 'failed'" class="bt-up">{{ L('Failed', '失败') }}</span>
                <span v-else>{{ j.progress }}%</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Tab 3: Clean Key-Value Performance Metrics -->
        <div v-else class="bt-inspector-scroll">
          <div v-if="!btResult" class="bt-empty">暂无指标</div>
          <template v-else>
            <div class="bt-inspector-sec">
              <div class="bt-sec-label"><span>收益表现</span></div>
              <div class="bt-inset-group">
                <div class="bt-kv-row"><span>期末权益</span><b class="ft-mono">{{ Number(btResult.kpis.final_equity).toLocaleString() }}</b></div>
                <div class="bt-kv-row"><span>累计收益</span><b class="ft-mono" :class="clsVal(btResult.kpis.total_return)">{{ fmtSigned(btResult.kpis.total_return) }}</b></div>
                <div class="bt-kv-row"><span>年化收益</span><b class="ft-mono" :class="clsVal(btResult.kpis.annual_return)">{{ fmtSigned(btResult.kpis.annual_return) }}</b></div>
                <div class="bt-kv-row"><span>基准年化</span><b class="ft-mono">{{ fmtSigned(btResult.kpis.benchmark_annual) }}</b></div>
                <div class="bt-kv-row"><span>超额年化</span><b class="ft-mono" :class="clsVal(btResult.kpis.excess_annual)">{{ fmtSigned(btResult.kpis.excess_annual) }}</b></div>
                <div class="bt-kv-row"><span>Alpha / Beta</span><b class="ft-mono">{{ fmtSigned(btResult.kpis.alpha) }} / {{ btResult.kpis.beta }}</b></div>
              </div>
            </div>

            <div class="bt-inspector-sec">
              <div class="bt-sec-label"><span>风险比率</span></div>
              <div class="bt-inset-group">
                <div class="bt-kv-row"><span>夏普比率</span><b class="ft-mono">{{ btResult.kpis.sharpe }}</b></div>
                <div class="bt-kv-row"><span>索提诺比率</span><b class="ft-mono">{{ btResult.kpis.sortino }}</b></div>
                <div class="bt-kv-row"><span>卡玛比率</span><b class="ft-mono">{{ btResult.kpis.calmar }}</b></div>
                <div class="bt-kv-row"><span>信息比率</span><b class="ft-mono">{{ btResult.kpis.info_ratio }}</b></div>
              </div>
            </div>

            <div class="bt-inspector-sec">
              <div class="bt-sec-label"><span>回撤与波动</span></div>
              <div class="bt-inset-group">
                <div class="bt-kv-row"><span>最大回撤</span><b class="ft-mono bt-down">{{ btResult.kpis.max_drawdown }}%</b></div>
                <div class="bt-kv-row"><span>最长水下天数</span><b class="ft-mono">{{ btResult.kpis.max_dd_days }}d</b></div>
                <div class="bt-kv-row"><span>年化波动率</span><b class="ft-mono">{{ btResult.kpis.volatility }}%</b></div>
                <div class="bt-kv-row"><span>VaR / CVaR 95%</span><b class="ft-mono bt-down">{{ btResult.kpis.var_95 }}% / {{ btResult.kpis.cvar_95 }}%</b></div>
                <div class="bt-kv-row"><span>偏度 / 峰度</span><b class="ft-mono">{{ btResult.kpis.skew }} / {{ btResult.kpis.kurtosis }}</b></div>
              </div>
            </div>

            <div class="bt-inspector-sec">
              <div class="bt-sec-label"><span>交易统计</span></div>
              <div class="bt-inset-group">
                <div class="bt-kv-row"><span>成交笔数</span><b class="ft-mono">{{ btResult.kpis.total_trades }}</b></div>
                <div class="bt-kv-row"><span>胜率 / 日胜率</span><b class="ft-mono">{{ btResult.kpis.win_rate }}% / {{ btResult.kpis.pos_days_pct }}%</b></div>
                <div class="bt-kv-row"><span>盈亏比 / 期望</span><b class="ft-mono">{{ btResult.kpis.profit_factor }} / {{ fmtSigned(btResult.kpis.expectancy) }}</b></div>
                <div class="bt-kv-row"><span>均盈 / 均亏</span><b class="ft-mono">{{ fmtSigned(btResult.kpis.avg_win_pct) }} / {{ fmtSigned(btResult.kpis.avg_loss_pct) }}</b></div>
                <div class="bt-kv-row"><span>最大连盈 / 连亏</span><b class="ft-mono">{{ btResult.kpis.max_win_streak }}d / {{ btResult.kpis.max_loss_streak }}d</b></div>
                <div class="bt-kv-row"><span>平均持仓</span><b class="ft-mono">{{ btResult.kpis.avg_holding_days }}d</b></div>
              </div>
            </div>
          </template>
        </div>

        <div class="bt-inspector-foot">
          <div v-if="isFormDirty && activeBtJob" class="bt-dirty-bar">
            <span>{{ L('Params modified', '参数已修改') }}</span>
            <button type="button" class="bt-text-btn" @click="$emit('restore-job-params', activeBtJob)">{{ L('Restore', '还原') }}</button>
          </div>
          <button type="button" class="bt-primary-btn block" :disabled="isBtRunning" @click="$emit('run-backtest')">
            {{ isBtRunning ? L('Computing...', '计算中...') : L('Run Backtest', '运行回测') }}
          </button>
          <button v-if="canSweep" type="button" class="bt-ghost-btn" style="width:100%;justify-content:center;height:29px"
                  :disabled="isSweepRunning" @click="mainView = 'sweep'; triggerSweep()">
            {{ isSweepRunning ? L('Scanning...', '扫描中...') : L('Param Sensitivity Sweep', '参数敏感性扫描') }}
          </button>
        </div>
      </aside>
    </template>
  </div>
  `,
}
