<div align="center">

<img src="./assets/readme/o2-logo.png" alt="O2 Logo" width="88" height="88" />

# Oxygen-FinAgent

**Local-First AI Research Terminal, Quantitative Lab, Global News Wire & Multimodal Knowledge Workbench**

<p>
  <a href="./README.md"><img src="https://img.shields.io/badge/English-README-2563EB?style=for-the-badge" alt="English" /></a>
  <a href="./README_CN.md"><img src="https://img.shields.io/badge/简体中文-README__CN-10B981?style=for-the-badge" alt="简体中文" /></a>
</p>

<p>
  <strong>English</strong> &nbsp;|&nbsp; <a href="./README_CN.md">简体中文</a>
</p>

<p>
  <img src="https://img.shields.io/badge/Python-3.11%2B-3776AB?logo=python&logoColor=white" alt="Python 3.11+" />
  <img src="https://img.shields.io/badge/Electron-35-47848F?logo=electron&logoColor=white" alt="Electron 35" />
  <img src="https://img.shields.io/badge/Vue-3.5-4FC08D?logo=vuedotjs&logoColor=white" alt="Vue 3.5" />
  <img src="https://img.shields.io/badge/DuckDB%20%2B%20Parquet-Quant%20Warehouse-FFF000?logo=duckdb&logoColor=black" alt="DuckDB + Parquet" />
  <img src="https://img.shields.io/badge/Rust%20Tantivy%20%2B%20USearch-News%20Engine-EA580C" alt="Tantivy + USearch" />
  <img src="https://img.shields.io/badge/i18n-EN%20%2F%20中文-6366F1" alt="Bilingual EN / 中文" />
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MITNC--1.1-F59E0B" alt="MITNC-1.1 License" /></a>
</p>

<p>
  <a href="#-at-a-glance">Highlights</a> &nbsp;·&nbsp;
  <a href="#1-ai-research-agent--human-ai-collaborative-charting">AI Agent</a> &nbsp;·&nbsp;
  <a href="#2-dynamic-24-column-terminal-dashboard--markets">Dashboard</a> &nbsp;·&nbsp;
  <a href="#3-global-multilingual-news-wire--geo-intelligence">News &amp; Geo-Intel</a> &nbsp;·&nbsp;
  <a href="#4-institutional-grade-quantitative-lab">Quant Lab</a> &nbsp;·&nbsp;
  <a href="#5-native-embedded-chromium--browser-use">Browser-Use</a> &nbsp;·&nbsp;
  <a href="#6-local-first-multimodal-knowledge-library">Knowledge Library</a> &nbsp;·&nbsp;
  <a href="#7-open-byok-ecosystem--bilingual-experience">Open Ecosystem</a> &nbsp;·&nbsp;
  <a href="#-system-architecture">Architecture</a> &nbsp;·&nbsp;
  <a href="#-quick-start">Quick Start</a>
</p>

<br />

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/readme/dashboard-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/readme/dashboard-light.png" />
  <img src="./assets/readme/dashboard-light.png" alt="O2 Terminal Dashboard" width="100%" />
</picture>

<sub><em>Automatically adapts to your GitHub Light / Dark theme — O2 natively supports real-time Light/Dark switching &amp; EN/中文 bilingual hot-switching.</em></sub>

</div>

---

## ✨ At a Glance

**O2** unifies an autonomous **18-tool AI Research Agent**, a **39-widget Dynamic Market & Macro Dashboard**, a **VectorBT + Qlib Quantitative Lab**, an **84-feed 4-Language News & Geopolitical Intelligence Engine**, a **Native Embedded Chromium Browser-Use Agent**, and a **Local Multimodal Document Library** inside a single, local-first desktop and web application.

