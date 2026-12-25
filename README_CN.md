<div align="center">

<img src="./assets/readme/o2-logo.png" alt="O2 图标" width="88" height="88" />

# Oxygen-FinAgent

**本地优先的 AI 投研终端、超级图表与 Pine v5 工作台、内置量化实验舱、全球多语种情报流与多模态知识库**

<p>
  <a href="./README.md"><img src="https://img.shields.io/badge/English-README-2563EB?style=for-the-badge" alt="English" /></a>
  <a href="./README_CN.md"><img src="https://img.shields.io/badge/简体中文-README__CN-10B981?style=for-the-badge" alt="简体中文" /></a>
</p>

<p>
  <a href="./README.md">English</a> &nbsp;|&nbsp; <strong>简体中文</strong>
</p>

<p>
  <img src="https://img.shields.io/badge/Python-3.11%2B-3776AB?logo=python&logoColor=white" alt="Python 3.11+" />
  <img src="https://img.shields.io/badge/Electron-35-47848F?logo=electron&logoColor=white" alt="Electron 35" />
  <img src="https://img.shields.io/badge/Vue%203.5%20%2B-shadcn--vue-4FC08D?logo=vuedotjs&logoColor=white" alt="Vue 3.5 + shadcn-vue" />
  <img src="https://img.shields.io/badge/DuckDB%20%2B%20Parquet-内置量化数仓-FFF000?logo=duckdb&logoColor=black" alt="DuckDB + Parquet" />
  <img src="https://img.shields.io/badge/Rust%20Tantivy%20%2B%20USearch-情报引擎-EA580C" alt="Tantivy + USearch" />
  <img src="https://img.shields.io/badge/双语界面-EN%20%2F%20中文-6366F1" alt="中英双语" />
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MITNC--1.1-F59E0B" alt="MITNC-1.1 License" /></a>
</p>

<p>
  <a href="#-核心亮点一览">核心亮点</a> &nbsp;·&nbsp;
  <a href="#1-超级图表工作台pine-script-v5-与-ai-侧边栏">超级图表</a> &nbsp;·&nbsp;
  <a href="#2-ai-投研智能体与-ai-elements-人机协同">AI 智能体</a> &nbsp;·&nbsp;
  <a href="#3-24-列动态金融看板与行情终端">动态看板</a> &nbsp;·&nbsp;
  <a href="#4-全球四语种情报流与地缘风险图谱">新闻与地缘</a> &nbsp;·&nbsp;
  <a href="#5-开箱即用的机构级量化实验舱">量化实验舱</a> &nbsp;·&nbsp;
  <a href="#6-原生内置浏览器与人机协同-browser-use">原生浏览器</a> &nbsp;·&nbsp;
  <a href="#7-本地多模态知识库与混合检索">知识库管理</a> &nbsp;·&nbsp;
  <a href="#8-开放-byok-生态与中英双语体验">开放生态</a> &nbsp;·&nbsp;
  <a href="#-系统架构">系统架构</a> &nbsp;·&nbsp;
  <a href="#-快速开始">快速开始</a>
</p>

<br />

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/readme/dashboard-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/readme/dashboard-light.png" />
  <img src="./assets/readme/dashboard-light.png" alt="O2 终端动态看板" width="100%" />
</picture>

<sub><em>自动适配 GitHub 浅色 / 深色主题 —— O2 原生支持浅色/深色主题与中/英文界面热切换，采用 Vue 3.5 + shadcn-vue (Reka UI) + Tailwind CSS v4 现代化桌面界面。</em></sub>

</div>

---

## ✨ 核心亮点一览

**O2** 是一款完全**本地优先（Local-First）**的桌面与 Web 一体化智能投研工作台，将 **18 工具自主 AI 投研智能体（AI Elements 交互组件）**、**TradingView 级超级图表与 Pine Script v5 工作台**、**40+ 组件动态金融与宏观看板**、**开箱即用的 VectorBT + Qlib 内置量化实验舱**、**84 源四语种全球新闻与地缘情报引擎**、**Electron 原生浏览器自动化（Browser-Use）** 以及 **本地多模态知识库** 深度融合于同一套轻量、开放的架构之中。

