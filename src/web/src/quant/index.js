import {
  ref,
  shallowRef,
  markRaw,
  reactive,
  computed,
  watch,
  onMounted,
  onBeforeUnmount,
  onActivated,
  onDeactivated,
} from 'vue/dist/vue.esm-bundler.js'
import { auiMessage as message } from '../aui_components.js'
import { pushUndoToast, clipUndoLabel, postKeepalive } from '../undo_toast.js'
import { ensureQuantStyles } from './styles.js'
import { qGet, qPost } from './api.js'
import { ICONS } from './constants.js'
import { L, isEn } from '../i18n.js'
import {
  quantSyncStore,
  marketColorStore,
  hydrateActiveSync,
  startGlobalSync,
  startIncrementalSync,
  stopGlobalSync,
  onQuantSyncEvent,
  loadWorkspacePrefs,
  saveWorkspacePrefs,
  createDefaultBtForm,
  restoreJobParamsToForm,
  isoOffsetDays,
  todayIso,
} from './store.js'
import { downloadTearsheetHtml } from './export_html.js'
import { WorkbenchView } from './views/WorkbenchView.js'
import { FactorLabView } from './views/FactorLabView.js'
import { WarehouseView } from './views/WarehouseView.js'

export {
  quantSyncStore,
  marketColorStore,
  hydrateActiveSync,
  startGlobalSync,
  startIncrementalSync,
  stopGlobalSync,
  onQuantSyncEvent,
}

