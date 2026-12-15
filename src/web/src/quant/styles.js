const QUANT_CSS = `
/* ============================================================================
 * O2 Quantitative Lab — Apple Human Interface Guidelines (Clarity · Deference · Depth)
 * ============================================================================ */
.bt-shell, .bt-shell * { box-sizing: border-box; }

.bt-shell {
  --bt-surface: #fafafa;
  --bt-elevated: #ffffff;
  --bt-grouped: #ffffff;
  --bt-track: rgba(23, 23, 23, 0.07);
  --bt-thumb: #ffffff;
  --bt-thumb-shadow: 0 1px 2px rgba(0, 0, 0, 0.06), 0 0 0 0.5px rgba(23, 23, 23, 0.05);
  --bt-hairline: rgba(23, 23, 23, 0.08);
  --bt-hairline-strong: rgba(23, 23, 23, 0.13);
  --bt-hover: rgba(23, 23, 23, 0.035);
  --bt-selected: rgba(66, 115, 189, 0.10);
  --bt-accent: #4273bd;
  --bt-accent-hover: #3662a6;
  --bt-text: #171717;
  --bt-text-secondary: #66666d;
  --bt-text-tertiary: #8f8f96;
  --bt-up: #d92d20;
  --bt-down: #0f9d58;
  --bt-up-soft: rgba(217, 45, 32, 0.10);
  --bt-down-soft: rgba(15, 157, 88, 0.10);

  flex: 1;
  min-height: 0;
  height: 100%;
  display: flex;
  flex-direction: column;
  background: var(--bt-surface);
  color: var(--bt-text);
  overflow: hidden;
  font-variant-numeric: tabular-nums;
  -webkit-font-smoothing: antialiased;
}

.bt-shell.scheme-intl {
  --bt-up: #0f9d58;
  --bt-down: #d92d20;
  --bt-up-soft: rgba(15, 157, 88, 0.10);
  --bt-down-soft: rgba(217, 45, 32, 0.10);
}

html[data-theme="dark"] .bt-shell {
  --bt-surface: #141415;
  --bt-elevated: #19191b;
  --bt-grouped: #1e1e20;
  --bt-track: rgba(237, 237, 237, 0.09);
  --bt-thumb: #262629;
  --bt-thumb-shadow: 0 1px 2px rgba(0, 0, 0, 0.35), inset 0 0.5px 0 rgba(255, 255, 255, 0.08);
  --bt-hairline: rgba(237, 237, 237, 0.08);
  --bt-hairline-strong: rgba(237, 237, 237, 0.13);
  --bt-hover: rgba(237, 237, 237, 0.04);
  --bt-selected: rgba(66, 115, 189, 0.18);
  --bt-accent: #5a89d1;
  --bt-accent-hover: #6e99dc;
  --bt-text: #ededed;
  --bt-text-secondary: #8f8f96;
  --bt-text-tertiary: #66666d;
  --bt-up: #e5484d;
  --bt-down: #4cc38a;
  --bt-up-soft: rgba(229, 72, 77, 0.14);
  --bt-down-soft: rgba(76, 195, 138, 0.14);
}

html[data-theme="dark"] .bt-shell.scheme-intl {
  --bt-up: #4cc38a;
  --bt-down: #e5484d;
  --bt-up-soft: rgba(76, 195, 138, 0.14);
  --bt-down-soft: rgba(229, 72, 77, 0.14);
}

.bt-up { color: var(--bt-up) !important; }
.bt-down { color: var(--bt-down) !important; }
.bt-muted { color: var(--bt-text-secondary); }
.bt-subtle { color: var(--bt-text-tertiary); }

/* ==================== Top Unified Toolbar (Xcode / macOS HIG) ==================== */
.bt-topbar {
  flex: none;
  height: 42px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 0 14px;
  background: var(--bt-elevated);
  border-bottom: 1px solid var(--bt-hairline);
  user-select: none;
}
.bt-tb-left, .bt-tb-right {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.bt-tb-divider {
  width: 1px;
  height: 15px;
  background: var(--bt-hairline-strong);
  margin: 0 2px;
  flex: none;
}

/* ==================== Apple Sliding Segmented Controls ==================== */
.bt-apple-seg-hl {
  border-radius: 6px;
  background: var(--bt-thumb);
  box-shadow: var(--bt-thumb-shadow);
  pointer-events: none;
}
.bt-mode-strip,
.bt-seg {
  display: inline-flex;
  align-items: center;
  background: var(--bt-track);
  border-radius: 7.5px;
  padding: 2px;
  gap: 1px;
  border: 0;
}
.bt-mt,
.bt-seg-btn {
  position: relative;
  z-index: 1;
  border: 0;
  background: transparent;
  color: var(--bt-text-secondary);
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  padding: 5px 12px;
  border-radius: 6px;
  cursor: pointer;
  white-space: nowrap;
  transition: color 160ms ease, transform var(--aui-spring-press);
}
.bt-seg-btn {
  font-size: 11.5px;
  padding: 4px 9px;
}
.bt-mt:hover,
.bt-seg-btn:hover { color: var(--bt-text); }
.bt-mt.on,
.bt-seg-btn.on {
  color: var(--bt-text);
  font-weight: 600;
  background: transparent !important;
  box-shadow: none !important;
}
.bt-seg:not([data-aui-hl]) .bt-seg-btn.on {
  background: var(--bt-thumb) !important;
  box-shadow: var(--bt-thumb-shadow) !important;
}

/* ==================== Toolbar Icon & Ghost Buttons ==================== */
.bt-icon-btn {
  width: 28px;
  height: 28px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--bt-text-secondary);
  display: inline-grid;
  place-items: center;
  cursor: pointer;
  padding: 0;
  transition: background-color 150ms ease, color 150ms ease, transform var(--aui-spring-press);
}
.bt-icon-btn svg { width: 15px; height: 15px; display: block; }
.bt-icon-btn:hover:not(:disabled) {
  background: var(--bt-hover);
  color: var(--bt-text);
}
.bt-icon-btn.on {
  background: var(--bt-selected);
  color: var(--bt-accent);
}
.bt-icon-btn:disabled { opacity: 0.35; cursor: default; }

.bt-ghost-btn {
  height: 27px;
  padding: 0 10px;
  border: 1px solid var(--bt-hairline-strong);
  border-radius: 6px;
  background: var(--bt-elevated);
  color: var(--bt-text);
  font-size: 12px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 150ms ease, border-color 150ms ease, transform var(--aui-spring-press);
}
.bt-ghost-btn svg { width: 13px; height: 13px; color: var(--bt-text-secondary); }
.bt-ghost-btn:hover:not(:disabled) {
  background: var(--bt-hover);
}
.bt-ghost-btn.on {
  border-color: rgba(0, 122, 255, 0.38);
  background: var(--bt-selected);
  color: var(--bt-accent);
}
.bt-ghost-btn.on svg { color: var(--bt-accent); }
.bt-ghost-btn:disabled { opacity: 0.38; cursor: default; }

.bt-primary-btn {
  height: 28px;
  padding: 0 13px;
  border: 0;
  border-radius: 6.5px;
  background: var(--bt-accent);
  color: #ffffff;
  font-size: 12px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 150ms ease, opacity 150ms ease, transform var(--aui-spring-press);
}
.bt-primary-btn:hover:not(:disabled) { background: var(--bt-accent-hover); }
.bt-primary-btn:disabled { opacity: 0.5; cursor: default; }
.bt-primary-btn.block { width: 100%; height: 31px; font-size: 12.5px; }

.bt-text-btn {
  border: 0;
  background: transparent;
  color: var(--bt-accent);
  font-size: 12px;
  font-weight: 500;
  padding: 2px 6px;
  border-radius: 5px;
  cursor: pointer;
  white-space: nowrap;
}
.bt-text-btn:hover:not(:disabled) { background: var(--bt-selected); }
.bt-text-btn:disabled { opacity: 0.4; cursor: default; }

/* ==================== Resizable Splitters ==================== */
.bt-split-v {
  width: 1px;
  background: var(--bt-hairline);
  position: relative;
  flex: none;
  z-index: 8;
}
.bt-split-v::after {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  left: -3px;
  width: 7px;
  cursor: col-resize;
}
.bt-split-v:hover,
.bt-split-v.dragging { background: var(--bt-accent); }

.bt-split-h {
  height: 1px;
  background: var(--bt-hairline);
  position: relative;
  flex: none;
  z-index: 8;
}
.bt-split-h::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: -3px;
  height: 7px;
  cursor: row-resize;
}
.bt-split-h:hover,
.bt-split-h.dragging { background: var(--bt-accent); }

/* ==================== Mode 1: Workbench IDE Layout ==================== */
.bt-ide {
  flex: 1;
  min-height: 0;
  display: flex;
  overflow: hidden;
}
.bt-rail-left {
  flex: none;
  background: var(--bt-elevated);
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
}
.bt-rail-right {
  flex: none;
  background: var(--bt-surface);
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
}
.bt-center {
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--bt-elevated);
}

.bt-pane-head {
  flex: none;
  height: 36px;
  padding: 0 10px;
  border-bottom: 1px solid var(--bt-hairline);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}
.bt-pane-title {
  font-size: 12px;
  font-weight: 600;
  color: var(--bt-text);
  white-space: nowrap;
}

/* Left Runs Navigator */
.bt-runs-filter-row {
  flex: none;
  padding: 6px 8px;
  border-bottom: 1px solid var(--bt-hairline);
  display: flex;
  align-items: center;
  gap: 6px;
}
.bt-search-mini {
  flex: 1;
  min-width: 0;
  height: 25px;
  padding: 0 8px;
  border-radius: 6px;
  border: 0;
  background: var(--bt-track);
  color: var(--bt-text);
  font-size: 11.5px;
  outline: none;
}
.bt-search-mini:focus {
  box-shadow: 0 0 0 2px rgba(0, 122, 255, 0.25);
}
.bt-cmp-strip {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 5px 10px;
  font-size: 11.5px;
  background: var(--bt-selected);
  color: var(--bt-accent);
  border-bottom: 1px solid var(--bt-hairline);
}
.bt-runs-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 4px 6px;
}
.bt-run-row {
  padding: 7px 8px;
  border-radius: 7px;
  margin-bottom: 2px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 3px;
  transition: background-color 120ms ease;
}
.bt-run-row:hover { background: var(--bt-hover); }
.bt-run-row.on { background: var(--bt-selected); }
.bt-run-top {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}
.bt-run-title {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12px;
  font-weight: 500;
  color: var(--bt-text);
}
.bt-run-row.on .bt-run-title { font-weight: 600; color: var(--bt-accent); }
.bt-run-actions {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  opacity: 0;
  transition: opacity 120ms ease;
}
.bt-run-row:hover .bt-run-actions,
.bt-run-actions.has-pin { opacity: 1; }
.bt-mini-act {
  width: 20px;
  height: 20px;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--bt-text-tertiary);
  display: inline-grid;
  place-items: center;
  cursor: pointer;
  padding: 0;
  font-size: 13px;
}
.bt-mini-act svg { width: 11.5px; height: 11.5px; }
.bt-mini-act:hover { background: var(--bt-hover); color: var(--bt-text); }
.bt-mini-act.pinned { color: var(--bt-accent); }
.bt-mini-act.del:hover { color: var(--bt-up); }
.bt-run-bot {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
  padding-left: 20px;
  color: var(--bt-text-secondary);
}

/* Progress Strip (No blinking dots!) */
.bt-progress-strip {
  flex: none;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 14px;
  font-size: 12px;
  color: var(--bt-text-secondary);
  background: var(--bt-surface);
  border-bottom: 1px solid var(--bt-hairline);
}
.bt-progress-strip.err {
  color: var(--bt-up);
  background: var(--bt-up-soft);
}
.bt-prog-track {
  width: 140px;
  height: 3px;
  border-radius: 99px;
  background: var(--bt-track);
  overflow: hidden;
  flex: none;
}
.bt-prog-fill {
  height: 100%;
  border-radius: 99px;
  background: var(--bt-accent);
  transition: width 240ms ease;
}

/* Institutional Quant Tearsheet Header */
.bt-tearsheet-head {
  flex: none;
  background: var(--bt-elevated);
  border-bottom: 1px solid var(--bt-hairline);
  padding: 12px 18px 13px;
  display: flex;
  flex-direction: column;
  gap: 11px;
}
.bt-th-meta {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
}
.bt-th-identity {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  flex: 1 1 320px;
}
.bt-th-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  flex-wrap: wrap;
}
.bt-th-name {
  font-size: 15px;
  font-weight: 650;
  letter-spacing: -0.02em;
  color: var(--bt-text);
  line-height: 1.25;
}
.bt-th-mode-pill {
  display: inline-flex;
  align-items: center;
  height: 20px;
  padding: 0 7px;
  border-radius: 999px;
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.01em;
  color: var(--bt-accent);
  background: color-mix(in srgb, var(--bt-accent) 10%, transparent);
  white-space: nowrap;
}
.bt-th-chips {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.bt-th-chip {
  display: inline-flex;
  align-items: center;
  height: 21px;
  padding: 0 7px;
  border-radius: 5px;
  font-size: 11px;
  color: var(--bt-text-secondary);
  background: var(--bt-surface);
  border: 1px solid var(--bt-hairline);
  white-space: nowrap;
}
.bt-th-chip.is-date {
  color: var(--bt-text);
  font-weight: 500;
}
.bt-th-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: none;
  margin-left: auto;
  padding-top: 1px;
}
.bt-th-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 29px;
  padding: 0 10px;
  border-radius: 7px;
  border: 1px solid var(--bt-hairline);
  background: var(--bt-elevated);
  color: var(--bt-text);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.14s ease, border-color 0.14s ease, color 0.14s ease, transform 0.1s ease;
}
.bt-th-btn:hover {
  background: var(--bt-surface);
  border-color: color-mix(in srgb, var(--bt-text) 22%, transparent);
}
.bt-th-btn:active { transform: scale(0.98); }
.bt-th-btn-ico {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 13px;
  height: 13px;
}
.bt-th-btn-ico svg { width: 13px; height: 13px; }
.bt-th-btn.is-warn {
  color: #b45309;
  border-color: rgba(217, 119, 6, 0.32);
  background: rgba(245, 158, 11, 0.08);
}
.bt-th-btn.is-warn:hover {
  background: rgba(245, 158, 11, 0.14);
}
html[data-theme="dark"] .bt-shell .bt-th-btn.is-warn {
  color: #fbbf24;
  border-color: rgba(251, 191, 36, 0.3);
  background: rgba(251, 191, 36, 0.1);
}
.bt-th-btn.is-ai {
  color: var(--bt-accent);
  border-color: color-mix(in srgb, var(--bt-accent) 34%, transparent);
  background: color-mix(in srgb, var(--bt-accent) 10%, transparent);
  font-weight: 600;
}
.bt-th-btn.is-ai:hover {
  background: color-mix(in srgb, var(--bt-accent) 17%, transparent);
  border-color: color-mix(in srgb, var(--bt-accent) 52%, transparent);
}

.bt-kpi-strip {
  display: grid;
  grid-template-columns: repeat(8, minmax(0, 1fr));
  gap: 12px;
  padding-top: 10px;
  border-top: 1px solid var(--bt-hairline);
}
@media (max-width: 1280px) {
  .bt-kpi-strip { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px 12px; }
}
.bt-kpi-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  padding-right: 8px;
  border-right: 1px solid var(--bt-hairline);
}
.bt-kpi-item:last-child { border-right: 0; padding-right: 0; }
.bt-kpi-lbl {
  font-size: 11px;
  color: var(--bt-text-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.bt-kpi-val {
  font-size: 15px;
  font-weight: 600;
  letter-spacing: -0.015em;
  line-height: 1.25;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Canvas Toolbar & Body */
.bt-canvas-panel {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--bt-elevated);
}
.bt-canvas-bar {
  flex: none;
  min-height: 36px;
  padding: 4px 14px;
  border-bottom: 1px solid var(--bt-hairline);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}
.bt-canvas-tools {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.bt-canvas-stage {
  flex: 1;
  min-height: 0;
  display: flex;
  overflow: hidden;
  position: relative;
}
.bt-canvas-main {
  flex: 1;
  min-width: 0;
  min-height: 0;
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* Split Code Workbench (Side-by-Side with Chart) */
.bt-code-pane {
  width: 44%;
  min-width: 300px;
  max-width: 620px;
  border-right: 1px solid var(--bt-hairline);
  background: var(--bt-surface);
  display: flex;
  flex-direction: column;
  min-height: 0;
}
.bt-code-bar {
  flex: none;
  padding: 6px 10px;
  border-bottom: 1px solid var(--bt-hairline);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  flex-wrap: wrap;
}
.bt-code-InputWrap {
  flex: 1;
  min-height: 0;
  display: flex;
  overflow: hidden;
  background: var(--bt-elevated);
}
.bt-code-gutter {
  flex: none;
  width: 34px;
  padding: 10px 6px 10px 0;
  text-align: right;
  font-size: 11.5px;
  line-height: 1.6;
  color: var(--bt-text-tertiary);
  background: var(--bt-surface);
  border-right: 1px solid var(--bt-hairline);
  user-select: none;
  overflow: hidden;
}
.bt-code-area {
  flex: 1;
  min-width: 0;
  height: 100%;
  border: 0;
  outline: none;
  resize: none;
  padding: 10px 12px;
  font-size: 12px;
  line-height: 1.6;
  background: transparent;
  color: var(--bt-text);
  white-space: pre;
  overflow: auto;
  tab-size: 4;
}

/* K-line Multi-Pane Replay */
.bt-kline-wrap {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.bt-kline-head {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 0 4px 2px;
  font-size: 11.5px;
  color: var(--bt-text-secondary);
}
.bt-kline-legend {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
.bt-kl-sym { font-weight: 600; color: var(--bt-text); }
.bt-kl-item { display: inline-flex; align-items: center; gap: 5px; }
.bt-kl-swatch { width: 10px; height: 2px; border-radius: 1px; display: inline-block; }
.bt-kline-canvas { flex: 1; min-height: 0; width: 100%; }
.bt-kline-sub {
  flex: none;
  height: 108px;
  width: 100%;
  border-top: 1px solid var(--bt-hairline);
  position: relative;
}
.bt-kline-sub-lbl {
  position: absolute;
  top: 4px;
  left: 8px;
  z-index: 3;
  font-size: 10.5px;
  color: var(--bt-text-secondary);
  pointer-events: none;
}

/* Risk & Attribution Grid */
.bt-grid-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 2px;
}
.bt-card-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}
@media (max-width: 1100px) {
  .bt-card-grid { grid-template-columns: 1fr; }
}
.bt-card {
  background: var(--bt-grouped);
  border: 1px solid var(--bt-hairline);
  border-radius: 9px;
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  height: 256px;
  overflow: hidden;
}
.bt-card.tall { height: 280px; }
.bt-card-head {
  flex: none;
  height: 32px;
  padding: 0 12px;
  border-bottom: 1px solid var(--bt-hairline);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
  font-weight: 600;
  color: var(--bt-text);
}
.bt-card-body {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.bt-scroll { overflow: auto !important; }

/* Sweep Toolbar */
.bt-sweep-wrap {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.bt-sweep-cfg {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding: 7px 12px;
  border-radius: 8px;
  background: var(--bt-surface);
  border: 1px solid var(--bt-hairline);
  font-size: 11.5px;
}
.bt-sweep-axis {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.bt-num-mini {
  width: 52px;
  height: 24px;
  padding: 0 6px;
  border-radius: 5px;
  border: 1px solid var(--bt-hairline-strong);
  background: var(--bt-elevated);
  color: var(--bt-text);
  font-size: 11.5px;
  text-align: right;
  outline: none;
}
.bt-num-mini:focus { border-color: var(--bt-accent); }

/* Bottom Dock */
.bt-dock {
  flex: none;
  background: var(--bt-elevated);
  display: flex;
  flex-direction: column;
  min-height: 0;
}
.bt-dock-tabs {
  display: inline-flex;
  align-items: center;
  gap: 2px;
}
.bt-tab-btn {
  border: 0;
  background: transparent;
  color: var(--bt-text-secondary);
  font-size: 12px;
  font-weight: 500;
  padding: 5px 10px;
  border-radius: 6px;
  cursor: pointer;
  white-space: nowrap;
  transition: color 140ms ease, background-color 140ms ease;
}
.bt-tab-btn:hover { color: var(--bt-text); background: var(--bt-hover); }
.bt-tab-btn.on {
  color: var(--bt-text);
  font-weight: 600;
  background: var(--bt-track);
}
.bt-dock-body {
  flex: 1;
  min-height: 0;
  overflow: auto;
}

/* ==================== Apple macOS Inset Grouped Inspector (Right Rail) ==================== */
.bt-inspector-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 10px 11px 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.bt-inspector-sec {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.bt-sec-label {
  font-size: 11px;
  font-weight: 600;
  color: var(--bt-text-secondary);
  padding: 0 4px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.bt-inset-group {
  background: var(--bt-grouped);
  border: 1px solid var(--bt-hairline);
  border-radius: 9px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.bt-form-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-height: 34px;
  padding: 5px 10px;
  position: relative;
}
.bt-form-row + .bt-form-row::before {
  content: "";
  position: absolute;
  top: 0;
  left: 10px;
  right: 0;
  height: 1px;
  background: var(--bt-hairline);
}
.bt-form-row.col {
  flex-direction: column;
  align-items: stretch;
  gap: 6px;
  padding: 8px 10px;
}
.bt-row-lbl {
  font-size: 12px;
  color: var(--bt-text);
  white-space: nowrap;
  flex: none;
}
.bt-row-ctrl {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 4px;
}
.bt-date-native {
  width: 124px;
  height: 25px;
  padding: 0 6px;
  font-size: 11.5px;
  border-radius: 6px;
  border: 1px solid var(--bt-hairline-strong);
  background: var(--bt-surface);
  color: var(--bt-text);
  outline: none;
}
.bt-date-native:focus { border-color: var(--bt-accent); }

/* Presets 2x2 Minimal Grid */
.bt-preset-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
}
.bt-preset-btn {
  height: 30px;
  padding: 0 9px;
  border-radius: 7px;
  border: 1px solid var(--bt-hairline);
  background: var(--bt-grouped);
  color: var(--bt-text);
  font-size: 11.5px;
  font-weight: 500;
  text-align: left;
  cursor: pointer;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition: background-color 140ms ease, border-color 140ms ease, transform var(--aui-spring-press);
}
.bt-preset-btn:hover {
  border-color: var(--bt-hairline-strong);
  background: var(--bt-hover);
}

.bt-chip-strip {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}
.bt-chip-btn {
  border: 0;
  background: var(--bt-track);
  color: var(--bt-text-secondary);
  font-size: 11px;
  padding: 3px 7px;
  border-radius: 5px;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 120ms ease, color 120ms ease;
}
.bt-chip-btn:hover { color: var(--bt-text); }
.bt-chip-btn.on {
  background: var(--bt-selected);
  color: var(--bt-accent);
  font-weight: 600;
}

.bt-inspector-foot {
  flex: none;
  padding: 10px 11px;
  border-top: 1px solid var(--bt-hairline);
  background: var(--bt-elevated);
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.bt-dirty-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11px;
  color: var(--bt-text-secondary);
  padding: 0 2px;
}

/* Metrics Inspector Key-Value List */
.bt-kv-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 10px;
  font-size: 12px;
  position: relative;
}
.bt-kv-row + .bt-kv-row::before {
  content: "";
  position: absolute;
  top: 0;
  left: 10px;
  right: 0;
  height: 1px;
  background: var(--bt-hairline);
}
.bt-kv-row span { color: var(--bt-text-secondary); }
.bt-kv-row b { font-weight: 600; }

/* ==================== Clean High-Density Financial Tables ==================== */
.bt-tbl {
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;
}
.bt-tbl th {
  position: sticky;
  top: 0;
  z-index: 2;
  background: var(--bt-elevated);
  text-align: left;
  font-size: 11px;
  font-weight: 500;
  color: var(--bt-text-secondary);
  padding: 6px 10px;
  border-bottom: 1px solid var(--bt-hairline-strong);
  white-space: nowrap;
  user-select: none;
}
.bt-tbl th.num, .bt-tbl td.num { text-align: right; }
.bt-tbl th.sortable { cursor: pointer; }
.bt-tbl th.sortable:hover { color: var(--bt-text); }
.bt-tbl td {
  padding: 6px 10px;
  border-bottom: 1px solid var(--bt-hairline);
  white-space: nowrap;
  color: var(--bt-text);
}
.bt-tbl tbody tr:hover td { background: var(--bt-hover); }
.bt-tbl tbody tr.on td { background: var(--bt-selected); }
.bt-tbl tbody tr.clickable { cursor: pointer; }
.bt-mheat th, .bt-mheat td { text-align: center; padding: 5px 4px; font-size: 11px; }

/* ==================== Mode 2: Factor Lab (Master-Detail Left-Right Split) ==================== */
.bt-factor-ide {
  flex: 1;
  min-height: 0;
  display: flex;
  overflow: hidden;
  background: var(--bt-elevated);
}
.bt-fac-left {
  flex: none;
  display: flex;
  flex-direction: column;
  min-width: 340px;
  min-height: 0;
  overflow: hidden;
  background: var(--bt-elevated);
}
.bt-fac-right {
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--bt-surface);
}
.bt-fac-filterbar {
  flex: none;
  padding: 7px 10px;
  border-bottom: 1px solid var(--bt-hairline);
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.bt-fac-table-wrap {
  flex: 1;
  min-height: 0;
  overflow: auto;
}
.bt-formula-studio {
  flex: none;
  border-top: 1px solid var(--bt-hairline-strong);
  background: var(--bt-surface);
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.bt-formula-studio.collapsed {
  padding: 0;
  gap: 0;
}
.bt-formula-toggle-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 7px 10px;
  cursor: pointer;
  user-select: none;
  transition: background 0.14s ease;
}
.bt-formula-studio:not(.collapsed) .bt-formula-toggle-bar {
  padding: 0 0 4px 0;
}
.bt-formula-studio.collapsed .bt-formula-toggle-bar:hover {
  background: var(--bt-hover);
}
.bt-dock-collapsed {
  flex: none;
  height: 30px;
  padding: 0 12px;
  border-top: 1px solid var(--bt-hairline);
  background: var(--bt-elevated);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.bt-dock-collapsed-tabs {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  overflow-x: auto;
  scrollbar-width: none;
}
.bt-dock-mini-btn {
  border: 0;
  background: transparent;
  color: var(--bt-text-secondary);
  font-size: 11.5px;
  font-weight: 500;
  padding: 2px 0;
  cursor: pointer;
  white-space: nowrap;
  transition: color 0.14s ease;
}
.bt-dock-mini-btn:hover {
  color: var(--bt-text);
}
.bt-inspector-runs {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.bt-formula-input {
  width: 100%;
  min-height: 50px;
  max-height: 110px;
  padding: 6px 8px;
  border-radius: 7px;
  border: 1px solid var(--bt-hairline-strong);
  background: var(--bt-elevated);
  color: var(--bt-text);
  font-size: 12px;
  line-height: 1.45;
  resize: vertical;
  outline: none;
}
.bt-formula-input:focus { border-color: var(--bt-accent); }
.bt-basket-dock {
  flex: none;
  padding: 7px 10px;
  border-top: 1px solid var(--bt-hairline);
  background: var(--bt-selected);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
}

.bt-fac-detail-head {
  flex: none;
  background: var(--bt-elevated);
  border-bottom: 1px solid var(--bt-hairline);
  padding: 9px 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.bt-fac-kpi-strip {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 10px;
}
.bt-fac-canvas {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 10px 12px;
}

/* ==================== Mode 3: Data Warehouse & Engine ==================== */
.bt-ware-shell {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--bt-surface);
}
.bt-ware-metrics {
  flex: none;
  background: var(--bt-elevated);
  border-bottom: 1px solid var(--bt-hairline);
  padding: 10px 16px;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}
.bt-env-badges {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 2px;
}
.bt-env-dot {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11.5px;
  font-weight: 500;
  color: var(--bt-text-secondary);
}
.bt-env-dot::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--bt-text-muted);
  opacity: 0.45;
}
.bt-env-dot.ok {
  color: var(--bt-text);
}
.bt-env-dot.ok::before {
  background: #16a34a;
  opacity: 1;
}
.bt-ware-body {
  flex: 1;
  min-height: 0;
  display: flex;
  gap: 12px;
  padding: 12px;
  overflow: hidden;
}
.bt-ware-left {
  width: 356px;
  flex: none;
  display: flex;
  flex-direction: column;
  min-height: 0;
  overflow: hidden;
  box-sizing: border-box;
}
.bt-ware-left-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-right: 4px;
  padding-bottom: 10px;
}
.bt-ware-foot {
  flex: none;
  padding-top: 10px;
  border-top: 1px solid var(--bt-hairline);
  background: var(--bt-surface);
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.bt-ware-foot-sub {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}
.bt-ware-foot-prog {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.bt-mkt-stack {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.bt-mkt-card {
  background: var(--bt-grouped);
  border: 1px solid var(--bt-hairline);
  border-radius: 10px;
  overflow: hidden;
  transition: border-color 140ms ease, opacity 140ms ease;
}
.bt-mkt-card.on {
  border-color: var(--bt-hairline-strong);
}
.bt-mkt-card.off {
  opacity: 0.72;
}
.bt-mkt-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 11px;
  cursor: pointer;
  user-select: none;
}
.bt-mkt-head:hover {
  background: var(--bt-hover);
}
.bt-mkt-title-wrap {
  display: flex;
  align-items: baseline;
  gap: 6px;
  min-width: 0;
}
.bt-mkt-title {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--bt-text);
  white-space: nowrap;
}
.bt-mkt-sub {
  font-size: 11px;
  color: var(--bt-text-tertiary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.bt-mkt-body {
  border-top: 1px solid var(--bt-hairline);
  background: var(--bt-surface);
  padding: 8px 11px 9px;
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.bt-mkt-subrow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.bt-mkt-sublbl {
  font-size: 11px;
  color: var(--bt-text-secondary);
  white-space: nowrap;
  flex: none;
}
.bt-pill-row {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
.bt-pill-chk {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 24px;
  padding: 0 8px;
  border-radius: 6px;
  border: 1px solid var(--bt-hairline-strong);
  background: var(--bt-elevated);
  color: var(--bt-text-secondary);
  font-size: 11.5px;
  cursor: pointer;
  user-select: none;
  transition: background-color 120ms ease, border-color 120ms ease, color 120ms ease;
}
.bt-pill-chk:hover {
  background: var(--bt-hover);
  color: var(--bt-text);
}
.bt-pill-chk.on {
  border-color: rgba(0, 122, 255, 0.45);
  background: var(--bt-selected);
  color: var(--bt-accent);
  font-weight: 500;
}
.bt-ware-right {
  flex: 1;
  min-width: 0;
  min-height: 0;
  background: var(--bt-grouped);
  border: 1px solid var(--bt-hairline);
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.bt-autosync-cards {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px 10px 10px;
}
.bt-autosync-card {
  padding: 8px 10px;
  border-radius: 7px;
  border: 1px solid var(--bt-hairline);
  background: var(--bt-surface);
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.bt-autosync-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.bt-autosync-mkt {
  font-size: 12px;
  font-weight: 600;
  color: var(--bt-text);
}
.bt-autosync-time {
  width: 88px;
  height: 24px;
  font-size: 11.5px;
}
.bt-autosync-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 5px;
  border-top: 1px solid var(--bt-hairline);
}
.bt-autosync-k {
  font-size: 11px;
  color: var(--bt-text-secondary);
}
.bt-autosync-v {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--bt-text);
}
.bt-cov-bar {
  width: 52px;
  height: 4px;
  border-radius: 99px;
  background: var(--bt-track);
  overflow: hidden;
  display: inline-block;
  vertical-align: middle;
  margin-right: 6px;
}
.bt-cov-fill {
  height: 100%;
  border-radius: 99px;
  background: var(--bt-accent);
}

/* Empty State (Quiet, Minimal) */
.bt-empty {
  margin: auto;
  text-align: center;
  padding: 28px 16px;
  color: var(--bt-text-tertiary);
  font-size: 12.5px;
}
.bt-chk {
  width: 14px;
  height: 14px;
  margin: 0;
  accent-color: var(--bt-accent);
  cursor: pointer;
  flex: none;
}
.bt-log-box {
  padding: 8px 14px;
  font-size: 11.5px;
  line-height: 1.65;
  color: var(--bt-text-secondary);
}
.bt-log-line {
  padding: 2px 0;
  border-bottom: 1px solid var(--bt-hairline);
  word-break: break-all;
}
.bt-shell button:focus-visible,
.bt-shell input:focus-visible,
.bt-shell select:focus-visible,
.bt-shell textarea:focus-visible {
  outline: 2px solid var(--bt-accent);
  outline-offset: 1px;
}
@media (max-width: 1120px) {
  .bt-ware-body {
    flex-direction: column;
  }
  .bt-ware-left {
    width: 100%;
    max-width: none;
    border-right: none;
    border-bottom: 1px solid var(--bt-hairline);
  }
  .bt-fac-kpi-strip {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .bt-fac-left {
    min-width: 260px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .bt-shell * {
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
  }
}
`

let _injected = false
export function ensureQuantStyles() {
  if (_injected || typeof document === 'undefined') return
  let el = document.getElementById('o2-quant-styles')
  if (!el) {
    el = document.createElement('style')
    el.id = 'o2-quant-styles'
    document.head.appendChild(el)
  }
  el.textContent = QUANT_CSS
  _injected = true
}