| Module | What Makes O2 Different |
|---|---|
| **🤖 AI Research Agent (`Ask`)** | Multi-step tool orchestration across 18 built-in tools, interactive follow-up recommendation cards, inline event-annotated K-lines, **bidirectional AI + User chart drawing collaboration**, and multimodal file/image attachments. |
| **📊 Dynamic Dashboard & Markets** | 24-column drag-and-resize free grid, **39 built-in widgets** (4-layer institutional Risk Radar, Sector Heatmap, Macro Yields/FX, Polymarket Odds, Maritime Chokepoints, Analog Finder, Macro Clock), plus **sandboxed Python AI Live Widgets**. |
| **🌍 Global News & Geo-Intel** | **84 preset feeds (EN/ZH/RU/JA)** powered by Rust **Tantivy** BM25 + C++20 **USearch** SIMD HNSW cross-lingual deduplication & clustering, live bilingual translation, 100% offline **Global Geo Atlas**, and **Causal Transmission Graph**. |
| **🧪 Quantitative Lab (`Backtest`)** | Isolated Python quant worker running **VectorBT** timing/rotation & **Qlib + LightGBM** multi-factor ML, **80 built-in factors** (Alpha101/158/191/TA-Lib/PIT Fundamentals) + custom formula DSL, and a **DuckDB + ZSTD Parquet** PIT warehouse. |
| **🌐 Native Browser-Use (`Browser`)** | Embedded Electron Chromium (`WebContentsView`) driven via **CDP + Playwright ARIA snapshots**, docked right inside the chat workspace with **human-in-the-loop** pause/resume for logins, 2FA, and CAPTCHAs. |
| **📚 Multimodal Knowledge Library** | Supports **26 file formats**, project/folder isolation, **PaddleOCR-VL-1.6** smart/cloud OCR, Vision LLM image indexing, and **SQLite FTS5 BM25 + Vector RRF** hybrid semantic search — 100% stored on your machine. |
| **🔌 Open BYOK & Multi-Protocol Hub** | Bring Your Own Key for OpenAI / Anthropic / Gemini models, **8 web search engines**, **13 zero-config free market data providers** with circuit-breaker failover, and **REST / GraphQL / JSON-RPC / OpenAPI** external connectors. |
| **🎨 Native Bilingual & Themes** | Instant **English / 简体中文** UI hot-switching, Light & Dark modes, CN/US market color conventions, 3 workspace layouts (Top Tabs / Side Tabs / Inbox), and configurable Animate UI motion tempo. |

---

## 1. AI Research Agent & Human-AI Collaborative Charting

### Multi-Step Autonomous Research & Structured Synthesis

Ask complex cross-domain questions combining live market data, multilingual news intelligence, web research, external APIs, and your private local documents. O2 plans tool calls transparently, cross-checks conflicting premises, and renders crisp Markdown reports with tables and **KaTeX** math.

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="./assets/readme/ask-agent.png" alt="O2 Ask Agent Tool Execution" width="100%" />
      <p align="center"><sub><strong>Autonomous Tool Orchestration</strong> — Live quote retrieval, multilingual news search, and premise verification before answering.</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="./assets/readme/ask-response.png" alt="O2 Structured Research Response" width="100%" />
      <p align="center"><sub><strong>Structured Research Output</strong> — Event timelines, technical indicator breakdowns, multi-track synthesis, and KaTeX formulas.</sub></p>
    </td>
  </tr>
</table>

### Inline Event-Annotated Supercharts & Interactive Next-Step Cards

Instead of returning walls of text, O2 renders interactive **SuperChart** K-lines directly inside the conversation with AI-drawn event markers, key support/resistance price levels, and one-click Dashboard pinning — paired with structured **`Recommended` follow-up cards** (`ask_user`) to drive deep-dive workflows in a single click.

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="./assets/readme/ask-superchart.png" alt="Inline Event-Annotated K-Line Superchart" width="100%" />
      <p align="center"><sub><strong>Interactive Inline Superchart</strong> — Real K-line candlesticks annotated with event markers, moving averages, and horizontal price levels.</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="./assets/readme/ask-recommend.png" alt="Interactive Follow-Up Recommendation Cards" width="100%" />
      <p align="center"><sub><strong>Interactive Recommendation Cards</strong> — Context-aware next-step actions (build live monitor, risk audit, scenario analysis, peer comparison).</sub></p>
    </td>
  </tr>
</table>