| 核心模块 | 差异化能力亮点 |
|---|---|
| **📈 超级图表工作台 (`超级图表`)** | TradingView 级多周期专业 K 线台：内置 **Pine Script v5 编辑器与本地策略回测（PineTS）**、10 种专业画线工具与跨周期同步、未来时间轴留白、**基于实体 ID 归因的新闻快讯 K 线标注（`讯`）+ `NEWS` 情绪半衰期副图**、财务基本面面板及 **AI 侧边栏双向控制**。 |
| **🤖 AI 投研智能体 (`问答`)** | 内置 18 项工具自主编排、全新 **AI Elements**（流式思考链 `<Reasoning>` 实时计时、`<ChainOfThought>` 工具入参/耗时/结果检查器、`<Sources>` 与 `<InlineCitation>` 悬浮溯源卡片）、对话内嵌事件标注 K 线、**人机双向协同画线**与多模态文档/图片解析。 |
| **📊 动态看板与行情 (`看板`)** | 24 列自由拖拽缩放画布、**40+ 内置终端组件**（四层跨市场风险雷达、申万/GICS/全球热力图、美债双利差 `ust_spread_dual`、Polymarket 地缘赔率、海运咽喉点、历史走势类比、宏观时钟）、**实时 SSE 数据总线**、5m K 线视口同步，支持 **AI 生成沙箱 Python 实时图表**。 |
| **🌍 全球情报与地缘图谱 (`新闻流`)** | 预置 **84 个英/中/俄/日四语种信源**，基于 Rust **Tantivy** BM25 + C++20 **USearch** SIMD HNSW 实现毫秒级跨语种去重聚类、**L0/L1 LLM 异步情绪/影响力评分与事件分类**、实体归因直连 K 线、实时双语对照翻译，以及 100% 离线**全球地缘图谱**与**因果传导图**。 |
| **🧪 内置量化实验舱 (`回测`)** | **Windows 安装包与便携版原生内置独立 `quant_worker.exe`**（开箱即用，零 Python 配置），完整集成 **VectorBT** 择时轮动、**Qlib + LightGBM** 多因子选股、**80 个内置因子**（Alpha101/158/191/TA-Lib/PIT 财务）+ 公式 DSL，以及 **DuckDB + ZSTD Parquet** 零前视偏差 PIT 数仓。 |
| **🌐 原生内置浏览器 (`浏览器`)** | Electron `WebContentsView` 原生持久化 Chromium，通过 **CDP + Playwright ARIA 快照** 驱动 AI 操作网页，直接停靠在对话面板上方，遇到登录/验证码/风控自动暂停并交由人工接管（Human-in-the-Loop）。 |
| **📚 本地多模态知识库 (`知识库`)** | 支持 **26 种文件格式**、多项目文件夹隔离与独立知识库开关、**PaddleOCR-VL-1.6** 智能/云端 OCR、视觉模型识图建索引，以及 **SQLite FTS5 BM25（jieba 分词）+ 向量 RRF** 混合检索，所有数据 100% 留存本机。 |
| **🔌 开放 BYOK 与多协议 API 总线** | 自由接入 OpenAI / Anthropic / Gemini 协议大模型、**8 种联网搜索引擎**、**15 个零配置免费直连行情源**（新增 Binance / OKX，带熔断降级保护），以及 **REST / GraphQL / JSON-RPC / OpenAPI 一键导入**外部连接器。 |
| **🎨 shadcn-vue 现代双语体验** | 全面迁移至 **Vue 3.5 + shadcn-vue (Reka UI) + Tailwind CSS v4**，支持 **简体中文 / English** 热切换、浅色/深色主题、红涨绿跌 / 绿涨红跌配色、多套界面布局与 Animate UI 动效节奏调节。 |

---

## 1. 超级图表工作台、Pine Script v5 与 AI 侧边栏

独立的 **超级图表（SuperChart）** 工作台提供媲美 TradingView 的专业看盘、脚本化回测与 AI 协同研判体验，将 K 线技术分析、全球新闻归因、Pine Script v5 策略与 AI 侧边栏融为一体：

- **全流程动图预览**：完整展示从多指标 K 线与 `NEWS(10.0×)` 情绪脉冲副图 → 点击 `讯` 查看新闻归因与半衰期弹窗 → 展开底部 **Pine Script v5** 编辑器运行 `SuperTrend` 策略 → 呼出右侧 **AI 侧边栏**（支持明/暗双主题）的丝滑交互。

<img src="./assets/readme/superchart-demo.gif" alt="O2 超级图表全功能交互演示动图" width="100%" />
<p align="center"><sub><strong>SuperChart 交互演示（GIF）</strong> — K 线 + <code>NEWS</code> 情绪副图 → 快讯归因与半衰期弹窗 → Pine Script v5 编辑器 → AI 侧边栏（浅色/深色主题无缝切换）。</sub></p>

- **内置 Pine Script v5 编辑器与本地策略回测**：基于 PineTS 本地运行时，直接编写、保存并运行 `indicator()` 自定义技术指标与 `strategy()` 交易策略（如 SuperTrend 超级趋势策略及情绪门控叠加），支持主/副图渲染与买卖信号回测。
- **新闻快讯 K 线归因（`讯`）与情绪半衰期副图**：通过实体 ID 归因引擎（`src/news_attribution.py`），将全球四语种新闻流中与当前标的相关的快讯按时间戳精准钉在 K 线下方；点击任意 `讯` 图标即可展开按类别（监管/产品/财报/法律）分级的归因卡片与情绪半衰期曲线，并支持悬停单条屏蔽以持续校准归因质量。
- **超级图表 AI 侧边栏（双向控制 `chart_control` + `kline_draw`）**：在图表右侧直接呼出专属 AI 助手，随时针对当前标的与周期提问、让 AI 自动切换标的/周期/指标，或直接在 K 线上叠加支撑阻力位、通道与交易计划框。
- **未来时间轴与 10 种跨周期同步画线工具**：支持时间轴向右留白预判未来走势，10 种专业画线工具自动跨 `5m / 15m / 1H / 1D / 1W / 1M` 周期同步定位，支持 OHLC 磁吸、多标的叠加对比与复权切换。

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="./assets/readme/superchart-pine.png" alt="O2 超级图表与 Pine Script v5 编辑器" width="100%" />
      <p align="center"><sub><strong>Pine Script v5 编辑器 + <code>NEWS</code> 情绪副图</strong> — 蜡烛图叠加斐波那契回撤、<code>讯</code> 快讯标记、<code>NEWS(10.0×)</code> 情绪脉冲副图、底部 <code>SuperTrend</code> Pine v5 策略代码与右侧标的财务基本面。</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="./assets/readme/superchart-ai-sidebar.png" alt="O2 超级图表与右侧 AI 侧边栏" width="100%" />
      <p align="center"><sub><strong>SuperChart AI 侧边栏</strong> — 看盘同时一键展开右侧 AI 协同助手，支持结合当前 K 线上下文深度研判，并通过 <code>chart_control</code> 与 <code>kline_draw</code> 双向操控图表与画线图层。</sub></p>
    </td>
  </tr>
