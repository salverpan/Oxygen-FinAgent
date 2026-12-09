import { reactive, ref, shallowRef, computed } from 'vue/dist/vue.esm-bundler.js'
import { api } from '../core/api.js'
import { auiMessage as message } from '../aui_components.js'
import { clipUndoLabel, pushUndoToast, postKeepalive } from '../undo_toast.js'

export function useMarket(ctx) {
  const marketOverview = reactive({ ribbon: [], panels: [], watchlist: [], stats: {} })

  const marketLoading = ref(false)

  const marketSectors = shallowRef([])

  const marketSectorsMeta = reactive({ source: '', is_live: false, trade_date: '', quote_time: '', taxonomy: '' })

  const marketMovers = reactive({ gainers: [], losers: [], active: [] })

  const macroData = reactive({ treasury: { date: '', rates: [] }, fx: { date: '', rates: {} }, cbr: { date: '', items: {} }, fred: [] })

  const geoData = reactive({ events: [], chokepoints: [] })

  const geoExpandedIds = reactive({})

  function toggleGeoExpand(id) {
    geoExpandedIds[id] = !geoExpandedIds[id]
  }

  const chartOpts = reactive({ ma: true, vol: true, markers: true })

  const dashWlSelected = ref({ secid: '1.000001', symbol: '000001.SH', name: '上证指数' })

  const dashWlInterval = ref('1d')

  const dashKlineData = ref(null)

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
      }
    } catch (e) { /* ignore */ } finally {
      marketLoading.value = false
    }
  }

  async function loadDashKline(force) {
    const sel = dashWlSelected.value
    if (!sel || !sel.secid) return
    try {
      const qs = new URLSearchParams({
        secid: sel.secid,
        interval: dashWlInterval.value || '1d',
        limit: '120',
        name: sel.name || '',
      })
      if (force) qs.set('force', '1')
      const res = await api.get('/api/market/kline?' + qs.toString())
      if (res && res.ok) dashKlineData.value = res
    } catch (e) { /* ignore */ }
  }

  async function loadMarketKline(secid, force) {
    const sid = secid || mktSelectedSecid.value
    if (!sid) return
    try {
      const qs = new URLSearchParams({
        secid: sid,
        interval: mktInterval.value || '1d',
        limit: '160',
        name: mktSelectedName.value || '',
      })
      if (force) qs.set('force', '1')
      const res = await api.get('/api/market/kline?' + qs.toString())
      if (res && res.ok) mktKlineData.value = res
    } catch (e) { /* ignore */ }
  }

  async function loadMarketSectors(force) {
    try {
      const res = await api.get('/api/market/sectors?limit=36' + (force ? '&force=1' : ''))
      if (res && res.ok) {
        marketSectors.value = res.items || []
        marketSectorsMeta.source = res.source || ''
        marketSectorsMeta.is_live = Boolean(res.is_live)
        marketSectorsMeta.trade_date = res.trade_date || ''
        marketSectorsMeta.quote_time = res.quote_time || ''
        marketSectorsMeta.taxonomy = res.taxonomy || ''
      }
    } catch (e) { /* ignore */ }
  }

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
    ctx.runWithTtl('mkt_overview', 60000, () => loadMarketOverview(false))
    ctx.runWithTtl('mkt_sectors', 60000, () => loadMarketSectors(false))
    ctx.runWithTtl('mkt_macro', 300000, () => loadMacroData(false))
    ctx.runWithTtl('mkt_geo', 180000, () => loadGeoData(false))
  }

  async function refreshDashboardAll() {
    await Promise.all([
      ctx.fetchNewsNow(),
      loadMarketOverview(true),
      loadDashKline(true),
      loadMarketSectors(true),
      loadMacroData(true),
      loadGeoData(true),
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
    const reqKey = `${secid}|${interval || '1d'}`
    if (!force && widgetKlineReqMap[wid] === reqKey) return
    widgetKlineReqMap[wid] = reqKey
    try {
      const qs = new URLSearchParams({
        secid,
        interval: interval || '1d',
        limit: '140',
        name: name || '',
      })
      if (force) qs.set('force', '1')
      const res = await api.get('/api/market/kline?' + qs.toString())
      if (res && res.ok && widgetKlineReqMap[wid] === reqKey) {
        widgetKlineMap[wid] = res
      } else if (widgetKlineReqMap[wid] === reqKey) {
        delete widgetKlineReqMap[wid]
      }
    } catch (e) {
      if (widgetKlineReqMap[wid] === reqKey) delete widgetKlineReqMap[wid]
    }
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
      if (sel && sel.secid) loadWidgetKlineById(w.id, sel.secid, iv, sel.name, true)
    } else {
      dashWlInterval.value = iv
      loadDashKline(true)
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
    loadWidgetKlineById(w.id, it.secid, getMktWidgetInterval(w), it.name, true)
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
      if (sid) loadWidgetKlineById(w.id, sid, iv, nm, true)
    } else {
      mktInterval.value = iv
      loadMarketKline(mktSelectedSecid.value, true)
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
    try {
      const res = await api.post('/api/market/watchlist', { action: 'pin', secid: it.secid })
      if (res && res.ok) {
        await loadMarketOverview(true)
        message.success(`已置顶「${it.name || it.symbol}」`)
      }
    } catch (e) { /* ignore */ }
  }

  async function addSymbolToWatchlistAndPick(it, w) {
    if (!it || !it.secid) return
    if (!isInWatchlist(it.secid)) {
      await toggleWatchlistSymbol(it)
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
  }

  function selectMarketSymbol(it) {
    if (!it || !it.secid) return
    mktSelectedSecid.value = it.secid
    mktSelectedSymbol.value = it.symbol || it.secid
    mktSelectedName.value = it.name || it.symbol || it.secid
    mktDetailOpen.value = true
    loadMarketKline(it.secid, false)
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

  function isInWatchlist(secid) {
    return (marketOverview.watchlist || []).some((w) => w.secid === secid)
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
    const existingQuote = (marketOverview.panels || [])
      .flatMap((p) => p.items || [])
      .find((x) => x.secid === it.secid)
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
    marketOverview.watchlist = [entry, ...prevList]
    message.success('已加入自选')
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
      const added = (marketOverview.watchlist || []).find((w) => w.secid === it.secid)
      if (!added || added.price == null) {
        loadMarketOverview(false)
      }
    } catch (e) {
      marketOverview.watchlist = prevList
      message.error('自选更新失败')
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
    marketSectorsMeta,
    macroData,
    geoData,
    geoExpandedIds,
    toggleGeoExpand,
    macroFxGrid,
    macroSpreadSummary,
    chartOpts,
    dashWlSelected,
    dashWlInterval,
    dashKlineData,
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
