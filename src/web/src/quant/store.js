import { reactive } from 'vue/dist/vue.esm-bundler.js'
import { auiMessage as message } from '../aui_components.js'
import { qGet, qPost } from './api.js'
import { DEFAULT_CUSTOM_CODE, STRATEGY_SHORT_NAMES, STRATEGY_SHORT_NAMES_EN } from './constants.js'
import { L, i18nStore } from '../i18n.js'

const STORAGE_KEY = 'o2_quant_workspace_v2'

export function loadWorkspacePrefs() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch (_e) {
    return {}
  }
}

export function saveWorkspacePrefs(patch) {
  try {
    const prev = loadWorkspacePrefs()
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...prev, ...patch }))
  } catch (_e) {}
}

export function applyMarketColorVars(scheme = 'cn') {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  const isCn = scheme !== 'intl'
  root.dataset.mktScheme = isCn ? 'cn' : 'intl'
  root.style.setProperty('--up', isCn ? '#e11d48' : '#059669')
  root.style.setProperty('--down', isCn ? '#059669' : '#e11d48')
}

const _initialScheme = loadWorkspacePrefs().colorScheme || 'cn'
export const marketColorStore = reactive({
  scheme: _initialScheme,
  get isCn() {
    return this.scheme !== 'intl'
  },
  get upHex() {
    return this.scheme !== 'intl' ? '#e11d48' : '#10b981'
  },
  get downHex() {
    return this.scheme !== 'intl' ? '#10b981' : '#e11d48'
  },
  setScheme(next) {
    const s = next === 'intl' ? 'intl' : 'cn'
    this.scheme = s
    saveWorkspacePrefs({ colorScheme: s })
    applyMarketColorVars(s)
  },
  toggle() {
    this.setScheme(this.scheme === 'cn' ? 'intl' : 'cn')
  },
})
applyMarketColorVars(_initialScheme)

export function fmtSigned(v, suf = '%', digits = 2) {
  if (v == null || Number.isNaN(Number(v))) return '-'
  const n = Number(v)
  return `${n > 0 ? '+' : ''}${n.toFixed(digits)}${suf}`
}

export function clsVal(v) {
  const n = Number(v || 0)
  if (n > 0) return 'bt-up'
  if (n < 0) return 'bt-down'
  return ''
}

