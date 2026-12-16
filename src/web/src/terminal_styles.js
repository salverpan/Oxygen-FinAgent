// Apple Human Interface Guidelines (Apple Stocks / Apple News / macOS Sequoia)
// Unified visual system for Dashboard (看板), Market (行情), News (新闻流), and Widgets (小模块)

const TERMINAL_CSS = `
:root {
  --fin-canvas: #fafafa;
  --fin-card: #ffffff;
  --fin-card-subtle: #f7f7f8;
  --fin-toolbar: rgba(255, 255, 255, 0.92);
  --fin-border: rgba(23, 23, 23, 0.08);
  --fin-hairline: rgba(23, 23, 23, 0.06);
  --fin-seg-bg: rgba(23, 23, 23, 0.06);
  --fin-seg-thumb: #ffffff;
  --fin-seg-shadow: 0 1px 2px rgba(0, 0, 0, 0.06), 0 0 0 0.5px rgba(23, 23, 23, 0.05);
  --fin-tint: #4273bd;
  --fin-tint-soft: rgba(66, 115, 189, 0.10);
  --fin-card-shadow: 0 1px 2px rgba(0, 0, 0, 0.03);
  --fin-card-shadow-hover: 0 4px 12px rgba(0, 0, 0, 0.05);
  --fin-row-hover: rgba(23, 23, 23, 0.03);
  --fin-row-active: rgba(66, 115, 189, 0.08);
}

html[data-theme="dark"],
html.dark {
  --fin-canvas: #141415;
  --fin-card: #19191b;
  --fin-card-subtle: #1e1e20;
  --fin-toolbar: rgba(25, 25, 27, 0.94);
  --fin-border: rgba(237, 237, 237, 0.085);
  --fin-hairline: rgba(237, 237, 237, 0.06);
  --fin-seg-bg: rgba(237, 237, 237, 0.08);
  --fin-seg-thumb: #262629;
  --fin-seg-shadow: 0 1px 2px rgba(0, 0, 0, 0.35), 0 0 0 0.5px rgba(237, 237, 237, 0.08);
  --fin-tint: #5a89d1;
  --fin-tint-soft: rgba(66, 115, 189, 0.18);
  --fin-card-shadow: none;
  --fin-card-shadow-hover: none;
  --fin-row-hover: rgba(237, 237, 237, 0.04);
  --fin-row-active: rgba(66, 115, 189, 0.16);
}

html[data-mkt-scheme="cn"] {
  --up: #e11d48;
  --down: #059669;
}
html[data-theme="dark"][data-mkt-scheme="cn"],
html.dark[data-mkt-scheme="cn"] {
  --up: #ff453a;
  --down: #30d158;
}
html[data-mkt-scheme="intl"] {
  --up: #059669;
  --down: #e11d48;
}
html[data-theme="dark"][data-mkt-scheme="intl"],
html.dark[data-mkt-scheme="intl"] {
  --up: #30d158;
  --down: #ff453a;
}

/* ==================== Shells & Matte Canvas ==================== */
.dash-shell,
.mk-shell,
.news-shell {
  background: var(--fin-canvas);
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Microsoft YaHei UI", "Microsoft YaHei", "PingFang SC", "Noto Sans SC", sans-serif;
}

.ft-mono {
  font-family: "SF Mono", "JetBrains Mono", "Cascadia Mono", Consolas, "PingFang SC", "Microsoft YaHei UI", "Microsoft YaHei", sans-serif !important;
  font-variant-numeric: tabular-nums;
  font-feature-settings: "tnum" 1;
}

/* ==================== Unified Clean Top Command Bar ==================== */
.ft-cmdbar,
.ft-news-cmd {
  height: auto;
  min-height: 40px;
  padding: 0 14px;
  gap: 10px;
  background: var(--fin-card);
  border-bottom: 1px solid var(--fin-hairline);
  overflow: visible;
}
.ft-cmdbar .sp-wrap {
  flex: 0 1 156px;
  min-width: 104px;
}
.ft-cmdbar .ft-tools-group {
  margin-left: auto;
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 2px;
}

.ft-sep {
  width: 1px;
  height: 14px;
  background: var(--fin-border);
  margin: 0 3px;
  flex: none;
}

/* ==================== Clean Underline Workspace Tabs ==================== */
.ws-tab-strip {
  display: inline-flex;
  align-items: stretch;
  gap: 16px;
  padding: 0;
  height: 40px;
  border-radius: 0;
  background: transparent !important;
  flex: 1 1 auto;
  min-width: 0;
  max-width: 100%;
  overflow-x: auto;
  scrollbar-width: none;
}
.ws-tab-strip::-webkit-scrollbar { display: none; }

.ws-tab {
  position: relative;
  flex: 0 0 auto;
  min-width: auto;
  max-width: 180px;
  height: 40px;
  padding: 0 2px;
  border-radius: 0;
  border: none !important;
  background: transparent !important;
  box-shadow: none !important;
  color: var(--muted-foreground);
  font-size: 12.5px;
  font-weight: 500;
  letter-spacing: -0.01em;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  transition: color 0.14s ease;
}
.ws-tab .ws-tab-del {
  display: none;
  width: 15px;
  height: 15px;
  border-radius: 4px;
  font-size: 12px;
  line-height: 1;
  color: var(--muted-foreground);
}
.ws-tab:hover .ws-tab-del,
.ws-tab.on .ws-tab-del {
  display: inline-grid;
  place-items: center;
}
.ws-tab:hover {
  color: var(--foreground);
}
.ws-tab.on {
  flex: 0 0 auto;
  max-width: 210px;
  background: transparent !important;
  color: var(--foreground) !important;
  font-weight: 600;
  box-shadow: none !important;
}
.ws-tab.on::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  border-radius: 2px 2px 0 0;
  background: var(--fin-tint);
}
.ws-tab.on .ws-tab-del:hover {
  background: var(--fin-row-hover);
  color: var(--down);
}
/* Responsive narrow-window command bar: Row 1 = scrollable workspace tabs, Row 2 = search + actions */
@media (max-width: 820px) {
  .ft-cmdbar {
    flex-wrap: wrap;
    row-gap: 4px;
    padding: 4px 10px 6px;
  }
  .ft-cmdbar > .ws-tab-strip {
    order: 1;
    flex: 1 1 calc(100% - 34px);
    height: 34px;
    gap: 14px;
  }
  .ft-cmdbar > .ws-tab-strip .ws-tab {
    height: 34px;
  }
  .ft-cmdbar > .ws-tab-strip + .ft-icon-btn {
    order: 2;
  }
  .ft-cmdbar > .ft-sep {
    display: none;
  }
  .ft-cmdbar > .sp-wrap {
    order: 3;
    flex: 1 1 140px;
    max-width: none;
  }
  .ft-cmdbar > .ft-tools-group {
    order: 4;
  }
}

.news-lang-pills,
.ep-pills,
.qw-pills,
.fin-seg {
  display: inline-flex;
  align-items: center;
  gap: 1px;
  padding: 2px;
  border-radius: 7px;
  background: var(--fin-seg-bg);
  border: none !important;
}

.news-pill-btn,
.ep-pill,
.fin-seg-btn {
  height: 22px;
  padding: 0 8px;
  border-radius: 5.5px;
  border: none !important;
  background: transparent;
  color: var(--muted-foreground);
  font-size: 11.5px;
  font-weight: 500;
  line-height: 22px;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.15s ease, color 0.15s ease, box-shadow 0.15s ease;
}
.news-pill-btn:hover,
.ep-pill:hover,
.fin-seg-btn:hover {
  color: var(--foreground);
}
.news-pill-btn.on,
.ep-pill.on,
.fin-seg-btn.on {
  background: var(--fin-seg-thumb) !important;
  color: var(--foreground) !important;
  font-weight: 600;
  box-shadow: var(--fin-seg-shadow);
}

/* ==================== Subtle Apple Buttons & Chips ==================== */
.ft-btn {
  height: 26px;
  padding: 0 9px;
  border-radius: 7px;
  border: 1px solid var(--fin-border);
  background: var(--fin-card);
  color: var(--muted-foreground);
  font-size: 11.5px;
  font-weight: 500;
  box-shadow: none;
  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}
.ft-btn:hover {
  color: var(--foreground);
  border-color: rgba(15, 23, 42, 0.15);
  background: var(--fin-card);
}
html.dark .ft-btn:hover,
html[data-theme="dark"] .ft-btn:hover {
  border-color: rgba(255, 255, 255, 0.14);
}
.ft-btn.on {
  background: var(--fin-tint-soft) !important;
  color: var(--fin-tint) !important;
  border-color: transparent !important;
  font-weight: 600;
}

.ft-icon-btn {
  width: 26px;
  height: 26px;
  border-radius: 7px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--muted-foreground);
  transition: background 0.14s ease, color 0.14s ease;
}
.ft-icon-btn:hover {
  background: var(--fin-seg-bg);
  color: var(--foreground);
  border-color: transparent;
}
.ft-icon-btn.on {
  background: transparent !important;
  color: var(--fin-tint) !important;
  border-color: transparent !important;
}
.ft-icon-btn.on:hover {
  background: var(--fin-tint-soft) !important;
}
.ft-icon-btn.warn-on {
  background: transparent !important;
  color: #d97706 !important;
  border-color: transparent !important;
}
.ft-icon-btn.warn-on:hover {
  background: rgba(245, 158, 11, 0.12) !important;
}
html.dark .ft-icon-btn.warn-on,
html[data-theme="dark"] .ft-icon-btn.warn-on {
  color: #fbbf24 !important;
}

.ft-badge-mini {
  height: 26px;
  padding: 0 10px;
  border-radius: 7px;
  border: 1px solid var(--fin-border);
  background: var(--fin-card);
  color: var(--foreground);
  font-size: 12px;
  font-weight: 500;
  gap: 5px;
}
.ft-badge-mini:hover {
  background: var(--fin-row-hover);
  border-color: var(--fin-border);
}
.ft-badge-mini.primary {
  background: var(--fin-tint-soft) !important;
  color: var(--fin-tint) !important;
  border-color: transparent !important;
  font-weight: 600;
}
.ft-badge-mini.primary:hover {
  filter: brightness(0.97);
}
.ft-badge-mini.warn {
  background: rgba(245, 158, 11, 0.14) !important;
  color: #d97706 !important;
  border-color: transparent !important;
  font-weight: 600;
}
html.dark .ft-badge-mini.warn,
html[data-theme="dark"] .ft-badge-mini.warn {
  color: #fbbf24 !important;
}

.ft-chip {
  height: 21px;
  padding: 0 7px;
  border-radius: 5.5px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--muted-foreground);
  font-size: 11px;
  font-weight: 500;
  transition: background-color 0.14s ease, border-color 0.14s ease, color 0.14s ease;
}
.ft-chip:hover {
  color: var(--foreground);
  background: var(--fin-row-hover);
  border-color: transparent;
}
.ft-chip.on {
  background: var(--fin-tint-soft);
  color: var(--fin-tint);
  border-color: transparent;
  font-weight: 600;
}

/* Inside segmented qw-pills, ft-chip acts as sliding neutral thumb */
.qw-pills .ft-chip {
  height: 20px;
  padding: 0 7px;
  border-radius: 5px;
  border: none;
}
.qw-pills .ft-chip.on {
  background: var(--fin-seg-thumb);
  color: var(--foreground);
  box-shadow: var(--fin-seg-shadow);
}

/* ==================== FreeGrid Cards & Headers ==================== */
.ft-dash-main,
.mk-main {
  padding: 8px 10px;
}
.ft-dash-main.compact,
.mk-main.compact {
  padding: 5px 6px;
}

.fg-item {
  border-radius: 12px;
  border: 1px solid var(--fin-border);
  background: var(--fin-card);
  box-shadow: var(--fin-card-shadow);
  transition: transform 0.18s cubic-bezier(0.22, 1, 0.36, 1),
              border-color 0.18s ease;
}
.fg-item:hover {
  box-shadow: var(--fin-card-shadow-hover);
}
.fg-canvas.unlocked .fg-item {
  border-color: rgba(66, 115, 189, 0.34);
}
.fg-item.is-max {
  border-radius: 12px;
  border-color: var(--fin-border);
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.32);
}
.fg-ghost {
  border-radius: 12px;
  border: 1.5px dashed rgba(66, 115, 189, 0.48);
  background: var(--fin-tint-soft);
}

/* ==================== Self-Hosted Native Terminal Cards (.o2c-*) ==================== */
.o2c-card {
  width: 100%;
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: var(--fin-card);
  color: var(--foreground);
  position: relative;
}
.o2c-hd {
  position: relative;
  flex: none;
  height: 44px;
  padding: 0 20px;
  border-bottom: 1px solid var(--fin-hairline);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  background: transparent;
}
.fg-canvas.unlocked .o2c-hd {
  cursor: grab;
  user-select: none;
}
.fg-canvas.unlocked .o2c-hd:active {
  cursor: grabbing;
}
.fg-canvas.unlocked .o2c-hd button {
  cursor: pointer;
}
.o2c-hd-l {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  flex: 1;
}
.o2c-title {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.01em;
  color: var(--foreground);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.o2c-hd-r {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: none;
  height: 100%;
}
.o2c-tabs {
  display: inline-flex;
  align-items: stretch;
  height: 100%;
  gap: 14px;
  flex: none;
}
.o2c-tab {
  position: relative;
  display: inline-flex;
  align-items: center;
  height: 100%;
  padding: 0 2px;
  border: 0;
  background: transparent;
  color: var(--muted-foreground);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: color 140ms ease;
}
.o2c-tab:hover {
  color: var(--foreground);
}
.o2c-tab.on {
  color: var(--foreground);
  font-weight: 600;
}
.o2c-tab.on::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 2px;
  border-radius: 1px;
  background: var(--fin-tint);
}
.o2c-add-btn {
  width: 24px;
  height: 24px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--muted-foreground);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  transition: background-color 140ms ease, color 140ms ease;
}
.o2c-add-btn:hover {
  background: var(--fin-seg-bg);
  color: var(--foreground);
}
.o2c-add-btn svg {
  width: 13px;
  height: 13px;
}
.o2c-hover-acts {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  flex: none;
  opacity: 0;
  pointer-events: none;
  transition: opacity 150ms cubic-bezier(0.22, 1, 0.36, 1);
}
.o2c-card:hover .o2c-hover-acts,
.o2c-hd:focus-within .o2c-hover-acts,
.o2c-hover-acts:has([aria-expanded="true"]) {
  opacity: 1;
  pointer-events: auto;
}
.o2c-ico-btn {
  width: 24px;
  height: 24px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--muted-foreground);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  transition: background-color 140ms ease, color 140ms ease;
}
.o2c-ico-btn:hover {
  background: var(--fin-seg-bg);
  color: var(--foreground);
}
.o2c-ico-btn svg {
  width: 13px;
  height: 13px;
  stroke-width: 1.75;
}
.o2c-bd {
  flex: 1;
  min-height: 0;
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* ==================== Generic Host Shell (AI Cards & Legacy Modules) ==================== */
.ft-panel-head {
  height: 40px;
  padding: 0 16px;
  background: transparent;
  border-bottom: 1px solid var(--fin-hairline);
}
.ft-panel-title {
  font-size: 13.5px;
  font-weight: 600;
  letter-spacing: 0;
  text-transform: none;
  color: var(--foreground);
  gap: 8px;
  min-width: 0;
  flex: 1;
  overflow: hidden;
}
.ft-panel-title-txt {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 0 1 auto;
}
.ft-panel-head-meta {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11.5px;
  font-weight: 500;
  color: var(--muted-foreground);
  white-space: nowrap;
  flex: none;
  overflow: hidden;
}
.ft-panel-acts {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex: none;
}
.ft-head-trigger {
  height: 22px;
  padding: 0 6px;
  border: none;
  border-radius: 5px;
  background: transparent;
  color: var(--muted-foreground);
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  white-space: nowrap;
  transition: background 0.14s ease, color 0.14s ease;
}
.ft-head-trigger:hover {
  background: var(--fin-seg-bg);
  color: var(--foreground);
}
.ft-head-trigger.on {
  color: var(--fin-tint);
  background: var(--fin-tint-soft);
  font-weight: 600;
}
.wl-chart-readout {
  height: 22px;
  padding: 0 2px;
  flex-wrap: nowrap;
  font-size: 11.5px;
}
.ft-panel-head .ft-ico-btn {
  width: 24px;
  height: 24px;
  border-radius: 6px;
  opacity: 0.36;
  transition: opacity 0.15s cubic-bezier(0.22, 1, 0.36, 1), background 0.15s ease, color 0.15s ease;
}
.fg-item:hover .ft-panel-head .ft-ico-btn,
.ft-panel-head .ft-ico-btn[aria-expanded="true"],
.ft-panel-head .ft-ico-btn.is-spinning,
.ft-panel-head .ft-ico-btn.is-done {
  opacity: 0.92;
}
.ft-panel-head .ft-ico-btn:hover {
  opacity: 1;
  background: var(--fin-seg-bg);
}

/* ==================== Dashboard Ticker & Inspector Rail ==================== */
.ft-ticker {
  height: 28px;
  padding: 0 12px;
  gap: 10px;
  background: var(--fin-card);
  border-bottom: 1px solid var(--fin-hairline);
}
.dash-ticker-track {
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  mask-image: linear-gradient(to right, transparent 0, #000 18px, #000 calc(100% - 18px), transparent 100%);
  -webkit-mask-image: linear-gradient(to right, transparent 0, #000 18px, #000 calc(100% - 18px), transparent 100%);
}
.dash-ticker-marquee {
  display: flex;
  align-items: center;
  width: max-content;
  animation: dash-ticker-scroll 42s linear infinite;
}
.dash-ticker-marquee.slow {
  animation-duration: 68s;
}
.dash-ticker-track:hover .dash-ticker-marquee {
  animation-play-state: paused;
}
.dash-ticker-group {
  display: flex;
  align-items: center;
  gap: 24px;
  padding-right: 24px;
  flex: none;
}
@keyframes dash-ticker-scroll {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
@media (prefers-reduced-motion: reduce) {
  .dash-ticker-marquee { animation: none; }
}
.dash-ticker-item {
  font-size: 11.5px;
  gap: 6px;
  flex: none;
}
.kl-zoom-tools {
  position: absolute;
  right: 54px;
  bottom: 28px;
  z-index: 6;
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 2px;
  border-radius: 6px;
  background: var(--fin-toolbar);
  border: 1px solid var(--fin-border);
  box-shadow: var(--fin-card-shadow);
  opacity: 0;
  transition: opacity 0.15s ease;
}
.kl-wrap:hover .kl-zoom-tools {
  opacity: 1;
}
.kl-z-btn {
  width: 20px;
  height: 20px;
  border: none;
  border-radius: 4px;
  background: transparent;
  color: var(--muted-foreground);
  font-size: 12px;
  font-weight: 600;
  line-height: 1;
  cursor: pointer;
  display: inline-grid;
  place-items: center;
  padding: 0;
}
.kl-z-btn:hover {
  background: var(--fin-seg-bg);
  color: var(--foreground);
}
.hist-item-acts {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  flex: none;
}
.hist-del-btn {
  width: 20px;
  height: 20px;
  border: none;
  border-radius: 5px;
  background: transparent;
  color: var(--muted-foreground);
  cursor: pointer;
  display: inline-grid;
  place-items: center;
  padding: 0;
  opacity: 0;
  transition: opacity 0.14s ease, color 0.14s ease, background 0.14s ease;
}
.hist-del-btn svg { width: 13px; height: 13px; }
.hist-item:hover .hist-del-btn,
.inbox-item:hover .hist-del-btn,
.hist-del-btn:focus-visible {
  opacity: 0.78;
}
.hist-del-btn:hover {
  opacity: 1 !important;
  color: var(--down);
  background: rgba(239, 68, 68, 0.12);
}

.ft-pulse-rail {
  background: var(--fin-canvas);
  border-left: 1px solid var(--fin-border);
  padding: 8px;
  gap: 8px;
  display: flex;
  flex-direction: column;
}
.ft-pulse-sec {
  padding: 10px 11px;
  border: 1px solid var(--fin-border);
  border-radius: 9px;
  background: var(--fin-card) !important;
  gap: 6px;
}
.ft-pulse-lbl {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0;
  text-transform: none;
  color: var(--muted-foreground);
}
.ft-mkt-row {
  padding: 3px 0;
  font-size: 11.5px;
}

/* ==================== Market Terminal (Apple Stocks Style) ==================== */
.mk-ribbon {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(128px, 1fr));
  gap: 6px;
  padding: 8px 10px 2px;
  background: transparent !important;
  background-color: transparent !important;
  background-image: none !important;
  border: none !important;
  border-bottom: none !important;
  box-shadow: none !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
}
.mk-ribbon::before,
.mk-ribbon::after { content: none !important; display: none !important; }
.mk-embedded { background: transparent !important; }
.mk-kpi {
  padding: 8px 10px;
  border-radius: 9px;
  border: 1px solid var(--fin-border);
  border-right: 1px solid var(--fin-border);
  background: var(--fin-card);
  box-shadow: var(--fin-card-shadow);
  gap: 3px;
  transition: border-color 0.15s ease, background 0.15s ease, box-shadow 0.15s ease;
}
.mk-kpi:hover {
  background: var(--fin-card);
  box-shadow: var(--fin-card-shadow-hover);
}
.mk-kpi.on {
  background: var(--fin-card);
  border-color: var(--fin-tint);
  box-shadow: 0 0 0 1px var(--fin-tint-soft);
}
.mk-kpi::after {
  display: none !important;
}
.mk-kpi-top {
  font-size: 11px;
  font-weight: 600;
  color: var(--muted-foreground);
}
.mk-kpi-price {
  font-size: 15px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--foreground);
}

/* Clean Quote Rows without mk-dot */
.mk-row {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) 68px 60px 64px 56px;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border-bottom: 1px solid var(--fin-hairline);
  font-size: 12px;
  cursor: pointer;
  transition: background 0.12s ease;
}
.mk-row.no-chg { grid-template-columns: minmax(0, 1.35fr) 72px 66px 56px; }
.mk-row.no-spark { grid-template-columns: minmax(0, 1.35fr) 72px 62px 66px; }
.mk-row.no-chg.no-spark { grid-template-columns: minmax(0, 1.35fr) 78px 70px; }

.mk-row.mk-row-wl {
  grid-template-columns: minmax(0, 1.3fr) 68px 58px 64px 54px 36px;
}
.mk-row.mk-row-wl.no-chg { grid-template-columns: minmax(0, 1.3fr) 72px 66px 54px 36px; }
.mk-row.mk-row-wl.no-spark { grid-template-columns: minmax(0, 1.3fr) 72px 60px 64px 36px; }
.mk-row.mk-row-wl.no-chg.no-spark { grid-template-columns: minmax(0, 1.3fr) 78px 68px 36px; }

.mk-row.mk-row-mover {
  grid-template-columns: minmax(0, 1.45fr) 72px 68px 66px;
}

@container (max-width: 340px) {
  .mk-row .mk-col-spark { display: none !important; }
  .mk-row, .mk-row.no-spark { grid-template-columns: minmax(0, 1.35fr) 68px 58px 64px; }
  .mk-row.no-chg, .mk-row.no-chg.no-spark { grid-template-columns: minmax(0, 1.35fr) 74px 68px; }
  .mk-row.mk-row-wl, .mk-row.mk-row-wl.no-spark { grid-template-columns: minmax(0, 1.3fr) 66px 56px 62px 34px; }
  .mk-row.mk-row-wl.no-chg, .mk-row.mk-row-wl.no-chg.no-spark { grid-template-columns: minmax(0, 1.3fr) 70px 64px 34px; }
}

@container (max-width: 265px) {
  .mk-row .mk-col-chg { display: none !important; }
  .mk-row, .mk-row.no-chg, .mk-row.no-spark, .mk-row.no-chg.no-spark {
    grid-template-columns: minmax(0, 1fr) 68px 64px;
  }
  .mk-row.mk-row-wl, .mk-row.mk-row-wl.no-chg, .mk-row.mk-row-wl.no-spark, .mk-row.mk-row-wl.no-chg.no-spark {
    grid-template-columns: minmax(0, 1fr) 64px 60px 32px;
  }
  .mk-row.mk-row-mover {
    grid-template-columns: minmax(0, 1fr) 66px 64px;
  }
}

.mk-row:hover {
  background: var(--fin-row-hover);
}
.mk-row.on {
  background: var(--fin-row-active);
}

.mk-detail {
  background: var(--fin-card);
  border-left: 1px solid var(--fin-border);
}
.mk-detail-head {
  padding: 10px 12px;
  border-bottom: 1px solid var(--fin-hairline);
}
.mk-detail-ctrl {
  padding: 6px 12px;
  background: var(--fin-card-subtle);
  border-bottom: 1px solid var(--fin-hairline);
}

/* ==================== News Stream (Apple News / Clean Wire) ==================== */
.ft-telemetry {
  min-height: 28px;
  padding: 4px 12px;
  gap: 14px;
  background: var(--fin-card-subtle);
  border-bottom: 1px solid var(--fin-hairline);
  font-size: 11.5px;
}

.ft-breaking {
  height: 30px;
  padding: 0 12px;
  gap: 10px;
  background: rgba(225, 29, 72, 0.06);
  border-bottom: 1px solid rgba(225, 29, 72, 0.16);
  border-left: 3px solid var(--down);
}
.fin-breaking-lbl {
  font-size: 11px;
  font-weight: 700;
  color: var(--down);
  flex: none;
}

.ft-wire-wrap {
  background: var(--fin-card);
}
.ft-wire-row {
  display: grid;
  grid-template-columns: 78px 104px minmax(0, 1fr) auto;
  align-items: center;
  gap: 10px;
  height: 31px;
  box-sizing: border-box;
  padding: 0 14px;
  border-bottom: 1px solid var(--fin-hairline);
  font-size: 12.5px;
  cursor: pointer;
  transition: background 0.12s ease;
}
.ft-wire-row:hover {
  background: var(--fin-row-hover);
}
.ft-wire-row.on {
  background: var(--fin-row-active);
}
.ft-wire-row .ft-wire-title {
  color: var(--muted-foreground);
  font-weight: 400;
}
.ft-wire-row.unread .ft-wire-title {
  color: var(--foreground);
  font-weight: 600;
}
.fin-wire-src {
  font-size: 11.5px;
  color: var(--muted-foreground);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.fin-ent-link {
  font-size: 11px;
  color: var(--muted-foreground);
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--fin-seg-bg);
  cursor: pointer;
  white-space: nowrap;
  transition: color 0.14s ease, background 0.14s ease;
}
.fin-ent-link:hover {
  color: var(--fin-tint);
  background: var(--fin-tint-soft);
}

.ft-wire-detail {
  width: clamp(320px, 36vw, 468px);
  background: var(--fin-card);
  border-left: 1px solid var(--fin-border);
  padding: 0;
  gap: 0;
  display: flex;
  flex-direction: column;
  min-height: 0;
  overflow: hidden;
}
.nwd-topbar {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 12px 16px 11px;
  border-bottom: 1px solid var(--fin-hairline);
  background: var(--fin-card);
}
.nwd-meta-row {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  flex-wrap: wrap;
}
.nwd-source-pill {
  font-size: 11px;
  font-weight: 600;
  color: var(--foreground);
  background: var(--fin-seg-bg);
  padding: 2px 8px;
  border-radius: 999px;
  white-space: nowrap;
}
.nwd-cat-tag {
  font-size: 11px;
  color: var(--muted-foreground);
  white-space: nowrap;
}
.nwd-time {
  font-size: 11px;
  color: var(--muted-foreground);
  opacity: 0.85;
  white-space: nowrap;
}
.nwd-top-utils {
  display: flex;
  align-items: center;
  gap: 4px;
  flex: none;
}
.nwd-ico-btn {
  width: 28px;
  height: 28px;
  border-radius: 7px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--muted-foreground);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.14s ease, color 0.14s ease, border-color 0.14s ease;
}
.nwd-ico-btn svg { width: 14px; height: 14px; }
.nwd-ico-btn:hover {
  background: var(--fin-seg-bg);
  color: var(--foreground);
}
.nwd-ico-btn.starred {
  color: #f59e0b;
}
.nwd-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 18px 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.nwd-hero {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.nwd-headline {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  line-height: 1.38;
  letter-spacing: -0.02em;
  color: var(--foreground);
}
.nwd-subheadline {
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--muted-foreground);
}
.nwd-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
  padding: 8px 0;
  border-top: 1px solid var(--fin-hairline);
  border-bottom: 1px solid var(--fin-hairline);
}
.nwd-toolbar-left {
  display: flex;
  align-items: center;
  gap: 7px;
}
.nwd-ai-btn {
  height: 30px;
  padding: 0 12px;
  border-radius: 7px;
  border: 1px solid color-mix(in srgb, var(--fin-tint) 30%, transparent);
  background: var(--fin-tint-soft);
  color: var(--fin-tint);
  font-size: 12px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  transition: background 0.14s ease, border-color 0.14s ease, transform 0.12s ease;
}
.nwd-ai-btn:hover {
  background: color-mix(in srgb, var(--fin-tint) 16%, transparent);
  border-color: color-mix(in srgb, var(--fin-tint) 48%, transparent);
}
.nwd-ai-btn:active { transform: scale(0.98); }
.nwd-btn-ico { display: inline-flex; width: 13px; height: 13px; }
.nwd-btn-ico svg { width: 13px; height: 13px; }
.nwd-sec-btn {
  height: 30px;
  padding: 0 11px;
  border-radius: 7px;
  border: 1px solid var(--fin-border);
  background: transparent;
  color: var(--foreground);
  font-size: 12px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  cursor: pointer;
  transition: background 0.14s ease, border-color 0.14s ease;
}
.nwd-sec-btn:hover { background: var(--fin-seg-bg); }
.nwd-sec-btn:disabled { opacity: 0.6; cursor: wait; }
.nwd-seg {
  display: inline-flex;
  align-items: center;
  padding: 2px;
  border-radius: 7px;
  background: var(--fin-seg-bg);
  gap: 2px;
}
.nwd-seg-btn {
  height: 24px;
  padding: 0 8px;
  border: none;
  border-radius: 5px;
  background: transparent;
  color: var(--muted-foreground);
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.14s ease, color 0.14s ease, box-shadow 0.14s ease;
}
.nwd-seg-btn:hover { color: var(--foreground); }
.nwd-seg-btn.on {
  background: var(--fin-card);
  color: var(--foreground);
  font-weight: 600;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.08);
}
.nwd-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.nwd-ent-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 23px;
  padding: 0 8px;
  border-radius: 999px;
  border: 1px solid var(--fin-border);
  background: var(--fin-card);
  color: var(--foreground);
  font-size: 11px;
  font-weight: 500;
  cursor: pointer;
  transition: border-color 0.14s ease, color 0.14s ease, background 0.14s ease;
}
.nwd-ent-chip:hover {
  border-color: color-mix(in srgb, var(--fin-tint) 45%, transparent);
  color: var(--fin-tint);
  background: var(--fin-tint-soft);
}
.nwd-ent-dot {
  width: 5px;
  height: 5px;
  border-radius: 999px;
  background: var(--fin-tint);
  opacity: 0.72;
}
.nwd-tag-chip {
  display: inline-flex;
  align-items: center;
  height: 23px;
  padding: 0 8px;
  border-radius: 999px;
  background: var(--fin-seg-bg);
  color: var(--muted-foreground);
  font-size: 11px;
}
.nwd-body {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.nwd-card {
  border-radius: 10px;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.nwd-card-primary {
  background: var(--fin-card);
  border: 1px solid var(--fin-border);
  border-left: 3px solid var(--fin-tint);
}
.nwd-card-secondary {
  background: var(--fin-card-subtle);
  border: 1px solid var(--fin-hairline);
}
.nwd-card-kicker {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--muted-foreground);
}
.nwd-kicker-badge {
  font-size: 9.5px;
  font-weight: 600;
  padding: 1px 6px;
  border-radius: 4px;
  background: var(--fin-tint-soft);
  color: var(--fin-tint);
}
.nwd-article-text {
  font-size: 13.75px;
  line-height: 1.82;
  color: var(--foreground);
  white-space: pre-wrap;
  word-break: break-word;
}
.nwd-orig-text {
  color: var(--muted-foreground);
  font-size: 13px;
  line-height: 1.72;
}
.nwd-cluster {
  border-top: 1px solid var(--fin-hairline);
  padding-top: 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.nwd-cluster-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11px;
  font-weight: 650;
  letter-spacing: 0.03em;
  color: var(--muted-foreground);
}
.nwd-cluster-cnt {
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--fin-seg-bg);
  font-size: 10.5px;
}
.nwd-cluster-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.nwd-cluster-item {
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding: 6px 8px;
  border-radius: 7px;
  border: none;
  background: transparent;
  text-align: left;
  cursor: pointer;
  transition: background 0.13s ease;
}
.nwd-cluster-item:hover {
  background: var(--fin-seg-bg);
}
.nwd-cluster-src {
  flex: none;
  font-size: 11px;
  font-weight: 600;
  color: var(--muted-foreground);
}
.nwd-cluster-title {
  flex: 1;
  min-width: 0;
  font-size: 12.5px;
  color: var(--foreground);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.nwd-cluster-item:hover .nwd-cluster-title {
  color: var(--fin-tint);
}

/* ==================== Nav Beta Tag & Embedded Dashboard Markets ==================== */
.nav-beta-tag {
  margin-left: auto;
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.02em;
  color: var(--muted-foreground);
  opacity: 0.65;
  line-height: 1;
  pointer-events: none;
  flex: none;
}
.nav-item.on .nav-beta-tag {
  color: currentColor;
  opacity: 0.58;
}
.ws-tab-markets,
.ws-tab-with-ico {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

/* ==================== Chat Waiting Queue Dock ==================== */
.qf-dock {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 8px 10px 7px;
  margin: -1px -1px 0;
  border-bottom: 1px solid var(--border);
  border-radius: 12px 12px 0 0;
  background: color-mix(in srgb, var(--muted) 72%, var(--card));
}
html[data-theme="dark"] .qf-dock {
  background: rgba(255, 255, 255, 0.03);
}
.qf-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 0 2px;
}
.qf-head-left {
  display: flex;
  align-items: center;
  gap: 6px;
}
.qf-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--primary);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--primary) 18%, transparent);
  animation: qf-pulse 2s ease-in-out infinite;
}
@keyframes qf-pulse {
  0%, 100% { opacity: 0.95; transform: scale(1); }
  50% { opacity: 0.48; transform: scale(0.86); }
}
.qf-title {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: var(--muted-foreground);
}
.qf-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 17px;
  height: 16px;
  padding: 0 5px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--primary) 12%, transparent);
  color: var(--primary);
  font-size: 10.5px;
  font-weight: 600;
}
.qf-clear-btn {
  border: none;
  background: transparent;
  color: var(--muted-foreground);
  font-size: 11px;
  padding: 1px 5px;
  border-radius: 5px;
  cursor: pointer;
  transition: background 0.12s ease, color 0.12s ease;
}
.qf-clear-btn:hover {
  background: var(--accent);
  color: var(--foreground);
}
.qf-list {
  display: flex;
  flex-direction: column;
  gap: 3px;
  max-height: 126px;
  overflow-y: auto;
}
.qf-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 5px 6px 5px 8px;
  border-radius: 8px;
  background: var(--card);
  border: 1px solid color-mix(in srgb, var(--border) 82%, transparent);
  transition: border-color 0.14s ease, background 0.14s ease;
}
.qf-row:hover {
  border-color: color-mix(in srgb, var(--primary) 34%, var(--border));
}
.qf-idx {
  flex: none;
  width: 16px;
  height: 16px;
  border-radius: 5px;
  background: var(--muted);
  color: var(--muted-foreground);
  font-size: 10px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.qf-text {
  flex: 1;
  min-width: 0;
  font-size: 12.5px;
  color: var(--foreground);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.qf-meta {
  flex: none;
  font-size: 10.5px;
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--muted);
  color: var(--muted-foreground);
}
.qf-acts {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 2px;
  opacity: 0.72;
  transition: opacity 0.14s ease;
}
.qf-row:hover .qf-acts { opacity: 1; }
.qf-act-btn {
  width: 22px;
  height: 22px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--muted-foreground);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.12s ease, color 0.12s ease;
}
.qf-act-btn svg { width: 13px; height: 13px; }
.qf-act-btn:hover {
  background: var(--muted);
  color: var(--foreground);
}
.qf-act-btn.is-steer:hover {
  background: color-mix(in srgb, var(--primary) 13%, transparent);
  color: var(--primary);
}
.qf-act-btn.is-del:hover {
  background: rgba(239, 68, 68, 0.12);
  color: #ef4444;
}

/* ==================== Zero-Dependency Native Motion & Gliding Tooltip CSS ==================== */
.aui-g-tip {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 2600;
  visibility: hidden;
  pointer-events: none;
  transition: visibility 0s linear 160ms;
}
.aui-g-tip.is-open {
  visibility: visible;
  will-change: transform;
  transition: visibility 0s linear 0s;
}
.aui-g-tip.is-open.is-gliding {
  transition:
    transform var(--aui-spring-selection),
    visibility 0s linear 0s;
}
.aui-g-tip-inner {
  position: relative;
  opacity: 0;
  transform: scale(0.72);
  filter: blur(2px);
  transition:
    transform 150ms cubic-bezier(0.33, 1, 0.68, 1),
    opacity 140ms cubic-bezier(0.33, 1, 0.68, 1),
    filter 140ms ease;
}
.aui-g-tip.is-open .aui-g-tip-inner {
  opacity: 1;
  transform: scale(1);
  filter: blur(0px);
  transition:
    transform var(--aui-spring-pop),
    opacity 180ms cubic-bezier(0.23, 1, 0.32, 1),
    filter 180ms cubic-bezier(0.23, 1, 0.32, 1);
}
.aui-g-tip-text {
  display: inline-block;
}
.aui-g-tip-text.is-swapping {
  animation: aui-tip-swap 160ms cubic-bezier(0.23, 1, 0.32, 1) both;
}
@keyframes aui-tip-swap {
  0% {
    opacity: 0.25;
    filter: blur(2px);
    transform: translate3d(var(--tip-swap-x, 0px), var(--tip-swap-y, 0px), 0);
  }
  100% {
    opacity: 1;
    filter: blur(0px);
    transform: translate3d(0, 0, 0);
  }
}
.aui-g-tip-arrow {
  position: absolute;
  width: 7px;
  height: 7px;
  background: #0f172a;
  transform: translate(-50%, -50%) rotate(45deg);
  pointer-events: none;
}
.aui-g-tip.is-open.is-gliding .aui-g-tip-arrow {
  transition: left var(--aui-spring-selection), top var(--aui-spring-selection);
}
html[data-theme="dark"] .aui-g-tip-arrow {
  background: #e2e8f0;
}
.aui-g-tip[data-side="top"] .aui-g-tip-arrow { bottom: -6px; top: auto; }
.aui-g-tip[data-side="bottom"] .aui-g-tip-arrow { top: 0; bottom: auto; }
.aui-g-tip[data-side="left"] .aui-g-tip-arrow { right: -6px; left: auto; }
.aui-g-tip[data-side="right"] .aui-g-tip-arrow { left: 0; right: auto; }

/* Native Highlight Container & Gliding Pill */
.aui-hl-container {
  position: relative;
}
.aui-hl-indicator {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 0;
  pointer-events: none;
  will-change: transform;
  transition:
    transform var(--aui-spring-selection),
    width var(--aui-spring-selection),
    height var(--aui-spring-selection),
    opacity 160ms ease;
}

/* Native Switch smooth spring glide (replaces margin-left jump) */
.aui-switch .aui-switch-thumb {
  margin-left: 0 !important;
  transition: transform var(--aui-spring-thumb), width 140ms ease;
}
.aui-switch[data-state="checked"] .aui-switch-thumb {
  transform: translateX(18px);
}
.aui-switch.is-sm[data-state="checked"] .aui-switch-thumb {
  transform: translateX(13px);
}
.aui-switch.is-xs[data-state="checked"] .aui-switch-thumb {
  transform: translateX(11px);
}
.aui-switch:active:not(:disabled) .aui-switch-thumb {
  width: 21px;
}
.aui-switch.is-sm:active:not(:disabled) .aui-switch-thumb {
  width: 15px;
}
.aui-switch.is-xs:active:not(:disabled) .aui-switch-thumb {
  width: 13px;
}

/* Native Star Burst Particles */
.aui-star-btn {
  position: relative;
}
.aui-star-burst {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
.aui-star-burst i {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 4px;
  height: 4px;
  margin: -2px 0 0 -2px;
  border-radius: 999px;
  background: #f59e0b;
  animation: aui-star-pop 480ms cubic-bezier(0.215, 0.61, 0.355, 1) forwards;
  --angle: calc(var(--p-idx) * 60deg);
}
@keyframes aui-star-pop {
  0% { opacity: 1; transform: rotate(var(--angle)) translateY(0) scale(1); }
  100% { opacity: 0; transform: rotate(var(--angle)) translateY(-14px) scale(0.2); }
}

/* Native Shimmering Text */
.aui-shimmer-text {
  background: linear-gradient(110deg, var(--shimmer-base, #9ca3af) 32%, var(--shimmer-hi, var(--foreground)) 50%, var(--shimmer-base, #9ca3af) 68%);
  background-size: 240% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: aui-shimmer-move var(--shimmer-dur, 1.4s) linear infinite;
}
@keyframes aui-shimmer-move {
  0% { background-position: 100% 0; }
  100% { background-position: -100% 0; }
}

/* Vue Transitions for Dialog / Overlay / Sheet / MenuPop / Popover / IconSwap / StepSwap / Toasts */
.aui-overlay-fade-enter-active,
.aui-overlay-fade-leave-active,
.aui-backdrop-enter-active,
.aui-backdrop-leave-active {
  transition: opacity var(--aui-overlay);
}
.aui-overlay-fade-enter-from,
.aui-overlay-fade-leave-to,
.aui-backdrop-enter-from,
.aui-backdrop-leave-to {
  opacity: 0;
}

.aui-dialog-tilt-enter-active {
  transition: transform var(--aui-spring-dialog), opacity 220ms ease;
}
.aui-dialog-tilt-leave-active {
  transition: transform var(--aui-dismiss), opacity var(--aui-dismiss);
}
.aui-dialog-tilt-enter-from {
  opacity: 0;
  transform: perspective(600px) rotateX(-10deg) translateY(10px) scale(0.95);
}
.aui-dialog-tilt-leave-to {
  opacity: 0;
  transform: translateY(6px) scale(0.96);
}

.aui-menu-pop-enter-active,
.aui-menu-pop-leave-active {
  transition: transform var(--aui-menu), opacity var(--aui-menu);
}
.aui-menu-pop-enter-from,
.aui-menu-pop-leave-to {
  opacity: 0;
  transform: translateX(var(--aui-slide-x, 0px)) scale(0.94);
}

.aui-pop-enter-active {
  transition: transform var(--aui-spring-pop), opacity 180ms ease;
}
.aui-pop-leave-active {
  transition: transform var(--aui-dismiss), opacity var(--aui-dismiss);
}
.aui-pop-enter-from,
.aui-pop-leave-to {
  opacity: 0;
  transform: scale(0.9);
}

.aui-sheet-right-enter-active,
.aui-sheet-left-enter-active,
.aui-sheet-top-enter-active,
.aui-sheet-bottom-enter-active {
  transition: transform var(--aui-sheet), opacity 220ms ease;
}
.aui-sheet-right-leave-active,
.aui-sheet-left-leave-active,
.aui-sheet-top-leave-active,
.aui-sheet-bottom-leave-active {
  transition: transform var(--aui-dismiss), opacity var(--aui-dismiss);
}
.aui-sheet-right-enter-from, .aui-sheet-right-leave-to { opacity: 0; transform: translateX(100%); }
.aui-sheet-left-enter-from, .aui-sheet-left-leave-to { opacity: 0; transform: translateX(-100%); }
.aui-sheet-top-enter-from, .aui-sheet-top-leave-to { opacity: 0; transform: translateY(-100%); }
.aui-sheet-bottom-enter-from, .aui-sheet-bottom-leave-to { opacity: 0; transform: translateY(100%); }

.aui-ico-swap-enter-active,
.aui-ico-swap-leave-active {
  transition: transform var(--aui-swap), opacity var(--aui-swap), filter var(--aui-swap);
}
.aui-ico-swap-enter-from,
.aui-ico-swap-leave-to {
  opacity: 0;
  transform: scale(0.65);
  filter: blur(2px);
}
.aui-ico-spin-enter-active,
.aui-ico-spin-leave-active {
  transition: transform var(--aui-spin), opacity var(--aui-spin), filter var(--aui-spin);
}
.aui-ico-spin-enter-from { opacity: 0; transform: scale(0.6) rotate(-75deg); filter: blur(2px); }
.aui-ico-spin-leave-to { opacity: 0; transform: scale(0.6) rotate(75deg); filter: blur(2px); }

.aui-step-next-enter-active,
.aui-step-prev-enter-active {
  transition: transform var(--aui-panel-in), opacity var(--aui-panel-in), filter var(--aui-panel-in);
}
.aui-step-next-leave-active,
.aui-step-prev-leave-active {
  transition: transform var(--aui-panel-out), opacity var(--aui-panel-out), filter var(--aui-panel-out);
}
.aui-step-next-enter-from { opacity: 0; transform: translateX(20px); filter: blur(3px); }
.aui-step-next-leave-to { opacity: 0; transform: translateX(-20px); filter: blur(3px); }
.aui-step-prev-enter-from { opacity: 0; transform: translateX(-20px); filter: blur(3px); }
.aui-step-prev-leave-to { opacity: 0; transform: translateX(20px); filter: blur(3px); }

.aui-capsule-enter-active {
  transition: transform var(--aui-spring-pop), opacity 180ms ease, top 240ms ease;
}
.aui-capsule-leave-active {
  transition: transform var(--aui-dismiss), opacity var(--aui-dismiss);
}
.aui-capsule-enter-from,
.aui-capsule-leave-to {
  opacity: 0;
  transform: translateY(-16px) scale(0.92);
}

.aui-undo-enter-active {
  transition: transform var(--aui-spring-pop), opacity 200ms ease;
}
.aui-undo-leave-active {
  transition: transform var(--aui-dismiss), opacity var(--aui-dismiss);
}
.aui-undo-move {
  transition: transform var(--aui-spring-selection);
}
.aui-undo-enter-from,
.aui-undo-leave-to {
  opacity: 0;
  transform: translateY(20px) scale(0.94);
}
.aui-dd-item.is-disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.ws-tab-ico {
  display: inline-flex;
  width: 12px;
  height: 12px;
  opacity: 0.78;
}
.ws-tab-ico svg { width: 12px; height: 12px; }
.mk-embedded {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.mk-subbar {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 5px 12px;
  background: var(--fin-card-subtle);
  border-bottom: 1px solid var(--fin-hairline);
}
.mk-subtabs {
  display: flex;
  align-items: center;
  gap: 4px;
  overflow-x: auto;
  min-width: 0;
}
.mk-subtab {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 24px;
  padding: 0 9px;
  border-radius: 6px;
  font-size: 11.5px;
  font-weight: 500;
  color: var(--muted-foreground);
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.13s ease, color 0.13s ease;
}
.mk-subtab:hover {
  background: var(--fin-seg-bg);
  color: var(--foreground);
}
.mk-subtab.on {
  background: var(--fin-card);
  color: var(--foreground);
  font-weight: 600;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.06), inset 0 0 0 1px var(--fin-border);
}
.mk-subtab-add {
  width: 22px;
  height: 22px;
  border-radius: 6px;
  border: 1px dashed var(--fin-border);
  background: transparent;
  color: var(--muted-foreground);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.13s ease, color 0.13s ease;
}
.mk-subtab-add svg { width: 11px; height: 11px; }
.mk-subtab-add:hover {
  background: var(--fin-seg-bg);
  color: var(--foreground);
}
.mk-subbar-stats {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 11px;
  color: var(--muted-foreground);
  flex: none;
}

.news-cluster-box {
  border-radius: 8px;
  border: 1px solid var(--fin-border);
  background: var(--fin-card-subtle);
  padding: 8px 10px;
}
.news-bilingual-col {
  border-radius: 8px;
  border: 1px solid var(--fin-border);
  background: var(--fin-card-subtle);
  padding: 10px 12px;
  line-height: 1.68;
}
.news-detail-content {
  line-height: 1.75;
  color: var(--foreground);
}

.ft-statusbar {
  height: 24px;
  padding: 0 12px;
  background: var(--fin-card-subtle);
  border-top: 1px solid var(--fin-border);
  font-size: 11px;
  color: var(--muted-foreground);
}

/* ==================== Widgets Hub, Picker, Drawer & Gallery ==================== */
.qw-wrap {
  position: relative;
}
.qw-ctrl {
  height: 28px;
  min-height: 28px;
  padding: 0 12px;
  gap: 8px;
  flex-wrap: nowrap;
  overflow: hidden;
  background: transparent;
  border-bottom: 0;
}
.qw-ctrl-micro {
  height: 24px;
  min-height: 24px;
  font-size: 11px;
  font-weight: 500;
  gap: 10px;
}
.qw-ctrl-custom-row {
  height: auto;
  min-height: 26px;
  padding: 2px 12px 4px;
  flex-wrap: wrap;
}
.qw-inline-sel {
  height: 22px;
  padding: 0 4px;
  border: 1px solid transparent;
  border-radius: 5px;
  background: transparent;
  color: var(--foreground);
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  outline: none;
  flex: none;
  transition: background 0.14s ease, border-color 0.14s ease;
}
.qw-inline-sel:hover,
.qw-inline-sel:focus {
  background: var(--fin-seg-bg);
  border-color: var(--fin-border);
}
.qw-inline-meta {
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
}
.qw-custom-float {
  position: absolute;
  top: 6px;
  right: 8px;
  z-index: 6;
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 2px 4px;
  border-radius: 6px;
  background: var(--fin-card);
  border: 1px solid var(--fin-border);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.15s cubic-bezier(0.22, 1, 0.36, 1);
}
.fg-item:hover .qw-custom-float,
.qw-wrap:hover .qw-custom-float,
.qw-custom-float.is-visible {
  opacity: 1;
  pointer-events: auto;
}
.qw-inp,
.qw-sel {
  border-radius: 6px;
  border: 1px solid var(--fin-border);
  background: var(--fin-card);
}

/* ==================== Global SymbolPicker (Command-Menu Style) ==================== */
.sp-trigger {
  height: 26px;
  border-radius: 6px;
  border: 1px solid transparent;
  background: var(--fin-seg-bg);
  padding: 0 8px;
  gap: 5px;
  font-size: 12px;
  color: var(--foreground);
  transition: background-color 140ms ease, border-color 140ms ease;
}
.sp-picker.compact .sp-trigger {
  height: 24px;
  padding: 0 7px;
  border-radius: 6px;
  font-size: 11.5px;
}
.sp-trigger:hover {
  border-color: var(--fin-border);
  background: var(--fin-card-subtle);
}
.sp-picker.open .sp-trigger,
.sp-trigger:focus-within {
  background: var(--fin-card);
  border-color: var(--fin-tint);
  box-shadow: none;
}
.sp-ico {
  width: 12px;
  height: 12px;
  color: var(--muted-foreground);
  opacity: 0.72;
}
.sp-val {
  font-weight: 500;
  color: var(--foreground);
}
.sp-caret {
  font-size: 10px;
  color: var(--muted-foreground);
  opacity: 0.65;
}
.sp-popover {
  border-radius: 10px;
  border: 1px solid var(--fin-border);
  background: var(--fin-card) !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
  box-shadow: 0 10px 28px rgba(15, 23, 42, 0.12), 0 1px 3px rgba(15, 23, 42, 0.06);
  max-height: 316px;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 0 0 4px;
}
html.dark .sp-popover,
html[data-theme="dark"] .sp-popover {
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.56), 0 0 0 1px rgba(237, 237, 237, 0.06);
}
.sp-pop-inner {
  display: flex;
  flex-direction: column;
}
.sp-pop-body {
  display: flex;
  flex-direction: column;
  padding-bottom: 2px;
}
.sp-pop-sec {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 12px 5px;
  font-size: 11px;
  font-weight: 500;
  color: var(--muted-foreground);
  background: var(--fin-card) !important;
  border-bottom: 1px solid var(--fin-hairline);
  margin-bottom: 3px;
  position: sticky;
  top: 0;
  z-index: 3;
}
.sp-pop-body > .sp-pop-sec:not(:first-child) {
  margin-top: 4px;
  border-top: 1px solid var(--fin-hairline);
}
.sp-pop-empty {
  padding: 20px 12px;
  text-align: center;
  font-size: 12px;
  color: var(--muted-foreground);
}
.sp-pop-item {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto;
  align-items: center;
  gap: 8px;
  height: 32px;
  margin: 0 5px;
  padding: 0 7px;
  border-radius: 6px;
  border-bottom: 0 !important;
  box-shadow: none !important;
  font-size: 12px;
  cursor: pointer;
  transition: background-color 110ms ease;
}
.sp-pop-item:hover,
.sp-pop-item.is-active {
  background: var(--fin-row-hover) !important;
}
.sp-pop-item.on {
  background: var(--fin-row-active) !important;
  box-shadow: none !important;
}
.sp-id {
  min-width: 0;
  display: flex;
  align-items: baseline;
  gap: 7px;
  overflow: hidden;
}
.sp-name {
  font-size: 12.5px;
  font-weight: 500;
  color: var(--foreground);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 0 1 auto;
}
.sp-code {
  font-size: 11px;
  font-weight: 400 !important;
  color: var(--muted-foreground) !important;
  white-space: nowrap;
  flex: none;
}
.sp-mkt {
  font-size: 11px;
  color: var(--muted-foreground);
  opacity: 0.78;
  white-space: nowrap;
  text-align: right;
}
.sp-pct {
  font-size: 11.5px;
  font-weight: 600;
  white-space: nowrap;
  text-align: right;
}
.sp-wl-pill {
  width: 22px !important;
  height: 22px !important;
  padding: 0 !important;
  border: 0 !important;
  border-radius: 5px !important;
  background: transparent !important;
  color: var(--muted-foreground);
  opacity: 0.35;
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: opacity 120ms ease, color 120ms ease, background-color 120ms ease;
}
.sp-pop-item:hover .sp-wl-pill,
.sp-pop-item.is-active .sp-wl-pill {
  opacity: 0.72;
}
.sp-wl-pill:hover {
  opacity: 1 !important;
  border: 0 !important;
  color: #d99316 !important;
  background: var(--fin-seg-bg) !important;
}
.sp-wl-pill.on {
  opacity: 0.92 !important;
  border: 0 !important;
  color: #e5a00d !important;
  background: transparent !important;
}
.sp-wl-pill.on:hover {
  opacity: 1 !important;
  background: var(--fin-seg-bg) !important;
}
.sp-wl-ico {
  width: 13px !important;
  height: 13px !important;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.sp-wl-ico svg {
  width: 13px !important;
  height: 13px !important;
}

.wcd-sec {
  padding: 10px 12px;
  border: 1px solid var(--fin-border);
  border-radius: 9px;
  background: var(--fin-card-subtle);
}
.wcd-sec-title {
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0;
  text-transform: none;
  color: var(--foreground);
}

.wg-card {
  border-radius: 10px;
  border: 1px solid var(--fin-border);
  background: var(--fin-card);
  box-shadow: var(--fin-card-shadow);
  transition: transform 0.16s ease, box-shadow 0.16s ease, border-color 0.16s ease;
}
.wg-card:hover {
  border-color: rgba(0, 122, 255, 0.35);
  box-shadow: var(--fin-card-shadow-hover);
  transform: translateY(-1px);
}
.wg-thumb {
  height: 104px;
  background: #0f172a;
  border-bottom: 1px solid var(--fin-hairline);
}

.div-alert-card,
.mc-quad,
.mc-playbook,
.cd-tile,
.rs-card,
.ic-row {
  border-radius: 8px;
  border-color: var(--fin-border);
}

.fin-stat-txt {
  font-size: 11px;
  font-weight: 600;
}
.fin-stat-txt.high { color: var(--down); }
.fin-stat-txt.warn { color: #d97706; }
html.dark .fin-stat-txt.warn { color: #fbbf24; }
.fin-stat-txt.ok { color: var(--up); }
.fin-stat-txt.info { color: var(--muted-foreground); }

/* Entity Pulse & Geo Atlas refinements */
.ep-toolbar {
  background: var(--fin-card-subtle);
  border-bottom: 1px solid var(--fin-hairline);
}
.ga-seg,
.ga-conflict-scale,
.ga-zoom-grp,
.ga-dock {
  border-radius: 8px;
  border-color: var(--fin-border);
}
.ga-pulse-ring {
  animation: none !important;
  opacity: 0.36;
}

/* ==================== Interrupted Continue Shimmer Button ==================== */
.composer-box {
  position: relative;
}
.composer-continue-btn {
  position: absolute;
  right: 0;
  bottom: calc(100% + 10px);
  z-index: 8;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 34px;
  padding: 0 18px;
  border-radius: 9999px;
  background: var(--fin-card);
  border: 1px solid rgba(42, 77, 208, 0.32);
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.06);
  color: rgb(42, 77, 208);
  font-size: 13.5px;
  font-weight: 500;
  letter-spacing: 0.01em;
  cursor: pointer;
  transition: border-color 0.16s ease, background-color 0.16s ease, box-shadow 0.16s ease, transform 0.14s ease;
}
.composer-continue-ico {
  width: 13px;
  height: 13px;
  flex: none;
}
html.dark .composer-continue-btn,
html[data-theme="dark"] .composer-continue-btn {
  background: var(--fin-card);
  border-color: rgba(96, 165, 250, 0.38);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.35);
  color: #7ab3ff;
}
@media (prefers-reduced-motion: reduce) {
  .aui-g-tip-inner,
  .aui-hl-indicator,
  .aui-shimmer-text,
  .aui-ico-spin {
    animation: none !important;
    transition: none !important;
    filter: none !important;
  }
}
.composer-continue-btn:hover {
  border-color: rgb(42, 77, 208);
  background: var(--fin-card-subtle);
  box-shadow: 0 4px 12px rgba(42, 77, 208, 0.14);
  transform: translateY(-1px);
}
html.dark .composer-continue-btn:hover,
html[data-theme="dark"] .composer-continue-btn:hover {
  border-color: #7ab3ff;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.45);
}
.composer-continue-btn:active {
  transform: translateY(0) scale(0.97);
}
.composer-continue-btn::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    110deg,
    transparent 20%,
    rgba(255, 255, 255, 0.55) 50%,
    transparent 80%
  );
  transform: translateX(-120%);
  animation: o2-continue-shimmer 1.6s linear infinite;
  pointer-events: none;
}
html.dark .composer-continue-btn::after,
html[data-theme="dark"] .composer-continue-btn::after {
  background: linear-gradient(
    110deg,
    transparent 20%,
    rgba(255, 255, 255, 0.14) 50%,
    transparent 80%
  );
}
@keyframes o2-continue-shimmer {
  0% { transform: translateX(-120%); }
  100% { transform: translateX(120%); }
}
.continue-fade-up-enter-active {
  transition: opacity 220ms cubic-bezier(0.22, 1, 0.36, 1),
              transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
}
.continue-fade-up-leave-active {
  transition: opacity 180ms cubic-bezier(0.4, 0, 1, 1),
              transform 180ms cubic-bezier(0.4, 0, 1, 1);
  pointer-events: none;
}
.continue-fade-up-enter-from {
  opacity: 0;
  transform: translateY(8px) scale(0.97);
}
.continue-fade-up-leave-to {
  opacity: 0;
  transform: translateY(-8px) scale(0.97);
}
@media (prefers-reduced-motion: reduce) {
  .composer-continue-btn::after { animation: none; }
  .continue-fade-up-enter-from,
  .continue-fade-up-leave-to { transform: none; }
}

/* ==================== K-Line Clustered Event Popover ==================== */
.kl-ev-pop {
  position: absolute;
  left: 8px;
  top: 8px;
  z-index: 8;
  width: min(290px, calc(100% - 70px));
  max-height: 150px;
  overflow-y: auto;
  padding: 6px 8px;
  border-radius: 8px;
  background: var(--fin-toolbar);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid var(--fin-border);
  box-shadow: var(--fin-card-shadow-hover);
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.kl-ev-head {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 10.5px;
  font-weight: 600;
  color: var(--muted-foreground);
  padding-bottom: 3px;
  border-bottom: 1px solid var(--fin-hairline);
}
.kl-ev-anom {
  padding: 0 5px;
  border-radius: 999px;
  font-size: 9.5px;
  background: rgba(245, 158, 11, 0.16);
  color: #d97706;
}
.kl-ev-x {
  border: none;
  background: transparent;
  color: var(--muted-foreground);
  cursor: pointer;
  font-size: 13px;
  line-height: 1;
  padding: 0 2px;
}
.kl-ev-row {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  font-size: 11px;
  line-height: 1.4;
  color: var(--foreground);
  cursor: pointer;
  padding: 2px 3px;
  border-radius: 4px;
}
.kl-ev-row:hover {
  background: var(--fin-row-hover);
  color: var(--fin-tint);
}
.kl-ev-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex: none;
  margin-top: 5px;
}
.kl-ev-ttl {
  flex: 1;
  min-width: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* ==================== Chat Tool Step Single-Line Truncation ==================== */
.sbf-item {
  flex-wrap: nowrap !important;
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
}
.sbf-item .tool-q {
  flex: 0 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.sbf-item .tool-n {
  flex: none;
  white-space: nowrap;
}

/* ==================== Lightweight Charts Drawing Toolbar ==================== */
.kl-draw-bar {
  position: absolute;
  left: 8px;
  top: 8px;
  z-index: 9;
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 2px 3px;
  border-radius: 7px;
  background: var(--fin-toolbar);
  border: 1px solid var(--fin-border);
  box-shadow: var(--fin-card-shadow);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  opacity: 0.72;
  transition: opacity 0.15s ease, background 0.15s ease;
  max-width: calc(100% - 76px);
  overflow-x: auto;
  scrollbar-width: none;
}
.kl-draw-bar::-webkit-scrollbar { display: none; }
.kl-wrap:hover .kl-draw-bar,
.bt-kline-canvas-wrap:hover .kl-draw-bar,
.kl-draw-bar.is-open,
.kl-draw-bar:hover {
  opacity: 1;
}
.kl-d-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 3px;
  min-width: 22px;
  height: 22px;
  padding: 0 4px;
  border: none;
  border-radius: 5px;
  background: transparent;
  color: var(--muted-foreground);
  cursor: pointer;
  flex: none;
  transition: background 0.12s ease, color 0.12s ease;
}
.kl-d-btn:hover {
  background: var(--fin-seg-bg);
  color: var(--foreground);
}
.kl-d-btn.active {
  background: var(--fin-tint-soft);
  color: var(--fin-tint);
}
.kl-d-btn.muted {
  opacity: 0.45;
}
.kl-d-btn.danger:hover {
  background: rgba(239, 68, 68, 0.12);
  color: #ef4444;
}
.kl-d-badge {
  font-size: 9.5px;
  font-weight: 600;
  line-height: 1;
  font-family: ui-monospace, SFMono-Regular, Menlo, "Microsoft YaHei UI", "Microsoft YaHei", "PingFang SC", sans-serif;
  color: var(--fin-tint);
}
.kl-d-sep {
  width: 1px;
  height: 13px;
  margin: 0 2px;
  background: var(--fin-border);
  flex: none;
}
.kl-draw-text-pop {
  position: absolute;
  z-index: 15;
  transform: translate(-4px, -14px);
}
.kl-draw-text-inp {
  min-width: 150px;
  height: 26px;
  padding: 0 8px;
  font-size: 12px;
  border-radius: 6px;
  border: 1px solid var(--fin-tint);
  background: var(--fin-card);
  color: var(--foreground);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.22);
  outline: none;
}
.kl-ma-legend {
  position: absolute;
  left: 56px;
  top: 10px;
  z-index: 6;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 10px;
  font-weight: 600;
  font-family: ui-monospace, SFMono-Regular, Menlo, "Microsoft YaHei UI", "Microsoft YaHei", "PingFang SC", sans-serif;
  pointer-events: none;
  opacity: 0.85;
}
.kl-pane-tag {
  position: absolute;
  left: 8px;
  z-index: 6;
  margin-top: 4px;
  padding: 0 4px;
  font-size: 9.5px;
  font-weight: 600;
  font-family: ui-monospace, SFMono-Regular, Menlo, "Microsoft YaHei UI", "Microsoft YaHei", "PingFang SC", sans-serif;
  color: var(--muted-foreground);
  background: var(--fin-card);
  border-radius: 3px;
  opacity: 0.82;
  pointer-events: none;
}

/* ==================== Unified Panel Header Icons (Matching Live Charts) ==================== */
.ft-panel-head .ft-ico-btn {
  width: 24px !important;
  height: 24px !important;
  border-radius: 6px !important;
  color: var(--muted-foreground);
  opacity: 0.62;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.ft-panel-head .ft-ico-btn svg {
  width: 13px !important;
  height: 13px !important;
  stroke-width: 1.75;
}
.ft-panel-head .ft-ico-btn:hover {
  opacity: 1 !important;
  color: var(--foreground);
  background: var(--fin-seg-bg);
}

/* ==================== Clean Inline Clickable Text Tabs ==================== */
.o2-text-tabs {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex: none;
}
.o2-text-tab {
  position: relative;
  border: none;
  background: transparent;
  padding: 2px 1px;
  font-size: 11.5px;
  font-weight: 500;
  color: var(--muted-foreground);
  cursor: pointer;
  white-space: nowrap;
  transition: color 0.14s ease;
}
.o2-text-tab:hover:not(:disabled) {
  color: var(--foreground);
}
.o2-text-tab.on {
  color: var(--fin-tint);
  font-weight: 600;
}
.o2-text-tab.on::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -2px;
  height: 1.5px;
  border-radius: 1px;
  background: var(--fin-tint);
}
.o2-vsep {
  width: 1px;
  height: 12px;
  background: var(--fin-border);
  flex: none;
  margin: 0 2px;
}

/* ==================== Divergence Radar Minimalist Institutional UI ==================== */
.div-filter-bar {
  flex: none;
  height: 28px;
  padding: 0 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  border-bottom: 1px solid var(--fin-hairline);
}
.div-filter-r {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}
.div-tab-cnt {
  margin-left: 3px;
  font-size: 10px;
  font-weight: 600;
  color: #dc2626;
}
.div-ref-btn {
  width: 20px !important;
  height: 20px !important;
  opacity: 0.55;
}
.div-ref-btn:hover { opacity: 1; }
.div-body {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.div-telemetry {
  flex: none;
  padding: 10px 12px 9px;
  border-bottom: 1px solid var(--fin-hairline);
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.div-tel-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}
.div-tel-score-wrap {
  display: inline-flex;
  align-items: baseline;
  min-width: 0;
}
.div-tel-score {
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1;
  color: var(--foreground);
}
.div-telemetry.lvl-high .div-tel-score { color: #dc2626; }
.div-telemetry.lvl-warn .div-tel-score { color: #d97706; }
.div-telemetry.lvl-ok .div-tel-score { color: #0f9d58; }
.div-tel-denom {
  font-size: 10.5px;
  color: var(--muted-foreground);
  opacity: 0.6;
  margin-left: 1px;
}
.div-tel-regime {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--muted-foreground);
  margin-left: 8px;
  white-space: nowrap;
}
.div-tel-regime.high { color: #dc2626; }
.div-tel-regime.warn { color: #d97706; }
.div-tel-regime.ok { color: #0f9d58; }
.div-tel-regime.info { color: var(--fin-tint); }
.div-tel-metrics {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 10.5px;
  color: var(--muted-foreground);
  white-space: nowrap;
}
.div-tel-metrics b {
  font-weight: 600;
  color: var(--foreground);
}
.div-tel-sep { opacity: 0.4; }
.div-tel-track {
  width: 100%;
  height: 2.5px;
  border-radius: 999px;
  background: var(--fin-hairline);
  overflow: hidden;
}
.div-tel-fill {
  height: 100%;
  border-radius: 999px;
  background: var(--fin-tint);
  transition: width 0.25s ease;
}
.div-telemetry.lvl-high .div-tel-fill { background: #dc2626; }
.div-telemetry.lvl-warn .div-tel-fill { background: #d97706; }
.div-telemetry.lvl-ok .div-tel-fill { background: #0f9d58; }

.div-list {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}
.div-row {
  position: relative;
  padding: 8px 12px;
  border-bottom: 1px solid var(--fin-hairline);
  display: flex;
  flex-direction: column;
  gap: 3px;
  cursor: pointer;
  transition: background 0.12s ease;
}
.div-row:last-child { border-bottom: 0; }
.div-row:hover { background: var(--fin-row-hover); }
.div-row.is-open { background: var(--fin-card-subtle); }
.div-row.lvl-high::before,
.div-row.lvl-warn::before {
  content: "";
  position: absolute;
  left: 0;
  top: 6px;
  bottom: 6px;
  width: 2px;
  border-radius: 0 2px 2px 0;
}
.div-row.lvl-high::before { background: #dc2626; }
.div-row.lvl-warn::before { background: #d97706; }
.div-row-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.div-row-id {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  flex: 1;
}
.div-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex: none;
  background: var(--fin-tint);
  opacity: 0.85;
}
.div-dot.high { background: #dc2626; opacity: 1; }
.div-dot.warn { background: #d97706; opacity: 1; }
.div-dot.ok { background: #0f9d58; opacity: 0.9; }
.div-dot.medium { background: var(--fin-tint); opacity: 0.9; }
.div-row-cat {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--foreground);
  white-space: nowrap;
}
.div-row-subtag {
  font-size: 11px;
  font-weight: 500;
  color: var(--muted-foreground);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.div-row-subtag.high { color: #dc2626; }
.div-row-subtag.warn { color: #d97706; }
.div-row-subtag.ok { color: #0f9d58; }
.div-row-subtag.medium,
.div-row-subtag.info { color: var(--muted-foreground); }
.div-row-right {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}
.div-row-metric {
  font-size: 11px;
  font-weight: 600;
  color: var(--foreground);
  letter-spacing: -0.01em;
  white-space: nowrap;
}
.div-row-metric.high { color: #dc2626; }
.div-row-metric.warn { color: #d97706; }
.div-row-metric.ok { color: #0f9d58; }
.div-row-metric.medium,
.div-row-metric.info { color: var(--fin-tint); }
.div-row-ai {
  width: 20px !important;
  height: 20px !important;
  opacity: 0;
  transition: opacity 0.12s ease;
}
.div-row:hover .div-row-ai,
.div-row.is-open .div-row-ai { opacity: 0.85; }
.div-row-ai:hover { opacity: 1 !important; }
.div-row-sub {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  padding-left: 13px;
}
.div-row-title {
  font-size: 11.5px;
  line-height: 1.4;
  color: var(--muted-foreground);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
}
.div-row.is-open .div-row-title {
  white-space: normal;
  color: var(--foreground);
}
.div-row-meta {
  font-size: 10px;
  color: var(--muted-foreground);
  opacity: 0.72;
  white-space: nowrap;
  flex: none;
}
.div-row-detail {
  padding: 4px 0 2px 13px;
}
.div-row-detail p {
  margin: 0;
  font-size: 11px;
  line-height: 1.5;
  color: var(--muted-foreground);
  word-break: break-word;
}

.dn-content-wrap {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.dn-ctx-foot {
  padding-top: 6px;
  border-top: 1px solid var(--fin-hairline);
  font-size: 10.5px;
  color: var(--muted-foreground);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* ==================== Macro Clock v2 (Formal Institutional) ==================== */
.mc2-wrap {
  padding: 9px 10px;
  gap: 9px;
}
.mc2-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-bottom: 7px;
  border-bottom: 1px solid var(--fin-hairline);
}
.mc2-head-l {
  display: flex;
  align-items: baseline;
  gap: 8px;
  min-width: 0;
}
.mc2-regime {
  font-size: 15px;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: var(--foreground);
}
.mc2-regime-sub {
  font-size: 11px;
  color: var(--muted-foreground);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.mc2-ai-btn {
  width: 24px !important;
  height: 24px !important;
  border-radius: 6px !important;
  flex-shrink: 0;
}
.mc2-quads {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1px;
  background: var(--fin-hairline);
  border: 1px solid var(--fin-hairline);
  border-radius: 7px;
  overflow: hidden;
}
.mc2-quad {
  position: relative;
  background: var(--card);
  padding: 7px 9px 7px 11px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  opacity: 0.56;
  transition: opacity 0.15s ease, background 0.15s ease;
}
.mc2-quad.on {
  opacity: 1;
  background: var(--fin-card-subtle);
}
.mc2-quad.on::before {
  content: "";
  position: absolute;
  left: 0;
  top: 6px;
  bottom: 6px;
  width: 2.5px;
  border-radius: 0 2px 2px 0;
  background: var(--fin-tint);
}
.mc2-quad-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 4px;
}
.mc2-quad-name {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--foreground);
}
.mc2-quad.on .mc2-quad-name {
  font-weight: 700;
  color: var(--fin-tint);
}
.mc2-quad-sub {
  font-size: 9.5px;
  color: var(--muted-foreground);
}
.mc2-quad-asset {
  font-size: 10.5px;
  font-weight: 500;
  color: var(--foreground);
}
.mc2-factors {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.mc2-factor-row {
  display: flex;
  align-items: center;
  gap: 8px;
}
.mc2-factor-lbl {
  width: 60px;
  flex: none;
  font-size: 11px;
  color: var(--muted-foreground);
}
.mc2-bar-track {
  position: relative;
  flex: 1;
  height: 4px;
  border-radius: 999px;
  background: var(--fin-hairline);
  overflow: hidden;
}
.mc2-bar-zero {
  position: absolute;
  left: 50%;
  top: -1px;
  bottom: -1px;
  width: 1px;
  background: var(--fin-border);
  z-index: 2;
}
.mc2-bar-fill {
  position: absolute;
  top: 0;
  bottom: 0;
  border-radius: 999px;
  background: var(--muted-foreground);
}
.mc2-bar-fill.pos { background: var(--fin-tint); }
.mc2-bar-fill.neg { background: #64748b; }
.mc2-factor-val {
  width: 40px;
  text-align: right;
  font-size: 11px;
  font-weight: 600;
  color: var(--foreground);
}
.mc2-factor-val.pos { color: var(--fin-tint); }
.mc2-factor-val.neg { color: var(--muted-foreground); }
.mc2-alloc {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  padding: 7px 0;
  border-top: 1px solid var(--fin-hairline);
  border-bottom: 1px solid var(--fin-hairline);
}
.mc2-alloc-k {
  font-size: 10.5px;
  color: var(--muted-foreground);
  flex: none;
}
.mc2-alloc-v {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--foreground);
  text-align: right;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.mc2-probes {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 4px 10px;
}
.mc2-probe {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 4px;
  padding: 2px 0;
  cursor: pointer;
  border-radius: 4px;
}
.mc2-probe:hover .mc2-probe-nm { color: var(--foreground); }
.mc2-probe-nm {
  font-size: 10.5px;
  color: var(--muted-foreground);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.mc2-probe-v {
  font-size: 10.5px;
  font-weight: 600;
  flex: none;
}

/* ==================== Sector Heatmap & Breadth Card ==================== */
.st-wrap {
  width: 100%;
  min-height: 0;
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.st-stage-shell {
  flex: 1 1 auto;
  min-height: 0;
  position: relative;
  overflow: hidden;
}
.st-stage {
  position: relative;
  width: calc(100% + 3px);
  height: calc(100% + 3px);
  margin: -1.5px;
}
.st-tile {
  position: absolute;
  border: 0;
  border-radius: 4px;
  padding: 9px 11px;
  margin: 0;
  text-align: left;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  transition: filter 140ms cubic-bezier(0.22, 1, 0.36, 1);
  font-family: inherit;
}
.st-tile:hover {
  filter: brightness(1.06);
}
html:not(.dark):not([data-theme="dark"]) .st-tile:hover {
  filter: brightness(0.965);
}
.st-tile:focus-visible {
  outline: 2px solid var(--fin-tint);
  outline-offset: -2px;
}
.st-tile-top {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.st-tm-name {
  font-size: 12px;
  font-weight: 600;
  line-height: 1.25;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.st-tm-sub {
  font-size: 11px;
  line-height: 1.3;
  opacity: 0.78;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.st-tm-pct {
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.2;
  white-space: nowrap;
}
.st-tile.st-d-compact {
  padding: 6px 8px;
}
.st-tile.st-d-compact .st-tm-name {
  font-size: 11.5px;
}
.st-tile.st-d-compact .st-tm-pct {
  font-size: 12px;
}
.st-tile.st-d-tiny {
  padding: 4px 6px;
}
.st-tile.st-d-tiny .st-tm-name {
  font-size: 11px;
}
.st-tile.st-d-tiny .st-tm-pct {
  font-size: 11px;
}
.st-tip {
  position: absolute;
  z-index: 20;
  pointer-events: none;
  min-width: 176px;
  max-width: 224px;
  padding: 8px 10px;
  border-radius: 6px;
  background: var(--fin-card);
  border: 1px solid var(--fin-border);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.18);
  color: var(--foreground);
  font-size: 11.5px;
}
.st-tip-hd {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  padding-bottom: 5px;
  margin-bottom: 5px;
  border-bottom: 1px solid var(--fin-hairline);
}
.st-tip-name {
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.st-tip-rows {
  display: flex;
  flex-direction: column;
  gap: 3px;
  font-size: 11px;
}
.st-tip-rows > div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.st-tip-rows span {
  color: var(--muted-foreground);
}
.st-tip-rows b {
  font-weight: 600;
  color: var(--foreground);
}
.st-breadth-foot {
  flex: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.st-breadth-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 11.5px;
  color: var(--muted-foreground);
  min-width: 0;
}
.st-breadth-left,
.st-breadth-right {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.st-breadth-right {
  flex: none;
}
.st-dot-sep {
  opacity: 0.5;
  margin: 0 1px;
}
.st-lead-nm {
  color: var(--foreground);
  font-weight: 500;
}
.st-up {
  color: var(--up);
  font-weight: 600;
}
.st-dn {
  color: var(--down);
  font-weight: 600;
}
.st-warn {
  color: #b4690e;
  font-weight: 600;
}
html.dark .st-warn,
html[data-theme="dark"] .st-warn {
  color: #df9e36;
}
.st-breadth-track {
  display: flex;
  height: 6px;
  border-radius: 3px;
  overflow: hidden;
  gap: 2px;
  background: var(--fin-seg-bg);
}
.st-bt-up {
  background: var(--up);
  transition: width 220ms cubic-bezier(0.22, 1, 0.36, 1);
}
.st-bt-dn {
  background: var(--down);
  transition: width 220ms cubic-bezier(0.22, 1, 0.36, 1);
}

/* ==================== Sector Heatmap & Macro Curve Header Strips ==================== */
.sh-meta-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 2px 2px 4px;
  border-bottom: 1px solid var(--fin-hairline);
  flex: none;
  font-size: 11px;
}
.sh-breadth-grp {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex: none;
}
.sh-up { color: var(--up); font-weight: 700; }
.sh-dn { color: var(--down); font-weight: 700; }
.sh-mini-bar {
  display: inline-flex;
  width: 46px;
  height: 5px;
  border-radius: 999px;
  overflow: hidden;
  background: var(--fin-seg-bg);
}
.sh-src {
  font-size: 10px;
  color: var(--muted-foreground);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.sh-avg {
  margin-left: auto;
  display: inline-flex;
  align-items: baseline;
  gap: 4px;
  flex: none;
}
.mc-spread-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 3px 2px 6px;
  border-bottom: 1px solid var(--fin-hairline);
  flex: none;
}
.mc-spread-kpi {
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
}
.mc-spread-lbl {
  font-size: 10.5px;
  color: var(--muted-foreground);
  font-weight: 500;
}
.mc-spread-val {
  font-size: 14px;
  font-weight: 700;
  letter-spacing: -0.02em;
}
.mc-spread-unit {
  font-size: 10px;
  font-weight: 500;
  margin-left: 1px;
  opacity: 0.78;
}
.mc-spread-state {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.01em;
}
.mc-spread-state.warn { color: #d97706; }
.mc-spread-state.high { color: #dc2626; }
.mc-spread-state.ok { color: #059669; }
html.dark .mc-spread-state.warn { color: #fbbf24; }
html.dark .mc-spread-state.high { color: #f87171; }
html.dark .mc-spread-state.ok { color: #34d399; }

/* ==================== Golden Note Skeleton & Editorial Prose ==================== */
.dn-body {
  padding: 10px 12px !important;
  overflow-y: auto;
}
.dn-skel {
  display: flex;
  flex-direction: column;
  gap: 9px;
  padding: 6px 2px;
}
.dn-skel-head {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 11.5px;
  color: var(--muted-foreground);
  margin-bottom: 2px;
}
.dn-skel-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--fin-tint);
  animation: dn-pulse 1.2s ease-in-out infinite;
}
.dn-skel-line {
  height: 9px;
  border-radius: 999px;
  background: linear-gradient(
    105deg,
    rgba(15, 23, 42, 0.045) 0%,
    rgba(15, 23, 42, 0.045) 36%,
    rgba(255, 255, 255, 0.78) 50%,
    rgba(15, 23, 42, 0.045) 64%,
    rgba(15, 23, 42, 0.045) 100%
  );
  background-color: rgba(15, 23, 42, 0.035);
  background-size: 240% 100%;
  animation: dn-shimmer 1.65s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}
:root[data-theme="dark"] .dn-skel-line,
html.dark .dn-skel-line {
  background: linear-gradient(
    105deg,
    rgba(255, 255, 255, 0.035) 0%,
    rgba(255, 255, 255, 0.035) 36%,
    rgba(255, 255, 255, 0.11) 50%,
    rgba(255, 255, 255, 0.035) 64%,
    rgba(255, 255, 255, 0.035) 100%
  );
  background-color: rgba(255, 255, 255, 0.025);
  background-size: 240% 100%;
}
.dn-skel-line.w-100 { width: 100%; }
.dn-skel-line.w-92 { width: 92%; }
.dn-skel-line.w-85 { width: 85%; }
.dn-skel-line.w-70 { width: 70%; }
.dn-skel-line.w-60 { width: 60%; }
.dn-skel-sep { height: 4px; }
.dn-prose {
  font-size: 12px;
  line-height: 1.65;
  overflow-wrap: anywhere;
}
.dn-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
}
@keyframes dn-shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
@keyframes dn-pulse {
  0%, 100% { opacity: 0.35; transform: scale(0.85); }
  50% { opacity: 1; transform: scale(1.1); }
}

/* ==================== Redesigned Flat Hairline WidgetConfigDrawer ==================== */
.wcd-body {
  display: flex;
  flex-direction: column;
  gap: 0 !important;
}
.wcd-sec {
  padding: 12px 2px !important;
  border: none !important;
  border-radius: 0 !important;
  background: transparent !important;
  box-shadow: none !important;
  border-bottom: 1px solid var(--fin-hairline) !important;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.wcd-sec:last-of-type {
  border-bottom: none !important;
}
.wcd-sec-title {
  font-size: 11px !important;
  font-weight: 600 !important;
  letter-spacing: 0.03em;
  color: var(--muted-foreground) !important;
  text-transform: uppercase;
}
.wcd-ind-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 6px;
}
.wcd-ind-grid.cols-3 {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
.wcd-ind-btn {
  height: 28px;
  border-radius: 6px;
  border: 1px solid var(--fin-border);
  background: var(--fin-card);
  color: var(--muted-foreground);
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.14s ease;
}
.wcd-ind-btn:hover {
  color: var(--foreground);
  border-color: rgba(15, 23, 42, 0.2);
}
.wcd-ind-btn.on {
  background: var(--fin-tint-soft);
  border-color: rgba(0, 122, 255, 0.35);
  color: var(--fin-tint);
  font-weight: 600;
}
.wcd-rl-form {
  display: flex;
  align-items: center;
  gap: 6px;
}
.wcd-color-dot {
  position: relative;
  width: 22px;
  height: 22px;
  border-radius: 999px;
  border: 2px solid var(--fin-card);
  box-shadow: 0 0 0 1px var(--fin-border);
  cursor: pointer;
  flex: none;
  overflow: hidden;
}
.wcd-color-dot input {
  position: absolute;
  inset: 0;
  opacity: 0;
  cursor: pointer;
}
.wcd-add-btn {
  width: 26px;
  height: 26px;
  border-radius: 6px;
  border: 1px solid var(--fin-border);
  background: var(--fin-card);
  color: var(--foreground);
  font-size: 15px;
  line-height: 1;
  cursor: pointer;
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.wcd-add-btn:hover {
  background: var(--fin-tint-soft);
  border-color: rgba(0, 122, 255, 0.35);
  color: var(--fin-tint);
}
.wcd-rl-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.wcd-rl-swatch {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  flex: none;
}

/* ==================== Quant Backtest Clean Underline Tab Bar ==================== */
.bt-canvas-bar-clean {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 0 14px !important;
  min-height: 38px;
  border-bottom: 1px solid var(--fin-hairline);
}
.bt-underline-tabs {
  display: inline-flex;
  align-items: stretch;
  gap: 18px;
  height: 38px;
}
.bt-u-tab {
  position: relative;
  border: none;
  background: transparent;
  padding: 0 2px;
  font-size: 12.5px;
  font-weight: 500;
  color: var(--muted-foreground);
  cursor: pointer;
  white-space: nowrap;
  transition: color 0.14s ease;
}
.bt-u-tab:hover:not(:disabled) {
  color: var(--foreground);
}
.bt-u-tab:disabled {
  opacity: 0.38;
  cursor: not-allowed;
}
.bt-u-tab.on {
  color: var(--foreground);
  font-weight: 600;
}
.bt-u-tab.on::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  border-radius: 2px 2px 0 0;
  background: var(--fin-tint);
}

/* ==================== News Unified Single-Row Command Bar ==================== */
.ft-news-cmd-v2 {
  display: flex !important;
  align-items: center;
  flex-wrap: nowrap !important;
  gap: 10px !important;
  padding: 6px 14px !important;
  min-height: 40px;
  border-bottom: 1px solid var(--fin-hairline);
  background: var(--fin-card);
  overflow-x: auto;
  scrollbar-width: none;
}
.ft-news-cmd-v2::-webkit-scrollbar { display: none; }
.news-search-box {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 4px 0 8px;
  width: 210px;
  flex: none;
  border-radius: 7px;
  border: 1px solid var(--fin-border);
  background: var(--fin-card-subtle);
  transition: border-color 0.14s ease, background 0.14s ease;
}
.news-search-box:focus-within {
  border-color: var(--fin-tint);
  background: var(--fin-card);
}
.news-search-ico {
  display: inline-flex;
  width: 13px;
  height: 13px;
  color: var(--muted-foreground);
  flex: none;
}
.news-search-ico svg { width: 13px; height: 13px; }
.news-search-inp {
  flex: 1;
  min-width: 0;
  border: none;
  background: transparent;
  color: var(--foreground);
  font-size: 12px;
  outline: none;
}
.news-search-clr {
  border: none;
  background: transparent;
  color: var(--muted-foreground);
  cursor: pointer;
  font-size: 13px;
  padding: 0 2px;
  line-height: 1;
}
.news-sem-btn {
  height: 20px;
  padding: 0 6px;
  border: none;
  border-radius: 4px;
  background: transparent;
  color: var(--muted-foreground);
  font-size: 10.5px;
  font-weight: 500;
  cursor: pointer;
  flex: none;
  transition: background 0.12s ease, color 0.12s ease;
}
.news-sem-btn:hover { color: var(--foreground); background: var(--fin-seg-bg); }
.news-sem-btn.on { background: var(--fin-tint-soft); color: var(--fin-tint); font-weight: 600; }
.news-cat-sel { flex: none; }
.news-cmd-right {
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
}
.news-ico-sm {
  width: 24px !important;
  height: 24px !important;
  border-radius: 6px !important;
}
.news-ico-sm svg {
  width: 13px !important;
  height: 13px !important;
}
.news-right-sep {
  margin-right: 4px;
}
@media (max-width: 960px) {
  .ft-news-cmd-v2 {
    flex-wrap: wrap !important;
    row-gap: 6px;
    padding: 6px 12px !important;
  }
  .ft-news-cmd-v2 .news-search-box {
    flex: 1 1 180px;
    width: auto;
  }
  .news-right-sep {
    display: none;
  }
}

/* ==================== Pro K-Line Clean Control Bar ==================== */
.qw-ctrl-kline {
  display: flex;
  align-items: center;
  gap: 8px !important;
  padding: 4px 10px !important;
  min-height: 32px;
  border-bottom: 1px solid var(--fin-hairline);
  background: transparent !important;
}
.qw-ctrl-kline .sp-trigger {
  border: none !important;
  background: transparent !important;
  box-shadow: none !important;
  padding: 0 2px !important;
  font-weight: 600;
  font-size: 12px;
}
.qw-ctrl-kline .sp-trigger:hover {
  color: var(--fin-tint);
}
.pk-quote {
  display: inline-flex;
  align-items: baseline;
  gap: 5px;
  white-space: nowrap;
}
.pk-price {
  font-size: 12px;
  font-weight: 700;
  color: var(--foreground);
}
.pk-pct {
  font-size: 11px;
  font-weight: 600;
}
.pk-rsi {
  font-size: 10.5px;
  font-weight: 500;
  color: var(--muted-foreground);
  white-space: nowrap;
}

/* ==================== Redesigned Connector Hub Card ==================== */
.ch-body {
  padding: 0 !important;
  display: flex;
  flex-direction: column;
  gap: 0 !important;
}
.ch-summary {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 7px 12px;
  border-bottom: 1px solid var(--fin-hairline);
  font-size: 11px;
}
.ch-summary-lbl {
  color: var(--muted-foreground);
  font-weight: 500;
}
.ch-summary-val {
  font-weight: 600;
  color: var(--foreground);
}
.ch-list {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 2px 0;
}
.ch-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 6px 12px;
  cursor: pointer;
  border-bottom: 1px solid var(--fin-hairline);
  transition: background 0.12s ease;
}
.ch-row:last-child { border-bottom: none; }
.ch-row:hover { background: var(--fin-row-hover); }
.ch-main {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: baseline;
  gap: 6px;
}
.ch-name {
  font-size: 12px;
  font-weight: 500;
  color: var(--foreground);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ch-cat {
  flex: none;
  font-size: 10px;
  color: var(--muted-foreground);
  opacity: 0.72;
}
.ch-status {
  flex: none;
  font-size: 11px;
  font-weight: 500;
  white-space: nowrap;
}
.ch-status.ok { color: #059669; }
.ch-status.blue { color: var(--fin-tint); }
.ch-status.muted { color: var(--muted-foreground); opacity: 0.7; }
html.dark .ch-status.ok { color: #34d399; }

/* ==================== Entity Table Category Icons ==================== */
.ep-type-ico {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  color: var(--muted-foreground);
  opacity: 0.72;
  vertical-align: middle;
}
.ep-type-ico svg {
  width: 13px;
  height: 13px;
}

/* ==================== Quant Clean Topbar & Right-Rail Tabs ==================== */
.bt-topbar-clean {
  height: 40px !important;
  padding: 0 14px !important;
}
.bt-topbar-clean .bt-underline-tabs {
  height: 40px;
  gap: 20px;
}
.bt-topbar-clean .bt-u-tab {
  font-size: 12.5px;
}
.bt-topbar-clean .bt-icon-btn {
  width: 26px;
  height: 26px;
  border-radius: 6px;
  opacity: 0.72;
}
.bt-topbar-clean .bt-icon-btn:hover,
.bt-topbar-clean .bt-icon-btn.on {
  opacity: 1;
}
.bt-pane-head-tabs {
  padding: 0 !important;
  height: 36px !important;
  min-height: 36px !important;
  border-bottom: 1px solid var(--bt-hairline);
}
.bt-underline-tabs-full {
  width: 100%;
  height: 36px !important;
  gap: 0 !important;
}
.bt-underline-tabs-full .bt-u-tab {
  flex: 1;
  text-align: center;
  font-size: 12px;
}

/* ==================== Redesigned Polymarket Prediction Card ==================== */
.pm-body {
  padding: 0 !important;
  display: flex;
  flex-direction: column;
  gap: 0 !important;
}
.pm-bar {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 12px;
  border-bottom: 1px solid var(--fin-hairline);
}
.pm-src {
  flex: none;
  font-size: 10.5px;
  color: var(--muted-foreground);
  opacity: 0.72;
  white-space: nowrap;
}
.pm-list {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 2px 0;
}
.pm-item {
  padding: 8px 12px;
  border-bottom: 1px solid var(--fin-hairline);
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.pm-item:last-child { border-bottom: none; }
.pm-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  cursor: pointer;
}
.pm-title {
  flex: 1;
  min-width: 0;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.38;
  color: var(--foreground);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.pm-head:hover .pm-title {
  color: var(--fin-tint);
}
.pm-vol {
  flex: none;
  font-size: 10px;
  color: var(--muted-foreground);
  white-space: nowrap;
  padding-top: 2px;
}
.pm-opts {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.pm-opt-row {
  display: flex;
  flex-direction: column;
  gap: 2.5px;
  cursor: pointer;
}
.pm-opt-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}
.pm-opt-lbl {
  flex: 1;
  min-width: 0;
  font-size: 11px;
  font-weight: 500;
  color: var(--muted-foreground);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.pm-opt-row:first-child .pm-opt-lbl {
  color: var(--foreground);
}
.pm-bin-tag {
  color: var(--muted-foreground) !important;
}
.pm-opt-pct {
  flex: none;
  font-size: 11.5px;
  font-weight: 700;
  white-space: nowrap;
}
.pm-bar-track {
  width: 100%;
  height: 3px;
  border-radius: 2px;
  background: var(--fin-seg-bg);
  overflow: hidden;
}
.pm-bar-fill {
  height: 100%;
  border-radius: 2px;
  transition: width 0.2s ease;
}
.pm-more-btn {
  align-self: flex-start;
  margin-top: 1px;
  padding: 0;
  border: none;
  background: transparent;
  font-size: 10.5px;
  font-weight: 500;
  color: var(--muted-foreground);
  cursor: pointer;
}
.pm-more-btn:hover {
  color: var(--fin-tint);
}

/* ==================== Redesigned Style Rotation Radar Card ==================== */
.sf-ctrl {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 5px 12px !important;
  min-height: 30px;
  border-bottom: 1px solid var(--fin-hairline);
  background: transparent !important;
}
.sf-leader-wrap {
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  font-family: inherit;
}
.sf-leader-k {
  font-size: 10.5px;
  font-weight: 500;
  color: var(--muted-foreground);
  letter-spacing: 0.01em;
  flex: none;
}
.sf-leader-name {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--foreground);
  overflow: hidden;
  text-overflow: ellipsis;
}
.sf-leader-pct {
  font-size: 11.5px;
  font-weight: 600;
  flex: none;
}
.sf-board {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.sf-kpi-strip {
  flex: none;
  display: grid;
  grid-template-columns: 1fr 1fr auto;
  gap: 10px;
  padding: 7px 12px;
  border-bottom: 1px solid var(--fin-hairline);
}
.sf-kpi-cell {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.sf-kpi-cell.right {
  text-align: right;
}
.sf-kpi-lbl {
  font-size: 10px;
  color: var(--muted-foreground);
}
.sf-kpi-val {
  display: inline-flex;
  align-items: baseline;
  gap: 5px;
  font-size: 11.5px;
  color: var(--foreground);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.sf-kpi-cell.right .sf-kpi-val {
  justify-content: flex-end;
}
.sf-table-head {
  flex: none;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 5px 12px;
  border-bottom: 1px solid var(--fin-hairline);
  font-size: 10px;
  font-weight: 500;
  color: var(--muted-foreground);
}
.sf-rows {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
}
.sf-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border-bottom: 1px solid var(--fin-hairline);
  cursor: pointer;
  transition: background 0.12s ease;
}
.sf-row:last-child { border-bottom: none; }
.sf-row:hover { background: var(--fin-row-hover); }
.sf-col-name {
  flex: 1.25;
  min-width: 96px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  overflow: hidden;
}
.sf-rank {
  width: 14px;
  flex: none;
  font-size: 10px;
  color: var(--muted-foreground);
  text-align: center;
}
.sf-style-name {
  font-size: 12px;
  font-weight: 500;
  color: var(--foreground);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.sf-cue {
  flex: none;
  font-size: 10px;
  font-weight: 500;
  color: var(--muted-foreground);
}
.sf-cue.up { color: var(--up); }
.sf-cue.down { color: var(--down); }
.sf-col-bar {
  flex: 1;
  min-width: 68px;
  display: flex;
  align-items: center;
}
.sf-div-track {
  position: relative;
  width: 100%;
  height: 5px;
  border-radius: 3px;
  background: var(--fin-seg-bg);
}
.sf-div-zero {
  position: absolute;
  left: 50%;
  top: -1px;
  bottom: -1px;
  width: 1px;
  background: var(--fin-border);
}
.sf-div-fill {
  position: absolute;
  top: 0;
  bottom: 0;
  border-radius: 2px;
}
.sf-div-fill.pos {
  left: 50%;
  background: var(--up);
  opacity: 0.78;
}
.sf-div-fill.neg {
  right: 50%;
  background: var(--down);
  opacity: 0.78;
}
.sf-col-num {
  width: 52px;
  flex: none;
  text-align: right;
  font-size: 11px;
  white-space: nowrap;
}
.sf-col-num.strong {
  font-weight: 700;
}
.sf-col-num.muted-val {
  opacity: 0.78;
}

/* ==================== Workspace Overflow Dropdown Picker ==================== */
.ws-strip-actions {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  flex: none;
}
.ws-picker-btn {
  width: auto !important;
  min-width: 24px;
  height: 24px !important;
  padding: 0 5px !important;
  gap: 2px;
}
.ws-picker-btn svg {
  width: 12px;
  height: 12px;
}
.ws-count {
  font-size: 10px;
  font-weight: 600;
  line-height: 1;
}
.ws-drop-menu {
  min-width: 196px;
  max-width: 260px;
  padding: 4px;
  border-radius: 9px;
  background: var(--fin-card);
  border: 1px solid var(--fin-border);
  box-shadow: 0 10px 28px rgba(15, 23, 42, 0.14);
}
html[data-theme="dark"] .ws-drop-menu {
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.48);
}
.ws-drop-head {
  padding: 5px 8px 4px;
  font-size: 10.5px;
  font-weight: 600;
  color: var(--muted-foreground);
  border-bottom: 1px solid var(--fin-hairline);
  margin-bottom: 3px;
}
.ws-drop-list {
  max-height: 240px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.ws-drop-item {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 8px;
  border-radius: 6px;
  font-size: 12px;
  color: var(--foreground);
  cursor: pointer;
  transition: background 0.12s ease;
}
.ws-drop-item:hover {
  background: var(--fin-row-hover);
}
.ws-drop-item.on {
  background: var(--fin-tint-soft);
  color: var(--fin-tint);
  font-weight: 600;
}
.ws-drop-check {
  width: 13px;
  height: 13px;
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.ws-drop-check svg {
  width: 12px;
  height: 12px;
}
.ws-drop-name {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ws-drop-del {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  width: 18px;
  height: 18px;
  border: none;
  border-radius: 4px;
  background: transparent;
  color: var(--muted-foreground);
  font-size: 13px;
  line-height: 1;
  cursor: pointer;
  opacity: 0;
  transition: opacity 0.12s ease, background 0.12s ease, color 0.12s ease;
}
.ws-drop-item:hover .ws-drop-del {
  opacity: 1;
}
.ws-drop-del:hover {
  background: rgba(239, 68, 68, 0.12);
  color: var(--down);
}
.ws-drop-add {
  margin-top: 3px;
  padding: 6px 8px;
  width: 100%;
  border: none;
  border-top: 1px solid var(--fin-hairline);
  border-radius: 0 0 6px 6px;
  background: transparent;
  color: var(--muted-foreground);
  font-size: 11.5px;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  transition: color 0.12s ease, background 0.12s ease;
}
.ws-drop-add:hover {
  color: var(--fin-tint);
  background: var(--fin-row-hover);
}
@media (max-width: 820px) {
  .ft-cmdbar > .ws-tab-strip {
    flex: 1 1 calc(100% - 76px);
  }
  .ft-cmdbar > .ws-strip-actions {
    order: 2;
  }
}

/* ==================== Unified Widget Settings Drawer & Gallery ==================== */
.wcd-ind-grid.cols-2 {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.wcd-sel {
  width: 100%;
  height: 28px;
  padding: 0 8px;
  border-radius: 6px;
  border: 1px solid var(--fin-border);
  background: var(--fin-card);
  color: var(--foreground);
  font-size: 12px;
  outline: none;
}
.wcd-sel:focus {
  border-color: var(--fin-tint);
}
.wcd-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 12px 2px 2px;
  margin-top: 6px;
  border-top: 1px solid var(--fin-hairline);
}
.wcd-foot-btn {
  height: 30px;
  padding: 0 14px;
  border-radius: 7px;
  border: 1px solid var(--fin-border);
  background: transparent;
  color: var(--foreground);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.14s ease, border-color 0.14s ease, color 0.14s ease;
}
.wcd-foot-btn:hover {
  background: var(--fin-row-hover);
  border-color: var(--fin-tint);
}
.wcd-foot-btn.primary {
  background: var(--fin-tint);
  border-color: var(--fin-tint);
  color: #ffffff;
  font-weight: 600;
}
.wcd-foot-btn.primary:hover {
  filter: brightness(1.06);
}
.wg-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--fin-hairline);
}
.wg-thumb {
  background: var(--fin-card-subtle) !important;
  border-bottom: 1px solid var(--fin-hairline);
}
.wg-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* ==================== Redesigned Floating News Cite Card ==================== */
.anf-float-v2 {
  position: fixed !important;
  z-index: 60;
  width: 372px !important;
  max-width: calc(100vw - 24px) !important;
  height: min(560px, calc(100vh - 96px)) !important;
  border-radius: 12px !important;
  border: 1px solid var(--fin-border) !important;
  background: var(--fin-card) !important;
  box-shadow: 0 18px 46px rgba(15, 23, 42, 0.16), 0 2px 8px rgba(15, 23, 42, 0.06) !important;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
html[data-theme="dark"] .anf-float-v2,
html.dark .anf-float-v2 {
  box-shadow: 0 20px 52px rgba(0, 0, 0, 0.56), 0 0 0 1px rgba(255, 255, 255, 0.06) !important;
}
.anf-head-v2 {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px !important;
  border-bottom: 1px solid var(--fin-hairline) !important;
  background: var(--fin-card) !important;
  cursor: grab;
  user-select: none;
}
.anf-head-v2:active { cursor: grabbing; }
.anf-title-v2 {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 600;
  color: var(--foreground);
}
.anf-drag-grip {
  font-size: 11px;
  letter-spacing: -1px;
  color: var(--muted-foreground);
  opacity: 0.55;
}
.anf-cnt {
  font-size: 10.5px;
  font-weight: 500;
  color: var(--muted-foreground);
}
.anf-tools-v2 {
  flex: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 8px 12px;
  border-bottom: 1px solid var(--fin-hairline);
}
.anf-search-wrap {
  display: flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 4px 0 8px;
  border-radius: 7px;
  border: 1px solid var(--fin-border);
  background: var(--fin-card-subtle);
}
.anf-search-wrap:focus-within {
  border-color: var(--fin-tint);
  background: var(--fin-card);
}
.anf-list-v2 {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 2px 0 !important;
  display: flex;
  flex-direction: column;
  gap: 0 !important;
}
.anf-row-v2 {
  display: flex;
  align-items: stretch;
  gap: 8px;
  padding: 9px 12px 9px 8px;
  border-bottom: 1px solid var(--fin-hairline);
  cursor: pointer;
  transition: background 0.12s ease;
}
.anf-row-v2:last-child { border-bottom: none; }
.anf-row-v2:hover { background: var(--fin-row-hover); }
.anf-row-v2.picked { background: var(--fin-tint-soft); }
.anf-pick-bar {
  width: 3px;
  border-radius: 2px;
  background: transparent;
  flex: none;
  transition: background 0.12s ease;
}
.anf-row-v2.picked .anf-pick-bar {
  background: var(--fin-tint);
}
.anf-row-body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.anf-row-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 10.5px;
  color: var(--muted-foreground);
}
.anf-row-src {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.anf-row-time { flex: none; opacity: 0.78; }
.anf-row-title {
  font-size: 12px;
  font-weight: 500;
  line-height: 1.42;
  color: var(--foreground);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.anf-row-v2.picked .anf-row-title { font-weight: 600; }
.anf-row-ents {
  display: flex;
  gap: 5px;
  flex-wrap: wrap;
}
.anf-foot-v2 {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  border-top: 1px solid var(--fin-hairline);
  background: var(--fin-card);
}
.anf-foot-acts {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.anf-act-btn {
  height: 26px;
  padding: 0 10px;
  border-radius: 6px;
  border: 1px solid var(--fin-border);
  background: transparent;
  color: var(--foreground);
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.12s ease, opacity 0.12s ease;
}
.anf-act-btn:hover:not(:disabled) { background: var(--fin-row-hover); }
.anf-act-btn:disabled { opacity: 0.36; cursor: not-allowed; }
.anf-act-btn.primary {
  background: var(--fin-tint);
  border-color: var(--fin-tint);
  color: #ffffff;
  font-weight: 600;
}
.anf-act-btn.primary:hover:not(:disabled) { filter: brightness(1.06); }

/* ==================== Redesigned Market Detail Inspector Aside ==================== */
.mkd-head {
  flex: none;
  padding: 10px 12px 9px;
  border-bottom: 1px solid var(--fin-hairline);
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.mkd-top-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.mkd-title-grp {
  min-width: 0;
  display: flex;
  align-items: baseline;
  gap: 6px;
}
.mkd-name {
  font-size: 14.5px;
  font-weight: 700;
  letter-spacing: -0.015em;
  color: var(--foreground);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.mkd-sym {
  font-size: 11px;
  color: var(--muted-foreground);
  flex: none;
}
.mkd-acts {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  flex: none;
}
.mkd-quote-row {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex-wrap: nowrap;
  white-space: nowrap;
}
.mkd-price {
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--foreground);
}
.mkd-chg,
.mkd-pct {
  font-size: 12px;
  font-weight: 600;
}
.mkd-ctrl {
  flex: none;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border-bottom: 1px solid var(--fin-hairline);
}
.mkd-tech-strip {
  flex: none;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 7px 12px;
  border-top: 1px solid var(--fin-hairline);
  border-bottom: 1px solid var(--fin-hairline);
  background: var(--fin-card-subtle);
}
.mkd-tech-cell {
  display: flex;
  flex-direction: column;
  gap: 1px;
  flex: none;
  min-width: 0;
}
.mkd-tech-cell.grow {
  flex: 1;
}
.mkd-tech-cell.right {
  text-align: right;
}
.mkd-tech-lbl {
  font-size: 9.5px;
  font-weight: 500;
  color: var(--muted-foreground);
  line-height: 1.2;
}
.mkd-tech-val {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--foreground);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.mkd-tech-hist {
  margin-left: 4px;
  font-size: 10.5px;
  font-weight: 600;
}
.mkd-tech-src {
  font-size: 11px;
  font-weight: 500;
  color: var(--muted-foreground);
  white-space: nowrap;
}

/* ==================== Global 12-Core Minimalist Cards (.gcb-*) ==================== */
.gcb-sse-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--muted-foreground);
  opacity: 0.45;
  flex: none;
}
.gcb-sse-dot.on {
  background: #16a34a;
  opacity: 1;
}
.gcb-body-flush {
  padding: 0 !important;
  gap: 0 !important;
  overflow: hidden;
}
.gcb-body-pad {
  padding: 10px 12px !important;
  gap: 10px !important;
  overflow: hidden;
}
.gcb-sub-input {
  padding: 6px 10px;
  border-bottom: 1px solid var(--fin-hairline);
  flex: none;
}
.gcb-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
}
.gcb-empty {
  padding: 24px 12px;
  text-align: center;
  font-size: 12px;
  color: var(--muted-foreground);
}

/* 1. Global Market Board */
.gcb-quote-row {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) 74px 62px 54px;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border-bottom: 1px solid var(--fin-hairline);
  cursor: pointer;
  transition: background 0.12s ease;
}
.gcb-quote-row:last-child { border-bottom: 0; }
.gcb-quote-row:hover { background: var(--fin-row-hover); }
.gcb-quote-row.on { background: var(--fin-row-active); }
.gcb-q-name {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.gcb-q-title {
  font-size: 12.5px;
  font-weight: 500;
  color: var(--foreground);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.gcb-q-sym {
  font-size: 10.5px;
  color: var(--muted-foreground);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.gcb-q-px {
  text-align: right;
  font-size: 12px;
  font-weight: 600;
  color: var(--foreground);
  white-space: nowrap;
}
.gcb-q-pct {
  text-align: right;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}
.gcb-q-spark {
  display: inline-flex;
  justify-content: flex-end;
  align-items: center;
}
.gcb-q-amt {
  text-align: right;
  font-size: 11px;
  color: var(--muted-foreground);
}

/* 2. Global Economic & Earnings Calendar + Shared Flat Terminal Table */
.gcb-cal-banner {
  flex: none;
  height: 36px;
  padding: 0 20px;
  border-bottom: 1px solid var(--fin-hairline);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-size: 12px;
}
.gcb-cal-banner-l {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.gcb-cal-focus-tag {
  font-size: 11px;
  font-weight: 600;
  color: var(--fin-tint);
  flex: none;
}
.gcb-cal-focus-ttl {
  font-weight: 500;
  color: var(--foreground);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.gcb-cal-focus-cd {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--fin-tint);
  flex: none;
}
.gcb-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;
}
.gcb-table th {
  height: 30px;
  padding: 0 8px;
  text-align: left;
  font-size: 11px;
  font-weight: 500;
  color: var(--muted-foreground);
  border-bottom: 1px solid var(--fin-hairline);
  white-space: nowrap;
}
.gcb-table th.right,
.gcb-table td.right {
  text-align: right;
}
.gcb-table td {
  height: 40px;
  padding: 0 10px;
  border-bottom: 1px solid var(--fin-hairline);
  vertical-align: middle;
  white-space: nowrap;
  color: var(--foreground);
}
.gcb-table th:first-child,
.gcb-table td:first-child {
  padding-left: 20px;
}
.gcb-table th:last-child,
.gcb-table td:last-child {
  padding-right: 20px;
}
.gcb-table.gcb-table-inset th:first-child,
.gcb-table.gcb-table-inset td:first-child {
  padding-left: 0;
}
.gcb-table.gcb-table-inset th:last-child,
.gcb-table.gcb-table-inset td:last-child {
  padding-right: 0;
}
.gcb-table tbody tr {
  cursor: pointer;
  transition: background-color 120ms ease;
}
.gcb-table tbody tr:hover {
  background: var(--fin-row-hover);
}
.gcb-table tbody tr.selected {
  background: var(--fin-row-active);
}
.gcb-table tbody tr:last-child td {
  border-bottom: 0;
}
.gcb-table td.sec { color: var(--muted-foreground); }
.gcb-table td.muted { color: var(--muted-foreground); opacity: 0.78; }
.gcb-table td.strong { font-weight: 600; color: var(--foreground); }
.gcb-table td.accent { color: var(--fin-tint); font-weight: 500; }
.gcb-table td.up { color: var(--up); }
.gcb-table td.down { color: var(--down); }
.gcb-td-event {
  max-width: 220px;
  overflow: hidden;
  text-overflow: ellipsis;
}
.gcb-td-wrap {
  white-space: normal !important;
  line-height: 1.45;
  padding-top: 8px !important;
  padding-bottom: 8px !important;
}
.gcb-sym-cell {
  display: flex;
  flex-direction: column;
  gap: 1px;
  line-height: 1.2;
}
.gcb-sym-nm {
  font-size: 12.5px;
  font-weight: 500;
  color: var(--foreground);
  overflow: hidden;
  text-overflow: ellipsis;
}
.gcb-sym-cd {
  font-size: 10.5px;
  color: var(--muted-foreground);
}
.gcb-imp-bars {
  display: inline-flex;
  gap: 2px;
  align-items: flex-end;
  height: 12px;
}
.gcb-imp-bars i {
  width: 3px;
  border-radius: 1px;
  background: var(--fin-seg-bg);
  display: block;
}
.gcb-imp-bars i:nth-child(1) { height: 5px; }
.gcb-imp-bars i:nth-child(2) { height: 8px; }
.gcb-imp-bars i:nth-child(3) { height: 12px; }
.gcb-imp-bars.high i { background: #dc2626; }
html.dark .gcb-imp-bars.high i,
html[data-theme="dark"] .gcb-imp-bars.high i { background: #e5484d; }
.gcb-imp-bars.med i:nth-child(1),
.gcb-imp-bars.med i:nth-child(2) { background: #d97706; }
html.dark .gcb-imp-bars.med i:nth-child(1),
html.dark .gcb-imp-bars.med i:nth-child(2),
html[data-theme="dark"] .gcb-imp-bars.med i:nth-child(1),
html[data-theme="dark"] .gcb-imp-bars.med i:nth-child(2) { background: #df9e36; }
.gcb-imp-bars.low i:nth-child(1) { background: var(--muted-foreground); opacity: 0.65; }

/* 3. Volatility, Credit & Liquidity Regime */
.gcb-regime-bar-wrap {
  flex: none;
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.gcb-regime-scale {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11px;
  color: var(--muted-foreground);
}
.gcb-regime-track {
  width: 100%;
  height: 4px;
  border-radius: 2px;
  background: var(--fin-seg-bg);
  overflow: hidden;
}
.gcb-regime-fill {
  height: 100%;
  border-radius: 2px;
  transition: width 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}
.gcb-regime-list {
  display: flex;
  flex-direction: column;
}
.gcb-reg-row {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) 68px 56px 52px;
  align-items: center;
  gap: 6px;
  padding: 7px 2px;
  border-bottom: 1px solid var(--fin-hairline);
}
.gcb-reg-row:last-child { border-bottom: 0; }
.gcb-reg-row.is-clickable { cursor: pointer; }
.gcb-reg-row.is-clickable:hover { background: var(--fin-row-hover); }
.gcb-reg-left {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
}
.gcb-reg-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--muted-foreground);
  opacity: 0.45;
  flex: none;
}
.gcb-reg-dot.calm { background: var(--up); opacity: 0.9; }
.gcb-reg-dot.warn { background: #d97706; opacity: 0.95; }
.gcb-reg-dot.stress { background: var(--down); opacity: 1; }
.gcb-reg-lbl {
  font-size: 12px;
  font-weight: 500;
  color: var(--foreground);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.gcb-reg-val {
  text-align: right;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--foreground);
}
.gcb-reg-chg {
  text-align: right;
  font-size: 11px;
  font-weight: 500;
}

/* 4. Security Detail (标的详情) */
.gcb-sf-body {
  padding: 18px 20px !important;
  gap: 0 !important;
  overflow: hidden;
  container-type: inline-size;
}
.gcb-sf-wrap {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.gcb-sf-hero {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}
.gcb-sf-id {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.gcb-sf-title-row {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex-wrap: wrap;
}
.gcb-sf-name {
  font-size: 15px;
  font-weight: 600;
  color: var(--foreground);
  line-height: 1.25;
}
.gcb-sf-meta {
  font-size: 11px;
  color: var(--muted-foreground);
}
.gcb-sf-w52 {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
  color: var(--muted-foreground);
  flex-wrap: wrap;
}
.gcb-w52-bar {
  position: relative;
  width: 108px;
  height: 4px;
  border-radius: 2px;
  background: var(--fin-seg-bg);
  display: inline-block;
  vertical-align: middle;
}
.gcb-w52-pin {
  position: absolute;
  top: 50%;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--fin-tint);
  transform: translate(-50%, -50%);
}
.gcb-sf-px {
  flex: none;
  text-align: right;
}
.gcb-sf-px-val {
  font-size: 20px;
  font-weight: 600;
  line-height: 1.15;
  color: var(--foreground);
}
.gcb-sf-px-pct {
  font-size: 11px;
  font-weight: 500;
  margin-top: 2px;
}
.gcb-kv-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  column-gap: 20px;
  border-top: 1px solid var(--fin-hairline);
}
@container (max-width: 340px) {
  .gcb-kv-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
.gcb-kv {
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  border-bottom: 1px solid var(--fin-hairline);
  font-size: 12px;
}
.gcb-kv > span {
  color: var(--muted-foreground);
  white-space: nowrap;
}
.gcb-kv > b {
  font-weight: 600;
  color: var(--foreground);
  white-space: nowrap;
}
.gcb-sf-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 4px;
  font-size: 12px;
  color: var(--muted-foreground);
}
.gcb-sf-foot .accent {
  color: var(--fin-tint);
}

/* 5. Portfolio Detail (持仓详情) */
.gcb-port-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  text-align: center;
  padding: 16px;
}
.gcb-port-top {
  flex: none;
  padding: 16px 20px 14px;
  border-bottom: 1px solid var(--fin-hairline);
  display: flex;
  flex-direction: column;
  gap: 14px;
  container-type: inline-size;
}
.gcb-stat-row {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding-bottom: 12px;
  border-bottom: 1px solid var(--fin-hairline);
}
@container (max-width: 340px) {
  .gcb-stat-row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    row-gap: 10px;
  }
  .gcb-stat-cell:nth-child(3) {
    padding-left: 0;
    border-left: 0;
  }
}
@container (max-width: 460px) {
  .gcb-stat-cell {
    padding: 0 7px;
  }
  .gcb-stat-val {
    font-size: 13.5px;
  }
}
.gcb-stat-cell {
  padding: 0 10px;
  border-left: 1px solid var(--fin-hairline);
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.gcb-stat-cell:first-child {
  padding-left: 0;
  border-left: 0;
}
.gcb-stat-cell:last-child {
  padding-right: 0;
}
.gcb-stat-lbl {
  font-size: 11px;
  color: var(--muted-foreground);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.gcb-stat-val {
  font-size: 15px;
  font-weight: 600;
  color: var(--foreground);
  line-height: 1.25;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.gcb-stat-meta {
  font-size: 11px;
  color: var(--muted-foreground);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.gcb-exp-block {
  display: flex;
  flex-direction: column;
  gap: 7px;
  flex: none;
}
.gcb-exp-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.gcb-exp-title {
  font-size: 12px;
  font-weight: 600;
  color: var(--muted-foreground);
}
.gcb-stack-bar {
  width: 100%;
  height: 6px;
  border-radius: 3px;
  background: var(--fin-seg-bg);
  overflow: hidden;
  display: flex;
  gap: 2px;
}
.gcb-stack-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 11px;
  color: var(--muted-foreground);
}
.gcb-stack-legend span {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.gcb-stack-legend i {
  display: inline-block;
  width: 7px;
  height: 7px;
  border-radius: 2px;
}
.gcb-port-contrib-td {
  position: relative;
}
.gcb-port-acts {
  display: none;
  align-items: center;
  gap: 2px;
  justify-content: flex-end;
}
.gcb-port-tr:hover .gcb-port-bps {
  display: none;
}
.gcb-port-tr:hover .gcb-port-acts {
  display: inline-flex;
}
.gcb-port-tr:hover .wl-pin-btn,
.gcb-port-tr:hover .wl-del-btn {
  opacity: 0.85;
}

/* Redesigned Minimalist Style Rotation Radar (.sf-*) */
.sf-summary-strip {
  flex: none;
  height: 26px;
  padding: 0 12px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
  color: var(--muted-foreground);
  border-bottom: 1px solid var(--fin-hairline);
  white-space: nowrap;
  overflow: hidden;
}
.sf-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex: none;
  background: var(--muted-foreground);
  opacity: 0.4;
}
.sf-dot.up { background: var(--up); opacity: 0.9; }
.sf-dot.down { background: var(--down); opacity: 0.9; }

/* ==================== Unified Minimalist Graphite Shimmer Skeletons ==================== */
@keyframes o2Shimmer {
  0% { background-position: 220% 0; }
  100% { background-position: -120% 0; }
}
.o2-skel {
  display: block;
  border-radius: 999px;
  background-color: rgba(15, 23, 42, 0.04);
  background-image: linear-gradient(
    105deg,
    transparent 0%,
    transparent 34%,
    rgba(255, 255, 255, 0.82) 50%,
    transparent 66%,
    transparent 100%
  );
  background-size: 240% 100%;
  animation: o2Shimmer 1.65s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}
:root[data-theme="dark"] .o2-skel,
html.dark .o2-skel {
  background-color: rgba(255, 255, 255, 0.042);
  background-image: linear-gradient(
    105deg,
    transparent 0%,
    transparent 34%,
    rgba(255, 255, 255, 0.105) 50%,
    transparent 66%,
    transparent 100%
  );
  background-size: 240% 100%;
}
@media (prefers-reduced-motion: reduce) {
  .o2-skel,
  .dn-skel-line { animation: none; }
}
.o2-skel-list {
  display: flex;
  flex-direction: column;
  padding: 6px 12px;
  gap: 0;
  width: 100%;
}
.o2-skel-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 9px 0;
  border-bottom: 1px solid var(--fin-hairline);
}
.o2-skel-row:last-child { border-bottom: 0; }
.o2-skel-chart-overlay {
  position: absolute;
  inset: 0;
  z-index: 6;
  background: var(--fin-card, var(--card));
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 16px 18px 16px;
  gap: 10px;
}
.o2-skel-chart-inline {
  flex: 1;
  width: 100%;
  min-height: 110px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 16px 18px 16px;
  gap: 10px;
}
.o2-skel-bars {
  flex: 1;
  display: flex;
  align-items: flex-end;
  gap: 7px;
  padding-top: 8px;
}
.o2-skel-bars > span {
  flex: 1;
  border-radius: 5px 5px 2px 2px;
  opacity: 0.85;
}
.o2-skel-bars > span:nth-child(2n) { animation-delay: 0.08s; }
.o2-skel-bars > span:nth-child(3n) { animation-delay: 0.16s; }
.o2-skel-bars > span:nth-child(4n) { animation-delay: 0.24s; }
.o2-skel-heat {
  flex: 1;
  display: grid;
  grid-template-columns: 1.4fr 1fr 0.9fr;
  grid-template-rows: 1.15fr 0.85fr;
  gap: 5px;
  padding: 2px;
  width: 100%;
  min-height: 120px;
}
.o2-skel-heat > span {
  width: 100%;
  height: 100%;
  border-radius: 6px;
}
.o2-skel-heat > span:nth-child(2) { animation-delay: 0.08s; }
.o2-skel-heat > span:nth-child(3) { animation-delay: 0.16s; }
.o2-skel-heat > span:nth-child(4) { animation-delay: 0.12s; }
.o2-skel-heat > span:nth-child(5) { animation-delay: 0.20s; }
.o2-skel-heat > span:nth-child(6) { animation-delay: 0.28s; }
.o2-skel-kv-wrap {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 4px 2px;
  width: 100%;
}
.o2-skel-kv-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px 14px;
}
.o2-skel-kv-cell {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-bottom: 7px;
  border-bottom: 1px solid var(--fin-hairline);
}
`

let _injected = false
export function ensureTerminalStyles() {
  if (_injected || typeof document === 'undefined') return
  _injected = true
  const el = document.createElement('style')
  el.id = 'o2-apple-terminal-styles'
  el.textContent = TERMINAL_CSS
  document.head.appendChild(el)
}