</table>

---

## 2. AI 投研智能体与 AI Elements 人机协同

### 多步自主工具调用、AI Elements 透明推演与结构化研报

面对跨市场、跨语种的复杂投研问题，O2 智能体会自动规划并并行调用行情接口、四语种新闻库、联网搜索、外部 API 与本地私有文档。全新引入 **AI Elements** 组件体系：实时流式渲染 `<Reasoning>` 思考过程（含耗时计时与完成后自动折叠）、`<ChainOfThought>` 结构化工具时间轴（支持展开查看每步调用的输入参数、执行耗时与输出摘要），以及统一收敛的 `<Sources>` 与 `<InlineCitation>` 悬浮溯源预览卡片，最终输出包含对比表格、技术指标分析与 **KaTeX 数学公式** 的结构化深度研报。

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="./assets/readme/ask-agent.png" alt="O2 智能体多工具自主编排" width="100%" />
      <p align="center"><sub><strong>多步自主工具编排</strong> — 实时拉取行情与多语种新闻情报，透明呈现思考链与每步工具调用细节。</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="./assets/readme/ask-response.png" alt="O2 结构化研报输出" width="100%" />
      <p align="center"><sub><strong>结构化深度研报</strong> — 事件时间线表格、多轨道风险拆解、关键均线/技术指标与公式渲染。</sub></p>
    </td>
  </tr>
</table>

### 对话内嵌事件标注 Superchart 与智能推荐追问卡

告别纯文字堆砌：O2 直接在回答中渲染基于 **SuperChart** 的可交互 K 线图，自动标出关键事件节点与支撑阻力价位，支持一键收藏/固定至看板；同时通过 **`Recommended` 交互推荐卡片**（`ask_user`）引导下一步深度研究动作。

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="./assets/readme/ask-superchart.png" alt="对话内嵌事件标注 K 线图" width="100%" />
      <p align="center"><sub><strong>内嵌事件标注 Superchart</strong> — 真实 K 线叠加关键事件节点（如复职/辞职/国会作证）、均线与关键价位线。</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="./assets/readme/ask-recommend.png" alt="智能推荐后续操作卡片" width="100%" />
      <p align="center"><sub><strong>上下文推荐卡片</strong> — 一键触发后续深度动作（建实时监控看板、会计风险深挖、三情景推演、横向对比等）。</sub></p>
    </td>
  </tr>
</table>

### 人机双向协同 K 线画图 (`kline_draw`)

O2 独创 **用户手绘层** 与 **AI 画线层** 双图层隔离与实时同步机制，覆盖问答、超级图表与看板全视图，内置 **10 种专业画线工具**（趋势线、射线、水平支撑阻力、三点平行通道、矩形、斐波那契回撤、价格区间、多头/空头持仓计划框、文字标注）及 OHLC 磁吸吸附。

在 K 线上手绘你的交易计划后直接提问 *"What is my position?"*，AI 会精准读取你的画线坐标，自动核算当前浮盈/浮亏、止损缓冲与盈亏比（R:R）；在给出优化方案时严格尊重用户图层，提供 **覆盖重绘 / 保留原图并叠加 AI 图层 / 仅保留测算数值** 三种无损协作方式。

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="./assets/readme/collab-kline-read.png" alt="AI 读取用户手绘 K 线交易计划" width="100%" />
      <p align="center"><sub><strong>AI 读懂你的手绘交易计划</strong> — 自动解析用户在纳指日线上手绘的下降通道与空头持仓框，实时测算入场位、止损缓冲与目标距离。</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="./assets/readme/collab-kline-adjust.png" alt="AI 协商调整画线图层" width="100%" />
      <p align="center"><sub><strong>安全无损的图层协作</strong> — 提出目标价与盈亏比优化建议后，弹出决策卡片由用户决定覆盖、叠加对比或仅保留数值。</sub></p>
    </td>
  </tr>
</table>

---

## 3. 24 列动态金融看板与行情终端

