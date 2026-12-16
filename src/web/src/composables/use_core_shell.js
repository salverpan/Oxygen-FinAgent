import { ref, watch, computed, nextTick, reactive, onMounted, onBeforeUnmount } from 'vue/dist/vue.esm-bundler.js'
import { clampTempo, syncMotionCssVars } from '../motion_kit.js'
import { i18nStore, L, isEn, newsTitle, newsSummary, newsContent, entityName, geoTitle, geoOutcome, geoTopOutcome, translateTextToEn } from '../i18n.js'
import zhCN from 'ant-design-vue/es/locale/zh_CN'
import enUS from 'ant-design-vue/es/locale/en_US'
import { theme as antdTheme } from 'ant-design-vue'
import { ICO, EFFORTS, CHAT_ASCII, DOC_TYPE_SPECS, INGEST_ACCEPT } from '../core/constants.js'
import { api } from '../core/api.js'
import { auiMessage as message } from '../aui_components.js'
import { quantSyncStore, marketColorStore } from '../quant/store.js'

export function useCoreShell(ctx) {
  const TEMPO_KEY = 'o2-ui-tempo'

  const uiTempo = ref((() => {
    try {
      const raw = localStorage.getItem(TEMPO_KEY)
      return raw ? clampTempo(Number(raw)) : 1
    } catch {
      return 1
    }
  })())

  watch(uiTempo, (val) => {
    const t = clampTempo(val)
    if (t !== val) { uiTempo.value = t; return }
    syncMotionCssVars(t)
    try { localStorage.setItem(TEMPO_KEY, String(t)) } catch {}
  }, { immediate: true })

  const tab = ref('ask')

  const navTab = ref('ask')

  const railHovered = ref(false)

  const CHAT_SIDER_KEY = 'o2-chat-sider-open'
  const chatSiderOpen = ref((() => {
    try {
      const raw = localStorage.getItem(CHAT_SIDER_KEY)
      return raw == null ? true : raw !== '0'
    } catch {
      return true
    }
  })())

  function toggleChatSider() {
    chatSiderOpen.value = !chatSiderOpen.value
    try { localStorage.setItem(CHAT_SIDER_KEY, chatSiderOpen.value ? '1' : '0') } catch {}
  }

  const dashMarketsMode = ref(false)

  // Main SuperChart is always mounted (hidden when inactive) so the AI control bridge
  // can observe and operate the single chart source at any time.
  const tradingViewAlive = ref(true)

  const catalogViewMode = ref('files') // 'files' | 'search'

  const antdLocale = computed(() => (i18nStore.lang === 'zh' ? zhCN : enUS))

  function openDashboardMarketsPage() {
    dashMarketsMode.value = true
    ctx.marketsAlive.value = true
    if (tab.value !== 'dashboard') {
      switchNavTab('dashboard')
    } else {
      ctx.activateTabData('markets')
    }
  }

  function switchNavTab(next) {
    if (!next) return
    if (next === 'markets') {
      dashMarketsMode.value = true
      ctx.marketsAlive.value = true
      next = 'dashboard'
    } else if (next === 'search') {
      catalogViewMode.value = 'search'
      if (ctx.catalogAlive) ctx.catalogAlive.value = true
      next = 'catalog'
    }
    navTab.value = next
    if (tab.value === next) {
      if (next === 'dashboard' && dashMarketsMode.value) ctx.activateTabData('markets')
      return
    }
    tab.value = next
  }

  watch(tab, (v) => {
    if (v === 'markets') {
      dashMarketsMode.value = true
      ctx.marketsAlive.value = true
      tab.value = 'dashboard'
      return
    }
    if (v === 'search') {
      catalogViewMode.value = 'search'
      if (ctx.catalogAlive) ctx.catalogAlive.value = true
      tab.value = 'catalog'
      return
    }
    if (navTab.value !== v) navTab.value = v
  })

  const paneOn = ref(false)

  const settingsOn = ref(false)

  const chunkOn = ref(false)

  let paneToken = 0

  let settingsToken = 0

  let chunkToken = 0

  function pulsePane() {
    const token = ++paneToken
    paneOn.value = false
    nextTick(() => {
      if (token !== paneToken) return
      paneOn.value = true
      setTimeout(() => { if (token === paneToken) paneOn.value = false }, Math.round(360 * uiTempo.value))
    })
  }

  function pulseSettings() {
    const token = ++settingsToken
    settingsOn.value = false
    nextTick(() => {
      if (token !== settingsToken) return
      settingsOn.value = true
      setTimeout(() => { if (token === settingsToken) settingsOn.value = false }, Math.round(360 * uiTempo.value))
    })
  }

  function pulseChunks() {
    const token = ++chunkToken
    chunkOn.value = false
    nextTick(() => {
      if (token !== chunkToken) return
      chunkOn.value = true
      setTimeout(() => { if (token === chunkToken) chunkOn.value = false }, Math.round(360 * uiTempo.value))
    })
  }

  watch(tab, pulsePane)

  const q = ref('')

  const loading = ref(false)

  const results = ref([])

  const searched = ref(false)

  const filters = reactive({
    project: undefined,
    doc_type: undefined,
    chunk_type: undefined,
    dept: undefined,
    status: undefined,
    category: undefined,
  })

  const facets = reactive({
    depts: [],
    folders: [],
    projects: [],
    tree: [],
    doc_types: [],
    chunk_profiles: [],
    chunk_counts: {},
    statuses: [],
    categories: [],
  })

  const stats = reactive({ docs: 0, chunks: 0, built_at: '', llm: false, rebuilding: false })

  const theme = computed(() => {
    const dark = ctx.cfg.ui_theme === 'dark'
    return {
      algorithm: dark ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
      token: dark ? {
        colorPrimary: '#5a89d1',
        colorText: '#ededed',
        colorTextSecondary: '#8f8f96',
        colorBorder: '#2a2a2e',
        colorBgContainer: '#19191b',
        colorBgLayout: '#141415',
        borderRadius: 8,
        fontFamily: '"Microsoft YaHei UI", "Microsoft YaHei", "PingFang SC", "Noto Sans SC", Inter, sans-serif',
        controlHeight: 36,
        controlHeightLG: 40,
      } : {
        colorPrimary: '#4273bd',
        colorText: '#171717',
        colorTextSecondary: '#66666d',
        colorBorder: '#e5e5e7',
        colorBgContainer: '#ffffff',
        colorBgLayout: '#fafafa',
        borderRadius: 8,
        fontFamily: '"Microsoft YaHei UI", "Microsoft YaHei", "PingFang SC", "Noto Sans SC", Inter, sans-serif',
        controlHeight: 36,
        controlHeightLG: 40,
      },
    }
  })

  const navs = computed(() => {
    const list = [
      { key: 'ask', label: L('Ask', '问答'), icon: ICO.ask, group: 'ai' },
    ]
    list.push({ key: 'tradingview', label: L('TradingView', '超级图表'), icon: ICO.chart, group: 'research' })
    if (ctx.cfg.news_enabled) {
      list.push({ key: 'dashboard', label: L('Dashboard', '看板'), icon: ICO.dashboard, group: 'research' })
      list.push({ key: 'backtest', label: L('Backtest', '回测'), icon: ICO.backtest, group: 'research' })
      list.push({ key: 'news', label: L('News', '新闻流'), icon: ICO.rss, group: 'research' })
    } else {
      list.push({ key: 'backtest', label: L('Backtest', '回测'), icon: ICO.backtest, group: 'research' })
    }
    list.push(
      { key: 'browser', label: L('Browser', '浏览器'), icon: ICO.globe, group: 'workspace' },
      { key: 'catalog', label: L('Library', '知识库'), icon: ICO.catalog, group: 'workspace' },
    )
    return list
  })

  const navGroups = computed(() => {
    const order = ['ai', 'research', 'workspace']
    return order
      .map((g) => ({ key: g, items: navs.value.filter((n) => n.group === g) }))
      .filter((g) => g.items.length)
  })

  const activeChatTitle = computed(() => {
    const list = (ctx.allSessionChats && ctx.allSessionChats.value) || []
    const curId = ctx.chatId && ctx.chatId.value
    const found = list.find((c) => c && c.id === curId)
    return (found && found.title) || L('New Chat', '新对话')
  })

  const RECENT_KEY = 'o2-recent-q'

  const recent = ref(loadRecent())

  function loadRecent() {
    try {
      const raw = JSON.parse(localStorage.getItem(RECENT_KEY) || localStorage.getItem('zdk-recent-q') || '[]')
      return Array.isArray(raw) ? raw.filter((x) => typeof x === 'string' && x.trim()).slice(0, 4) : []
    } catch (e) {
      return []
    }
  }

  function rememberQuery(text) {
    const t = (text || '').trim()
    if (!t) return
    const next = recent.value.filter((x) => x !== t && !t.startsWith(x) && !x.startsWith(t))
    next.unshift(t)
    recent.value = next.slice(0, 4)
    localStorage.setItem(RECENT_KEY, JSON.stringify(recent.value))
  }

  const askExamples = [
    '检查当前工作目录结构并列出体积最大的文件',
    '帮我整理一份结构清晰的方案对比表',
    '检索本地文档库中与当前主题相关的资料',
  ]

  const pageTitle = computed(() => {
    const map = {
      search: L('Search', '检索'),
      ask: L('Ask', '问答'),
      tradingview: L('TradingView', '超级图表'),
      dashboard: dashMarketsMode.value ? L('Markets', '行情') : L('Dashboard', '看板'),
      backtest: L('Backtest', '回测'),
      news: L('News', '新闻流'),
      browser: L('Browser', '浏览器'),
      catalog: L('Library', '知识库'),
      settings: L('Settings', '设置'),
    }
    return map[tab.value] || 'O2'
  })

  function pageUrl(docId, page, chunkId, zoom) {
    const p = new URLSearchParams({ doc_id: docId, page: page || 1 })
    if (chunkId) p.set('chunk_id', chunkId)
    p.set('zoom', zoom || 1.25)
    p.set('bg', 'w')
    return '/api/page?' + p.toString()
  }

  function pickExample(s) {
    q.value = s
    doSearch()
  }

  let searchTimer = 0

  let searchSeq = 0

  watch(q, (v) => {
    clearTimeout(searchTimer)
    if (!(v || '').trim()) {
      doSearch()
      return
    }
    searchTimer = setTimeout(() => { doSearch() }, 280)
  })

  async function doSearch() {
    clearTimeout(searchTimer)
    const text = (q.value || '').trim()
    const seq = ++searchSeq
    if (!text) {
      searched.value = false
      results.value = []
      loading.value = false
      return
    }
    searched.value = true
    loading.value = true
    try {
      const p = new URLSearchParams({ q: text })
      if (filters.project) p.set('project', filters.project)
      if (filters.doc_type) p.set('doc_type', filters.doc_type)
      if (filters.chunk_type) p.set('chunk_type', filters.chunk_type)
      if (filters.dept) p.set('dept', filters.dept)
      if (filters.status) p.set('status', filters.status)
      if (filters.category) p.set('category', filters.category)
      const rs = await api.get('/api/search?' + p.toString())
      if (seq !== searchSeq) return
      results.value = rs
      rememberQuery(text)
    } finally {
      if (seq === searchSeq) loading.value = false
    }
  }

  const searchInputEl = ref(null)

  const askInputEl = ref(null)

  const SHORTCUTS_KEY = 'o2_shortcuts_v1'

  const SHORTCUT_SPECS = [
    { id: 'send_message', group: 'chat', groupTitle: '问答与检索', title: '发送提问 / 提交搜索', desc: '在问答输入框或检索框中立即提交当前内容', default: 'Enter', editable: true },
    { id: 'newline', group: 'chat', groupTitle: '问答与检索', title: '输入框换行', desc: '在问答多行输入框中插入换行符而不直接发送', default: 'Shift+Enter', editable: true },
    { id: 'new_chat', group: 'chat', groupTitle: '问答与检索', title: '新建会话', desc: '在任意页面快速创建并切换到新对话', default: 'Ctrl+N', editable: true },
    { id: 'stop_generation', group: 'chat', groupTitle: '问答与检索', title: '停止当前生成', desc: '当 AI 正在回答时立即中止当前生成轮次', default: 'Escape', editable: true },
    { id: 'focus_input', group: 'chat', groupTitle: '问答与检索', title: '聚焦输入框', desc: '将光标定位到当前问答或检索输入框', default: 'Ctrl+K', editable: true },
    { id: 'open_settings', group: 'nav', groupTitle: '界面与视图', title: '打开 / 退出设置', desc: '快速切换设置页面与工作区视图', default: 'Ctrl+,', editable: true },
    { id: 'toggle_theme', group: 'nav', groupTitle: '界面与视图', title: '切换明暗主题', desc: '在浅色工作台与深色终端主题之间一键切换', default: 'Ctrl+Shift+L', editable: true },
    { id: 'toggle_history', group: 'nav', groupTitle: '界面与视图', title: '打开历史会话', desc: '展开或收起历史会话浏览面板', default: 'Ctrl+H', editable: true },
    { id: 'canvas_zoom', group: 'doc', groupTitle: '文档查阅与导航', title: '原文画布无级缩放', desc: '在文档详情抽屉「原文视图」下放大或缩小原页画布（60% ~ 300%）', default: 'Ctrl+滚轮', editable: false },
    { id: 'canvas_pan', group: 'doc', groupTitle: '文档查阅与导航', title: '原文画布抓手平移', desc: '放大 PDF 或工程图纸后，按住鼠标左键拖拽即可任意方向平移画布', default: '鼠标左键拖拽', editable: false },
  ]

  const SHORTCUT_SPEC_MAP = Object.fromEntries(SHORTCUT_SPECS.map((s) => [s.id, s]))

  function loadShortcutOverrides() {
    try {
      const raw = localStorage.getItem(SHORTCUTS_KEY)
      const obj = raw ? JSON.parse(raw) : {}
      return (obj && typeof obj === 'object') ? obj : {}
    } catch (e) {
      return {}
    }
  }

  const shortcutOverrides = reactive(loadShortcutOverrides())

  const recordingShortcutId = ref('')

  function saveShortcutOverrides() {
    try {
      localStorage.setItem(SHORTCUTS_KEY, JSON.stringify(shortcutOverrides))
    } catch (e) {}
  }

  function getShortcutCombo(id) {
    const spec = SHORTCUT_SPEC_MAP[id]
    if (!spec) return ''
    return shortcutOverrides[id] || spec.default
  }

  function isShortcutModified(id) {
    const spec = SHORTCUT_SPEC_MAP[id]
    return !!(spec && shortcutOverrides[id] && shortcutOverrides[id] !== spec.default)
  }

  const hasCustomShortcuts = computed(() => SHORTCUT_SPECS.some((s) => s.editable && isShortcutModified(s.id)))

  const shortcutGroups = computed(() => {
    const groups = []
    const byKey = {}
    for (const s of SHORTCUT_SPECS) {
      if (!byKey[s.group]) {
        byKey[s.group] = { key: s.group, title: s.groupTitle, items: [] }
        groups.push(byKey[s.group])
      }
      byKey[s.group].items.push(s)
    }
    return groups
  })

  function shortcutTokens(combo) {
    if (!combo) return []
    if (combo === '+') return ['+']
    return combo.split('+').filter(Boolean)
  }

  function formatKeyEvent(e) {
    if (!e || !e.key) return ''
    const k = e.key
    if (['Control', 'Shift', 'Alt', 'Meta'].includes(k)) return ''
    const parts = []
    if (e.ctrlKey || e.metaKey) parts.push('Ctrl')
    if (e.altKey) parts.push('Alt')
    if (e.shiftKey) parts.push('Shift')
    let keyLabel = k
    if (k === ' ') keyLabel = 'Space'
    else if (k.length === 1) keyLabel = k.toUpperCase()
    else if (k === 'ArrowUp') keyLabel = 'Up'
    else if (k === 'ArrowDown') keyLabel = 'Down'
    else if (k === 'ArrowLeft') keyLabel = 'Left'
    else if (k === 'ArrowRight') keyLabel = 'Right'
    parts.push(keyLabel)
    return parts.join('+')
  }

  function onShortcutContext(e, spec) {
    if (!spec || !spec.editable) return
    e.preventDefault()
    recordingShortcutId.value = spec.id
  }

  function resetShortcut(id) {
    delete shortcutOverrides[id]
    saveShortcutOverrides()
    if (recordingShortcutId.value === id) recordingShortcutId.value = ''
    message.success('已恢复默认快捷键')
  }

  function resetAllShortcuts() {
    for (const k of Object.keys(shortcutOverrides)) delete shortcutOverrides[k]
    saveShortcutOverrides()
    recordingShortcutId.value = ''
    message.success('已恢复全部默认快捷键')
  }

  function focusActiveInput() {
    if (tab.value === 'catalog' && catalogViewMode.value === 'search') {
      searchInputEl.value && searchInputEl.value.focus && searchInputEl.value.focus()
      return
    }
    const railActive = !!(ctx.activeChatHost && ctx.activeChatHost.value === 'rail')
    if (tab.value !== 'ask' && !railActive) tab.value = 'ask'
    nextTick(() => {
      if (typeof ctx.focusActiveChatInput === 'function') ctx.focusActiveChatInput()
      else askInputEl.value && askInputEl.value.focus && askInputEl.value.focus()
    })
  }

  function onAskKeydown(e) {
    if (e.isComposing || e.keyCode === 229) return
    const combo = formatKeyEvent(e)
    if (!combo) return
    if (combo === getShortcutCombo('newline')) {
      if (combo !== 'Shift+Enter') {
        e.preventDefault()
        ctx.question.value = (ctx.question.value || '') + '\n'
      }
      return
    }
    if (combo === getShortcutCombo('send_message')) {
      e.preventDefault()
      ctx.send()
    }
  }

  function onSearchKeydown(e) {
    if (e.isComposing || e.keyCode === 229) return
    const combo = formatKeyEvent(e)
    if (combo && combo === getShortcutCombo('send_message')) {
      e.preventDefault()
      doSearch()
    }
  }

  function onGlobalKeyDown(e) {
    if (recordingShortcutId.value) {
      e.preventDefault()
      e.stopPropagation()
      if (e.key === 'Escape') {
        recordingShortcutId.value = ''
        return
      }
      const combo = formatKeyEvent(e)
      if (!combo) return
      const conflict = SHORTCUT_SPECS.find((s) => s.editable && s.id !== recordingShortcutId.value && getShortcutCombo(s.id) === combo)
      if (conflict) {
        message.warning(`快捷键 ${combo} 已被「${conflict.title}」占用`)
        return
      }
      const targetId = recordingShortcutId.value
      const spec = SHORTCUT_SPEC_MAP[targetId]
      if (spec && combo === spec.default) delete shortcutOverrides[targetId]
      else shortcutOverrides[targetId] = combo
      saveShortcutOverrides()
      recordingShortcutId.value = ''
      message.success(`已设置「${spec ? spec.title : targetId}」为 ${combo}`)
      return
    }
    if (e.isComposing || e.keyCode === 229) return
    const combo = formatKeyEvent(e)
    if (!combo) return
    if (combo === getShortcutCombo('stop_generation') && ctx.asking.value) {
      e.preventDefault()
      ctx.stopAsk()
      return
    }
    if (combo === getShortcutCombo('new_chat')) {
      e.preventDefault()
      ctx.newChat()
      return
    }
    if (combo === getShortcutCombo('focus_input')) {
      e.preventDefault()
      focusActiveInput()
      return
    }
    if (combo === getShortcutCombo('open_settings')) {
      e.preventDefault()
      tab.value = tab.value === 'settings' ? (ctx.lastAppTab.value || 'ask') : 'settings'
      return
    }
    if (combo === getShortcutCombo('toggle_theme')) {
      e.preventDefault()
      ctx.toggleTheme()
      return
    }
    if (combo === getShortcutCombo('toggle_history')) {
      e.preventDefault()
      if (ctx.activeChatHost && ctx.activeChatHost.value === 'rail') {
        if (typeof ctx.toggleRailHistory === 'function') ctx.toggleRailHistory()
      } else if (tab.value !== 'ask') {
        tab.value = 'ask'
        chatSiderOpen.value = true
      } else {
        toggleChatSider()
      }
    }
  }

  onMounted(() => window.addEventListener('keydown', onGlobalKeyDown, true))

  onBeforeUnmount(() => window.removeEventListener('keydown', onGlobalKeyDown, true))

  return Object.assign(ctx, {
    tab,
    pulseSettings,
    askInputEl,
    facets,
    pulseChunks,
    stats,
    dashMarketsMode,
    tradingViewAlive,
    catalogViewMode,
    navTab,
    railHovered,
    chatSiderOpen,
    toggleChatSider,
    activeChatTitle,
    switchNavTab,
    q,
    loading,
    results,
    searched,
    filters,
    theme,
    navs,
    navGroups,
    recent,
    askExamples,
    pageTitle,
    pickExample,
    paneOn,
    settingsOn,
    chunkOn,
    doSearch,
    pageUrl,
    searchInputEl,
    shortcutGroups,
    recordingShortcutId,
    hasCustomShortcuts,
    getShortcutCombo,
    isShortcutModified,
    shortcutTokens,
    onShortcutContext,
    resetShortcut,
    resetAllShortcuts,
    onAskKeydown,
    onSearchKeydown,
    antdLocale,
    openDashboardMarketsPage,
    uiTempo,
    quantSyncStore,
    zhCN,
    ICO,
    EFFORTS,
    chatAscii: CHAT_ASCII,
    DOC_TYPE_SPECS,
    INGEST_ACCEPT,
    i18nStore,
    isEn,
    L,
    newsTitle,
    newsSummary,
    newsContent,
    entityName,
    geoTitle,
    geoOutcome,
    geoTopOutcome,
    translateTextToEn,
    marketColorStore,
  })
}
