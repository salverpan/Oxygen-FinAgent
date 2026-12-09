import { reactive, ref, shallowRef, computed } from 'vue/dist/vue.esm-bundler.js'
import { auiMessage as message } from '../aui_components.js'
import { api } from '../core/api.js'
import { entityName, isEn, i18nStore, L, newsTitle } from '../i18n.js'
import { clipUndoLabel, pushUndoToast, postKeepalive } from '../undo_toast.js'
import { ensureDomainStyle } from '../style_loader.js'

export function useNews(ctx) {
  const newsStatus = reactive({
    enabled: false, fetching: false, translating: false, embedding: false,
    feeds_total: 0, feeds_enabled: 0, feeds_error: 0,
    items_total: 0, raw_items_total: 0, dedup_saved: 0, pending_l1: 0, starred: 0,
    unread: 0, clusters_total: 0, entities_total: 0, embedded_total: 0,
    net_tone: 0, breaking: [],
    by_lang: {}, by_category: [], by_sentiment: {},
  })

  const newsFeeds = ref([])

  const newsDefaultGlossary = ref([])

  const newsItems = shallowRef([])

  const newsTotal = ref(0)

  const newsLoading = ref(false)

  const newsFetching = ref(false)

  const newsTranslating = ref(false)

  const newsEmbedding = ref(false)

  const newsReindexing = ref(false)

  const newsSelectedItem = ref(null)

  const newsDetailLoading = ref(false)

  const newsViewMode = ref('bilingual')

  const newsSearchMode = ref('keyword')

  const newsLastSearchMode = ref('keyword')

  const showBreakingBanner = ref(true)

  const breakingIdx = ref(0)

  const currentBreaking = computed(() => {
    const list = newsStatus.breaking || []
    if (!list.length) return null
    return list[breakingIdx.value % list.length] || list[0]
  })

  function nextBreaking() {
    const list = newsStatus.breaking || []
    if (list.length > 1) breakingIdx.value = (breakingIdx.value + 1) % list.length
  }

  const newsFilters = reactive({
    lang: 'all',
    category: 'all',
    sentiment: 'all',
    starred: false,
    unread: false,
    hours: 0,
    entity: '',
    q: '',
  })

  const newFeedForm = reactive({ name: '', url: '', category: '综合', lang: 'auto' })

  const newGlossaryForm = reactive({ term: '', zh: '', note: '' })

  const opmlInput = ref(null)

  const newsEntities = ref([])

  const entityGraph = shallowRef({ nodes: [], edges: [], countries: [], events: [], assets: [] })

  const entityPulseHours = ref(168)

  const entityHoverId = ref(null)

  const entityGraphRefreshTick = ref(0)

  const entityDrawerOpen = ref(false)

  const entityProfile = ref(null)

  const entityLoading = ref(false)

  const panelRefreshing = reactive({})

  const panelJustRefreshed = reactive({})

  const panelRefreshedAt = reactive({})

  const panelRefreshTimers = {}

  function fmtClockTime(d) {
    const dt = d instanceof Date ? d : new Date()
    const hh = String(dt.getHours()).padStart(2, '0')
    const mm = String(dt.getMinutes()).padStart(2, '0')
    const ss = String(dt.getSeconds()).padStart(2, '0')
    return `${hh}:${mm}:${ss}`
  }

  async function refreshPanel(key, taskFn, opts = {}) {
    if (panelRefreshing[key]) return
    panelRefreshing[key] = true
    panelJustRefreshed[key] = false
    const startedAt = Date.now()
    try {
      const result = await taskFn()
      const elapsed = Date.now() - startedAt
      if (elapsed < 420) await new Promise((r) => setTimeout(r, 420 - elapsed))
      panelRefreshedAt[key] = fmtClockTime(new Date())
      panelJustRefreshed[key] = true
      if (panelRefreshTimers[key]) clearTimeout(panelRefreshTimers[key])
      panelRefreshTimers[key] = setTimeout(() => {
        panelJustRefreshed[key] = false
      }, 1800)
      if (!opts.silent) {
        const msg = typeof opts.successText === 'function' ? opts.successText(result) : opts.successText
        if (msg) message.success({ content: msg, key: 'panel-ref-' + key, duration: 2 })
      }
    } catch (e) {
      message.error({
        content: (opts.errorPrefix || '刷新失败：') + ((e && e.message) || String(e)),
        key: 'panel-ref-' + key,
        duration: 3,
      })
    } finally {
      panelRefreshing[key] = false
    }
  }

  const entityMaxMentions = computed(() => {
    let mx = 1
    for (const e of newsEntities.value || []) {
      const m = Number(e.mentions) || 0
      if (m > mx) mx = m
    }
    return mx
  })

  const ENT_ICONS = {
    loc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8"/><path d="M12 3a13.5 13.5 0 0 0 0 18M12 3a13.5 13.5 0 0 1 0 18"/></svg>',
    org: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M9 7h1m4 0h1M9 11h1m4 0h1M9 15h1m4 0h1M10 21v-3h4v3"/></svg>',
    per: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>',
    asset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 17 9 11 13 15 21 7"/><polyline points="15 7 21 7 21 13"/></svg>',
    other: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15 9 22 12 15 15 12 22 9 15 2 12 9 9 12 2"/></svg>',
  }

  function entityTypeMeta(t) {
    const k = String(t || 'ORG').toUpperCase()
    if (k === 'LOC' || k === 'GPE' || k === 'GEO') return { cls: 'loc', label: '地区', title: `地区 / 国家 (${k})`, icon: ENT_ICONS.loc }
    if (k === 'ORG') return { cls: 'org', label: '机构', title: '组织 / 机构 (ORG)', icon: ENT_ICONS.org }
    if (k === 'PER' || k === 'PERSON') return { cls: 'per', label: '人物', title: '关键人物 (PER)', icon: ENT_ICONS.per }
    if (k === 'ASSET' || k === 'COMMODITY' || k === 'TICKER' || k === 'EQUITY') return { cls: 'asset', label: '资产', title: `资产 / 大宗 (${k})`, icon: ENT_ICONS.asset }
    return { cls: '', label: k.slice(0, 4), title: k, icon: ENT_ICONS.other }
  }

  const newsBriefText = ref('')

  const newsBriefMeta = ref(null)

  const newsBriefLoading = ref(false)

  const briefModalOpen = ref(false)

  const askNewsOpen = ref(false)

  const askNewsMode = ref('float')

  const askNewsPos = reactive({ x: -1, y: 68 })

  const askNewsPicked = ref({})

  const citedNews = ref([])

  const askNewsPickedCount = computed(() => Object.keys(askNewsPicked.value).filter((k) => askNewsPicked.value[k]).length)

  const askNewsFloatStyle = computed(() => ({
    left: askNewsPos.x + 'px',
    top: askNewsPos.y + 'px',
  }))

  const newsCategories = computed(() => {
    const set = new Set()
    for (const f of newsFeeds.value) if (f.category) set.add(f.category)
    for (const c of newsStatus.by_category || []) if (c.category) set.add(c.category)
    return Array.from(set)
  })

  const newsModelSelectVal = computed(() => {
    if (!ctx.cfg.news_llm_provider_id || !ctx.cfg.news_llm_model) return ''
    return ctx.cfg.news_llm_provider_id + '::' + ctx.cfg.news_llm_model
  })

  const sentimentGauge = computed(() => {
    const tone = Number(newsStatus.net_tone) || 0
    const score = Math.max(0, Math.min(100, Math.round(50 + tone * 50)))
    const arc = 282.74
    const fill = ((score / 100) * arc).toFixed(1)
    let label = '中性'
    let color = '#f59e0b'
    if (score >= 60) { label = '偏多'; color = '#10b981' }
    else if (score <= 40) { label = '偏空'; color = '#ef4444' }
    return { score, label, color, dash: `${fill} 300` }
  })

  const sentimentSignals = computed(() => {
    const tot = Math.max(1, Number(newsStatus.items_total) || 0)
    const embPct = Math.round(((Number(newsStatus.embedded_total) || 0) / tot) * 100)
    const l1Pct = Math.round(((tot - (Number(newsStatus.pending_l1) || 0)) / tot) * 100)
    return [
      { label: '中文情报', pct: langPct('zh'), val: langPct('zh') + '%', color: '#3b82f6' },
      { label: '英文情报', pct: langPct('en'), val: langPct('en') + '%', color: '#10b981' },
      { label: '俄文情报', pct: langPct('ru'), val: langPct('ru') + '%', color: '#f59e0b' },
      { label: 'L1 译文覆盖', pct: Math.min(100, l1Pct), val: l1Pct + '%', color: '#8b5cf6' },
      { label: '向量化覆盖', pct: Math.min(100, embPct), val: embPct + '%', color: '#06b6d4' },
    ]
  })

  const toneRatio = computed(() => {
    const bs = newsStatus.by_sentiment || {}
    const b = Number(bs.bullish || 0)
    const n = Number(bs.neutral || 0)
    const r = Number(bs.bearish || 0)
    const tot = Math.max(1, b + n + r)
    return {
      bullish: Math.round((b / tot) * 100),
      neutral: Math.round((n / tot) * 100),
      bearish: Math.round((r / tot) * 100),
    }
  })

  const entityGraphLayout = computed(() => {
    const nodesRaw = (entityGraph.value && entityGraph.value.nodes) || []
    const edgesRaw = (entityGraph.value && entityGraph.value.edges) || []
    const top = nodesRaw.slice(0, 14)
    if (!top.length) return { nodes: [], edges: [] }
    const cx = 160
    const cy = 66
    const posMap = new Map()
    const nodes = top.map((n, idx) => {
      const angle = (idx / top.length) * Math.PI * 2 - Math.PI / 2
      const rx = idx === 0 ? 0 : (idx % 2 === 0 ? 102 : 66)
      const ry = idx === 0 ? 0 : (idx % 2 === 0 ? 40 : 28)
      const x = Math.round(cx + Math.cos(angle) * rx)
      const y = Math.round(cy + Math.sin(angle) * ry)
      const r = Math.max(5, Math.min(11, 5 + Math.sqrt(Number(n.mentions) || 1) * 1.6))
      const ns = Number(n.net_sentiment) || 0
      const color = ns > 0.1 ? '#10b981' : (ns < -0.1 ? '#ef4444' : '#3b82f6')
      const out = { ...n, x, y, r, color }
      posMap.set(n.id, out)
      return out
    })
    const edges = edgesRaw
      .map((e) => {
        const s = posMap.get(e.source)
        const t = posMap.get(e.target)
        if (!s || !t) return null
        return { x1: s.x, y1: s.y, x2: t.x, y2: t.y, weight: e.weight }
      })
      .filter(Boolean)
    return { nodes, edges }
  })

  function onNewsModelPick(val) {
    if (!val) {
      ctx.cfg.news_llm_provider_id = ''
      ctx.cfg.news_llm_model = ''
      return
    }
    const parts = String(val).split('::')
    if (parts.length === 2) {
      ctx.cfg.news_llm_provider_id = parts[0]
      ctx.cfg.news_llm_model = parts[1]
    }
  }

  function sentimentLabel(s) {
    return { bullish: '利多', bearish: '利空', neutral: '中性' }[s] || '中性'
  }

  function langPct(k) {
    const tot = Number(newsStatus.items_total) || 0
    if (!tot) return 0
    const v = Number((newsStatus.by_lang && newsStatus.by_lang[k]) || 0)
    return Math.min(100, Math.round((v / tot) * 100))
  }

  function formatNewsTime(ts) {
    const n = Number(ts) || 0
    if (!n) return ''
    const d = new Date(n * 1000)
    const now = new Date()
    const mm = String(d.getMonth() + 1).padStart(2, '0')
    const dd = String(d.getDate()).padStart(2, '0')
    const hh = String(d.getHours()).padStart(2, '0')
    const mi = String(d.getMinutes()).padStart(2, '0')
    if (d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate()) {
      return `${hh}:${mi}`
    }
    return `${mm}-${dd} ${hh}:${mi}`
  }

  async function loadNewsStatus() {
    try {
      const res = await api.get('/api/news/status')
      if (res && res.ok) Object.assign(newsStatus, res)
    } catch (e) { /* ignore */ }
  }

  async function loadNewsFeeds() {
    try {
      const res = await api.get('/api/news/feeds')
      if (res && res.ok) {
        newsFeeds.value = res.feeds || []
        newsDefaultGlossary.value = res.default_glossary || []
      }
    } catch (e) { /* ignore */ }
  }

  async function loadNewsEntities(hours, throwOnError) {
    const h = hours != null ? hours : entityPulseHours.value
    try {
      const res = await api.get(`/api/news/entities?hours=${encodeURIComponent(h)}&limit=36`)
      if (res && res.ok) {
        newsEntities.value = res.entities || []
        panelRefreshedAt.entity_pulse = fmtClockTime(new Date())
      } else if (throwOnError) {
        throw new Error((res && res.error) || '加载实体列表失败')
      }
    } catch (e) {
      if (throwOnError) throw e
    }
  }

  async function loadEntityGraph(hours, throwOnError) {
    const h = hours != null ? hours : entityPulseHours.value
    try {
      const res = await api.get(`/api/news/graph?hours=${encodeURIComponent(h)}&limit=36`)
      if (res && res.ok) {
        entityGraph.value = {
          nodes: res.nodes || [],
          edges: res.edges || [],
          countries: res.countries || [],
          events: res.events || [],
          assets: res.assets || [],
        }
        panelRefreshedAt.entity_pulse = fmtClockTime(new Date())
      } else if (throwOnError) {
        throw new Error((res && res.error) || '加载全球态势图谱失败')
      }
    } catch (e) {
      if (throwOnError) throw e
    }
  }

  async function refreshEntityPulse(silent) {
    await refreshPanel('entity_pulse', async () => {
      await Promise.all([
        loadNewsEntities(entityPulseHours.value, true),
        loadEntityGraph(entityPulseHours.value, true),
      ])
      entityGraphRefreshTick.value += 1
      return {
        total: (newsEntities.value || []).length,
        nodes: ((entityGraph.value && entityGraph.value.nodes) || []).length,
        edges: ((entityGraph.value && entityGraph.value.edges) || []).length,
      }
    }, {
      silent: !!silent,
      successText: (r) => (r && r.total)
        ? `实体网络已刷新：${r.total} 个实体 · ${r.edges} 条共现`
        : '实体网络已刷新（当前时间窗暂无实体）',
      errorPrefix: '实体网络刷新失败：',
    })
  }

  function setEntityPulseHours(h) {
    const next = Number(h) || 168
    if (entityPulseHours.value === next) {
      refreshEntityPulse(false)
      return
    }
    entityPulseHours.value = next
    refreshEntityPulse(true)
  }

  async function openEntityDossier(name) {
    if (!name) return
    entityDrawerOpen.value = true
    entityLoading.value = true
    try {
      const res = await api.get('/api/news/entity?name=' + encodeURIComponent(name) + '&hours=' + encodeURIComponent(entityPulseHours.value || 168))
      if (res && res.ok) entityProfile.value = res.profile
      else message.warning((res && res.error) || '暂无该实体详情')
    } catch (e) {
      message.error(String(e))
    } finally {
      entityLoading.value = false
    }
  }

  function filterNewsByEntity(name) {
    entityDrawerOpen.value = false
    newsFilters.entity = name || ''
    ctx.tab.value = 'news'
    runNewsSearch(true)
  }

  function askAiAboutEntity() {
    const p = entityProfile.value
    if (!p) return
    entityDrawerOpen.value = false
    const dispName = entityName(p)
    const co = (p.co_entities || []).slice(0, 6).map((c) => entityName(c)).join(isEn.value ? ', ' : '、')
    ctx.question.value = isEn.value
      ? `Use entity_brief and search_docs to analyze "${dispName}": combine 7-day multilingual wire coverage (${p.mentions} mentions, net tone ${p.net_sentiment}, co-mentioned: ${co || 'none'}) with local documents to identify opportunities and risks.`
      : `请调用 entity_brief 与 search_docs 对实体「${p.canonical_name}」进行深度研判：结合近7天多语种外部新闻态势（当前共提及 ${p.mentions} 次，净情绪 ${p.net_sentiment}，共现实体：${co || '无'}）以及本地文件，分析潜在机遇与风险。`
    ctx.tab.value = 'ask'
  }

  const newsListEl = ref(null)

  const newsLoadingMore = ref(false)

  const newsHasMore = ref(false)

  const newsScrollTop = ref(0)

  const newsListH = ref(680)

  let newsScrollRaf = 0

  const NEWS_ROW_H = 31

  const NEWS_OVERSCAN = 16

  const newsVirtStart = computed(() => Math.max(0, Math.floor(newsScrollTop.value / NEWS_ROW_H) - NEWS_OVERSCAN))

  const newsVirtRows = computed(() => {
    const start = newsVirtStart.value
    const count = Math.ceil((newsListH.value || 680) / NEWS_ROW_H) + NEWS_OVERSCAN * 2
    return (newsItems.value || []).slice(start, start + count)
  })

  function onNewsListScroll(e) {
    const el = e && e.target
    if (!el) return
    if (!newsScrollRaf) {
      newsScrollRaf = requestAnimationFrame(() => {
        newsScrollRaf = 0
        newsScrollTop.value = el.scrollTop
        if (el.clientHeight > 0) newsListH.value = el.clientHeight
        if (el.scrollHeight - el.scrollTop - el.clientHeight < 360) {
          loadMoreNews()
        }
      })
    }
  }

  async function loadNewsItems(keepSelection, append) {
    const isAppend = !!append
    if (isAppend) {
      if (newsLoadingMore.value || newsLoading.value || !newsHasMore.value || newsLastSearchMode.value === 'hybrid') return
      newsLoadingMore.value = true
    } else {
      newsLoading.value = true
      newsLastSearchMode.value = 'keyword'
      newsScrollTop.value = 0
      if (newsListEl.value) newsListEl.value.scrollTop = 0
    }
    try {
      const off = isAppend ? newsItems.value.length : 0
      const qs = new URLSearchParams({
        lang: newsFilters.lang || 'all',
        category: newsFilters.category || 'all',
        sentiment: newsFilters.sentiment || 'all',
        starred: newsFilters.starred ? '1' : '0',
        unread: newsFilters.unread ? '1' : '0',
        hours: String(newsFilters.hours || 0),
        entity: (newsFilters.entity || '').trim(),
        q: (newsFilters.q || '').trim(),
        limit: '80',
        offset: String(off),
      })
      const res = await api.get('/api/news/items?' + qs.toString())
      if (res && res.ok) {
        const batch = res.items || []
        newsTotal.value = res.total || 0
        if (isAppend) {
          const seen = new Set(newsItems.value.map((x) => x.id))
          const fresh = batch.filter((x) => !seen.has(x.id))
          if (fresh.length) newsItems.value = newsItems.value.concat(fresh)
          newsHasMore.value = batch.length >= 80 && newsItems.value.length < newsTotal.value
        } else {
          newsItems.value = batch
          newsHasMore.value = batch.length >= 80 && batch.length < newsTotal.value
        }
      }
    } catch (e) { /* ignore */ } finally {
      if (isAppend) newsLoadingMore.value = false
      else newsLoading.value = false
    }
  }

  function loadMoreNews() {
    return loadNewsItems(true, true)
  }

  async function runNewsSearch(keepSelection) {
    const qStr = (newsFilters.q || '').trim()
    if (!qStr || newsSearchMode.value !== 'semantic') {
      return loadNewsItems(keepSelection, false)
    }
    newsLoading.value = true
    newsHasMore.value = false
    newsScrollTop.value = 0
    if (newsListEl.value) newsListEl.value.scrollTop = 0
    try {
      const qs = new URLSearchParams({
        q: qStr,
        lang: newsFilters.lang || 'all',
        category: newsFilters.category || 'all',
        hours: String(newsFilters.hours || 0),
        limit: '30',
      })
      const res = await api.get('/api/news/search?' + qs.toString())
      if (res && res.ok) {
        newsItems.value = res.items || []
        newsTotal.value = newsItems.value.length
        newsLastSearchMode.value = res.mode || 'keyword'
      }
    } catch (e) {
      message.error(String(e))
    } finally {
      newsLoading.value = false
    }
  }

  async function markAllNewsRead() {
    const res = await api.post('/api/news/mark_read', {})
    if (res && res.ok) {
      newsItems.value.forEach((it) => { it.read = 1 })
      newsStatus.unread = 0
      message.success('已全部标为已读')
    }
  }

  async function embedNewsNow() {
    newsEmbedding.value = true
    try {
      const res = await api.post('/api/news/embed', { limit: 500 })
      if (!res || !res.ok) {
        message.warning((res && res.error) || '向量化失败')
        return
      }
      const dedupMsg = res.semantic_deduped ? `，跨语种语义去重 ${res.semantic_deduped} 条` : ''
      message.success(`已完成 ${res.embedded || 0} 条代表稿向量索引${dedupMsg}`)
      loadNewsStatus()
      loadNewsItems(true)
    } catch (e) {
      message.error(String(e))
    } finally {
      newsEmbedding.value = false
    }
  }

  async function reindexNewsAll() {
    if (newsReindexing.value) return
    newsReindexing.value = true
    try {
      const res = await api.post('/api/news/reindex', {})
      if (!res || !res.ok) {
        message.warning((res && res.error) || '重建索引失败')
        return
      }
      message.success(`重建完成：代表稿 ${res.canonical_total || 0} 条，去重 ${(res.l1_deduped || 0) + (res.l2_deduped || 0)} 条（耗时 ${res.elapsed_sec || 0}s）`)
      loadNewsStatus()
      loadNewsItems(true)
    } catch (e) {
      message.error(String(e))
    } finally {
      newsReindexing.value = false
    }
  }

  function buildActiveDashboardBriefPayload() {
    const ws = ctx.activeWorkspaceObj.value
    if (!ws || !Array.isArray(ws.widgets)) return { workspace_name: '', dashboard_widgets: null }
    const compact = ws.widgets
      .filter((w) => w && w.enabled !== false && w.type !== 'desk_note' && w.type !== 'connector_hub')
      .map((w) => {
        const c = (w.config && typeof w.config === 'object') ? w.config : {}
        const slimCfg = {}
        for (const k of ['secid', 'secidName', 'name', 'interval', 'preset', 'secid_a', 'secid_b', 'op', 'group', 'corrGroup', 'corrLimit', 'riskLimit', 'factor_pack', 'sensitivity', 'styleView', 'redline', 'redlineLabel', 'customWidgetId', 'widget_id', 'description']) {
          if (c[k] !== undefined && c[k] !== '') slimCfg[k] = c[k]
        }
        return {
          id: w.id || '',
          type: w.type || '',
          title: ctx.displayWidgetTitle(w) || w.title || '',
          enabled: true,
          config: slimCfg,
        }
      })
    return { workspace_name: ws.name || '当前看板', dashboard_widgets: compact }
  }

  async function loadNewsBrief(force) {
    newsBriefLoading.value = true
    try {
      const ctxPayload = buildActiveDashboardBriefPayload()
      const res = await api.post('/api/news/brief', {
        hours: 24,
        force: !!force,
        workspace_name: ctxPayload.workspace_name,
        dashboard_widgets: ctxPayload.dashboard_widgets,
        lang: i18nStore.lang,
      })
      if (res && res.ok) {
        newsBriefText.value = res.brief || ''
        newsBriefMeta.value = {
          workspace_name: res.workspace_name || ctxPayload.workspace_name,
          included_modules: Array.isArray(res.included_modules) ? res.included_modules : [],
        }
      } else {
        message.error((res && res.error) || '简报生成失败')
      }
    } catch (e) {
      message.error(String(e))
    } finally {
      newsBriefLoading.value = false
    }
  }

  function openBriefModal() {
    briefModalOpen.value = true
    if (!newsBriefText.value) loadNewsBrief(false)
  }

  async function selectNewsItem(it) {
    if (!it || !it.id) return
    it.read = 1
    newsDetailLoading.value = true
    try {
      const res = await api.get('/api/news/item/' + it.id)
      if (res && res.ok && res.item) {
        newsSelectedItem.value = res.item
        loadNewsStatus()
      }
    } catch (e) {
      newsSelectedItem.value = it
    } finally {
      newsDetailLoading.value = false
    }
  }

  async function fetchNewsNow(feedId) {
    newsFetching.value = true
    try {
      const res = await api.post('/api/news/fetch', {
        feed_id: feedId || '',
        translate: !!ctx.cfg.news_auto_translate,
      })
      if (!res || !res.ok) {
        message.error((res && res.error) || '抓取失败')
        return
      }
      if (res.busy) {
        message.info('后台正在抓取中，请稍候')
      } else {
        message.success(`抓取完成：新增 ${res.inserted || 0} 条，译文处理 ${res.translated || 0} 条${res.errors ? `（${res.errors} 个源异常）` : ''}`)
      }
      await Promise.all([loadNewsStatus(), loadNewsFeeds(), loadNewsItems(true), loadNewsEntities(), loadEntityGraph()])
    } catch (e) {
      message.error(String(e))
    } finally {
      newsFetching.value = false
    }
  }

  async function translatePendingNews() {
    newsTranslating.value = true
    try {
      const res = await api.post('/api/news/translate_pending', { limit: 24 })
      if (!res || !res.ok) {
        message.error((res && res.error) || '翻译失败')
        return
      }
      message.success(`已完成 ${res.translated || 0} 条待处理新闻翻译与实体抽取`)
      await Promise.all([loadNewsStatus(), loadNewsItems(true), loadNewsEntities(), loadEntityGraph()])
      if (newsSelectedItem.value) await selectNewsItem(newsSelectedItem.value)
    } catch (e) {
      message.error(String(e))
    } finally {
      newsTranslating.value = false
    }
  }

  async function translateNewsFull(itemId, fetchFull) {
    newsDetailLoading.value = true
    try {
      const res = await api.post('/api/news/translate', { id: itemId, fetch_full: !!fetchFull, lang: i18nStore.lang })
      if (!res || !res.ok) {
        message.error((res && res.error) || L('Full translation failed', '正文精翻失败'))
        return
      }
      if (res.item) {
        newsSelectedItem.value = res.item
        const idx = newsItems.value.findIndex((x) => x.id === res.item.id)
        if (idx >= 0) Object.assign(newsItems.value[idx], res.item)
      }
      message.success(L('Full translation cached', '已完成正文精翻并缓存'))
      loadNewsStatus()
    } catch (e) {
      message.error(String(e))
    } finally {
      newsDetailLoading.value = false
    }
  }

  async function toggleNewsStar(it) {
    if (!it || !it.id) return
    const res = await api.post('/api/news/star', { id: it.id })
    if (res && res.ok) {
      it.starred = res.starred ? 1 : 0
      const row = newsItems.value.find((x) => x.id === it.id)
      if (row) row.starred = it.starred
      if (newsSelectedItem.value && newsSelectedItem.value.id === it.id) {
        newsSelectedItem.value.starred = it.starred
      }
      loadNewsStatus()
    }
  }

  async function saveNewFeed() {
    if (!(newFeedForm.url || '').trim()) {
      message.warning('请输入 RSS 源地址')
      return
    }
    const res = await api.post('/api/news/feeds/save', { ...newFeedForm, enabled: true })
    if (!res || !res.ok) {
      message.error((res && res.error) || '添加失败')
      return
    }
    newFeedForm.name = ''
    newFeedForm.url = ''
    message.success('已添加订阅源')
    await Promise.all([loadNewsFeeds(), loadNewsStatus()])
  }

  async function toggleFeedEnabled(fd, enabled) {
    const res = await api.post('/api/news/feeds/save', { ...fd, enabled: !!enabled })
    if (res && res.ok && res.feed) {
      Object.assign(fd, res.feed)
      loadNewsStatus()
    }
  }

  async function deleteNewsFeed(fd) {
    if (!fd || !fd.id) return
    const idx = (newsFeeds.value || []).findIndex((x) => x.id === fd.id)
    const removed = idx >= 0 ? newsFeeds.value[idx] : fd
    newsFeeds.value = (newsFeeds.value || []).filter((x) => x.id !== fd.id)
    const label = clipUndoLabel(removed.name || removed.url || '订阅源')
    pushUndoToast({
      message: `订阅源「${label}」已被删除`,
      onUndo() {
        const cur = (newsFeeds.value || []).slice()
        if (cur.some((x) => x.id === removed.id)) return
        cur.splice(Math.min(idx >= 0 ? idx : cur.length, cur.length), 0, removed)
        newsFeeds.value = cur
      },
      async onCommit({ flush }) {
        const res = await postKeepalive('/api/news/feeds/delete', { id: fd.id }, flush)
        if (flush) return
        if (!res || !res.ok) {
          const cur = (newsFeeds.value || []).slice()
          if (!cur.some((x) => x.id === removed.id)) {
            cur.splice(Math.min(idx >= 0 ? idx : cur.length, cur.length), 0, removed)
            newsFeeds.value = cur
          }
          message.error((res && res.error) || '删除订阅源失败')
          return
        }
        await Promise.all([loadNewsFeeds(), loadNewsStatus()])
      },
    })
  }

  async function importPresetFeeds() {
    const res = await api.post('/api/news/feeds/import_presets', {})
    if (res && res.ok) {
      message.success(`已导入 ${res.added || 0} 个中/英/俄预设源（跳过已存在 ${res.skipped || 0} 个）`)
      await Promise.all([loadNewsFeeds(), loadNewsStatus()])
    }
  }

  function triggerOpmlImport() {
    if (opmlInput.value) {
      opmlInput.value.value = ''
      opmlInput.value.click()
    }
  }

  async function onOpmlFilePicked(e) {
    const f = e && e.target && e.target.files && e.target.files[0]
    if (!f) return
    const xml = await f.text()
    const res = await api.post('/api/news/feeds/import_opml', { xml })
    if (!res || !res.ok) {
      message.error((res && res.error) || 'OPML 导入失败')
      return
    }
    message.success(`OPML 解析 ${res.total || 0} 个源：新增 ${res.added || 0}，跳过 ${res.skipped || 0}`)
    await Promise.all([loadNewsFeeds(), loadNewsStatus()])
  }

  function exportOpml() {
    window.open('/api/news/feeds/export_opml', '_blank')
  }

  function loadDefaultGlossary() {
    const exist = new Set((ctx.cfg.news_glossary || []).map((x) => x.term))
    const merged = (ctx.cfg.news_glossary || []).slice()
    for (const g of newsDefaultGlossary.value || []) {
      if (!exist.has(g.term)) {
        merged.push({ ...g })
        exist.add(g.term)
      }
    }
    ctx.cfg.news_glossary = merged
    message.success('已合并常用中/英/俄财经及航运术语')
  }

  function addGlossaryTerm() {
    const term = (newGlossaryForm.term || '').trim()
    const zh = (newGlossaryForm.zh || '').trim()
    if (!term || !zh) {
      message.warning('请填写外文原文与标准中文译名')
      return
    }
    ctx.cfg.news_glossary = [...(ctx.cfg.news_glossary || []), { term, zh, note: (newGlossaryForm.note || '').trim() }]
    newGlossaryForm.term = ''
    newGlossaryForm.zh = ''
    newGlossaryForm.note = ''
  }

  function removeGlossaryTerm(idx) {
    const next = (ctx.cfg.news_glossary || []).slice()
    if (idx < 0 || idx >= next.length) return
    const [removed] = next.splice(idx, 1)
    ctx.cfg.news_glossary = next
    const label = clipUndoLabel((removed && (removed.term || removed.zh)) || '术语')
    pushUndoToast({
      message: `术语「${label}」已被移除`,
      onUndo() {
        const cur = (ctx.cfg.news_glossary || []).slice()
        cur.splice(Math.min(idx, cur.length), 0, removed)
        ctx.cfg.news_glossary = cur
      },
    })
  }

  function openNewsSettings() {
    ctx.tab.value = 'settings'
    ctx.settingsSection.value = 'news'
  }

  async function openNewsInBrowser(url) {
    if (!url) return
    if (ctx.nativeBw) ctx.applyBrowserState(await ctx.nativeBw.newTab(url))
    else {
      await api.post('/api/browser/action', { action: 'open', url, new_tab: true })
      ctx.applyBrowserState(await api.get('/api/browser/state'))
    }
    ctx.tab.value = 'browser'
  }

  function toggleAskNews() {
    askNewsOpen.value = !askNewsOpen.value
    if (askNewsOpen.value) {
      ensureDomainStyle('news')
      if (askNewsPos.x < 0 && typeof window !== 'undefined') {
        askNewsPos.x = Math.max(16, window.innerWidth - 396)
        askNewsPos.y = 64
      }
      loadNewsStatus()
      loadNewsItems(true)
    }
  }

  function toggleAskNewsPick(it) {
    if (!it || !it.id) return
    const cur = { ...askNewsPicked.value }
    if (cur[it.id]) delete cur[it.id]
    else cur[it.id] = it
    askNewsPicked.value = cur
  }

  function removeCitedNews(id) {
    const idx = citedNews.value.findIndex((x) => x.id === id)
    if (idx < 0) return
    const removed = citedNews.value[idx]
    citedNews.value = citedNews.value.filter((x) => x.id !== id)
    const label = clipUndoLabel(newsTitle(removed) || removed.title || L('Cited wire', '引用快讯'))
    pushUndoToast({
      message: L(`Removed cited wire "${label}"`, `引用快讯「${label}」已被移除`),
      onUndo() {
        if (citedNews.value.some((x) => x.id === removed.id)) return
        const next = citedNews.value.slice()
        next.splice(Math.min(idx, next.length), 0, removed)
        citedNews.value = next
      },
    })
  }

  function citeSelectedNewsToAsk(sendNow) {
    const picked = Object.values(askNewsPicked.value).filter(Boolean)
    if (!picked.length) return
    const have = new Set(citedNews.value.map((x) => x.id))
    const merged = citedNews.value.slice()
    for (const it of picked) {
      if (!have.has(it.id)) merged.push(it)
    }
    citedNews.value = merged
    askNewsPicked.value = {}
    if (sendNow) {
      if (!(ctx.question.value || '').trim()) {
        ctx.question.value = '请对引用的多语种新闻进行核心事实提炼、交叉比对与金融/业务影响研判：'
      }
      ctx.send()
    }
  }

  function sendNewsToChat(list) {
    const arr = (list || []).filter(Boolean)
    if (!arr.length) return
    const have = new Set(citedNews.value.map((x) => x.id))
    const merged = citedNews.value.slice()
    for (const it of arr) {
      if (!have.has(it.id)) merged.push(it)
    }
    citedNews.value = merged
    ctx.tab.value = 'ask'
  }

  function onAskNewsDragStart(e) {
    const sx = e.clientX
    const sy = e.clientY
    const ox = askNewsPos.x
    const oy = askNewsPos.y
    const onMove = (ev) => {
      askNewsPos.x = Math.max(8, Math.min(window.innerWidth - 340, ox + (ev.clientX - sx)))
      askNewsPos.y = Math.max(8, Math.min(window.innerHeight - 160, oy + (ev.clientY - sy)))
    }
    const onUp = () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
  }

  return Object.assign(ctx, {
    loadNewsFeeds,
    loadNewsStatus,
    citedNews,
    openNewsInBrowser,
    formatNewsTime,
    newsLoading,
    newsSelectedItem,
    loadNewsItems,
    loadNewsEntities,
    loadEntityGraph,
    newsBriefText,
    briefModalOpen,
    loadNewsBrief,
    newsItems,
    fetchNewsNow,
    selectNewsItem,
    newsFilters,
    runNewsSearch,
    newsStatus,
    newsFeeds,
    newsTotal,
    newsLoadingMore,
    newsHasMore,
    newsFetching,
    newsTranslating,
    newsEmbedding,
    newsListEl,
    newsVirtStart,
    newsVirtRows,
    onNewsListScroll,
    loadMoreNews,
    newsDetailLoading,
    newsViewMode,
    newsSearchMode,
    newsLastSearchMode,
    showBreakingBanner,
    breakingIdx,
    currentBreaking,
    nextBreaking,
    newsReindexing,
    reindexNewsAll,
    newsCategories,
    newsEntities,
    entityGraph,
    entityGraphLayout,
    entityPulseHours,
    entityHoverId,
    entityGraphRefreshTick,
    entityMaxMentions,
    entityTypeMeta,
    entityDrawerOpen,
    entityProfile,
    entityLoading,
    panelRefreshing,
    panelJustRefreshed,
    panelRefreshedAt,
    refreshPanel,
    refreshEntityPulse,
    setEntityPulseHours,
    sentimentGauge,
    sentimentSignals,
    toneRatio,
    newsBriefMeta,
    newsBriefLoading,
    newFeedForm,
    newGlossaryForm,
    opmlInput,
    newsModelSelectVal,
    onNewsModelPick,
    sentimentLabel,
    langPct,
    markAllNewsRead,
    embedNewsNow,
    openEntityDossier,
    filterNewsByEntity,
    askAiAboutEntity,
    openBriefModal,
    translatePendingNews,
    translateNewsFull,
    toggleNewsStar,
    saveNewFeed,
    toggleFeedEnabled,
    deleteNewsFeed,
    importPresetFeeds,
    triggerOpmlImport,
    onOpmlFilePicked,
    exportOpml,
    loadDefaultGlossary,
    addGlossaryTerm,
    removeGlossaryTerm,
    openNewsSettings,
    askNewsOpen,
    askNewsMode,
    askNewsFloatStyle,
    askNewsPicked,
    askNewsPickedCount,
    toggleAskNews,
    toggleAskNewsPick,
    removeCitedNews,
    citeSelectedNewsToAsk,
    sendNewsToChat,
    onAskNewsDragStart,
    newsBriefHtml: computed(() => ctx.renderAnswer(newsBriefText.value, { sources: [], _noCite: true })),
  })
}