### Human-AI Collaborative K-Line Drawing (`kline_draw`)

O2 separates **User-owned drawings** and **AI-drawn annotations** into two synchronized layers persisted across Ask, Dashboard, and Markets — supporting **10 technical drawing tools** (Trend Line, Ray, Horizontal S/R, 3-Point Parallel Channel, Rectangle, Fibonacci Retracement, Price Range, Long/Short Position Boxes, Text Notes) with OHLC magnet snapping.

Draw your own trade plan on the chart, ask *"What is my position?"*, and O2 reads your exact hand-drawn coordinates, computes live distance to stop/target and R:R, and asks for your confirmation before modifying user-owned lines.

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="./assets/readme/collab-kline-read.png" alt="AI Reading User Hand-Drawn Chart Plan" width="100%" />
      <p align="center"><sub><strong>AI Reads Your Hand-Drawn Trade Plan</strong> — Inspects your parallel channel and short position box to calculate live Entry, Stop buffer, and Target distance.</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="./assets/readme/collab-kline-adjust.png" alt="AI Proposing Adjusted Chart Levels" width="100%" />
      <p align="center"><sub><strong>Safe Layer-Aware Collaboration</strong> — Proposes recalibrated Target &amp; R:R and lets you choose <em>Overwrite</em>, <em>Keep mine + AI overlay</em>, or <em>Numbers only</em>.</sub></p>
    </td>
  </tr>
</table>

---

## 2. Dynamic 24-Column Terminal Dashboard & Markets

O2's **Dashboard** combines a Bloomberg-grade multi-asset monitoring workspace with a **24-column drag-and-resize grid**, multi-workspace tabs, lock/edit mode, per-widget refresh intervals (`1m` to `daily`), **39 built-in widgets**, and **AI-authored Python Live Widgets** executed inside a safe AST-validated sandbox (`src/widget_runtime.py`).

### Light & Dark Mode Command Center

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="./assets/readme/dashboard-light.png" alt="O2 Dashboard Light Mode" width="100%" />
      <p align="center"><sub><strong>Light Mode Overview</strong> — Watchlist + Event-Linked K-Line, 4-Layer Cross-Market Risk Radar, Shenwan L1 Sector Heatmap, Macro Yields &amp; FX, Sentiment Index, and Market Hours.</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="./assets/readme/dashboard-dark.png" alt="O2 Dashboard Dark Mode" width="100%" />
      <p align="center"><sub><strong>Dark Mode Overview</strong> — Full native dark theme across all ECharts, Lightweight Charts, and institutional risk monitors.</sub></p>
    </td>
  </tr>
</table>

### Free-Grid Layout Editing & Dedicated Markets Desk

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="./assets/readme/dashboard-grid-resize.png" alt="24-Column Grid Drag and Resize" width="100%" />
      <p align="center"><sub><strong>24-Column Free-Grid Layout Engine</strong> — Drag, resize with live column/row coordinates (<code>20/24 cols × 11 rows</code>), auto-compact, and maximize any card.</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="./assets/readme/markets-terminal.png" alt="O2 Markets Chart Desk" width="100%" />
      <p align="center"><sub><strong>Markets Mode (Chart Desk)</strong> — Live multi-asset sparkline ticker strip (CN/HK/US/Commodities/FX/Crypto), Pro K-Line with event pins, Watchlist, and Market Grids.</sub></p>
    </td>
  </tr>
</table>