export const BacktestLab = {
  name: 'BacktestLab',
  components: { WorkbenchView, FactorLabView, WarehouseView },
  props: {
    dark: { type: Boolean, default: false },
    watchlist: { type: Array, default: () => [] },
  },
  emits: ['ask-ai'],
  setup(props, { emit }) {
    ensureQuantStyles()
    const saved = loadWorkspacePrefs()

    const mode = ref(saved.mode || 'workbench') // workbench | factors | data
    const colorScheme = computed({
      get: () => marketColorStore.scheme,
      set: (v) => marketColorStore.setScheme(v),
    })

    // Resizable & Collapsible IDE Layout (v2 defaults: clean 2-column canvas + right inspector, collapsible bottom dock)
    const isLayoutV2 = Number(saved.layoutVersion || 0) >= 2
    const showRunsRail = ref(isLayoutV2 ? saved.showRunsRail === true : false)
    const showRightRail = ref(saved.showRightRail !== false)
    const showBottomDock = ref(isLayoutV2 ? saved.showBottomDock === true : false)
    const leftWidth = ref(Number(saved.leftWidth) || 236)
    const rightWidth = ref(Number(saved.rightWidth) || 316)
    const dockHeight = ref(Number(saved.dockHeight) || 210)
    const factorLeftPct = ref(Number(saved.factorLeftPct) || 44)
    const isCanvasMaximized = computed(() => !showRunsRail.value && !showRightRail.value && !showBottomDock.value)

    let prevPanesBeforeMax = null
    function toggleCanvasMaximize() {
      if (isCanvasMaximized.value) {
        const p = prevPanesBeforeMax || { l: true, r: true, d: true }
        showRunsRail.value = p.l
        showRightRail.value = p.r
        showBottomDock.value = p.d
      } else {
        prevPanesBeforeMax = { l: showRunsRail.value, r: showRightRail.value, d: showBottomDock.value }
        showRunsRail.value = false
        showRightRail.value = false
        showBottomDock.value = false
      }
    }

    // Environment & Warehouse
    const envLoading = ref(false)
    const envStatus = ref({
      ok: false, python: '', isolated_venv: false, tushare_ready: false, packages: {},
      data_hub: { builtin_available: 0, builtin_count: 0, external_count: 0, tushare_ready: false },
      store: { exists: false, total_rows: 0, symbols: 0, min_date: '', max_date: '', basic_rows: 0, limit_rows: 0, bars_5m_rows: 0, bars_5m_symbols: 0, qlib_bin_ready: false, disk_mb: 0, universes: {}, last_sync_at: 0 },
      templates: [],
    })
    const storeSymbols = shallowRef([])

    // Jobs, Compare, Pins & Custom Titles
    const jobs = shallowRef([])
    const compareIds = ref([])
    const compareCache = reactive({})
    const pinnedJobIds = ref(Array.isArray(saved.pinnedJobIds) ? saved.pinnedJobIds : [])
    const customJobTitles = reactive(saved.customJobTitles && typeof saved.customJobTitles === 'object' ? { ...saved.customJobTitles } : {})
    const activeBtJob = shallowRef(null)
    const activeSweepJob = shallowRef(null)
    const activeEvalJob = shallowRef(null)
    const activeBatchJob = shallowRef(null)
    const activeSyncJob = computed(() => quantSyncStore.job)
    const resumableSync = computed(() => quantSyncStore.resumable || envStatus.value.resumable_sync || null)

    // Backtest Form (persisted draft)
    const btForm = reactive(createDefaultBtForm(saved.btForm || {}))

    // Factor Research State & Instant Cache
    const catalogFactors = ref([])
    const customFactors = ref(Array.isArray(saved.customFactors) ? saved.customFactors : [])
    const leaderboardMap = reactive({})
    const factorBasket = ref(Array.isArray(saved.factorBasket) ? saved.factorBasket : [])
    const selectedFactorId = ref('wq_alpha006')
    const customFactorExpr = ref('')
    const useCustomExpr = ref(false)
    const evalForm = reactive({ universe: 'hs300', quantiles: 5, standardize: true, flip_sign: false })
    const evalCache = new Map()
    const corrModalOpen = ref(false)
    const corrLoading = ref(false)
    const corrResult = ref(null)

    const allFactors = computed(() => {
      const customRows = customFactors.value.map((cf) => ({
        id: cf.id,
        name: cf.name,
        family: 'Custom',
        category: L('Custom', '自定义'),
        formula: cf.expr,
        isCustom: true,
      }))
      return [...customRows, ...catalogFactors.value]
    })

    // Sync Form (independent per-market cards -> compiled cleanly to backend scopes)
    const syncForm = reactive({
      // 1) A股市场
      cnEnabled: true,
      cnTier: 'hs300',          // 'etf' | 'hs300' | 'zz500' | 'all'
      cnEtf: true,
      include_delisted: false,
      cn1d: true,
      cn5m: false,
      cnFund: true,
      cnMoneyflow: false,
      // 2) 港股市场
      hkEnabled: true,
      hk1d: true,
      hk5m: false,
      // 3) 美股市场
      usEnabled: true,
      usStocks: true,
      usEtf: true,
      us1d: true,
      us5m: false,
      usFund: true,
      // 4) 全球宏观
      globalEnabled: true,
      // 时间与追加
      rangeMode: 'years',
      years: 5,
      years_5m: 3,
      start_date: isoOffsetDays(365 * 5),
      end_date: todayIso(),
      hs300_limit: 300,
      zz500_limit: 500,
      custom_symbols_text: '',
    })

    function compileSyncScopes(f = syncForm) {
      const out = []
      if (f.cnEnabled) {
        if (f.cn1d || f.cn5m) {
          if (f.cnTier === 'all') out.push('cn_all')
          else if (f.cnTier === 'hs300') out.push('hs300')
          else if (f.cnTier === 'zz500') out.push('zz500')
          if (f.cnTier === 'etf' || f.cnEtf) out.push('etf_pool')
        }
        if (f.cn5m) out.push('cn_5m')
        if (f.cnFund && f.cnTier !== 'etf') out.push('cn_fundamentals')
        if (f.cnMoneyflow && f.cnTier !== 'etf') out.push('cn_moneyflow')
      }
      if (f.hkEnabled) {
        if (f.hk1d) out.push('hk_stocks')
        if (f.hk5m) out.push('hk_5m')
      }
      if (f.usEnabled) {
        if (f.us1d) {
          if (f.usStocks) out.push('us_stocks')
          if (f.usEtf) out.push('us_etf')
        }
        if (f.us5m) out.push('us_5m')
        if (f.usFund) out.push('us_fundamentals')
      }
      if (f.globalEnabled) {
        out.push('global')
      }
      return [...new Set(out)]
    }

    const autoSyncForm = reactive({
      enabled: true,
      cn_time: '16:30',
      us_time: '06:30',
      last_cn_date: '',
      last_us_date: '',
    })

    // Persist workspace preferences & drafts cleanly
    let persistTimer = null
    watch(
      () => [
        mode.value, colorScheme.value,
        showRunsRail.value, showRightRail.value, showBottomDock.value,
        leftWidth.value, rightWidth.value, dockHeight.value, factorLeftPct.value,
        pinnedJobIds.value, customJobTitles, customFactors.value, factorBasket.value, btForm,
      ],
      () => {
        if (persistTimer) clearTimeout(persistTimer)
        persistTimer = setTimeout(() => {
          saveWorkspacePrefs({
            layoutVersion: 2,
            mode: mode.value,
            colorScheme: colorScheme.value,
            showRunsRail: showRunsRail.value,
            showRightRail: showRightRail.value,
            showBottomDock: showBottomDock.value,
            leftWidth: leftWidth.value,
            rightWidth: rightWidth.value,
            dockHeight: dockHeight.value,
            factorLeftPct: factorLeftPct.value,
            pinnedJobIds: [...pinnedJobIds.value],
            customJobTitles: { ...customJobTitles },
            customFactors: [...customFactors.value],
            factorBasket: [...factorBasket.value],
            btForm: JSON.parse(JSON.stringify(btForm)),
          })
        }, 280)
      },
      { deep: true }
    )

    function evalCacheKey(fid, expr) {
      return `${evalForm.universe}|${evalForm.quantiles}|${evalForm.standardize ? 1 : 0}|${evalForm.flip_sign ? 1 : 0}|${expr ? ('expr:' + expr.trim()) : fid}`
    }

    async function loadStatus(force = false) {
      envLoading.value = true
      try {
        const res = await qGet('/api/quant/status' + (force ? '?force=1' : ''))
        if (res && res.ok) {
          envStatus.value = { ...envStatus.value, ...res }
          if (res.auto_sync) {
            autoSyncForm.enabled = res.auto_sync.enabled !== false
            autoSyncForm.cn_time = res.auto_sync.cn_time || '16:30'
            autoSyncForm.us_time = res.auto_sync.us_time || '06:30'
            autoSyncForm.last_cn_date = res.auto_sync.last_cn_date || ''
            autoSyncForm.last_us_date = res.auto_sync.last_us_date || ''
          }
          if (!btForm.start_date && res.store && res.store.min_date) btForm.start_date = res.store.min_date
          if (!btForm.end_date && res.store && res.store.max_date) btForm.end_date = res.store.max_date
        }
      } finally {
        envLoading.value = false
      }
    }

    async function loadStoreSymbols() {
      const res = await qGet('/api/quant/symbols')
      if (res && res.ok && Array.isArray(res.items)) storeSymbols.value = res.items
    }

    async function loadFactors() {
      const res = await qGet('/api/quant/factors')
      if (res && res.ok && Array.isArray(res.items)) catalogFactors.value = res.items
    }

    async function loadLeaderboard() {
      const res = await qGet('/api/quant/leaderboard?universe=' + encodeURIComponent(evalForm.universe))
      if (res && res.ok && Array.isArray(res.items)) {
        for (const k of Object.keys(leaderboardMap)) delete leaderboardMap[k]
        for (const it of res.items) leaderboardMap[it.factor_id] = it
      }
    }

    async function openJobDetail(jobId, switchMode = false) {
      const res = await qGet('/api/quant/job/' + encodeURIComponent(jobId))
      if (!res || !res.ok || !res.job) return
      const job = res.job
      if (job.job_type === 'backtest') {
        activeBtJob.value = job
        compareCache[job.id] = job
        if (switchMode) mode.value = 'workbench'
      } else if (job.job_type === 'factor_eval') {
        activeEvalJob.value = job
        if (job.result && job.result.ok && job.params) {
          const ck = `${job.params.universe || 'hs300'}|${job.params.quantiles || 5}|${job.params.standardize !== false ? 1 : 0}|${job.params.flip_sign ? 1 : 0}|${job.params.custom_expr ? ('expr:' + job.params.custom_expr.trim()) : job.params.factor_id}`
          evalCache.set(ck, job)
        }
        if (switchMode) mode.value = 'factors'
      } else if (job.job_type === 'param_sweep') {
        activeSweepJob.value = job
        if (switchMode) mode.value = 'workbench'
      }
    }

    async function loadJobs() {
      const res = await qGet('/api/quant/jobs?limit=60')
      if (!res || !res.ok || !Array.isArray(res.items)) return
      jobs.value = res.items
      let hasRunning = false

      const runBt = res.items.find((j) => j.job_type === 'backtest' && (j.status === 'pending' || j.status === 'running'))
      if (runBt) { activeBtJob.value = runBt; hasRunning = true }
      else if (!activeBtJob.value) {
        const firstBt = res.items.find((j) => j.job_type === 'backtest' && j.status === 'done')
        if (firstBt) await openJobDetail(firstBt.id, false)
      }

      const runEv = res.items.find((j) => j.job_type === 'factor_eval' && (j.status === 'pending' || j.status === 'running'))
      if (runEv) { activeEvalJob.value = runEv; hasRunning = true }
      else if (!activeEvalJob.value) {
        const firstEv = res.items.find((j) => j.job_type === 'factor_eval' && j.status === 'done')
        if (firstEv) {
          await openJobDetail(firstEv.id, false)
          if (activeEvalJob.value && activeEvalJob.value.result && activeEvalJob.value.result.factor_id && activeEvalJob.value.result.factor_id !== 'custom') {
            selectedFactorId.value = activeEvalJob.value.result.factor_id
          }
        }
      }

      const runSw = res.items.find((j) => j.job_type === 'param_sweep' && (j.status === 'pending' || j.status === 'running'))
      if (runSw) { activeSweepJob.value = runSw; hasRunning = true }
      const runBa = res.items.find((j) => j.job_type === 'factor_batch' && (j.status === 'pending' || j.status === 'running'))
      if (runBa) { activeBatchJob.value = runBa; hasRunning = true }

      if (hasRunning) ensurePolling()
    }

    let pollTimer = null
    let isViewActive = true

    function stopPolling() {
      if (pollTimer) {
        clearInterval(pollTimer)
        pollTimer = null
      }
    }

    let pollBusy = false
    function ensurePolling() {
      if (pollTimer || !isViewActive) return
      pollTimer = setInterval(async () => {
        if (pollBusy || (typeof document !== 'undefined' && document.hidden)) return
        const running = [activeBtJob.value, activeSweepJob.value, activeEvalJob.value, activeBatchJob.value].filter(
          (j) => j && (j.status === 'pending' || j.status === 'running')
        )
        if (!running.length) {
          stopPolling()
          return
        }
        pollBusy = true
        try {
          let anyDone = false
          for (const t of running) {
            const res = await qGet('/api/quant/job/' + encodeURIComponent(t.id))
            if (!res || !res.ok || !res.job) continue
            const u = markRaw(res.job)
            if (u.job_type === 'backtest') activeBtJob.value = u
            else if (u.job_type === 'param_sweep') activeSweepJob.value = u
            else if (u.job_type === 'factor_eval') activeEvalJob.value = u
            else if (u.job_type === 'factor_batch') activeBatchJob.value = u

            if (u.status === 'done' || u.status === 'failed') {
              anyDone = true
              if (u.status === 'done') {
                if (u.job_type === 'backtest') {
                  compareCache[u.id] = u
                  const cKeys = Object.keys(compareCache)
                  if (cKeys.length > 16) delete compareCache[cKeys[0]]
                  message.success(L('Backtest complete', '回测完成'))
                } else if (u.job_type === 'param_sweep') {
                  message.success(L('Parameter sweep complete', '参数扫描完成'))
                } else if (u.job_type === 'factor_batch') {
                  loadLeaderboard()
                  message.success(L('Batch evaluation complete', '批量检验完成'))
                } else if (u.job_type === 'factor_eval') {
                  if (u.params) {
                    const ck = evalCacheKey(u.params.factor_id, u.params.custom_expr)
                    if (evalCache.size >= 24) evalCache.delete(evalCache.keys().next().value)
                    evalCache.set(ck, u)
                  }
                  loadLeaderboard()
                  message.success(L('Factor evaluation complete', '因子检验完成'))
                }
              } else if (u.error) {
                message.error(String(u.error).slice(0, 120))
              }
            }
          }
          if (anyDone) loadJobs()
        } finally {
          pollBusy = false
        }
      }, 1050)
    }

    // Actions
    function setQuickDateRange(key) {
      const maxD = (envStatus.value.store && envStatus.value.store.max_date) || todayIso()
      const minD = (envStatus.value.store && envStatus.value.store.min_date) || ''
      if (key === 'ALL') {
        btForm.start_date = minD
        btForm.end_date = maxD
        return
      }
      const daysMap = { '6M': 183, '1Y': 365, '2Y': 730, '3Y': 1095, '5Y': 1826 }
      const dBack = daysMap[key] || 365
      const endObj = new Date(maxD + 'T00:00:00')
      const startObj = new Date(endObj.getTime() - dBack * 86400000)
      const pad = (n) => String(n).padStart(2, '0')
      const sIso = `${startObj.getFullYear()}-${pad(startObj.getMonth() + 1)}-${pad(startObj.getDate())}`
      btForm.start_date = (minD && sIso < minD) ? minD : sIso
      btForm.end_date = maxD
    }

    function applyPreset(p) {
      p.apply(btForm)
      message.info(L(`Loaded ${p.title_en || p.title}`, `已载入 ${p.title}`))
    }

    function handleRestoreJobParams(job) {
      if (restoreJobParamsToForm(btForm, job)) {
        showRightRail.value = true
        message.success(L('Experiment parameters restored', '已回填实验参数'))
      }
    }

    async function runBacktest() {
      if (!envStatus.value.store || !envStatus.value.store.exists) {
        message.warning(L('Please sync local data first', '请先同步本地数据'))
        mode.value = 'data'
        return
      }
      const spPayload = { ...btForm.sp }
      if (btForm.strategy === 'factor_timing') {
        const cf = customFactors.value.find((c) => c.id === btForm.sp.factor_id)
        spPayload.custom_expr = cf ? cf.expr : ''
      }
      if (btForm.engine === 'qlib' && btForm.custom_factor_ids.length) {
        spPayload.factor_ids = [...btForm.custom_factor_ids]
        spPayload.factor_set = `basket_${btForm.custom_factor_ids.length}`
        spPayload.custom_factors = customFactors.value.filter((c) => btForm.custom_factor_ids.includes(c.id))
      }
      const res = await qPost('/api/quant/backtest', {
        engine: btForm.engine,
        strategy: btForm.strategy,
        interval: btForm.engine === 'vectorbt' ? (btForm.interval || '1d') : '1d',
        symbol: btForm.symbol,
        universe: btForm.universe,
        benchmark: btForm.benchmark,
        start_date: btForm.start_date,
        end_date: btForm.end_date,
        init_cash: btForm.init_cash,
        fees_bps: btForm.fees_bps,
        stamp_duty_bps: btForm.stamp_duty_bps,
        slippage_bps: btForm.slippage_bps,
        stop_loss_pct: btForm.stop_loss_pct,
        take_profit_pct: btForm.take_profit_pct,
        strategy_params: spPayload,
      })
      if (!res || !res.ok) return message.error((res && res.error) || L('Backtest submission failed', '回测提交失败'))
      activeBtJob.value = { id: res.job_id, job_type: 'backtest', title: res.title, engine: res.engine, status: 'pending', progress: 4, stage: L('Starting backtest engine', '启动回测引擎') }
      ensurePolling()
      loadJobs()
    }

    async function runParamSweep(gridOpts = {}) {
      if (btForm.engine !== 'vectorbt' || ['factor_timing', 'custom_code'].includes(btForm.strategy)) return
      const res = await qPost('/api/quant/sweep', {
        strategy: btForm.strategy,
        symbol: btForm.symbol,
        universe: btForm.universe,
        start_date: btForm.start_date,
        end_date: btForm.end_date,
        fees_bps: btForm.fees_bps,
        slippage_bps: btForm.slippage_bps,
        strategy_params: { ...btForm.sp },
        ...gridOpts,
      })
      if (!res || !res.ok) return message.error((res && res.error) || L('Parameter sweep submission failed', '参数扫描提交失败'))
      activeSweepJob.value = { id: res.job_id, job_type: 'param_sweep', title: res.title, status: 'pending', progress: 5, stage: L('Scanning parameter grid', '扫描参数网格') }
      ensurePolling()
    }

    function applySweepCell(params) {
      const sr = activeSweepJob.value && activeSweepJob.value.result
      if (!sr || !params || !Array.isArray(params.value)) return
      const [xi, yi, val] = params.value
      if (val == null) return
      const xv = sr.x_vals[xi]
      const yv = sr.y_vals[yi]
      btForm.sp[sr.x_key] = xv
      btForm.sp[sr.y_key] = yv
      showRightRail.value = true
      message.success(L(`Applied ${sr.x_label}=${xv} · ${sr.y_label}=${yv}`, `已填入 ${sr.x_label}=${xv} · ${sr.y_label}=${yv}`))
    }

    // Factor Research Actions
    async function runFactorEval(opts = {}) {
      const isCustom = opts.custom ? true : useCustomExpr.value
      let targetId = selectedFactorId.value
      let expr = isCustom ? customFactorExpr.value.trim() : ''

      if (!isCustom) {
        const cf = customFactors.value.find((c) => c.id === targetId)
        if (cf) {
          expr = cf.expr
          targetId = 'custom'
        }
      } else {
        targetId = 'custom'
      }

      const ck = evalCacheKey(targetId, expr)
      if (!opts.force && evalCache.has(ck)) {
        activeEvalJob.value = evalCache.get(ck)
        return
      }

      const res = await qPost('/api/quant/factor_eval', {
        factor_id: targetId,
        custom_expr: expr,
        universe: evalForm.universe,
        quantiles: evalForm.quantiles,
        standardize: evalForm.standardize,
        flip_sign: evalForm.flip_sign,
      })
      if (!res || !res.ok) return message.error((res && res.error) || L('Factor evaluation failed', '因子检验提交失败'))
      activeEvalJob.value = { id: res.job_id, job_type: 'factor_eval', title: res.title, status: 'pending', progress: 5, stage: L('Computing quantiles & IC', '计算分层与 IC') }
      ensurePolling()
    }

    function onSelectFactorRow(row) {
      selectedFactorId.value = row.id
      useCustomExpr.value = false
      const expr = row.isCustom ? row.formula : ''
      const ck = evalCacheKey(row.isCustom ? 'custom' : row.id, expr)
      if (evalCache.has(ck)) {
        activeEvalJob.value = evalCache.get(ck)
        return
      }
      // Check historical jobs list before running new job
      const hist = jobs.value.find(
        (j) =>
          j.job_type === 'factor_eval' &&
          j.status === 'done' &&
          j.params &&
          (j.params.universe || 'hs300') === evalForm.universe &&
          (row.isCustom ? j.params.custom_expr === row.formula : j.params.factor_id === row.id)
      )
      if (hist) {
        openJobDetail(hist.id, false)
      } else {
        runFactorEval({ force: true })
      }
    }

    async function runFactorBatch({ family, horizon }) {
      const res = await qPost('/api/quant/factor_batch', {
        family,
        universe: evalForm.universe,
        horizon: horizon || 5,
      })
      if (!res || !res.ok) return message.error((res && res.error) || L('Batch evaluation failed', '批量检验提交失败'))
      activeBatchJob.value = { id: res.job_id, job_type: 'factor_batch', title: res.title, status: 'pending', progress: 5, stage: L('Scanning factors', '批量扫描因子') }
      ensurePolling()
    }

    function saveCustomFactor({ name, expr }) {
      const id = 'cf_' + Date.now().toString(36)
      customFactors.value.unshift({ id, name, expr })
      selectedFactorId.value = id
      useCustomExpr.value = false
      message.success(L(`Saved factor ${name}`, `已保存因子 ${name}`))
    }

    function deleteCustomFactor(id) {
      const idx = customFactors.value.findIndex((c) => c.id === id)
      if (idx < 0) return
      const removed = customFactors.value[idx]
      const basketIdx = factorBasket.value.indexOf(id)
      customFactors.value = customFactors.value.filter((c) => c.id !== id)
      factorBasket.value = factorBasket.value.filter((fid) => fid !== id)
      const label = clipUndoLabel(removed.name || removed.id)
      pushUndoToast({
        message: L(`Custom factor "${label}" deleted`, `自定义因子「${label}」已被删除`),
        onUndo() {
          if (!customFactors.value.some((c) => c.id === removed.id)) {
            const next = customFactors.value.slice()
            next.splice(Math.min(idx, next.length), 0, removed)
            customFactors.value = next
          }
          if (basketIdx >= 0 && !factorBasket.value.includes(id)) {
            const nextB = factorBasket.value.slice()
            nextB.splice(Math.min(basketIdx, nextB.length), 0, id)
            factorBasket.value = nextB
          }
        },
      })
    }

    function toggleBasket(fid) {
      const idx = factorBasket.value.indexOf(fid)
      if (idx >= 0) factorBasket.value.splice(idx, 1)
      else factorBasket.value.push(fid)
    }

    async function openFactorCorrModal() {
      if (factorBasket.value.length < 2) return
      corrModalOpen.value = true
      corrLoading.value = true
      corrResult.value = null
      try {
        const res = await qPost('/api/quant/factor_corr', {
          factor_ids: factorBasket.value,
          universe: evalForm.universe,
          custom_factors: customFactors.value.filter((c) => factorBasket.value.includes(c.id)),
        })
        if (res && res.ok) corrResult.value = res
        else message.error((res && res.error) || L('Correlation calculation failed', '相关性计算失败'))
      } finally {
        corrLoading.value = false
      }
    }

    function sendBasketToQlib() {
      if (!factorBasket.value.length) return
      btForm.engine = 'qlib'
      btForm.strategy = 'qlib_multifactor'
      btForm.universe = evalForm.universe
      btForm.custom_factor_ids = [...factorBasket.value]
      showRightRail.value = true
      mode.value = 'workbench'
      message.success(L(`Loaded ${factorBasket.value.length} factors`, `已载入 ${factorBasket.value.length} 项因子`))
    }

    function sendSingleFactorToTiming(factorRow) {
      if (!factorRow) return
      btForm.engine = 'vectorbt'
      btForm.strategy = 'factor_timing'
      btForm.sp.factor_id = factorRow.id
      btForm.custom_factor_ids = []
      showRightRail.value = true
      mode.value = 'workbench'
      message.info(L(`Selected timing factor ${factorRow.name}`, `已选入择时因子 ${factorRow.name}`))
    }

    // Runs Management
    async function toggleCompare(job) {
      const idx = compareIds.value.indexOf(job.id)
      if (idx >= 0) { compareIds.value.splice(idx, 1); return }
      if (compareIds.value.length >= 5) return message.warning(L('Compare up to 5 experiments', '最多对比 5 项实验'))
      compareIds.value.push(job.id)
      if (!compareCache[job.id]) {
        const res = await qGet('/api/quant/job/' + encodeURIComponent(job.id))
        if (res && res.ok && res.job) compareCache[job.id] = res.job
      }
    }

    function togglePinJob(id) {
      const idx = pinnedJobIds.value.indexOf(id)
      if (idx >= 0) pinnedJobIds.value.splice(idx, 1)
      else pinnedJobIds.value.push(id)
    }

    function renameJob({ id, title }) {
      if (!title) delete customJobTitles[id]
      else customJobTitles[id] = title
    }

    async function deleteJob(jobId) {
      const idx = jobs.value.findIndex((j) => j.id === jobId)
      if (idx < 0) return
      const removed = jobs.value[idx]
      const cmpIdx = compareIds.value.indexOf(jobId)
      const pinIdx = pinnedJobIds.value.indexOf(jobId)
      const wasActive = activeBtJob.value && activeBtJob.value.id === jobId ? activeBtJob.value : null
      jobs.value = jobs.value.filter((j) => j.id !== jobId)
      compareIds.value = compareIds.value.filter((id) => id !== jobId)
      pinnedJobIds.value = pinnedJobIds.value.filter((id) => id !== jobId)
      if (wasActive) activeBtJob.value = null
      const label = clipUndoLabel(customJobTitles[jobId] || removed.title || removed.strategy || jobId)
      pushUndoToast({
        message: L(`Backtest "${label}" deleted`, `回测记录「${label}」已被删除`),
        onUndo() {
          if (!jobs.value.some((j) => j.id === removed.id)) {
            const next = jobs.value.slice()
            next.splice(Math.min(idx, next.length), 0, removed)
            jobs.value = next
          }
          if (cmpIdx >= 0 && !compareIds.value.includes(jobId)) {
            const nextC = compareIds.value.slice()
            nextC.splice(Math.min(cmpIdx, nextC.length), 0, jobId)
            compareIds.value = nextC
          }
          if (pinIdx >= 0 && !pinnedJobIds.value.includes(jobId)) {
            const nextP = pinnedJobIds.value.slice()
            nextP.splice(Math.min(pinIdx, nextP.length), 0, jobId)
            pinnedJobIds.value = nextP
          }
          if (wasActive) activeBtJob.value = wasActive
        },
        async onCommit({ flush }) {
          const res = await postKeepalive('/api/quant/job/delete', { id: jobId }, flush)
          if (!flush && res && !res.ok) {
            if (!jobs.value.some((j) => j.id === removed.id)) {
              const next = jobs.value.slice()
              next.splice(Math.min(idx, next.length), 0, removed)
              jobs.value = next
            }
            message.error(res.error || L('Failed to delete backtest', '删除回测记录失败'))
          }
        },
      })
    }

    // Warehouse & Sync Actions
    function toggleSyncScope(_id) {
      // Legacy no-op kept for backward compatibility
    }

    function applySyncPreset(preset) {
      if (preset && typeof preset.apply === 'function') {
        preset.apply(syncForm)
        message.info(L(`Switched to "${preset.label_en || preset.label}" preset`, `已切换到「${preset.label}」方案`))
      }
    }

    function importWatchlistToSync() {
      const wl = props.watchlist || []
      if (!wl.length) return message.info(L('Watchlist is empty', '自选列表为空'))
      const codes = wl.map((w) => w.secid || w.symbol).filter(Boolean)
      const prev = syncForm.custom_symbols_text.trim()
      syncForm.custom_symbols_text = prev ? `${prev}, ${codes.join(', ')}` : codes.join(', ')
      message.success(L(`Imported ${codes.length} symbols`, `已导入 ${codes.length} 只标的`))
    }

    async function runSync(resumeTask = null) {
      const isResume = resumeTask && typeof resumeTask === 'object' && resumeTask.task_key
      const compiledScopes = compileSyncScopes(syncForm)
      let payload
      if (isResume) {
        const rp = resumeTask.params || {}
        payload = {
          scopes: Array.isArray(rp.scopes) && rp.scopes.length ? rp.scopes : compiledScopes,
          start_date: rp.start_date || resumeTask.start_date || syncForm.start_date,
          end_date: rp.end_date || resumeTask.end_date || syncForm.end_date,
          years_5m: rp.years_5m || Number(syncForm.years_5m) || 3,
          hs300_limit: rp.hs300_limit || syncForm.hs300_limit,
          zz500_limit: rp.zz500_limit || syncForm.zz500_limit,
          custom_symbols: rp.custom_symbols || '',
          resume_task_key: resumeTask.task_key,
        }
      } else {
        const customText = (syncForm.custom_symbols_text || '').trim()
        if (!compiledScopes.length && !customText) {
          return message.warning(L('Select at least one market or enter custom symbols', '请至少选择一个市场或输入自定义代码'))
        }
        payload = {
          scopes: compiledScopes,
          include_delisted: !!syncForm.include_delisted,
          hs300_limit: syncForm.hs300_limit,
          zz500_limit: syncForm.zz500_limit,
          years_5m: Number(syncForm.years_5m) || 3,
          custom_symbols: customText,
        }
        if (syncForm.rangeMode === 'custom_dates') {
          payload.start_date = syncForm.start_date
          payload.end_date = syncForm.end_date
        } else {
          payload.years = Number(syncForm.years) || 5
        }
      }
      await startGlobalSync(payload, !!isResume)
    }

    async function runIncrementalSync() {
      const payload = {
        scopes: compileSyncScopes(syncForm),
        years: Number(syncForm.years) || 5,
        years_5m: Number(syncForm.years_5m) || 3,
        include_delisted: !!syncForm.include_delisted,
        custom_symbols: (syncForm.custom_symbols_text || '').trim(),
      }
      await startIncrementalSync(payload)
    }

    async function saveAutoSyncConfig() {
      const res = await qPost('/api/quant/auto_sync', {
        enabled: !!autoSyncForm.enabled,
        cn_time: autoSyncForm.cn_time || '16:30',
        us_time: autoSyncForm.us_time || '06:30',
        scopes: compileSyncScopes(syncForm),
        default_years: Number(syncForm.years) || 5,
      })
      if (res && res.ok) {
        autoSyncForm.enabled = res.enabled !== false
        autoSyncForm.cn_time = res.cn_time || '16:30'
        autoSyncForm.us_time = res.us_time || '06:30'
        message.success(autoSyncForm.enabled ? L('Auto post-close sync enabled', '已开启盘后自动增量更新') : L('Auto post-close sync disabled', '已关闭盘后自动更新'))
      } else {
        message.error((res && res.error) || L('Failed to save auto-sync settings', '自动更新设置保存失败'))
      }
    }

    function pickBacktestSymbol(symRow) {
      if (!symRow || !symRow.symbol) return
      btForm.engine = 'vectorbt'
      // Preserve user's chosen single-asset strategy instead of resetting to dual_ma!
      if (btForm.strategy === 'qlib_multifactor' || btForm.strategy === 'etf_momentum_rotation') {
        btForm.strategy = 'dual_ma'
      }
      btForm.symbol = symRow.symbol
      if (symRow.market === 'US_STOCK' || symRow.market === 'US_ETF') btForm.benchmark = '^GSPC'
      else if (symRow.market === 'HK_STOCK') btForm.benchmark = '^HSI'
      else btForm.benchmark = '000300.SH'
      mode.value = 'workbench'
      showRightRail.value = true
      message.info(L(`Selected symbol ${symRow.name || symRow.symbol}`, `已选入标的 ${symRow.name || symRow.symbol}`))
    }

    function exportCurrentReport() {
      if (!activeBtJob.value) return
      const enriched = {
        ...activeBtJob.value,
        title: customJobTitles[activeBtJob.value.id] || activeBtJob.value.title,
      }
      downloadTearsheetHtml(enriched, colorScheme.value)
    }

    function askAiReviewBacktest() {
      const r = activeBtJob.value && activeBtJob.value.result
      if (!r || !r.kpis) return
      const k = r.kpis
      const m = r.meta || {}
      emit('ask-ai', (isEn.value ? [
        `Diagnose this backtest report as a senior quantitative PM (evaluate overfitting, tail risk, cost sensitivity, and improvements):`,
        `- Strategy: ${m.strategy_label || m.strategy} · Engine: ${r.engine}`,
        `- Window: ${r.series.dates[0]} ~ ${r.series.dates[r.series.dates.length - 1]} (${r.series.dates.length} trading days)`,
        `- Returns: Total ${k.total_return}% | Annual ${k.annual_return}% | Benchmark(${m.benchmark}) ${k.benchmark_return}% | Excess Annual ${k.excess_annual}%`,
        `- Risk: Sharpe ${k.sharpe} | Sortino ${k.sortino} | Calmar ${k.calmar} | MaxDD ${k.max_drawdown}% (${k.max_dd_date}) | VaR95 ${k.var_95}%`,
        `- Trades: ${k.total_trades} | Win Rate ${k.win_rate}% | Profit Factor ${k.profit_factor} | Expectancy ${k.expectancy}%`,
      ] : [
        `请以资深量化基金经理视角深度诊断这份回测报告（评估过拟合、尾部风险、成本敏感性与改进方案）：`,
        `- 策略：${m.strategy_label || m.strategy} · 引擎：${r.engine}`,
        `- 区间：${r.series.dates[0]} ~ ${r.series.dates[r.series.dates.length - 1]} (${r.series.dates.length} 交易日)`,
        `- 收益：累计 ${k.total_return}% | 年化 ${k.annual_return}% | 基准(${m.benchmark}) ${k.benchmark_return}% | 超额年化 ${k.excess_annual}%`,
        `- 风险：夏普 ${k.sharpe} | 索提诺 ${k.sortino} | 卡玛 ${k.calmar} | 最大回撤 ${k.max_drawdown}% (${k.max_dd_date}) | VaR95 ${k.var_95}%`,
        `- 交易：${k.total_trades}笔 | 胜率 ${k.win_rate}% | 盈亏比 ${k.profit_factor} | 期望收益 ${k.expectancy}%`,
      ]).join('\n'))
    }

    // Computed Props for Child Views
    const btJobs = computed(() => jobs.value.filter((j) => j.job_type === 'backtest'))
    const evalResult = computed(() => (activeEvalJob.value && activeEvalJob.value.result && activeEvalJob.value.result.ok ? activeEvalJob.value.result : null))
    const isBtRunning = computed(() => !!(activeBtJob.value && (activeBtJob.value.status === 'pending' || activeBtJob.value.status === 'running')))
    const isSweepRunning = computed(() => !!(activeSweepJob.value && (activeSweepJob.value.status === 'pending' || activeSweepJob.value.status === 'running')))
    const isBatchRunning = computed(() => !!(activeBatchJob.value && (activeBatchJob.value.status === 'pending' || activeBatchJob.value.status === 'running')))
    const isEvalRunning = computed(() => !!(activeEvalJob.value && (activeEvalJob.value.status === 'pending' || activeEvalJob.value.status === 'running')))
    const isSyncRunning = computed(() => quantSyncStore.isRunning)
    const vectorbtTemplates = computed(() => (envStatus.value.templates || []).filter((t) => t.engine === 'vectorbt'))

    const universeOptions = computed(() => {
      const cleanLabel = (s, fallback) => (s ? String(s).replace(/\s*[\(（].*?[\)）]/g, '').trim() : fallback)
      const u = (envStatus.value.store && envStatus.value.store.universes) || {}
      return [
        { value: 'hs300', label: isEn.value ? 'CSI 300' : cleanLabel(u.hs300 && u.hs300.label, '沪深300') },
        { value: 'zz500', label: isEn.value ? 'CSI 500' : cleanLabel(u.zz500 && u.zz500.label, '中证500') },
        { value: 'etf_pool', label: isEn.value ? 'CN ETF' : cleanLabel(u.etf_pool && u.etf_pool.label, 'A股 ETF') },
        { value: 'us_stocks', label: isEn.value ? 'US Core' : cleanLabel(u.us_stocks && u.us_stocks.label, '美股核心') },
        { value: 'us_etf', label: isEn.value ? 'US ETF' : cleanLabel(u.us_etf && u.us_etf.label, '美股 ETF') },
        { value: 'hk_stocks', label: isEn.value ? 'HK Core' : cleanLabel(u.hk_stocks && u.hk_stocks.label, '港股核心') },
        { value: 'global_core', label: isEn.value ? 'Global Macro' : cleanLabel(u.global_core && u.global_core.label, '全球宏观') },
        { value: 'all_cn_stocks', label: isEn.value ? 'All A-Shares' : cleanLabel(u.all_cn_stocks && u.all_cn_stocks.label, '全部 A 股') },
      ]
    })

    const compareRuns = computed(() =>
      compareIds.value
        .filter((id) => !activeBtJob.value || id !== activeBtJob.value.id)
        .map((id) => {
          const cj = compareCache[id]
          return cj ? { ...cj, customTitle: customJobTitles[id] || '' } : null
        })
        .filter((j) => j && j.result && j.result.ok)
    )

    watch(() => evalForm.universe, () => loadLeaderboard())
    watch(mode, (m) => {
      if (m === 'data' && !storeSymbols.value.length) loadStoreSymbols()
      if (m === 'factors') loadLeaderboard()
    })

    function onGlobalKeydown(e) {
      if (!isViewActive) return
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && mode.value === 'workbench' && !isBtRunning.value) {
        e.preventDefault()
        runBacktest()
      }
    }

    let offSyncEv = null
    onMounted(() => {
      isViewActive = true
      hydrateActiveSync(true)
      loadStatus()
      loadFactors()
      loadLeaderboard()
      loadJobs()
      window.addEventListener('keydown', onGlobalKeydown)
      offSyncEv = onQuantSyncEvent(() => {
        loadStatus(true)
        loadStoreSymbols()
        loadJobs()
      })
    })

    onActivated(() => {
      isViewActive = true
      ensurePolling()
    })

    onDeactivated(() => {
      isViewActive = false
      stopPolling()
    })

    onBeforeUnmount(() => {
      isViewActive = false
      stopPolling()
      if (persistTimer) clearTimeout(persistTimer)
      window.removeEventListener('keydown', onGlobalKeydown)
      if (offSyncEv) offSyncEv()
    })

    return {
      ICONS,
      mode, colorScheme,
      showRunsRail, showRightRail, showBottomDock, leftWidth, rightWidth, dockHeight, factorLeftPct,
      isCanvasMaximized, toggleCanvasMaximize,
      envLoading, envStatus, storeSymbols,
      btJobs, compareIds, compareRuns, pinnedJobIds, customJobTitles,
      activeBtJob, activeSweepJob, activeEvalJob, activeBatchJob, activeSyncJob, resumableSync,
      btForm, allFactors, leaderboardMap, factorBasket, selectedFactorId, customFactorExpr, useCustomExpr,
      evalForm, evalResult, corrModalOpen, corrLoading, corrResult,
      syncForm, autoSyncForm,
      isBtRunning, isSweepRunning, isBatchRunning, isEvalRunning, isSyncRunning,
      vectorbtTemplates, universeOptions,
      loadStatus, loadJobs, loadStoreSymbols, openJobDetail,
      setQuickDateRange, applyPreset, handleRestoreJobParams,
      runBacktest, runParamSweep, applySweepCell,
      runFactorEval, onSelectFactorRow, runFactorBatch, saveCustomFactor, deleteCustomFactor,
      toggleBasket, openFactorCorrModal, sendBasketToQlib, sendSingleFactorToTiming,
      toggleCompare, togglePinJob, renameJob, deleteJob,
      toggleSyncScope, applySyncPreset, importWatchlistToSync, runSync, runIncrementalSync, saveAutoSyncConfig, stopGlobalSync, pickBacktestSymbol,
      exportCurrentReport, askAiReviewBacktest,
      L,
    }
  },
  template: `
  <div :class="['bt-shell', colorScheme === 'intl' ? 'scheme-intl' : 'scheme-cn']">
    <!-- Clean Underline Navigation Toolbar -->
    <header class="bt-topbar bt-topbar-clean">
      <div class="bt-tb-left">
        <div class="bt-underline-tabs" role="tablist">
          <button type="button" :class="['bt-u-tab', mode === 'workbench' ? 'on' : '']" @click="mode = 'workbench'">{{ L('Backtest', '回测') }}</button>
          <button type="button" :class="['bt-u-tab', mode === 'factors' ? 'on' : '']" @click="mode = 'factors'">{{ L('Factors', '因子') }}</button>
          <button type="button" :class="['bt-u-tab', mode === 'data' ? 'on' : '']" @click="mode = 'data'">{{ L('Data & Engine', '数据与引擎') }}</button>
        </div>
      </div>

      <div class="bt-tb-right">
        <template v-if="mode === 'workbench'">
          <button type="button" :class="['bt-icon-btn', showRunsRail ? 'on' : '']" :aria-label="L('Runs Rail', '实验栏')"
                  @click="showRunsRail = !showRunsRail" v-html="ICONS.paneLeft"></button>
          <button type="button" :class="['bt-icon-btn', showBottomDock ? 'on' : '']" :aria-label="L('Details Dock', '明细栏')"
                  @click="showBottomDock = !showBottomDock" v-html="ICONS.paneBottom"></button>
          <button type="button" :class="['bt-icon-btn', showRightRail ? 'on' : '']" :aria-label="L('Inspector', '检查器')"
                  @click="showRightRail = !showRightRail" v-html="ICONS.paneRight"></button>
          <button type="button" :class="['bt-icon-btn', isCanvasMaximized ? 'on' : '']" :aria-label="L('Focus Canvas', '专注画布')"
                  @click="toggleCanvasMaximize" v-html="isCanvasMaximized ? ICONS.collapse : ICONS.expand"></button>
        </template>

        <span class="bt-tb-divider"></span>
        <button type="button" class="bt-icon-btn" :disabled="envLoading" :aria-label="L('Refresh', '刷新')"
                @click="loadStatus(true); loadJobs()" v-html="ICONS.refresh"></button>
      </div>
    </header>

    <workbench-view
      v-if="mode === 'workbench'"
      :dark="dark"
      :color-scheme="colorScheme"
      :watchlist="watchlist"
      :show-runs-rail="showRunsRail"
      :show-right-rail="showRightRail"
      :show-bottom-dock="showBottomDock"
      @toggle-bottom-dock="showBottomDock = !showBottomDock"
      v-model:leftWidth="leftWidth"
      v-model:rightWidth="rightWidth"
      v-model:dockHeight="dockHeight"
      :bt-form="btForm"
      :bt-jobs="btJobs"
      :active-bt-job="activeBtJob"
      :active-sweep-job="activeSweepJob"
      :compare-ids="compareIds"
      :compare-runs="compareRuns"
      :pinned-job-ids="pinnedJobIds"
      :custom-job-titles="customJobTitles"
      :all-factors="allFactors"
      :vectorbt-templates="vectorbtTemplates"
      :universe-options="universeOptions"
      :is-bt-running="isBtRunning"
      :is-sweep-running="isSweepRunning"
      @select-job="(id) => openJobDetail(id, false)"
      @delete-job="deleteJob"
      @toggle-compare="toggleCompare"
      @clear-compare="compareIds = []"
      @toggle-pin-job="togglePinJob"
      @rename-job="renameJob"
      @restore-job-params="handleRestoreJobParams"
      @set-quick-date="setQuickDateRange"
      @apply-preset="applyPreset"
      @run-backtest="runBacktest"
      @run-sweep="runParamSweep"
      @apply-sweep-cell="applySweepCell"
      @export-report="exportCurrentReport"
      @ask-ai="askAiReviewBacktest"
    />

    <factor-lab-view
      v-else-if="mode === 'factors'"
      :dark="dark"
      :color-scheme="colorScheme"
      v-model:leftWidthPct="factorLeftPct"
      v-model:selectedFactorId="selectedFactorId"
      v-model:useCustomExpr="useCustomExpr"
      v-model:customFactorExpr="customFactorExpr"
      v-model:corrModalOpen="corrModalOpen"
      :all-factors="allFactors"
      :leaderboard-map="leaderboardMap"
      :universe-options="universeOptions"
      :eval-form="evalForm"
      :factor-basket="factorBasket"
      :eval-result="evalResult"
      :active-batch-job="activeBatchJob"
      :active-eval-job="activeEvalJob"
      :is-batch-running="isBatchRunning"
      :is-eval-running="isEvalRunning"
      :corr-loading="corrLoading"
      :corr-result="corrResult"
      @select-factor="onSelectFactorRow"
      @run-eval="runFactorEval"
      @run-batch="runFactorBatch"
      @save-custom-factor="saveCustomFactor"
      @delete-custom-factor="deleteCustomFactor"
      @toggle-basket="toggleBasket"
      @clear-basket="factorBasket = []"
      @open-corr="openFactorCorrModal"
      @send-basket-qlib="sendBasketToQlib"
      @send-factor-timing="sendSingleFactorToTiming"
    />

    <warehouse-view
      v-else
      :env-status="envStatus"
      :store-symbols="storeSymbols"
      :sync-form="syncForm"
      :auto-sync="autoSyncForm"
      :is-sync-running="isSyncRunning"
      :active-sync-job="activeSyncJob"
      :resumable-sync="resumableSync"
      @toggle-scope="toggleSyncScope"
      @apply-sync-preset="applySyncPreset"
      @import-watchlist="importWatchlistToSync"
      @run-sync="runSync"
      @run-incremental="runIncrementalSync"
      @save-auto-sync="saveAutoSyncConfig"
      @stop-sync="stopGlobalSync"
      @refresh-symbols="loadStoreSymbols"
      @pick-backtest-symbol="pickBacktestSymbol"
    />
  </div>
  `,
}