export function isoOffsetDays(daysBack) {
  const d = new Date(Date.now() - daysBack * 86400000)
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

export function todayIso() {
  return isoOffsetDays(0)
}

export function createDefaultBtForm(saved = {}) {
  const baseSp = {
    fast: 10, slow: 30, ema: true,
    signal: 9, ma_filter: 60,
    rsi_window: 14, rsi_low: 32, rsi_high: 68, boll_window: 20,
    entry_window: 20, exit_window: 10,
    lookback: 20, rebalance_days: 10, top_k: 3, abs_momentum_filter: true, risk_adjusted: true,
    factor_id: 'ta_rsi14', custom_expr: '', pct_window: 120, buy_quantile: 0.75, sell_quantile: 0.30,
    code_name: 'EMA + RSI 策略', code: DEFAULT_CUSTOM_CODE,
    model_type: 'lightgbm', factor_set: 'alpha158_core', topk: 10, n_drop: 2, label_horizon: 5, train_ratio: 0.55,
  }
  return {
    engine: saved.engine || 'vectorbt',
    strategy: saved.strategy || 'dual_ma',
    interval: saved.interval || '1d',
    symbol: saved.symbol || '510300.SH',
    universe: saved.universe || 'etf_pool',
    benchmark: saved.benchmark || '000300.SH',
    start_date: saved.start_date || '',
    end_date: saved.end_date || '',
    init_cash: saved.init_cash != null ? saved.init_cash : 1000000,
    fees_bps: saved.fees_bps != null ? saved.fees_bps : 3,
    stamp_duty_bps: saved.stamp_duty_bps != null ? saved.stamp_duty_bps : 5,
    slippage_bps: saved.slippage_bps != null ? saved.slippage_bps : 5,
    stop_loss_pct: saved.stop_loss_pct != null ? saved.stop_loss_pct : 0,
    take_profit_pct: saved.take_profit_pct != null ? saved.take_profit_pct : 0,
    custom_factor_ids: Array.isArray(saved.custom_factor_ids) ? [...saved.custom_factor_ids] : [],
    sp: { ...baseSp, ...(saved.sp || {}) },
  }
}

export function formatJobSnapshot(job) {
  if (!job || !job.params) return ''
  const p = job.params
  const sp = p.strategy_params || {}
  const parts = []
  const isMulti = p.engine === 'qlib' || p.strategy === 'etf_momentum_rotation'
  parts.push(isMulti ? (p.universe || '') : (p.symbol || ''))
  if (p.interval && p.interval !== '1d') parts.push(p.interval)
  if (p.engine === 'qlib') {
    parts.push(`${sp.model_type === 'linear_ic' ? L('IC Blend', 'IC合成') : 'LightGBM'} Top${sp.topk || 10}/Drop${sp.n_drop || 2}`)
    parts.push(`${L('Train', '训练')} ${Math.round((Number(sp.train_ratio) || 0.55) * 100)}%`)
  } else if (p.strategy === 'dual_ma') {
    parts.push(`${sp.ema ? 'EMA' : 'SMA'} ${sp.fast || 10}/${sp.slow || 30}`)
  } else if (p.strategy === 'macd_trend') {
    parts.push(`${sp.fast || 12}/${sp.slow || 26}/${sp.signal || 9}`)
  } else if (p.strategy === 'rsi_boll_reversion') {
    parts.push(`RSI ${sp.rsi_low || 32}-${sp.rsi_high || 68}`)
  } else if (p.strategy === 'turtle_breakout') {
    parts.push(`${sp.entry_window || 20}/${sp.exit_window || 10}`)
  } else if (p.strategy === 'etf_momentum_rotation') {
    parts.push(`${L('Lookback', '回看')} ${sp.lookback || 20} · Top${sp.top_k || 3}`)
  } else if (p.strategy === 'factor_timing') {
    parts.push(`${sp.factor_id || 'custom'} · ${sp.pct_window || 120}D`)
  }
  const costParts = [`${L('Comm', '佣金')} ${p.fees_bps ?? 3}`]
  if (p.engine === 'qlib') costParts.push(`${L('Stamp', '印花税')} ${p.stamp_duty_bps ?? 5}`)
  costParts.push(`${L('Slip', '滑点')} ${p.slippage_bps ?? 5} bps`)
  parts.push(costParts.join(' / '))
  return parts.filter(Boolean).join(' · ')
}

export function isFormOutOfSyncWithJob(btForm, job) {
  if (!job || !job.params) return false
  const p = job.params
  const sp = p.strategy_params || {}
  if ((p.engine || 'vectorbt') !== btForm.engine) return true
  if ((p.strategy || 'dual_ma') !== btForm.strategy) return true
  if ((p.interval || '1d') !== (btForm.interval || '1d')) return true
  const isMulti = btForm.engine === 'qlib' || btForm.strategy === 'etf_momentum_rotation'
  if (isMulti) {
    if ((p.universe || '') !== btForm.universe) return true
  } else if ((p.symbol || '') !== btForm.symbol) {
    return true
  }
  if ((p.start_date || '') !== (btForm.start_date || '')) return true
  if ((p.end_date || '') !== (btForm.end_date || '')) return true
  if (Number(p.fees_bps ?? 3) !== Number(btForm.fees_bps ?? 3)) return true
  if (Number(p.slippage_bps ?? 5) !== Number(btForm.slippage_bps ?? 5)) return true
  if (btForm.engine === 'qlib' && Number(p.stamp_duty_bps ?? 5) !== Number(btForm.stamp_duty_bps ?? 5)) return true

  const checkKeys = {
    dual_ma: ['fast', 'slow', 'ema'],
    macd_trend: ['fast', 'slow', 'signal', 'ma_filter'],
    rsi_boll_reversion: ['rsi_window', 'boll_window', 'rsi_low', 'rsi_high'],
    turtle_breakout: ['entry_window', 'exit_window'],
    etf_momentum_rotation: ['lookback', 'rebalance_days', 'top_k', 'abs_momentum_filter', 'risk_adjusted'],
    factor_timing: ['factor_id', 'pct_window', 'buy_quantile', 'sell_quantile'],
    custom_code: ['code'],
    qlib_multifactor: ['model_type', 'factor_set', 'topk', 'n_drop', 'rebalance_days', 'label_horizon', 'train_ratio'],
  }[btForm.strategy] || []

  for (const k of checkKeys) {
    if (String(sp[k] ?? '') !== String(btForm.sp[k] ?? '')) return true
  }
  return false
}

export function restoreJobParamsToForm(btForm, job) {
  if (!job || !job.params) return false
  const p = job.params
  const sp = p.strategy_params || {}
  if (p.engine) btForm.engine = p.engine
  if (p.strategy) btForm.strategy = p.strategy
  btForm.interval = p.interval || '1d'
  if (p.symbol) btForm.symbol = p.symbol
  if (p.universe) btForm.universe = p.universe
  if (p.benchmark) btForm.benchmark = p.benchmark
  if (p.start_date !== undefined) btForm.start_date = p.start_date
  if (p.end_date !== undefined) btForm.end_date = p.end_date
  if (p.init_cash != null) btForm.init_cash = Number(p.init_cash)
  if (p.fees_bps != null) btForm.fees_bps = Number(p.fees_bps)
  if (p.stamp_duty_bps != null) btForm.stamp_duty_bps = Number(p.stamp_duty_bps)
  if (p.slippage_bps != null) btForm.slippage_bps = Number(p.slippage_bps)
  if (p.stop_loss_pct != null) btForm.stop_loss_pct = Number(p.stop_loss_pct)
  if (p.take_profit_pct != null) btForm.take_profit_pct = Number(p.take_profit_pct)
  btForm.custom_factor_ids = Array.isArray(sp.factor_ids) ? [...sp.factor_ids] : []
  for (const [k, v] of Object.entries(sp)) {
    if (k in btForm.sp && v !== undefined) btForm.sp[k] = v
  }
  return true
}

export function summarizeRunDiff(runList) {
  if (!Array.isArray(runList) || runList.length < 2) return []
  const extract = (j) => {
    const p = (j && j.params) || {}
    const kStrat = L('Strategy', '策略')
    const kSym = L('Symbol', '标的')
    const kRng = L('Window', '区间')
    const kPar = L('Params', '核心参数')
    const kFee = L('Costs', '费率')
    const sMap = i18nStore.lang === 'zh' ? STRATEGY_SHORT_NAMES : STRATEGY_SHORT_NAMES_EN
    return {
      [kStrat]: sMap[p.strategy] || p.strategy || '-',
      [kSym]: (p.engine === 'qlib' || p.strategy === 'etf_momentum_rotation') ? (p.universe || '-') : (p.symbol || '-'),
      [kRng]: `${p.start_date || '-'} ~ ${p.end_date || '-'}`,
      [kPar]: formatJobSnapshot(j).split(' · ').slice(1, -1).join(' · ') || '-',
      [kFee]: `${p.fees_bps ?? 3}/${p.slippage_bps ?? 5} bps`,
    }
  }
  const snaps = runList.map(extract)
  const keys = [L('Strategy', '策略'), L('Symbol', '标的'), L('Window', '区间'), L('Params', '核心参数'), L('Costs', '费率')]
  return keys.filter((k) => new Set(snaps.map((s) => s[k])).size > 1).map((k) => ({
    key: k,
    values: snaps.map((s) => s[k]),
  }))
}

// ---------------------------------------------------------------------------
// Global Persistent Sync Store (compatible with src/web/src/app.js)
// ---------------------------------------------------------------------------
const _syncListeners = new Set()
let _syncTimer = null

export const quantSyncStore = reactive({
  job: null,
  resumable: null,
  get isRunning() {
    return !!(this.job && (this.job.status === 'pending' || this.job.status === 'running'))
  },
  get progress() {
    return this.job ? Math.max(0, Math.min(100, Number(this.job.progress) || 0)) : 0
  },
  get stage() {
    return (this.job && this.job.stage) || ''
  },
})

function _notifySyncListeners(ev) {
  for (const fn of _syncListeners) {
    try { fn(ev) } catch (_e) {}
  }
}

export function onQuantSyncEvent(fn) {
  _syncListeners.add(fn)
  return () => _syncListeners.delete(fn)
}

let _syncPollBusy = false
function _ensureGlobalSyncPolling() {
  if (_syncTimer) return
  _syncTimer = setInterval(async () => {
    if (_syncPollBusy || (typeof document !== 'undefined' && document.hidden)) return
    const cur = quantSyncStore.job
    if (!cur || (cur.status !== 'pending' && cur.status !== 'running')) {
      clearInterval(_syncTimer)
      _syncTimer = null
      return
    }
    _syncPollBusy = true
    try {
      const res = await qGet('/api/quant/job/' + encodeURIComponent(cur.id))
      if (!res || !res.ok || !res.job) return
      const u = res.job
      quantSyncStore.job = u
      if (u.status === 'done' || u.status === 'failed') {
        clearInterval(_syncTimer)
        _syncTimer = null
        if (u.status === 'done') {
          const r = u.result || {}
          if (r.paused) message.info(L('Sync paused', '同步已暂停'))
          else if (r.failed_symbols) message.warning(L(`Sync complete, ${r.failed_symbols} pending resume`, `同步完成，${r.failed_symbols} 只待续传`))
          else message.success(L('Data sync complete', '数据同步完成'))
        } else if (u.error) {
          message.error(String(u.error).slice(0, 120))
        }
        await hydrateActiveSync(false)
        _notifySyncListeners({ type: 'finished', job: u })
      }
    } finally {
      _syncPollBusy = false
    }
  }, 1100)
}

export async function hydrateActiveSync(startPoll = true) {
  const res = await qGet('/api/quant/sync/active')
  if (res && res.ok) {
    quantSyncStore.resumable = res.resumable || null
    if (res.job) {
      quantSyncStore.job = res.job
      if (startPoll) _ensureGlobalSyncPolling()
    } else if (quantSyncStore.job && (quantSyncStore.job.status === 'pending' || quantSyncStore.job.status === 'running')) {
      quantSyncStore.job = null
    }
  }
}

export async function startGlobalSync(payload, isResume = false) {
  const res = await qPost('/api/quant/sync', payload)
  if (!res || !res.ok) {
    message.error((res && res.error) || L('Failed to start sync', '同步启动失败'))
    return false
  }
  quantSyncStore.job = {
    id: res.job_id,
    job_type: 'sync_data',
    title: res.title,
    status: res.status || 'pending',
    progress: res.progress != null ? res.progress : 3,
    stage: res.stage || (isResume ? L('Resuming sync...', '恢复同步...') : L('Starting sync...', '启动同步...')),
  }
  if (res.already_running) message.info(L('Sync already running in background', '同步已在后台运行'))
  _ensureGlobalSyncPolling()
  return true
}

export async function startIncrementalSync(payload = {}) {
  const res = await qPost('/api/quant/sync/incremental', payload)
  if (!res || !res.ok) {
    message.error((res && res.error) || L('Failed to start incremental update', '增量更新启动失败'))
    return false
  }
  quantSyncStore.job = {
    id: res.job_id,
    job_type: 'sync_data',
    title: res.title,
    status: res.status || 'pending',
    progress: res.progress != null ? res.progress : 3,
    stage: res.stage || L('Checking missing trading days...', '检查缺失交易日...'),
  }
  if (res.already_running) message.info(L('Sync already running in background', '同步已在后台运行'))
  _ensureGlobalSyncPolling()
  return true
}

export async function stopGlobalSync() {
  const jid = (quantSyncStore.job && quantSyncStore.job.id) || ''
  const res = await qPost('/api/quant/sync/stop', { job_id: jid })
  if (res && res.ok) message.info(L('Saving checkpoint...', '正在保存断点...'))
}