O2 的 **看板（Dashboard）** 融合了专业终端的高信息密度与现代桌面应用的流畅操控体验：内置 **24 列自由网格布局引擎**、多工作区标签页、编辑/锁定模式、**实时 SSE 数据总线**、视口内 5m K 线自动同步与 SWR 秒切、**40+ 个开箱即用的机构级组件**（含最新内置的 **`ust_spread_dual`** 10Y-2Y / 10Y-3M 美债双利差监控），以及由 AI 编写并在 AST 沙箱中自动定时刷新的 **Python 实时自定义图表**（`src/widget_runtime.py`）。

### 浅色与深色双主题全景监控台

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="./assets/readme/dashboard-light.png" alt="O2 浅色模式动态看板" width="100%" />
      <p align="center"><sub><strong>浅色模式总览</strong> — 自选列表与 5m 事件联动 K 线（叠加新闻快讯标记）、行业热力与广度、24H 舆情情绪指数、热门实体与全球市场交易时段。</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="./assets/readme/dashboard-dark.png" alt="O2 深色模式动态看板" width="100%" />
      <p align="center"><sub><strong>深色模式总览</strong> — 全套 shadcn-vue 控件、ECharts 与 Lightweight Charts 原生适配深色终端主题。</sub></p>
    </td>
  </tr>
</table>

### 24 列自由网格编排与专属行情工作台

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="./assets/readme/dashboard-grid-resize.png" alt="24 列自由网格拖拽缩放" width="100%" />
      <p align="center"><sub><strong>24 列自由网格编排</strong> — 拖拽吸附与实时行列坐标提示（如 <code>20/24列 × 11行</code>），支持自动防重叠紧凑排版与单卡最大化。</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="./assets/readme/markets-terminal.png" alt="O2 行情终端视图" width="100%" />
      <p align="center"><sub><strong>多市场网格与研判台</strong> — 跨市场实时迷你走势卡（A股/港股/美股/大宗/外汇/Binance &amp; OKX 加密）、主 K 线事件叠加与核心指数矩阵。</sub></p>
    </td>
  </tr>
</table>

<details>
<summary><strong>📸 展开查看全部看板生态与 AI 实时自定义图表画廊（共 5 组更多视图）</strong></summary>
<br />

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="./assets/readme/dashboard-intel.png" alt="风格因子、地缘赔率与数据总线" width="100%" />
      <p align="center"><sub><strong>多维宏观与数据总线</strong> — 5D/20D/60D 风格因子雷达、Polymarket 实时地缘与美联储决议赔率、Data Bus 外部数据源连通监控。</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="./assets/readme/dashboard-analog-macro.png" alt="历史走势类比与美林宏观时钟" width="100%" />
      <p align="center"><sub><strong>历史走势类比与宏观时钟</strong> — 30 日形态相似度匹配与 T+20 均值推演路径 + 美林时钟（增长动能/通胀压力/美元流动性实时象限）。</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="./assets/readme/dashboard-maritime-crowding.png" alt="海运咽喉点通行量与成交拥挤度" width="100%" />
      <p align="center"><sub><strong>航运咽喉点与市场拥挤度</strong> — 马六甲/直布罗陀/苏伊士/巴拿马/霍尔木兹海峡日度通行船次 + 全 A 行业成交额集中度（CR5/CR10/HHI）。</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="./assets/readme/dashboard-ports-breadth.png" alt="全球港口到港量与市场宽度情绪" width="100%" />
      <p align="center"><sub><strong>IMF PortWatch 港口监测与市场宽度</strong> — 全球主要港口日到港量（30 日均线与同比追踪）+ 涨跌家数分布、涨跌停与连板梯队情绪图。</sub></p>
    </td>
  </tr>
  <tr>
    <td colspan="2" valign="top">
      <img src="./assets/readme/dashboard-custom-widget.png" alt="AI 生成的红利 ETF 股息率择时分位自定义实时组件" width="100%" />
      <p align="center"><sub><strong>AI 生成实时 Python 自定义组件</strong> — 只需向 AI 描述你想追踪的指标（如 <em>红利 ETF 股息率择时分位与国债利差</em>），O2 自动编写沙箱取数脚本、生成交互 ECharts 并定时刷新、一键固定至看板。</sub></p>
    </td>
  </tr>
</table>

</details>

> **四层机构级跨市场风险雷达（`src/risk_radar.py`）**：融合 (1) Kritzman & Li **马氏湍流度（Mahalanobis Turbulence）**（10 类正交资产 + Ledoit-Wolf 收缩协方差）、(2) PCA **跨市场吸收比率（Absorption Ratio）** 与 ΔAR Z-Score、(3) **5 条机构领先传导链**（信用-权益、防御-周期、宏观铜金油债汇、全球流动性金丝雀 BTC vs NDX、A股 31 申万行业资金流），以及 (4) 滞后状态机驱动的 **0–100 综合风险温度计**。

---

## 4. 全球四语种情报流与地缘风险图谱

### 四语种实时新闻流引擎 (`新闻流`)

采用**零本地神经网络权重**的高性能原生加速管线：**Rust Tantivy** 提供多语种 BM25 全文检索引擎、**C++20 USearch** SIMD HNSW 实现 72 小时窗口内的同语种（`0.86`）与跨语种（`0.83`）语义去重聚类、`xxhash` 自动识别通讯社更新优先级（`4th LD > 2nd LD > URGENT`），并引入 **L0/L1 异步 LLM 情绪与影响力打分、事件分类及实体 ID 图表归因**。默认内置 **84 个四语种信源（英文 53 / 中文 19 / 俄文 6 / 日文 6）**，并支持自定义 RSS/OPML 与 RSSHub 镜像。

