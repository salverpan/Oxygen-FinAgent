import { reactive, ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue/dist/vue.esm-bundler.js'
import { uiConfirm } from '../components/ui/index.js'
import { L, readSavedLocalLang, setUiLanguage, detectUserLang } from '../i18n.js'
import { ICO } from '../core/constants.js'
import { api } from '../core/api.js'
import { auiMessage as message } from '../aui_components.js'
import { pushUndoToast, clipUndoLabel } from '../undo_toast.js'

export function useSettings(ctx) {
  const cfg = reactive({
    base_url: '', api_key: '', model: '', src_root: '', effort: 'high',
    provider_id: '', context: '',
    temperature: 0.1, top_k: 8,
    providers: [],
    embed_providers: [],
    embed_provider_id: '',
    embed_model: '',
    embed_use: false,
    embed_running: false,
    search_providers: [],
    search_provider_id: 'deepseek',
    api_connectors: [],
    api_key_set: false, paddle_token: '', paddle_token_set: false,
    shell: true, browser: true, api_call: true,
    web_search: true,
    web_search_mode: 'auto',
    web_search_read_url: true,
    web_search_count: 8,
    web_search_base_url: '',
    web_search_api_key: '',
    web_search_api_key_set: false,
    web_search_deepseek_ready: false,
    pdf_ocr_mode: 'smart',
    batch_concurrency: 3,
    batch_fast_meta: false,
    browser_download_mode: 'sandbox',
    auto_clean_temp: true,
    auto_check_updates: true,
    app_version: '0.1.0',
    ui_density: 'default',
    ui_theme: 'light',
    ui_language: '',
    default_tab: 'ask',
    followup_mode: 'steer',
    news_enabled: true,
    news_auto_translate: true,
    news_refresh_minutes: 15,
    news_llm_provider_id: '',
    news_llm_model: '',
    news_rsshub_base: 'https://rsshub.app',
    news_glossary: [],
    dashboard_layout: null,
    market_proxy: '',
    market_source_mode: 'auto',
    detected_system_proxy: '',
    db_path: '',
  })

  const protocols = ref([
    { id: 'openai', label: 'OpenAI 兼容 (v1/chat/completions)' },
    { id: 'anthropic', label: 'Anthropic Messages (v1/messages)' },
    { id: 'gemini', label: 'Google Gemini' },
  ])

  const embedProtocols = ref([
    { id: 'openai', label: 'OpenAI 兼容 (v1/embeddings)' },
    { id: 'dashscope', label: '通义千问 DashScope 原生' },
  ])

  const apiProtocols = ref([
    { id: 'rest', label: 'REST / HTTP JSON' },
    { id: 'graphql', label: 'GraphQL' },
    { id: 'jsonrpc', label: 'JSON-RPC 2.0' },
    { id: 'form', label: 'Form 表单 (urlencoded / multipart)' },
    { id: 'soap', label: 'SOAP / XML' },
    { id: 'sse', label: 'SSE / EventStream / NDJSON' },
  ])

  const apiAuthTypes = ref([
    { id: 'none', label: '无（免费 / 公开 API，无需密钥）' },
    { id: 'bearer', label: 'Bearer / Token Header (Authorization)' },
    { id: 'header', label: '自定义 Header (X-Api-Key 等)' },
    { id: 'query', label: 'Query 参数 (api_key / key 等)' },
    { id: 'basic', label: 'HTTP Basic (账号 + 密码)' },
    { id: 'hmac_sha256', label: 'HMAC-SHA256 签名 (交易所 / 企业网关)' },
    { id: 'oauth2_client_credentials', label: 'OAuth2 企业令牌' },
    { id: 'cookie', label: 'Cookie 凭证' },
  ])

  const apiCategories = [
    { id: 'macro', label: '宏观与汇率' },
    { id: 'market', label: '行情与公司' },
    { id: 'filings', label: '披露与主体' },
    { id: 'trade', label: '贸易与航运' },
    { id: 'news', label: '新闻与事件' },
    { id: 'reference', label: '文献资料' },
    { id: 'geo', label: '天气与地理' },
    { id: 'dev', label: '开发' },
    { id: 'other', label: '其他' },
  ]

  const apiCategoryByName = {
    fred: 'macro', eia: 'macro', treasuryfiscaldata: 'macro', bls: 'macro',
    ecb: 'macro', worldbank: 'macro', frankfurter: 'macro',
    yahoofinance: 'market', fmp: 'market', finnhub: 'market', eastmoney: 'market',
    eastmoneyhistory: 'market', coingecko: 'market', tushare: 'market',
    gleif: 'filings', secedgar: 'filings',
    comtrade: 'trade', comtradepreview: 'trade', imfportwatch: 'trade',
    vesselapi: 'trade', digitrafficais: 'trade',
    gdelt: 'news', hackernews: 'news',
    wikipedia: 'reference', openalex: 'reference', crossref: 'reference',
    openmeteo: 'geo', nws: 'geo', usgs: 'geo',
    github: 'dev', pypi: 'dev',
  }

  const apiCategoryKeywords = {
    macro: ['fred', 'stlouisfed', 'eia', 'treasury', 'fiscaldata', 'bls', 'ecb', 'worldbank', 'frankfurter', 'imf', 'oecd', 'pbc', 'gdp', 'cpi', 'ppi', 'inflation', 'forex', 'currency', 'fx', 'macro', '宏观', '汇率', '利率', '央行', '统计局', '通胀', '国债', '外汇'],
    market: ['yahoofinance', 'fmp', 'finnhub', 'eastmoney', 'coingecko', 'tushare', 'akshare', 'binance', 'okx', 'stock', 'quote', 'ticker', 'kline', 'equity', 'etf', 'fund', 'crypto', 'futures', 'market', '行情', '股票', '证券', '基金', '期货', 'k线', '股价', '市值', '交易所'],
    filings: ['gleif', 'secedgar', 'sec.gov', 'edgar', 'cninfo', 'qichacha', 'tianyancha', 'lei', '10-k', '10-q', 'filing', 'disclosure', '披露', '公告', '巨潮', '企查查', '天眼查', '工商', '主体', '招股书', '年报'],
    trade: ['comtrade', 'portwatch', 'vessel', 'digitraffic', 'ais', 'customs', 'tariff', 'freight', 'shipping', 'container', 'port', 'logistics', 'bdi', 'scfi', 'cargo', '贸易', '航运', '船舶', '港口', '海关', '进出口', '关税', '物流', '货运', '运价', '集装箱', '供应链'],
    news: ['gdelt', 'hackernews', 'newsapi', 'rss', 'feed', 'headline', 'reuters', 'bloomberg', 'tass', 'sentiment', '新闻', '资讯', '快讯', '舆情', '事件', '头条', '情报'],
    reference: ['wikipedia', 'openalex', 'crossref', 'arxiv', 'pubmed', 'doi', 'scholar', 'paper', 'journal', '文献', '百科', '论文', '期刊', '学术', '专利'],
    geo: ['openmeteo', 'open-meteo', 'nws', 'weather', 'usgs', 'qweather', 'amap', 'mapbox', 'climate', 'earthquake', 'geocode', '天气', '气象', '预报', '地理', '地图', '高德', '经纬度', '地震'],
    dev: ['github', 'gitlab', 'pypi', 'npmjs', 'docker', 'cloudflare', 'dns', 'ipinfo', 'repos', '开发', '代码', '仓库', '镜像', '域名'],
  }

  function inferApiCategory(name, baseUrl, notes, endpoints) {
    const key = String(name || '').trim().toLowerCase().replace(/\s+/g, '')
    if (apiCategoryByName[key]) return apiCategoryByName[key]
    const epStr = Array.isArray(endpoints)
      ? endpoints.slice(0, 20).map((e) => `${e.path || ''} ${e.summary || ''}`).join(' ').toLowerCase()
      : ''
    const nLow = String(name || '').toLowerCase()
    const uLow = String(baseUrl || '').toLowerCase()
    const descLow = String(notes || '').toLowerCase()
    let best = 'other'
    let bestScore = 0
    for (const [catId, kws] of Object.entries(apiCategoryKeywords)) {
      let sc = 0
      for (const kw of kws) {
        if (nLow.includes(kw) || key.includes(kw)) sc += 6
        if (uLow.includes(kw)) sc += 5
        if (descLow.includes(kw)) sc += 3
        if (epStr.includes(kw)) sc += 2
      }
      if (sc > bestScore) {
        bestScore = sc
        best = catId
      }
    }
    return bestScore >= 3 ? best : 'other'
  }

  const apiPresets = ref([
    { id: 'public', name: '公开 REST API', protocol: 'rest', base_url: 'https://', auth_type: 'none', allow_write: false, notes: '免费、无需 Key 的公开接口。保存后会出现在「已接入 API」目录中，提醒 AI 优先走这条渠道。' },
    { id: 'rest_bearer', name: 'Bearer REST API', protocol: 'rest', base_url: 'https://', auth_type: 'bearer', auth_prefix: 'Bearer', allow_write: false, notes: '通用 Bearer 鉴权 REST / 数据库接口。' },
    { id: 'fred', name: 'FRED', protocol: 'rest', base_url: 'https://api.stlouisfed.org', auth_type: 'query', query_name: 'api_key', allow_write: false, notes: '美联储圣路易斯 FRED。例：GET /fred/series/observations?series_id=FEDFUNDS&file_type=json' },
    { id: 'binance', name: 'Binance', protocol: 'rest', base_url: 'https://api.binance.com', auth_type: 'hmac_sha256', header_name: 'X-MBX-APIKEY', signature_param: 'signature', allow_write: false, notes: '币安接口。行情可匿名 GET /api/v3/ticker/24hr；账户自动 HMAC-SHA256 签名。' },
    { id: 'graphql', name: 'GraphQL API', protocol: 'graphql', base_url: 'https://', auth_type: 'bearer', allow_write: false, notes: '通用 GraphQL 端点。调用时传 graphql_query 与 graphql_variables。' },
    { id: 'jsonrpc', name: 'JSON-RPC 2.0', protocol: 'jsonrpc', base_url: 'https://', auth_type: 'none', allow_write: false, notes: '通用 JSON-RPC 2.0 接口。调用时传 rpc_method 与 rpc_params。' },
    { id: 'oauth2', name: 'OAuth2 / 企业应用', protocol: 'rest', base_url: 'https://', auth_type: 'oauth2_client_credentials', token_url: 'https://', allow_write: false, notes: '自动向 token_url 换取并缓存 access_token，兼容标准 OAuth2、飞书、钉钉、企业微信等。' },
  ])

  const EMBED_PRESET_SPEC = {
    qwen: {
      id: 'qwen', name: '千问 AI', preset: 'qwen', protocol: 'openai',
      base_url: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
      models: [
        { id: 'text-embedding-v4', label: 'text-embedding-v4' },
        { id: 'text-embedding-v3', label: 'text-embedding-v3' },
        { id: 'text-embedding-v2', label: 'text-embedding-v2' },
      ],
    },
    siliconflow: {
      id: 'siliconflow', name: '硅基流动', preset: 'siliconflow', protocol: 'openai',
      base_url: 'https://api.siliconflow.cn/v1',
      models: [
        { id: 'BAAI/bge-m3', label: 'BGE-M3' },
        { id: 'BAAI/bge-large-zh-v1.5', label: 'BGE Large 中文' },
        { id: 'Qwen/Qwen3-Embedding-8B', label: 'Qwen3 Embedding 8B' },
        { id: 'Qwen/Qwen3-Embedding-4B', label: 'Qwen3 Embedding 4B' },
      ],
    },
    openrouter: {
      id: 'openrouter', name: 'OpenRouter', preset: 'openrouter', protocol: 'openai',
      base_url: 'https://openrouter.ai/api/v1',
      models: [
        { id: 'openai/text-embedding-3-small', label: 'OpenAI Embedding 3 Small' },
        { id: 'openai/text-embedding-3-large', label: 'OpenAI Embedding 3 Large' },
        { id: 'qwen/qwen3-embedding-8b', label: 'Qwen3 Embedding 8B' },
      ],
    },
  }

  const searchProtocols = ref([
    { id: 'deepseek', label: 'DeepSeek 官方 (Search / Fetch API)', requires_key: true },
    { id: 'bocha', label: '博查 AI Search (v1/web-search)', requires_key: true },
    { id: 'tavily', label: 'Tavily Search (/search & /extract)', requires_key: true },
    { id: 'serper', label: 'Serper.dev Google (/search)', requires_key: true },
    { id: 'brave', label: 'Brave Search (/res/v1/web/search)', requires_key: true },
    { id: 'exa', label: 'Exa.ai 语义搜索 (/search)', requires_key: true },
    { id: 'jina', label: 'Jina Search & Reader (s.jina.ai)', requires_key: false },
    { id: 'searxng', label: 'SearXNG 开源自建 (/search?format=json)', requires_key: false },
  ])

  const searchPresets = ref([
    { id: 'deepseek', name: 'DeepSeek 官方', protocol: 'deepseek', base_url: 'https://api.deepseek.com', requires_key: true, desc: '官方搜索与读页，可复用 DeepSeek 密钥' },
    { id: 'bocha', name: '博查 AI Search', protocol: 'bocha', base_url: 'https://api.bochaai.com', requires_key: true, desc: '中文联网搜索，国内直连' },
    { id: 'tavily', name: 'Tavily', protocol: 'tavily', base_url: 'https://api.tavily.com', requires_key: true, desc: 'AI 搜索与网页正文抽取' },
    { id: 'serper', name: 'Serper (Google)', protocol: 'serper', base_url: 'https://google.serper.dev', requires_key: true, desc: 'Google 搜索接口' },
    { id: 'brave', name: 'Brave Search', protocol: 'brave', base_url: 'https://api.search.brave.com', requires_key: true, desc: '独立索引搜索接口' },
    { id: 'exa', name: 'Exa.ai', protocol: 'exa', base_url: 'https://api.exa.ai', requires_key: true, desc: '语义神经搜索' },
    { id: 'jina', name: 'Jina Search', protocol: 'jina', base_url: 'https://s.jina.ai', requires_key: false, desc: '搜索与 Markdown 读页（免 Key 可用）' },
    { id: 'searxng', name: 'SearXNG 自建', protocol: 'searxng', base_url: 'http://127.0.0.1:8080', requires_key: false, desc: '开源自建聚合搜索（免 Key）' },
  ])

  const settingsPid = ref('')

  const settingsEmbedPid = ref('')

  const settingsSearchPid = ref('')

  const settingsApiId = ref('')

  const lastAppTab = ref('ask')

  const settingsSearch = ref('')

  const settingsPrimary = computed(() => [
    { key: 'general', label: L('General', '通用') },
    { key: 'shortcuts', label: L('Shortcuts', '快捷键') },
    { key: 'llm', label: L('Providers', '提供商') },
    { key: 'models', label: L('Models', '模型') },
    { key: 'embed', label: L('Embeddings', '向量引擎') },
    { key: 'search', label: L('Web Search', '搜索引擎') },
    { key: 'api', label: L('External APIs', '外部 API') },
    { key: 'news', label: L('Markets & News', '行情与新闻') },
    { key: 'ocr', label: L('Documents & OCR', '文档与导入') },
    { key: 'storage', label: L('Browser & Storage', '浏览器与存储') },
    { key: 'about', label: L('About', '关于') },
  ])

  const ocSettingsGroups = computed(() => [
    {
      label: L('AI Core', 'AI 核心'),
      items: [
        { key: 'providers', label: L('Providers & Keys', '服务商与密钥'), icon: ICO.provider },
        { key: 'models', label: L('Default Models', '默认模型'), icon: ICO.sparkle },
        { key: 'tools', label: L('Tools & Permissions', 'AI 工具与权限'), icon: ICO.globe },
      ],
    },
    {
      label: L('Modules', '业务模块'),
      items: [
        { key: 'news', label: L('Markets & News', '情报与行情'), icon: ICO.rss },
        { key: 'ocr', label: L('Library & OCR', '知识库与导入'), icon: ICO.library },
      ],
    },
    {
      label: L('App & System', '应用与系统'),
      items: [
        { key: 'general', label: L('General & Appearance', '常规与外观'), icon: ICO.manage },
        {
          key: 'about',
          label: L('Storage & About', '存储与关于'),
          icon: ICO.info,
          badge: () => (updateState.has_update ? L('Update', '有更新') : ''),
        },
      ],
    },
  ])

  const OC_SECTION_META = computed(() => ({
    providers: {
      title: L('Providers & Keys', '服务商与密钥'),
      desc: L('Manage API keys and endpoints for chat, web search, and embeddings', '统一管理对话、搜索与向量三类渠道的密钥和接口地址'),
      keywords: 'providers 服务商 渠道 密钥 api key base url deepseek openai anthropic claude gemini 千问 智谱 硅基流动 search 搜索 联网 博查 bocha tavily serper google brave exa jina searxng embedding embeddings 向量 语义 bge 向量化',
    },
    llm: {
      title: L('Chat Providers', '对话渠道'),
      desc: L('LLM endpoints, protocols, API keys, and channel models', '大模型渠道、协议、密钥与可用模型列表'),
      keywords: 'providers 提供商 渠道 对话 大模型 llm api key 密钥 base url deepseek openai anthropic claude gemini 千问 智谱 硅基流动 同步模型',
    },
    search_ch: {
      title: L('Search Providers', '搜索渠道'),
      desc: L('Web search API channels and credentials', '联网搜索引擎接口与密钥'),
      keywords: 'search 搜索 引擎 渠道 联网 web_search deepseek 博查 bocha tavily serper google brave exa jina searxng api key base url',
    },
    embed_ch: {
      title: L('Embedding Providers', '向量渠道'),
      desc: L('Semantic embedding channels, keys, and models', '语义向量渠道、密钥与模型'),
      keywords: 'embedding embeddings 向量 渠道 语义 检索 bge 千问 硅基流动 向量化 api key base url',
    },
    models: {
      title: L('Default Models', '默认模型'),
      desc: L('Assign models by role and configure reasoning and retrieval defaults', '按用途分配主力对话、后台处理、默认搜索与向量引擎'),
      keywords: 'models 默认 模型 分工 推理 reasoning 视觉 vision 思考 深度 effort 温度 temperature top_k 召回 切片 翻译 抽取 后台 搜索引擎 向量 语义 启用',
    },
    tools: {
      title: L('Tools & Permissions', 'AI 工具与权限'),
      desc: L('Capability switches, follow-up behavior, and external API connectors', '对话工具权限开关、联网搜索开关与外部 API 连接器'),
      keywords: 'tools 工具 权限 permissions 消息 队列 引导 浏览器 powershell 终端 联网 搜索 web_search web_fetch external api 外部 连接器 connector openapi swagger fred 汇率 行情 鉴权 bearer oauth2 hmac',
    },
    perms: {
      title: L('Tool Permissions', '工具权限'),
      desc: L('Follow-up behavior, built-in tools, and web search toggle', '后续消息行为、工具开关与联网搜索设置'),
      keywords: 'tools 工具 权限 permissions 消息 队列 引导 浏览器 powershell 终端 联网 搜索 web_search web_fetch 自动读取链接 deepseek',
    },
    api: {
      title: L('External APIs', '外部 API'),
      desc: L('REST, GraphQL, and JSON-RPC connectors', '外部数据源连接器管理'),
      keywords: 'external api 外部 连接器 connector openapi swagger fred 汇率 行情 鉴权 bearer oauth2 hmac',
    },
    news: {
      title: L('Markets & News', '情报与行情'),
      desc: L('Market sources, proxy, news ingestion, RSS feeds, and glossary', '行情源、代理、情报抓取策略、RSS 订阅与术语表'),
      keywords: 'markets news 行情 新闻 rss opml 翻译 translate 代理 proxy yahoo tushare 情报 终端 术语表 glossary rsshub dashboard 看板 抓取 索引',
    },
    news_market: {
      title: L('Markets & Proxy', '行情与代理'),
      desc: L('Primary market data source and network proxy', '行情主源与网络代理'),
      keywords: 'markets 行情 数据源 主源 代理 proxy yahoo tushare',
    },
    news_ingest: {
      title: L('News Ingestion', '情报抓取'),
      desc: L('Terminal toggle, auto-translation, schedule, and index maintenance', '情报终端开关、抓取频率、RSSHub 与索引维护'),
      keywords: 'news 情报 终端 抓取 频率 自动翻译 实体抽取 rsshub 索引 重建',
    },
    news_feeds: {
      title: L('RSS Feeds', 'RSS 订阅源'),
      desc: L('Manage RSS/Atom feeds and OPML import/export', '管理 RSS/Atom 订阅源与 OPML 导入导出'),
      keywords: 'rss atom opml 订阅源 预设源',
    },
    news_glossary: {
      title: L('Glossary', '术语表'),
      desc: L('Standard translations for finance and logistics terms', '财经与航运专有术语译名表'),
      keywords: 'glossary 术语表 翻译 译名',
    },
    ocr: {
      title: L('Library & OCR', '知识库与导入'),
      desc: L('OCR parsing, batch import, source folder, and index maintenance', 'OCR 识别、批量导入、文件源目录与索引维护'),
      keywords: 'documents ocr 文档 文字识别 paddle token 扫描件 pdf 批量 导入 batch concurrency 并发 快速元数据 文件源 文件夹 索引 重建 清空 src_root',
    },
    general: {
      title: L('General & Appearance', '常规与外观'),
      desc: L('Language, theme, layout, motion tempo, and keyboard shortcuts', '界面语言、深浅主题、布局密度、动效与快捷键'),
      keywords: 'general 通用 常规 language 语言 english chinese 英文 中文 偏好 外观 主题 浅色 深色 light dark 涨跌 配色 界面 布局 layout 密度 默认 启动 动效 tempo shortcuts 快捷键 键盘 keyboard enter shift 缩放 平移 拖拽',
    },
    appearance: {
      title: L('Appearance & Preferences', '外观与偏好'),
      desc: L('Language, theme, layout, and default landing view', '界面语言、深浅主题、布局密度与默认首页'),
      keywords: 'general 通用 常规 language 语言 english chinese 英文 中文 偏好 外观 主题 浅色 深色 light dark 涨跌 配色 界面 布局 layout 密度 默认 启动 动效 tempo',
    },
    shortcuts: {
      title: L('Shortcuts', '快捷键'),
      desc: L('Keyboard shortcuts across chat and workspace', '全局与对话键盘快捷键'),
      keywords: 'shortcuts 快捷键 键盘 keyboard enter shift 缩放 平移 拖拽',
    },
    storage: {
      title: L('Browser & Storage', '下载与缓存'),
      desc: L('Downloads, temp cleanup, and local cache', '下载目录、临时回收与缓存'),
      keywords: 'browser storage 浏览器 存储 缓存 cache 下载 downloads 临时文件 uploads 截图 cookie 登录态 清理 空间',
    },
    about: {
      title: L('Storage & About', '存储与关于'),
      desc: L('Software updates, local paths, downloads, and cache management', '版本更新、运行路径、浏览器下载与本地缓存清理'),
      keywords: 'about 关于 版本 version 更新 update 检查更新 升级 upgrade github release 数据库 sqlite 路径 profile browser storage 浏览器 存储 缓存 cache 下载 downloads 临时文件 uploads 截图 cookie 登录态 清理 空间',
    },
  }))

  const settingsSection = ref('general')
  const settingsProvidersTab = ref('llm') // llm | search | embed
  const settingsToolsTab = ref('perms') // perms | api
  const settingsNewsTab = ref('market') // market | ingest | feeds | glossary
  const settingsGeneralTab = ref('appearance') // appearance | shortcuts
  const settingsAboutTab = ref('about') // about | storage
  const settingsModelsTab = settingsProvidersTab // backward-compat alias

  const settingsFold = reactive({
    llmConn: false,
    searchConn: false,
    embedConn: false,
    modelAdv: false,
    searchAdv: false,
    newsAdv: false,
  })
  const providerModelFilter = ref('')
  watch(settingsPid, () => { providerModelFilter.value = '' })
  const filteredCurrentProviderModels = computed(() => {
    const list = (currentProvider.value && currentProvider.value.models) || []
    const qStr = (providerModelFilter.value || '').trim().toLowerCase()
    if (!qStr) return list
    return list.filter((m) =>
      String(m.id || '').toLowerCase().includes(qStr)
      || String(m.label || '').toLowerCase().includes(qStr)
    )
  })

  const ocActiveMeta = computed(() => OC_SECTION_META.value[settingsSection.value] || OC_SECTION_META.value.general)

  function _normalizeSettingsKey(key) {
    if (key === 'index') return { sec: 'ocr' }
    if (key === 'appearance') return { sec: 'general', generalTab: 'appearance' }
    if (key === 'shortcuts') return { sec: 'general', generalTab: 'shortcuts' }
    if (key === 'llm') return { sec: 'providers', providersTab: 'llm' }
    if (key === 'search_ch') return { sec: 'providers', providersTab: 'search' }
    if (key === 'embed' || key === 'embed_ch') return { sec: 'providers', providersTab: 'embed' }
    if (key === 'providers') return { sec: 'providers' }
    if (key === 'models') return { sec: 'models' }
    if (key === 'search' || key === 'perms') return { sec: 'tools', toolsTab: 'perms' }
    if (key === 'api') return { sec: 'tools', toolsTab: 'api' }
    if (key === 'tools') return { sec: 'tools' }
    if (key === 'news_market') return { sec: 'news', newsTab: 'market' }
    if (key === 'news_ingest') return { sec: 'news', newsTab: 'ingest' }
    if (key === 'news_feeds') return { sec: 'news', newsTab: 'feeds' }
    if (key === 'news_glossary') return { sec: 'news', newsTab: 'glossary' }
    if (key === 'news') return { sec: 'news' }
    if (key === 'storage') return { sec: 'about', aboutTab: 'storage' }
    if (key === 'about') return { sec: 'about', aboutTab: 'about' }
    return { sec: key || 'general' }
  }

  function _applySettingsMapped(mapped) {
    if (mapped.providersTab) settingsProvidersTab.value = mapped.providersTab
    if (mapped.toolsTab) settingsToolsTab.value = mapped.toolsTab
    if (mapped.newsTab) settingsNewsTab.value = mapped.newsTab
    if (mapped.generalTab) settingsGeneralTab.value = mapped.generalTab
    if (mapped.aboutTab) settingsAboutTab.value = mapped.aboutTab
  }

  function _scrollToSettingsAnchor(anchorKey) {
    if (!anchorKey || anchorKey === settingsSection.value) return
    nextTick(() => requestAnimationFrame(() => {
      const el = document.getElementById('oc-sec-' + anchorKey)
      if (el && typeof el.scrollIntoView === 'function') {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }))
  }

  watch(settingsSection, (val) => {
    const mapped = _normalizeSettingsKey(val)
    _applySettingsMapped(mapped)
    if (mapped.sec !== val) {
      settingsSection.value = mapped.sec
      _scrollToSettingsAnchor(val)
      return
    }
    if (mapped.sec === 'about') { loadCacheStatus(); loadUpdateStatus() }
    if (mapped.sec === 'providers' || mapped.sec === 'models') loadEmbedStatus()
    if (mapped.sec === 'news') { ctx.loadNewsFeeds(); ctx.loadNewsStatus() }
  })

  function isNavMatched(key) {
    const qStr = (settingsSearch.value || '').trim().toLowerCase()
    if (!qStr) return settingsSection.value === key
    const m = OC_SECTION_META.value[key]
    if (!m) return false
    return m.title.toLowerCase().includes(qStr)
      || m.desc.toLowerCase().includes(qStr)
      || m.keywords.toLowerCase().includes(qStr)
  }

  function showSettingsSec(key) {
    const qStr = (settingsSearch.value || '').trim().toLowerCase()
    if (qStr) return isNavMatched(key)
    if (key === 'llm' || key === 'search_ch' || key === 'embed_ch') return settingsSection.value === 'providers'
    if (key === 'models') return settingsSection.value === 'models'
    if (key === 'perms' || key === 'api') return settingsSection.value === 'tools'
    if (key === 'news_market' || key === 'news_ingest' || key === 'news_feeds' || key === 'news_glossary') return settingsSection.value === 'news'
    if (key === 'appearance' || key === 'shortcuts') return settingsSection.value === 'general'
    if (key === 'about' || key === 'storage') return settingsSection.value === 'about'
    return settingsSection.value === key
  }

  function selectSettingsNav(key) {
    const mapped = _normalizeSettingsKey(key)
    settingsSearch.value = ''
    _applySettingsMapped(mapped)
    settingsSection.value = mapped.sec
    if (mapped.sec === 'about') { loadCacheStatus(); loadUpdateStatus() }
    if (mapped.sec === 'providers' || mapped.sec === 'models') loadEmbedStatus()
    if (mapped.sec === 'news') { ctx.loadNewsFeeds(); ctx.loadNewsStatus() }
    if (key !== mapped.sec) _scrollToSettingsAnchor(key)
  }

  function exitSettings() {
    ctx.tab.value = lastAppTab.value && lastAppTab.value !== 'settings' ? lastAppTab.value : 'ask'
  }

  function onSettingsModelPick(val) {
    const parts = String(val || '').split('::')
    if (parts.length === 2) {
      cfg.provider_id = parts[0]
      cfg.model = parts[1]
    }
  }

  const cacheReport = reactive({
    uploads: { bytes: 0, files: 0, path: '' },
    temp_logs: { bytes: 0, files: 0 },
    downloads: { bytes: 0, files: 0, path: '' },
    browser_cache: { bytes: 0, profile_bytes: 0, path: '' },
    ocr_cache: { bytes: 0, files: 0, path: '' },
    database: { bytes: 0, path: '' },
    active_download_dir: '',
  })

  const cacheClearing = ref('')

  const updateState = reactive({
    current_version: '0.1.0',
    install_mode: '',
    repo_url: 'https://github.com/salverpan/Oxygen-FinAgent',
    stage: 'idle',
    stage_message: '',
    has_update: false,
    can_direct_update: true,
    update_channel: '',
    latest_version: '',
    release_name: '',
    release_notes: '',
    release_url: 'https://github.com/salverpan/Oxygen-FinAgent/releases',
    published_at: '',
    asset_name: '',
    asset_size: 0,
    git_branch: '',
    git_commit: '',
    git_remote_commit: '',
    commits_behind: 0,
    commits_ahead: 0,
    incoming_commits: [],
    dirty_files: [],
    downloaded_bytes: 0,
    total_bytes: 0,
    percent: 0,
    speed_bps: 0,
    can_cancel: false,
    last_checked_at: 0,
    error: '',
  })

  const updateChecking = ref(false)
  let updatePollTimer = 0
  let updateReconnectTimer = 0

  const updateBusy = computed(() => (
    updateChecking.value ||
    ['checking', 'downloading', 'verifying', 'installing', 'restarting'].includes(updateState.stage)
  ))

  const updateModeLabel = computed(() => {
    const m = updateState.install_mode
    if (m === 'installer') return L('Windows Installer', '桌面安装版')
    if (m === 'portable') return L('Portable Edition', '绿色便携版')
    if (m === 'git') {
      const br = updateState.git_branch || 'master'
      const cm = updateState.git_commit ? `@${updateState.git_commit}` : ''
      return `${L('Git Source', '源码模式')} · ${br}${cm}`
    }
    if (m === 'source') return L('Source Mode', '源码模式')
    return ''
  })

  const updateCheckedTimeText = computed(() => {
    const ts = Number(updateState.last_checked_at || 0)
    if (!ts) return ''
    try {
      return new Date(ts * 1000).toLocaleString()
    } catch (_e) {
      return ''
    }
  })

  function _applyUpdatePayload(res) {
    if (!res || typeof res !== 'object') return
    const keys = Object.keys(updateState)
    for (const k of keys) {
      if (res[k] !== undefined) updateState[k] = res[k]
    }
  }

  function _stopUpdatePoll() {
    if (updatePollTimer) {
      clearInterval(updatePollTimer)
      updatePollTimer = 0
    }
  }

  function _watchServerReconnect() {
    if (updateReconnectTimer) return
    let attempts = 0
    updateReconnectTimer = setInterval(async () => {
      attempts += 1
      if (attempts > 90) {
        clearInterval(updateReconnectTimer)
        updateReconnectTimer = 0
        return
      }
      try {
        const r = await fetch('/api/update/status', { cache: 'no-store' })
        if (r.ok) {
          const j = await r.json()
          if (j && j.stage !== 'restarting') {
            clearInterval(updateReconnectTimer)
            updateReconnectTimer = 0
            window.location.reload()
          }
        }
      } catch (_e) { /* server is restarting */ }
    }, 1500)
  }

  function _startUpdatePoll() {
    if (updatePollTimer) return
    updatePollTimer = setInterval(async () => {
      try {
        const res = await api.get('/api/update/status')
        if (res && res.ok) {
          _applyUpdatePayload(res)
          if (res.stage === 'restarting') {
            _stopUpdatePoll()
            _watchServerReconnect()
          } else if (!['checking', 'downloading', 'verifying', 'installing'].includes(res.stage)) {
            _stopUpdatePoll()
            if (res.stage === 'error' && res.error) {
              message.error(res.error)
            }
          }
        }
      } catch (_e) {
        if (updateState.stage === 'installing' || updateState.stage === 'restarting') {
          updateState.stage = 'restarting'
          updateState.stage_message = L('Restarting O2…', '正在重启 O2…')
          _stopUpdatePoll()
          _watchServerReconnect()
        }
      }
    }, 450)
  }

  async function loadUpdateStatus() {
    try {
      const res = await api.get('/api/update/status')
      if (res && res.ok) {
        _applyUpdatePayload(res)
        if (['downloading', 'verifying', 'installing'].includes(res.stage)) {
          _startUpdatePoll()
        }
      }
    } catch (_e) { /* ignore */ }
  }

  async function checkForUpdates(silent) {
    if (updateChecking.value) return
    updateChecking.value = true
    updateState.error = ''
    try {
      const res = await api.post('/api/update/check', {})
      if (res && res.ok) {
        _applyUpdatePayload(res)
        if (!silent) {
          if (res.stage === 'error') {
            message.error(res.error || L('Failed to check for updates', '检查更新失败'))
          } else if (res.has_update) {
            message.success(res.stage_message || L('New update available', '发现新版本'))
          } else {
            message.success(res.stage_message || L('You are up to date', '当前已是最新版本'))
          }
        }
      } else if (!silent) {
        message.error((res && res.error) || L('Failed to check for updates', '检查更新失败'))
      }
    } catch (e) {
      updateState.stage = 'error'
      updateState.error = String(e)
      if (!silent) message.error(String(e))
    } finally {
      updateChecking.value = false
    }
  }

  async function applyAppUpdate() {
    try {
      const res = await api.post('/api/update/apply', {})
      if (!res || !res.ok) {
        const err = (res && res.error) || L('Failed to start update', '启动更新失败')
        updateState.error = err
        message.error(err)
        return
      }
      _applyUpdatePayload(res)
      _startUpdatePoll()
    } catch (e) {
      updateState.stage = 'error'
      updateState.error = String(e)
      message.error(String(e))
    }
  }

  async function cancelAppUpdate() {
    try {
      const res = await api.post('/api/update/cancel', {})
      if (res && res.ok) _applyUpdatePayload(res)
      _stopUpdatePoll()
    } catch (_e) { /* ignore */ }
  }

  function openExternalUrl(url) {
    if (!url) return
    try {
      window.open(url, '_blank', 'noopener,noreferrer')
    } catch (_e) { /* ignore */ }
  }

  function formatBytes(bytes) {
    const n = Number(bytes) || 0
    if (n < 1024) return n + ' B'
    if (n < 1024 * 1024) return (n / 1024).toFixed(1) + ' KB'
    if (n < 1024 * 1024 * 1024) return (n / (1024 * 1024)).toFixed(1) + ' MB'
    return (n / (1024 * 1024 * 1024)).toFixed(2) + ' GB'
  }

  async function loadCacheStatus() {
    try {
      const res = await api.get('/api/cache/status')
      if (res && res.ok) {
        if (res.uploads) Object.assign(cacheReport.uploads, res.uploads)
        if (res.temp_logs) Object.assign(cacheReport.temp_logs, res.temp_logs)
        if (res.downloads) Object.assign(cacheReport.downloads, res.downloads)
        if (res.browser_cache) Object.assign(cacheReport.browser_cache, res.browser_cache)
        if (res.ocr_cache) Object.assign(cacheReport.ocr_cache, res.ocr_cache)
        if (res.database) Object.assign(cacheReport.database, res.database)
        cacheReport.active_download_dir = res.active_download_dir || ''
      }
    } catch (e) { /* ignore */ }
  }

  async function runClearCache(target, label) {
    cacheClearing.value = target
    try {
      const res = await api.post('/api/cache/clear', { target })
      if (!res || !res.ok) {
        message.error((res && res.error) || '清理失败')
        return
      }
      if (res.uploads) Object.assign(cacheReport.uploads, res.uploads)
      if (res.temp_logs) Object.assign(cacheReport.temp_logs, res.temp_logs)
      if (res.downloads) Object.assign(cacheReport.downloads, res.downloads)
      if (res.browser_cache) Object.assign(cacheReport.browser_cache, res.browser_cache)
      if (res.ocr_cache) Object.assign(cacheReport.ocr_cache, res.ocr_cache)
      const freed = formatBytes(res.freed_bytes || 0)
      message.success(`已清理${label}（释放 ${freed}）`)
    } catch (e) {
      message.error(String(e))
    } finally {
      cacheClearing.value = ''
    }
  }

  function clearCacheTarget(target, label, needConfirm) {
    if (needConfirm) {
      uiConfirm({
        title: `确认清理${label}？`,
        content: '清理后内置浏览器中已登录的网站会话将被注销，需要重新登录。',
        okText: '确认重置',
        okType: 'danger',
        cancelText: '取消',
        onOk: () => runClearCache(target, label),
      })
      return
    }
    runClearCache(target, label)
  }

  async function openCacheDir(kind) {
    try {
      const res = await api.post('/api/cache/open', { kind })
      if (!res || !res.ok) message.error((res && res.error) || '打开目录失败')
    } catch (e) {
      message.error(String(e))
    }
  }

  watch(ctx.tab, (next, prev) => {
    if (prev && prev !== 'settings') lastAppTab.value = prev
    if (next === 'settings') {
      loadCacheStatus()
      loadUpdateStatus()
    }
  })

  watch(() => cfg.browser_download_mode, () => {
    if (cfgReady) setTimeout(loadCacheStatus, 600)
  })

  watch(settingsSection, (sec) => {
    if (sec === 'index') {
      settingsSection.value = 'ocr'
      return
    }
    ctx.pulseSettings()
    if (sec === 'storage' || sec === 'about') loadCacheStatus()
    if (sec === 'about') loadUpdateStatus()
  })

  const settingsNavMap = {}

  const settingsPill = reactive({ x: 6, y: 6, w: 0, h: 36, on: false })

  function bindSettingsNav(key, el) {
    if (el) settingsNavMap[key] = el
    else delete settingsNavMap[key]
    scheduleSettingsPill()
  }

  function placeSettingsPill() {
    const el = settingsNavMap[settingsSection.value]
    if (!el || !el.parentElement) return
    const nr = el.parentElement.getBoundingClientRect()
    const br = el.getBoundingClientRect()
    if (br.width < 1) return
    settingsPill.x = br.left - nr.left
    settingsPill.y = br.top - nr.top
    settingsPill.w = br.width
    settingsPill.h = br.height
    settingsPill.on = true
  }

  function scheduleSettingsPill() {
    nextTick(() => requestAnimationFrame(placeSettingsPill))
  }

  const settingsPillStyle = computed(() => ({
    width: settingsPill.w + 'px',
    height: settingsPill.h + 'px',
    transform: 'translate(' + settingsPill.x + 'px, ' + settingsPill.y + 'px)',
    opacity: settingsPill.on ? 1 : 0,
  }))

  watch([settingsSection, ctx.tab], scheduleSettingsPill)

  function createSlider() {
    const map = {}
    const box = reactive({ x: 0, y: 0, w: 0, h: 0, on: false })
    function place(key) {
      const el = map[key]
      if (!el || !el.parentElement) return
      const br = el.getBoundingClientRect()
      if (br.width < 1 || br.height < 1) return
      const root = el.closest('.provider-list, .nav-switch') || el.parentElement
      const nr = root.getBoundingClientRect()
      box.x = br.left - nr.left
      box.y = br.top - nr.top
      box.w = br.width
      box.h = br.height
      box.on = true
    }
    function schedule(key) {
      nextTick(() => requestAnimationFrame(() => place(key)))
    }
    function bind(key, el) {
      if (el) map[key] = el
      else delete map[key]
    }
    const style = computed(() => ({
      width: box.w + 'px',
      height: box.h + 'px',
      transform: 'translate3d(' + box.x + 'px,' + box.y + 'px,0)',
      opacity: box.on ? 1 : 0,
    }))
    return { bind, place, schedule, style, hide() { box.on = false } }
  }

  const llmSlide = createSlider()

  const embedSlide = createSlider()

  const apiSlide = createSlider()

  function bindLlmProvider(key, el) {
    llmSlide.bind(key, el)
    if (el && key === settingsPid.value) llmSlide.schedule(key)
  }

  function bindEmbedProvider(key, el) {
    embedSlide.bind(key, el)
    if (el && key === settingsEmbedPid.value) embedSlide.schedule(key)
  }

  function bindApiConnector(key, el) {
    apiSlide.bind(key, el)
    if (el && key === settingsApiId.value) apiSlide.schedule(key)
  }

  const llmPillStyle = llmSlide.style

  const embedPillStyle = embedSlide.style

  const apiPillStyle = apiSlide.style

  watch(settingsPid, (id) => { if (id) llmSlide.schedule(id) })

  watch(settingsEmbedPid, (id) => { if (id) embedSlide.schedule(id) })

  watch(settingsApiId, (id) => { if (id) apiSlide.schedule(id); else apiSlide.hide() })

  let settingsPillResizeRaf = 0

  function onWinResizeSettingsPill() {
    if (settingsPillResizeRaf) return
    settingsPillResizeRaf = requestAnimationFrame(() => {
      settingsPillResizeRaf = 0
      placeSettingsPill()
    })
  }

  onMounted(() => {
    scheduleSettingsPill()
    window.addEventListener('resize', onWinResizeSettingsPill)
  })

  onBeforeUnmount(() => {
    if (settingsPillResizeRaf) cancelAnimationFrame(settingsPillResizeRaf)
    window.removeEventListener('resize', onWinResizeSettingsPill)
    _stopUpdatePoll()
    if (updateReconnectTimer) {
      clearInterval(updateReconnectTimer)
      updateReconnectTimer = 0
    }
  })

  const addProvider = reactive({ open: false, kind: 'custom', name: '', protocol: 'openai', base_url: '', api_key: '' })

  const addEmbedProvider = reactive({ open: false, kind: 'qwen', name: '', protocol: 'openai', base_url: '', api_key: '' })

  const addSearchProvider = reactive({ open: false, kind: 'bocha', name: '', protocol: 'bocha', base_url: 'https://api.bochaai.com', api_key: '' })

  const addModel = reactive({ open: false, id: '', label: '', target: 'llm' })

  const addApiConnector = reactive({
    open: false,
    name: '',
    protocol: 'rest',
    base_url: '',
    auth_type: 'none',
    api_key: '',
    api_secret: '',
    auth_prefix: 'Bearer',
    header_name: 'X-Api-Key',
    query_name: 'api_key',
    signature_param: 'signature',
    signature_in: 'query',
    signature_encoding: 'hex',
    token_url: '',
    allow_write: false,
    preferred: false,
    category: 'other',
    notes: '',
    endpoints: [],
  })

  const apiTesting = ref(false)

  const apiTestHint = ref('')

  const apiDiscovering = ref(false)

  const currentProvider = computed(() => (
    (cfg.providers || []).find((p) => p.id === settingsPid.value) || null
  ))

  const currentEmbedProvider = computed(() => (
    (cfg.embed_providers || []).find((p) => p.id === settingsEmbedPid.value) || null
  ))

  const currentSearchProvider = computed(() => (
    (cfg.search_providers || []).find((p) => p.id === settingsSearchPid.value) || null
  ))

  const activeSearchProvider = computed(() => {
    const list = cfg.search_providers || []
    return list.find((p) => p.id === cfg.search_provider_id) || list[0] || null
  })

  const currentApiConnector = computed(() => (
    (cfg.api_connectors || []).find((c) => c.id === settingsApiId.value) || null
  ))

  watch(settingsApiId, () => { apiTestHint.value = '' })

  const embedStatus = reactive({
    total: 0, embedded: 0, pending: 0, job: false, error: '',
    progress: { done: 0, total: 0 },
  })

  const embedStatusText = computed(() => {
    const tot = embedStatus.total || 0
    const done = embedStatus.embedded || 0
    if (embedStatus.error) return embedStatus.error
    if (embedStatus.job) {
      const p = embedStatus.progress || {}
      return `索引中 ${p.done || 0} / ${p.total || tot}`
    }
    if (cfg.embed_use) return tot > 0 ? `自动运行 · ${done}/${tot}` : '自动运行'
    return '已关闭'
  })

  let embedTimer = 0

  const cfgSaveHint = ref('')

  let cfgReady = false

  let saveTimer = 0

  let hintTimer = 0

  function flashSaved() {
    const doneText = L('Saved', '已保存')
    cfgSaveHint.value = doneText
    clearTimeout(hintTimer)
    hintTimer = setTimeout(() => {
      if (cfgSaveHint.value === doneText) cfgSaveHint.value = ''
    }, 1600)
  }

  function channelPayload(list, extra, keyId, clearId) {
    extra = extra || {}
    return (list || []).map((p) => {
      const o = {
        id: p.id,
        name: p.name,
        preset: p.preset || '',
        protocol: p.protocol,
        base_url: p.base_url,
        url_custom: !!p.url_custom,
        models: (p.models || []).map((m) => ({ id: m.id, label: m.label || m.id })),
      }
      if (extra[keyId] === p.id && extra.api_key) o.api_key = extra.api_key
      if (extra[clearId] === p.id) o.clear_key = true
      return o
    })
  }

  function providersPayload(extra) {
    return channelPayload(cfg.providers, extra, 'keyId', 'clearId')
  }

  function embedProvidersPayload(extra) {
    return channelPayload(cfg.embed_providers, extra, 'embedKeyId', 'embedClearId')
  }

  function searchProvidersPayload(extra) {
    return channelPayload(cfg.search_providers, extra, 'searchKeyId', 'searchClearId')
  }

  function apiConnectorsPayload(extra) {
    extra = extra || {}
    return (cfg.api_connectors || []).map((c) => {
      const o = {
        id: c.id,
        name: c.name,
        protocol: c.protocol || 'rest',
        base_url: c.base_url || '',
        auth_type: c.auth_type || 'none',
        auth_prefix: c.auth_prefix || 'Bearer',
        header_name: c.header_name || 'X-Api-Key',
        secret_header_name: c.secret_header_name || '',
        query_name: c.query_name || 'api_key',
        secret_query_name: c.secret_query_name || '',
        signature_param: c.signature_param || 'signature',
        signature_in: c.signature_in || 'query',
        signature_encoding: c.signature_encoding || 'hex',
        token_url: c.token_url || '',
        default_headers: c.default_headers || {},
        default_query: c.default_query || {},
        allow_write: !!c.allow_write,
        preferred: !!c.preferred,
        category: c.category || inferApiCategory(c.name),
        notes: c.notes || '',
        endpoints: (c.endpoints || []).map((ep) => ({ ...ep })),
      }
      if (extra.apiKeyId === c.id && extra.api_key) o.api_key = extra.api_key
      if (extra.apiClearKeyId === c.id) o.clear_key = true
      if (extra.apiSecretId === c.id && extra.api_secret) o.api_secret = extra.api_secret
      if (extra.apiClearSecretId === c.id) o.clear_secret = true
      return o
    })
  }

  async function loadConfig() {
    cfgReady = false
    const c = await api.get('/api/config')
    const providers = (c.providers || []).map((p) => ({
      ...p,
      api_key: '',
      models: (p.models || []).map((m) => ({ ...m })),
    }))
    const embedProviders = (c.embed_providers || []).map((p) => ({
      ...p,
      api_key: '',
      models: (p.models || []).map((m) => ({ ...m })),
    }))
    const searchProviders = (c.search_providers || []).map((p) => ({
      ...p,
      api_key: '',
    }))
    const apiConnectors = (c.api_connectors || []).map((x) => ({
      ...x,
      api_key: '',
      api_secret: '',
      preferred: !!x.preferred,
      category: x.category || inferApiCategory(x.name),
      endpoints: (x.endpoints || []).map((ep) => ({ ...ep })),
    }))
    if (c.protocols && c.protocols.length) protocols.value = c.protocols
    if (c.embed_protocols && c.embed_protocols.length) embedProtocols.value = c.embed_protocols
    if (c.search_protocols && c.search_protocols.length) searchProtocols.value = c.search_protocols
    if (c.search_presets && c.search_presets.length) searchPresets.value = c.search_presets
    if (c.api_protocols && c.api_protocols.length) apiProtocols.value = c.api_protocols
    if (c.api_auth_types && c.api_auth_types.length) apiAuthTypes.value = c.api_auth_types
    if (c.api_presets && c.api_presets.length) apiPresets.value = c.api_presets
    Object.assign(cfg, c)
    cfg.api_key = ''
    cfg.paddle_token = ''
    cfg.web_search_api_key = ''
    cfg.providers = providers
    cfg.embed_providers = embedProviders
    cfg.search_providers = searchProviders.length ? searchProviders : [{
      id: 'deepseek',
      name: 'DeepSeek 官方',
      preset: 'deepseek',
      protocol: 'deepseek',
      base_url: c.web_search_base_url || 'https://api.deepseek.com',
      url_custom: false,
      api_key: '',
      api_key_set: !!c.web_search_api_key_set,
      requires_key: true,
    }]
    cfg.search_provider_id = c.search_provider_id || (cfg.search_providers[0] && cfg.search_providers[0].id) || 'deepseek'
    cfg.api_connectors = apiConnectors
    cfg.embed_use = !!c.embed_use
    cfg.embed_running = !!c.embed_running
    cfg.shell = c.shell !== false
    cfg.browser = c.browser !== false
    cfg.api_call = c.api_call !== false
    cfg.web_search = c.web_search !== false
    cfg.web_search_mode = c.web_search_mode || 'auto'
    cfg.web_search_read_url = c.web_search_read_url !== false
    cfg.web_search_count = Math.max(1, Math.min(20, Number(c.web_search_count) || 8))
    cfg.web_search_base_url = c.web_search_base_url || ''
    cfg.web_search_api_key_set = !!c.web_search_api_key_set
    cfg.web_search_deepseek_ready = !!c.web_search_deepseek_ready
    cfg.pdf_ocr_mode = c.pdf_ocr_mode || 'smart'
    cfg.batch_concurrency = Math.max(1, Math.min(6, Number(c.batch_concurrency) || 3))
    cfg.batch_fast_meta = !!c.batch_fast_meta
    cfg.browser_download_mode = c.browser_download_mode || 'sandbox'
    cfg.auto_clean_temp = c.auto_clean_temp !== false
    cfg.auto_check_updates = c.auto_check_updates !== false
    cfg.app_version = c.app_version || '0.1.0'
    if (c.app_version) updateState.current_version = c.app_version
    cfg.ui_density = (!c.ui_density || c.ui_density === 'topbar') ? 'default' : c.ui_density
    cfg.ui_theme = c.ui_theme === 'dark' ? 'dark' : 'light'
    document.documentElement.dataset.theme = cfg.ui_theme
    document.documentElement.classList.toggle('dark', cfg.ui_theme === 'dark')
    const localLang = readSavedLocalLang()
    if (localLang) {
      cfg.ui_language = setUiLanguage(localLang, true)
      if (c.ui_language !== localLang) {
        api.post('/api/config', { ui_language: localLang }).catch(() => {})
      }
    } else if (c.ui_language === 'en' || c.ui_language === 'zh') {
      cfg.ui_language = setUiLanguage(c.ui_language, true)
    } else {
      cfg.ui_language = ''
      setUiLanguage(detectUserLang(), false)
    }
    cfg.default_tab = (c.default_tab === 'markets' ? 'dashboard' : (c.default_tab === 'search' ? 'catalog' : (c.default_tab || 'ask')))
    cfg.followup_mode = c.followup_mode || 'steer'
    cfg.news_enabled = !!c.news_enabled
    cfg.news_auto_translate = c.news_auto_translate !== false
    cfg.news_refresh_minutes = c.news_refresh_minutes != null ? Number(c.news_refresh_minutes) : 15
    cfg.news_llm_provider_id = c.news_llm_provider_id || ''
    cfg.news_llm_model = c.news_llm_model || ''
    cfg.news_rsshub_base = c.news_rsshub_base || 'https://rsshub.app'
    cfg.news_glossary = Array.isArray(c.news_glossary) ? c.news_glossary.map((g) => ({ ...g })) : []
    cfg.dashboard_layout = c.dashboard_layout || null
    cfg.market_proxy = c.market_proxy || ''
    cfg.market_source_mode = c.market_source_mode || 'auto'
    cfg.detected_system_proxy = c.detected_system_proxy || ''
    if (cfg.news_enabled && (ctx.tab.value === 'news' || ctx.tab.value === 'dashboard' || ctx.tab.value === 'markets')) {
      ctx.activateTabData(ctx.tab.value)
    }
    ctx.loadCustomWidgets()
    cfg.temperature = c.temperature != null ? Number(c.temperature) : 0.1
    cfg.top_k = c.top_k != null ? Number(c.top_k) : 8
    if (!settingsPid.value || !providers.some((p) => p.id === settingsPid.value)) {
      settingsPid.value = cfg.provider_id || (providers[0] && providers[0].id) || ''
    }
    if (!settingsEmbedPid.value || !embedProviders.some((p) => p.id === settingsEmbedPid.value)) {
      settingsEmbedPid.value = cfg.embed_provider_id || (embedProviders[0] && embedProviders[0].id) || ''
    }
    if (!settingsSearchPid.value || !(cfg.search_providers || []).some((p) => p.id === settingsSearchPid.value)) {
      settingsSearchPid.value = cfg.search_provider_id || ((cfg.search_providers || [])[0] && cfg.search_providers[0].id) || ''
    }
    if (!settingsApiId.value || !apiConnectors.some((x) => x.id === settingsApiId.value)) {
      settingsApiId.value = (apiConnectors[0] && apiConnectors[0].id) || ''
    }
    await nextTick()
    cfgReady = true
  }

  async function persistConfig(extra) {
    if (!cfgReady) return
    cfgSaveHint.value = L('Saving…', '保存中')
    const body = {
      model: cfg.model,
      provider_id: cfg.provider_id,
      src_root: cfg.src_root,
      effort: cfg.effort,
      temperature: cfg.temperature,
      top_k: cfg.top_k,
      shell: !!cfg.shell,
      browser: !!cfg.browser,
      api_call: !!cfg.api_call,
      web_search: !!cfg.web_search,
      web_search_mode: cfg.web_search_mode || 'auto',
      web_search_read_url: !!cfg.web_search_read_url,
      web_search_count: Number(cfg.web_search_count) || 8,
      web_search_base_url: cfg.web_search_base_url || '',
      pdf_ocr_mode: cfg.pdf_ocr_mode || 'smart',
      batch_concurrency: Number(cfg.batch_concurrency) || 3,
      batch_fast_meta: !!cfg.batch_fast_meta,
      browser_download_mode: cfg.browser_download_mode || 'sandbox',
      auto_clean_temp: !!cfg.auto_clean_temp,
      auto_check_updates: !!cfg.auto_check_updates,
      ui_density: (!cfg.ui_density || cfg.ui_density === 'topbar') ? 'default' : cfg.ui_density,
      ui_theme: cfg.ui_theme === 'dark' ? 'dark' : 'light',
      ui_language: cfg.ui_language === 'zh' ? 'zh' : (cfg.ui_language === 'en' ? 'en' : (readSavedLocalLang() || '')),
      default_tab: cfg.default_tab || 'ask',
      followup_mode: cfg.followup_mode || 'steer',
      news_enabled: !!cfg.news_enabled,
      news_auto_translate: !!cfg.news_auto_translate,
      news_refresh_minutes: Number(cfg.news_refresh_minutes ?? 15),
      news_llm_provider_id: cfg.news_llm_provider_id || '',
      news_llm_model: cfg.news_llm_model || '',
      news_rsshub_base: cfg.news_rsshub_base || 'https://rsshub.app',
      news_glossary: (cfg.news_glossary || []).map((g) => ({ term: g.term, zh: g.zh, note: g.note || '' })),
      dashboard_layout: cfg.dashboard_layout || null,
      market_proxy: cfg.market_proxy || '',
      market_source_mode: cfg.market_source_mode || 'auto',
      providers: providersPayload(extra),
      embed_provider_id: cfg.embed_provider_id,
      embed_model: cfg.embed_model,
      embed_use: !!cfg.embed_use,
      embed_providers: embedProvidersPayload(extra),
      search_provider_id: cfg.search_provider_id || 'deepseek',
      search_providers: searchProvidersPayload(extra),
      api_connectors: apiConnectorsPayload(extra),
      ...(extra && extra.paddle_token ? { paddle_token: extra.paddle_token } : {}),
      ...(extra && extra.clear_paddle ? { clear_paddle: true } : {}),
      ...(extra && extra.web_search_api_key ? { web_search_api_key: extra.web_search_api_key } : {}),
      ...(extra && extra.clear_web_search_key ? { clear_web_search_key: true } : {}),
    }
    const saveRes = await api.post('/api/config', body)
    if (extra && extra.api_key && extra.keyId) {
      const p = cfg.providers.find((x) => x.id === extra.keyId)
      if (p) {
        p.api_key = ''
        p.api_key_set = true
      }
    }
    if (extra && extra.clearId) {
      const p = cfg.providers.find((x) => x.id === extra.clearId)
      if (p) {
        p.api_key = ''
        p.api_key_set = false
      }
    }
    if (extra && extra.api_key && extra.embedKeyId) {
      const p = (cfg.embed_providers || []).find((x) => x.id === extra.embedKeyId)
      if (p) {
        p.api_key = ''
        p.api_key_set = true
      }
    }
    if (extra && extra.embedClearId) {
      const p = (cfg.embed_providers || []).find((x) => x.id === extra.embedClearId)
      if (p) {
        p.api_key = ''
        p.api_key_set = false
      }
    }
    if (extra && extra.api_key && extra.searchKeyId) {
      const p = (cfg.search_providers || []).find((x) => x.id === extra.searchKeyId)
      if (p) {
        p.api_key = ''
        p.api_key_set = true
      }
    }
    if (extra && extra.searchClearId) {
      const p = (cfg.search_providers || []).find((x) => x.id === extra.searchClearId)
      if (p) {
        p.api_key = ''
        p.api_key_set = false
      }
    }
    if (extra && extra.api_key && extra.apiKeyId) {
      const c = (cfg.api_connectors || []).find((x) => x.id === extra.apiKeyId)
      if (c) {
        c.api_key = ''
        c.api_key_set = true
        c.has_key = true
      }
    }
    if (extra && extra.apiClearKeyId) {
      const c = (cfg.api_connectors || []).find((x) => x.id === extra.apiClearKeyId)
      if (c) {
        c.api_key = ''
        c.api_key_set = false
        c.has_key = !!c.api_secret_set
      }
    }
    if (extra && extra.api_secret && extra.apiSecretId) {
      const c = (cfg.api_connectors || []).find((x) => x.id === extra.apiSecretId)
      if (c) {
        c.api_secret = ''
        c.api_secret_set = true
        c.has_key = true
      }
    }
    if (extra && extra.apiClearSecretId) {
      const c = (cfg.api_connectors || []).find((x) => x.id === extra.apiClearSecretId)
      if (c) {
        c.api_secret = ''
        c.api_secret_set = false
        c.has_key = !!c.api_key_set
      }
    }
    if (extra && extra.paddle_token) cfg.paddle_token = ''
    if (extra && extra.paddle_token) {
      const c = await api.get('/api/config')
      cfg.paddle_token_set = !!c.paddle_token_set
    }
    if (extra && extra.web_search_api_key) {
      cfg.web_search_api_key = ''
      cfg.web_search_api_key_set = true
    }
    if (extra && extra.clear_web_search_key) {
      cfg.web_search_api_key = ''
      cfg.web_search_api_key_set = false
    }
    if (saveRes && typeof saveRes.web_search_deepseek_ready === 'boolean') {
      cfg.web_search_deepseek_ready = saveRes.web_search_deepseek_ready
    }
    cfg.api_key_set = (cfg.providers || []).some((p) => p.api_key_set)
    ctx.loadStats()
    flashSaved()
  }

  function scheduleSave() {
    if (!cfgReady) return
    clearTimeout(saveTimer)
    saveTimer = setTimeout(() => { persistConfig() }, 450)
  }

  watch(() => [
    cfg.model, cfg.src_root, cfg.effort, cfg.provider_id,
    cfg.temperature, cfg.top_k, cfg.shell, cfg.browser, cfg.api_call,
    cfg.web_search, cfg.web_search_mode, cfg.web_search_read_url, cfg.web_search_count, cfg.web_search_base_url,
    cfg.pdf_ocr_mode, cfg.batch_concurrency, cfg.batch_fast_meta,
    cfg.browser_download_mode, cfg.auto_clean_temp, cfg.auto_check_updates,
    cfg.ui_density, cfg.ui_theme, cfg.ui_language, cfg.default_tab, cfg.followup_mode,
    cfg.news_enabled, cfg.news_auto_translate, cfg.news_refresh_minutes,
    cfg.news_llm_provider_id, cfg.news_llm_model, cfg.news_rsshub_base,
    cfg.market_proxy, cfg.market_source_mode,
    JSON.stringify(cfg.news_glossary || []),
    (cfg.providers || []).map((p) => [p.id, p.name, p.protocol, p.base_url, JSON.stringify(p.models)]),
    cfg.embed_use, cfg.embed_provider_id, cfg.embed_model,
    (cfg.embed_providers || []).map((p) => [p.id, p.name, p.protocol, p.base_url, JSON.stringify(p.models)]),
    cfg.search_provider_id,
    (cfg.search_providers || []).map((p) => [p.id, p.name, p.protocol, p.base_url]),
    (cfg.api_connectors || []).map((c) => [
      c.id, c.name, c.protocol, c.base_url, c.auth_type, c.auth_prefix,
      c.header_name, c.query_name, c.signature_param, c.signature_in,
      c.signature_encoding, c.token_url, c.allow_write, c.preferred, c.category, c.notes,
      JSON.stringify(c.endpoints || []),
    ]),
  ], scheduleSave)

  const apiConnectorGroups = computed(() => {
    const buckets = new Map()
    for (const c of cfg.api_connectors || []) {
      const id = c.category || inferApiCategory(c.name)
      if (!buckets.has(id)) buckets.set(id, [])
      buckets.get(id).push(c)
    }
    const groups = []
    for (const cat of apiCategories) {
      const items = buckets.get(cat.id)
      if (!items || !items.length) continue
      items.sort((a, b) => Number(!!b.preferred) - Number(!!a.preferred))
      groups.push({ id: cat.id, label: cat.label, items })
    }
    return groups
  })

  function apiConnectorStateText(c) {
    if (!c) return ''
    const proto = String(c.protocol || 'rest').toUpperCase()
    const auth = c.auth_type === 'none' ? '免费' : (c.api_key_set || c.api_secret_set ? '已配密钥' : '待配密钥')
    return `${c.preferred ? '优先 · ' : ''}${proto} · ${auth}${c.allow_write ? ' · 可写' : ''}`
  }

  function apiKeyLabel(authType) {
    if (authType === 'basic') return 'HTTP Basic 用户名'
    if (authType === 'oauth2_client_credentials') return 'Client ID / App ID'
    if (authType === 'cookie') return 'Cookie 字符串'
    return 'API Key / Token'
  }

  function apiSecretLabel(authType) {
    if (authType === 'basic') return 'HTTP Basic 密码'
    if (authType === 'oauth2_client_credentials') return 'Client Secret / App Secret'
    if (authType === 'hmac_sha256') return 'HMAC Secret'
    return '辅助密钥 (Secret)'
  }

  function needsApiSecret(authType) {
    return ['hmac_sha256', 'basic', 'oauth2_client_credentials'].includes(authType)
  }

  function openAddApiConnector() {
    addApiConnector.name = ''
    addApiConnector.protocol = 'rest'
    addApiConnector.base_url = ''
    addApiConnector.auth_type = 'none'
    addApiConnector.api_key = ''
    addApiConnector.api_secret = ''
    addApiConnector.auth_prefix = 'Bearer'
    addApiConnector.header_name = 'X-Api-Key'
    addApiConnector.query_name = 'api_key'
    addApiConnector.signature_param = 'signature'
    addApiConnector.signature_in = 'query'
    addApiConnector.signature_encoding = 'hex'
    addApiConnector.token_url = ''
    addApiConnector.allow_write = false
    addApiConnector.notes = ''
    addApiConnector.endpoints = []
    addApiConnector.open = true
  }

  function applyApiPreset(p) {
    if (!p) return
    addApiConnector.name = p.id === 'public' || p.id === 'rest_bearer' ? '' : (p.name || '')
    addApiConnector.protocol = p.protocol || 'rest'
    addApiConnector.base_url = p.base_url && p.base_url !== 'https://' ? p.base_url : ''
    addApiConnector.auth_type = p.auth_type || 'none'
    addApiConnector.auth_prefix = p.auth_prefix || 'Bearer'
    addApiConnector.header_name = p.header_name || (p.auth_type === 'hmac_sha256' ? 'X-MBX-APIKEY' : 'X-Api-Key')
    addApiConnector.query_name = p.query_name || 'api_key'
    addApiConnector.signature_param = p.signature_param || 'signature'
    addApiConnector.token_url = p.token_url && p.token_url !== 'https://' ? p.token_url : ''
    addApiConnector.allow_write = !!p.allow_write
    addApiConnector.notes = p.notes || ''
  }

  async function confirmAddApiConnector() {
    const name = (addApiConnector.name || '').trim()
    const base_url = (addApiConnector.base_url || '').trim()
    if (!name || !base_url) return Promise.reject()
    const item = {
      id: 'api_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6),
      name,
      protocol: addApiConnector.protocol || 'rest',
      base_url,
      auth_type: addApiConnector.auth_type || 'none',
      auth_prefix: addApiConnector.auth_prefix || 'Bearer',
      header_name: addApiConnector.header_name || 'X-Api-Key',
      secret_header_name: '',
      query_name: addApiConnector.query_name || 'api_key',
      secret_query_name: '',
      signature_param: addApiConnector.signature_param || 'signature',
      signature_in: addApiConnector.signature_in || 'query',
      signature_encoding: addApiConnector.signature_encoding || 'hex',
      token_url: addApiConnector.token_url || '',
      default_headers: {},
      default_query: {},
      allow_write: !!addApiConnector.allow_write,
      preferred: false,
      category: inferApiCategory(name, base_url, addApiConnector.notes, addApiConnector.endpoints),
      notes: (addApiConnector.notes || '').trim(),
      endpoints: (addApiConnector.endpoints || []).map((ep) => ({ ...ep })),
      api_key: '',
      api_secret: '',
      api_key_set: false,
      api_secret_set: false,
      has_key: false,
    }
    if (!cfg.api_connectors) cfg.api_connectors = []
    cfg.api_connectors.push(item)
    settingsApiId.value = item.id
    addApiConnector.open = false
    const key = (addApiConnector.api_key || '').trim()
    const sec = (addApiConnector.api_secret || '').trim()
    addApiConnector.api_key = ''
    addApiConnector.api_secret = ''
    const extra = {}
    if (key) { extra.apiKeyId = item.id; extra.api_key = key }
    if (sec) { extra.apiSecretId = item.id; extra.api_secret = sec }
    if (key || sec) await persistConfig(extra)
    else scheduleSave()
  }

  function removeApiConnector(c) {
    if (!c) return
    const list = cfg.api_connectors || []
    const idx = list.findIndex((x) => x.id === c.id)
    if (idx < 0) return
    const removed = list[idx]
    const prevSelected = settingsApiId.value
    cfg.api_connectors = list.filter((x) => x.id !== c.id)
    if (settingsApiId.value === c.id) {
      settingsApiId.value = (cfg.api_connectors[0] && cfg.api_connectors[0].id) || ''
    }
    scheduleSave()
    pushUndoToast({
      message: `外部 API 连接「${clipUndoLabel(removed.name || removed.id)}」已被删除`,
      onUndo() {
        const cur = (cfg.api_connectors || []).slice()
        if (!cur.some((x) => x.id === removed.id)) {
          cur.splice(Math.min(idx, cur.length), 0, removed)
          cfg.api_connectors = cur
        }
        if (prevSelected === removed.id) settingsApiId.value = removed.id
        scheduleSave()
      },
    })
  }

  function removeApiEndpoint(c, idx) {
    if (!c || !Array.isArray(c.endpoints) || idx < 0 || idx >= c.endpoints.length) return
    const [removed] = c.endpoints.splice(idx, 1)
    scheduleSave()
    const label = clipUndoLabel((removed && (removed.name || removed.path || removed.url)) || '端点')
    pushUndoToast({
      message: `API 端点「${label}」已被移除`,
      onUndo() {
        if (!Array.isArray(c.endpoints)) c.endpoints = []
        c.endpoints.splice(Math.min(idx, c.endpoints.length), 0, removed)
        scheduleSave()
      },
    })
  }

  function saveApiConnectorKey(c) {
    if (c && c.api_key) persistConfig({ apiKeyId: c.id, api_key: c.api_key })
  }

  function clearApiConnectorKey(c) {
    if (c) persistConfig({ apiClearKeyId: c.id })
  }

  function saveApiConnectorSecret(c) {
    if (c && c.api_secret) persistConfig({ apiSecretId: c.id, api_secret: c.api_secret })
  }

  function clearApiConnectorSecret(c) {
    if (c) persistConfig({ apiClearSecretId: c.id })
  }

  async function testApiConnector(c) {
    if (!c) return
    apiTesting.value = true
    apiTestHint.value = '正在测试…'
    try {
      const res = await api.post('/api/connectors/test', {
        id: c.id,
        name: c.name,
        protocol: c.protocol,
        base_url: c.base_url,
        auth_type: c.auth_type,
        auth_prefix: c.auth_prefix,
        header_name: c.header_name,
        query_name: c.query_name,
        signature_param: c.signature_param,
        signature_in: c.signature_in,
        signature_encoding: c.signature_encoding,
        token_url: c.token_url,
        api_key: c.api_key || '',
        api_secret: c.api_secret || '',
      })
      if (res.status) {
        apiTestHint.value = `HTTP ${res.status} · ${res.elapsedMs || 0}ms`
        if (res.ok) message.success(`连接正常 (${apiTestHint.value})`)
        else message.warning(`接口已响应 (${apiTestHint.value})`)
      } else {
        apiTestHint.value = res.error || '连接失败'
        message.error(apiTestHint.value)
      }
    } catch (e) {
      apiTestHint.value = String(e)
      message.error(apiTestHint.value)
    } finally {
      apiTesting.value = false
    }
  }

  async function discoverIntoConnector(c) {
    if (!c || !(c.base_url || '').trim()) {
      message.warning('请先填入 Base URL 或 OpenAPI 文档地址')
      return
    }
    apiDiscovering.value = true
    try {
      const res = await api.post('/api/connectors/discover', { url: c.base_url })
      if (!res.ok) {
        message.error(res.error || '解析 OpenAPI 失败')
        return
      }
      if (res.base_url) c.base_url = res.base_url
      if (!c.name && res.name) c.name = res.name
      if (res.auth_type && c.auth_type === 'none') c.auth_type = res.auth_type
      if (res.header_name) c.header_name = res.header_name
      if (res.query_name) c.query_name = res.query_name
      if (res.token_url) c.token_url = res.token_url
      if (res.notes) c.notes = c.notes ? (c.notes + '\n' + res.notes) : res.notes
      if (Array.isArray(res.endpoints) && res.endpoints.length) c.endpoints = res.endpoints
      if (!c.category || c.category === 'other') {
        c.category = res.category || inferApiCategory(c.name, c.base_url, c.notes, c.endpoints)
      }
      message.success(`已解析 ${res.endpoints ? res.endpoints.length : 0} 个端点并自动归类`)
      scheduleSave()
    } catch (e) {
      message.error(String(e))
    } finally {
      apiDiscovering.value = false
    }
  }

  async function discoverIntoModal() {
    const url = (addApiConnector.base_url || '').trim()
    if (!url) {
      message.warning('请先填入 OpenAPI JSON 地址或 API 根地址')
      return
    }
    apiDiscovering.value = true
    try {
      const res = await api.post('/api/connectors/discover', { url })
      if (!res.ok) {
        message.error(res.error || '解析 OpenAPI 失败')
        return
      }
      if (!addApiConnector.name && res.name) addApiConnector.name = res.name
      if (res.base_url) addApiConnector.base_url = res.base_url
      if (res.auth_type) addApiConnector.auth_type = res.auth_type
      if (res.header_name) addApiConnector.header_name = res.header_name
      if (res.query_name) addApiConnector.query_name = res.query_name
      if (res.token_url) addApiConnector.token_url = res.token_url
      if (res.notes) addApiConnector.notes = res.notes
      if (Array.isArray(res.endpoints)) addApiConnector.endpoints = res.endpoints
      message.success(`已解析 ${res.endpoints ? res.endpoints.length : 0} 个端点`)
    } catch (e) {
      message.error(String(e))
    } finally {
      apiDiscovering.value = false
    }
  }

  function saveApiKey() {
    if (cfg.api_key) persistConfig({ api_key: cfg.api_key })
  }

  function saveProviderKey(p) {
    if (p && p.api_key) persistConfig({ keyId: p.id, api_key: p.api_key })
  }

  function clearProviderKey(p) {
    if (!p) return
    persistConfig({ clearId: p.id })
  }

  function urlPlaceholder(p) {
    const proto = (p && p.protocol) || 'openai'
    if (proto === 'anthropic') return 'https://api.anthropic.com'
    if (proto === 'gemini') return 'https://generativelanguage.googleapis.com/v1beta/openai'
    return 'https://api.example.com/v1'
  }

  function openAddProvider() {
    addProvider.kind = 'custom'
    addProvider.name = ''
    addProvider.protocol = 'openai'
    addProvider.base_url = ''
    addProvider.api_key = ''
    addProvider.open = true
  }

  function finishAddProvider(ch) {
    settingsPid.value = ch.id
    addProvider.open = false
    const key = (addProvider.api_key || '').trim()
    addProvider.api_key = ''
    if (key) persistConfig({ keyId: ch.id, api_key: key })
    else scheduleSave()
  }

  function confirmAddProvider() {
    const kind = addProvider.kind
    if (kind === 'deepseek' || kind === 'opencode' || kind === 'opencode-go') {
      const preset = kind === 'opencode' ? 'opencode-go' : kind
      const hit = cfg.providers.find((p) => p.preset === preset || (preset === 'opencode-go' && p.preset === 'opencode'))
      if (hit) {
        finishAddProvider(hit)
        return
      }
      const spec = preset === 'deepseek'
        ? { id: 'deepseek', name: 'DeepSeek', preset: 'deepseek', protocol: 'openai', base_url: 'https://api.deepseek.com', models: [{ id: 'deepseek-flash', label: 'DeepSeek Flash' }, { id: 'deepseek-v4-pro', label: 'DeepSeek V4 Pro' }] }
        : { id: 'opencode', name: 'OpenCode Go', preset: 'opencode-go', protocol: 'openai', base_url: 'https://opencode.ai/inference/go/openai/v1', models: [] }
      const ch = { ...spec, api_key: '', api_key_set: false, url_custom: false }
      if (cfg.providers.some((p) => p.id === ch.id)) ch.id = ch.id + '-' + Date.now().toString(16).slice(-4)
      cfg.providers.push(ch)
      finishAddProvider(ch)
      return
    }
    const name = (addProvider.name || '').trim()
    if (!name) return Promise.reject()
    const ch = {
      id: 'p-' + Date.now().toString(16),
      name,
      preset: '',
      protocol: addProvider.protocol || 'openai',
      base_url: (addProvider.base_url || '').trim(),
      api_key: '',
      api_key_set: false,
      url_custom: true,
      models: [],
    }
    cfg.providers.push(ch)
    finishAddProvider(ch)
  }

  function removeProvider(p) {
    if (!p) return
    const list = cfg.providers || []
    const idx = list.findIndex((x) => x.id === p.id)
    if (idx < 0) return
    const removed = list[idx]
    const prevSettingsPid = settingsPid.value
    const prevProviderId = cfg.provider_id
    cfg.providers = list.filter((x) => x.id !== p.id)
    if (settingsPid.value === p.id) {
      settingsPid.value = (cfg.providers[0] && cfg.providers[0].id) || ''
    }
    if (cfg.provider_id === p.id) {
      cfg.provider_id = (cfg.providers[0] && cfg.providers[0].id) || ''
    }
    scheduleSave()
    pushUndoToast({
      message: `模型渠道「${clipUndoLabel(removed.name || removed.id)}」已被删除`,
      onUndo() {
        const cur = (cfg.providers || []).slice()
        if (!cur.some((x) => x.id === removed.id)) {
          cur.splice(Math.min(idx, cur.length), 0, removed)
          cfg.providers = cur
        }
        if (prevSettingsPid === removed.id) settingsPid.value = removed.id
        if (prevProviderId === removed.id) cfg.provider_id = removed.id
        scheduleSave()
      },
    })
  }

  function openAddModel() {
    addModel.target = 'llm'
    addModel.id = ''
    addModel.label = ''
    addModel.open = true
  }

  function confirmAddModel() {
    const p = addModel.target === 'embed' ? currentEmbedProvider.value : currentProvider.value
    const id = (addModel.id || '').trim()
    if (!p || !id) return Promise.reject()
    if ((p.models || []).some((m) => m.id === id)) {
      message.warning('该模型已在列表中')
      return Promise.reject()
    }
    if (!p.models) p.models = []
    p.models.push({ id, label: (addModel.label || '').trim() || id })
    if (addModel.target === 'embed') {
      cfg.embed_provider_id = p.id
      if (!cfg.embed_model) cfg.embed_model = id
    }
    addModel.open = false
    scheduleSave()
  }

  function removeProviderModel(p, id) {
    if (!p) return
    const list = p.models || []
    const idx = list.findIndex((m) => m.id === id)
    if (idx < 0) return
    const removed = list[idx]
    p.models = list.filter((m) => m.id !== id)
    scheduleSave()
    pushUndoToast({
      message: `模型「${clipUndoLabel(removed.label || removed.id)}」已被移除`,
      onUndo() {
        const cur = (p.models || []).slice()
        if (!cur.some((m) => m.id === removed.id)) {
          cur.splice(Math.min(idx, cur.length), 0, removed)
          p.models = cur
        }
        scheduleSave()
      },
    })
  }

  async function syncProviderModels(p) {
    if (!p) return
    try {
      const j = await api.post('/api/models/sync', { provider_id: p.id })
      if (!j.ok) {
        message.error(j.error || '同步失败')
        return
      }
      p.models = j.models || p.models
      message.success(j.added ? `已加入 ${j.added} 个模型` : '已是最新')
      ctx.loadModels(true)
    } catch (e) {
      message.error(String(e))
    }
  }

  function embedUrlPlaceholder(p) {
    const proto = (p && p.protocol) || 'openai'
    if (proto === 'dashscope') return 'https://dashscope.aliyuncs.com/api/v1'
    return 'https://api.example.com/v1'
  }

  function selectEmbedChannel(p) {
    if (!p) return
    settingsEmbedPid.value = p.id
    cfg.embed_provider_id = p.id
    const models = p.models || []
    if (models.length && !models.some((m) => m.id === cfg.embed_model)) {
      cfg.embed_model = models[0].id
    }
  }

  function saveEmbedKey(p) {
    if (p && p.api_key) persistConfig({ embedKeyId: p.id, api_key: p.api_key })
  }

  function clearEmbedKey(p) {
    if (!p) return
    persistConfig({ embedClearId: p.id })
  }

  function openAddEmbedProvider() {
    addEmbedProvider.kind = 'qwen'
    addEmbedProvider.name = ''
    addEmbedProvider.protocol = 'openai'
    addEmbedProvider.base_url = ''
    addEmbedProvider.api_key = ''
    addEmbedProvider.open = true
  }

  function finishAddEmbedProvider(ch) {
    selectEmbedChannel(ch)
    addEmbedProvider.open = false
    const key = (addEmbedProvider.api_key || '').trim()
    addEmbedProvider.api_key = ''
    if (key) persistConfig({ embedKeyId: ch.id, api_key: key })
    else scheduleSave()
  }

  function confirmAddEmbedProvider() {
    const kind = addEmbedProvider.kind
    if (kind !== 'custom') {
      const hit = (cfg.embed_providers || []).find((p) => p.preset === kind || p.id === kind)
      if (hit) {
        finishAddEmbedProvider(hit)
        return
      }
      const spec = EMBED_PRESET_SPEC[kind]
      if (!spec) return Promise.reject()
      const ch = {
        ...spec,
        models: (spec.models || []).map((m) => ({ ...m })),
        api_key: '',
        api_key_set: false,
        url_custom: false,
      }
      if ((cfg.embed_providers || []).some((p) => p.id === ch.id)) {
        ch.id = ch.id + '-' + Date.now().toString(16).slice(-4)
      }
      cfg.embed_providers.push(ch)
      finishAddEmbedProvider(ch)
      return
    }
    const name = (addEmbedProvider.name || '').trim()
    if (!name) return Promise.reject()
    const ch = {
      id: 'e-' + Date.now().toString(16),
      name,
      preset: '',
      protocol: addEmbedProvider.protocol || 'openai',
      base_url: (addEmbedProvider.base_url || '').trim(),
      api_key: '',
      api_key_set: false,
      url_custom: true,
      models: [],
    }
    cfg.embed_providers.push(ch)
    finishAddEmbedProvider(ch)
  }

  function removeEmbedProvider(p) {
    if (!p) return
    const list = cfg.embed_providers || []
    const idx = list.findIndex((x) => x.id === p.id)
    if (idx < 0) return
    const removed = list[idx]
    const prevSettingsPid = settingsEmbedPid.value
    const prevEmbedPid = cfg.embed_provider_id
    const prevEmbedModel = cfg.embed_model
    cfg.embed_providers = list.filter((x) => x.id !== p.id)
    if (settingsEmbedPid.value === p.id) {
      const first = cfg.embed_providers[0]
      settingsEmbedPid.value = (first && first.id) || ''
    }
    if (cfg.embed_provider_id === p.id) {
      const first = cfg.embed_providers[0]
      cfg.embed_provider_id = (first && first.id) || ''
      cfg.embed_model = (first && first.models && first.models[0] && first.models[0].id) || ''
    }
    scheduleSave()
    pushUndoToast({
      message: `向量渠道「${clipUndoLabel(removed.name || removed.id)}」已被删除`,
      onUndo() {
        const cur = (cfg.embed_providers || []).slice()
        if (!cur.some((x) => x.id === removed.id)) {
          cur.splice(Math.min(idx, cur.length), 0, removed)
          cfg.embed_providers = cur
        }
        if (prevSettingsPid === removed.id) settingsEmbedPid.value = removed.id
        if (prevEmbedPid === removed.id) {
          cfg.embed_provider_id = removed.id
          cfg.embed_model = prevEmbedModel
        }
        scheduleSave()
      },
    })
  }

  function openAddEmbedModel() {
    addModel.target = 'embed'
    addModel.id = ''
    addModel.label = ''
    addModel.open = true
  }

  function removeEmbedModel(p, id) {
    if (!p) return
    const list = p.models || []
    const idx = list.findIndex((m) => m.id === id)
    if (idx < 0) return
    const removed = list[idx]
    const prevEmbedModel = cfg.embed_model
    p.models = list.filter((m) => m.id !== id)
    if (cfg.embed_model === id) {
      cfg.embed_model = (p.models[0] && p.models[0].id) || ''
    }
    scheduleSave()
    pushUndoToast({
      message: `向量模型「${clipUndoLabel(removed.label || removed.id)}」已被移除`,
      onUndo() {
        const cur = (p.models || []).slice()
        if (!cur.some((m) => m.id === removed.id)) {
          cur.splice(Math.min(idx, cur.length), 0, removed)
          p.models = cur
        }
        if (prevEmbedModel === removed.id) cfg.embed_model = removed.id
        scheduleSave()
      },
    })
  }

  async function syncEmbedModels(p) {
    if (!p) return
    try {
      const j = await api.post('/api/embed/models/sync', { provider_id: p.id })
      if (!j.ok) {
        message.error(j.error || '同步失败')
        return
      }
      p.models = j.models || p.models
      if ((p.models || []).length && !(p.models || []).some((m) => m.id === cfg.embed_model)) {
        cfg.embed_model = p.models[0].id
      }
      message.success(j.added ? `已加入 ${j.added} 个模型` : '已是最新')
    } catch (e) {
      message.error(String(e))
    }
  }

  async function loadEmbedStatus() {
    try {
      const s = await api.get('/api/embed/status')
      embedStatus.total = s.total || 0
      embedStatus.embedded = s.embedded || 0
      embedStatus.pending = s.pending || 0
      embedStatus.job = !!s.job
      embedStatus.error = s.error || ''
      embedStatus.progress = s.progress || { done: 0, total: 0 }
      cfg.embed_running = !!s.running
    } catch (e) { /* ignore */ }
  }

  let embedPollBusy = false

  function startEmbedPoll() {
    clearInterval(embedTimer)
    if (ctx.tab.value !== 'settings') return
    if (settingsSection.value === 'providers' || settingsSection.value === 'models' || cfg.embed_running) loadEmbedStatus()
    if (cfg.embed_running) {
      embedTimer = setInterval(async () => {
        if (embedPollBusy || (typeof document !== 'undefined' && document.hidden)) return
        embedPollBusy = true
        try { await loadEmbedStatus() } finally { embedPollBusy = false }
      }, 2000)
    }
  }

  async function startEmbed() {
    await persistConfig()
    const j = await api.post('/api/embed/start', {})
    if (!j.ok) {
      message.error(j.error || '无法启动')
      return
    }
    cfg.embed_running = true
    Object.assign(embedStatus, {
      total: j.total || 0,
      embedded: j.embedded || 0,
      pending: j.pending || 0,
      job: !!j.job,
      error: j.error || '',
      progress: j.progress || { done: 0, total: 0 },
    })
    startEmbedPoll()
  }

  async function stopEmbed() {
    const j = await api.post('/api/embed/stop', {})
    if (!j.ok) {
      message.error(j.error || '无法停止')
      return
    }
    cfg.embed_running = false
    embedStatus.job = false
    embedStatus.error = j.error || ''
    startEmbedPoll()
  }

  function toggleEmbedRun(on) {
    if (on) startEmbed()
    else stopEmbed()
  }

  watch([ctx.tab, settingsSection, () => cfg.embed_running], startEmbedPoll)

  onBeforeUnmount(() => {
    clearInterval(embedTimer)
  })

  function savePaddle() {
    if (cfg.paddle_token) persistConfig({ paddle_token: cfg.paddle_token })
  }

  async function clearKey() {
    await api.post('/api/config', { clear_key: true })
    cfg.api_key_set = false
    cfg.api_key = ''
    message.success('密钥已清除')
    ctx.loadStats()
  }

  async function clearPaddle() {
    await api.post('/api/config', { clear_paddle: true })
    cfg.paddle_token_set = false
    cfg.paddle_token = ''
    message.success('PaddleOCR Token 已清除')
  }

  function searchProtocolLabel(proto) {
    const hit = (searchProtocols.value || []).find((x) => x.id === proto)
    return (hit && hit.label) || proto || 'deepseek'
  }

  function searchProtocolRequiresKey(proto) {
    const hit = (searchProtocols.value || []).find((x) => x.id === proto)
    return hit ? hit.requires_key !== false : true
  }

  function searchUrlPlaceholder(p) {
    const proto = (p && p.protocol) || 'deepseek'
    const hit = (searchPresets.value || []).find((x) => x.protocol === proto || x.id === proto)
    return (hit && hit.base_url) || 'https://api.deepseek.com'
  }

  function searchChannelDesc(p) {
    if (!p) return ''
    const hit = (searchPresets.value || []).find((x) => x.id === p.preset || x.protocol === p.protocol)
    return (hit && hit.desc) || '自定义多协议搜索引擎渠道'
  }

  function selectSearchChannel(p) {
    if (!p) return
    settingsSearchPid.value = p.id
  }

  function onSearchProtocolChange(p, proto) {
    if (!p) return
    const hit = (searchPresets.value || []).find((x) => x.protocol === proto || x.id === proto)
    if (hit && !p.url_custom) {
      p.base_url = hit.base_url
    }
    p.requires_key = searchProtocolRequiresKey(proto)
  }

  async function saveSearchKey(p) {
    if (!p) return
    const k = (p.api_key || '').trim()
    if (!k) return
    await persistConfig({ searchKeyId: p.id, api_key: k })
  }

  async function clearSearchKey(p) {
    if (!p) return
    await persistConfig({ searchClearId: p.id })
  }

  function openAddSearchProvider() {
    const existing = new Set((cfg.search_providers || []).map((x) => x.preset || x.protocol))
    const nextPreset = (searchPresets.value || []).find((x) => !existing.has(x.id)) || (searchPresets.value || [])[0]
    addSearchProvider.kind = (nextPreset && nextPreset.id) || 'custom'
    addSearchProvider.name = ''
    addSearchProvider.protocol = (nextPreset && nextPreset.protocol) || 'bocha'
    addSearchProvider.base_url = (nextPreset && nextPreset.base_url) || ''
    addSearchProvider.api_key = ''
    addSearchProvider.open = true
  }

  function onAddSearchKindChange(kind) {
    if (kind === 'custom') {
      addSearchProvider.protocol = 'searxng'
      addSearchProvider.base_url = ''
      return
    }
    const spec = (searchPresets.value || []).find((x) => x.id === kind)
    if (spec) {
      addSearchProvider.protocol = spec.protocol
      addSearchProvider.base_url = spec.base_url
    }
  }

  function confirmAddSearchProvider() {
    const kind = addSearchProvider.kind
    const key = (addSearchProvider.api_key || '').trim()
    let ch = null
    if (kind !== 'custom') {
      const spec = (searchPresets.value || []).find((x) => x.id === kind)
      if (!spec) return Promise.reject()
      const hit = (cfg.search_providers || []).find((p) => p.preset === kind || p.id === kind)
      if (hit) {
        if ((addSearchProvider.base_url || '').trim()) hit.base_url = addSearchProvider.base_url.trim()
        settingsSearchPid.value = hit.id
        addSearchProvider.open = false
        addSearchProvider.api_key = ''
        if (key) persistConfig({ searchKeyId: hit.id, api_key: key })
        else scheduleSave()
        return
      }
      let cid = spec.id
      if ((cfg.search_providers || []).some((p) => p.id === cid)) {
        cid = cid + '-' + Date.now().toString(16).slice(-4)
      }
      ch = {
        id: cid,
        name: spec.name,
        preset: spec.id,
        protocol: spec.protocol,
        base_url: (addSearchProvider.base_url || '').trim() || spec.base_url,
        url_custom: !!(addSearchProvider.base_url && addSearchProvider.base_url.trim() !== spec.base_url),
        api_key: '',
        api_key_set: false,
        requires_key: spec.requires_key !== false,
      }
    } else {
      const name = (addSearchProvider.name || '').trim()
      if (!name) return Promise.reject()
      const proto = addSearchProvider.protocol || 'searxng'
      ch = {
        id: 's-' + Date.now().toString(16),
        name,
        preset: '',
        protocol: proto,
        base_url: (addSearchProvider.base_url || '').trim() || searchUrlPlaceholder({ protocol: proto }),
        url_custom: true,
        api_key: '',
        api_key_set: false,
        requires_key: searchProtocolRequiresKey(proto),
      }
    }
    cfg.search_providers.push(ch)
    settingsSearchPid.value = ch.id
    addSearchProvider.open = false
    addSearchProvider.api_key = ''
    if (key) persistConfig({ searchKeyId: ch.id, api_key: key })
    else scheduleSave()
  }

  function removeSearchProvider(p) {
    if (!p || (cfg.search_providers || []).length <= 1) return
    const list = cfg.search_providers || []
    const idx = list.findIndex((x) => x.id === p.id)
    if (idx < 0) return
    const removed = list[idx]
    const prevSettingsPid = settingsSearchPid.value
    const prevSearchPid = cfg.search_provider_id
    cfg.search_providers = list.filter((x) => x.id !== p.id)
    const first = cfg.search_providers[0]
    if (settingsSearchPid.value === p.id) settingsSearchPid.value = (first && first.id) || ''
    if (cfg.search_provider_id === p.id) cfg.search_provider_id = (first && first.id) || ''
    scheduleSave()
    pushUndoToast({
      message: `搜索引擎「${clipUndoLabel(removed.name || removed.id)}」已被删除`,
      onUndo() {
        const cur = (cfg.search_providers || []).slice()
        if (!cur.some((x) => x.id === removed.id)) {
          cur.splice(Math.min(idx, cur.length), 0, removed)
          cfg.search_providers = cur
        }
        if (prevSettingsPid === removed.id) settingsSearchPid.value = removed.id
        if (prevSearchPid === removed.id) cfg.search_provider_id = removed.id
        scheduleSave()
      },
    })
  }

  return Object.assign(ctx, {
    cfg,
    lastAppTab,
    loadConfig,
    searchProtocolRequiresKey,
    activeSearchProvider,
    persistConfig,
    currentSearchProvider,
    saveSearchKey,
    settingsSection,
    addProvider,
    addEmbedProvider,
    addModel,
    settingsApiId,
    protocols,
    searchProtocols,
    searchPresets,
    settingsSearchPid,
    addSearchProvider,
    searchProtocolLabel,
    searchUrlPlaceholder,
    searchChannelDesc,
    selectSearchChannel,
    onSearchProtocolChange,
    clearSearchKey,
    openAddSearchProvider,
    onAddSearchKindChange,
    confirmAddSearchProvider,
    removeSearchProvider,
    settingsPid,
    settingsEmbedPid,
    settingsPrimary,
    settingsPillStyle,
    bindSettingsNav,
    settingsSearch,
    settingsProvidersTab,
    settingsModelsTab,
    settingsToolsTab,
    settingsNewsTab,
    settingsGeneralTab,
    settingsAboutTab,
    settingsFold,
    providerModelFilter,
    filteredCurrentProviderModels,
    ocSettingsGroups,
    ocActiveMeta,
    isNavMatched,
    showSettingsSec,
    selectSettingsNav,
    exitSettings,
    onSettingsModelPick,
    cacheReport,
    cacheClearing,
    formatBytes,
    loadCacheStatus,
    clearCacheTarget,
    openCacheDir,
    updateState,
    updateChecking,
    updateBusy,
    updateModeLabel,
    updateCheckedTimeText,
    loadUpdateStatus,
    checkForUpdates,
    applyAppUpdate,
    cancelAppUpdate,
    openExternalUrl,
    llmPillStyle,
    embedPillStyle,
    apiPillStyle,
    bindLlmProvider,
    bindEmbedProvider,
    bindApiConnector,
    currentProvider,
    currentEmbedProvider,
    currentApiConnector,
    addApiConnector,
    urlPlaceholder,
    embedUrlPlaceholder,
    embedProtocols,
    embedStatusText,
    apiProtocols,
    apiAuthTypes,
    apiCategories,
    apiConnectorGroups,
    apiPresets,
    apiTesting,
    apiTestHint,
    apiDiscovering,
    apiConnectorStateText,
    apiKeyLabel,
    apiSecretLabel,
    needsApiSecret,
    openAddApiConnector,
    applyApiPreset,
    confirmAddApiConnector,
    removeApiConnector,
    removeApiEndpoint,
    saveApiConnectorKey,
    clearApiConnectorKey,
    saveApiConnectorSecret,
    clearApiConnectorSecret,
    testApiConnector,
    discoverIntoConnector,
    discoverIntoModal,
    openAddProvider,
    confirmAddProvider,
    removeProvider,
    saveProviderKey,
    clearProviderKey,
    openAddModel,
    confirmAddModel,
    removeProviderModel,
    syncProviderModels,
    selectEmbedChannel,
    openAddEmbedProvider,
    confirmAddEmbedProvider,
    removeEmbedProvider,
    saveEmbedKey,
    clearEmbedKey,
    openAddEmbedModel,
    removeEmbedModel,
    syncEmbedModels,
    startEmbed,
    stopEmbed,
    toggleEmbedRun,
    cfgSaveHint,
    saveApiKey,
    savePaddle,
    clearKey,
    clearPaddle,
  })
}