<details>
<summary><strong>📸 Expand Full Widget &amp; AI Custom Live-Widget Gallery (5 Additional Views)</strong></summary>
<br />

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="./assets/readme/dashboard-intel.png" alt="Style Factors, Polymarket Odds, Data Bus" width="100%" />
      <p align="center"><sub><strong>Multi-Asset Intelligence Row</strong> — Style Factors Radar (5D/20D/60D), Polymarket Geopolitical &amp; Macro Implied Odds, and Data Bus (39/41 active connectors).</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="./assets/readme/dashboard-analog-macro.png" alt="Analog Finder and Macro Clock" width="100%" />
      <p align="center"><sub><strong>Historical Analog Finder &amp; Macro Clock</strong> — 30D trajectory pattern matching with T+20 forward projection + Merrill Lynch Growth/Inflation/Liquidity regime clock.</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="./assets/readme/dashboard-maritime-crowding.png" alt="Maritime Chokepoints and Crowding" width="100%" />
      <p align="center"><sub><strong>Supply-Chain &amp; Crowding Monitors</strong> — Daily maritime chokepoint transit volumes (Malacca, Gibraltar, Suez, Panama, Hormuz) + A-Share turnover concentration (CR5/CR10/HHI).</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="./assets/readme/dashboard-ports-breadth.png" alt="Global Port Arrivals and Market Breadth" width="100%" />
      <p align="center"><sub><strong>IMF PortWatch &amp; Market Breadth</strong> — Global port daily vessel arrivals (30D MA vs. YoY) + Advance/Decline and consecutive Limit-Up sentiment ladders.</sub></p>
    </td>
  </tr>
  <tr>
    <td colspan="2" valign="top">
      <img src="./assets/readme/dashboard-custom-widget.png" alt="AI-Generated Custom Live ECharts Widget" width="100%" />
      <p align="center"><sub><strong>AI-Generated Custom Live Widget</strong> — Ask the agent to build any custom research chart (e.g., <em>Dividend ETF Yield Timing Percentile &amp; Bond Spread</em>); O2 writes, sandboxes, schedules, and pins it straight to your Dashboard.</sub></p>
    </td>
  </tr>
</table>

</details>

> **4-Layer Institutional Cross-Market Risk Radar (`src/risk_radar.py`)**: Combines (1) Kritzman & Li **Mahalanobis Turbulence Index** with Ledoit-Wolf shrinkage over a 10-asset orthogonal basket, (2) PCA **Cross-Market Absorption Ratio** & delta-AR Z-score, (3) **5 Leading Transmission Chains** (Credit-Equity, Defensive-Cyclical, Macro Commodities/Rates, Global Liquidity Canary, CN Sector Moneyflow), and (4) a hysteresis **Composite Risk Thermometer (0–100)**.

---

## 3. Global Multilingual News Wire & Geo-Intelligence

### 4-Language Real-Time Intelligence Wire (`News`)

Built on a zero-local-weight native pipeline — **Rust Tantivy** for multilingual BM25 search, **C++20 USearch** SIMD HNSW for same-language (`0.86`) and cross-lingual (`0.83`) semantic deduplication & clustering, and `xxhash` wire-update precedence — ingesting **84 preset feeds across English (53), Chinese (19), Russian (6), and Japanese (6)** plus custom RSS/OPML & RSSHub mirrors.

<img src="./assets/readme/news-wire.png" alt="O2 Multilingual Global News Wire" width="100%" />
<p align="center"><sub><strong>Live Multilingual Wire</strong> — Real-time Breaking News banner, live telemetry (81/83 feeds, 46K+ wire items, dedup &amp; cluster counts, entity count, net sentiment), Semantic Search, and instant <strong>Translation / Bilingual / Original</strong> toggle.</sub></p>

### Offline Global Geo Atlas & Causal Transmission Graph

Entities extracted from global wire feeds automatically populate an **100% offline Natural Earth TopoJSON World Map** (`d3-geo` + `world-atlas`) and a 3-tier **Causal Graph** tracing events from *Geopolitics & Nations* → *Key Orgs & Figures* → *Bullish/Bearish Asset Impacts*.

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="./assets/readme/geo-atlas.png" alt="Global Geo Atlas Full View" width="100%" />
      <p align="center"><sub><strong>Global Geo Atlas (100% Offline)</strong> — Conflict intensity choropleth, bilateral/sanction/trade arcs, live entity mention &amp; sentiment table, and bottom asset-impact dock.</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="./assets/readme/geo-causal-graph.png" alt="Entity Causal Transmission Graph" width="100%" />
      <p align="center"><sub><strong>Causal Transmission Graph</strong> — Maps geopolitical hotspots and key figures directly onto affected assets (Oil, Bitcoin, AI, FX, Natural Gas) with sentiment polarity.</sub></p>
    </td>
  </tr>