<img src="./assets/readme/news-wire.png" alt="O2 四语种全球新闻流与右侧阅读抽屉" width="100%" />
<p align="center"><sub><strong>四语种实时情报流与编辑级阅读抽屉</strong> — 顶部 shadcn-vue 筛选命令栏（时间窗/语种/分类/语义检索）、突发快讯横幅、右侧正文抽屉（支持一键 <strong>AI 研判</strong> 与关联实体标签），以及底部实时管线遥测（81/83 源在线、9 万+ 条目、去重与事件簇计数、净情绪值）。</sub></p>

### 100% 离线全球地缘图谱与因果传导图

系统从全球多语种新闻流中自动抽取国家、机构、人物与大宗资产实体，驱动 **100% 离线 Natural Earth 矢量世界地图**（`d3-geo` + `world-atlas`）与三层**因果传导网络（地缘国家 → 关键机构与人物 → 资产多空影响）**。

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="./assets/readme/geo-atlas.png" alt="100% 离线全球地缘图谱全屏视图" width="100%" />
      <p align="center"><sub><strong>全球地缘图谱（完全离线）</strong> — 冲突烈度分级着色、冲突/制裁/贸易关系弧线、右侧实体热度与情绪榜、底部资产多空影响条。</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="./assets/readme/geo-causal-graph.png" alt="实体因果传导网络" width="100%" />
      <p align="center"><sub><strong>实体因果传导图</strong> — 直观呈现地缘热点与核心人物如何向原油、比特币、AI、汇率、天然气等资产传导及情绪倾向。</sub></p>
    </td>
  </tr>
</table>

---

## 5. 开箱即用的机构级量化实验舱

**Windows 预编译安装包与便携版现已原生内置独立量化引擎（`quant_worker.exe`）**，完整打包 VectorBT 1.0、Qlib、LightGBM、Alphalens、TA-Lib、DuckDB、PyArrow 等 **14 项机构级量化核心库**，**无需本机安装 Python 或手动配置 `.venv_quant`，安装/解压即用**；源码开发模式下同样支持独立的 `.venv_quant` 隔离进程，完整打通 **PIT 数据入库 → 因子挖掘检验 → 择时/轮动/多因子 ML 回测 → 风险归因 → AI 一键诊断** 的量化投研闭环。

### 双引擎回测（VectorBT + Qlib/LightGBM）与风险归因

内置双均线、MACD、RSI/布林回归、海龟突破、多资产动量轮动、单因子择时、**Qlib + LightGBM 多因子选股**，支持 **自定义 Python 策略脚本**、日线/5 分钟级回测、K 线买卖点回放、二维参数敏感性热力图、独立 HTML 研报导出与一键 **AI 诊断**。

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="./assets/readme/quant-backtest.png" alt="量化回测工作台" width="100%" />
      <p align="center"><sub><strong>回测工作台</strong> — 全新 shadcn-vue 策略参数面板、策略净值/基准/超额/水下回撤曲线、逐笔交易明细、历史实验对比与一键 <em>AI 诊断</em>。</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="./assets/readme/quant-risk-attribution.png" alt="量化风险与归因分析" width="100%" />
      <p align="center"><sub><strong>风险与归因分析</strong> — 月度收益热力矩阵、最大历史回撤及修复周期表、60 日滚动夏普与 Beta、日收益分布与 VaR95/CVaR95。</sub></p>
    </td>
  </tr>
</table>

### 80 因子 Alphalens 实验室与 DuckDB + Parquet PIT 数仓

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="./assets/readme/quant-factors.png" alt="量化因子库与自定义公式编辑器" width="100%" />
      <p align="center"><sub><strong>因子实验室（80 内置因子 + 公式引擎）</strong> — 覆盖 Alpha101 (26)、Alpha158 (20)、PIT 财务 (13)、TA-Lib (11)、Alpha191 (10)，支持横截面/时序表达式编写、IC/RankIC/分层回测、相关性矩阵及一键送入多因子选股。</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="./assets/readme/quant-data-warehouse.png" alt="DuckDB 与 Parquet 本地量化数仓" width="100%" />
      <p align="center"><sub><strong>本地 PIT 量化数仓（DuckDB + ZSTD Parquet）</strong> — 覆盖 A 股/ETF/港股/美股/全球宏观 6,000+ 标的与 25 万+ PIT 财报记录；查询时动态前复权 + DuckDB <code>ASOF JOIN</code> 杜绝未来函数，支持断点续传与盘后自动同步。</sub></p>
    </td>
  </tr>
</table>

---

## 6. 原生内置浏览器与人机协同 Browser-Use

O2 在 Electron 桌面外壳中原生嵌入持久化 Chromium（`WebContentsView`，独立会话分区 `persist:o2-browser`），并向 AI 智能体开放 **28 项 Chrome DevTools Protocol (CDP) + Playwright ARIA 快照** 操作指令。

