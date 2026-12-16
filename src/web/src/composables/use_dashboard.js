import { ref, onMounted, onBeforeUnmount, computed, watch, nextTick } from 'vue/dist/vue.esm-bundler.js'
import { installDomI18n, setUiLanguage, readSavedLocalLang, detectUserLang } from '../i18n.js'
import { api } from '../core/api.js'
import { clipUndoLabel, pushUndoToast, postKeepalive } from '../undo_toast.js'
import { auiMessage as message } from '../aui_components.js'
import { saveLiveWidgetThumb, captureSvgElementToPng, GALLERY_MAP, REBASED_GROUPS, FORMULA_PRESETS } from '../widgets_hub.js'
import { ensureDomainStyle } from '../style_loader.js'

export function useDashboard(ctx) {
  const dashboardAlive = ref(false)

  const marketsAlive = ref(false)

  const newsAlive = ref(false)

  const backtestAlive = ref(false)

  const MARKET_HOUR_SPECS = [
    { code: 'NYSE', tz: 'America/New_York', sessions: [[9 * 60 + 30, 16 * 60]], openMin: 9 * 60 + 30, closeMin: 16 * 60 },
    { code: 'LSE', tz: 'Europe/London', sessions: [[8 * 60, 16 * 60 + 30]], openMin: 8 * 60, closeMin: 16 * 60 + 30 },
    { code: 'XETRA', tz: 'Europe/Berlin', sessions: [[9 * 60, 17 * 60 + 30]], openMin: 9 * 60, closeMin: 17 * 60 + 30 },
    { code: 'TSE', tz: 'Asia/Tokyo', sessions: [[9 * 60, 11 * 60 + 30], [12 * 60 + 30, 15 * 60 + 30]], openMin: 9 * 60, closeMin: 15 * 60 + 30 },
    { code: 'HKEX', tz: 'Asia/Hong_Kong', sessions: [[9 * 60 + 30, 12 * 60], [13 * 60, 16 * 60]], openMin: 9 * 60 + 30, closeMin: 16 * 60 },
    { code: 'SSE', tz: 'Asia/Shanghai', sessions: [[9 * 60 + 30, 11 * 60 + 30], [13 * 60, 15 * 60]], openMin: 9 * 60 + 30, closeMin: 15 * 60 },
    { code: 'SGX', tz: 'Asia/Singapore', sessions: [[9 * 60, 17 * 60]], openMin: 9 * 60, closeMin: 17 * 60 },
    { code: 'ASX', tz: 'Australia/Sydney', sessions: [[10 * 60, 16 * 60]], openMin: 10 * 60, closeMin: 16 * 60 },
    { code: 'CME/FX', tz: 'America/New_York', overnight: true, sessions: [[0, 17 * 60], [18 * 60, 24 * 60]], openMin: 18 * 60, closeMin: 17 * 60 },
  ]

  function _localTzTag() {
    const offMin = -new Date().getTimezoneOffset()
    const sign = offMin >= 0 ? '+' : '-'
    const abs = Math.abs(offMin)
    const hh = Math.floor(abs / 60)
    const mm = abs % 60
    return mm ? `UTC${sign}${hh}:${String(mm).padStart(2, '0')}` : `UTC${sign}${hh}`
  }

  const localTzLabel = _localTzTag()

  function _tzOffsetMin(ts, ianaTz) {
    try {
      const d = new Date(ts)
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: ianaTz,
        year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
      }).formatToParts(d)
      const get = (t) => Number(parts.find((p) => p.type === t)?.value || 0)
      const asUtc = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute'))
      return Math.round((asUtc - Math.floor(ts / 60000) * 60000) / 60000)
    } catch (_e) {
      return 0
    }
  }

  function _fmtLocalSession(spec, ts) {
    const exOff = _tzOffsetMin(ts, spec.tz)
    const locOff = -new Date(ts).getTimezoneOffset()
    const delta = locOff - exOff
    const fmt = (m) => {
      const wrapped = ((m % 1440) + 1440) % 1440
      return `${String(Math.floor(wrapped / 60)).padStart(2, '0')}:${String(wrapped % 60).padStart(2, '0')}`
    }
    return `${fmt(spec.openMin + delta)}-${fmt(spec.closeMin + delta)}`
  }

  function computeMarketHoursMask(ts) {
    let mask = 0
    for (let i = 0; i < MARKET_HOUR_SPECS.length; i++) {
      const spec = MARKET_HOUR_SPECS[i]
      try {
        const d = new Date(ts)
        const parts = new Intl.DateTimeFormat('en-US', {
          timeZone: spec.tz,
          weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
        }).formatToParts(d)
        const wk = parts.find((p) => p.type === 'weekday')?.value || ''
        const hh = Number(parts.find((p) => p.type === 'hour')?.value || 0)
        const mm = Number(parts.find((p) => p.type === 'minute')?.value || 0)
        const mins = hh * 60 + mm
        if (spec.overnight) {
          // COMEX/CME Globex: Sun 18:00 -> Fri 17:00 ET (daily maintenance break 17:00-18:00 ET)
          const closed = wk === 'Sat'
            || (wk === 'Sun' && mins < 18 * 60)
            || (wk === 'Fri' && mins >= 17 * 60)
            || (mins >= 17 * 60 && mins < 18 * 60)
          if (!closed) mask |= (1 << i)
        } else {
          if (wk === 'Sat' || wk === 'Sun') continue
          if (spec.sessions.some(([a, b]) => mins >= a && mins < b)) {
            mask |= (1 << i)
          }
        }
      } catch (_e) { /* ignore */ }
    }
    return mask
  }

  const marketHoursMask = ref(computeMarketHoursMask(Date.now()))

  const clockNow = ref(Date.now())

  let clockTimer = 0

  let liveFastTimer = 0

  let liveSlowTimer = 0

  function syncMarketHoursTick() {
    if (typeof document !== 'undefined' && document.hidden) return
    const now = Date.now()
    clockNow.value = now
    const next = computeMarketHoursMask(now)
    if (next !== marketHoursMask.value) marketHoursMask.value = next
  }

  function autoRefreshFastTick() {
    if (typeof document !== 'undefined' && document.hidden) return
    const cur = ctx.tab.value
    const sseOn = !!(ctx.terminalBusState && ctx.terminalBusState.connected)
    if (cur === 'dashboard') {
      ctx.loadMarketSectors(false)
      if (!sseOn && !ctx.marketLoading.value) {
        ctx.loadMarketOverview(false)
        ctx.loadMarketMovers(false)
      }
    }
    if (!sseOn && (cur === 'dashboard' || cur === 'news')) {
      try { ctx.loadNewsStatus() } catch (e) { /* ignore */ }
      if (!ctx.newsLoading.value && !ctx.newsSelectedItem.value) ctx.loadNewsItems(true)
    }
  }

  function autoRefreshSlowTick() {
    if (typeof document !== 'undefined' && document.hidden) return
    const sseOn = !!(ctx.terminalBusState && ctx.terminalBusState.connected)
    if (sseOn) return
    const cur = ctx.tab.value
    if (cur === 'dashboard') {
      ctx.loadMacroData(false)
      ctx.loadGeoData(false)
      ctx.loadEconCalendar(false)
      ctx.loadVolRegime(false)
    }
  }

  function onDocVisibilityChange() {
    syncMarketHoursTick()
    if (typeof document !== 'undefined') {
      if (document.hidden) {
        if (ctx.disconnectTerminalStream) ctx.disconnectTerminalStream()
      } else {
        if (ctx.tab.value === 'dashboard' || ctx.tab.value === 'news') {
          if (ctx.connectTerminalStream) ctx.connectTerminalStream()
        }
        autoRefreshFastTick()
      }
    }
  }

  onMounted(() => {
    installDomI18n()
    clockTimer = setInterval(syncMarketHoursTick, 30000)
    liveFastTimer = setInterval(autoRefreshFastTick, 60000)
    liveSlowTimer = setInterval(autoRefreshSlowTick, 300000)
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', onDocVisibilityChange)
    }
  })

  onBeforeUnmount(() => {
    clearInterval(clockTimer)
    clearInterval(liveFastTimer)
    clearInterval(liveSlowTimer)
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', onDocVisibilityChange)
    }
  })

  const terminalClock = computed(() => {
    const d = new Date(clockNow.value)
    const p = (n) => String(n).padStart(2, '0')
    return `${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`
  })

  const marketHours = computed(() => {
    const mask = marketHoursMask.value
    const now = clockNow.value
    return MARKET_HOUR_SPECS.map((s, i) => ({
      code: s.code,
      open: Boolean(mask & (1 << i)),
      detail: _fmtLocalSession(s, now),
    }))
  })

  let themeApplyRaf = 0

  function syncDomTheme(target) {
    const dark = target === 'dark'
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    document.documentElement.classList.toggle('dark', dark)
  }

  function applyThemeWithWipe(nextTheme) {
    const target = nextTheme === 'dark' ? 'dark' : 'light'
    if (ctx.cfg.ui_theme === target && document.documentElement.dataset.theme === target) return
    // Instant CSS token flip on current frame
    syncDomTheme(target)
    ctx.cfg.ui_theme = target
  }

  function toggleTheme() {
    applyThemeWithWipe(ctx.cfg.ui_theme === 'dark' ? 'light' : 'dark')
  }

  function onThemeSelect(val) {
    applyThemeWithWipe(val)
  }

  function onLanguageSelect(val) {
    const norm = setUiLanguage(val, true)
    ctx.cfg.ui_language = norm
    api.post('/api/config', { ui_language: norm }).then(() => {
      if (ctx.cfg.news_enabled && (ctx.newsBriefText.value || ctx.briefModalOpen.value)) {
        ctx.loadNewsBrief(false)
      }
    }).catch(() => {})
  }

  watch(() => ctx.cfg.ui_language, (val) => {
    if (val === 'en' || val === 'zh') setUiLanguage(val, true)
    else if (!readSavedLocalLang()) setUiLanguage(detectUserLang(), false)
  })

  watch(() => ctx.cfg.ui_theme, (val) => {
    syncDomTheme(val === 'dark' ? 'dark' : 'light')
  }, { immediate: true })

  watch(() => ctx.cfg.news_enabled, (enabled) => {
    if (!enabled) {
      dashboardAlive.value = false
      marketsAlive.value = false
      newsAlive.value = false
      if (ctx.tab.value === 'news' || ctx.tab.value === 'dashboard' || ctx.tab.value === 'markets') {
        ctx.tab.value = 'ask'
      }
    } else if (ctx.tab.value === 'news' || ctx.tab.value === 'dashboard' || ctx.tab.value === 'markets') {
      ctx.activateTabData(ctx.tab.value)
    }
  })

  const QUANT_WIDGET_TYPES = new Set([
    'pro_kline', 'rebased_compare', 'formula_spread', 'percentile_barcode',
    'capital_flow', 'rotation_quadrant', 'chokepoint_watch', 'analog_finder',
    'event_study', 'divergence_radar', 'custom_echarts',
    'macro_clock', 'corr_matrix', 'risk_drawdown', 'market_breadth',
    'style_factor', 'commodity_dashboard', 'rate_spread_watch', 'ust_spread_dual', 'intel_catalyst',
  ])

  function isQuantWidgetType(t) {
    return QUANT_WIDGET_TYPES.has(t)
  }

  const LEGACY_EN_TITLE_MAP = {
    'WATCHLIST & K-LINE': '自选与 K 线',
    'SECTOR HEATMAP': '板块热力图',
    'MACRO YIELDS & FX': '宏观利率与汇率',
    'GEO & PORTWATCH': '地缘事件概率',
    'DATA BUS': '数据源状态',
    'ENTITY GRAPH': '实体关系网络',
    'RISK PULSE': '情绪温度计',
    'LIVE WIRE': '实时快讯',
    'DESK NOTE': 'Golden Note',
    'DESK NOTE · AI 情报简报': 'Golden Note',
    'DESK NOTE · AI 简报': 'Golden Note',
    'QUANT LAB [M4]': '量化回测',
    'INDICES': '核心指数',
    'CN CORE EQUITIES': 'A 股核心资产',
    'A 股物流与龙头': 'A 股核心资产',
    'US & HK EQUITIES': '美港核心资产',
    'FOREX': '全球外汇',
    'COMMODITIES': '大宗商品',
    'ETF & BONDS': 'ETF 与债券',
    'CRYPTO': '加密资产',
    'WATCHLIST': '自选标的',
    'K-LINE TERMINAL': 'K 线主图',
    'TOP GAINERS': '领涨异动',
    'TOP LOSERS': '领跌异动',
    'MOST ACTIVE': '成交活跃',
  }

  const DASHBOARD_WIDGET_REGISTRY = {
    // ── 12 Global Institutional Core Modules ──
    watchlist_slot: { type: 'watchlist_slot', badge: 'M', title: '图表与自选主图', defaultW: 16, defaultH: 12, minW: 8, minH: 8 },
    global_market_board: { type: 'global_market_board', badge: 'G', title: '全球多市场报价', defaultW: 8, defaultH: 12, minW: 6, minH: 6 },
    sector_heatmap: { type: 'sector_heatmap', badge: 'H', title: '行业热力与广度', defaultW: 12, defaultH: 10, minW: 6, minH: 7 },
    macro_curve: { type: 'macro_curve', badge: 'Y', title: '主权收益率与外汇', defaultW: 12, defaultH: 10, minW: 6, minH: 7 },
    rebased_compare: { type: 'rebased_compare', badge: 'RB', title: '跨资产收益对比', defaultW: 12, defaultH: 11, minW: 6, minH: 7 },
    formula_spread: { type: 'formula_spread', badge: 'FS', title: '比价与价差', defaultW: 12, defaultH: 11, minW: 6, minH: 7 },
    cross_asset_compare: { type: 'cross_asset_compare', badge: 'CA', title: '跨资产对比与比价', defaultW: 12, defaultH: 11, minW: 6, minH: 7 },
    econ_calendar: { type: 'econ_calendar', badge: 'EC', title: '宏观与财报日历', defaultW: 10, defaultH: 11, minW: 6, minH: 6 },
    vol_credit_regime: { type: 'vol_credit_regime', badge: 'VR', title: '全球系统性风险', defaultW: 8, defaultH: 11, minW: 6, minH: 6 },
    security_fundamentals: { type: 'security_fundamentals', badge: 'SF', title: '标的详情', defaultW: 8, defaultH: 11, minW: 6, minH: 6 },
    portfolio_monitor: { type: 'portfolio_monitor', badge: 'PF', title: '持仓详情', defaultW: 10, defaultH: 11, minW: 6, minH: 6 },
    live_wire: { type: 'live_wire', badge: 'N', title: '全球多语种快讯', defaultW: 14, defaultH: 11, minW: 7, minH: 6 },
    geo_odds: { type: 'geo_odds', badge: 'G', title: '全球事件预测赔率', defaultW: 8, defaultH: 10, minW: 5, minH: 6 },
    desk_note: { type: 'desk_note', badge: 'AI', title: 'AI 每日交易台简报', defaultW: 10, defaultH: 11, minW: 5, minH: 6 },
    custom_echarts: { type: 'custom_echarts', badge: 'AI', title: '自定义图表', defaultW: 12, defaultH: 10, minW: 4, minH: 5 },
    // ── Legacy aliases preserved for backward compatibility with saved user layouts ──
    pro_kline: { type: 'pro_kline', badge: 'K', title: '超级图表 K 线', defaultW: 16, defaultH: 14, minW: 8, minH: 9 },
    percentile_barcode: { type: 'percentile_barcode', badge: 'PB', title: '历史分位', defaultW: 12, defaultH: 12, minW: 6, minH: 7 },
    event_study: { type: 'event_study', badge: 'EF', title: '事件回测', defaultW: 12, defaultH: 12, minW: 7, minH: 8 },
    analog_finder: { type: 'analog_finder', badge: 'AN', title: '走势类比', defaultW: 12, defaultH: 11, minW: 6, minH: 7 },
    capital_flow: { type: 'capital_flow', badge: 'CF', title: '主力资金', defaultW: 12, defaultH: 11, minW: 6, minH: 7 },
    rotation_quadrant: { type: 'rotation_quadrant', badge: 'RQ', title: '板块轮动', defaultW: 12, defaultH: 11, minW: 6, minH: 7 },
    chokepoint_watch: { type: 'chokepoint_watch', badge: 'CP', title: '航运咽喉', defaultW: 12, defaultH: 10, minW: 5, minH: 6 },
    divergence_radar: { type: 'divergence_radar', badge: 'DR', title: '背离雷达', defaultW: 8, defaultH: 10, minW: 5, minH: 6 },
    macro_clock: { type: 'macro_clock', badge: 'MC', title: '美林时钟', defaultW: 8, defaultH: 10, minW: 5, minH: 6 },
    corr_matrix: { type: 'corr_matrix', badge: 'CM', title: '相关性矩阵', defaultW: 10, defaultH: 11, minW: 6, minH: 7 },
    risk_drawdown: { type: 'risk_drawdown', badge: 'RD', title: '风险回撤', defaultW: 10, defaultH: 10, minW: 5, minH: 6 },
    market_breadth: { type: 'market_breadth', badge: 'MB', title: '市场广度', defaultW: 8, defaultH: 10, minW: 5, minH: 6 },
    style_factor: { type: 'style_factor', badge: 'SF', title: '风格轮动', defaultW: 10, defaultH: 10, minW: 5, minH: 6 },
    commodity_dashboard: { type: 'commodity_dashboard', badge: 'CD', title: '大宗商品', defaultW: 8, defaultH: 10, minW: 5, minH: 6 },
    rate_spread_watch: { type: 'rate_spread_watch', badge: 'RS', title: '利率利差', defaultW: 8, defaultH: 9, minW: 5, minH: 6 },
    ust_spread_dual: { type: 'ust_spread_dual', badge: 'US', title: '美债利差双线', defaultW: 12, defaultH: 10, minW: 6, minH: 7 },
    intel_catalyst: { type: 'intel_catalyst', badge: 'IC', title: '催化快讯', defaultW: 8, defaultH: 10, minW: 5, minH: 6 },
    connector_hub: { type: 'connector_hub', badge: 'A', title: '数据源', defaultW: 8, defaultH: 10, minW: 5, minH: 6 },
    entity_pulse: { type: 'entity_pulse', badge: 'E', title: '地缘实体', defaultW: 8, defaultH: 10, minW: 5, minH: 7 },
    sentiment_gauge: { type: 'sentiment_gauge', badge: 'S', title: '市场情绪', defaultW: 8, defaultH: 10, minW: 5, minH: 7 },
  }

  const FALLBACK_DASHBOARD_LAYOUT = {
    version: 2,
    cols: 24,
    locked: false,
    pulseWidth: 268,
    watchlistSplitWidth: 224,
    activeWorkspace: 'intel_overview',
    workspaces: [
      {
        id: 'intel_overview',
        name: '全球总览',
        widgets: [
          { id: 'w_watchlist_slot', type: 'watchlist_slot', title: '图表与自选主图', x: 0, y: 0, w: 16, h: 12, minW: 8, minH: 8, enabled: true, config: {} },
          { id: 'w_vol_credit', type: 'vol_credit_regime', title: '全球系统性风险', x: 16, y: 0, w: 8, h: 12, minW: 6, minH: 6, enabled: true, config: { mode: 'regime', defaultFilter: 'struct' } },
          { id: 'w_econ_cal', type: 'econ_calendar', title: '宏观与财报日历', x: 0, y: 12, w: 10, h: 11, minW: 6, minH: 6, enabled: true, config: {} },
          { id: 'w_live_wire', type: 'live_wire', title: '全球多语种快讯', x: 10, y: 12, w: 14, h: 11, minW: 7, minH: 6, enabled: true, config: { limit: 24 } },
          { id: 'w_macro_curve', type: 'macro_curve', title: '主权收益率与外汇', x: 0, y: 23, w: 12, h: 10, minW: 6, minH: 7, enabled: true, config: {} },
          { id: 'w_desk_note', type: 'desk_note', title: 'AI 每日交易台简报', x: 12, y: 23, w: 12, h: 10, minW: 5, minH: 6, enabled: true, config: {} },
        ],
      },
    ],
  }

  const MARKET_WIDGET_REGISTRY = {
    // ── 12 Global Institutional Core Modules ──
    kline_main: { type: 'kline_main', badge: 'K', title: 'K 线主图', defaultW: 16, defaultH: 13, minW: 8, minH: 8 },
    watchlist_slot: { type: 'watchlist_slot', badge: 'M', title: '图表与自选主图', defaultW: 16, defaultH: 12, minW: 8, minH: 8 },
    global_market_board: { type: 'global_market_board', badge: 'G', title: '全球多市场报价', defaultW: 8, defaultH: 13, minW: 6, minH: 6 },
    sector_heatmap: { type: 'sector_heatmap', badge: 'H', title: '行业热力与广度', defaultW: 12, defaultH: 10, minW: 6, minH: 7 },
    macro_curve: { type: 'macro_curve', badge: 'Y', title: '主权收益率与外汇', defaultW: 12, defaultH: 10, minW: 6, minH: 7 },
    rebased_compare: { type: 'rebased_compare', badge: 'RB', title: '跨资产收益对比', defaultW: 12, defaultH: 11, minW: 6, minH: 7 },
    formula_spread: { type: 'formula_spread', badge: 'FS', title: '比价与价差', defaultW: 12, defaultH: 11, minW: 6, minH: 7 },
    cross_asset_compare: { type: 'cross_asset_compare', badge: 'CA', title: '跨资产对比与比价', defaultW: 12, defaultH: 11, minW: 6, minH: 7 },
    econ_calendar: { type: 'econ_calendar', badge: 'EC', title: '宏观与财报日历', defaultW: 10, defaultH: 11, minW: 6, minH: 6 },
    vol_credit_regime: { type: 'vol_credit_regime', badge: 'VR', title: '全球系统性风险', defaultW: 8, defaultH: 11, minW: 6, minH: 6 },
    security_fundamentals: { type: 'security_fundamentals', badge: 'SF', title: '标的详情', defaultW: 8, defaultH: 11, minW: 6, minH: 6 },
    portfolio_monitor: { type: 'portfolio_monitor', badge: 'PF', title: '持仓详情', defaultW: 10, defaultH: 11, minW: 6, minH: 6 },
    live_wire: { type: 'live_wire', badge: 'N', title: '全球多语种快讯', defaultW: 14, defaultH: 11, minW: 7, minH: 6 },
    geo_odds: { type: 'geo_odds', badge: 'G', title: '全球事件预测赔率', defaultW: 8, defaultH: 10, minW: 5, minH: 6 },
    desk_note: { type: 'desk_note', badge: 'AI', title: 'AI 每日交易台简报', defaultW: 10, defaultH: 11, minW: 5, minH: 6 },
    custom_echarts: { type: 'custom_echarts', badge: 'AI', title: '自定义图表', defaultW: 12, defaultH: 10, minW: 4, minH: 5 },
    // ── Legacy aliases ──
    panel_indices: { type: 'panel_indices', badge: 'I', title: '核心指数', panelId: 'indices', defaultW: 8, defaultH: 12, minW: 5, minH: 6 },
    panel_cn_logistics: { type: 'panel_cn_logistics', badge: 'A', title: 'A 股核心', panelId: 'cn_logistics', defaultW: 8, defaultH: 12, minW: 5, minH: 6 },
    panel_us_hk: { type: 'panel_us_hk', badge: 'U', title: '美港核心', panelId: 'us_hk', defaultW: 8, defaultH: 12, minW: 5, minH: 6 },
    panel_forex: { type: 'panel_forex', badge: 'F', title: '全球外汇', panelId: 'forex', defaultW: 8, defaultH: 10, minW: 5, minH: 6 },
    panel_commodities: { type: 'panel_commodities', badge: 'C', title: '大宗期货', panelId: 'commodities', defaultW: 8, defaultH: 10, minW: 5, minH: 6 },
    panel_etf_bonds: { type: 'panel_etf_bonds', badge: 'E', title: 'ETF 债券', panelId: 'etf_bonds', defaultW: 8, defaultH: 10, minW: 5, minH: 6 },
    panel_crypto: { type: 'panel_crypto', badge: 'B', title: '加密资产', panelId: 'crypto', defaultW: 12, defaultH: 10, minW: 5, minH: 6 },
    watchlist: { type: 'watchlist', badge: 'W', title: '自选列表', defaultW: 8, defaultH: 12, minW: 5, minH: 6 },
    movers_gainers: { type: 'movers_gainers', badge: '▲', title: '领涨榜', defaultW: 8, defaultH: 11, minW: 5, minH: 6 },
    movers_losers: { type: 'movers_losers', badge: '▼', title: '领跌榜', defaultW: 8, defaultH: 11, minW: 5, minH: 6 },
    movers_active: { type: 'movers_active', badge: '⚡', title: '成交活跃', defaultW: 8, defaultH: 11, minW: 5, minH: 6 },
    pro_kline: { type: 'pro_kline', badge: 'K', title: '超级图表 K 线', defaultW: 16, defaultH: 14, minW: 8, minH: 9 },
    percentile_barcode: { type: 'percentile_barcode', badge: 'PB', title: '历史分位', defaultW: 12, defaultH: 12, minW: 6, minH: 7 },
    event_study: { type: 'event_study', badge: 'EF', title: '事件回测', defaultW: 12, defaultH: 12, minW: 7, minH: 8 },
    analog_finder: { type: 'analog_finder', badge: 'AN', title: '走势类比', defaultW: 12, defaultH: 11, minW: 6, minH: 7 },
    capital_flow: { type: 'capital_flow', badge: 'CF', title: '主力资金', defaultW: 12, defaultH: 11, minW: 6, minH: 7 },
    rotation_quadrant: { type: 'rotation_quadrant', badge: 'RQ', title: '板块轮动', defaultW: 12, defaultH: 11, minW: 6, minH: 7 },
    chokepoint_watch: { type: 'chokepoint_watch', badge: 'CP', title: '航运咽喉', defaultW: 12, defaultH: 10, minW: 5, minH: 6 },
    divergence_radar: { type: 'divergence_radar', badge: 'DR', title: '背离雷达', defaultW: 8, defaultH: 10, minW: 5, minH: 6 },
    macro_clock: { type: 'macro_clock', badge: 'MC', title: '美林时钟', defaultW: 8, defaultH: 10, minW: 5, minH: 6 },
    corr_matrix: { type: 'corr_matrix', badge: 'CM', title: '相关性矩阵', defaultW: 10, defaultH: 11, minW: 6, minH: 7 },
    risk_drawdown: { type: 'risk_drawdown', badge: 'RD', title: '风险回撤', defaultW: 10, defaultH: 10, minW: 5, minH: 6 },
    market_breadth: { type: 'market_breadth', badge: 'MB', title: '市场广度', defaultW: 8, defaultH: 10, minW: 5, minH: 6 },
    style_factor: { type: 'style_factor', badge: 'SF', title: '风格轮动', defaultW: 10, defaultH: 10, minW: 5, minH: 6 },
    commodity_dashboard: { type: 'commodity_dashboard', badge: 'CD', title: '大宗商品', defaultW: 8, defaultH: 10, minW: 5, minH: 6 },
    rate_spread_watch: { type: 'rate_spread_watch', badge: 'RS', title: '利率利差', defaultW: 8, defaultH: 9, minW: 5, minH: 6 },
    ust_spread_dual: { type: 'ust_spread_dual', badge: 'US', title: '美债利差双线', defaultW: 12, defaultH: 10, minW: 6, minH: 7 },
    intel_catalyst: { type: 'intel_catalyst', badge: 'IC', title: '催化快讯', defaultW: 8, defaultH: 10, minW: 5, minH: 6 },
  }

  const FALLBACK_MARKET_LAYOUT = {
    version: 2,
    cols: 24,
    locked: false,
    detailWidth: 380,
    detailChartHeight: 280,
    activeWorkspace: 'mkt_overview',
    workspaces: [
      {
        id: 'mkt_overview',
        name: '全球行情台',
        widgets: [
          { id: 'mw_kline_main', type: 'kline_main', title: 'K 线主图', x: 0, y: 0, w: 16, h: 13, minW: 8, minH: 8, enabled: true, config: {} },
          { id: 'mw_global_board', type: 'global_market_board', title: '全球多市场报价', x: 16, y: 0, w: 8, h: 13, minW: 6, minH: 6, enabled: true, config: { board: 'indices' } },
          { id: 'mw_heatmap', type: 'sector_heatmap', title: '行业热力与广度', x: 0, y: 13, w: 12, h: 10, minW: 6, minH: 7, enabled: true, config: {} },
          { id: 'mw_fundamentals', type: 'security_fundamentals', title: '标的详情', x: 12, y: 13, w: 12, h: 10, minW: 6, minH: 6, enabled: true, config: {} },
        ],
      },
      {
        id: 'mkt_macro_desk',
        name: '宏观与组合',
        widgets: [
          { id: 'mw_rebased', type: 'rebased_compare', title: '跨资产收益对比', x: 0, y: 0, w: 12, h: 11, minW: 6, minH: 7, enabled: true, config: { group: 'global_idx', rebasedLimit: 90 } },
          { id: 'mw_spread', type: 'formula_spread', title: '比价与价差', x: 12, y: 0, w: 12, h: 11, minW: 6, minH: 7, enabled: true, config: { preset: 'gold_oil' } },
          { id: 'mw_portfolio', type: 'portfolio_monitor', title: '持仓详情', x: 0, y: 11, w: 10, h: 11, minW: 6, minH: 6, enabled: true, config: {} },
          { id: 'mw_macro_2', type: 'macro_curve', title: '主权收益率与外汇', x: 10, y: 11, w: 14, h: 11, minW: 6, minH: 7, enabled: true, config: {} },
        ],
      },
    ],
  }

  function normalizeFreeGridLayout(raw, fallback, registry) {
    if (!raw || typeof raw !== 'object' || !Array.isArray(raw.workspaces) || !raw.workspaces.length) {
      return JSON.parse(JSON.stringify(fallback))
    }
    const out = JSON.parse(JSON.stringify(raw))
    out.version = 2
    out.cols = 24
    if (typeof out.locked !== 'boolean') out.locked = false
    for (const ws of out.workspaces) {
      const list = (Array.isArray(ws.widgets) ? ws.widgets : []).filter((it) => it && it.type !== 'backtest_slot')
      ws.widgets = list
      let curX = 0, curY = 0, rowH = 0
      for (const it of list) {
        const meta = registry[it.type] || {}
        if (it.title && LEGACY_EN_TITLE_MAP[it.title]) {
          it.title = LEGACY_EN_TITLE_MAP[it.title]
        }
        it.minW = it.type === 'custom_echarts' ? 4 : (Number(it.minW) || meta.minW || 5)
        it.minH = it.type === 'custom_echarts' ? 5 : (Number(it.minH) || meta.minH || 6)
        if (typeof it.x !== 'number' || typeof it.y !== 'number' || typeof it.w !== 'number' || typeof it.h !== 'number') {
          const span12 = Number(it.colSpan) || 0
          const gw = span12 ? Math.max(it.minW, Math.min(24, span12 * 2)) : (meta.defaultW || 12)
          const gh = Number(it.h) || meta.defaultH || 10
          if (curX + gw > 24) {
            curX = 0
            curY += rowH
            rowH = 0
          }
          it.x = curX
          it.y = curY
          it.w = gw
          it.h = Math.max(it.minH, gh)
          curX += gw
          rowH = Math.max(rowH, it.h)
        } else {
          it.w = Math.max(it.minW, Math.min(24, Math.round(it.w)))
          it.h = Math.max(it.minH, Math.round(it.h))
          it.x = Math.max(0, Math.min(24 - it.w, Math.round(it.x)))
          it.y = Math.max(0, Math.round(it.y))
        }
      }
    }
    return out
  }

  function compactWorkspaceWidgets(ws) {
    if (!ws || !Array.isArray(ws.widgets)) return
    const active = ws.widgets.filter((w) => w.enabled !== false)
    const sorted = active.slice().sort((a, b) => ((a.y || 0) - (b.y || 0)) || ((a.x || 0) - (b.x || 0)))
    const hits = (a, b) => !(a.x + a.w <= b.x || b.x + b.w <= a.x || a.y + a.h <= b.y || b.y + b.h <= a.y)
    for (const it of sorted) {
      while (it.y > 0) {
        it.y -= 1
        if (sorted.some((o) => o.id !== it.id && hits(it, o))) {
          it.y += 1
          break
        }
      }
    }
  }

  function resolveWidgetOverlap(ws, changed) {
    if (!ws || !Array.isArray(ws.widgets) || !changed) return
    const active = ws.widgets.filter((w) => w.enabled !== false)
    const hits = (a, b) => a.id !== b.id && !(a.x + a.w <= b.x || b.x + b.w <= a.x || a.y + a.h <= b.y || b.y + b.h <= a.y)
    const queue = [changed]
    let iter = 0
    while (queue.length && iter++ < 120) {
      const cur = queue.shift()
      for (const other of active) {
        if (hits(cur, other)) {
          other.y = (cur.y || 0) + (cur.h || 8)
          queue.push(other)
        }
      }
    }
    compactWorkspaceWidgets(ws)
  }

  const dashboardLayout = ref(JSON.parse(JSON.stringify(FALLBACK_DASHBOARD_LAYOUT)))

  const dashCustomizeOpen = ref(false)

  const dashCompact = ref(false)

  const dashPulseOpen = ref(true)

  const dashTickerMode = ref('mkt')

  const dashMaximizedId = ref('')

  const editingWsKey = ref('')

  const editingWsName = ref('')

  let dashSaveTimer = 0

  function startWsRename(scope, ws) {
    if (!ws) return
    editingWsKey.value = scope + ':' + ws.id
    editingWsName.value = ws.name || ''
    nextTick(() => {
      const inp = document.querySelector('.ws-tab-input')
      if (inp) { inp.focus(); inp.select() }
    })
  }

  function cancelWsRename() {
    editingWsKey.value = ''
    editingWsName.value = ''
  }

  function commitWsRename(scope, ws) {
    if (editingWsKey.value !== scope + ':' + ws.id) return
    const next = (editingWsName.value || '').trim()
    editingWsKey.value = ''
    editingWsName.value = ''
    if (!next || next === ws.name) return
    ws.name = next
    if (scope === 'dash') saveDashboardLayout()
    else saveMarketLayout()
  }

  function deleteDashboardWorkspaceById(wsId) {
    const list = (dashboardLayout.value && dashboardLayout.value.workspaces) || []
    if (list.length <= 1) return
    const idx = list.findIndex((w) => w.id === wsId)
    if (idx < 0) return
    const removed = list[idx]
    const prevActive = dashboardLayout.value.activeWorkspace
    const next = list.filter((w) => w.id !== wsId)
    dashboardLayout.value.workspaces = next
    if (dashboardLayout.value.activeWorkspace === wsId) {
      dashboardLayout.value.activeWorkspace = next[0].id
    }
    dashMaximizedId.value = ''
    saveDashboardLayout()
    const label = clipUndoLabel(removed.name || '看板工作区')
    pushUndoToast({
      message: `看板工作区「${label}」已被删除`,
      onUndo() {
        if (!dashboardLayout.value) return
        const cur = dashboardLayout.value.workspaces || []
        if (!cur.some((w) => w.id === removed.id)) {
          const restored = cur.slice()
          restored.splice(Math.min(idx, restored.length), 0, removed)
          dashboardLayout.value.workspaces = restored
        }
        dashboardLayout.value.activeWorkspace = prevActive || removed.id
        saveDashboardLayout()
      },
    })
  }

  function deleteMarketWorkspaceById(wsId) {
    const list = (marketLayout.value && marketLayout.value.workspaces) || []
    if (list.length <= 1) return
    const idx = list.findIndex((w) => w.id === wsId)
    if (idx < 0) return
    const removed = list[idx]
    const prevActive = marketLayout.value.activeWorkspace
    const next = list.filter((w) => w.id !== wsId)
    marketLayout.value.workspaces = next
    if (marketLayout.value.activeWorkspace === wsId) {
      marketLayout.value.activeWorkspace = next[0].id
    }
    mktMaximizedId.value = ''
    saveMarketLayout()
    const label = clipUndoLabel(removed.name || '行情工作区')
    pushUndoToast({
      message: `行情工作区「${label}」已被删除`,
      onUndo() {
        if (!marketLayout.value) return
        const cur = marketLayout.value.workspaces || []
        if (!cur.some((w) => w.id === removed.id)) {
          const restored = cur.slice()
          restored.splice(Math.min(idx, restored.length), 0, removed)
          marketLayout.value.workspaces = restored
        }
        marketLayout.value.activeWorkspace = prevActive || removed.id
        saveMarketLayout()
      },
    })
  }

  function removeDashboardWidget(wid) {
    const ws = activeWorkspaceObj.value
    if (!ws || !Array.isArray(ws.widgets)) return
    const target = ws.widgets.find((w) => w.id === wid)
    if (!target) return
    const wsId = ws.id
    const prevWidgets = JSON.parse(JSON.stringify(ws.widgets))
    ws.widgets = ws.widgets.filter((w) => w.id !== wid)
    if (dashMaximizedId.value === wid) dashMaximizedId.value = ''
    compactWorkspaceWidgets(ws)
    saveDashboardLayout()
    const meta = widgetMeta(target.type)
    const label = clipUndoLabel(target.title || (meta && meta.title) || target.type || '组件')
    pushUndoToast({
      message: `组件「${label}」已被移除`,
      onUndo() {
        const targetWs = ((dashboardLayout.value && dashboardLayout.value.workspaces) || []).find((x) => x.id === wsId)
        if (!targetWs) return
        targetWs.widgets = prevWidgets
        saveDashboardLayout()
      },
    })
  }

  function removeMarketWidget(wid) {
    const ws = activeMarketWorkspaceObj.value
    if (!ws || !Array.isArray(ws.widgets)) return
    const target = ws.widgets.find((w) => w.id === wid)
    if (!target) return
    const wsId = ws.id
    const prevWidgets = JSON.parse(JSON.stringify(ws.widgets))
    ws.widgets = ws.widgets.filter((w) => w.id !== wid)
    if (mktMaximizedId.value === wid) mktMaximizedId.value = ''
    compactWorkspaceWidgets(ws)
    saveMarketLayout()
    const meta = MARKET_WIDGET_REGISTRY[target.type]
    const label = clipUndoLabel(target.title || (meta && meta.title) || target.type || '行情组件')
    pushUndoToast({
      message: `行情组件「${label}」已被移除`,
      onUndo() {
        const targetWs = ((marketLayout.value && marketLayout.value.workspaces) || []).find((x) => x.id === wsId)
        if (!targetWs) return
        targetWs.widgets = prevWidgets
        saveMarketLayout()
      },
    })
  }

  const dashPulseWidth = computed({
    get: () => Number(dashboardLayout.value && dashboardLayout.value.pulseWidth) || 268,
    set: (v) => { if (dashboardLayout.value) dashboardLayout.value.pulseWidth = Math.round(v) },
  })

  const dashWatchlistWidth = computed({
    get: () => Number(dashboardLayout.value && dashboardLayout.value.watchlistSplitWidth) || 232,
    set: (v) => { if (dashboardLayout.value) dashboardLayout.value.watchlistSplitWidth = Math.round(v) },
  })

  const activeWorkspaceObj = computed(() => {
    const wsList = (dashboardLayout.value && dashboardLayout.value.workspaces) || []
    return wsList.find((w) => w.id === dashboardLayout.value.activeWorkspace) || wsList[0] || null
  })

  const activeDashboardWidgets = computed(() => {
    const ws = activeWorkspaceObj.value
    return ws && Array.isArray(ws.widgets) ? ws.widgets.filter((w) => w.enabled !== false) : []
  })

  const missingDashboardWidgets = computed(() => {
    const ws = activeWorkspaceObj.value
    const have = new Set(((ws && ws.widgets) || []).map((w) => w.type))
    return Object.values(DASHBOARD_WIDGET_REGISTRY).filter((r) => !have.has(r.type))
  })

  const readyConnectorCount = computed(() => (
    (ctx.cfg.api_connectors || []).filter((c) => c.auth_type === 'none' || c.api_key_set || c.api_secret_set).length
  ))

  function widgetMeta(type) {
    return DASHBOARD_WIDGET_REGISTRY[type] || null
  }

  function addDashboardWidget(type) {
    const ws = activeWorkspaceObj.value
    const meta = DASHBOARD_WIDGET_REGISTRY[type]
    if (!ws || !meta) return
    const maxY = (ws.widgets || []).reduce((m, it) => Math.max(m, (Number(it.y) || 0) + (Number(it.h) || 8)), 0)
    ws.widgets = [...(ws.widgets || []), {
      id: 'w_' + type + '_' + Date.now().toString(36),
      type,
      title: meta.title,
      x: 0,
      y: maxY,
      w: meta.defaultW || 12,
      h: meta.defaultH || 10,
      minW: meta.minW || 5,
      minH: meta.minH || 6,
      enabled: true,
      config: {},
    }]
    saveDashboardLayout()
  }

  async function loadDashboardLayout() {
    try {
      const res = await api.get('/api/dashboard/layout')
      if (res && res.ok && res.layout && Array.isArray(res.layout.workspaces)) {
        dashboardLayout.value = normalizeFreeGridLayout(res.layout, FALLBACK_DASHBOARD_LAYOUT, DASHBOARD_WIDGET_REGISTRY)
      }
    } catch (e) { /* ignore */ }
  }

  async function saveDashboardLayout() {
    try {
      await api.post('/api/dashboard/layout', { layout: dashboardLayout.value })
    } catch (e) { /* ignore */ }
  }

  function saveDashboardLayoutDebounced() {
    clearTimeout(dashSaveTimer)
    dashSaveTimer = setTimeout(saveDashboardLayout, 280)
  }

  function scrollActiveWsTabIntoView() {
    nextTick(() => {
      document.querySelectorAll('.ws-tab-strip .ws-tab.on').forEach((el) => {
        if (el && el.offsetParent && typeof el.scrollIntoView === 'function') {
          el.scrollIntoView({ inline: 'nearest', block: 'nearest', behavior: 'smooth' })
        }
      })
    })
  }

  function switchDashboardWorkspace(wsId) {
    if (!dashboardLayout.value) return
    ctx.dashMarketsMode.value = false
    dashMaximizedId.value = ''
    dashboardLayout.value.activeWorkspace = wsId
    scrollActiveWsTabIntoView()
    saveDashboardLayout()
  }

  function toggleDashboardLock() {
    if (!dashboardLayout.value) return
    dashboardLayout.value.locked = !dashboardLayout.value.locked
    saveDashboardLayout()
  }

  function createDashboardWorkspace() {
    if (!dashboardLayout.value) return
    const idx = (dashboardLayout.value.workspaces || []).length + 1
    const id = 'ws_' + Date.now().toString(36)
    const ws = {
      id,
      name: '工作区 ' + idx,
      widgets: [
        { id: 'w_wl_' + id, type: 'watchlist_slot', title: '自选与 K 线', x: 0, y: 0, w: 16, h: 12, minW: 8, minH: 8, enabled: true, config: {} },
        { id: 'w_lw_' + id, type: 'live_wire', title: '实时快讯', x: 16, y: 0, w: 8, h: 12, minW: 7, minH: 6, enabled: true, config: { limit: 24 } },
      ],
    }
    dashboardLayout.value.workspaces.push(ws)
    ctx.dashMarketsMode.value = false
    dashboardLayout.value.activeWorkspace = id
    dashMaximizedId.value = ''
    saveDashboardLayout()
    message.success('已新建看板工作区')
  }

  function duplicateDashboardWorkspace() {
    const cur = activeWorkspaceObj.value
    if (!cur || !dashboardLayout.value) return
    const id = 'ws_' + Date.now().toString(36)
    const copy = JSON.parse(JSON.stringify(cur))
    copy.id = id
    copy.name = (cur.name || '工作区') + ' 副本'
    copy.widgets = (copy.widgets || []).map((w, i) => ({ ...w, id: w.id + '_' + i + '_' + Date.now().toString(36) }))
    dashboardLayout.value.workspaces.push(copy)
    dashboardLayout.value.activeWorkspace = id
    dashMaximizedId.value = ''
    saveDashboardLayout()
    message.success('已复制当前工作区')
  }

  function deleteDashboardWorkspace() {
    const list = (dashboardLayout.value && dashboardLayout.value.workspaces) || []
    if (list.length <= 1) return
    deleteDashboardWorkspaceById(dashboardLayout.value.activeWorkspace)
  }

  function moveDashboardWidget(idx, delta) {
    const ws = activeWorkspaceObj.value
    if (!ws || !Array.isArray(ws.widgets)) return
    const target = idx + delta
    if (target < 0 || target >= ws.widgets.length) return
    const arr = ws.widgets.slice()
    const [moved] = arr.splice(idx, 1)
    arr.splice(target, 0, moved)
    ws.widgets = arr
    saveDashboardLayout()
  }

  async function resetDashboardLayout() {
    try {
      const res = await api.post('/api/dashboard/layout', { reset: true })
      if (res && res.ok && res.layout) {
        dashboardLayout.value = normalizeFreeGridLayout(res.layout, FALLBACK_DASHBOARD_LAYOUT, DASHBOARD_WIDGET_REGISTRY)
        dashMaximizedId.value = ''
        message.success('已恢复默认看板布局')
      }
    } catch (e) {
      message.error(String(e))
    }
  }

  const marketLayout = ref(JSON.parse(JSON.stringify(FALLBACK_MARKET_LAYOUT)))

  const mktCustomizeOpen = ref(false)

  const mktCompact = ref(false)

  const mktMaximizedId = ref('')

  let mktSaveTimer = 0

  const mktDetailWidth = computed({
    get: () => Number(marketLayout.value && marketLayout.value.detailWidth) || 380,
    set: (v) => { if (marketLayout.value) marketLayout.value.detailWidth = Math.round(v) },
  })

  const mktDetailChartHeight = computed({
    get: () => Number(marketLayout.value && marketLayout.value.detailChartHeight) || 280,
    set: (v) => { if (marketLayout.value) marketLayout.value.detailChartHeight = Math.round(v) },
  })

  const activeMarketWorkspaceObj = computed(() => {
    const wsList = (marketLayout.value && marketLayout.value.workspaces) || []
    return wsList.find((w) => w.id === marketLayout.value.activeWorkspace) || wsList[0] || null
  })

  const activeMarketWidgets = computed(() => {
    const ws = activeMarketWorkspaceObj.value
    return ws && Array.isArray(ws.widgets) ? ws.widgets.filter((w) => w.enabled !== false) : []
  })

  const missingMarketWidgets = computed(() => {
    const ws = activeMarketWorkspaceObj.value
    const have = new Set(((ws && ws.widgets) || []).map((w) => w.type))
    return Object.values(MARKET_WIDGET_REGISTRY).filter((r) => !have.has(r.type))
  })

  function mktWidgetMeta(type) {
    return MARKET_WIDGET_REGISTRY[type] || null
  }

  function marketPanelItems(w) {
    const pid = (w && w.config && w.config.panelId) || String((w && w.type) || '').replace(/^panel_/, '')
    const p = (ctx.marketOverview.panels || []).find((x) => x.id === pid)
    const base = ((p && p.items) || []).slice()
    const extras = (w && w.config && Array.isArray(w.config.extraSymbols)) ? w.config.extraSymbols : []
    if (!extras.length) return base
    const seen = new Set(base.map((x) => x.secid))
    const wlMap = Object.fromEntries((ctx.marketOverview.watchlist || []).map((x) => [x.secid, x]))
    const allMap = {}
    for (const pn of (ctx.marketOverview.panels || [])) {
      for (const it of (pn.items || [])) allMap[it.secid] = it
    }
    for (const ex of extras) {
      if (!ex || !ex.secid || seen.has(ex.secid)) continue
      seen.add(ex.secid)
      base.push(wlMap[ex.secid] || allMap[ex.secid] || { secid: ex.secid, symbol: ex.symbol || ex.secid, name: ex.name || ex.secid })
    }
    return base
  }

  function marketMoverItems(type) {
    if (type === 'movers_gainers') return ctx.marketMovers.gainers || []
    if (type === 'movers_losers') return ctx.marketMovers.losers || []
    return ctx.marketMovers.active || []
  }

  function addMarketWidget(type) {
    const ws = activeMarketWorkspaceObj.value
    const meta = MARKET_WIDGET_REGISTRY[type]
    if (!ws || !meta) return
    const maxY = (ws.widgets || []).reduce((m, it) => Math.max(m, (Number(it.y) || 0) + (Number(it.h) || 8)), 0)
    ws.widgets = [...(ws.widgets || []), {
      id: 'mw_' + type + '_' + Date.now().toString(36),
      type,
      title: meta.title,
      x: 0,
      y: maxY,
      w: meta.defaultW || 8,
      h: meta.defaultH || 10,
      minW: meta.minW || 5,
      minH: meta.minH || 6,
      enabled: true,
      config: meta.panelId ? { panelId: meta.panelId } : {},
    }]
    if (type === 'sector_heatmap') ctx.loadMarketSectors(false)
    if (type.startsWith('movers_')) ctx.loadMarketMovers(false)
    if (type === 'kline_main' && !ctx.mktKlineData.value) ctx.loadMarketKline(ctx.mktSelectedSecid.value, false)
    saveMarketLayout()
    scrollActiveWsTabIntoView()
  }

  async function loadMarketLayout() {
    try {
      const res = await api.get('/api/market/layout')
      if (res && res.ok && res.layout && Array.isArray(res.layout.workspaces)) {
        marketLayout.value = normalizeFreeGridLayout(res.layout, FALLBACK_MARKET_LAYOUT, MARKET_WIDGET_REGISTRY)
      }
    } catch (e) { /* ignore */ }
  }

  async function saveMarketLayout() {
    try {
      await api.post('/api/market/layout', { layout: marketLayout.value })
    } catch (e) { /* ignore */ }
  }

  function saveMarketLayoutDebounced() {
    clearTimeout(mktSaveTimer)
    mktSaveTimer = setTimeout(saveMarketLayout, 280)
  }

  function switchMarketWorkspace(wsId) {
    if (!marketLayout.value) return
    const exists = (marketLayout.value.workspaces || []).some((w) => w.id === wsId)
    if (!exists) return
    ctx.dashMarketsMode.value = true
    marketsAlive.value = true
    dashMaximizedId.value = ''
    mktMaximizedId.value = ''
    marketLayout.value.activeWorkspace = wsId
    ctx.activateTabData('markets')
    const ws = activeMarketWorkspaceObj.value
    if (ws && Array.isArray(ws.widgets)) {
      if (ws.widgets.some((w) => w.type === 'sector_heatmap' && w.enabled !== false)) ctx.loadMarketSectors(false)
      if (ws.widgets.some((w) => w.type === 'macro_curve' && w.enabled !== false)) ctx.loadMacroData(false)
      if (ws.widgets.some((w) => w.type === 'geo_odds' && w.enabled !== false)) ctx.loadGeoData(false)
      if (ws.widgets.some((w) => w.type === 'live_wire' && w.enabled !== false) && !ctx.newsItems.value.length) ctx.loadNewsItems(true)
      if (ws.widgets.some((w) => String(w.type).startsWith('movers_') && w.enabled !== false)) ctx.loadMarketMovers(false)
      if (ws.widgets.some((w) => w.type === 'kline_main' && w.enabled !== false) && !ctx.mktKlineData.value) ctx.loadMarketKline(ctx.mktSelectedSecid.value, false)
    }
    saveMarketLayout()
    scrollActiveWsTabIntoView()
  }

  function toggleMarketLock() {
    if (!marketLayout.value) return
    marketLayout.value.locked = !marketLayout.value.locked
    saveMarketLayout()
    scrollActiveWsTabIntoView()
  }

  function createMarketWorkspace() {
    if (!marketLayout.value) return
    const idx = (marketLayout.value.workspaces || []).length + 1
    const id = 'mws_' + Date.now().toString(36)
    const ws = {
      id,
      name: '行情区 ' + idx,
      widgets: [
        { id: 'mw_kl_' + id, type: 'kline_main', title: 'K 线主图', x: 0, y: 0, w: 16, h: 13, minW: 8, minH: 8, enabled: true, config: {} },
        { id: 'mw_wl_' + id, type: 'watchlist', title: '自选标的', x: 16, y: 0, w: 8, h: 13, minW: 5, minH: 6, enabled: true, config: {} },
      ],
    }
    marketLayout.value.workspaces.push(ws)
    ctx.dashMarketsMode.value = true
    marketLayout.value.activeWorkspace = id
    mktMaximizedId.value = ''
    if (!ctx.mktKlineData.value) ctx.loadMarketKline(ctx.mktSelectedSecid.value, false)
    saveMarketLayout()
    message.success('已新建行情工作区')
  }

  function duplicateMarketWorkspace() {
    const cur = activeMarketWorkspaceObj.value
    if (!cur || !marketLayout.value) return
    const id = 'mws_' + Date.now().toString(36)
    const copy = JSON.parse(JSON.stringify(cur))
    copy.id = id
    copy.name = (cur.name || '行情区') + ' 副本'
    copy.widgets = (copy.widgets || []).map((w, i) => ({ ...w, id: w.id + '_' + i + '_' + Date.now().toString(36) }))
    marketLayout.value.workspaces.push(copy)
    marketLayout.value.activeWorkspace = id
    mktMaximizedId.value = ''
    saveMarketLayout()
    message.success('已复制当前行情工作区')
  }

  function deleteMarketWorkspace() {
    const list = (marketLayout.value && marketLayout.value.workspaces) || []
    if (list.length <= 1) return
    deleteMarketWorkspaceById(marketLayout.value.activeWorkspace)
  }

  async function resetMarketLayout() {
    try {
      const res = await api.post('/api/market/layout', { reset: true })
      if (res && res.ok && res.layout) {
        marketLayout.value = normalizeFreeGridLayout(res.layout, FALLBACK_MARKET_LAYOUT, MARKET_WIDGET_REGISTRY)
        mktMaximizedId.value = ''
        message.success('已恢复默认行情布局')
      }
    } catch (e) {
      message.error(String(e))
    }
  }

  const customWidgets = ref([])

  const widgetGalleryOpen = ref(false)

  const widgetGalleryScope = ref('dashboard')

  const LEGACY_TITLE_MAP = {
    '自选与 K 线': '自选 K 线',
    '跨市场背离雷达': '背离雷达',
    '风格轮动雷达': '风格轮动',
    'A股板块资金热力': '板块热力图',
    'A 股行业板块热力图': '板块热力图',
    '美债收益率与汇率': '美债汇率',
    '全球宏观预测市场赔率': '预测赔率',
    'Polymarket 预测赔率': '预测赔率',
    '地缘事件与实体脉络': '地缘实体',
    '全球态势 · 因果传导': '地缘实体',
    '新闻热点与事件脉冲': '催化快讯',
    '专业 K 线 · 指标工作台': '专业 K 线',
    '全球咽喉点航运监控': '航运咽喉',
    '周期轮动 · 美林时钟': '美林时钟',
    '跨资产相关性矩阵': '相关性矩阵',
    '组合风险与回撤诊断': '风险回撤',
    '全市场涨跌广度': '市场广度',
    '全球大宗商品看板': '大宗商品',
    'AI 数据源状态': '数据源',
    '主图 K 线': '主图 K 线',
    '板块热力': '行业热力与广度',
    '板块热力图': '行业热力与广度',
    '全球行业与国家热力图': '行业热力与广度',
    '标的估值与财务快照': '标的详情',
    '全球宏观与财报日历': '宏观与财报日历',
    '多币种持仓与敞口': '持仓详情',
  }

  const SELF_HOSTED_WIDGET_TYPES = new Set([
    'sector_heatmap',
    'security_fundamentals',
    'econ_calendar',
    'portfolio_monitor',
  ])

  function isSelfHostedWidget(w) {
    return !!(w && SELF_HOSTED_WIDGET_TYPES.has(w.type))
  }

  function displayWidgetTitle(w) {
    if (!w) return ''
    const raw = String(w.title || '').trim()
    if (LEGACY_TITLE_MAP[raw]) return LEGACY_TITLE_MAP[raw]
    if (w.type === 'custom_echarts' && w.config && w.config.widget_id) {
      const hit = (customWidgets.value || []).find((x) => x && x.id === w.config.widget_id)
      if (hit && hit.title && raw.length > 14 && (raw.includes('：') || raw.includes(':'))) {
        return hit.title
      }
    }
    if (raw.length > 14 && (raw.includes('：') || raw.includes(':'))) {
      const head = raw.split(/[：:]/)[0].trim()
      if (head.length >= 2 && head.length <= 12) return head
    }
    return raw
  }

  async function loadCustomWidgets() {
    try {
      const res = await api.get('/api/widgets')
      if (res && res.ok && Array.isArray(res.items)) {
        customWidgets.value = res.items
      }
    } catch (e) { /* ignore */ }
  }

  function captureVisibleWidgetThumbs() {
    if (typeof document === 'undefined') return
    const bg = ctx.cfg.ui_theme === 'dark' ? '#131924' : '#ffffff'
    const heads = document.querySelectorAll('.ft-panel-head[data-wtype]')
    heads.forEach((hd) => {
      const wtype = hd.getAttribute('data-wtype')
      if (!wtype || wtype === 'custom_echarts') return
      const panel = hd.parentElement
      if (!panel || !panel.offsetParent) return
      const cvs = panel.querySelector('canvas')
      if (cvs && cvs.width > 40 && cvs.height > 40) {
        try {
          const url = cvs.toDataURL('image/png')
          if (url && url.length > 800) saveLiveWidgetThumb(wtype, url)
        } catch (_e) {}
        return
      }
      const svg = panel.querySelector('svg[viewBox]')
      if (svg && svg.clientWidth > 60 && svg.clientHeight > 40) {
        captureSvgElementToPng(svg, bg).then((url) => {
          if (url) saveLiveWidgetThumb(wtype, url)
        })
      }
    })
  }

  function openWidgetGallery(scope) {
    ensureDomainStyle('dashboard')
    captureVisibleWidgetThumbs()
    widgetGalleryScope.value = scope || (ctx.tab.value === 'markets' ? 'markets' : 'dashboard')
    ctx.ensureMarketBoot()
    loadCustomWidgets()
    widgetGalleryOpen.value = true
  }

  function appendWidgetToScope(scope, entry) {
    const isMkt = scope === 'markets'
    const ws = isMkt ? activeMarketWorkspaceObj.value : activeWorkspaceObj.value
    if (!ws) return null
    const maxY = (ws.widgets || []).reduce((m, it) => Math.max(m, (Number(it.y) || 0) + (Number(it.h) || 8)), 0)
    const created = {
      id: (isMkt ? 'mw_' : 'w_') + entry.type + '_' + Date.now().toString(36),
      type: entry.type,
      title: entry.title,
      x: 0,
      y: maxY,
      w: entry.defaultW || 12,
      h: entry.defaultH || 10,
      minW: entry.minW || 6,
      minH: entry.minH || 6,
      enabled: true,
      config: entry.config || {},
    }
    ws.widgets = [...(ws.widgets || []), created]
    if (isMkt) saveMarketLayout()
    else saveDashboardLayout()
    return created
  }

  function onAddBuiltinFromGallery(meta) {
    if (!meta) return
    const scope = widgetGalleryScope.value
    const regMeta = scope === 'markets' ? MARKET_WIDGET_REGISTRY[meta.type] : DASHBOARD_WIDGET_REGISTRY[meta.type]
    appendWidgetToScope(scope, {
      type: meta.type,
      title: meta.title,
      defaultW: meta.defaultW,
      defaultH: meta.defaultH,
      minW: meta.minW,
      minH: meta.minH,
      config: (regMeta && regMeta.panelId) ? { panelId: regMeta.panelId } : {},
    })
    if (meta.type === 'sector_heatmap' || meta.type === 'market_breadth') ctx.loadMarketSectors(false)
    if (meta.type === 'macro_curve' || meta.type === 'rate_spread_watch') ctx.loadMacroData(false)
    if (meta.type === 'geo_odds' || meta.type === 'chokepoint_watch' || meta.type === 'commodity_dashboard') ctx.loadGeoData(false)
    if ((meta.type === 'live_wire' || meta.type === 'intel_catalyst') && !ctx.newsItems.value.length) ctx.loadNewsItems(true)
    if (String(meta.type).startsWith('movers_') || meta.type === 'market_breadth') ctx.loadMarketMovers(false)
    if (meta.type === 'kline_main' && !ctx.mktKlineData.value) ctx.loadMarketKline(ctx.mktSelectedSecid.value, false)
    widgetGalleryOpen.value = false
    message.success(`已添加「${meta.title}」到当前工作区`)
  }

  function onUpdateWidgetConfig(scope, widgetId, patch) {
    if (!widgetId || !patch || typeof patch !== 'object') return
    const ws = scope === 'markets' ? activeMarketWorkspaceObj.value : activeWorkspaceObj.value
    if (!ws || !Array.isArray(ws.widgets)) return
    const target = ws.widgets.find((x) => x.id === widgetId)
    if (!target) return
    target.config = { ...(target.config || {}), ...patch }
    if (scope === 'markets') saveMarketLayoutDebounced()
    else saveDashboardLayoutDebounced()
  }

  const widgetCfgOpen = ref(false)

  const widgetCfgScope = ref('dashboard')

  const widgetCfgId = ref('')

  const widgetCfgChatVisual = ref(null)

  const widgetCfgTarget = computed(() => {
    if (widgetCfgScope.value === 'chat') {
      const v = widgetCfgChatVisual.value
      if (!v) return null
      if (v.mode === 'echarts') {
        return {
          id: 'chat_' + (v.id || v.savedWidgetId || 'vis'),
          type: 'custom_echarts',
          title: v.title || 'AI 图表',
          config: {
            customWidgetId: v.savedWidgetId || '',
            description: v.description || '',
            option: v.option,
            code: v.code || '',
            params: v.params || {},
            refreshPolicy: v.refreshPolicy || v.refresh_policy || (v.code ? 'daily' : 'manual'),
            lastRunAt: Number(v.lastRunAt || v.last_run_at || 0),
            fitMode: v.fitMode || 'auto',
          },
        }
      }
      return {
        id: 'chat_' + (v.id || 'cite'),
        type: v.widget_type || 'pro_kline',
        title: v.title || v.widget_type || '实时模块',
        config: v.config || {},
      }
    }
    if (!widgetCfgId.value) return null
    const ws = widgetCfgScope.value === 'markets' ? activeMarketWorkspaceObj.value : activeWorkspaceObj.value
    return (ws && Array.isArray(ws.widgets) ? ws.widgets.find((x) => x.id === widgetCfgId.value) : null) || null
  })

  function openWidgetConfig(scope, w) {
    if (!w || !w.id) return
    widgetCfgChatVisual.value = null
    widgetCfgScope.value = scope || 'dashboard'
    widgetCfgId.value = w.id
    widgetCfgOpen.value = true
  }

  function onOpenVisualSettings({ visual }) {
    ensureDomainStyle('dashboard')
    if (!visual || visual.mode === 'topic_board') return
    widgetCfgScope.value = 'chat'
    widgetCfgId.value = ''
    widgetCfgChatVisual.value = visual
    widgetCfgOpen.value = true
  }

  function syncCustomConfigAcrossViews(wid, title, cfgPatch) {
    if (!wid) return
    const allWs = [
      ...((dashboardLayout.value && dashboardLayout.value.workspaces) || []),
      ...((marketLayout.value && marketLayout.value.workspaces) || []),
    ]
    let touchedDash = false
    let touchedMkt = false
    const dashWsSet = new Set((dashboardLayout.value && dashboardLayout.value.workspaces) || [])
    for (const ws of allWs) {
      for (const w of (ws.widgets || [])) {
        if (w && w.config && w.config.customWidgetId === wid) {
          if (title !== undefined) w.title = title
          if (cfgPatch && typeof cfgPatch === 'object') {
            w.config = { ...w.config, ...cfgPatch }
          }
          if (dashWsSet.has(ws)) touchedDash = true
          else touchedMkt = true
        }
      }
    }
    if (touchedDash) saveDashboardLayoutDebounced()
    if (touchedMkt) saveMarketLayoutDebounced()
    for (const m of (ctx.messages.value || [])) {
      for (const v of (m && m.visuals) || []) {
        if (v && v.savedWidgetId === wid) {
          if (title !== undefined) v.title = title
          if (cfgPatch && typeof cfgPatch === 'object') {
            if (cfgPatch.option !== undefined) v.option = cfgPatch.option
            if (cfgPatch.code !== undefined) v.code = cfgPatch.code
            if (cfgPatch.params !== undefined) v.params = cfgPatch.params
            if (cfgPatch.refreshPolicy !== undefined) v.refreshPolicy = cfgPatch.refreshPolicy
            if (cfgPatch.lastRunAt !== undefined) v.lastRunAt = Number(cfgPatch.lastRunAt)
            if (cfgPatch.fitMode !== undefined) v.fitMode = cfgPatch.fitMode
          }
        }
      }
    }
  }

  function onPatchWidgetFromDrawer(patch) {
    if (!patch) return
    if (widgetCfgScope.value === 'chat') {
      const v = widgetCfgChatVisual.value
      if (!v) return
      if (patch.title !== undefined) v.title = patch.title
      if (patch.config && typeof patch.config === 'object') {
        if (v.mode === 'echarts') {
          if (patch.config.option !== undefined) v.option = patch.config.option
          if (patch.config.code !== undefined) v.code = patch.config.code
          if (patch.config.params !== undefined) v.params = patch.config.params
          if (patch.config.refreshPolicy !== undefined) v.refreshPolicy = patch.config.refreshPolicy
          if (patch.config.lastRunAt !== undefined) v.lastRunAt = Number(patch.config.lastRunAt)
          if (patch.config.fitMode !== undefined) v.fitMode = patch.config.fitMode
          if (v.savedWidgetId) {
            syncCustomConfigAcrossViews(v.savedWidgetId, patch.title, patch.config)
            api.post('/api/widgets/save', {
              id: v.savedWidgetId,
              title: v.title || 'AI 图表模块',
              description: v.description || '',
              category: v.category || 'ai',
              renderer: 'echarts',
              spec: visualEchartsSpec(v),
            }).then(() => loadCustomWidgets()).catch(() => {})
          }
        } else {
          v.config = { ...(v.config || {}), ...patch.config }
          if (v.pinnedBoardWidgetId) {
            const allDash = (dashboardLayout.value && dashboardLayout.value.workspaces) || []
            for (const ws of allDash) {
              const hit = (ws.widgets || []).find((x) => x.id === v.pinnedBoardWidgetId)
              if (hit) {
                if (patch.title !== undefined) hit.title = patch.title
                hit.config = { ...(hit.config || {}), ...patch.config }
                saveDashboardLayoutDebounced()
              }
            }
          }
        }
      } else if (patch.title !== undefined && v.savedWidgetId) {
        syncCustomConfigAcrossViews(v.savedWidgetId, patch.title, null)
      }
      ctx.saveChat()
      return
    }
    const target = widgetCfgTarget.value
    if (!target) return
    if (patch.title !== undefined) target.title = patch.title
    if (patch.config && typeof patch.config === 'object') {
      target.config = { ...(target.config || {}), ...patch.config }
    }
    const cid = target.config && target.config.customWidgetId
    if (cid) {
      syncCustomConfigAcrossViews(cid, patch.title, patch.config)
    }
    if (widgetCfgScope.value === 'markets') saveMarketLayoutDebounced()
    else saveDashboardLayoutDebounced()
  }

  async function onSaveWidgetAsCustom(w) {
    if (!w) return
    const isEcharts = w.type === 'custom_echarts'
    const cfgObj = w.config || {}
    const echartsSpec = { option: cfgObj.option || {} }
    if (cfgObj.code) {
      echartsSpec.code = cfgObj.code
      echartsSpec.params = cfgObj.params || {}
      echartsSpec.refreshPolicy = cfgObj.refreshPolicy || 'daily'
      if (cfgObj.lastRunAt) echartsSpec.lastRunAt = Number(cfgObj.lastRunAt)
    }
    try {
      const res = await api.post('/api/widgets/save', {
        title: w.title || '自定义模块',
        description: cfgObj.description || '从当前工作区保存的自定义模块配置',
        category: 'custom',
        renderer: isEcharts ? 'echarts' : w.type,
        spec: isEcharts
          ? echartsSpec
          : { widgetType: w.type, config: { ...cfgObj } },
        defaultW: w.w || 12,
        defaultH: w.h || 10,
      })
      if (res && res.ok) {
        if (widgetCfgScope.value === 'chat' && widgetCfgChatVisual.value && res.item && res.item.id) {
          widgetCfgChatVisual.value.savedWidgetId = res.item.id
          ctx.saveChat()
        }
        await loadCustomWidgets()
        message.success(`已将「${w.title}」存入模块库`)
      }
    } catch (e) {
      message.error(String(e))
    }
  }

  function onAddCustomFromGallery(cw) {
    if (!cw) return
    const isEcharts = cw.renderer === 'echarts' || cw.renderer === 'lightweight'
    const bType = isEcharts ? 'custom_echarts' : ((cw.spec && cw.spec.widgetType) || cw.renderer || 'pro_kline')
    const bCfg = isEcharts
      ? {
          customWidgetId: cw.id,
          description: cw.description || '',
          option: cw.spec && cw.spec.option,
          ...((cw.spec && cw.spec.code) ? {
            code: cw.spec.code,
            params: cw.spec.params || {},
            refreshPolicy: cw.spec.refreshPolicy || 'daily',
            lastRunAt: cw.spec.lastRunAt || 0,
          } : {}),
        }
      : { ...((cw.spec && cw.spec.config) || {}), customWidgetId: cw.id }
    appendWidgetToScope(widgetGalleryScope.value, {
      type: bType,
      title: cw.title,
      defaultW: cw.defaultW || 12,
      defaultH: cw.defaultH || 10,
      minW: isEcharts ? 4 : 5,
      minH: isEcharts ? 5 : 6,
      config: bCfg,
    })
    widgetGalleryOpen.value = false
    message.success(`已添加「${cw.title}」到当前工作区`)
  }

  async function onSaveCustomFromStudio({ payload, alsoAdd }) {
    try {
      const res = await api.post('/api/widgets/save', payload)
      if (res && res.ok && res.item) {
        await loadCustomWidgets()
        if (alsoAdd) {
          onAddCustomFromGallery(res.item)
        } else {
          message.success(`已保存「${res.item.title}」到模块库`)
        }
      }
    } catch (e) {
      message.error(String(e))
    }
  }

  async function onDeleteCustomWidget(id) {
    const idx = customWidgets.value.findIndex((x) => x.id === id)
    if (idx < 0) return
    const target = customWidgets.value[idx]
    customWidgets.value = customWidgets.value.filter((x) => x.id !== id)
    const label = clipUndoLabel(target.title || target.name || '自定义模块')
    pushUndoToast({
      message: `模块「${label}」已被移除`,
      onUndo() {
        if (customWidgets.value.some((x) => x.id === target.id)) return
        const next = customWidgets.value.slice()
        next.splice(Math.min(idx, next.length), 0, target)
        customWidgets.value = next
      },
      async onCommit({ flush }) {
        const res = await postKeepalive('/api/widgets/delete', { id }, flush)
        if (!flush && res && !res.ok) {
          if (!customWidgets.value.some((x) => x.id === target.id)) {
            const next = customWidgets.value.slice()
            next.splice(Math.min(idx, next.length), 0, target)
            customWidgets.value = next
          }
          message.error(res.error || '移除模块失败')
        }
      },
    })
  }

  async function onUpdateCustomThumb({ id, thumbnail }) {
    const target = customWidgets.value.find((x) => x.id === id)
    if (!target || !thumbnail) return
    target.thumbnail = thumbnail
    try {
      await api.post('/api/widgets/save', { ...target, thumbnail })
    } catch (e) { /* ignore */ }
  }

  function visualEchartsSpec(visual) {
    const spec = { option: visual.option }
    if (visual && visual.code) {
      spec.code = visual.code
      spec.params = visual.params || {}
      spec.refreshPolicy = visual.refreshPolicy || visual.refresh_policy || 'daily'
      if (visual.lastRunAt || visual.last_run_at) spec.lastRunAt = Number(visual.lastRunAt || visual.last_run_at)
    }
    return spec
  }

  async function onSaveVisualToLibrary({ visual, thumbnail }) {
    if (!visual) return
    try {
      const res = await api.post('/api/widgets/save', {
        id: visual.savedWidgetId || '',
        title: visual.title || 'AI 图表模块',
        description: visual.description || '由 AI 问答生成的交互式可视化模块',
        category: visual.category || 'ai',
        renderer: visual.mode === 'cite_widget' ? visual.widget_type : 'echarts',
        spec: visual.mode === 'cite_widget'
          ? { widgetType: visual.widget_type, config: visual.config || {} }
          : visualEchartsSpec(visual),
        thumbnail: thumbnail || '',
        defaultW: 12,
        defaultH: 10,
      })
      if (res && res.ok && res.item) {
        visual.savedWidgetId = res.item.id
        await loadCustomWidgets()
        ctx.saveChat()
        message.success(`已存入模块库：「${res.item.title}」`)
      }
    } catch (e) {
      message.error(String(e))
    }
  }

  async function onUnsaveVisualFromLibrary({ visual, id }) {
    const targetId = id || (visual && visual.savedWidgetId) || ''
    if (visual) visual.savedWidgetId = ''
    if (!targetId) {
      message.info('已取消收藏')
      return
    }
    try {
      await api.post('/api/widgets/delete', { id: targetId })
      await loadCustomWidgets()
      ctx.saveChat()
      message.info('已从模块库取消收藏')
    } catch (e) {
      message.error(String(e))
    }
  }

  async function onPinVisualToDashboard({ visual, thumbnail }) {
    if (!visual) return
    let savedId = visual.savedWidgetId || ''
    if (visual.mode === 'echarts') {
      const spec = visualEchartsSpec(visual)
      try {
        const res = await api.post('/api/widgets/save', {
          id: savedId,
          title: visual.title || 'AI 图表模块',
          description: visual.description || '由 AI 问答生成的交互式可视化模块',
          category: visual.category || 'ai',
          renderer: 'echarts',
          spec,
          thumbnail: thumbnail || '',
          defaultW: 12,
          defaultH: 10,
        })
        if (res && res.ok && res.item) {
          savedId = res.item.id
          visual.savedWidgetId = savedId
          await loadCustomWidgets()
        }
      } catch (e) { /* ignore */ }
      const created = appendWidgetToScope('dashboard', {
        type: 'custom_echarts',
        title: visual.title || 'AI 图表',
        defaultW: 12,
        defaultH: 10,
        minW: 4,
        minH: 5,
        config: {
          customWidgetId: savedId,
          description: visual.description || '',
          option: visual.option,
          ...(spec.code ? {
            code: spec.code,
            params: spec.params || {},
            refreshPolicy: spec.refreshPolicy || 'daily',
            lastRunAt: spec.lastRunAt || 0,
          } : {}),
        },
      })
      visual.pinned = true
      if (created && created.id) visual.pinnedBoardWidgetId = created.id
    } else if (visual.mode === 'cite_widget') {
      const gm = GALLERY_MAP[visual.widget_type] || {}
      const created = appendWidgetToScope('dashboard', {
        type: visual.widget_type,
        title: visual.title || gm.title || visual.widget_type,
        defaultW: gm.defaultW || 12,
        defaultH: gm.defaultH || 10,
        config: visual.config || {},
      })
      visual.pinned = true
      if (created && created.id) visual.pinnedBoardWidgetId = created.id
    }
    ctx.saveChat()
    message.success('已钉选到当前看板工作区')
  }

  function onUnpinVisualFromDashboard({ visual }) {
    if (!visual) return
    const wsList = (dashboardLayout.value && dashboardLayout.value.workspaces) || []
    let removed = 0
    const targetBoardId = visual.pinnedBoardWidgetId || ''
    const targetCustomId = visual.savedWidgetId || ''
    for (const ws of wsList) {
      if (!Array.isArray(ws.widgets)) continue
      const before = ws.widgets.length
      ws.widgets = ws.widgets.filter((w) => {
        if (!w) return false
        if (targetBoardId && w.id === targetBoardId) return false
        if (visual.mode === 'echarts' && targetCustomId && w.config && w.config.customWidgetId === targetCustomId) return false
        if (!targetBoardId && visual.mode === 'cite_widget' && w.type === visual.widget_type && w.title === visual.title) return false
        return true
      })
      removed += (before - ws.widgets.length)
    }
    visual.pinned = false
    visual.pinnedBoardWidgetId = ''
    if (removed > 0) saveDashboardLayout()
    ctx.saveChat()
    message.info('已取消添加到看板')
  }

  async function onCreateTopicBoard(visual) {
    if (!visual || !Array.isArray(visual.board_widgets)) return
    try {
      const res = await api.post('/api/widgets/topic_board', {
        workspace_name: visual.workspace_name || visual.title || 'AI 专题看板',
        board_widgets: visual.board_widgets,
      })
      if (res && res.ok && res.layout) {
        dashboardLayout.value = normalizeFreeGridLayout(res.layout, FALLBACK_DASHBOARD_LAYOUT, DASHBOARD_WIDGET_REGISTRY)
        await loadCustomWidgets()
        ctx.ensureMarketBoot()
        ctx.tab.value = 'dashboard'
        message.success(`已创建专题工作区「${visual.workspace_name || visual.title}」`)
      }
    } catch (e) {
      message.error(String(e))
    }
  }

  function applyWidgetUpdateInPlace(rec) {
    if (!rec || !rec.id) return
    const wid = rec.id
    const spec = (rec.spec && typeof rec.spec === 'object') ? rec.spec : {}
    const idx = customWidgets.value.findIndex((x) => x.id === wid)
    if (idx >= 0) {
      const next = customWidgets.value.slice()
      next[idx] = rec
      customWidgets.value = next
    } else {
      customWidgets.value = [rec, ...customWidgets.value]
    }
    const wsList = (dashboardLayout.value && dashboardLayout.value.workspaces) || []
    for (const ws of wsList) {
      for (const w of (ws.widgets || [])) {
        if (w && w.config && w.config.customWidgetId === wid) {
          if (rec.title) w.title = rec.title
          const nextCfg = { ...w.config }
          if (spec.option) nextCfg.option = spec.option
          if (spec.code !== undefined) nextCfg.code = spec.code
          if (spec.params) nextCfg.params = spec.params
          if (spec.refreshPolicy) nextCfg.refreshPolicy = spec.refreshPolicy
          if (spec.lastRunAt) nextCfg.lastRunAt = Number(spec.lastRunAt)
          nextCfg.lastError = spec.lastError || ''
          w.config = nextCfg
        }
      }
    }
    for (const m of (ctx.messages.value || [])) {
      for (const v of (m && m.visuals) || []) {
        if (v && v.savedWidgetId === wid) {
          if (rec.title) v.title = rec.title
          if (spec.option) v.option = spec.option
          if (spec.code !== undefined) v.code = spec.code
          if (spec.params) v.params = spec.params
          if (spec.refreshPolicy) v.refreshPolicy = spec.refreshPolicy
          if (spec.lastRunAt) v.lastRunAt = Number(spec.lastRunAt)
        }
      }
    }
  }

  async function onEditVisualWithAi({ visual, thumbnail }) {
    if (!visual) return
    let wid = visual.savedWidgetId || ''
    if (!wid && visual.mode === 'echarts') {
      try {
        const res = await api.post('/api/widgets/save', {
          title: visual.title || 'AI 图表模块',
          description: visual.description || '由 AI 问答生成的交互式可视化模块',
          category: visual.category || 'ai',
          renderer: 'echarts',
          spec: visualEchartsSpec(visual),
          thumbnail: thumbnail || '',
          defaultW: 12,
          defaultH: 10,
        })
        if (res && res.ok && res.item) {
          wid = res.item.id
          visual.savedWidgetId = wid
          await loadCustomWidgets()
        }
      } catch (e) { /* ignore */ }
    }
    const title = visual.title || '当前图表'
    const refTag = wid ? `(widget_id: ${wid})` : ''
    ctx.question.value = `请原地改造模块「${title}」${refTag}：`
    ctx.tab.value = 'ask'
    nextTick(() => {
      const inp = document.querySelector('.composer textarea, textarea.composer-input, .chat-input textarea')
      if (inp && typeof inp.focus === 'function') inp.focus()
    })
  }

  function onChatVisualUpdated({ visual, item }) {
    if (item && item.id) {
      applyWidgetUpdateInPlace(item)
    }
  }

  function onAskAiFromWidget(promptText) {
    ctx.question.value = promptText || ''
    ctx.tab.value = 'ask'
    nextTick(() => {
      const inp = document.querySelector('.composer textarea, textarea.composer-input, .chat-input textarea')
      if (inp && typeof inp.focus === 'function') inp.focus()
    })
  }

  function jumpToConnectorSettings(cid) {
    ctx.tab.value = 'settings'
    ctx.settingsSection.value = 'api'
    if (cid) ctx.settingsApiId.value = cid
  }

  const sectorBreadthMeta = computed(() => {
    const arr = (ctx.marketSectors && ctx.marketSectors.value) || []
    if (!arr.length) return null
    let up = 0
    let down = 0
    let sum = 0
    for (let i = 0; i < arr.length; i++) {
      const p = Number(arr[i] && arr[i].pct) || 0
      if (p > 0) up++
      else if (p < 0) down++
      sum += p
    }
    const avg = sum / arr.length
    return { up, down, avg, avgTxt: `${avg >= 0 ? '+' : ''}${avg.toFixed(2)}%` }
  })

  function getCustomCardMeta(w) {
    if (!w || w.type !== 'custom_echarts') return null
    const cfg = w.config || {}
    let opt = cfg.option
    if ((!opt || !opt._card) && cfg.customWidgetId) {
      const rec = (customWidgets.value || []).find((x) => x.id === cfg.customWidgetId)
      if (rec && rec.spec && rec.spec.option) opt = rec.spec.option
    }
    const card = (opt && typeof opt === 'object' && opt._card && typeof opt._card === 'object') ? opt._card : null
    if (!card) return null
    const kpi = card.kpi != null ? String(card.kpi).trim() : ''
    const delta = card.delta != null ? String(card.delta).trim() : ''
    const note = card.note != null ? String(card.note).trim() : ''
    if (!kpi && !delta && !note) return null
    const isUp = delta.startsWith('+') || card.trend === 'up'
    const isDown = delta.startsWith('-') || card.trend === 'down'
    return { kpi, delta, note, isUp, isDown }
  }

  function klineIntervalMenuItems(cur) {
    return ['5m', '15m', '60m', '1d', '1w', '1M'].map((iv) => ({
      key: iv,
      label: iv === '1M' ? '月线 (1M)' : iv.toUpperCase(),
      active: cur === iv,
    }))
  }

  function klineIndicatorMenuItems(w) {
    const c = (w && w.config) || {}
    const onMa = c.showMa !== false
    const onBoll = !!c.showBoll
    const onVol = c.showVol !== false
    const onMarkers = c.showMarkers !== false
    return [
      { key: 'showMa', label: `${onMa ? '✓ ' : '　 '}均线 (MA)`, active: onMa },
      { key: 'showBoll', label: `${onBoll ? '✓ ' : '　 '}布林带 (BOLL)`, active: onBoll },
      { key: 'showVol', label: `${onVol ? '✓ ' : '　 '}成交量 (VOL)`, active: onVol },
      { key: 'showMarkers', label: `${onMarkers ? '✓ ' : '　 '}事件标记`, active: onMarkers },
    ]
  }

  function onToggleKlineIndicator(scope, w, key) {
    if (!w || !key) return
    const c = w.config || {}
    if (key === 'showMa') onUpdateWidgetConfig(scope, w.id, { showMa: c.showMa === false })
    else if (key === 'showBoll') onUpdateWidgetConfig(scope, w.id, { showBoll: !c.showBoll })
    else if (key === 'showVol') onUpdateWidgetConfig(scope, w.id, { showVol: c.showVol === false })
    else if (key === 'showMarkers') onUpdateWidgetConfig(scope, w.id, { showMarkers: c.showMarkers === false })
  }

  function liveWireFilterItems(w) {
    const curLang = ctx.liveWireLang ? ctx.liveWireLang(w) : 'all'
    const curSent = (w && w.config && w.config.sentiment) || 'all'
    const langs = [
      { id: 'all', l: '全部语种' },
      { id: 'zh', l: '仅中文' },
      { id: 'en', l: '仅英文' },
      { id: 'ru', l: '仅俄文' },
      { id: 'ja', l: '仅日文' },
    ]
    const sents = [
      { id: 'all', l: '全部情绪' },
      { id: 'bullish', l: '仅利多' },
      { id: 'bearish', l: '仅利空' },
    ]
    return [
      ...langs.map((x) => ({ key: 'lang:' + x.id, label: `${curLang === x.id ? '✓ ' : '　 '}${x.l}`, active: curLang === x.id })),
      { type: 'divider' },
      ...sents.map((x) => ({ key: 'sent:' + x.id, label: `${curSent === x.id ? '✓ ' : '　 '}${x.l}`, active: curSent === x.id })),
    ]
  }

  function onLiveWireFilter(scope, w, key) {
    if (!w || !key) return
    if (key.startsWith('lang:') && ctx.setLiveWireLang) {
      ctx.setLiveWireLang(scope, w, key.slice(5))
    } else if (key.startsWith('sent:')) {
      onUpdateWidgetConfig(scope, w.id, { sentiment: key.slice(5) })
    }
  }

  function liveWireFilterLabel(w) {
    const curLang = ctx.liveWireLang ? ctx.liveWireLang(w) : 'all'
    const curSent = (w && w.config && w.config.sentiment) || 'all'
    const parts = []
    if (curLang && curLang !== 'all') {
      const m = { zh: '中', en: '英', ru: '俄', ja: '日' }
      parts.push(m[curLang] || curLang.toUpperCase())
    }
    if (curSent === 'bullish') parts.push('利多')
    else if (curSent === 'bearish') parts.push('利空')
    return parts.length ? parts.join('·') : '筛选'
  }

  const GLOBAL_BOARD_TABS = [
    { id: 'watchlist', label: '自选列表' },
    { id: 'indices', label: '全球股指' },
    { id: 'us_hk', label: '美港核心' },
    { id: 'forex', label: 'G10 外汇' },
    { id: 'commodities', label: '大宗商品' },
    { id: 'etf_bonds', label: '债与 ETF' },
    { id: 'crypto', label: '加密资产' },
    { id: 'cn_logistics', label: 'A 股核心' },
    { type: 'divider' },
    { id: 'movers_gainers', label: '异动 · 领涨' },
    { id: 'movers_losers', label: '异动 · 领跌' },
    { id: 'movers_active', label: '异动 · 活跃' },
  ]

  function globalBoardMenuItems(w) {
    const cur = (w && w.config && w.config.board) || 'indices'
    return GLOBAL_BOARD_TABS.map((t) => (
      t.type === 'divider'
        ? { type: 'divider' }
        : { key: t.id, label: `${cur === t.id ? '✓ ' : '　 '}${t.label}`, active: cur === t.id }
    ))
  }

  function globalBoardTabLabel(w) {
    const cur = (w && w.config && w.config.board) || 'indices'
    const hit = GLOBAL_BOARD_TABS.find((t) => t.id === cur)
    return (hit && hit.label) || '全球股指'
  }

  function globalBoardItems(w) {
    const cur = (w && w.config && w.config.board) || 'indices'
    if (cur === 'watchlist') return (ctx.marketOverview && ctx.marketOverview.watchlist) || []
    if (cur === 'movers_gainers' || cur === 'movers_losers' || cur === 'movers_active') {
      return marketMoverItems(cur)
    }
    return marketPanelItems({ type: 'panel_' + cur, config: { panelId: cur } })
  }

  function rebasedGroupMenuItems(w) {
    const cur = (w && w.config && w.config.group) || (w && w.config && w.config.secids ? 'custom' : 'global_idx')
    return [
      ...REBASED_GROUPS.map((g) => ({ key: g.id, label: `${cur === g.id ? '✓ ' : '　 '}${g.label}`, active: cur === g.id })),
      { type: 'divider' },
      { key: 'custom', label: `${cur === 'custom' ? '✓ ' : '　 '}自定义标的`, active: cur === 'custom' },
    ]
  }

  function rebasedGroupLabel(w) {
    const cur = (w && w.config && w.config.group) || (w && w.config && w.config.secids ? 'custom' : 'global_idx')
    if (cur === 'custom') return '自定义'
    const hit = REBASED_GROUPS.find((g) => g.id === cur)
    return (hit && hit.label) || '全球指数'
  }

  function formulaPresetMenuItems(w) {
    const cur = (w && w.config && w.config.preset) || 'gold_oil'
    return [
      ...FORMULA_PRESETS.map((p) => ({ key: p.id, label: `${cur === p.id ? '✓ ' : '　 '}${p.label}`, active: cur === p.id })),
      { type: 'divider' },
      { key: 'custom', label: `${cur === 'custom' ? '✓ ' : '　 '}自定义比价`, active: cur === 'custom' },
    ]
  }

  function formulaPresetLabel(w) {
    const cur = (w && w.config && w.config.preset) || 'gold_oil'
    if (cur === 'custom') return '自定义'
    const hit = FORMULA_PRESETS.find((p) => p.id === cur)
    return (hit && hit.label) || '金油比'
  }

  function econCalendarFiltered(w) {
    const filter = (w && w.config && w.config.calFilter) || 'macro'
    const raw = (ctx.econCalendar && ctx.econCalendar.events) || []
    const nowSec = Math.floor(Date.now() / 1000) - 7200
    const list = raw.filter((ev) => {
      if (!ev) return false
      if (filter === 'earnings') return ev.category === 'earnings'
      if (filter === 'high') return ev.impact === 'high' && ev.category !== 'earnings'
      if (filter === 'cb') return ev.category === 'central_bank'
      // 'macro' / 'all': macro & central bank events
      return ev.category !== 'earnings'
    })
    // Prioritize upcoming & recent events
    const upcoming = list.filter((e) => (e.ts || 0) >= nowSec)
    return (upcoming.length ? upcoming : list).slice(0, 36)
  }

  const nextHighImpactCountdown = computed(() => {
    const nowSec = Math.floor((clockNow.value || Date.now()) / 1000)
    const raw = (ctx.econCalendar && ctx.econCalendar.events) || []
    const hit = raw.find((e) => e && e.impact === 'high' && (e.ts || 0) > nowSec)
    if (!hit) return ''
    const diff = hit.ts - nowSec
    if (diff < 3600) return `${hit.country} · ${Math.max(1, Math.round(diff / 60))}m`
    if (diff < 86400) return `${hit.country} · ${Math.floor(diff / 3600)}h${Math.floor((diff % 3600) / 60)}m`
    return `${hit.country} · ${Math.floor(diff / 86400)}d`
  })

  function fmtCalTime(ts) {
    if (!ts) return '-'
    const d = new Date(ts * 1000)
    const mm = String(d.getMonth() + 1).padStart(2, '0')
    const dd = String(d.getDate()).padStart(2, '0')
    const hh = String(d.getHours()).padStart(2, '0')
    const mi = String(d.getMinutes()).padStart(2, '0')
    return `${mm}-${dd} ${hh}:${mi}`
  }

  function fmtMcap(v) {
    const n = Number(v)
    if (!Number.isFinite(n) || n <= 0) return '-'
    if (n >= 1e12) return (n / 1e12).toFixed(2) + 'T'
    if (n >= 1e9) return (n / 1e9).toFixed(1) + 'B'
    if (n >= 1e6) return (n / 1e6).toFixed(1) + 'M'
    return n.toLocaleString()
  }

  function week52PosPct(f) {
    if (!f || f.price == null || f.week52_low == null || f.week52_high == null) return null
    const lo = Number(f.week52_low)
    const hi = Number(f.week52_high)
    const px = Number(f.price)
    if (!Number.isFinite(lo) || !Number.isFinite(hi) || hi <= lo) return null
    return Math.max(0, Math.min(100, Math.round(((px - lo) / (hi - lo)) * 100)))
  }

  function widgetHeadMenuItems(scope, w) {
    if (!w) return []
    const items = []
    const t = w.type || ''
    const isLocked = scope === 'markets' ? !!(marketLayout.value && marketLayout.value.locked) : !!(dashboardLayout.value && dashboardLayout.value.locked)
    const canRefresh = (
      t === 'watchlist_slot' || t === 'sector_heatmap' || t === 'macro_curve'
      || t === 'geo_odds' || t === 'desk_note' || t === 'entity_pulse' || t.startsWith('movers_')
      || t === 'global_market_board' || t === 'econ_calendar' || t === 'vol_credit_regime'
      || t === 'security_fundamentals' || t === 'portfolio_monitor'
    )
    const canAi = (
      t === 'watchlist_slot' || t === 'kline_main' || t === 'macro_curve'
      || t === 'geo_odds' || t === 'desk_note' || t === 'style_factor' || t === 'custom_echarts'
      || t === 'rebased_compare' || t === 'formula_spread'
      || t === 'vol_credit_regime' || t === 'econ_calendar' || t === 'security_fundamentals' || t === 'portfolio_monitor'
    )
    if (canRefresh) items.push({ key: 'refresh', label: '刷新数据' })
    if (canAi) items.push({ key: 'ai', label: t === 'portfolio_monitor' ? 'AI 持仓压力测试' : 'AI 研判' })
    if (t === 'watchlist_slot') items.push({ key: 'open_markets', label: '进入行情页' })
    if (t === 'live_wire') items.push({ key: 'open_news', label: '打开快讯流' })
    if (t === 'connector_hub') {
      items.push({ key: 'connectors', label: '连接器设置' })
    } else {
      items.push({ key: 'config', label: '模块设置' })
    }
    if (!isLocked) {
      if (items.length) items.push({ type: 'divider' })
      items.push({ key: 'remove', label: '移除模块', danger: true })
    }
    return items
  }

  function onWidgetHeadMenu(ev, scope, w) {
    const key = ev && ev.key
    if (!key || !w) return
    const t = w.type || ''
    if (key === 'refresh') {
      if (t === 'watchlist_slot') ctx.refreshPanel('wl_' + w.id, () => ctx.refreshDashWatchlistPanel(w), { successText: '已刷新' })
      else if (t === 'sector_heatmap') ctx.refreshPanel(scope === 'markets' ? 'mkt_sector_heatmap' : 'sector_heatmap', () => ctx.loadMarketSectors(true), { successText: '已刷新' })
      else if (t === 'macro_curve') ctx.refreshPanel(scope === 'markets' ? 'mkt_macro_curve' : 'macro_curve', () => ctx.loadMacroData(true), { successText: '已刷新' })
      else if (t === 'geo_odds') ctx.refreshPanel(scope === 'markets' ? 'mkt_geo_odds' : 'geo_odds', () => ctx.loadGeoData(true), { successText: '已刷新' })
      else if (t === 'desk_note') ctx.loadNewsBrief(true)
      else if (t === 'entity_pulse') ctx.refreshEntityPulse()
      else if (t === 'global_market_board') { ctx.loadMarketOverview(true); ctx.loadMarketMovers(true) }
      else if (t === 'econ_calendar') ctx.loadEconCalendar(true)
      else if (t === 'vol_credit_regime') ctx.loadVolRegime(true)
      else if (t === 'security_fundamentals') ctx.loadSecFundamentals(ctx.secFundamentalsSecid.value, true)
      else if (t === 'portfolio_monitor') ctx.loadPortfolio()
      else if (t.startsWith('movers_')) ctx.refreshPanel(t, () => ctx.loadMarketMovers(true), { successText: '已刷新' })
    } else if (key === 'ai') {
      if (t === 'watchlist_slot') ctx.askAiAboutSymbol(ctx.getDashKlineData(w) || ctx.getDashWlSelected(w))
      else if (t === 'kline_main') ctx.askAiAboutSymbol(ctx.getMktKlineData(w) || { secid: (w.config && w.config.secid) || ctx.mktSelectedSecid.value, name: (w.config && w.config.secidName) || ctx.mktSelectedName.value })
      else if (t === 'macro_curve') ctx.askAiMacro()
      else if (t === 'geo_odds') ctx.askAiGeo()
      else if (t === 'desk_note') onAskAiFromWidget('请基于最新 24 小时全球情报简报，提炼今日最核心的 3 条交易主线与潜在黑天鹅风控点')
      else if (t === 'vol_credit_regime') onAskAiFromWidget(`请基于当前全球波动率与信用体制（评分 ${ctx.volRegime.regime_score} · ${ctx.volRegime.regime_label}，VIX/MOVE/HY OAS/DXY/SOFR），研判当前跨资产风险偏好与防御/进攻配置建议`)
      else if (t === 'econ_calendar') onAskAiFromWidget('请梳理未来一周全球最重磅的宏观数据与央行议息日程（CPI/非农/FOMC/ECB/BoJ），给出市场一致预期与超预期情景下的资产交易路径')
      else if (t === 'security_fundamentals') {
        const f = ctx.secFundamentals && ctx.secFundamentals.value
        onAskAiFromWidget(`请对「${(f && (f.name || f.symbol)) || '当前标的'}」做机构级基本面与估值拆解（PE/PB/EV-EBITDA/ROE/营收增速与潜在催化剂）`)
      }
      else if (t === 'portfolio_monitor') ctx.askAiPortfolioStressTest()
      else if (t === 'style_factor') onAskAiFromWidget('请结合当前市场风格轮动（5日/20日/60日领跑与落后风格）分析风格切换趋势与配置建议')
      else if (t === 'rebased_compare') onAskAiFromWidget(`请基于跨资产收益对比「${rebasedGroupLabel(w)}」（近 ${(w.config && w.config.rebasedLimit) || 90} 日），分析当前资产强弱分化驱动与后续轮动信号`)
      else if (t === 'formula_spread') onAskAiFromWidget(`请基于比价与价差指标「${formulaPresetLabel(w)}」的历史分位与 Z-Score 偏离，分析背后宏观含义与均值回归交易机会`)
      else if (t === 'custom_echarts') onAskAiFromWidget(`请基于图表「${displayWidgetTitle(w)}」做深度拆解与后续策略推演`)
    } else if (key === 'open_markets') {
      ctx.openDashboardMarketsPage()
    } else if (key === 'open_news') {
      ctx.tab.value = 'news'
    } else if (key === 'connectors') {
      jumpToConnectorSettings('')
    } else if (key === 'config') {
      openWidgetConfig(scope, w)
    } else if (key === 'remove') {
      if (scope === 'markets') removeMarketWidget(w.id)
      else removeDashboardWidget(w.id)
    }
  }

  return Object.assign(ctx, {
    globalBoardMenuItems,
    globalBoardTabLabel,
    globalBoardItems,
    rebasedGroupMenuItems,
    rebasedGroupLabel,
    formulaPresetMenuItems,
    formulaPresetLabel,
    econCalendarFiltered,
    nextHighImpactCountdown,
    fmtCalTime,
    fmtMcap,
    week52PosPct,
    sectorBreadthMeta,
    getCustomCardMeta,
    klineIntervalMenuItems,
    klineIndicatorMenuItems,
    onToggleKlineIndicator,
    liveWireFilterItems,
    onLiveWireFilter,
    liveWireFilterLabel,
    widgetHeadMenuItems,
    onWidgetHeadMenu,
    marketsAlive,
    toggleTheme,
    loadCustomWidgets,
    loadDashboardLayout,
    applyWidgetUpdateInPlace,
    customWidgets,
    activeWorkspaceObj,
    displayWidgetTitle,
    isSelfHostedWidget,
    onUpdateWidgetConfig,
    activeDashboardWidgets,
    newsAlive,
    dashboardAlive,
    loadMarketLayout,
    backtestAlive,
    onThemeSelect,
    onLanguageSelect,
    terminalClock,
    localTzLabel,
    marketHours,
    dashboardLayout,
    dashCustomizeOpen,
    dashCompact,
    dashPulseOpen,
    dashTickerMode,
    dashMaximizedId,
    dashPulseWidth,
    dashWatchlistWidth,
    editingWsKey,
    editingWsName,
    startWsRename,
    commitWsRename,
    cancelWsRename,
    deleteDashboardWorkspaceById,
    deleteMarketWorkspaceById,
    removeDashboardWidget,
    removeMarketWidget,
    missingDashboardWidgets,
    readyConnectorCount,
    widgetMeta,
    addDashboardWidget,
    saveDashboardLayout,
    saveDashboardLayoutDebounced,
    switchDashboardWorkspace,
    toggleDashboardLock,
    createDashboardWorkspace,
    duplicateDashboardWorkspace,
    deleteDashboardWorkspace,
    compactWorkspaceWidgets,
    resolveWidgetOverlap,
    moveDashboardWidget,
    resetDashboardLayout,
    jumpToConnectorSettings,
    marketLayout,
    mktCustomizeOpen,
    mktCompact,
    mktMaximizedId,
    mktDetailWidth,
    mktDetailChartHeight,
    activeMarketWorkspaceObj,
    activeMarketWidgets,
    missingMarketWidgets,
    mktWidgetMeta,
    marketPanelItems,
    marketMoverItems,
    addMarketWidget,
    saveMarketLayout,
    saveMarketLayoutDebounced,
    switchMarketWorkspace,
    toggleMarketLock,
    createMarketWorkspace,
    duplicateMarketWorkspace,
    deleteMarketWorkspace,
    resetMarketLayout,
    widgetGalleryOpen,
    widgetGalleryScope,
    isQuantWidgetType,
    openWidgetGallery,
    onAddBuiltinFromGallery,
    onAddCustomFromGallery,
    widgetCfgOpen,
    widgetCfgScope,
    widgetCfgTarget,
    openWidgetConfig,
    onPatchWidgetFromDrawer,
    onSaveWidgetAsCustom,
    onSaveCustomFromStudio,
    onDeleteCustomWidget,
    onUpdateCustomThumb,
    onSaveVisualToLibrary,
    onUnsaveVisualFromLibrary,
    onPinVisualToDashboard,
    onUnpinVisualFromDashboard,
    onOpenVisualSettings,
    onCreateTopicBoard,
    onAskAiFromWidget,
    onEditVisualWithAi,
    onChatVisualUpdated,
  })
}
