import { ensureDomainStyle } from '../style_loader.js'
import { watch } from 'vue/dist/vue.esm-bundler.js'
import { hydrateActiveSync } from '../quant/store.js'

export function useAppBoot(ctx) {
  const _tabFreshAt = Object.create(null)

  const _tabInFlight = Object.create(null)

  function runWithTtl(key, ttlMs, fn) {
    const now = Date.now()
    if (_tabInFlight[key]) return _tabInFlight[key]
    if (_tabFreshAt[key] && (now - _tabFreshAt[key]) < ttlMs) return Promise.resolve()
    const p = Promise.resolve().then(fn).then((res) => {
      _tabFreshAt[key] = Date.now()
      return res
    }).finally(() => {
      delete _tabInFlight[key]
    })
    _tabInFlight[key] = p
    return p
  }

  function activateTabData(next) {
    ensureDomainStyle(next)
    if (next === 'news') {
      ctx.newsAlive.value = true
      runWithTtl('news_status', 30000, () => ctx.loadNewsStatus())
      runWithTtl('news_feeds', 120000, () => ctx.loadNewsFeeds())
      runWithTtl('news_items', 30000, () => ctx.loadNewsItems(true))
      runWithTtl('news_entities', 60000, () => ctx.loadNewsEntities())
    } else if (next === 'dashboard') {
      ctx.dashboardAlive.value = true
      runWithTtl('dash_layout', 300000, () => ctx.loadDashboardLayout())
      runWithTtl('mkt_layout', 300000, () => ctx.loadMarketLayout())
      runWithTtl('news_status', 30000, () => ctx.loadNewsStatus())
      runWithTtl('news_feeds', 120000, () => ctx.loadNewsFeeds())
      runWithTtl('news_items', 30000, () => ctx.loadNewsItems(true))
      runWithTtl('news_entities', 60000, () => ctx.loadNewsEntities())
      runWithTtl('entity_graph', 60000, () => ctx.loadEntityGraph())
      ctx.ensureMarketBoot()
      if (ctx.dashMarketsMode.value) {
        ctx.marketsAlive.value = true
        if (!ctx.mktKlineData.value) runWithTtl('mkt_kline_init', 30000, () => ctx.loadMarketKline(ctx.mktSelectedSecid.value, false))
        runWithTtl('mkt_movers', 45000, () => ctx.loadMarketMovers(false))
      }
    } else if (next === 'tradingview') {
      ctx.tradingViewAlive.value = true
      ctx.ensureMarketBoot()
    } else if (next === 'backtest') {
      ctx.backtestAlive.value = true
    } else if (next === 'markets') {
      ctx.marketsAlive.value = true
      runWithTtl('mkt_layout', 300000, () => ctx.loadMarketLayout())
      ctx.ensureMarketBoot()
      if (!ctx.mktKlineData.value) runWithTtl('mkt_kline_init', 30000, () => ctx.loadMarketKline(ctx.mktSelectedSecid.value, false))
      runWithTtl('mkt_movers', 45000, () => ctx.loadMarketMovers(false))
    }
  }

  watch(ctx.tab, (next) => {
    activateTabData(next)
  })

  ctx.loadStats()

  ctx.loadFacets()

  if (ctx.tab.value === 'catalog') ctx.loadDocs()

  ctx.loadKb()

  ctx.loadConfig()

  ctx.loadModels()

  ctx.syncBackendChats()

  hydrateActiveSync(true)

  setTimeout(() => {
    if (typeof ctx.loadUpdateStatus === 'function') ctx.loadUpdateStatus()
  }, 11000)

  if (ctx.tab.value === 'news' || ctx.tab.value === 'dashboard' || ctx.tab.value === 'markets') {
    activateTabData(ctx.tab.value)
  }

  return Object.assign(ctx, {
    activateTabData,
    runWithTtl,
  })
}