浏览器直接停靠在 **智能问答** 面板上方，既可像常规多标签浏览器一样自由浏览，也能实时观看 AI 自动检索网页、抓取数据；遇到账号登录、二次验证或人机校验时，AI 会调用 `wait_for_human` 暂停，由你在当前窗口完成后一键继续。

<img src="./assets/readme/native-browser-use.png" alt="O2 原生内置浏览器与 AI 协同" width="100%" />
<p align="center"><sub><strong>内联原生 Chromium 浏览器</strong> — 与 O2 Agent 对话框无缝衔接，实现可视化、可随时接管的网页研究与数据采集。</sub></p>

---

## 7. 本地多模态知识库与混合检索

专为管理政策法规、投研报告、财报、合同、PPT、电子表格与扫描件打造：支持 **26 种文件格式**、多项目/多层级文件夹隔离与知识库独立开关、**PaddleOCR-VL-1.6** 智能/云端高精度 OCR、视觉模型识图入库、按条款/标题/表格结构化切块，以及 **SQLite FTS5 BM25（jieba 分词）+ 向量语义 RRF** 混合检索。

<img src="./assets/readme/library-manager.png" alt="O2 本地多模态文档知识库" width="100%" />
<p align="center"><sub><strong>项目隔离的多模态文件库</strong> — 目录树管理、知识库启停开关、7 大文档类别自动智能归档、大模型结构化元数据提取与递归文件夹批量导入。</sub></p>

---

## 8. 开放 BYOK 生态与中英双语体验

O2 坚持完全开放架构（Bring Your Own Key），不绑定任何单一厂商；自由组合你的大模型、向量模型、搜索引擎与外部数据接口，并随时在 **简体中文** 与 **English** 之间无缝热切换。

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="./assets/readme/settings-providers.png" alt="多厂商大模型渠道配置" width="100%" />
      <p align="center"><sub><strong>多协议大模型提供商管理</strong> — 支持 OpenAI 兼容、Anthropic 与 Gemini 三大协议，自定义 Base URL、一键同步模型列表与 9 档推理深度调节。</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="./assets/readme/settings-external-apis.png" alt="多协议外部 API 连接器中心" width="100%" />
      <p align="center"><sub><strong>多协议外部 API 总线</strong> — 接入 FRED、EIA、SEC EDGAR、IMF PortWatch、世界银行、Finnhub、FMP 等外部源，支持 REST/GraphQL/JSON-RPC/SSE、8 种鉴权方式与 <strong>OpenAPI/Swagger 自动解析导入</strong>。</sub></p>
    </td>
  </tr>
</table>

<img src="./assets/readme/settings-general-zh.png" alt="原生中文界面与外观布局设置" width="100%" />
<p align="center"><sub><strong>原生双语与个性化配置（简体中文界面演示）</strong> — 全新 shadcn-vue 设置中心，支持界面语言热切换、红涨绿跌配色、浅色/深色主题、侧边标签页/收件箱布局、默认启动页、Animate UI Tempo 动效节奏与快捷键自定义。</sub></p>

---

## 🏗 系统架构

```mermaid
flowchart TB
    subgraph UI["桌面与 Web 客户端 (Electron 35 / WebView2 / 浏览器)"]
        SPA["Vue 3.5 + shadcn-vue (Reka UI) + Tailwind CSS v4 + AI Elements"]
        VIZ["SuperChart (Lightweight Charts 5 + PineTS v5) · ECharts 6 · D3-Geo"]
        WEBVIEW["原生内置 Chromium WebContentsView (CDP + Playwright ARIA)"]
    end

    subgraph CORE["本地 Python 核心引擎 (src/server.py · ThreadingHTTPServer + SSE)"]
        AGENT["18 工具自主 AI 投研智能体 (src/agent.py)"]
        WIDGETS["AST 沙箱 Python 实时图表运行时与调度器"]
        RADAR["四层跨市场风险雷达与地缘情报引擎"]
        HUB["高可用数据总线 (15 免费行情源 + 熔断降级 + Silver 数据清洗)"]
    end

    subgraph ENGINES["本地存储与计算引擎"]
        SQLITE[("统一 SQLite WAL + FTS5\n(知识库 · 新闻归因 · 画线图层 · 监控遥测)")]
        NEWS["多语种新闻引擎\n(Rust Tantivy BM25 + C++20 USearch HNSW + L0/L1 评分)"]
        QUANT["内置独立量化引擎 (quant_worker.exe / .venv_quant)\nVectorBT · Qlib · LightGBM · Alphalens\nDuckDB + ZSTD Parquet PIT 数仓"]
    end

    subgraph EXT["开放外部生态 (BYOK)"]
        LLM["大模型与向量接口\n(OpenAI · Anthropic · Gemini · DashScope)"]
        APIS["8 种联网搜索 · 84 路 RSS 信源 · 多协议外部 API"]
    end

    SPA --> CORE
    VIZ <--> CORE
    AGENT <--> WEBVIEW
    AGENT --> WIDGETS
    AGENT --> RADAR
    AGENT --> HUB
    AGENT --> SQLITE
    AGENT --> NEWS
    AGENT --> QUANT
    CORE --> LLM
    HUB --> APIS
    NEWS --> APIS
```

