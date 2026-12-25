import { reactive, ref, shallowRef, computed, onBeforeUnmount } from 'vue/dist/vue.esm-bundler.js'
import { api } from '../core/api.js'
import { auiMessage as message } from '../aui_components.js'
import { clipUndoLabel, pushUndoToast, postKeepalive } from '../undo_toast.js'

export function useMarket(ctx) {
  const marketOverview = reactive({ ribbon: [], panels: [], watchlist: [], stats: {} })

  const marketLoading = ref(false)

  const marketSectors = shallowRef([])

  const sectorsLoading = ref(false)

  const sectorRegion = ref('cn') // cn | us | global

  const marketSectorsMeta = reactive({ source: '', is_live: false, trade_date: '', quote_time: '', taxonomy: '', region: 'cn' })

  let sectorReqSeq = 0

  const marketMovers = reactive({ gainers: [], losers: [], active: [] })

  const macroData = reactive({ treasury: { date: '', rates: [] }, fx: { date: '', rates: {} }, cbr: { date: '', items: {} }, fred: [] })

  const geoData = reactive({ events: [], chokepoints: [] })

  const econCalendar = reactive({ events: [], source: '', updated_at: 0, loading: false })

  const volRegime = reactive({
    regime_score: 50,
    regime_label: '中性震荡 (Neutral)',
    regime_label_en: 'Neutral',
    regime_tone: 'neutral',
    metrics: [],
    source: '',
    updated_at: 0,
    loading: false,
  })

  const secFundamentals = ref(null)
  const secFundamentalsLoading = ref(false)
  const secFundamentalsSecid = ref('')

  const portfolioBaseCcy = ref('USD')
  const portfolioData = reactive({
    base_currency: 'USD',
    summary: { total_value: 0, total_cost: 0, total_pnl: 0, total_pnl_pct: 0, day_pnl: 0, day_pnl_pct: 0, count: 0 },
    positions: [],
    asset_exposure: [],
    currency_exposure: [],
    loading: false,
    updated_at: 0,
  })
  const portfolioEditorOpen = ref(false)
  const portfolioForm = reactive({
    id: '',
    secid: '',
    symbol: '',
    name: '',
    asset_class: 'equity',
    currency: 'USD',
    quantity: 100,
    avg_cost: 0,
    notes: '',
  })

  const terminalBusState = reactive({
    connected: false,
    openMarkets: [],
    lastSyncAt: 0,
    topicTs: {},
  })
  let _sseSource = null
  let _sseReconnectTimer = 0
  let _intradayKlineTimer = 0
  let _intradaySyncRunning = false
  const _terminalEventListeners = new Set()

  function subscribeTerminalEvent(fn) {
    if (typeof fn !== 'function') return () => {}
    _terminalEventListeners.add(fn)
    return () => { _terminalEventListeners.delete(fn) }
  }

  function _emitTerminalEvent(topic, data) {
    for (const fn of _terminalEventListeners) {
      try { fn(topic, data) } catch (_e) { /* ignore listener error */ }
    }
  }

  function isIntradayInterval(iv) {
    return iv === '5m' || iv === '15m' || iv === '30m' || iv === '60m'
  }

  const geoExpandedIds = reactive({})

  function toggleGeoExpand(id) {
    geoExpandedIds[id] = !geoExpandedIds[id]
  }

  const chartOpts = reactive({ ma: true, vol: true, markers: true })

  const dashWlSelected = ref({ secid: '1.000001', symbol: '000001.SH', name: '上证指数' })

  const dashWlInterval = ref('1d')

  const dashKlineData = ref(null)
  const dashKlineLoading = ref(false)
  const mktKlineLoading = ref(false)
  const widgetKlineLoading = reactive({})

  // Client-side LRU K-line cache for instant 0ms symbol switching + inflight deduplication
  const _klineClientCache = new Map()
  const _klineInflight = new Map()
  const _KLINE_CACHE_MAX = 64
  let _dashKlineReqSeq = 0
  let _mktKlineReqSeq = 0
  let _hoverPrefetchTimer = 0
  let _watchlistWarmed = false

  function _klineCacheKey(secid, interval) {
    return `${String(secid || '').trim()}|${String(interval || '1d').trim()}`
  }

  function _getKlineCache(secid, interval) {
    const k = _klineCacheKey(secid, interval)
    const entry = _klineClientCache.get(k)
    if (!entry) return null
    // Refresh LRU order
    _klineClientCache.delete(k)
    _klineClientCache.set(k, entry)
    return entry
  }

  function _putKlineCache(secid, interval, data) {
    if (!secid || !data || !data.ok) return
    const k = _klineCacheKey(secid, interval || data.interval || '1d')
    _klineClientCache.delete(k)
    _klineClientCache.set(k, { data, fetchedAt: Date.now() })
    if (_klineClientCache.size > _KLINE_CACHE_MAX) {
      const oldest = _klineClientCache.keys().next().value
      if (oldest) _klineClientCache.delete(oldest)
    }
  }

  function _isKlineCacheFresh(entry, interval) {
    if (!entry) return false
    const ttlMs = isIntradayInterval(interval) ? 45000 : 120000
    return (Date.now() - entry.fetchedAt) < ttlMs && !(entry.data && entry.data._stale)
  }

  async function _fetchKlineDedup(secid, interval, limit, name, force, includeNews = true) {
    const iv = interval || '1d'
    const key = _klineCacheKey(secid, iv)
    if (!force && _klineInflight.has(key)) {
      return _klineInflight.get(key)
    }
    const qs = new URLSearchParams({
      secid,
      interval: iv,
      limit: String(limit || 140),
      name: name || '',
    })
    if (force) qs.set('force', '1')
    if (!includeNews) qs.set('include_news', '0')
    const p = api.get('/api/market/kline?' + qs.toString())
      .then((res) => {
        if (res && res.ok) _putKlineCache(secid, iv, res)
        return res
      })
      .finally(() => {
        if (_klineInflight.get(key) === p) _klineInflight.delete(key)
      })
    _klineInflight.set(key, p)
    return p
  }

  function prefetchKlineSymbol(it, intervalOverride) {
    if (!it || !it.secid) return
    const iv = intervalOverride || (ctx.dashMarketsMode && ctx.dashMarketsMode.value ? mktInterval.value : dashWlInterval.value) || '1d'
    const cached = _getKlineCache(it.secid, iv)
    if (cached && _isKlineCacheFresh(cached, iv)) return
    clearTimeout(_hoverPrefetchTimer)
    _hoverPrefetchTimer = setTimeout(() => {
      if (typeof document !== 'undefined' && document.hidden) return
      _fetchKlineDedup(it.secid, iv, 140, it.name || '', false, false).catch(() => {})
    }, 140)
  }

  async function _warmTopWatchlistKlines(list) {
    if (_watchlistWarmed || !Array.isArray(list) || !list.length) return
    _watchlistWarmed = true
    const iv = dashWlInterval.value || '1d'
    const top = list.slice(0, 5)
    for (let i = 0; i < top.length; i++) {
      if (typeof document !== 'undefined' && document.hidden) break
      const it = top[i]
      if (!it || !it.secid) continue
      const cached = _getKlineCache(it.secid, iv)
      if (!cached || !_isKlineCacheFresh(cached, iv)) {
        try {
          await _fetchKlineDedup(it.secid, iv, 140, it.name || '', false, false)
        } catch (_e) { /* ignore */ }
        if (i < top.length - 1) {
          await new Promise((r) => setTimeout(r, 450))
        }
      }
    }
  }

  const mktView = ref('panels')

  const mktInterval = ref('1d')

  const mktDetailOpen = ref(true)

  const mktSelectedSecid = ref('1.000001')

  const mktSelectedSymbol = ref('000001.SH')

  const mktSelectedName = ref('上证指数')

  const mktKlineData = ref(null)

  const mktSearchQuery = ref('')

  const mktSearchHits = ref([])

  const mktSearchOpen = ref(false)

  const mktProxyTesting = ref(false)

  let mktSearchTimer = 0

  let marketBooted = false

  async function testMarketProxy() {
    mktProxyTesting.value = true
    try {
      const res = await api.post('/api/market/test_proxy', { proxy: ctx.cfg.market_proxy || '' })
      if (res && res.ok) {
        message.success(`YahooFinance 连通 (${res.proxy}, NVDA=${res.price}, ${res.ms}ms)`)
      } else {
        message.error(`代理测试失败 (${(res && res.proxy) || 'direct'}): ${(res && res.error) || '未知错误'}`)
      }
    } catch (e) {
      message.error(String(e))
    } finally {
      mktProxyTesting.value = false
    }
  }

  function fmtPrice(v) {
    if (v === null || v === undefined || v === '') return '-'
    const n = Number(v)
    if (!Number.isFinite(n)) return '-'
    if (Math.abs(n) >= 1000) return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    if (Math.abs(n) >= 10) return n.toFixed(2)
    return n.toFixed(4).replace(/0+$/, '').replace(/\.$/, '') || '0'
  }

  function fmtPct(v) {
    if (v === null || v === undefined || v === '') return '-'
    const n = Number(v)
    if (!Number.isFinite(n)) return '-'
    return (n >= 0 ? '+' : '') + n.toFixed(2) + '%'
  }

  function fmtCompact(v) {
    const n = Number(v)
    if (!Number.isFinite(n) || n === 0) return '0'
    if (Math.abs(n) >= 1e8) return (n / 1e8).toFixed(2) + 'B'
    if (Math.abs(n) >= 1e6) return (n / 1e6).toFixed(2) + 'M'
    if (Math.abs(n) >= 1e3) return (n / 1e3).toFixed(1) + 'K'
    return String(Math.round(n))
  }

  const macroFxGrid = computed(() => {
    const fx = (macroData.fx && macroData.fx.rates) || {}
    const cbr = (macroData.cbr && macroData.cbr.items) || {}
    const out = []
    if (fx.CNY) out.push({ pair: 'USD/CNY', val: Number(fx.CNY).toFixed(4) })
    if (cbr['CBR.USDRUB']) out.push({ pair: 'USD/RUB', val: cbr['CBR.USDRUB'].price })
    if (cbr['CBR.CNYRUB']) out.push({ pair: 'CNY/RUB', val: cbr['CBR.CNYRUB'].price })
    if (fx.EUR) out.push({ pair: 'EUR/USD', val: (1 / Number(fx.EUR)).toFixed(4) })
    if (fx.JPY) out.push({ pair: 'USD/JPY', val: Number(fx.JPY).toFixed(2) })
    if (fx.GBP) out.push({ pair: 'GBP/USD', val: (1 / Number(fx.GBP)).toFixed(4) })
    for (const f of (macroData.fred || []).slice(0, 3)) {
      out.push({ pair: f.label, val: f.value })
    }
    return out.slice(0, 6)
  })

  const macroSpreadSummary = computed(() => {
    const rates = (macroData.treasury && macroData.treasury.rates) || []
    if (!rates.length) return null
    const findRate = (re) => {
      const hit = rates.find((r) => re.test(String(r.label || '') + ' ' + String(r.tenor || '')))
      return hit && hit.rate != null ? Number(hit.rate) : null
    }
    const r10 = findRate(/10[\s-]?Year|10Y/i)
    const r2 = findRate(/2[\s-]?Year|2Y/i)
    if (r10 == null || r2 == null) return null
    return { r10, r2, s10_2: Math.round((r10 - r2) * 100) }
  })

  function fmtTechNum(v) {
    const n = Number(v)
    if (!Number.isFinite(n)) return '-'
    const a = Math.abs(n)
    if (a >= 1000) return n.toFixed(1)
    if (a >= 10) return n.toFixed(2)
    return n.toFixed(3).replace(/\.?0+$/, '') || '0'
  }

  const mktTechSummary = computed(() => {
    const kd = mktKlineData.value
    if (!kd || !kd.indicators) return null
    const rsiArr = kd.indicators.rsi14 || []
    const macdArr = kd.indicators.macd || []
    const rsiRaw = rsiArr.length ? Number(rsiArr[rsiArr.length - 1].value) : null
    const m = macdArr.length ? macdArr[macdArr.length - 1] : null
    const histRaw = m && Number.isFinite(Number(m.hist)) ? Number(m.hist) : null
    return {
      rsi: rsiRaw != null && Number.isFinite(rsiRaw) ? rsiRaw.toFixed(1) : '-',
      rsiNum: rsiRaw,
      dif: m ? fmtTechNum(m.dif) : '-',
      dea: m ? fmtTechNum(m.dea) : '-',
      hist: histRaw != null ? ((histRaw >= 0 ? '+' : '') + fmtTechNum(histRaw)) : '-',
      histNum: histRaw != null ? histRaw : 0,
    }
  })

  async function loadMarketOverview(force) {
    marketLoading.value = true
    try {
      const res = await api.get('/api/market/overview' + (force ? '?force=1' : ''))
      if (res && res.ok) {
        marketOverview.ribbon = res.ribbon || []
        marketOverview.panels = res.panels || []
        marketOverview.watchlist = res.watchlist || []
        marketOverview.stats = res.stats || {}
        if (marketOverview.watchlist.length && !dashKlineData.value) {
          dashWlSelected.value = marketOverview.watchlist[0]
          loadDashKline(false)
        }
        if (marketOverview.watchlist.length > 1 && !_watchlistWarmed) {
          setTimeout(() => _warmTopWatchlistKlines(marketOverview.watchlist), 900)
        }
      }
    } catch (e) { /* ignore */ } finally {
      marketLoading.value = false
    }
  }

  async function loadDashKline(force) {
    const sel = dashWlSelected.value
    if (!sel || !sel.secid) return
    const iv = dashWlInterval.value || '1d'
    const seq = ++_dashKlineReqSeq
    const cached = !force ? _getKlineCache(sel.secid, iv) : null
    if (cached) {
      dashKlineData.value = cached.data
      dashKlineLoading.value = false
      if (_isKlineCacheFresh(cached, iv)) return
    } else {
      dashKlineLoading.value = true
    }
    try {
      const res = await _fetchKlineDedup(sel.secid, iv, 120, sel.name || '', !!force, true)
      if (res && res.ok && seq === _dashKlineReqSeq) {
        dashKlineData.value = res
      }
    } catch (e) { /* ignore */ } finally {
      if (seq === _dashKlineReqSeq) dashKlineLoading.value = false
    }
  }

  async function loadMarketKline(secid, force) {
    const sid = secid || mktSelectedSecid.value
    if (!sid) return
    const iv = mktInterval.value || '1d'
    const seq = ++_mktKlineReqSeq
    const cached = !force ? _getKlineCache(sid, iv) : null
    if (cached) {
      mktKlineData.value = cached.data
      mktKlineLoading.value = false
      if (_isKlineCacheFresh(cached, iv)) return
    } else {
      mktKlineLoading.value = true
    }
    try {
      const res = await _fetchKlineDedup(sid, iv, 160, mktSelectedName.value || '', !!force, true)
      if (res && res.ok && seq === _mktKlineReqSeq) {
        mktKlineData.value = res
      }
    } catch (e) { /* ignore */ } finally {
      if (seq === _mktKlineReqSeq) mktKlineLoading.value = false
    }
  }

  async function loadMarketSectors(force, regionOverride) {
    const reg = (regionOverride || sectorRegion.value || 'cn').toLowerCase()
    if (regionOverride && sectorRegion.value !== reg) sectorRegion.value = reg
    const seq = ++sectorReqSeq
    sectorsLoading.value = true
    try {
      const qs = `limit=36&region=${encodeURIComponent(reg)}` + (force ? '&force=1' : '')
      const res = await api.get('/api/market/sectors?' + qs)
      if (seq !== sectorReqSeq) return
      if (res && res.ok) {
        marketSectors.value = res.items || []
        marketSectorsMeta.source = res.source || ''
        marketSectorsMeta.is_live = Boolean(res.is_live)
        marketSectorsMeta.trade_date = res.trade_date || ''
        marketSectorsMeta.quote_time = res.quote_time || ''
        marketSectorsMeta.taxonomy = res.taxonomy || ''
        marketSectorsMeta.region = res.region || reg
      }
    } catch (e) { /* ignore */ } finally {
      if (seq === sectorReqSeq) sectorsLoading.value = false
    }
  }

  async function loadEconCalendar(force) {
    econCalendar.loading = true
    try {
      const res = await api.get('/api/market/calendar' + (force ? '?force=1' : ''))
      if (res && res.ok) {
        econCalendar.events = res.events || []
        econCalendar.source = res.source || ''
        econCalendar.updated_at = Number(res.updated_at || (res._meta && res._meta.updated_at) || Math.floor(Date.now() / 1000))
      }
    } catch (e) { /* ignore */ } finally {
      econCalendar.loading = false
    }
  }

  async function loadVolRegime(force) {
    volRegime.loading = true
    try {
      const res = await api.get('/api/market/regime' + (force ? '?force=1' : ''))
      if (res && res.ok) {
        volRegime.regime_score = Number(res.regime_score ?? 50)
        volRegime.regime_label = res.regime_label || '中性震荡 (Neutral)'
        volRegime.regime_label_en = res.regime_label_en || 'Neutral'
        volRegime.regime_tone = res.regime_tone || 'neutral'
        volRegime.metrics = res.metrics || []
        volRegime.source = res.source || ''
        volRegime.updated_at = Number(res.updated_at || (res._meta && res._meta.updated_at) || Math.floor(Date.now() / 1000))
      }
    } catch (e) { /* ignore */ } finally {
      volRegime.loading = false
    }
  }

  async function loadSecFundamentals(secid, force) {
    const sid = String(secid || secFundamentalsSecid.value || (dashWlSelected.value && dashWlSelected.value.secid) || mktSelectedSecid.value || 'YF.NVDA').trim()
    if (!sid) return
    secFundamentalsSecid.value = sid
    secFundamentalsLoading.value = true
    try {
      const qs = new URLSearchParams({ secid: sid })
      if (force) qs.set('force', '1')
      const res = await api.get('/api/market/fundamentals?' + qs.toString())
      if (res && res.ok) secFundamentals.value = res
    } catch (e) { /* ignore */ } finally {
      secFundamentalsLoading.value = false
    }
  }

  async function loadPortfolio(baseOverride) {
    const base = String(baseOverride || portfolioBaseCcy.value || 'USD').toUpperCase()
    portfolioBaseCcy.value = base
    portfolioData.loading = true
    try {
      const res = await api.get('/api/portfolio?base=' + encodeURIComponent(base))
      if (res && res.ok) {
        portfolioData.base_currency = res.base_currency || base
        portfolioData.summary = res.summary || portfolioData.summary
        portfolioData.positions = res.positions || []
        portfolioData.asset_exposure = res.asset_exposure || []
        portfolioData.currency_exposure = res.currency_exposure || []
        portfolioData.updated_at = Number((res._meta && res._meta.updated_at) || Math.floor(Date.now() / 1000))
      }
    } catch (e) { /* ignore */ } finally {
      portfolioData.loading = false
    }
  }

  function openPortfolioAdd(prefill) {
    portfolioForm.id = (prefill && prefill.id) || ''
    portfolioForm.secid = (prefill && prefill.secid) || ''
    portfolioForm.symbol = (prefill && prefill.symbol) || ''
    portfolioForm.name = (prefill && prefill.name) || ''
    portfolioForm.asset_class = (prefill && prefill.asset_class) || 'equity'
    portfolioForm.currency = (prefill && prefill.currency) || 'USD'
    portfolioForm.quantity = prefill && prefill.quantity != null ? Number(prefill.quantity) : 100
    portfolioForm.avg_cost = prefill && prefill.avg_cost != null ? Number(prefill.avg_cost) : Number((prefill && prefill.price) || 0)
    portfolioForm.notes = (prefill && prefill.notes) || ''
    portfolioEditorOpen.value = true
  }

  async function savePortfolioPosition() {
    if (!String(portfolioForm.symbol || portfolioForm.secid || '').trim()) {
      message.warning('请输入或选择标的')
      return
    }
    const payload = {
      action: 'upsert',
      base: portfolioBaseCcy.value,
      ...portfolioForm,
    }
    // Close modal immediately for instant feedback; sync authoritative valuation from SQLite (<10ms)
    portfolioEditorOpen.value = false
    try {
      const res = await api.post('/api/portfolio', payload)
      if (res && res.ok) {
        portfolioData.summary = res.summary || portfolioData.summary
        portfolioData.positions = res.positions || []
        portfolioData.asset_exposure = res.asset_exposure || []
        portfolioData.currency_exposure = res.currency_exposure || []
        message.success('持仓已保存')
      } else {
        message.error((res && res.error) || '保存失败')
      }
    } catch (e) {
      message.error(String(e))
    }
  }

  async function deletePortfolioPosition(pid) {
    if (!pid) return
    const prev = portfolioData.positions.slice()
    // Optimistic instant removal
    portfolioData.positions = prev.filter((p) => p.id !== pid)
    try {
      const res = await api.post('/api/portfolio', { action: 'delete', id: pid, base: portfolioBaseCcy.value })
      if (res && res.ok) {
        portfolioData.summary = res.summary || portfolioData.summary
        portfolioData.positions = res.positions || []
        portfolioData.asset_exposure = res.asset_exposure || []
        portfolioData.currency_exposure = res.currency_exposure || []
      } else {
        portfolioData.positions = prev
      }
    } catch (e) {
      portfolioData.positions = prev
    }
  }

  function askAiPortfolioStressTest() {
    const pos = portfolioData.positions || []
    if (!pos.length) {
      ctx.onAskAiFromWidget('请帮我设计一个面向全球多资产配置（美股、债、黄金、现金）的均衡组合框架，并给出关键风控阈值。')
      return
    }
    const lines = pos.slice(0, 12).map((p) => `${p.name}(${p.symbol}, ${p.asset_class}, ${p.currency}): 占比 ${p.weight}%, 盈亏 ${p.pnl_pct}%`)
    const ccyStr = (portfolioData.currency_exposure || []).map((c) => `${c.key} ${c.weight}%`).join(' / ')
    ctx.onAskAiFromWidget(
      `请对我当前多币种持仓组合（计价币种 ${portfolioData.base_currency}，总市值 ${portfolioData.summary.total_value}，币种敞口：${ccyStr}）做压力测试与风控诊断，评估利率骤升、美元走强、权益回撤 15% 情景下的脆弱点与对冲建议：\n${lines.join('\n')}`
    )
  }

  function _patchKlineWithTick(kd, tick) {
    if (!kd || !tick || !Number.isFinite(Number(tick.price))) return kd
    const px = Number(tick.price)
    const bars = Array.isArray(kd.bars) ? kd.bars : []
    if (!bars.length) return { ...kd, price: px, pct: tick.pct ?? kd.pct, chg: tick.chg ?? kd.chg }
    const last = bars[bars.length - 1]
    if (Number(last.close) === px && kd.pct === tick.pct) return kd
    const nextLast = {
      ...last,
      close: px,
      high: Math.max(Number(last.high) || px, px),
      low: Math.min(Number(last.low) || px, px),
    }
    const nextBars = bars.slice(0, -1)
    nextBars.push(nextLast)
    return {
      ...kd,
      price: px,
      pct: tick.pct != null ? tick.pct : kd.pct,
      chg: tick.chg != null ? tick.chg : kd.chg,
      bars: nextBars,
    }
  }

  function applyBarTicks(ticks) {
    if (!ticks || typeof ticks !== 'object') return
    if (dashKlineData.value && dashKlineData.value.secid && ticks[dashKlineData.value.secid]) {
      dashKlineData.value = _patchKlineWithTick(dashKlineData.value, ticks[dashKlineData.value.secid])
    }
    if (mktKlineData.value && mktKlineData.value.secid && ticks[mktKlineData.value.secid]) {
      mktKlineData.value = _patchKlineWithTick(mktKlineData.value, ticks[mktKlineData.value.secid])
    }
    for (const wid of Object.keys(widgetKlineMap)) {
      const kd = widgetKlineMap[wid]
      if (kd && kd.secid && ticks[kd.secid]) {
        widgetKlineMap[wid] = _patchKlineWithTick(kd, ticks[kd.secid])
      }
    }
    for (const [ck, entry] of _klineClientCache.entries()) {
      const kd = entry && entry.data
      if (kd && kd.secid && ticks[kd.secid]) {
        entry.data = _patchKlineWithTick(kd, ticks[kd.secid])
      }
    }
  }

  function connectTerminalStream() {
    _bindVisibilityReconnect()
    startIntradayKlineLoop()
    if (typeof EventSource === 'undefined') return
    if (_sseSource && _sseSource.readyState !== 2) return
    if (_sseSource) {
      try { _sseSource.close() } catch (_e) { /* ignore */ }
      _sseSource = null
    }
    clearTimeout(_sseReconnectTimer)
    try {
      const es = new EventSource('/api/stream/terminal')
      _sseSource = es
      es.onopen = () => {
        terminalBusState.connected = true
      }
      es.onmessage = (ev) => {
        if (!ev || !ev.data) return
        let msg = null
        try { msg = JSON.parse(ev.data) } catch (_e) { return }
        if (!msg || !msg.topic) return
        const nowSec = Number(msg.ts) || Math.floor(Date.now() / 1000)
        terminalBusState.connected = true
        terminalBusState.lastSyncAt = nowSec
        terminalBusState.topicTs[msg.topic] = nowSec
        const d = msg.data
        if (msg.topic === 'hello' && d && d.session) {
          terminalBusState.openMarkets = d.session.open_markets || []
        } else if (msg.topic === 'ping' && d) {
          terminalBusState.openMarkets = d.open_markets || []
        } else if (msg.topic === 'quotes' && d && d.ok) {
          marketOverview.ribbon = d.ribbon || marketOverview.ribbon
          marketOverview.panels = d.panels || marketOverview.panels
          marketOverview.watchlist = d.watchlist || marketOverview.watchlist
          marketOverview.stats = d.stats || marketOverview.stats
          if (d._meta && d._meta.open_markets) terminalBusState.openMarkets = d._meta.open_markets
        } else if (msg.topic === 'watchlist_quote' && d && d.secid && d.quote) {
          patchWatchlistQuote(d.secid, d.quote)
        } else if (msg.topic === 'watchlist_quotes_batch' && d && typeof d === 'object') {
          const cur = marketOverview.watchlist || []
          if (cur.length) {
            let changed = false
            const next = cur.map((w) => {
              const q = w && w.secid ? d[w.secid] : null
              if (!q || q.price == null) return w
              if (w.price === q.price && w.pct === q.pct && w.chg === q.chg) return w
              changed = true
              return {
                ...w,
                price: q.price ?? w.price,
                chg: q.chg ?? w.chg,
                pct: q.pct ?? w.pct,
              }
            })
            if (changed) marketOverview.watchlist = next
          }
        } else if (msg.topic === 'bar_ticks' && d) {
          applyBarTicks(d)
          _emitTerminalEvent('bar_ticks', d)
        } else if (msg.topic === 'live_bars' && d) {
          _emitTerminalEvent('live_bars', d)
        } else if (msg.topic === 'kline_updated' && d) {
          if (d.secid && d.interval) {
            _klineClientCache.delete(_klineCacheKey(d.secid, d.interval))
          }
          _emitTerminalEvent('kline_updated', d)
        } else if (msg.topic === 'movers' && d && d.ok) {
          marketMovers.gainers = d.gainers || []
          marketMovers.losers = d.losers || []
          marketMovers.active = d.active || []
        } else if (msg.topic === 'macro' && d && d.ok) {
          macroData.treasury = d.treasury || macroData.treasury
          macroData.fx = d.fx || macroData.fx
          macroData.cbr = d.cbr || macroData.cbr
          macroData.fred = d.fred || macroData.fred
        } else if (msg.topic === 'geo' && d && d.ok) {
          geoData.events = d.events || []
          geoData.chokepoints = d.chokepoints || []
        } else if (msg.topic === 'regime' && d && d.ok) {
          volRegime.regime_score = Number(d.regime_score ?? 50)
          volRegime.regime_label = d.regime_label || volRegime.regime_label
          volRegime.regime_label_en = d.regime_label_en || volRegime.regime_label_en
          volRegime.regime_tone = d.regime_tone || volRegime.regime_tone
          volRegime.metrics = d.metrics || []
          volRegime.source = d.source || volRegime.source
          volRegime.updated_at = Number(d.updated_at || nowSec)
        } else if (msg.topic === 'calendar' && d && d.ok) {
          econCalendar.events = d.events || []
          econCalendar.source = d.source || econCalendar.source
          econCalendar.updated_at = Number(d.updated_at || nowSec)
        } else if (msg.topic === 'news') {
          try { ctx.loadNewsStatus() } catch (_e) { /* ignore */ }
          if (!ctx.newsSelectedItem || !ctx.newsSelectedItem.value) {
            try { ctx.loadNewsItems(true) } catch (_e) { /* ignore */ }
          }
        } else if (msg.topic === 'portfolio') {
          if (portfolioData.positions.length || portfolioEditorOpen.value) loadPortfolio()
        }
      }
      es.onerror = () => {
        terminalBusState.connected = false
        try { es.close() } catch (_e) { /* ignore */ }
        if (_sseSource === es) _sseSource = null
        clearTimeout(_sseReconnectTimer)
        const delay = (typeof document !== 'undefined' && document.hidden) ? 15000 : 3500
        _sseReconnectTimer = setTimeout(() => connectTerminalStream(), delay)
      }
    } catch (_e) { /* ignore */ }
  }

  let _visListenerBound = false
  function _onPageResume() {
    if (typeof document !== 'undefined' && document.hidden) return
    if (!_sseSource || _sseSource.readyState === 2) {
      clearTimeout(_sseReconnectTimer)
      connectTerminalStream()
    }
  }
  function _bindVisibilityReconnect() {
    if (_visListenerBound || typeof document === 'undefined') return
    _visListenerBound = true
    document.addEventListener('visibilitychange', _onPageResume)
    if (typeof window !== 'undefined') window.addEventListener('focus', _onPageResume)
  }

  async function syncVisibleIntradayKlines() {
    if (_intradaySyncRunning) return
    if (typeof document !== 'undefined' && document.hidden) return
    if (!ctx.tab || ctx.tab.value !== 'dashboard') return

    // Collect ONLY intraday (5m/15m/30m/60m) K-line targets currently visible on screen, deduplicated by secid|interval
    const groups = new Map()
    const addTarget = (secid, iv, name, applyFn) => {
      if (!secid || !isIntradayInterval(iv)) return
      const key = `${secid}|${iv}`
      let g = groups.get(key)
      if (!g) {
        g = { secid, iv, name: name || '', appliers: [] }
        groups.set(key, g)
      }
      g.appliers.push(applyFn)
    }

    const inMarkets = Boolean(ctx.dashMarketsMode && ctx.dashMarketsMode.value)
    if (!inMarkets) {
      const list = (ctx.activeDashboardWidgets && ctx.activeDashboardWidgets.value) || []
      for (const w of list) {
        if (!w || w.type !== 'watchlist_slot') continue
        const iv = getDashWlInterval(w)
        const sel = getDashWlSelected(w)
        if (!sel || !sel.secid || !isIntradayInterval(iv)) continue
        const isWidgetSpecific = Boolean(w.config && (w.config.secid || w.config.interval))
        addTarget(sel.secid, iv, sel.name, (res) => {
          if (isWidgetSpecific) widgetKlineMap[w.id] = res
          else dashKlineData.value = res
        })
      }
    } else {
      const list = (ctx.activeMarketWidgets && ctx.activeMarketWidgets.value) || []
      for (const w of list) {
        if (!w || w.type !== 'kline_main') continue
        const iv = getMktWidgetInterval(w)
        const sid = (w.config && w.config.secid) || mktSelectedSecid.value
        const nm = (w.config && w.config.secidName) || mktSelectedName.value
        if (!sid || !isIntradayInterval(iv)) continue
        const isWidgetSpecific = Boolean(w.config && (w.config.secid || w.config.interval))
        addTarget(sid, iv, nm, (res) => {
          if (isWidgetSpecific) widgetKlineMap[w.id] = res
          else mktKlineData.value = res
        })
      }
      if (mktDetailOpen.value && mktSelectedSecid.value && isIntradayInterval(mktInterval.value)) {
        addTarget(mktSelectedSecid.value, mktInterval.value, mktSelectedName.value, (res) => {
          mktKlineData.value = res
        })
      }
    }

    if (!groups.size) return
    _intradaySyncRunning = true
    try {
      // Anti-rate-limit: cap at 6 unique visible intraday charts per cycle and stagger requests 350ms apart
      const targets = Array.from(groups.values()).slice(0, 6)
      for (let i = 0; i < targets.length; i++) {
        if (typeof document !== 'undefined' && document.hidden) break
        const t = targets[i]
        try {
          const qs = new URLSearchParams({
            secid: t.secid,
            interval: t.iv,
            limit: '140',
            name: t.name || '',
          })
          const res = await api.get('/api/market/kline?' + qs.toString())
          if (res && res.ok) {
            for (const apply of t.appliers) apply(res)
          }
        } catch (_e) { /* ignore single symbol error */ }
        if (i < targets.length - 1) {
          await new Promise((r) => setTimeout(r, 350))
        }
      }
    } finally {
      _intradaySyncRunning = false
    }
  }

  function startIntradayKlineLoop() {
    if (_intradayKlineTimer) return
    _intradayKlineTimer = setInterval(syncVisibleIntradayKlines, 50000)
  }

  function stopIntradayKlineLoop() {
    if (_intradayKlineTimer) {
      clearInterval(_intradayKlineTimer)
      _intradayKlineTimer = 0
    }
  }

  function disconnectTerminalStream() {
    clearTimeout(_sseReconnectTimer)
    stopIntradayKlineLoop()
    if (_visListenerBound && typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', _onPageResume)
      if (typeof window !== 'undefined') window.removeEventListener('focus', _onPageResume)
      _visListenerBound = false
    }
    if (_sseSource) {
      try { _sseSource.close() } catch (_e) { /* ignore */ }
      _sseSource = null
    }
    terminalBusState.connected = false
  }

  onBeforeUnmount(() => disconnectTerminalStream())

  async function loadMarketMovers(force) {
    try {
      const res = await api.get('/api/market/movers?limit=15' + (force ? '&force=1' : ''))
      if (res && res.ok) {
        marketMovers.gainers = res.gainers || []
        marketMovers.losers = res.losers || []
        marketMovers.active = res.active || []
      }
    } catch (e) { /* ignore */ }
  }

  async function loadMacroData(force) {
    try {
      const res = await api.get('/api/market/macro' + (force ? '?force=1' : ''))
      if (res && res.ok) {
        macroData.treasury = res.treasury || { date: '', rates: [] }
        macroData.fx = res.fx || { date: '', rates: {} }
        macroData.cbr = res.cbr || { date: '', items: {} }
        macroData.fred = res.fred || []
      }
    } catch (e) { /* ignore */ }
  }

  async function loadGeoData(force) {
    try {
      const res = await api.get('/api/market/geopolitics' + (force ? '?force=1' : ''))
      if (res && res.ok) {
        geoData.events = res.events || []
        geoData.chokepoints = res.chokepoints || []
      }
    } catch (e) { /* ignore */ }
  }

  function ensureMarketBoot() {
    marketBooted = true
    connectTerminalStream()
    startIntradayKlineLoop()
    ctx.runWithTtl('mkt_overview', 30000, () => loadMarketOverview(false))
    ctx.runWithTtl('mkt_sectors', 60000, () => loadMarketSectors(false))
    ctx.runWithTtl('mkt_movers', 60000, () => loadMarketMovers(false))
    ctx.runWithTtl('mkt_macro', 300000, () => loadMacroData(false))
    ctx.runWithTtl('mkt_geo', 180000, () => loadGeoData(false))
    ctx.runWithTtl('mkt_calendar', 300000, () => loadEconCalendar(false))
    ctx.runWithTtl('mkt_regime', 120000, () => loadVolRegime(false))
    ctx.runWithTtl('mkt_portfolio', 60000, () => loadPortfolio())
    ctx.runWithTtl('mkt_fund_init', 300000, () => loadSecFundamentals(secFundamentalsSecid.value || 'YF.NVDA', false))
  }

  async function refreshDashboardAll() {
    await Promise.all([
      ctx.fetchNewsNow(),
      loadMarketOverview(true),
      loadDashKline(true),
      loadMarketSectors(true),
      loadMarketMovers(true),
      loadMacroData(true),
      loadGeoData(true),
      loadEconCalendar(true),
      loadVolRegime(true),
      loadPortfolio(),
    ])
  }

  async function refreshMarketAll() {
    await Promise.all([
      loadMarketOverview(true),
      loadMarketKline(mktSelectedSecid.value, true),
      loadMarketSectors(true),
      loadMarketMovers(true),
    ])
  }

  const widgetKlineMap = reactive({})

  const widgetKlineReqMap = {}

  async function loadWidgetKlineById(wid, secid, interval, name, force) {
    if (!wid || !secid) return
    const iv = interval || '1d'
    const reqKey = `${secid}|${iv}`
    if (!force && widgetKlineReqMap[wid] === reqKey && widgetKlineMap[wid]) return
    widgetKlineReqMap[wid] = reqKey
    const cached = !force ? _getKlineCache(secid, iv) : null
    if (cached) {
      widgetKlineMap[wid] = cached.data
      widgetKlineLoading[wid] = false
      if (_isKlineCacheFresh(cached, iv)) return
    } else {
      widgetKlineLoading[wid] = true
    }
    try {
      const res = await _fetchKlineDedup(secid, iv, 140, name || '', !!force, true)
      if (res && res.ok && widgetKlineReqMap[wid] === reqKey) {
        widgetKlineMap[wid] = res
      } else if (widgetKlineReqMap[wid] === reqKey && !cached) {
        delete widgetKlineReqMap[wid]
      }
    } catch (e) {
      if (widgetKlineReqMap[wid] === reqKey && !cached) delete widgetKlineReqMap[wid]
    } finally {
      if (widgetKlineReqMap[wid] === reqKey) widgetKlineLoading[wid] = false
    }
  }

  function isWidgetKlineLoading(w, scope) {
    if (w && w.id && widgetKlineLoading[w.id]) return true
    if (scope === 'markets') return mktKlineLoading.value && !mktKlineData.value
    return dashKlineLoading.value && !dashKlineData.value
  }

  function getDashWlSelected(w) {
    const cid = w && w.config && w.config.secid
    if (cid) {
      const hit = (marketOverview.watchlist || []).find((x) => x.secid === cid)
      if (hit) return hit
      return { secid: cid, symbol: (w.config && w.config.symbol) || cid, name: (w.config && w.config.secidName) || cid }
    }
    return dashWlSelected.value
  }

  function getDashWlInterval(w) {
    return (w && w.config && w.config.interval) || dashWlInterval.value || '1d'
  }

  function getDashKlineData(w) {
    if (w && w.config && (w.config.secid || w.config.interval)) {
      const sel = getDashWlSelected(w)
      const iv = getDashWlInterval(w)
      if (sel && sel.secid) {
        const reqKey = `${sel.secid}|${iv || '1d'}`
        if (widgetKlineReqMap[w.id] !== reqKey) {
          queueMicrotask(() => loadWidgetKlineById(w.id, sel.secid, iv, sel.name, false))
        }
      }
      return widgetKlineMap[w.id] || dashKlineData.value
    }
    return dashKlineData.value
  }

  function loadDashKlineFor(w, force) {
    if (w && w.config && (w.config.secid || w.config.interval)) {
      const sel = getDashWlSelected(w)
      if (sel && sel.secid) return loadWidgetKlineById(w.id, sel.secid, getDashWlInterval(w), sel.name, !!force)
      return Promise.resolve()
    }
    return loadDashKline(force)
  }

  function refreshDashWatchlistPanel(w) {
    return Promise.all([loadMarketOverview(true), loadDashKlineFor(w, true)])
  }

  function selectDashWatchItemFor(w, it) {
    if (!it || !it.secid) return
    if (w && w.id) {
      ctx.onUpdateWidgetConfig('dashboard', w.id, { secid: it.secid, symbol: it.symbol || it.secid, secidName: it.name || it.symbol || it.secid })
      loadWidgetKlineById(w.id, it.secid, getDashWlInterval(w), it.name, false)
    }
    dashWlSelected.value = it
    loadDashKline(false)
  }

  function setDashWlInterval(w, iv) {
    if (w && w.id) {
      ctx.onUpdateWidgetConfig('dashboard', w.id, { interval: iv })
      const sel = getDashWlSelected(w)
      if (sel && sel.secid) loadWidgetKlineById(w.id, sel.secid, iv, sel.name, false)
    } else {
      dashWlInterval.value = iv
      loadDashKline(false)
    }
  }

  function getMktWidgetInterval(w) {
    return (w && w.config && w.config.interval) || mktInterval.value || '1d'
  }

  function getMktKlineData(w) {
    if (w && w.config && (w.config.secid || w.config.interval)) {
      const sid = w.config.secid || mktSelectedSecid.value
      const nm = w.config.secidName || mktSelectedName.value
      const iv = getMktWidgetInterval(w)
      if (sid) {
        const reqKey = `${sid}|${iv || '1d'}`
        if (widgetKlineReqMap[w.id] !== reqKey) {
          queueMicrotask(() => loadWidgetKlineById(w.id, sid, iv, nm, false))
        }
      }
      return widgetKlineMap[w.id] || mktKlineData.value
    }
    return mktKlineData.value
  }

  function setMktWidgetSymbol(w, it) {
    if (!w || !it || !it.secid) return
    ctx.onUpdateWidgetConfig('markets', w.id, { secid: it.secid, symbol: it.symbol || it.secid, secidName: it.name || it.symbol || it.secid })
    loadWidgetKlineById(w.id, it.secid, getMktWidgetInterval(w), it.name, false)
  }

  function clearMktWidgetSymbol(w) {
    if (!w) return
    ctx.onUpdateWidgetConfig('markets', w.id, { secid: '', symbol: '', secidName: '' })
    delete widgetKlineMap[w.id]
    delete widgetKlineReqMap[w.id]
  }

  function setMktWidgetInterval(w, iv) {
    if (w && w.id) {
      ctx.onUpdateWidgetConfig('markets', w.id, { interval: iv })
      const sid = (w.config && w.config.secid) || mktSelectedSecid.value
      const nm = (w.config && w.config.secidName) || mktSelectedName.value
      if (sid) loadWidgetKlineById(w.id, sid, iv, nm, false)
    } else {
      mktInterval.value = iv
      loadMarketKline(mktSelectedSecid.value, false)
    }
  }

  function liveWireLang(w) {
    return (w && w.config && w.config.lang) || 'all'
  }

  function setLiveWireLang(scope, w, langId) {
    if (!w || !w.id) return
    ctx.onUpdateWidgetConfig(scope, w.id, { lang: langId })
    if (!ctx.newsItems.value.length) ctx.loadNewsItems(true)
  }

  function liveWireItemsFor(w) {
    const lang = liveWireLang(w)
    const sent = (w && w.config && w.config.sentiment) || 'all'
    const limit = (w && w.config && Number(w.config.limit)) || 24
    const all = ctx.newsItems.value || []
    const filtered = all.filter((x) => {
      if (lang !== 'all' && x.lang !== lang) return false
      if (sent !== 'all' && x.sentiment !== sent) return false
      return true
    })
    return filtered.slice(0, limit)
  }

  async function pinWatchlistSymbol(it) {
    if (!it || !it.secid) return
    const prevList = (marketOverview.watchlist || []).slice()
    const idx = prevList.findIndex((w) => w.secid === it.secid)
    if (idx > 0) {
      const next = prevList.slice()
      const [item] = next.splice(idx, 1)
      next.unshift(item)
      marketOverview.watchlist = next
    }
    message.success(`已置顶「${it.name || it.symbol}」`)
    try {
      const res = await api.post('/api/market/watchlist', { action: 'pin', secid: it.secid })
      if (!res || !res.ok) {
        marketOverview.watchlist = prevList
        message.error((res && res.error) || '置顶失败')
      }
    } catch (e) {
      marketOverview.watchlist = prevList
    }
  }

  function addSymbolToWatchlistAndPick(it, w) {
    if (!it || !it.secid) return
    if (!isInWatchlist(it.secid)) {
      toggleWatchlistSymbol(it)
    }
    if (w && w.type === 'watchlist_slot') {
      selectDashWatchItemFor(w, it)
    } else {
      selectMarketSymbol(it)
    }
  }

  function onDashboardQuickPickSymbol(it) {
    if (!it || !it.secid) return
    const wlWidget = ctx.activeDashboardWidgets.value.find((x) => x.type === 'watchlist_slot')
    if (wlWidget) {
      selectDashWatchItemFor(wlWidget, it)
      message.info(`已在 K 线切换到「${it.name || it.symbol}」`)
    } else {
      openMarketDetail(it)
    }
  }

  function selectDashWatchItem(it) {
    if (!it || !it.secid) return
    dashWlSelected.value = it
    loadDashKline(false)
    loadSecFundamentals(it.secid, false)
  }

  function selectMarketSymbol(it) {
    if (!it || !it.secid) return
    mktSelectedSecid.value = it.secid
    mktSelectedSymbol.value = it.symbol || it.secid
    mktSelectedName.value = it.name || it.symbol || it.secid
    mktDetailOpen.value = true
    loadMarketKline(it.secid, false)
    loadSecFundamentals(it.secid, false)
  }

  function openMarketDetail(it) {
    ctx.dashMarketsMode.value = true
    ctx.marketsAlive.value = true
    ctx.tab.value = 'dashboard'
    ctx.activateTabData('markets')
    selectMarketSymbol(it)
  }

  async function onPickKlineNewsMarker(ev) {
    if (!ev) return
    const id = ev.news_id || ev.id
    if (id) {
      ctx.tab.value = 'news'
      await ctx.selectNewsItem({ id })
    }
  }

  function onPickSector(sec) {
    if (!sec || !sec.name) return
    ctx.newsFilters.q = sec.name
    ctx.tab.value = 'news'
    ctx.runNewsSearch(true)
  }

  function onMktSearchInput() {
    clearTimeout(mktSearchTimer)
    const qs = (mktSearchQuery.value || '').trim()
    if (!qs) {
      mktSearchHits.value = []
      mktSearchOpen.value = false
      return
    }
    mktSearchTimer = setTimeout(async () => {
      try {
        const res = await api.get('/api/market/search?q=' + encodeURIComponent(qs))
        if (res && res.ok) {
          mktSearchHits.value = res.items || []
          mktSearchOpen.value = mktSearchHits.value.length > 0
        }
      } catch (e) { /* ignore */ }
    }, 220)
  }

  const watchlistSet = computed(() => new Set((marketOverview.watchlist || []).map((w) => w.secid)))
  const _wlPending = new Set()

  function isInWatchlist(secid) {
    return watchlistSet.value.has(secid)
  }

  function patchWatchlistQuote(secid, q) {
    if (!secid || !q) return
    const cur = marketOverview.watchlist || []
    const idx = cur.findIndex((w) => w.secid === secid)
    if (idx < 0) return
    const next = cur.slice()
    next[idx] = {
      ...next[idx],
      price: q.price ?? next[idx].price,
      chg: q.chg ?? next[idx].chg,
      pct: q.pct ?? next[idx].pct,
      spark: (q.spark && q.spark.length) ? q.spark : (next[idx].spark || []),
    }
    marketOverview.watchlist = next
  }

  function closeMktDetail() {
    if (!mktDetailOpen.value) return
    const label = clipUndoLabel(mktSelectedName.value || mktSelectedSymbol.value || '行情详情')
    mktDetailOpen.value = false
    pushUndoToast({
      message: `行情详情「${label}」已被关闭`,
      onUndo() {
        mktDetailOpen.value = true
      },
    })
  }

  async function toggleWatchlistSymbol(it) {
    if (!it || !it.secid) return
    if (_wlPending.has(it.secid)) return
    const remove = isInWatchlist(it.secid)
    const prevList = (marketOverview.watchlist || []).slice()
    if (remove) {
      const idx = prevList.findIndex((w) => w.secid === it.secid)
      const removed = idx >= 0 ? prevList[idx] : it
      marketOverview.watchlist = prevList.filter((w) => w.secid !== it.secid)
      const label = clipUndoLabel(removed.name || removed.symbol || it.secid)
      pushUndoToast({
        message: `自选「${label}」已被移出`,
        onUndo() {
          const cur = (marketOverview.watchlist || []).slice()
          if (cur.some((w) => w.secid === removed.secid)) return
          cur.splice(Math.min(idx >= 0 ? idx : 0, cur.length), 0, removed)
          marketOverview.watchlist = cur
        },
        async onCommit({ flush }) {
          const res = await postKeepalive('/api/market/watchlist', {
            action: 'remove',
            secid: it.secid,
            symbol: it.symbol || it.secid,
            name: it.name || it.symbol || it.secid,
          }, flush)
          if (!flush && res && !res.ok) {
            const cur = (marketOverview.watchlist || []).slice()
            if (!cur.some((w) => w.secid === removed.secid)) {
              cur.splice(Math.min(idx >= 0 ? idx : 0, cur.length), 0, removed)
              marketOverview.watchlist = cur
            }
            message.error(res.error || '自选更新失败')
          }
        },
      })
      return
    }
    let existingQuote = null
    const panels = marketOverview.panels || []
    for (let pi = 0; pi < panels.length && !existingQuote; pi++) {
      const pItems = panels[pi] && panels[pi].items
      if (!pItems) continue
      for (let ii = 0; ii < pItems.length; ii++) {
        if (pItems[ii] && pItems[ii].secid === it.secid) {
          existingQuote = pItems[ii]
          break
        }
      }
    }
    const entry = existingQuote
      ? { ...existingQuote }
      : {
          secid: it.secid,
          symbol: it.symbol || it.secid,
          name: it.name || it.symbol || it.secid,
          price: it.price ?? null,
          chg: it.chg ?? null,
          pct: it.pct ?? null,
          spark: it.spark || [],
        }
    marketOverview.watchlist = [entry, ...prevList.filter((w) => w.secid !== it.secid)]
    _wlPending.add(it.secid)
    try {
      const res = await api.post('/api/market/watchlist', {
        action: 'add',
        secid: it.secid,
        symbol: it.symbol || it.secid,
        name: it.name || it.symbol || it.secid,
      })
      if (!res || !res.ok) {
        marketOverview.watchlist = prevList
        message.error((res && res.error) || '自选更新失败')
        return
      }
      if (res.quote) {
        patchWatchlistQuote(it.secid, res.quote)
      }
    } catch (e) {
      marketOverview.watchlist = prevList
      message.error('自选更新失败')
    } finally {
      _wlPending.delete(it.secid)
    }
  }

  function askAiAboutSymbol(sym) {
    if (!sym || !sym.secid) return
    const nm = sym.name || sym.symbol || sym.secid
    ctx.question.value = `请调用 market_query（secid="${sym.secid}"）获取「${nm}」最新行情、K线与技术指标，并结合 search_news 与本地文件进行多维度研判：`
    ctx.tab.value = 'ask'
  }

  function askAiMacro() {
    ctx.question.value = '请调用 macro_query 获取当前美债利率、汇率（含USD/CNH、USD/RUB）及 FRED 指标，结合最新中/英/俄宏观新闻给出态势研判：'
    ctx.tab.value = 'ask'
  }

  function askAiGeo() {
    ctx.question.value = '请调用 macro_query(action="geopolitics") 获取地缘预测赔率与港口航运态势，结合俄/英/中新闻流与本地文件进行研判分析：'
    ctx.tab.value = 'ask'
  }

  return Object.assign(ctx, {
    ensureMarketBoot,
    marketLoading,
    loadMarketOverview,
    loadMarketSectors,
    loadMarketMovers,
    loadMacroData,
    loadGeoData,
    marketOverview,
    marketMovers,
    mktKlineData,
    loadMarketKline,
    mktSelectedSecid,
    refreshMarketAll,
    pinWatchlistSymbol,
    marketSectors,
    sectorsLoading,
    sectorRegion,
    marketSectorsMeta,
    macroData,
    geoData,
    econCalendar,
    loadEconCalendar,
    volRegime,
    loadVolRegime,
    secFundamentals,
    secFundamentalsLoading,
    secFundamentalsSecid,
    loadSecFundamentals,
    portfolioBaseCcy,
    portfolioData,
    portfolioEditorOpen,
    portfolioForm,
    loadPortfolio,
    openPortfolioAdd,
    savePortfolioPosition,
    deletePortfolioPosition,
    askAiPortfolioStressTest,
    terminalBusState,
    connectTerminalStream,
    disconnectTerminalStream,
    subscribeTerminalEvent,
    geoExpandedIds,
    toggleGeoExpand,
    macroFxGrid,
    macroSpreadSummary,
    chartOpts,
    dashWlSelected,
    dashWlInterval,
    dashKlineData,
    dashKlineLoading,
    mktKlineLoading,
    widgetKlineLoading,
    isWidgetKlineLoading,
    prefetchKlineSymbol,
    getDashWlSelected,
    getDashWlInterval,
    getDashKlineData,
    loadDashKlineFor,
    refreshDashWatchlistPanel,
    selectDashWatchItemFor,
    setDashWlInterval,
    getMktWidgetInterval,
    getMktKlineData,
    setMktWidgetSymbol,
    clearMktWidgetSymbol,
    setMktWidgetInterval,
    liveWireLang,
    setLiveWireLang,
    liveWireItemsFor,
    addSymbolToWatchlistAndPick,
    onDashboardQuickPickSymbol,
    mktView,
    mktInterval,
    mktDetailOpen,
    mktSelectedSymbol,
    mktSelectedName,
    mktTechSummary,
    mktSearchQuery,
    mktSearchHits,
    mktSearchOpen,
    mktProxyTesting,
    testMarketProxy,
    fmtPrice,
    fmtPct,
    fmtCompact,
    loadDashKline,
    refreshDashboardAll,
    selectDashWatchItem,
    selectMarketSymbol,
    openMarketDetail,
    closeMktDetail,
    onPickKlineNewsMarker,
    onPickSector,
    onMktSearchInput,
    isInWatchlist,
    toggleWatchlistSymbol,
    askAiAboutSymbol,
    askAiMacro,
    askAiGeo,
  })
}