</table>

---

## 4. Institutional-Grade Quantitative Lab

Powered by an isolated Python quant worker (`.venv_quant`), O2 delivers an end-to-end local quantitative research workflow — from PIT data warehousing to factor mining, multi-factor ML stock selection, timing/rotation backtesting, risk attribution, and one-click **AI Diagnose**.

### Dual Backtest Engine (VectorBT + Qlib/LightGBM) & Risk Attribution

Supports built-in strategies (`Dual MA`, `MACD Trend`, `RSI/BOLL Reversion`, `Turtle Breakout`, `Multi-Asset Momentum Rotation`, `Factor Timing`, `Qlib + LightGBM Multi-Factor`), **Custom Python Strategy Scripts**, K-Line Trade Replay, 2D Parameter Sensitivity Sweeps, and standalone HTML report export.

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="./assets/readme/quant-backtest.png" alt="Quant Lab Backtest Workbench" width="100%" />
      <p align="center"><sub><strong>Backtest Workbench</strong> — Strategy vs. benchmark equity, underwater drawdown, daily returns, trade logs, run history comparison, and one-click <em>AI Diagnose</em>.</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="./assets/readme/quant-risk-attribution.png" alt="Quant Lab Risk and Attribution" width="100%" />
      <p align="center"><sub><strong>Risk &amp; Attribution Analytics</strong> — Monthly Returns % heatmap, Worst Drawdowns &amp; recovery spans, Rolling 60D Sharpe &amp; Beta, and VaR95 / CVaR95 distribution.</sub></p>
    </td>
  </tr>
</table>

### 80-Factor Alphalens Lab & DuckDB + Parquet PIT Data Warehouse

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="./assets/readme/quant-factors.png" alt="Quant Lab Factor Library and Formula Editor" width="100%" />
      <p align="center"><sub><strong>Factor Lab (80 Built-In Factors + Formula DSL)</strong> — Alpha101 (26), Alpha158 (20), Fundamental PIT (13), TA-Lib (11), Alpha191 (10), custom cross-sectional/time-series expressions, Alphalens IC/Quantiles, correlation matrix, and one-click send to Multi-Factor.</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="./assets/readme/quant-data-warehouse.png" alt="Quant Lab DuckDB and Parquet Data Warehouse" width="100%" />
      <p align="center"><sub><strong>PIT Data Warehouse (DuckDB + ZSTD Parquet)</strong> — 6,000+ symbols across A-Shares, ETFs, HK, US, and Global Macro + 250K+ PIT filings, dynamic forward-adjustment, DuckDB <code>ASOF JOIN</code> zero-lookahead alignment, and post-close auto-sync.</sub></p>
    </td>
  </tr>
</table>

---

## 5. Native Embedded Chromium & Browser-Use

O2 embeds a persistent Chromium browser (`WebContentsView`, `persist:o2-browser`) natively inside the Electron shell and exposes **28 Chrome DevTools Protocol (CDP) + Playwright ARIA snapshot actions** to the AI Agent.

The browser docks directly inside the **Ask** co-panel so you can watch the agent navigate, inspect DOM/network/downloads, and seamlessly take over via **`wait_for_human`** whenever a site requires login, 2FA, or CAPTCHA verification.

<img src="./assets/readme/native-browser-use.png" alt="O2 Native Embedded Browser-Use" width="100%" />
<p align="center"><sub><strong>Inline Co-Panel Native Browser</strong> — Multi-tab Chromium embedded directly above the O2 Agent prompt bar for live human-in-the-loop web research and data collection.</sub></p>

---

## 6. Local-First Multimodal Knowledge Library

Organize private PDFs, policies, financial filings, contracts, slide decks, spreadsheets, and images across isolated projects and folders — with **26 supported file formats**, **PaddleOCR-VL-1.6** smart/cloud OCR for scanned documents, Vision LLM image understanding, structure-aware chunking, and **SQLite FTS5 BM25 (`jieba`) + Vector RRF** hybrid search.