<details>
<summary><strong>🧰 展开查看 18 项内置 AI 智能体工具完整清单</strong></summary>
<br />

| 工具类别 | 工具名称 | 核心能力 |
|---|---|---|
| **本地知识库 (RAG)** | `search_docs`, `read_doc` | 26 种格式文档的 BM25 + 向量混合检索；按标题/文号精读全文或指定章节条款 |
| **金融行情与宏观** | `market_query`, `macro_query` | 全球/A股/港股/美股/加密行情、K 线、PIT 财报、资金流、行业板块、FRED 宏观、利率汇率、Polymarket 赔率与港口咽喉点 |
| **量化回测与因子** | `quant_backtest`, `quant_factor_eval` | 执行 VectorBT 择时轮动与 Qlib/LightGBM 多因子回测；运行 Alphalens 因子 IC/RankIC/分层收益检验 |
| **多语种情报分析** | `search_news`, `entity_brief`, `news_digest` | 英/中/俄/日四语种语义+关键词新闻检索、实体热度与情绪画像、过去 N 小时高影响简报 |
| **联网与外部 API** | `web_search`, `web_fetch`, `call_api` | 8 种可配搜索引擎、轻量网页正文抽取、REST/GraphQL/JSON-RPC/SSE 多协议调用与 OpenAPI 自动发现 |
| **图表与画线协同** | `render_visual`, `manage_widget`, `kline_draw`, `chart_control` | 创建/修改沙箱 Python 实时 ECharts 组件、专题看板，读写同步 K 线技术画线图层与双向操控超级图表 |
| **浏览器与本机交互** | `browser`, `pwsh`, `ask_user` | 28 项 CDP/ARIA 浏览器动作（含 `wait_for_human`）、PowerShell 命令执行与交互式澄清/推荐卡片 |

</details>

---

## 🛠 技术栈与目录结构

| 层级 | 核心技术 |
|---|---|
| **桌面与内置浏览器** | Electron 35（`WebContentsView`）、`playwright-injected`、`pywebview` 自动降级 |
| **前端界面与可视化** | Vue 3.5、**shadcn-vue (Reka UI)**、**Tailwind CSS v4**、**AI Elements**、Lucide Icons、ECharts 6、TradingView Lightweight Charts 5 + Drawing、**PineTS (Pine Script v5)**、D3-Geo + TopoJSON + World Atlas、Marked + KaTeX、esbuild |
| **核心后端** | Python 3.11+、`ThreadingHTTPServer` + SSE 实时推送、`httpx`、`curl_cffi`、`PyMuPDF`、`python-docx`、`jieba`、`trafilatura`、`lxml`、`networkx` |
| **检索与本地存储** | 统一 SQLite（WAL + FTS5）、Rust `tantivy`、C++20 `usearch`（SIMD HNSW）、`xxhash`、`duckdb`、`pyarrow`（ZSTD Parquet） |
| **内置量化计算引擎** | 独立可执行 `quant_worker.exe`（源码模式 `.venv_quant`）、`vectorbt`、`pyqlib`、`lightgbm`、`alphalens-reloaded`、`empyrical-reloaded`、`TA-Lib`、`cvxpy`、`baostock`、`pytdx` |
| **桌面打包发布** | PyInstaller（`build.spec` + `quant_worker.spec`）、Inno Setup 6（`setup.iss`）、`pack_release.py` |

```text
O2/
├── src/
│   ├── server.py             # 本地 HTTP/SSE 服务与 Electron/WebView 启动入口（默认 :8765）
│   ├── agent.py              # 18 工具自主 AI 投研智能体核心调度（流式 Reasoning & Tool 结构化事件）
│   ├── unified_db.py         # 统一 SQLite（WAL + FTS5）表结构与迁移管理
│   ├── widget_runtime.py     # AST 沙箱 Python 实时图表运行时与定时调度器
│   ├── risk_radar.py         # 四层跨市场风险雷达（湍流度、PCA 吸收率、传导链）
│   ├── geo_intel.py          # 地缘实体地理编码与因果传导网络引擎
│   ├── news_engine.py        # Rust Tantivy + C++20 USearch + xxhash 新闻处理引擎
│   ├── news_attribution.py   # 新闻实体 ID 图表归因与反馈校准引擎
│   ├── quant_*.py            # DuckDB+Parquet PIT 数仓、80 因子库、VectorBT/Qlib 引擎
│   ├── data_hub/             # 15 免费行情源（含 Binance/OKX）、熔断器、Silver 清洗与路由降级
│   └── web/
│       └── src/
│           ├── components/ui/          # shadcn-vue (Reka UI) 基础组件库
│           ├── components/ai-elements/ # Reasoning / ChainOfThought / Sources / Citation 等 AI 组件
│           └── ...                     # SuperChart、Pine 编辑器、看板、回测、新闻流视图
├── desktop/                  # Electron 35 桌面外壳与 Playwright ARIA 注入器
├── assets/                   # 应用图标与文档截图素材
├── build.spec                # O2 主程序 PyInstaller 打包配置
├── quant_worker.spec         # 内置独立量化引擎 quant_worker.exe 打包配置
├── O2.bat                    # Windows 一键桌面启动脚本
└── pack_release.py           # PyInstaller + Inno Setup 一体化安装包构建脚本
```