<img src="./assets/readme/library-manager.png" alt="O2 Local Multimodal Document Library" width="100%" />
<p align="center"><sub><strong>Project-Isolated Document Library</strong> — Folder hierarchy, per-knowledge-base RAG toggles, auto-classification into 7 document types, smart metadata extraction, and recursive folder import.</sub></p>

---

## 7. Open BYOK Ecosystem & Bilingual Experience

O2 never locks you into a single vendor. Connect any LLM provider, embedder, search engine, or external REST/GraphQL/JSON-RPC API — and switch between **English** and **简体中文** on the fly.

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="./assets/readme/settings-providers.png" alt="Multi-Provider LLM Settings" width="100%" />
      <p align="center"><sub><strong>Multi-Provider LLM Management</strong> — OpenAI-compatible, Anthropic, and Gemini protocols with custom Base URLs, one-click Model Sync, and 9-level reasoning effort controls.</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="./assets/readme/settings-external-apis.png" alt="External API Connector Hub" width="100%" />
      <p align="center"><sub><strong>Multi-Protocol External API Hub</strong> — Connect FRED, EIA, SEC EDGAR, IMF PortWatch, World Bank, Finnhub, FMP, and custom endpoints via REST/GraphQL/JSON-RPC/SSE with 8 auth methods and <strong>OpenAPI/Swagger auto-import</strong>.</sub></p>
    </td>
  </tr>
</table>

<img src="./assets/readme/settings-general-zh.png" alt="Bilingual Chinese UI and Appearance Settings" width="100%" />
<p align="center"><sub><strong>Native Bilingual &amp; Appearance Controls (Shown in 简体中文)</strong> — Hot-switch UI language (EN / 简体中文), CN/US market colors, Light/Dark themes, 3 layouts (Top Tabs / Side Tabs / Inbox), Animate UI Tempo, and Steer/Queue follow-up behavior.</sub></p>

---

## 🏗 System Architecture

```mermaid
flowchart TB
    subgraph UI["Desktop & Web Client (Electron 35 / WebView2 / Browser)"]
        SPA["Vue 3 + Ant Design Vue 4 SPA"]
        VIZ["ECharts 6 · Lightweight Charts 5 · D3-Geo Offline Atlas"]
        WEBVIEW["Embedded Chromium WebContentsView (CDP + Playwright ARIA)"]
    end

    subgraph CORE["Local Python Core (src/server.py · ThreadingHTTPServer)"]
        AGENT["18-Tool AI Research Agent (src/agent.py)"]
        WIDGETS["Sandboxed Python Widget Runtime & Scheduler"]
        RADAR["4-Layer Institutional Risk Radar & Geo-Intel"]
        HUB["Resilient Data Hub (13 Free Providers + Circuit Breaker + Silver DQ)"]
    end

    subgraph ENGINES["Local Storage & Compute Engines"]
        SQLITE[("Unified SQLite WAL + FTS5\n(Docs · News · Drawings · Telemetry)")]
        NEWS["News Engine\n(Rust Tantivy BM25 + C++20 USearch HNSW)"]
        QUANT["Isolated Quant Worker (.venv_quant)\nVectorBT · Qlib · LightGBM · Alphalens\nDuckDB + ZSTD Parquet PIT Warehouse"]
    end

    subgraph EXT["Open External Ecosystem (BYOK)"]
        LLM["LLM & Embedding APIs\n(OpenAI · Anthropic · Gemini · DashScope)"]
        APIS["8 Web Search Engines · 84 RSS Feeds · Multi-Protocol APIs"]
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
<summary><strong>🧰 View Complete 18-Tool Agent Reference Matrix</strong></summary>
<br />

| Category | Tools | Capabilities |
|---|---|---|
| **Local RAG** | `search_docs`, `read_doc` | Hybrid BM25 + vector chunk search across 26 file formats; targeted full-doc or section/article reading |
| **Financial Markets & Macro** | `market_query`, `macro_query` | Global/CN/HK/US quotes, K-lines, PIT fundamentals, moneyflow, sectors, FRED, yields, FX, Polymarket odds, PortWatch chokepoints |
| **Quantitative Research** | `quant_backtest`, `quant_factor_eval` | VectorBT timing/rotation & Qlib/LightGBM multi-factor backtests; Alphalens IC/RankIC/Quantile factor evaluation |
| **News Intelligence** | `search_news`, `entity_brief`, `news_digest` | 4-language semantic/keyword news search, entity mention velocity & sentiment profiles, trailing N-hour briefings |
| **Live Web & External APIs** | `web_search`, `web_fetch`, `call_api` | 8 configurable search engines, lightweight article extraction, multi-protocol REST/GraphQL/JSON-RPC/SSE + OpenAPI discovery |
| **Charts & Dashboards** | `render_visual`, `manage_widget`, `kline_draw` | Create/edit sandboxed Python live ECharts widgets, multi-widget Topic Boards, and collaborative K-line technical drawings |
| **Browser & Local Machine** | `browser`, `pwsh`, `ask_user` | 28 CDP/ARIA browser actions with `wait_for_human`, PowerShell execution, and interactive clarification/recommendation cards |

</details>

---

## 🛠 Tech Stack & Project Structure

| Layer | Technologies |
|---|---|
| **Desktop & Browser** | Electron 35 (`WebContentsView`), `playwright-injected`, `pywebview` fallback |
| **Frontend** | Vue 3.5, Ant Design Vue 4, ECharts 6, TradingView Lightweight Charts 5 + Drawing, D3-Geo + TopoJSON + World Atlas, Marked + KaTeX, esbuild |
| **Core Backend** | Python 3.11+, `ThreadingHTTPServer`, `httpx`, `curl_cffi`, `PyMuPDF`, `python-docx`, `jieba`, `trafilatura`, `lxml`, `networkx` |
| **Search & Storage** | Unified SQLite (WAL + FTS5), Rust `tantivy`, C++20 `usearch` (SIMD HNSW), `xxhash`, `duckdb`, `pyarrow` (ZSTD Parquet) |
| **Quant Lab Worker** | Python 3.10+ (`.venv_quant`), `vectorbt`, `pyqlib`, `lightgbm`, `alphalens-reloaded`, `empyrical-reloaded`, `TA-Lib`, `cvxpy`, `baostock`, `pytdx` |
| **Packaging** | PyInstaller (`build.spec`), Inno Setup 6 (`setup.iss`), `pack_release.py` |

```text
O2/
├── src/
│   ├── server.py             # Local HTTP server & Electron/WebView launcher (default :8765)
│   ├── agent.py              # 18-tool autonomous AI Research Agent
│   ├── unified_db.py         # Unified SQLite (WAL + FTS5) schema & migrations
│   ├── widget_runtime.py     # AST-sandboxed Python Live Widget runtime & scheduler
│   ├── risk_radar.py         # 4-layer Cross-Market Risk Radar (Turbulence, PCA AR, Chains)
│   ├── geo_intel.py          # Geopolitical entity geocoding & causal transmission engine
│   ├── news_engine.py        # Rust Tantivy + C++20 USearch + xxhash news pipeline
│   ├── quant_*.py            # DuckDB+Parquet PIT warehouse, 80 factors, VectorBT/Qlib worker
│   ├── data_hub/             # 13 zero-config providers, circuit breaker, Silver DQ & failover
│   └── web/                  # Vue 3 SPA source (src/web/src/) & esbuild bundler
├── desktop/                  # Electron 35 shell & Playwright ARIA injector
├── assets/                   # App icon & documentation visuals
├── O2.bat                    # One-click Windows launcher
└── pack_release.py           # PyInstaller + Inno Setup release packager
```

---

## 🚀 Quick Start

### Option A: Download Pre-Built Desktop Release (Windows x64 — Fastest)

Download from **[GitHub Releases](https://github.com/salverpan/Oxygen-FinAgent/releases)** — includes the full Python core & embedded **Electron 35** browser shell with zero Python/Node setup required:

- **`O2-v0.1.1-win-x64-setup.exe`** — One-click Windows installer (no admin privileges required).
- **`O2-v0.1.1-win-x64-portable.zip`** — Unzip and run `O2.exe` directly.
- *(Optional)* Double-click `install_quant.bat` in the O2 folder to install the isolated `.venv_quant` Quant Lab add-on (requires Python 3.10+).

### Option B: Run From Source (Developers / macOS / Linux / Windows)

#### Prerequisites

- **Python 3.11+** (core backend)
- **Node.js 18+** (frontend bundling & optional Electron desktop shell)
- *(Optional)* **Python 3.10+** for the isolated Quant Lab worker (`.venv_quant`)

#### 1. Clone & Install Core Python Environment

```bash
git clone https://github.com/salverpan/Oxygen-FinAgent.git
cd Oxygen-FinAgent