---

## 🚀 快速开始

### 方式一：直接下载预编译安装包（Windows x64，推荐）

前往 **[GitHub Releases](https://github.com/salverpan/Oxygen-FinAgent/releases)** 下载，已完整内置 **Python 核心引擎**、**Electron 35 原生浏览器外壳** 以及 **独立量化回测引擎 `quant_worker.exe`**，无需配置任何 Python 或 Node 环境：

- **`O2-v0.1.1-win-x64-setup.exe`** — Windows 一键安装版（无需管理员权限，量化实验舱开箱即用）。
- **`O2-v0.1.1-win-x64-portable.zip`** — 免安装绿色便携版，解压后双击 `O2.exe` 即可完整体验包括量化回测在内的全部功能。

### 方式二：源码运行（开发者 / macOS / Linux / Windows）

#### 环境要求

- **Python 3.11+**（核心后端）
- **Node.js 18+**（前端打包与可选的 Electron 桌面壳）
- *（可选）* **Python 3.10+**（用于源码模式下隔离运行量化实验舱 `.venv_quant`）

#### 1. 克隆仓库并安装核心 Python 环境

```bash
git clone https://github.com/salverpan/Oxygen-FinAgent.git
cd Oxygen-FinAgent

python -m venv .venv
# Windows PowerShell 激活：
.\.venv\Scripts\Activate.ps1
# macOS / Linux 激活：
# source .venv/bin/activate

pip install -r requirements.txt
```

*（可选 — 源码模式下启用量化回测与因子实验舱）*：

```bash
# Windows 一键安装：
.\install_quant.bat
# 或任意平台手动安装：
python -m venv .venv_quant
.\.venv_quant\Scripts\pip.exe install -r requirements-quant.txt
```

### 2. 构建前端与安装桌面外壳

```bash
# 编译 Vue 3.5 + shadcn-vue + Tailwind CSS v4 前端产物 (src/web/app.js)
cd src/web
npm install
node build.js
cd ../..

# 安装 Electron 35 外壳（启用原生桌面窗口与内置浏览器自动化）
cd desktop
npm install
cd ..
```

### 3. 启动 O2

- **桌面端模式（Windows 推荐）**：直接双击 `O2.bat`，或在终端运行：
  ```bash
  .\.venv\Scripts\python.exe src\server.py
  ```
- **纯 Web 服务模式（跨平台浏览器访问）**：
  ```bash
  .\.venv\Scripts\python.exe src\server.py --no-gui
  # 浏览器打开 http://127.0.0.1:8765（可附加自定义端口号，如 8766）
  ```

### 4. 首次运行配置

1. **开箱即用**：**15 个免费行情直连源**、**84 路多语种新闻流** 与 **超级图表 / 量化实验舱** 无需任何密钥即可直接运行。
2. **启用 AI 智能体**：打开 **设置 → 服务商与密钥**，填入你的大模型 API Key（支持 OpenAI 兼容、DeepSeek、Anthropic、Gemini）。首次保存配置后会自动在项目根目录生成本地 `config.json`。
3. **按需增强能力**：
   - **设置 → 默认模型**：配置向量模型以开启本地文档向量语义检索与跨语种新闻聚类；
   - **设置 → 情报与行情**：配置联网搜索引擎、外部 API（FRED、EIA、Finnhub、FMP 或一键导入 OpenAPI/Swagger 接口）及新闻源；
   - **设置 → 知识库与导入**：填入 PaddleOCR 密钥以解锁扫描版 PDF 高精度云端 OCR。

### 5. 构建 Windows 安装包 *（可选）*

需提前安装 **PyInstaller** 与 **Inno Setup 6**：

```bash
.\.venv\Scripts\python.exe pack_release.py
# 自动构建 O2 主程序 + 内置 quant_worker.exe，输出纯净安装包与便携版至 dist/（不含本地私有文档库与密钥）
```

---

## 🔒 隐私安全与免责声明

- **本地优先的数据主权**：所有 API 密钥（`config.json`）、本地数据库（`data/`）、私有文档（`docs/`）与向量缓存均完全存储于你的个人设备中，并已通过 `.gitignore` 严格排除在版本控制之外。
- **投研免责声明**：O2 提供的行情看板、风险雷达、新闻情绪分析与量化回测功能仅用于学术研究、数据分析与信息参考，**不构成任何形式的投资建议或交易承诺**。

---

## 📄 开源与许可协议

- **O2 本体代码**：采用 **MIT + No Capture License ([MITNC-1.1](./LICENSE))**（`LicenseRef-MITNC-1.1`，源码可见协议）。
- **第三方依赖独立边界（`AGPL-3.0-only`）**：超级图表内嵌的 Pine Script 运行时依赖 `pinets`（v0.13.1）独立受 **`AGPL-3.0-only`** 协议约束，与 O2 本体 `MITNC-1.1` 边界独立。详见 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md) 与 [licenses/pinets-AGPL-3.0.txt](./licenses/pinets-AGPL-3.0.txt)。