python -m venv .venv
# Windows PowerShell:
.\.venv\Scripts\Activate.ps1
# macOS / Linux:
# source .venv/bin/activate

pip install -r requirements.txt
```

*(Optional — enable Quantitative Backtesting & Factor Lab)*:

```bash
# Windows one-click helper:
.\install_quant.bat
# Or manually on any OS:
python -m venv .venv_quant
.\.venv_quant\Scripts\pip.exe install -r requirements-quant.txt
```

### 2. Build Frontend & Install Desktop Shell

```bash
# Compile Vue 3 SPA bundle (src/web/app.js)
cd src/web
npm install
node build.js
cd ../..

# Install Electron 35 shell (required for native window & embedded Browser-Use)
cd desktop
npm install
cd ..
```

### 3. Launch O2

- **Desktop Mode (Windows — Recommended)**: Double-click `O2.bat` or run:
  ```bash
  .\.venv\Scripts\python.exe src\server.py
  ```
- **Headless Web Mode (Any OS / Browser)**:
  ```bash
  .\.venv\Scripts\python.exe src\server.py --no-gui
  # Open http://127.0.0.1:8765 in your browser (or pass a custom port, e.g. 8766)
  ```

### 4. First-Launch Setup

1. **Works Out of the Box**: **13 free market data providers** and **84 multilingual news feeds** run immediately with zero API keys.
2. **Activate AI Agent**: Open **Settings → Providers** and enter your API key (OpenAI-compatible, DeepSeek, Anthropic, or Gemini). `config.json` is automatically created locally on first save.
3. **Optional Enhancements**:
   - **Settings → Embeddings** — enable vector semantic search & cross-lingual news clustering.
   - **Settings → Web Search** — configure any of the 8 supported search engines.
   - **Settings → External APIs** — connect FRED, EIA, Finnhub, FMP, or import any OpenAPI/Swagger spec.
   - **Settings → Documents & OCR** — add a PaddleOCR token for high-accuracy cloud OCR on scanned PDFs.

### 5. Build Windows Installer *(Optional)*

Requires **PyInstaller** and **Inno Setup 6**:

```bash
.\.venv\Scripts\python.exe pack_release.py
# Outputs clean installer to dist/O2-Setup.exe (excludes local documents by default)
```

---

## 🔒 Privacy, Security & Disclaimer

- **Local-First by Design**: All API keys (`config.json`), databases (`data/`), local documents (`docs/`), and cached embeddings remain strictly on your device and are excluded from version control via `.gitignore`.
- **Financial Disclaimer**: O2's market terminals, risk radar, news analytics, and quantitative backtesting modules are provided strictly for research, education, and informational purposes — **nothing generated by O2 constitutes financial or investment advice**.

---

## 📄 License

- **O2 Core Codebase**: Licensed under the **MIT + No Capture License ([MITNC-1.1](./LICENSE))** (`LicenseRef-MITNC-1.1`, Source-Available).
- **Third-Party Dependency Boundary (`AGPL-3.0-only`)**: The bundled SuperChart Pine Script runtime (`pinets` v0.13.1) is independently governed by **`AGPL-3.0-only`**, separate from O2's `MITNC-1.1` core license. See [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md) and [licenses/pinets-AGPL-3.0.txt](./licenses/pinets-AGPL-3.0.txt) for details.
