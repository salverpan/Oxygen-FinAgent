import{g as $a,h as Ws}from"./chunk-7U645OKZ.js";import{a as za,b as Ea}from"./chunk-RQAPBMUR.js";import{a as Si}from"./chunk-DITOOFPQ.js";import{Aa as ma,Ba as Bs,Ca as ya,Da as ga,Ea as no,Fa as As,Ga as Ns,Ha as va,Ia as oo,Ja as xa,Ka as wa,La as ka,Ma,Na as Sa,Oa as Os,Pa as _a,Qa as Ca,Ra as La,Sa as Ta,Ta as Ra,ea as ia,fa as io,ga as si,ia as pt,ka as ie,la as ni,ma as sa,na,oa,pa as ra,qa as la,ra as aa,sa as ca,ta as ha,ua,va as da,wa as pa,xa as fa,ya as so,za as ba}from"./chunk-AQBQW2AU.js";import{c as ii,d as Mt,e as N}from"./chunk-ZITNLKUY.js";import"./chunk-EXQGGBMY.js";import"./chunk-RK6KSCUE.js";import"./chunk-GPN5HTE5.js";import"./chunk-XTUKR2XR.js";import{E as qt,J as ta,K as ea,M as rs,P as ls,j as ee,ka as U,n as Xl,p as q,q as ei,x as We}from"./chunk-FQOBZPHV.js";import"./chunk-VC46IEJQ.js";var hp=`
/* ============================================================================
 * O2 Quantitative Lab \u2014 Apple Human Interface Guidelines (Clarity \xB7 Deference \xB7 Depth)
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
`,Fa=!1;function Ia(){if(Fa||typeof document>"u")return;let s=document.getElementById("o2-quant-styles");s||(s=document.createElement("style"),s.id="o2-quant-styles",document.head.appendChild(s)),s.textContent=hp,Fa=!0}function xe(s){return String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Pa(s,t,e,i,n){let o=(s||[]).map(b=>Number(b)).filter(b=>Number.isFinite(b));if(o.length<2)return"";let r=Math.min(...o),a=Math.max(...o)-r||1,c=10,h=t-c*2,u=e-c*2,p=o.map((b,m)=>{let y=(c+m/(o.length-1)*h).toFixed(1),g=(c+(1-(b-r)/a)*u).toFixed(1);return`${y},${g}`}).join(" "),f=`${c},${e-c} ${p} ${t-c},${e-c}`;return`
    <svg viewBox="0 0 ${t} ${e}" style="width:100%;height:${e}px;display:block">
      ${n?`<polygon points="${f}" fill="${n}" />`:""}
      <polyline points="${p}" fill="none" stroke="${i}" stroke-width="1.8" stroke-linejoin="round" />
    </svg>
  `}function Ba(s,t="cn"){if(!s||!s.result||!s.result.kpis)return;let e=s.result,i=e.kpis,n=e.meta||{},o=e.series&&e.series.dates||[],r=t==="cn"?"#d92d20":"#0f9d58",l=t==="cn"?"#0f9d58":"#d92d20",a=x=>Number(x)>0?r:Number(x)<0?l:"#1d1d1f",c=(x,w="%")=>x==null?"-":`${Number(x)>0?"+":""}${Number(x).toFixed(2)}${w}`,h=Pa(e.series&&e.series.nav,880,210,"#007aff","rgba(0,122,255,0.10)"),u=Pa(e.series&&e.series.drawdown,880,110,l,"rgba(217,45,32,0.08)"),d=(e.monthly_returns||[]).map(x=>`
    <tr>
      <td><b>${x.year}</b></td>
      ${(x.months||[]).map(w=>`<td style="color:${w==null?"#86868b":a(w)}">${w==null?"-":w.toFixed(1)}</td>`).join("")}
      <td style="color:${a(x.ytd)};font-weight:600">${c(x.ytd,"%")}</td>
    </tr>
  `).join(""),p=(e.trades||[]).slice(-80).reverse().map(x=>`
    <tr>
      <td>${xe(x.name)} <span style="color:#86868b">${xe(x.symbol)}</span></td>
      <td>${xe(x.entry_date)}</td>
      <td>${xe(x.exit_date)}</td>
      <td class="r">${x.entry_price}</td>
      <td class="r">${x.exit_price}</td>
      <td class="r" style="color:${a(x.pnl)}">${c(x.pnl,"")}</td>
      <td class="r" style="color:${a(x.return_pct)};font-weight:600">${c(x.return_pct,"%")}</td>
      <td class="r">${x.holding_days}d</td>
    </tr>
  `).join(""),f=ii.lang!=="zh",b=f?["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"].map(x=>`<th>${x}</th>`).join(""):Array.from({length:12},(x,w)=>`<th>${w+1}\u6708</th>`).join(""),m=`<!DOCTYPE html>
<html lang="${f?"en":"zh-CN"}">
<head>
<meta charset="utf-8" />
<title>${xe(n.strategy_label||s.title)}</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, "Inter", "PingFang SC", "Microsoft YaHei", sans-serif; background:#f5f5f7; color:#1d1d1f; margin:0; padding:32px 20px; font-variant-numeric: tabular-nums; }
  .wrap { max-width: 960px; margin: 0 auto; display: flex; flex-direction: column; gap: 16px; }
  .card { background: #fff; border-radius: 12px; border: 1px solid rgba(0,0,0,0.08); padding: 18px 20px; }
  h1 { font-size: 20px; margin: 0 0 4px; font-weight: 600; }
  .sub { font-size: 12.5px; color: #6e6e73; }
  .kpis { display: grid; grid-template-columns: repeat(6, 1fr); gap: 12px; margin-top: 14px; padding-top: 14px; border-top: 1px solid rgba(0,0,0,0.07); }
  .kpi span { font-size: 11px; color: #6e6e73; display: block; }
  .kpi b { font-size: 17px; font-weight: 600; }
  h2 { font-size: 13.5px; margin: 0 0 10px; font-weight: 600; color: #1d1d1f; }
  table { width: 100%; border-collapse: collapse; font-size: 12px; }
  th { text-align: left; color: #6e6e73; font-weight: 500; padding: 6px 8px; border-bottom: 1px solid rgba(0,0,0,0.1); }
  td { padding: 6px 8px; border-bottom: 1px solid rgba(0,0,0,0.06); }
  .r { text-align: right; }
</style>
</head>
<body>
<div class="wrap">
  <div class="card">
    <h1>${xe(n.strategy_label||s.title)}</h1>
    <div class="sub">${xe(o[0]||"")} ~ ${xe(o[o.length-1]||"")} \xB7 ${o.length} ${f?"Trading Days":"\u4EA4\u6613\u65E5"} \xB7 ${f?"Benchmark":"\u57FA\u51C6"} ${xe(n.benchmark||"-")} \xB7 ${xe(e.engine||"")}</div>
    <div class="kpis">
      <div class="kpi"><span>${f?"Total Return":"\u7D2F\u8BA1\u6536\u76CA"}</span><b style="color:${a(i.total_return)}">${c(i.total_return)}</b></div>
      <div class="kpi"><span>${f?"Annual Return":"\u5E74\u5316\u6536\u76CA"}</span><b style="color:${a(i.annual_return)}">${c(i.annual_return)}</b></div>
      <div class="kpi"><span>${f?"Excess Annual":"\u8D85\u989D\u5E74\u5316"}</span><b style="color:${a(i.excess_annual)}">${c(i.excess_annual)}</b></div>
      <div class="kpi"><span>${f?"Sharpe Ratio":"\u590F\u666E\u6BD4\u7387"}</span><b>${i.sharpe}</b></div>
      <div class="kpi"><span>${f?"Max Drawdown":"\u6700\u5927\u56DE\u64A4"}</span><b style="color:${l}">${i.max_drawdown}%</b></div>
      <div class="kpi"><span>${f?"Win Rate / PF":"\u80DC\u7387 / \u76C8\u4E8F\u6BD4"}</span><b>${i.win_rate}% / ${i.profit_factor}</b></div>
    </div>
  </div>
  <div class="card">
    <h2>${f?"Strategy Equity Curve":"\u7B56\u7565\u51C0\u503C"}</h2>
    ${h}
    <h2 style="margin-top:12px">${f?"Underwater Drawdown":"\u6C34\u4E0B\u56DE\u64A4"}</h2>
    ${u}
  </div>
  <div class="card">
    <h2>${f?"Monthly Returns %":"\u6708\u5EA6\u6536\u76CA %"}</h2>
    <table>
      <thead><tr><th>${f?"Year":"\u5E74\u4EFD"}</th>${b}<th>${f?"YTD":"\u5168\u5E74"}</th></tr></thead>
      <tbody>${d}</tbody>
    </table>
  </div>
  <div class="card">
    <h2>${f?"Recent Trades":"\u8FD1\u671F\u6210\u4EA4\u660E\u7EC6"}</h2>
    <table>
      <thead><tr><th>${f?"Symbol":"\u6807\u7684"}</th><th>${f?"Entry":"\u4E70\u5165\u65E5"}</th><th>${f?"Exit":"\u5356\u51FA\u65E5"}</th><th class="r">${f?"Entry Px":"\u4E70\u4EF7"}</th><th class="r">${f?"Exit Px":"\u5356\u4EF7"}</th><th class="r">${f?"PnL":"\u76C8\u4E8F"}</th><th class="r">${f?"Return":"\u6536\u76CA\u7387"}</th><th class="r">${f?"Hold":"\u6301\u4ED3"}</th></tr></thead>
      <tbody>${p}</tbody>
    </table>
  </div>
</div>
</body>
</html>`,y=new Blob([m],{type:"text/html;charset=utf-8"}),g=URL.createObjectURL(y),v=document.createElement("a");v.href=g,v.download=`tearsheet-${(n.symbol||n.universe||"backtest").replace(/[^a-zA-Z0-9._-]/g,"_")}-${o[o.length-1]||"report"}.html`,document.body.appendChild(v),v.click(),document.body.removeChild(v),setTimeout(()=>URL.revokeObjectURL(g),1500)}function ut(s){var t=s.width,e=s.height;if(t<0)throw new Error("Negative width is not allowed for Size");if(e<0)throw new Error("Negative height is not allowed for Size");return{width:t,height:e}}function we(s,t){return s.width===t.width&&s.height===t.height}var up=function(){function s(t){var e=this;this._resolutionListener=function(){return e._onResolutionChanged()},this._resolutionMediaQueryList=null,this._observers=[],this._window=t,this._installResolutionListener()}return s.prototype.dispose=function(){this._uninstallResolutionListener(),this._window=null},Object.defineProperty(s.prototype,"value",{get:function(){return this._window.devicePixelRatio},enumerable:!1,configurable:!0}),s.prototype.subscribe=function(t){var e=this,i={next:t};return this._observers.push(i),{unsubscribe:function(){e._observers=e._observers.filter(function(n){return n!==i})}}},s.prototype._installResolutionListener=function(){if(this._resolutionMediaQueryList!==null)throw new Error("Resolution listener is already installed");var t=this._window.devicePixelRatio;this._resolutionMediaQueryList=this._window.matchMedia("all and (resolution: ".concat(t,"dppx)")),this._resolutionMediaQueryList.addListener(this._resolutionListener)},s.prototype._uninstallResolutionListener=function(){this._resolutionMediaQueryList!==null&&(this._resolutionMediaQueryList.removeListener(this._resolutionListener),this._resolutionMediaQueryList=null)},s.prototype._reinstallResolutionListener=function(){this._uninstallResolutionListener(),this._installResolutionListener()},s.prototype._onResolutionChanged=function(){var t=this;this._observers.forEach(function(e){return e.next(t._window.devicePixelRatio)}),this._reinstallResolutionListener()},s}();function Aa(s){return new up(s)}var dp=function(){function s(t,e,i){var n;this._canvasElement=null,this._bitmapSizeChangedListeners=[],this._suggestedBitmapSize=null,this._suggestedBitmapSizeChangedListeners=[],this._devicePixelRatioObservable=null,this._canvasElementResizeObserver=null,this._canvasElement=t,this._canvasElementClientSize=ut({width:this._canvasElement.clientWidth,height:this._canvasElement.clientHeight}),this._transformBitmapSize=e??function(o){return o},this._allowResizeObserver=(n=i?.allowResizeObserver)!==null&&n!==void 0?n:!0,this._chooseAndInitObserver()}return s.prototype.dispose=function(){var t,e;if(this._canvasElement===null)throw new Error("Object is disposed");(t=this._canvasElementResizeObserver)===null||t===void 0||t.disconnect(),this._canvasElementResizeObserver=null,(e=this._devicePixelRatioObservable)===null||e===void 0||e.dispose(),this._devicePixelRatioObservable=null,this._suggestedBitmapSizeChangedListeners.length=0,this._bitmapSizeChangedListeners.length=0,this._canvasElement=null},Object.defineProperty(s.prototype,"canvasElement",{get:function(){if(this._canvasElement===null)throw new Error("Object is disposed");return this._canvasElement},enumerable:!1,configurable:!0}),Object.defineProperty(s.prototype,"canvasElementClientSize",{get:function(){return this._canvasElementClientSize},enumerable:!1,configurable:!0}),Object.defineProperty(s.prototype,"bitmapSize",{get:function(){return ut({width:this.canvasElement.width,height:this.canvasElement.height})},enumerable:!1,configurable:!0}),s.prototype.resizeCanvasElement=function(t){this._canvasElementClientSize=ut(t),this.canvasElement.style.width="".concat(this._canvasElementClientSize.width,"px"),this.canvasElement.style.height="".concat(this._canvasElementClientSize.height,"px"),this._invalidateBitmapSize()},s.prototype.subscribeBitmapSizeChanged=function(t){this._bitmapSizeChangedListeners.push(t)},s.prototype.unsubscribeBitmapSizeChanged=function(t){this._bitmapSizeChangedListeners=this._bitmapSizeChangedListeners.filter(function(e){return e!==t})},Object.defineProperty(s.prototype,"suggestedBitmapSize",{get:function(){return this._suggestedBitmapSize},enumerable:!1,configurable:!0}),s.prototype.subscribeSuggestedBitmapSizeChanged=function(t){this._suggestedBitmapSizeChangedListeners.push(t)},s.prototype.unsubscribeSuggestedBitmapSizeChanged=function(t){this._suggestedBitmapSizeChangedListeners=this._suggestedBitmapSizeChangedListeners.filter(function(e){return e!==t})},s.prototype.applySuggestedBitmapSize=function(){if(this._suggestedBitmapSize!==null){var t=this._suggestedBitmapSize;this._suggestedBitmapSize=null,this._resizeBitmap(t),this._emitSuggestedBitmapSizeChanged(t,this._suggestedBitmapSize)}},s.prototype._resizeBitmap=function(t){var e=this.bitmapSize;we(e,t)||(this.canvasElement.width=t.width,this.canvasElement.height=t.height,this._emitBitmapSizeChanged(e,t))},s.prototype._emitBitmapSizeChanged=function(t,e){var i=this;this._bitmapSizeChangedListeners.forEach(function(n){return n.call(i,t,e)})},s.prototype._suggestNewBitmapSize=function(t){var e=this._suggestedBitmapSize,i=ut(this._transformBitmapSize(t,this._canvasElementClientSize)),n=we(this.bitmapSize,i)?null:i;e===null&&n===null||e!==null&&n!==null&&we(e,n)||(this._suggestedBitmapSize=n,this._emitSuggestedBitmapSizeChanged(e,n))},s.prototype._emitSuggestedBitmapSizeChanged=function(t,e){var i=this;this._suggestedBitmapSizeChangedListeners.forEach(function(n){return n.call(i,t,e)})},s.prototype._chooseAndInitObserver=function(){var t=this;if(!this._allowResizeObserver){this._initDevicePixelRatioObservable();return}pp().then(function(e){return e?t._initResizeObserver():t._initDevicePixelRatioObservable()})},s.prototype._initDevicePixelRatioObservable=function(){var t=this;if(this._canvasElement!==null){var e=Na(this._canvasElement);if(e===null)throw new Error("No window is associated with the canvas");this._devicePixelRatioObservable=Aa(e),this._devicePixelRatioObservable.subscribe(function(){return t._invalidateBitmapSize()}),this._invalidateBitmapSize()}},s.prototype._invalidateBitmapSize=function(){var t,e;if(this._canvasElement!==null){var i=Na(this._canvasElement);if(i!==null){var n=(e=(t=this._devicePixelRatioObservable)===null||t===void 0?void 0:t.value)!==null&&e!==void 0?e:i.devicePixelRatio,o=this._canvasElement.getClientRects(),r=o[0]!==void 0?fp(o[0],n):ut({width:this._canvasElementClientSize.width*n,height:this._canvasElementClientSize.height*n});this._suggestNewBitmapSize(r)}}},s.prototype._initResizeObserver=function(){var t=this;this._canvasElement!==null&&(this._canvasElementResizeObserver=new ResizeObserver(function(e){var i=e.find(function(r){return r.target===t._canvasElement});if(!(!i||!i.devicePixelContentBoxSize||!i.devicePixelContentBoxSize[0])){var n=i.devicePixelContentBoxSize[0],o=ut({width:n.inlineSize,height:n.blockSize});t._suggestNewBitmapSize(o)}}),this._canvasElementResizeObserver.observe(this._canvasElement,{box:"device-pixel-content-box"}))},s}();function ro(s,t){if(t.type==="device-pixel-content-box")return new dp(s,t.transform,t.options);throw new Error("Unsupported binding target")}function Na(s){return s.ownerDocument.defaultView}function pp(){return new Promise(function(s){var t=new ResizeObserver(function(e){s(e.every(function(i){return"devicePixelContentBoxSize"in i})),t.disconnect()});t.observe(document.body,{box:"device-pixel-content-box"})}).catch(function(){return!1})}function fp(s,t){return ut({width:Math.round(s.left*t+s.width*t)-Math.round(s.left*t),height:Math.round(s.top*t+s.height*t)-Math.round(s.top*t)})}var Oa=function(){function s(t,e,i){if(e.width===0||e.height===0)throw new TypeError("Rendering target could only be created on a media with positive width and height");if(this._mediaSize=e,i.width===0||i.height===0)throw new TypeError("Rendering target could only be created using a bitmap with positive integer width and height");this._bitmapSize=i,this._context=t}return s.prototype.useMediaCoordinateSpace=function(t){try{return this._context.save(),this._context.setTransform(1,0,0,1,0,0),this._context.scale(this._horizontalPixelRatio,this._verticalPixelRatio),t({context:this._context,mediaSize:this._mediaSize})}finally{this._context.restore()}},s.prototype.useBitmapCoordinateSpace=function(t){try{return this._context.save(),this._context.setTransform(1,0,0,1,0,0),t({context:this._context,mediaSize:this._mediaSize,bitmapSize:this._bitmapSize,horizontalPixelRatio:this._horizontalPixelRatio,verticalPixelRatio:this._verticalPixelRatio})}finally{this._context.restore()}},Object.defineProperty(s.prototype,"_horizontalPixelRatio",{get:function(){return this._bitmapSize.width/this._mediaSize.width},enumerable:!1,configurable:!0}),Object.defineProperty(s.prototype,"_verticalPixelRatio",{get:function(){return this._bitmapSize.height/this._mediaSize.height},enumerable:!1,configurable:!0}),s}();function $e(s,t){var e=s.canvasElementClientSize;if(e.width===0||e.height===0)return null;var i=s.bitmapSize;if(i.width===0||i.height===0)return null;var n=s.canvasElement.getContext("2d",t);return n===null?null:new Oa(n,e,i)}var Ec={title:"",visible:!0,hitTestTolerance:3,lastValueVisible:!0,priceLineVisible:!0,priceLineSource:0,priceLineWidth:1,priceLineColor:"",priceLineStyle:2,baseLineVisible:!0,baseLineWidth:1,baseLineColor:"#B2B5BE",baseLineStyle:0,priceFormat:{type:"price",precision:2,minMove:.01}},Wa,Da;function ri(s,t){let e=function(i,n){switch(i){case 0:default:return[];case 1:return[n,n];case 2:return[2*n,2*n];case 3:return[6*n,6*n];case 4:return[n,4*n]}}(t,s.lineWidth);return s.setLineDash(e),e}function $c(s,t,e,i){s.beginPath();let n=s.lineWidth%2?.5:0;s.moveTo(e,t+n),s.lineTo(i,t+n),s.stroke()}function Pt(s,t){if(!s)throw new Error("Assertion failed"+(t?": "+t:""))}function Ht(s){if(s===void 0)throw new Error("Value is undefined");return s}function F(s){if(s===null)throw new Error("Value is null");return s}function qe(s){return F(Ht(s))}(function(s){s[s.Simple=0]="Simple",s[s.WithSteps=1]="WithSteps",s[s.Curved=2]="Curved"})(Wa||(Wa={})),function(s){s[s.Solid=0]="Solid",s[s.Dotted=1]="Dotted",s[s.Dashed=2]="Dashed",s[s.LargeDashed=3]="LargeDashed",s[s.SparseDotted=4]="SparseDotted"}(Da||(Da={}));var gt=class{constructor(){this.t=[]}i(t,e,i){let n={h:t,l:e,o:i===!0};this.t.push(n)}_(t){let e=this.t.findIndex(i=>t===i.h);e>-1&&this.t.splice(e,1)}u(t){this.t=this.t.filter(e=>e.l!==t)}p(t,e,i){let n=[...this.t];this.t=this.t.filter(o=>!o.o),n.forEach(o=>o.h(t,e,i))}v(){return this.t.length>0}m(){this.t=[]}};function Yt(s,...t){for(let e of t)for(let i in e)e[i]!==void 0&&Object.prototype.hasOwnProperty.call(e,i)&&!["__proto__","constructor","prototype"].includes(i)&&(typeof e[i]!="object"||e[i]===null||s[i]===void 0||Array.isArray(e[i])?s[i]=e[i]:Yt(s[i],e[i]));return s}function li(s){return typeof s=="number"&&isFinite(s)}function ms(s){return typeof s=="number"&&s%1==0}function Ms(s){return typeof s=="string"}function Ds(s){return typeof s=="boolean"}function Fe(s){let t=s;if(!t||typeof t!="object")return t;let e,i,n;for(i in e=Array.isArray(t)?[]:{},t)Object.prototype.hasOwnProperty.call(t,i)&&(n=t[i],e[i]=n&&typeof n=="object"?Fe(n):n);return e}function qa(s){return s!==null}function ys(s){return s===null?void 0:s}var Fc="-apple-system, BlinkMacSystemFont, 'Trebuchet MS', Roboto, Ubuntu, sans-serif";function gs(s,t,e){return t===void 0&&(t=Fc),`${e=e!==void 0?`${e} `:""}${s}px ${t}`}var Mo=class{constructor(t){this.M={S:1,C:5,P:NaN,k:"",T:"",R:"",D:"",I:0,V:0,B:0,A:0,L:0},this.O=t}N(){let t=this.M,e=this.F(),i=this.W();return t.P===e&&t.T===i||(t.P=e,t.T=i,t.k=gs(e,i),t.A=2.5/12*e,t.I=t.A,t.V=e/12*t.C,t.B=e/12*t.C,t.L=0),t.R=this.H(),t.D=this.U(),this.M}H(){return this.O.N().layout.textColor}U(){return this.O.$()}F(){return this.O.N().layout.fontSize}W(){return this.O.N().layout.fontFamily}};function lo(s){return s<0?0:s>255?255:Math.round(s)||0}function Va(s){return .199*s[0]+.687*s[1]+.114*s[2]}var So=class{constructor(t,e){this.j=new Map,this.q=t,e&&(this.j=e)}Y(t,e){if(t==="transparent")return t;let i=this.K(t),n=i[3];return`rgba(${i[0]}, ${i[1]}, ${i[2]}, ${e*n})`}Z(t){let e=this.K(t);return{G:`rgb(${e[0]}, ${e[1]}, ${e[2]})`,X:Va(e)>160?"black":"white"}}J(t){return Va(this.K(t))}tt(t,e,i){let[n,o,r,l]=this.K(t),[a,c,h,u]=this.K(e),d=[lo(n+i*(a-n)),lo(o+i*(c-o)),lo(r+i*(h-r)),(p=l+i*(u-l),p<=0||p>1?Math.min(Math.max(p,0),1):Math.round(1e4*p)/1e4)];var p;return`rgba(${d[0]}, ${d[1]}, ${d[2]}, ${d[3]})`}K(t){let e=this.j.get(t);if(e)return e;let i=function(r){let l=document.createElement("div");l.style.display="none",document.body.appendChild(l),l.style.color=r;let a=window.getComputedStyle(l).color;return document.body.removeChild(l),a}(t),n=i.match(/^rgba?\s*\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d*\.?\d+))?\)$/);if(!n){if(this.q.length)for(let r of this.q){let l=r(t);if(l)return this.j.set(t,l),l}throw new Error(`Failed to parse color: ${t}`)}let o=[parseInt(n[1],10),parseInt(n[2],10),parseInt(n[3],10),n[4]?parseFloat(n[4]):1];return this.j.set(t,o),o}},_o=class{constructor(){this.it=[]}nt(t){this.it=t}st(t,e,i){this.it.forEach(n=>{n.st(t,e,i)})}},Me=class{st(t,e,i){t.useBitmapCoordinateSpace(n=>this.et(n,e,i))}},Co=class extends Me{constructor(){super(...arguments),this.rt=null}ht(t){this.rt=t}et({context:t,horizontalPixelRatio:e,verticalPixelRatio:i}){if(this.rt===null||this.rt.lt===null)return;let n=this.rt.lt,o=this.rt,r=Math.max(1,Math.floor(e))%2/2,l=a=>{t.beginPath();for(let c=n.to-1;c>=n.from;--c){let h=o.ot[c],u=Math.round(h._t*e)+r,d=h.ut*i,p=a*i+r;t.moveTo(u,d),t.arc(u,d,p,0,2*Math.PI)}t.fill()};o.ct>0&&(t.fillStyle=o.dt,l(o.ft+o.ct)),t.fillStyle=o.vt,l(o.ft)}};function bp(){return{ot:[{_t:0,ut:0,wt:0,Mt:0}],vt:"",dt:"",ft:0,ct:0,lt:null}}var mp={from:0,to:1},Lo=class{constructor(t,e,i){this.gt=new _o,this.bt=[],this.St=[],this.xt=!0,this.O=t,this.Ct=e,this.yt=i,this.gt.nt(this.bt)}Pt(t){this.kt(),this.xt=!0}Tt(){return this.xt&&(this.Rt(),this.xt=!1),this.gt}kt(){let t=this.yt.Dt();t.length!==this.bt.length&&(this.St=t.map(bp),this.bt=this.St.map(e=>{let i=new Co;return i.ht(e),i}),this.gt.nt(this.bt))}Rt(){let t=this.Ct.N().mode===2||!this.Ct.It(),e=this.yt.Vt(),i=this.Ct.Bt(),n=this.O.Et();this.kt(),e.forEach((o,r)=>{let l=this.St[r],a=o.At(i),c=o.Lt();!t&&a!==null&&o.It()&&c!==null?(l.vt=a.zt,l.ft=a.ft,l.ct=a.Ot,l.ot[0].Mt=a.Mt,l.ot[0].ut=o.Ft().Nt(a.Mt,c.Wt),l.dt=a.Ht??this.O.Ut(l.ot[0].ut/o.Ft().$t()),l.ot[0].wt=i,l.ot[0]._t=n.jt(i),l.lt=mp):l.lt=null})}},To=class extends Me{constructor(t){super(),this.qt=t}et({context:t,bitmapSize:e,horizontalPixelRatio:i,verticalPixelRatio:n}){if(this.qt===null)return;let o=this.qt.Yt.It,r=this.qt.Kt.It;if(!o&&!r)return;let l=Math.round(this.qt._t*i),a=Math.round(this.qt.ut*n);t.lineCap="butt",o&&l>=0&&(t.lineWidth=Math.floor(this.qt.Yt.ct*i),t.strokeStyle=this.qt.Yt.R,t.fillStyle=this.qt.Yt.R,ri(t,this.qt.Yt.Zt),function(c,h,u,d){c.beginPath();let p=c.lineWidth%2?.5:0;c.moveTo(h+p,u),c.lineTo(h+p,d),c.stroke()}(t,l,0,e.height)),r&&a>=0&&(t.lineWidth=Math.floor(this.qt.Kt.ct*n),t.strokeStyle=this.qt.Kt.R,t.fillStyle=this.qt.Kt.R,ri(t,this.qt.Kt.Zt),$c(t,a,0,e.width))}},Ro=class{constructor(t,e){this.xt=!0,this.Gt={Yt:{ct:1,Zt:0,R:"",It:!1},Kt:{ct:1,Zt:0,R:"",It:!1},_t:0,ut:0},this.Xt=new To(this.Gt),this.Jt=t,this.yt=e}Pt(){this.xt=!0}Tt(t){return this.xt&&(this.Rt(),this.xt=!1),this.Xt}Rt(){let t=this.Jt.It(),e=this.yt.Qt().N().crosshair,i=this.Gt;if(e.mode===2)return i.Kt.It=!1,void(i.Yt.It=!1);i.Kt.It=t&&this.Jt.ti(this.yt),i.Yt.It=t&&this.Jt.ii(),i.Kt.ct=e.horzLine.width,i.Kt.Zt=e.horzLine.style,i.Kt.R=e.horzLine.color,i.Yt.ct=e.vertLine.width,i.Yt.Zt=e.vertLine.style,i.Yt.R=e.vertLine.color,i._t=this.Jt.ni(),i.ut=this.Jt.si()}};function yp(s,t,e,i,n,o){s.fillRect(t+o,e,i-2*o,o),s.fillRect(t+o,e+n-o,i-2*o,o),s.fillRect(t,e,o,n),s.fillRect(t+i-o,e,o,n)}function wn(s,t,e,i,n,o){s.save(),s.globalCompositeOperation="copy",s.fillStyle=o,s.fillRect(t,e,i,n),s.restore()}function ja(s,t,e,i,n,o){s.beginPath(),s.roundRect?s.roundRect(t,e,i,n,o):(s.lineTo(t+i-o[1],e),o[1]!==0&&s.arcTo(t+i,e,t+i,e+o[1],o[1]),s.lineTo(t+i,e+n-o[2]),o[2]!==0&&s.arcTo(t+i,e+n,t+i-o[2],e+n,o[2]),s.lineTo(t+o[3],e+n),o[3]!==0&&s.arcTo(t,e+n,t,e+n-o[3],o[3]),s.lineTo(t,e+o[0]),o[0]!==0&&s.arcTo(t,e,t+o[0],e,o[0]))}function Ha(s,t,e,i,n,o,r=0,l=[0,0,0,0],a=""){if(s.save(),!r||!a||a===o)return ja(s,t,e,i,n,l),s.fillStyle=o,s.fill(),void s.restore();let c=r/2;var h;ja(s,t+c,e+c,i-r,n-r,(h=-c,l.map(u=>u===0?u:u+h))),o!=="transparent"&&(s.fillStyle=o,s.fill()),a!=="transparent"&&(s.lineWidth=r,s.strokeStyle=a,s.closePath(),s.stroke()),s.restore()}function Ic(s,t,e,i,n,o,r){s.save(),s.globalCompositeOperation="copy";let l=s.createLinearGradient(0,0,0,n);l.addColorStop(0,o),l.addColorStop(1,r),s.fillStyle=l,s.fillRect(t,e,i,n),s.restore()}var tn=class{constructor(t,e){this.ht(t,e)}ht(t,e){this.qt=t,this.ei=e}$t(t,e){return this.qt.It?t.P+t.A+t.I:0}st(t,e,i,n){if(!this.qt.It||this.qt.ri.length===0)return;let o=this.qt.R,r=this.ei.G,l=t.useBitmapCoordinateSpace(a=>{let c=a.context;c.font=e.k;let h=this.hi(a,e,i,n),u=h.ai;return h.li?Ha(c,u.oi,u._i,u.ui,u.ci,r,u.di,[u.ft,0,0,u.ft],r):Ha(c,u.fi,u._i,u.ui,u.ci,r,u.di,[0,u.ft,u.ft,0],r),this.qt.pi&&(c.fillStyle=o,c.fillRect(u.fi,u.mi,u.wi-u.fi,u.Mi)),this.qt.gi&&(c.fillStyle=e.D,c.fillRect(h.li?u.bi-u.di:0,u._i,u.di,u.Si-u._i)),h});t.useMediaCoordinateSpace(({context:a})=>{let c=l.xi;a.font=e.k,a.textAlign=l.li?"right":"left",a.textBaseline="middle",a.fillStyle=o,a.fillText(this.qt.ri,c.Ci,(c._i+c.Si)/2+c.yi)})}hi(t,e,i,n){let{context:o,bitmapSize:r,mediaSize:l,horizontalPixelRatio:a,verticalPixelRatio:c}=t,h=this.qt.pi||!this.qt.Pi?e.C:0,u=this.qt.ki?e.S:0,d=e.A+this.ei.Ti,p=e.I+this.ei.Ri,f=e.V,b=e.B,m=this.qt.ri,y=e.P,g=i.Di(o,m),v=Math.ceil(i.Ii(o,m)),x=y+d+p,w=e.S+f+b+v+h,M=Math.max(1,Math.floor(c)),_=Math.round(x*c);_%2!=M%2&&(_+=1);let C=u>0?Math.max(1,Math.floor(u*a)):0,L=Math.round(w*a),I=Math.round(h*a),R=this.ei.Vi??this.ei.Bi??this.ei.Ei,P=Math.round(R*c)-Math.floor(.5*c),O=Math.floor(P+M/2-_/2),E=O+_,j=n==="right",B=j?l.width-u:u,z=j?r.width-C:C,$,D,G;return j?($=z-L,D=z-I,G=B-h-f-u):($=z+L,D=z+I,G=B+h+f),{li:j,ai:{_i:O,mi:P,Si:E,ui:L,ci:_,ft:2*a,di:C,oi:$,fi:z,wi:D,Mi:M,bi:r.width},xi:{_i:O/c,Si:E/c,Ci:G,yi:g}}}},zi=class{constructor(t){this.Ai={Ei:0,G:"#000",Ri:0,Ti:0},this.Li={ri:"",It:!1,pi:!0,Pi:!1,Ht:"",R:"#FFF",gi:!1,ki:!1},this.zi={ri:"",It:!1,pi:!1,Pi:!0,Ht:"",R:"#FFF",gi:!0,ki:!0},this.xt=!0,this.Oi=new(t||tn)(this.Li,this.Ai),this.Ni=new(t||tn)(this.zi,this.Ai)}ri(){return this.Fi(),this.Li.ri}Ei(){return this.Fi(),this.Ai.Ei}Pt(){this.xt=!0}$t(t,e=!1){return Math.max(this.Oi.$t(t,e),this.Ni.$t(t,e))}Wi(){return this.Ai.Vi??null}Hi(){return this.Ai.Vi??this.Ai.Bi??this.Ei()}Ui(t){this.Ai.Bi=t??void 0}$i(){return this.Fi(),this.Li.It||this.zi.It}ji(){return this.Fi(),this.Li.It}Tt(t){return this.Fi(),this.Li.pi=this.Li.pi&&t.N().ticksVisible,this.zi.pi=this.zi.pi&&t.N().ticksVisible,this.Oi.ht(this.Li,this.Ai),this.Ni.ht(this.zi,this.Ai),this.Oi}qi(){return this.Fi(),this.Oi.ht(this.Li,this.Ai),this.Ni.ht(this.zi,this.Ai),this.Ni}Fi(){this.xt&&(this.Li.pi=!0,this.zi.pi=!1,this.Yi(this.Li,this.zi,this.Ai))}},zo=class extends zi{constructor(t,e,i){super(),this.Jt=t,this.Ki=e,this.Zi=i}Yi(t,e,i){if(t.It=!1,this.Jt.N().mode===2)return;let n=this.Jt.N().horzLine;if(!n.labelVisible)return;let o=this.Ki.Lt();if(!this.Jt.It()||this.Ki.Gi()||o===null)return;let r=this.Ki.Xi().Z(n.labelBackgroundColor);i.G=r.G,t.R=r.X;let l=2/12*this.Ki.P();i.Ti=l,i.Ri=l;let a=this.Zi(this.Ki);i.Ei=a.Ei,t.ri=this.Ki.Ji(a.Mt,o),t.It=!0}},gp=/[1-9]/g,en=class{constructor(){this.qt=null}ht(t){this.qt=t}st(t,e){if(this.qt===null||this.qt.It===!1||this.qt.ri.length===0)return;let i=t.useMediaCoordinateSpace(({context:d})=>(d.font=e.k,Math.round(e.Qi.Ii(d,F(this.qt).ri,gp))));if(i<=0)return;let n=e.tn,o=i+2*n,r=o/2,l=this.qt.nn,a=this.qt.Ei,c=Math.floor(a-r)+.5;c<0?(a+=Math.abs(0-c),c=Math.floor(a-r)+.5):c+o>l&&(a-=Math.abs(l-(c+o)),c=Math.floor(a-r)+.5);let h=c+o,u=Math.ceil(0+e.S+e.C+e.A+e.P+e.I);t.useBitmapCoordinateSpace(({context:d,horizontalPixelRatio:p,verticalPixelRatio:f})=>{let b=F(this.qt);d.fillStyle=b.G;let m=Math.round(c*p),y=Math.round(0*f),g=Math.round(h*p),v=Math.round(u*f),x=Math.round(2*p);if(d.beginPath(),d.moveTo(m,y),d.lineTo(m,v-x),d.arcTo(m,v,m+x,v,x),d.lineTo(g-x,v),d.arcTo(g,v,g,v-x,x),d.lineTo(g,y),d.fill(),b.pi){let w=Math.round(b.Ei*p),M=y,_=Math.round((M+e.C)*f);d.fillStyle=b.R;let C=Math.max(1,Math.floor(p)),L=Math.floor(.5*p);d.fillRect(w-L,M,C,_-M)}}),t.useMediaCoordinateSpace(({context:d})=>{let p=F(this.qt),f=0+e.S+e.C+e.A+e.P/2;d.font=e.k,d.textAlign="left",d.textBaseline="middle",d.fillStyle=p.R;let b=e.Qi.Di(d,"Apr0");d.translate(c+n,f+b),d.fillText(p.ri,0,0)})}},Eo=class{constructor(t,e,i){this.xt=!0,this.Xt=new en,this.Gt={It:!1,G:"#4c525e",R:"white",ri:"",nn:0,Ei:NaN,pi:!0},this.Ct=t,this.sn=e,this.Zi=i}Pt(){this.xt=!0}Tt(){return this.xt&&(this.Rt(),this.xt=!1),this.Xt.ht(this.Gt),this.Xt}Rt(){let t=this.Gt;if(t.It=!1,this.Ct.N().mode===2)return;let e=this.Ct.N().vertLine;if(!e.labelVisible)return;let i=this.sn.Et();if(i.Gi())return;t.nn=i.nn();let n=this.Zi();if(n===null)return;t.Ei=n.Ei;let o=i.en(this.Ct.Bt());t.ri=i.rn(F(o)),t.It=!0;let r=this.sn.Xi().Z(e.labelBackgroundColor);t.G=r.G,t.R=r.X,t.pi=i.N().ticksVisible}},sn=class{constructor(){this.hn=null,this.an=0}ln(){return this.an}_n(t){this.an=t}Ft(){return this.hn}un(t){this.hn=t}cn(t){return[]}dn(){return[]}It(){return!0}},vs;(function(s){s[s.Normal=0]="Normal",s[s.Magnet=1]="Magnet",s[s.Hidden=2]="Hidden",s[s.MagnetOHLC=3]="MagnetOHLC"})(vs||(vs={}));var $o=class extends sn{constructor(t,e){super(),this.yt=null,this.fn=NaN,this.pn=0,this.vn=!1,this.mn=new Map,this.wn=!1,this.Mn=new WeakMap,this.gn=new WeakMap,this.bn=NaN,this.Sn=NaN,this.xn=NaN,this.Cn=NaN,this.sn=t,this.yn=e,this.Pn=((n,o)=>r=>{let l=o(),a=n();if(r===F(this.yt).kn())return{Mt:a,Ei:l};{let c=F(r.Lt());return{Mt:r.Tn(l,c),Ei:l}}})(()=>this.fn,()=>this.Sn);let i=((n,o)=>()=>{let r=this.sn.Et().Rn(n()),l=o();return r&&Number.isFinite(l)?{wt:r,Ei:l}:null})(()=>this.pn,()=>this.ni());this.Dn=new Eo(this,t,i)}N(){return this.yn}In(t,e){this.xn=t,this.Cn=e}Vn(){this.xn=NaN,this.Cn=NaN}Bn(){return this.xn}En(){return this.Cn}An(t,e,i){this.wn||(this.wn=!0),this.vn=!0,this.Ln(t,e,i)}Bt(){return this.pn}ni(){return this.bn}si(){return this.Sn}It(){return this.vn}zn(){this.vn=!1,this.On(),this.fn=NaN,this.bn=NaN,this.Sn=NaN,this.yt=null,this.Vn(),this.Nn()}Fn(t){if(!this.yn.doNotSnapToHiddenSeriesIndices)return t;let e=this.sn,i=e.Et(),n=null,o=null;for(let c of e.Wn()){let h=c.Un().Hn(t,-1);if(h){if(h.$n===t)return t;(n===null||h.$n>n)&&(n=h.$n)}let u=c.Un().Hn(t,1);if(u){if(u.$n===t)return t;(o===null||u.$n<o)&&(o=u.$n)}}let r=[n,o].filter(qa);if(r.length===0)return t;let l=i.jt(t),a=r.map(c=>Math.abs(l-i.jt(c)));return r[a.indexOf(Math.min(...a))]}jn(t){let e=this.Mn.get(t);e||(e=new Ro(this,t),this.Mn.set(t,e));let i=this.gn.get(t);return i||(i=new Lo(this.sn,this,t),this.gn.set(t,i)),[e,i]}ti(t){return t===this.yt&&this.yn.horzLine.visible}ii(){return this.yn.vertLine.visible}qn(t,e){this.vn&&this.yt===t||this.mn.clear();let i=[];return this.yt===t&&i.push(this.Yn(this.mn,e,this.Pn)),i}dn(){return this.vn?[this.Dn]:[]}Kn(){return this.yt}Nn(){this.sn.Zn().forEach(t=>{this.Mn.get(t)?.Pt(),this.gn.get(t)?.Pt()}),this.mn.forEach(t=>t.Pt()),this.Dn.Pt()}Gn(t){return t&&!t.kn().Gi()?t.kn():null}Ln(t,e,i){this.Xn(t,e,i)&&this.Nn()}Xn(t,e,i){let n=this.bn,o=this.Sn,r=this.fn,l=this.pn,a=this.yt,c=this.Gn(i);this.pn=t,this.bn=isNaN(t)?NaN:this.sn.Et().jt(t),this.yt=i;let h=c!==null?c.Lt():null;return c!==null&&h!==null?(this.fn=e,this.Sn=c.Nt(e,h)):(this.fn=NaN,this.Sn=NaN),n!==this.bn||o!==this.Sn||l!==this.pn||r!==this.fn||a!==this.yt}On(){let t=this.sn.Jn().map(i=>i.Un().Qn()).filter(qa),e=t.length===0?null:Math.max(...t);this.pn=e!==null?e:NaN}Yn(t,e,i){let n=t.get(e);return n===void 0&&(n=new zo(this,e,i),t.set(e,n)),n}};function kn(s){return s==="left"||s==="right"}var Ot=class s{constructor(t){this.ts=new Map,this.ns=[],this.ss=t}es(t,e){let i=function(n,o){return n===void 0?o:{rs:Math.max(n.rs,o.rs),hs:n.hs||o.hs}}(this.ts.get(t),e);this.ts.set(t,i)}ls(){return this.ss}_s(t){let e=this.ts.get(t);return e===void 0?{rs:this.ss}:{rs:Math.max(this.ss,e.rs),hs:e.hs}}us(){this.cs(),this.ns=[{ds:0}]}fs(t){this.cs(),this.ns=[{ds:1,Wt:t}]}ps(t){this.vs(),this.ns.push({ds:5,Wt:t})}cs(){this.vs(),this.ns.push({ds:6})}ws(){this.cs(),this.ns=[{ds:4}]}Ms(t){this.cs(),this.ns.push({ds:2,Wt:t})}gs(t){this.cs(),this.ns.push({ds:3,Wt:t})}bs(){return this.ns}Ss(t){for(let e of t.ns)this.xs(e);this.ss=Math.max(this.ss,t.ss),t.ts.forEach((e,i)=>{this.es(i,e)})}static Cs(){return new s(2)}static ys(){return new s(3)}xs(t){switch(t.ds){case 0:this.us();break;case 1:this.fs(t.Wt);break;case 2:this.Ms(t.Wt);break;case 3:this.gs(t.Wt);break;case 4:this.ws();break;case 5:this.ps(t.Wt);break;case 6:this.vs()}}vs(){let t=this.ns.findIndex(e=>e.ds===5);t!==-1&&this.ns.splice(t,1)}},nn=class{formatTickmarks(t){return t.map(e=>this.format(e))}},Ka=".";function Ie(s,t){if(!li(s))return"n/a";if(!ms(t))throw new TypeError("invalid length");if(t<0||t>16)throw new TypeError("invalid length");return t===0?s.toString():("0000000000000000"+s.toString()).slice(-t)}var Ei=class extends nn{constructor(t,e){if(super(),e||(e=1),li(t)&&ms(t)||(t=100),t<0)throw new TypeError("invalid base");this.Ki=t,this.Ps=e,this.ks()}format(t){let e=t<0?"\u2212":"";return t=Math.abs(t),e+this.Ts(t)}ks(){if(this.Rs=0,this.Ki>0&&this.Ps>0){let t=this.Ki;for(;t>1;)t/=10,this.Rs++}}Ts(t){let e=this.Ki/this.Ps,i=Math.floor(t),n="",o=this.Rs!==void 0?this.Rs:NaN;if(e>1){let r=+(Math.round(t*e)-i*e).toFixed(this.Rs);r>=e&&(r-=e,i+=1),n=Ka+Ie(+r.toFixed(this.Rs)*this.Ps,o)}else i=Math.round(t*e)/e,o>0&&(n=Ka+Ie(0,o));return i.toFixed(0)+n}},on=class extends Ei{constructor(t=100){super(t)}format(t){return`${super.format(t)}%`}},Fo=class extends nn{constructor(t){super(),this.Ds=t}format(t){let e="";return t<0&&(e="-",t=-t),t<995?e+this.Is(t):t<999995?e+this.Is(t/1e3)+"K":t<999999995?(t=1e3*Math.round(t/1e3),e+this.Is(t/1e6)+"M"):(t=1e6*Math.round(t/1e6),e+this.Is(t/1e9)+"B")}Is(t){let e,i=Math.pow(10,this.Ds);return e=(t=Math.round(t*i)/i)>=1e-15&&t<1?t.toFixed(this.Ds).replace(/\.?0+$/,""):String(t),e.replace(/(\.[1-9]*)0+$/,(n,o)=>o)}},vp=/[2-9]/g,ai=class{constructor(t=50){this.Vs=0,this.Bs=1,this.Es=1,this.As={},this.Ls=new Map,this.zs=t}Os(){this.Vs=0,this.Ls.clear(),this.Bs=1,this.Es=1,this.As={}}Ii(t,e,i){return this.Ns(t,e,i).width}Di(t,e,i){let n=this.Ns(t,e,i);return((n.actualBoundingBoxAscent||0)-(n.actualBoundingBoxDescent||0))/2}Ns(t,e,i){let n=i||vp,o=String(e).replace(n,"0");if(this.Ls.has(o))return Ht(this.Ls.get(o)).Fs;if(this.Vs===this.zs){let l=this.As[this.Es];delete this.As[this.Es],this.Ls.delete(l),this.Es++,this.Vs--}t.save(),t.textBaseline="middle";let r=t.measureText(o);return t.restore(),r.width===0&&e.length||(this.Ls.set(o,{Fs:r,Ws:this.Bs}),this.As[this.Bs]=o,this.Vs++,this.Bs++),r}},Io=class{constructor(t){this.Hs=null,this.M=null,this.Us="right",this.$s=t}js(t,e,i){this.Hs=t,this.M=e,this.Us=i}st(t){this.M!==null&&this.Hs!==null&&this.Hs.st(t,this.M,this.$s,this.Us)}},rn=class{constructor(t,e,i){this.qs=t,this.$s=new ai(50),this.Ys=e,this.O=i,this.F=-1,this.Xt=new Io(this.$s)}Tt(){let t=this.O.Ks(this.Ys);if(t===null)return null;let e=t.Zs(this.Ys)?t.Gs():this.Ys.Ft();if(e===null)return null;let i=t.Xs(e);if(i==="overlay")return null;let n=this.O.Js();return n.P!==this.F&&(this.F=n.P,this.$s.Os()),this.Xt.js(this.qs.qi(),n,i),this.Xt}},xp=7,Po=class extends Me{constructor(){super(...arguments),this.qt=null}ht(t){this.qt=t}Qs(t,e){if(!this.qt?.It)return null;let{ut:i,ct:n,te:o=xp,ie:r}=this.qt;return e>=i-n-o&&e<=i+n+o?{ne:this.qt,se:Math.abs(e-i),ee:2,re:"price-line",ie:r}:null}et({context:t,bitmapSize:e,horizontalPixelRatio:i,verticalPixelRatio:n}){if(this.qt===null||this.qt.It===!1)return;let o=Math.round(this.qt.ut*n);o<0||o>e.height||(t.lineCap="butt",t.strokeStyle=this.qt.R,t.lineWidth=Math.floor(this.qt.ct*i),ri(t,this.qt.Zt),$c(t,o,0,e.width))}},xs=class{constructor(t){this.he={ut:0,R:"rgba(0, 0, 0, 0)",ct:1,Zt:0,It:!1},this.ae=new Po,this.xt=!0,this.le=t,this.oe=t.Qt(),this.ae.ht(this.he)}Pt(){this.xt=!0}Tt(){return this.le.It()?(this.xt&&(this._e(),this.xt=!1),this.ae):null}},Bo=class extends xs{constructor(t){super(t)}_e(){this.he.It=!1;let t=this.le.Ft(),e=t.ue().ue;if(e!==2&&e!==3)return;let i=this.le.N();if(!i.baseLineVisible||!this.le.It())return;let n=this.le.Lt();n!==null&&(this.he.It=!0,this.he.ut=t.Nt(n.Wt,n.Wt),this.he.R=i.baseLineColor,this.he.ct=i.baseLineWidth,this.he.Zt=i.baseLineStyle)}},Ao=class extends Me{constructor(){super(...arguments),this.qt=null}ht(t){this.qt=t}ce(){return this.qt}et({context:t,horizontalPixelRatio:e,verticalPixelRatio:i}){let n=this.qt;if(n===null)return;let o=Math.max(1,Math.floor(e)),r=o%2/2,l=Math.round(n.de.x*e)+r,a=n.de.y*i;t.fillStyle=n.fe,t.beginPath();let c=Math.max(2,1.5*n.pe)*e;t.arc(l,a,c,0,2*Math.PI,!1),t.fill(),t.fillStyle=n.ve,t.beginPath(),t.arc(l,a,n.ft*e,0,2*Math.PI,!1),t.fill(),t.lineWidth=o,t.strokeStyle=n.me,t.beginPath(),t.arc(l,a,n.ft*e+o/2,0,2*Math.PI,!1),t.stroke()}},wp=[{we:0,Me:.25,ge:4,be:10,Se:.25,xe:0,Ce:.4,ye:.8},{we:.25,Me:.525,ge:10,be:14,Se:0,xe:0,Ce:.8,ye:0},{we:.525,Me:1,ge:14,be:14,Se:0,xe:0,Ce:0,ye:0}],No=class{constructor(t){this.Xt=new Ao,this.xt=!0,this.Pe=!0,this.ke=performance.now(),this.Te=this.ke-1,this.Re=t}De(){this.Te=this.ke-1,this.Pt()}Ie(){if(this.Pt(),this.Re.N().lastPriceAnimation===2){let t=performance.now(),e=this.Te-t;if(e>0)return void(e<650&&(this.Te+=2600));this.ke=t,this.Te=t+2600}}Pt(){this.xt=!0}Ve(){this.Pe=!0}It(){return this.Re.N().lastPriceAnimation!==0}Be(){switch(this.Re.N().lastPriceAnimation){case 0:return!1;case 1:return!0;case 2:return performance.now()<=this.Te}}Tt(){return this.xt?(this.Rt(),this.xt=!1,this.Pe=!1):this.Pe&&(this.Ee(),this.Pe=!1),this.Xt}Rt(){this.Xt.ht(null);let t=this.Re.Qt().Et(),e=t.Ae(),i=this.Re.Lt();if(e===null||i===null)return;let n=this.Re.Le(!0);if(n.ze||!e.Oe(n.$n))return;let o={x:t.jt(n.$n),y:this.Re.Ft().Nt(n.Mt,i.Wt)},r=n.R,l=this.Re.N().lineWidth,a=this.Ne(this.Fe(),r);this.Xt.ht({fe:r,pe:l,ve:a.ve,me:a.me,ft:a.ft,de:o})}Ee(){let t=this.Xt.ce();if(t!==null){let e=this.Ne(this.Fe(),t.fe);t.ve=e.ve,t.me=e.me,t.ft=e.ft}}Fe(){return this.Be()?performance.now()-this.ke:2599}We(t,e,i,n){let o=i+(n-i)*e;return this.Re.Qt().Xi().Y(t,o)}Ne(t,e){let i=t%2600/2600,n;for(let c of wp)if(i>=c.we&&i<=c.Me){n=c;break}Pt(n!==void 0,"Last price animation internal logic error");let o=(i-n.we)/(n.Me-n.we);return{ve:this.We(e,o,n.Se,n.xe),me:this.We(e,o,n.Ce,n.ye),ft:(r=o,l=n.ge,a=n.be,l+(a-l)*r)};var r,l,a}},Oo=class extends xs{constructor(t){super(t)}_e(){let t=this.he;t.It=!1;let e=this.le.N();if(!e.priceLineVisible||!this.le.It())return;let i=this.le.Le(e.priceLineSource===0);i.ze||(t.It=!0,t.ut=i.Ei,t.R=this.le.He(i.R),t.ct=e.priceLineWidth,t.Zt=e.priceLineStyle)}},Wo=class extends zi{constructor(t){super(),this.Jt=t}Yi(t,e,i){t.It=!1,e.It=!1;let n=this.Jt;if(!n.It())return;let o=n.N(),r=o.lastValueVisible,l=n.Ue()!=="",a=o.seriesLastValueMode===0,c=n.Le(!1);if(c.ze)return;r&&(t.ri=this.$e(c,r,a),t.It=t.ri.length!==0),(l||a)&&(e.ri=this.je(c,r,l,a),e.It=e.ri.length>0);let h=n.He(c.R),u=this.Jt.Qt().Xi().Z(h);i.G=u.G,i.Ei=c.Ei,e.Ht=n.Qt().Ut(c.Ei/n.Ft().$t()),t.Ht=h,t.R=u.X,e.R=u.X}je(t,e,i,n){let o="",r=this.Jt.Ue();return i&&r.length!==0&&(o+=`${r} `),e&&n&&(o+=this.Jt.Ft().qe()?t.Ye:t.Ke),o.trim()}$e(t,e,i){return e?i?this.Jt.Ft().qe()?t.Ke:t.Ye:t.ri:""}};function Qa(s,t,e,i){let n=Number.isFinite(t),o=Number.isFinite(e);return n&&o?s(t,e):n||o?n?t:e:i}var Gt=class s{constructor(t,e){this.Ze=t,this.Ge=e}Xe(t){return t!==null&&this.Ze===t.Ze&&this.Ge===t.Ge}Je(){return new s(this.Ze,this.Ge)}Qe(){return this.Ze}tr(){return this.Ge}ir(){return this.Ge-this.Ze}Gi(){return this.Ge===this.Ze||Number.isNaN(this.Ge)||Number.isNaN(this.Ze)}Ss(t){return t===null?this:new s(Qa(Math.min,this.Qe(),t.Qe(),-1/0),Qa(Math.max,this.tr(),t.tr(),1/0))}nr(t){if(!li(t)||this.Ge-this.Ze===0)return;let e=.5*(this.Ge+this.Ze),i=this.Ge-e,n=this.Ze-e;i*=t,n*=t,this.Ge=e+i,this.Ze=e+n}sr(t){li(t)&&(this.Ge+=t,this.Ze+=t)}er(){return{minValue:this.Ze,maxValue:this.Ge}}static rr(t){return t===null?null:new s(t.minValue,t.maxValue)}},ln=class s{constructor(t,e){this.hr=t,this.ar=e||null}lr(){return this.hr}_r(){return this.ar}er(){return{priceRange:this.hr===null?null:this.hr.er(),margins:this.ar||void 0}}static rr(t){return t===null?null:new s(Gt.rr(t.priceRange),t.margins)}},kp=[2,4,8,16,32,64,128,256,512],Mp="Custom series with conflation reducer must have a priceValueBuilder method",Do=class extends xs{constructor(t,e){super(t),this.ur=e}_e(){let t=this.he;t.It=!1;let e=this.ur.N();if(!this.le.It()||!e.lineVisible)return;let i=this.ur.cr();i!==null&&(t.It=!0,t.ut=i,t.R=e.color,t.ct=e.lineWidth,t.Zt=e.lineStyle,t.te=e.hitTestTolerance,t.ie=this.ur.N().id)}},qo=class extends zi{constructor(t,e){super(),this.Re=t,this.ur=e}Yi(t,e,i){t.It=!1,e.It=!1;let n=this.ur.N(),o=n.axisLabelVisible,r=n.title!=="",l=this.Re;if(!o||!l.It())return;let a=this.ur.cr();if(a===null)return;r&&(e.ri=n.title,e.It=!0),e.Ht=l.Qt().Ut(a/l.Ft().$t()),t.ri=this.dr(n.price),t.It=!0;let c=this.Re.Qt().Xi().Z(n.axisLabelColor||n.color);i.G=c.G;let h=n.axisLabelTextColor||c.X;t.R=h,e.R=h,i.Ei=a}dr(t){let e=this.Re.Lt();return e===null?"":this.Re.Ft().Ji(t,e.Wt)}},Vo=class{constructor(t,e){this.Re=t,this.yn=e,this.pr=new Do(t,this),this.qs=new qo(t,this),this.vr=new rn(this.qs,t,t.Qt())}mr(t){Yt(this.yn,t),this.Pt(),this.Re.Qt().wr()}N(){return this.yn}Mr(){return this.pr}gr(){return this.vr}br(){return this.qs}Pt(){this.pr.Pt(),this.qs.Pt()}cr(){let t=this.Re,e=t.Ft();if(t.Qt().Et().Gi()||e.Gi())return null;let i=t.Lt();return i===null?null:e.Nt(this.yn.price,i.Wt)}},jo=class{constructor(){this.Sr=new WeakMap}Cr(t,e,i){let n=1/e*i;if(t>=n)return 1;let o=n/t,r=Math.pow(2,Math.floor(Math.log2(o)));return Math.min(r,512)}yr(t,e,i,n=!1,o){if(t.length===0||e<=1)return t;let r=this.Pr(e);if(r<=1)return t;let l=this.kr(t),a=l.Tr.get(r);return a!==void 0||(a=this.Rr(t,r,i,n,o,l.Tr),l.Tr.set(r,a)),a}Dr(t,e,i,n,o=!1,r){if(i<1||t.length===0)return t;let l=this.kr(t),a=l.Tr.get(i);if(!a)return this.yr(t,i,n,o,r);let c=this.Ir(t,e,i,a,o,n,r);return l.Tr.set(i,c),c}Pr(t){if(t<=2)return 2;for(let e of kp)if(t<=e)return e;return 512}Vr(t){if(t.length===0)return 0;let e=t[0],i=t[t.length-1];return 31*t.length+17*e.$n+13*i.$n}Rr(t,e,i,n=!1,o,r=new Map){if(e===2)return this.Br(t,2,i,n,o);let l=e/2,a=r.get(l);return a||(a=this.Rr(t,l,i,n,o,r),r.set(l,a)),this.Er(a,i,n,o)}Br(t,e,i,n=!1,o){let r=this.Ar(t,e,i,n,o);return this.Lr(r,n)}Er(t,e,i=!1,n){let o=this.Ar(t,2,e,i,n);return this.Lr(o,i)}Ar(t,e,i,n=!1,o){let r=[];for(let l=0;l<t.length;l+=e)if(t.length-l>=e){let a=this.zr(t[l],t[l+1],i,n,o);a.Or=!1,r.push(a)}else if(r.length===0)r.push(this.Nr(t[l],!0));else{let a=r[r.length-1];r[r.length-1]=this.Fr(a,t[l],i,n,o)}return r}Wr(t,e){return(t??1)+(e??1)}zr(t,e,i,n=!1,o){if(!n||!i||!o){let c=t.Wt[1]>e.Wt[1]?t.Wt[1]:e.Wt[1],h=t.Wt[2]<e.Wt[2]?t.Wt[2]:e.Wt[2];return{Hr:t.$n,Ur:e.$n,$r:t.wt,jr:e.wt,qr:t.Wt[0],Yr:c,Kr:h,Zr:e.Wt[3],Gr:this.Wr(t.Gr,e.Gr),Xr:void 0,Or:!1}}let r=i(this.Jr(t,o),this.Jr(e,o)),l=o(r),a=l.length?l[l.length-1]:0;return{Hr:t.$n,Ur:e.$n,$r:t.wt,jr:e.wt,qr:t.Wt[0],Yr:Math.max(t.Wt[1],a),Kr:Math.min(t.Wt[2],a),Zr:a,Gr:this.Wr(t.Gr,e.Gr),Xr:r,Or:!1}}Fr(t,e,i,n=!1,o){if(!n||!i||!o)return{Hr:t.Hr,Ur:e.$n,$r:t.$r,jr:e.wt,qr:t.qr,Yr:t.Yr>e.Wt[1]?t.Yr:e.Wt[1],Kr:t.Kr<e.Wt[2]?t.Kr:e.Wt[2],Zr:e.Wt[3],Gr:t.Gr+(e.Gr??1),Xr:t.Xr,Or:!1};let r=t.Xr,l=this.Jr(e,o),a=r?{data:r,index:t.Hr,originalTime:t.$r,time:t.$r,priceValues:o(r)}:null,c=a?i(a,l):l.data,h=a?o(c):l.priceValues,u=h.length?h[h.length-1]:0;return{Hr:t.Hr,Ur:e.$n,$r:t.$r,jr:e.wt,qr:t.qr,Yr:Math.max(t.Yr,u),Kr:Math.min(t.Kr,u),Zr:u,Gr:t.Gr+(e.Gr??1),Xr:c,Or:!1}}Qr(t,e,i,n,o,r,l=!1,a){let c=e===n?o:t[e];if(i-e===1)return this.Nr(c,!0);let h=e+1===n?o:t[e+1],u=this.zr(c,h,r,l,a);for(let d=e+2;d<i;d++){let p=d===n?o:t[d];u=this.Fr(u,p,r,l,a)}return u}Jr(t,e){let i=t.ce??{};return{data:t.ce,index:t.$n,originalTime:t.th,time:t.wt,priceValues:e(i)}}ih(t,e=!1){let i=e===!0,n=!!t.Xr;return{$n:t.Hr,wt:t.$r,th:t.$r,Wt:[i?t.Zr:t.qr,t.Yr,t.Kr,t.Zr],Gr:t.Gr,ce:i?n?t.Xr:{wt:t.$r}:void 0}}Lr(t,e=!1){return t.map(i=>this.ih(i,e))}Ir(t,e,i,n,o=!1,r,l){if(n.length===0)return n;let a=t.length-1,c=Math.floor(a/i)*i;if(Math.min(c+i,t.length)-c<i&&t.length>i){let h=t.slice();return h[h.length-1]=e,this.yr(h,i,r,o,l)}if(Math.floor((a-1)/i)===Math.floor(a/i)||n.length===1){let h=Math.min(c+i,t.length),u=h-c;if(u<=0)return n;let d=u===1?this.Nr(c===a?e:t[c],!0):this.Qr(t,c,h,a,e,r,o,l);return n[n.length-1]=this.ih(d,o),n}{let h=t.slice();return h[h.length-1]=e,this.yr(h,i,r,o,l)}}Nr(t,e=!1){return{Hr:t.$n,Ur:t.$n,$r:t.wt,jr:t.wt,qr:t.Wt[0],Yr:t.Wt[1],Kr:t.Wt[2],Zr:t.Wt[3],Gr:t.Gr??1,Xr:t.ce,Or:e}}kr(t){let e=this.nh(t),i=this.Vr(t);return e.sh!==i&&(e.Tr.clear(),e.sh=i),e}nh(t){let e=this.Sr.get(t);return e===void 0&&(e={sh:this.Vr(t),Tr:new Map},this.Sr.set(t,e)),e}},Ho=class extends sn{constructor(t){super(),this.sn=t}Qt(){return this.sn}},Sp={Bar:(s,t,e,i)=>{let n=t.upColor,o=t.downColor,r=F(s(e,i)),l=qe(r.Wt[0])<=qe(r.Wt[3]);return{eh:r.R??(l?n:o)}},Candlestick:(s,t,e,i)=>{let n=t.upColor,o=t.downColor,r=t.borderUpColor,l=t.borderDownColor,a=t.wickUpColor,c=t.wickDownColor,h=F(s(e,i)),u=qe(h.Wt[0])<=qe(h.Wt[3]);return{eh:h.R??(u?n:o),rh:h.Ht??(u?r:l),hh:h.ah??(u?a:c)}},Custom:(s,t,e,i)=>({eh:F(s(e,i)).R??t.color}),Area:(s,t,e,i)=>{let n=F(s(e,i));return{eh:n.vt??t.lineColor,vt:n.vt??t.lineColor,oh:n.oh??t.topColor,_h:n._h??t.bottomColor}},Baseline:(s,t,e,i)=>{let n=F(s(e,i));return{eh:n.Wt[3]>=t.baseValue.price?t.topLineColor:t.bottomLineColor,uh:n.uh??t.topLineColor,dh:n.dh??t.bottomLineColor,fh:n.fh??t.topFillColor1,ph:n.ph??t.topFillColor2,mh:n.mh??t.bottomFillColor1,wh:n.wh??t.bottomFillColor2}},Line:(s,t,e,i)=>{let n=F(s(e,i));return{eh:n.R??t.color,vt:n.R??t.color}},Histogram:(s,t,e,i)=>({eh:F(s(e,i)).R??t.color})},Ko=class{constructor(t){this.Mh=(e,i)=>i!==void 0?i.Wt:this.Re.Un().gh(e),this.Re=t,this.bh=Sp[t.Sh()]}xh(t,e){return this.bh(this.Mh,this.Re.N(),t,e)}};function Pc(s,t,e,i,n=0,o=t.length){let r=o-n;for(;0<r;){let l=r>>1,a=n+l;i(t[a],e)===s?(n=a+1,r-=l+1):r=l}return n}var ci=Pc.bind(null,!0),jr=Pc.bind(null,!1),Ua;(function(s){s[s.NearestLeft=-1]="NearestLeft",s[s.None=0]="None",s[s.NearestRight=1]="NearestRight"})(Ua||(Ua={}));var De=30,Qo=class{constructor(){this.Ch=[],this.yh=new Map,this.Ph=new Map,this.kh=[]}Th(){return this.Rh()>0?this.Ch[this.Ch.length-1]:null}Dh(){return this.Rh()>0?this.Ih(0):null}Qn(){return this.Rh()>0?this.Ih(this.Ch.length-1):null}Rh(){return this.Ch.length}Gi(){return this.Rh()===0}Oe(t){return this.Vh(t,0)!==null}gh(t){return this.Hn(t)}Hn(t,e=0){let i=this.Vh(t,e);return i===null?null:{...this.Bh(i),$n:this.Ih(i)}}Eh(){return this.Ch}Ah(t,e,i){if(this.Gi())return null;let n=null;for(let o of i)n=qs(n,this.Lh(t,e,o));return n}ht(t){this.Ph.clear(),this.yh.clear(),this.Ch=t,this.kh=t.map(e=>e.$n)}zh(){return this.kh}Ih(t){return this.Ch[t].$n}Bh(t){return this.Ch[t]}Vh(t,e){let i=this.Oh(t);if(i===null&&e!==0)switch(e){case-1:return this.Nh(t);case 1:return this.Fh(t);default:throw new TypeError("Unknown search mode")}return i}Nh(t){let e=this.Wh(t);return e>0&&(e-=1),e!==this.Ch.length&&this.Ih(e)<t?e:null}Fh(t){let e=this.Hh(t);return e!==this.Ch.length&&t<this.Ih(e)?e:null}Oh(t){let e=this.Wh(t);return e===this.Ch.length||t<this.Ch[e].$n?null:e}Wh(t){return ci(this.Ch,t,(e,i)=>e.$n<i)}Hh(t){return jr(this.Ch,t,(e,i)=>e.$n>i)}Uh(t,e,i){let n=null;for(let o=t;o<e;o++){let r=this.Ch[o].Wt[i];Number.isNaN(r)||(n===null?n={$h:r,jh:r}:(r<n.$h&&(n.$h=r),r>n.jh&&(n.jh=r)))}return n}Lh(t,e,i){if(this.Gi())return null;let n=null,o=F(this.Dh()),r=F(this.Qn()),l=Math.max(t,o),a=Math.min(e,r),c=Math.ceil(l/De)*De,h=Math.max(c,Math.floor(a/De)*De);{let d=this.Wh(l),p=this.Hh(Math.min(a,c,e));n=qs(n,this.Uh(d,p,i))}let u=this.yh.get(i);u===void 0&&(u=new Map,this.yh.set(i,u));for(let d=Math.max(c+1,l);d<h;d+=De){let p=Math.floor(d/De),f=u.get(p);if(f===void 0){let b=this.Wh(p*De),m=this.Hh((p+1)*De-1);f=this.Uh(b,m,i),u.set(p,f)}n=qs(n,f)}{let d=this.Wh(h),p=this.Hh(a);n=qs(n,this.Uh(d,p,i))}return n}};function qs(s,t){return s===null?t:t===null?s:{$h:Math.min(s.$h,t.$h),jh:Math.max(s.jh,t.jh)}}function ao(){return new Qo}var an={setLineStyle:ri},Uo=class{constructor(t){this.qh=t}st(t,e,i){this.qh.draw(t,an)}Yh(t,e,i){this.qh.drawBackground?.(t,an)}},Yo=class{constructor(t){this.Ls=null,this.Kh=t}Tt(){let t=this.Kh.renderer();if(t===null)return null;if(this.Ls?.Zh===t)return this.Ls.Gh;let e=new Uo(t);return this.Ls={Zh:t,Gh:e},e}Xh(){return this.Kh.zOrder?.()??"normal"}},cn=class{constructor(t){this.Jh=null,this.Qh=t}ta(){return this.Qh}Nn(){this.Qh.updateAllViews?.()}jn(){let t=this.Qh.paneViews?.()??[];if(this.Jh?.Zh===t)return this.Jh.Gh;let e=t.map(i=>new Yo(i));return this.Jh={Zh:t,Gh:e},e}Qs(t,e){return this.Qh.hitTest?.(t,e)??null}},_p=class extends cn{cn(){return[]}},Go=class{constructor(t){this.qh=t}st(t,e,i){this.qh.draw(t,an)}Yh(t,e,i){this.qh.drawBackground?.(t,an)}},hn=class{constructor(t){this.Ls=null,this.Kh=t}Tt(){let t=this.Kh.renderer();if(t===null)return null;if(this.Ls?.Zh===t)return this.Ls.Gh;let e=new Go(t);return this.Ls={Zh:t,Gh:e},e}Xh(){return this.Kh.zOrder?.()??"normal"}};function Bc(s){return{ri:s.text(),Ei:s.coordinate(),Vi:s.fixedCoordinate?.(),R:s.textColor(),G:s.backColor(),It:s.visible?.()??!0,pi:s.tickVisible?.()??!0}}var Jo=class{constructor(t,e){this.Xt=new en,this.ia=t,this.na=e}Tt(){return this.Xt.ht({nn:this.na.nn(),...Bc(this.ia)}),this.Xt}},Zo=class extends zi{constructor(t,e){super(),this.ia=t,this.Ki=e}Yi(t,e,i){let n=Bc(this.ia);i.G=n.G,t.R=n.R;let o=2/12*this.Ki.P();i.Ti=o,i.Ri=o,i.Ei=n.Ei,i.Vi=n.Vi,t.ri=n.ri,t.It=n.It,t.pi=n.pi}},Xo=class extends cn{constructor(t,e){super(t),this.sa=null,this.ea=null,this.ra=null,this.ha=null,this.Re=e}dn(){let t=this.Qh.timeAxisViews?.()??[];if(this.sa?.Zh===t)return this.sa.Gh;let e=this.Re.Qt().Et(),i=t.map(n=>new Jo(n,e));return this.sa={Zh:t,Gh:i},i}qn(){let t=this.Qh.priceAxisViews?.()??[];if(this.ea?.Zh===t)return this.ea.Gh;let e=this.Re.Ft(),i=t.map(n=>new Zo(n,e));return this.ea={Zh:t,Gh:i},i}aa(){let t=this.Qh.priceAxisPaneViews?.()??[];if(this.ra?.Zh===t)return this.ra.Gh;let e=t.map(i=>new hn(i));return this.ra={Zh:t,Gh:e},e}la(){let t=this.Qh.timeAxisPaneViews?.()??[];if(this.ha?.Zh===t)return this.ha.Gh;let e=t.map(i=>new hn(i));return this.ha={Zh:t,Gh:e},e}oa(t,e){return this.Qh.autoscaleInfo?.(t,e)??null}};function Vs(s,t,e,i){s.forEach(n=>{t(n).forEach(o=>{o.Xh()===e&&i.push(o)})})}function js(s){return s.jn()}function Cp(s){return s.aa()}function Lp(s){return s.la()}var Tp=["Area","Line","Baseline"],$i=class extends Ho{constructor(t,e,i,n,o){super(t),this.qt=ao(),this.pr=new Oo(this),this._a=[],this.ua=new Bo(this),this.ca=null,this.da=null,this.fa=null,this.pa=[],this.va=new jo,this.ma=new Map,this.wa=null,this.yn=i,this.Ma=e;let r=new Wo(this);if(this.mn=[r],this.vr=new rn(r,this,t),Tp.includes(this.Ma)&&(this.ca=new No(this)),this.ga(),this.Kh=n(this,this.Qt(),o),this.Ma==="Custom"){let l=this.Kh;l.ba&&this.Sa(l.ba)}}m(){this.fa!==null&&clearTimeout(this.fa)}He(t){return this.yn.priceLineColor||t}Le(t){let e={ze:!0},i=this.Ft();if(this.Qt().Et().Gi()||i.Gi()||this.qt.Gi())return e;let n=this.Qt().Et().Ae(),o=this.Lt();if(n===null||o===null)return e;let r,l;if(t){let u=this.qt.Th();if(u===null)return e;r=u,l=u.$n}else{let u=this.qt.Hn(n.bi(),-1);if(u===null||(r=this.qt.gh(u.$n),r===null))return e;l=u.$n}let a=r.Wt[3],c=this.xa().xh(l,{Wt:r}),h=i.Nt(a,o.Wt);return{ze:!1,Mt:a,ri:i.Ji(a,o.Wt),Ye:i.Ca(a),Ke:i.ya(a,o.Wt),R:c.eh,Ei:h,$n:l}}xa(){return this.da!==null||(this.da=new Ko(this)),this.da}N(){return this.yn}mr(t){let e=this.Qt(),{priceScaleId:i,visible:n,priceFormat:o}=t;i!==void 0&&i!==this.yn.priceScaleId&&e.Pa(this,i),n!==void 0&&n!==this.yn.visible&&e.ka();let r=t.conflationThresholdFactor!==void 0;Yt(this.yn,t),Object.prototype.hasOwnProperty.call(t,"autoscaleInfoProvider")&&t.autoscaleInfoProvider===void 0&&(this.yn.autoscaleInfoProvider=void 0),r&&(this.ma.clear(),this.Qt().wr()),o!==void 0&&(this.ga(),e.Ta()),e.Ra(this),e.Da(),this.Kh.Pt("options")}ht(t,e){this.qt.ht(t),this.ma.clear();let i=this.Qt().Et().N();i.enableConflation&&i.precomputeConflationOnInit&&this.Ia(i.precomputeConflationPriority),this.Va(),this.ca!==null&&(e&&e.Ba?this.ca.Ie():t.length===0&&this.ca.De());let n=this.Qt().Ks(this);this.Qt().Ea(n),this.Qt().Ra(this),this.Qt().Da(),this.Qt().wr()}Va(){this.Kh.Pt("data")}Aa(t){let e=new Vo(this,t);return this._a.push(e),this.Qt().Ra(this),e}La(t){let e=this._a.indexOf(t);e!==-1&&this._a.splice(e,1),this.Qt().Ra(this)}za(){return this._a}Sh(){return this.Ma}Lt(){let t=this.Oa();return t===null?null:{Wt:t.Wt[3],Na:t.wt}}Oa(){let t=this.Qt().Et().Ae();if(t===null)return null;let e=t.Fa();return this.qt.Hn(e,1)}Un(){return this.qt}Sa(t){this.wa=t,this.ma.clear()}Wa(){return!!this.Qt().Et().N().enableConflation&&this.Ha()>1}Dr(t){if(!this.Wa())return;let e=this.Ha();if(!this.ma.has(e))return;let i=this.Ma==="Custom",n=i&&this.wa||void 0,o=i&&this.Kh.Ua?a=>{let c=a,h=this.Kh.Ua(c);return Array.isArray(h)?h:[typeof h=="number"?h:0]}:void 0,r=this.va.Dr(this.qt.Eh(),t,e,n,i,o),l=ao();l.ht(r),this.ma.set(e,l)}$a(){let t=this.Qt().Et().N().enableConflation;if(this.Ma==="Custom"&&this.wa===null)return this.qt;if(!t)return this.qt;let e=this.Ha(),i=this.ma.get(e);return i||(this.ja(e),this.ma.get(e)??this.qt)}qa(t){let e=this.qt.gh(t);return e===null?null:this.Ma==="Bar"||this.Ma==="Candlestick"||this.Ma==="Custom"?{qr:e.Wt[0],Yr:e.Wt[1],Kr:e.Wt[2],Zr:e.Wt[3]}:e.Wt[3]}Ya(t){let e=[];Vs(this.pa,js,"top",e);let i=this.ca;return i!==null&&i.It()&&(this.fa===null&&i.Be()&&(this.fa=setTimeout(()=>{this.fa=null,this.Qt().Ka()},0)),i.Ve(),e.unshift(i)),e}jn(){let t=[];this.Za()||t.push(this.ua),t.push(this.Kh,this.pr);let e=this._a.map(i=>i.Mr());return t.push(...e),Vs(this.pa,js,"normal",t),t}Ga(){let t=this.Kh.Ga?.()??null;if(t===null)return null;let e=[];this.Za()||e.push(this.ua),e.push(...t.Xa),Vs(this.pa,js,"normal",e);let i=[];i.push(...t.Ya,this.pr);let n=this._a.map(o=>o.Mr());return i.push(...n),{Xa:e,Ya:i}}Ja(){return this.Qa(js,"bottom")}tl(t){return this.Qa(Cp,t)}il(t){return this.Qa(Lp,t)}nl(t,e){return this.pa.map(i=>i.Qs(t,e)).filter(i=>i!==null)}cn(){return[this.vr,...this._a.map(t=>t.gr())]}qn(t,e){if(e!==this.hn&&!this.Za())return[];let i=[...this.mn];for(let n of this._a)i.push(n.br());return this.pa.forEach(n=>{i.push(...n.qn())}),i}dn(){let t=[];return this.pa.forEach(e=>{t.push(...e.dn())}),t}oa(t,e){if(this.yn.autoscaleInfoProvider!=null){let i=this.yn.autoscaleInfoProvider(()=>{let n=this.sl(t,e);return n===null?null:n.er()});return ln.rr(i)}return this.sl(t,e)}Zh(){let t=this.yn.priceFormat;return t.base??1/t.minMove}el(){return this.rl}Nn(){this.Kh.Pt();for(let t of this.mn)t.Pt();for(let t of this._a)t.Pt();this.pr.Pt(),this.ua.Pt(),this.ca?.Pt(),this.pa.forEach(t=>t.Nn())}Ft(){return F(super.Ft())}At(t){if(!((this.Ma==="Line"||this.Ma==="Area"||this.Ma==="Baseline")&&this.yn.crosshairMarkerVisible))return null;let e=this.qt.gh(t);return e===null?null:{Mt:e.Wt[3],ft:this.hl(),Ht:this.al(),Ot:this.ll(),zt:this.ol(t)}}Ue(){return this.yn.title}It(){return this.yn.visible}_l(t){this.pa.push(new Xo(t,this))}ul(t){this.pa=this.pa.filter(e=>e.ta()!==t)}cl(){if(this.Ma==="Custom")return t=>this.Kh.Ua(t)}dl(){if(this.Ma==="Custom")return t=>this.Kh.fl(t)}pl(){return this.qt.zh()}Za(){return!kn(this.Ft().vl())}sl(t,e){if(!ms(t)||!ms(e)||this.qt.Gi())return null;let i=this.Ma==="Line"||this.Ma==="Area"||this.Ma==="Baseline"||this.Ma==="Histogram"?[3]:[2,1],n=this.qt.Ah(t,e,i),o=n!==null?new Gt(n.$h,n.jh):null,r=null;if(this.Sh()==="Histogram"){let l=this.yn.base,a=new Gt(l,l);o=o!==null?o.Ss(a):a}return this.pa.forEach(l=>{let a=l.oa(t,e);if(a?.priceRange){let c=new Gt(a.priceRange.minValue,a.priceRange.maxValue);o=o!==null?o.Ss(c):c}a?.margins&&(r=a.margins)}),new ln(o,r)}hl(){switch(this.Ma){case"Line":case"Area":case"Baseline":return this.yn.crosshairMarkerRadius}return 0}al(){switch(this.Ma){case"Line":case"Area":case"Baseline":{let t=this.yn.crosshairMarkerBorderColor;if(t.length!==0)return t}}return null}ll(){switch(this.Ma){case"Line":case"Area":case"Baseline":return this.yn.crosshairMarkerBorderWidth}return 0}ol(t){switch(this.Ma){case"Line":case"Area":case"Baseline":{let e=this.yn.crosshairMarkerBackgroundColor;if(e.length!==0)return e}}return this.xa().xh(t).eh}ga(){switch(this.yn.priceFormat.type){case"custom":{let t=this.yn.priceFormat.formatter;this.rl={format:t,formatTickmarks:this.yn.priceFormat.tickmarksFormatter??(e=>e.map(t))};break}case"volume":this.rl=new Fo(this.yn.priceFormat.precision);break;case"percent":this.rl=new on(Math.pow(10,this.yn.priceFormat.precision));break;default:{let t=Math.pow(10,this.yn.priceFormat.precision);this.rl=new Ei(t,this.yn.priceFormat.minMove*t)}}this.hn!==null&&this.hn.ml()}Qa(t,e){let i=[];return Vs(this.pa,t,e,i),i}Ha(){let{wl:t,Ml:e,gl:i}=this.bl();return this.va.Cr(t,e,i)}bl(){let t=this.Qt().Et(),e=t.wl(),i=window.devicePixelRatio||1,n=t.N().conflationThresholdFactor;return{wl:e,Ml:i,gl:this.yn.conflationThresholdFactor??n??1}}Sl(t){let e=this.qt.Eh(),i;if(this.Ma==="Custom"&&this.wa!==null){let o=this.cl();if(!o)throw new Error(Mp);i=this.va.yr(e,t,this.wa,!0,r=>o(r))}else i=this.va.yr(e,t);let n=ao();return n.ht(i),n}ja(t){let e=this.Sl(t);this.ma.set(t,e)}Ia(t){if(this.Ma==="Custom"&&(this.wa===null||!this.cl()))return;this.ma.clear();let e=this.Qt().Et().xl();for(let i of e){let n=()=>{this.Cl(i)},o=typeof window=="object"&&window||typeof self=="object"&&self||void 0;o?.scheduler?.postTask?o.scheduler.postTask(()=>{n()},{priority:t}):Promise.resolve().then(()=>n())}}Cl(t){if(this.ma.has(t)||this.qt.Eh().length===0)return;let e=this.Sl(t);this.ma.set(t,e)}},Rp=[3],zp=[0,1,2,3],tr=class{constructor(t){this.yn=t}yl(t,e,i){let n=t;if(this.yn.mode===0)return n;let o=i.kn(),r=o.Lt();if(r===null)return n;let l=o.Nt(t,r),a=i.Pl().filter(h=>h instanceof $i).reduce((h,u)=>{if(i.Zs(u)||!u.It())return h;let d=u.Ft(),p=u.Un();if(d.Gi()||!p.Oe(e))return h;let f=p.gh(e);if(f===null)return h;let b=qe(u.Lt()),m=this.yn.mode===3?zp:Rp;return h.concat(m.map(y=>d.Nt(f.Wt[y],b.Wt)))},[]);if(a.length===0)return n;a.sort((h,u)=>Math.abs(h-l)-Math.abs(u-l));let c=a[0];return n=o.Tn(c,r),n}};function ds(s,t,e){return Math.min(Math.max(s,t),e)}function Hs(s,t,e){return t-s<=e}function Mn(s){let t=Math.ceil(s);return t%2==0?t-1:t}var er=class extends Me{constructor(){super(...arguments),this.qt=null}ht(t){this.qt=t}et({context:t,bitmapSize:e,horizontalPixelRatio:i,verticalPixelRatio:n}){if(this.qt===null)return;let o=Math.max(1,Math.floor(i));t.lineWidth=o,function(r,l){r.save(),r.lineWidth%2&&r.translate(.5,.5),l(),r.restore()}(t,()=>{let r=F(this.qt);if(r.kl){t.strokeStyle=r.Tl,ri(t,r.Rl),t.beginPath();for(let l of r.Dl){let a=Math.round(l.Il*i);t.moveTo(a,-o),t.lineTo(a,e.height+o)}t.stroke()}if(r.Vl){t.strokeStyle=r.Bl,ri(t,r.El),t.beginPath();for(let l of r.Al){let a=Math.round(l.Il*n);t.moveTo(-o,a),t.lineTo(e.width+o,a)}t.stroke()}})}},ir=class{constructor(t){this.Xt=new er,this.xt=!0,this.yt=t}Pt(){this.xt=!0}Tt(){if(this.xt){let t=this.yt.Qt().N().grid,e={Vl:t.horzLines.visible,kl:t.vertLines.visible,Bl:t.horzLines.color,Tl:t.vertLines.color,El:t.horzLines.style,Rl:t.vertLines.style,Al:this.yt.kn().Ll(),Dl:(this.yt.Qt().Et().Ll()||[]).map(i=>({Il:i.coord}))};this.Xt.ht(e),this.xt=!1}return this.Xt}},sr=class{constructor(t){this.Kh=new ir(t)}Mr(){return this.Kh}},co={zl:4,Ol:1e-4};function Li(s,t){let e=100*(s-t)/t;return t<0?-e:e}function Ep(s,t){let e=Li(s.Qe(),t),i=Li(s.tr(),t);return new Gt(e,i)}function ps(s,t){let e=100*(s-t)/t+100;return t<0?-e:e}function $p(s,t){let e=ps(s.Qe(),t),i=ps(s.tr(),t);return new Gt(e,i)}function un(s,t){let e=Math.abs(s);if(e<1e-15)return 0;let i=Math.log10(e+t.Ol)+t.zl;return s<0?-i:i}function fs(s,t){let e=Math.abs(s);if(e<1e-15)return 0;let i=Math.pow(10,e-t.zl)-t.Ol;return s<0?-i:i}function as(s,t){if(s===null)return null;let e=un(s.Qe(),t),i=un(s.tr(),t);return new Gt(e,i)}function Ti(s,t){if(s===null)return null;let e=fs(s.Qe(),t),i=fs(s.tr(),t);return new Gt(e,i)}function ho(s){if(s===null)return co;let t=Math.abs(s.tr()-s.Qe());if(t>=1||t<1e-15)return co;let e=Math.ceil(Math.abs(Math.log10(t))),i=co.zl+e;return{zl:i,Ol:1/Math.pow(10,i)}}var bs=class{constructor(t,e){if(this.Nl=t,this.Fl=e,function(i){if(i<0)return!1;if(i>1e18)return!0;for(let n=i;n>1;n/=10)if(n%10!=0)return!1;return!0}(this.Nl))this.Wl=[2,2.5,2];else{this.Wl=[];for(let i=this.Nl;i!==1;){if(i%2==0)this.Wl.push(2),i/=2;else{if(i%5!=0)throw new Error("unexpected base");this.Wl.push(2,2.5),i/=5}if(this.Wl.length>100)throw new Error("something wrong with base")}}}Hl(t,e,i){let n=this.Nl===0?0:1/this.Nl,o=Math.pow(10,Math.max(0,Math.ceil(Math.log10(t-e)))),r=0,l=this.Fl[0];for(;;){let u=Hs(o,n,1e-14)&&o>n+1e-14,d=Hs(o,i*l,1e-14),p=Hs(o,1,1e-14);if(!(u&&d&&p))break;o/=l,l=this.Fl[++r%this.Fl.length]}if(o<=n+1e-14&&(o=n),o=Math.max(1,o),this.Wl.length>0&&(a=o,c=1,h=1e-14,Math.abs(a-c)<h))for(r=0,l=this.Wl[0];Hs(o,i*l,1e-14)&&o>n+1e-14;)o/=l,l=this.Wl[++r%this.Wl.length];var a,c,h;return o}},dn=class{constructor(t,e,i,n){this.Ul=[],this.Ki=t,this.Nl=e,this.$l=i,this.jl=n}Hl(t,e){if(t<e)throw new Error("high < low");let i=this.Ki.$t(),n=(t-e)*this.ql()/i,o=new bs(this.Nl,[2,2.5,2]),r=new bs(this.Nl,[2,2,2.5]),l=new bs(this.Nl,[2.5,2,2]),a=[];return a.push(o.Hl(t,e,n),r.Hl(t,e,n),l.Hl(t,e,n)),function(c){if(c.length<1)throw Error("array is empty");let h=c[0];for(let u=1;u<c.length;++u)c[u]<h&&(h=c[u]);return h}(a)}Yl(){let t=this.Ki,e=t.Lt();if(e===null)return void(this.Ul=[]);let i=t.$t(),n=this.$l(i-1,e),o=this.$l(0,e),r=this.Ki.N().entireTextOnly?this.Kl()/2:0,l=r,a=i-1-r,c=Math.max(n,o),h=Math.min(n,o);if(c===h)return void(this.Ul=[]);let u=this.Hl(c,h);if(this.Zl(e,u,c,h,l,a),t.Gl()&&this.Xl(u,h,c)){let f=this.Ki.Jl();this.Ql(e,u,l,a,f,2*f)}let d=this.Ul.map(f=>f.io),p=this.Ki.no(d);for(let f=0;f<this.Ul.length;f++)this.Ul[f].so=p[f]}Ll(){return this.Ul}Kl(){return this.Ki.P()}ql(){return Math.ceil(this.Kl()*this.Ki.N().tickMarkDensity)}Zl(t,e,i,n,o,r){let l=this.Ul,a=this.Ki,c=i%e;c+=c<0?e:0;let h=i>=n?1:-1,u=null,d=0;for(let p=i-c;p>n;p-=e){let f=this.jl(p,t,!0);u!==null&&Math.abs(f-u)<this.ql()||f<o||f>r||(d<l.length?(l[d].Il=f,l[d].so=a.eo(p),l[d].io=p):l.push({Il:f,so:a.eo(p),io:p}),d++,u=f,a.ro()&&(e=this.Hl(p*h,n)))}l.length=d}Ql(t,e,i,n,o,r){let l=this.Ul,a=this.ho(t,i,o,r),c=this.ho(t,n,-r,-o),h=this.jl(0,t,!0)-this.jl(e,t,!0);l.length>0&&l[0].Il-a.Il<h/2&&l.shift(),l.length>0&&c.Il-l[l.length-1].Il<h/2&&l.pop(),l.unshift(a),l.push(c)}ho(t,e,i,n){let o=(i+n)/2,r=this.$l(e+i,t),l=this.$l(e+n,t),a=Math.min(r,l),c=Math.max(r,l),h=Math.max(.1,this.Hl(c,a)),u=this.$l(e+o,t),d=u-u%h,p=this.jl(d,t,!0);return{so:this.Ki.eo(d),Il:p,io:d}}Xl(t,e,i){let n=qe(this.Ki.lr());return this.Ki.ro()&&(n=Ti(n,this.Ki.ao())),n.Qe()-e<t&&i-n.tr()<t}};function Ac(s){return s.slice().sort((t,e)=>F(t.ln())-F(e.ln()))}var Ya;(function(s){s[s.Normal=0]="Normal",s[s.Logarithmic=1]="Logarithmic",s[s.Percentage=2]="Percentage",s[s.IndexedTo100=3]="IndexedTo100"})(Ya||(Ya={}));var Ga=new on,Ja=new Ei(100,1);function Nc(s){return{visible:!0,autoScale:!0,...Fe(s)}}var nr=class{constructor(t,e,i,n,o){this.lo=0,this.oo=null,this.hr=null,this._o=null,this.uo={co:!1,do:null},this.fo=!1,this.po=0,this.vo=0,this.mo=new gt,this.wo=new gt,this.Mo=[],this.bo=null,this.So=null,this.xo=null,this.Co=null,this.yo=null,this.rl=Ja,this.Po=ho(null),this.ko=t,this.yn=e,this.To=i,this.Ro=n,this.Do=o,this.Io=new dn(this,100,this.Vo.bind(this),this.Bo.bind(this))}vl(){return this.ko}N(){return this.yn}mr(t){if(Yt(this.yn,t),this.ml(),t.mode!==void 0&&this.Eo({ue:t.mode}),t.scaleMargins!==void 0){let e=Ht(t.scaleMargins.top),i=Ht(t.scaleMargins.bottom);if(e<0||e>1)throw new Error(`Invalid top margin - expect value between 0 and 1, given=${e}`);if(i<0||i>1)throw new Error(`Invalid bottom margin - expect value between 0 and 1, given=${i}`);if(e+i>1)throw new Error(`Invalid margins - sum of margins must be less than 1, given=${e+i}`);this.Ao(),this.xo=null}}Lo(){return this.yn.autoScale}zo(){return this.fo}ro(){return this.yn.mode===1}qe(){return this.yn.mode===2}Oo(){return this.yn.mode===3}ao(){return this.Po}ue(){return{hs:this.yn.autoScale,No:this.yn.invertScale,ue:this.yn.mode}}Eo(t){let e=this.ue(),i=null;t.hs!==void 0&&(this.yn.autoScale=t.hs),t.ue!==void 0&&(this.yn.mode=t.ue,t.ue!==2&&t.ue!==3||(this.yn.autoScale=!0),this.uo.co=!1),e.ue===1&&t.ue!==e.ue&&(function(o,r){if(o===null)return!1;let l=fs(o.Qe(),r),a=fs(o.tr(),r);return isFinite(l)&&isFinite(a)}(this.hr,this.Po)?(i=Ti(this.hr,this.Po),i!==null&&this.Fo(i)):this.yn.autoScale=!0),t.ue===1&&t.ue!==e.ue&&(i=as(this.hr,this.Po),i!==null&&this.Fo(i));let n=e.ue!==this.yn.mode;n&&(e.ue===2||this.qe())&&this.ml(),n&&(e.ue===3||this.Oo())&&this.ml(),t.No!==void 0&&e.No!==t.No&&(this.yn.invertScale=t.No,this.Wo()),this.wo.p(e,this.ue())}Ho(){return this.wo}P(){return this.To.fontSize}$t(){return this.lo}Uo(t){this.lo!==t&&(this.lo=t,this.Ao(),this.xo=null)}$o(){if(this.oo)return this.oo;let t=this.$t()-this.jo()-this.qo();return this.oo=t,t}lr(){return this.Yo(),this.hr}Fo(t,e){let i=this.hr;(e||i===null&&t!==null||i!==null&&!i.Xe(t))&&(this.xo=null,this.hr=t)}Ko(t){this.Fo(t),this.Zo(t!==null)}Gi(){return this.Yo(),this.lo===0||!this.hr||this.hr.Gi()}Go(t){return this.No()?t:this.$t()-1-t}Nt(t,e){return this.qe()?t=Li(t,e):this.Oo()&&(t=ps(t,e)),this.Bo(t,e)}Xo(t,e,i){this.Yo();let n=this.qo(),o=F(this.lr()),r=o.Qe(),l=o.tr(),a=this.$o()-1,c=this.No(),h=a/(l-r),u=i===void 0?0:i.from,d=i===void 0?t.length:i.to,p=this.Jo();for(let f=u;f<d;f++){let b=t[f],m=b.Mt;if(isNaN(m))continue;let y=m;p!==null&&(y=p(b.Mt,e));let g=n+h*(y-r),v=c?g:this.lo-1-g;b.ut=v}}Qo(t,e,i){this.Yo();let n=this.qo(),o=F(this.lr()),r=o.Qe(),l=o.tr(),a=this.$o()-1,c=this.No(),h=a/(l-r),u=i===void 0?0:i.from,d=i===void 0?t.length:i.to,p=this.Jo();for(let f=u;f<d;f++){let b=t[f],m=b.qr,y=b.Yr,g=b.Kr,v=b.Zr;p!==null&&(m=p(b.qr,e),y=p(b.Yr,e),g=p(b.Kr,e),v=p(b.Zr,e));let x=n+h*(m-r),w=c?x:this.lo-1-x;b.t_=w,x=n+h*(y-r),w=c?x:this.lo-1-x,b.i_=w,x=n+h*(g-r),w=c?x:this.lo-1-x,b.n_=w,x=n+h*(v-r),w=c?x:this.lo-1-x,b.s_=w}}Tn(t,e){let i=this.Vo(t,e);return this.e_(i,e)}e_(t,e){let i=t;return this.qe()?i=function(n,o){return o<0&&(n=-n),n/100*o+o}(i,e):this.Oo()&&(i=function(n,o){return n-=100,o<0&&(n=-n),n/100*o+o}(i,e)),i}Pl(){return this.Mo}Dt(){return this.So||(this.So=Ac(this.Mo)),this.So}r_(t){this.Mo.indexOf(t)===-1&&(this.Mo.push(t),this.ml(),this.h_())}a_(t){let e=this.Mo.indexOf(t);if(e===-1)throw new Error("source is not attached to scale");this.Mo.splice(e,1),this.Mo.length===0&&(this.Eo({hs:!0}),this.Fo(null)),this.ml(),this.h_()}Lt(){let t=null;for(let e of this.Mo){let i=e.Lt();i!==null&&(t===null||i.Na<t.Na)&&(t=i)}return t===null?null:t.Wt}No(){return this.yn.invertScale}Ll(){let t=this.Lt()===null;if(this.xo!==null&&(t||this.xo.l_===t))return this.xo.Ll;this.Io.Yl();let e=this.Io.Ll();return this.xo={Ll:e,l_:t},this.mo.p(),e}o_(){return this.mo}__(t){this.qe()||this.Oo()||this.Co===null&&this._o===null&&(this.Gi()||(this.Co=this.lo-t,this._o=F(this.lr()).Je()))}u_(t){if(this.qe()||this.Oo()||this.Co===null)return;this.Eo({hs:!1}),(t=this.lo-t)<0&&(t=0);let e=(this.Co+.2*(this.lo-1))/(t+.2*(this.lo-1)),i=F(this._o).Je();e=Math.max(e,.1),i.nr(e),this.Fo(i)}c_(){this.qe()||this.Oo()||(this.Co=null,this._o=null)}d_(t){this.Lo()||this.yo===null&&this._o===null&&(this.Gi()||(this.yo=t,this._o=F(this.lr()).Je()))}f_(t){if(this.Lo()||this.yo===null)return;let e=F(this.lr()).ir()/(this.$o()-1),i=t-this.yo;this.No()&&(i*=-1);let n=i*e,o=F(this._o).Je();o.sr(n),this.Fo(o,!0),this.xo=null}p_(){this.Lo()||this.yo!==null&&(this.yo=null,this._o=null)}el(){return this.rl||this.ml(),this.rl}Ji(t,e){switch(this.yn.mode){case 2:return this.v_(Li(t,e));case 3:return this.el().format(ps(t,e));default:return this.dr(t)}}eo(t){switch(this.yn.mode){case 2:return this.v_(t);case 3:return this.el().format(t);default:return this.dr(t)}}no(t){switch(this.yn.mode){case 2:return this.m_(t);case 3:return this.el().formatTickmarks(t);default:return this.w_(t)}}Ca(t){return this.dr(t,F(this.bo).el())}ya(t,e){return t=Li(t,e),this.v_(t,Ga)}M_(){return this.Mo}g_(t){this.uo={do:t,co:!1}}Nn(){this.Mo.forEach(t=>t.Nn())}Gl(){return this.yn.ensureEdgeTickMarksVisible&&this.Lo()}Jl(){return this.P()/2}ml(){this.xo=null;let t=1/0;this.bo=null;for(let i of this.Mo)i.ln()<t&&(t=i.ln(),this.bo=i);let e=100;this.bo!==null&&(e=Math.round(this.bo.Zh())),this.rl=Ja,this.qe()?(this.rl=Ga,e=100):this.Oo()?(this.rl=new Ei(100,1),e=100):this.bo!==null&&(this.rl=this.bo.el()),this.Io=new dn(this,e,this.Vo.bind(this),this.Bo.bind(this)),this.Io.Yl()}h_(){this.So=null}b_(){return this.bo===null||this.qe()||this.Oo()?1:1/this.bo.Zh()}Xi(){return this.Do}Zo(t){this.fo=t}jo(){return this.No()?this.yn.scaleMargins.bottom*this.$t()+this.vo:this.yn.scaleMargins.top*this.$t()+this.po}qo(){return this.No()?this.yn.scaleMargins.top*this.$t()+this.po:this.yn.scaleMargins.bottom*this.$t()+this.vo}Yo(){this.uo.co||(this.uo.co=!0,this.S_())}Ao(){this.oo=null}Bo(t,e){if(this.Yo(),this.Gi())return 0;t=this.ro()&&t?un(t,this.Po):t;let i=F(this.lr()),n=this.qo()+(this.$o()-1)*(t-i.Qe())/i.ir();return this.Go(n)}Vo(t,e){if(this.Yo(),this.Gi())return 0;let i=this.Go(t),n=F(this.lr()),o=n.Qe()+n.ir()*((i-this.qo())/(this.$o()-1));return this.ro()?fs(o,this.Po):o}Wo(){this.xo=null,this.Io.Yl()}S_(){if(this.zo()&&!this.Lo())return;let t=this.uo.do;if(t===null)return;let e=null,i=this.M_(),n=0,o=0;for(let a of i){if(!a.It())continue;let c=a.Lt();if(c===null)continue;let h=a.oa(t.Fa(),t.bi()),u=h&&h.lr();if(u!==null){switch(this.yn.mode){case 1:u=as(u,this.Po);break;case 2:u=Ep(u,c.Wt);break;case 3:u=$p(u,c.Wt)}if(e=e===null?u:e.Ss(F(u)),h!==null){let d=h._r();d!==null&&(n=Math.max(n,d.above),o=Math.max(o,d.below))}}}if(this.Gl()&&(n=Math.max(n,this.Jl()),o=Math.max(o,this.Jl())),n===this.po&&o===this.vo||(this.po=n,this.vo=o,this.xo=null,this.Ao()),e!==null){if(e.Qe()===e.tr()){this.ro()&&(e=Ti(e,this.Po));let a=this.ro()?1e-8:1e-14,c=Math.max(5*this.b_(),Math.abs(e.Qe())*a);e=new Gt(e.Qe()-c,e.tr()+c),this.ro()&&(e=as(e,this.Po))}if(this.ro()){let a=Ti(e,this.Po),c=ho(a);if(r=c,l=this.Po,r.zl!==l.zl||r.Ol!==l.Ol){let h=this._o!==null?Ti(this._o,this.Po):null;this.Po=c,e=as(a,c),h!==null&&(this._o=as(h,c))}}this.Fo(e)}else this.hr===null&&(this.Fo(new Gt(-.5,.5)),this.Po=ho(null));var r,l}Jo(){return this.qe()?Li:this.Oo()?ps:this.ro()?t=>un(t,this.Po):null}x_(t,e,i){return e==null?(i===void 0&&(i=this.el()),i.format(t)):e(t)}C_(t,e,i){return e==null?(i===void 0&&(i=this.el()),i.formatTickmarks(t)):e(t)}dr(t,e){return this.x_(t,this.Ro.priceFormatter,e)}w_(t,e){let i=this.Ro.priceFormatter;return this.C_(t,this.Ro.tickmarksPriceFormatter??(i?n=>n.map(i):void 0),e)}v_(t,e){return this.x_(t,this.Ro.percentageFormatter,e)}m_(t,e){let i=this.Ro.percentageFormatter;return this.C_(t,this.Ro.tickmarksPercentageFormatter??(i?n=>n.map(i):void 0),e)}};function Za(s){return s instanceof $i}var ws=class{constructor(t,e){this.Mo=[],this.y_=new Map,this.lo=0,this.P_=0,this.k_=1,this.So=null,this.T_=null,this.R_=!1,this.D_=new gt,this.pa=[],this.na=t,this.sn=e,this.I_=new sr(this);let i=e.N();this.V_=this.B_("left",i.leftPriceScale),this.E_=this.B_("right",i.rightPriceScale),this.V_.Ho().i(this.A_.bind(this,this.V_),this),this.E_.Ho().i(this.A_.bind(this,this.E_),this),this.L_(i)}L_(t){if(t.leftPriceScale&&this.V_.mr(t.leftPriceScale),t.rightPriceScale&&this.E_.mr(t.rightPriceScale),t.localization&&(this.V_.ml(),this.E_.ml()),t.overlayPriceScales){let e=Array.from(this.y_.values());for(let i of e){let n=F(i[0].Ft());n.mr(t.overlayPriceScales),t.localization&&n.ml()}}}z_(t){switch(t){case"left":return this.V_;case"right":return this.E_}return this.y_.has(t)?Ht(this.y_.get(t))[0].Ft():null}m(){this.Qt().O_().u(this),this.V_.Ho().u(this),this.E_.Ho().u(this),this.Mo.forEach(t=>{t.m&&t.m()}),this.pa=this.pa.filter(t=>{let e=t.ta();return e.detached&&e.detached(),!1}),this.D_.p()}N_(){return this.k_}F_(t){this.k_=t}Qt(){return this.sn}nn(){return this.P_}$t(){return this.lo}W_(t){this.P_=t,this.H_()}Uo(t){this.lo=t,this.V_.Uo(t),this.E_.Uo(t),this.Mo.forEach(e=>{if(this.Zs(e)){let i=e.Ft();i!==null&&i.Uo(t)}}),this.H_()}U_(t){this.R_=t}j_(){return this.R_}q_(){return this.Mo.filter(Za)}Pl(){return this.Mo}Zs(t){let e=t.Ft();return e===null||this.V_!==e&&this.E_!==e}r_(t,e,i){this.Y_(t,e,i?t.ln():this.Mo.length)}a_(t,e){let i=this.Mo.indexOf(t);Pt(i!==-1,"removeDataSource: invalid data source"),this.Mo.splice(i,1),e||this.Mo.forEach((r,l)=>r._n(l));let n=F(t.Ft()).vl();if(this.y_.has(n)){let r=Ht(this.y_.get(n)),l=r.indexOf(t);l!==-1&&(r.splice(l,1),r.length===0&&this.y_.delete(n))}let o=t.Ft();o&&o.Pl().indexOf(t)>=0&&(o.a_(t),this.K_(o)),this.Z_()}Xs(t){return t===this.V_?"left":t===this.E_?"right":"overlay"}G_(){return this.V_}X_(){return this.E_}J_(t,e){t.__(e)}Q_(t,e){t.u_(e),this.H_()}tu(t){t.c_()}iu(t,e){t.d_(e)}nu(t,e){t.f_(e),this.H_()}su(t){t.p_()}H_(){this.Mo.forEach(t=>{t.Nn()})}kn(){let[t,e]=this.eu(),i=null;return t.N().visible&&t.Pl().length!==0?i=t:e.N().visible&&e.Pl().length!==0?i=e:this.Mo.length!==0&&(i=this.Mo[0].Ft()),i===null&&(i=this.Gs()??t),i}Gs(){let[t,e]=this.eu();return t.N().visible?t:e.N().visible?e:null}K_(t){t!==null&&t.Lo()&&this.ru(t)}hu(t){let e=this.na.Ae();t.Eo({hs:!0}),e!==null&&t.g_(e),this.H_()}au(){this.ru(this.V_),this.ru(this.E_)}lu(){this.K_(this.V_),this.K_(this.E_),this.Mo.forEach(t=>{this.Zs(t)&&this.K_(t.Ft())}),this.H_(),this.sn.wr()}Dt(){return this.So===null&&(this.So=Ac(this.Mo)),this.So}ou(){let t=this.Dt(),e=this.sn.uu()?._u,i=this.sn.N().hoveredSeriesOnTop,n=this.T_;if(n!==null&&n.Zh===t&&n.cu===e&&n.du===i)return n.fu;let o=function(r,l,a){if(!a)return r;let c=r.indexOf(l);if(c===-1||c===r.length-1)return r;let h=[];for(let u=0;u<r.length;u++)u!==c&&h.push(r[u]);return h.push(r[c]),h}(t,e,i);return this.T_={Zh:t,cu:e,du:i,fu:o},o}pu(t,e){e=ds(e,0,this.Mo.length-1);let i=this.Mo.indexOf(t);Pt(i!==-1,"setSeriesOrder: invalid data source"),this.Mo.splice(i,1),this.Mo.splice(e,0,t),this.Mo.forEach((n,o)=>n._n(o)),this.Z_();for(let n of[this.V_,this.E_])n.h_(),n.ml();this.sn.wr()}Vt(){return this.Dt().filter(Za)}vu(){return this.D_}mu(){return this.I_}_l(t){this.pa.push(new _p(t))}ul(t){this.pa=this.pa.filter(e=>e.ta()!==t),t.detached&&t.detached(),this.sn.wr()}wu(){return this.pa}nl(t,e){return this.pa.map(i=>i.Qs(t,e)).filter(i=>i!==null)}ru(t){let e=t.M_();if(e&&e.length>0&&!this.na.Gi()){let i=this.na.Ae();i!==null&&t.g_(i)}t.Nn()}Y_(t,e,i){let n=this.z_(e);if(n===null&&(n=this.B_(e,this.sn.N().overlayPriceScales)),this.Mo.splice(i,0,t),!kn(e)){let o=this.y_.get(e)||[];o.push(t),this.y_.set(e,o)}t._n(i),n.r_(t),t.un(n),this.K_(n),this.Z_()}Z_(){this.So=null,this.T_=null}eu(){return this.sn.N().defaultVisiblePriceScaleId==="left"?[this.V_,this.E_]:[this.E_,this.V_]}A_(t,e,i){e.ue!==i.ue&&this.ru(t)}B_(t,e){let i=new nr(t,Nc(e),this.sn.N().layout,this.sn.N().localization,this.sn.Xi());return i.Uo(this.$t()),i}};function or(s,t){return t===null||s.ee===2&&t.ee!==2||(t.ee!==2||s.ee===2)&&s.se!==t.se&&s.se<t.se}function Oc(s){return{ie:s.ie,ne:s.ne}}function Fp(s,t){return!t||s==="top"&&t!=="top"||s==="normal"&&t==="bottom"}function Ip(s){return{se:s.distance??0,ee:s.hitTestPriority??(s.itemType==="marker"?2:0),re:s.itemType??"primitive",Mu:s.cursorStyle,ie:s.externalId}}function Ks(s){return{_u:s._u,gu:Oc(s.bu),Mu:s.bu.Mu,re:s.bu.re??"primitive"}}function Pp(s,t,e,i){let n=null;for(let o of s){let r=o.Qs?.(t,e,i)??null;if(r===null){let l=o.Tt(i);r=l!==null&&l.Qs?l.Qs(t,e):null}if(r!==null){let l={Su:o,bu:r};(n===null||or(l.bu,n.bu))&&(n=l)}}return n}function Bp(s){return s.jn!==void 0}function Wc(s,t,e){let i=[s,...s.Dt()].reverse(),n=function(l,a,c){let h,u,d;for(let p of l){let f=p.nl?.(a,c)??[];for(let b of f){let m=Ip(b);(Fp(b.zOrder,h?.zOrder)||b.zOrder===h?.zOrder&&u!==void 0&&or(m,u)||b.zOrder===h?.zOrder&&u===void 0)&&(h=b,u=m,d=p)}}return h&&d&&u?{bu:u,xu:h,_u:d}:null}(i,t,e);if(n?.xu.zOrder==="top")return Ks(n);let o=null,r=null;for(let l of i){if(n&&n._u===l&&n.xu.zOrder!=="bottom"&&!n.xu.isBackground)return o??Ks(n);if(Bp(l)){let a=Pp(l.jn(s),t,e,s);if(a!==null){let c={_u:l,Su:a.Su,gu:Oc(a.bu),Mu:a.bu.Mu,re:a.bu.re??"primitive"};(o===null||or(a.bu,r))&&(o=c,r=a.bu)}}if(n&&n._u===l&&n.xu.zOrder!=="bottom"&&n.xu.isBackground)return o??Ks(n)}return o!==null?o:n?.xu?Ks(n):null}var rr=class{constructor(t,e,i=50){this.Vs=0,this.Bs=1,this.Es=1,this.Ls=new Map,this.As=new Map,this.Cu=t,this.yu=e,this.zs=i}Pu(t){let e=t.time,i=this.yu.cacheKey(e),n=this.Ls.get(i);if(n!==void 0)return n.ku;if(this.Vs===this.zs){let r=this.As.get(this.Es);this.As.delete(this.Es),this.Ls.delete(Ht(r)),this.Es++,this.Vs--}let o=this.Cu(t);return this.Ls.set(i,{ku:o,Ws:this.Bs}),this.As.set(this.Bs,i),this.Vs++,this.Bs++,o}},Ve=class{constructor(t,e){Pt(t<=e,"right should be >= left"),this.Tu=t,this.Ru=e}Fa(){return this.Tu}bi(){return this.Ru}Du(){return this.Ru-this.Tu+1}Oe(t){return this.Tu<=t&&t<=this.Ru}Xe(t){return this.Tu===t.Fa()&&this.Ru===t.bi()}};function Xa(s,t){return s===null||t===null?s===t:s.Xe(t)}var lr=class{constructor(){this.Iu=new Map,this.Ls=null,this.Vu=!1}Bu(t){this.Vu=t,this.Ls=null}Eu(t,e){this.Au(e),this.Ls=null;for(let i=e;i<t.length;++i){let n=t[i],o=this.Iu.get(n.timeWeight);o===void 0&&(o=[],this.Iu.set(n.timeWeight,o)),o.push({index:i,time:n.time,weight:n.timeWeight,originalTime:n.originalTime})}}Lu(t,e,i,n,o){let r=Math.ceil(e/t);return this.Ls!==null&&this.Ls.zu===r&&o===this.Ls.Ou&&i===this.Ls.Nu||(this.Ls={Ou:o,Nu:i,Ll:this.Fu(r,i,n),zu:r}),this.Ls.Ll}Au(t){if(t===0)return void this.Iu.clear();let e=[];this.Iu.forEach((i,n)=>{t<=i[0].index?e.push(n):i.splice(ci(i,t,o=>o.index<t),1/0)});for(let i of e)this.Iu.delete(i)}Fu(t,e,i){let n=[],o=r=>!e||i.has(r.index);for(let r of Array.from(this.Iu.keys()).sort((l,a)=>a-l)){if(!this.Iu.get(r))continue;let l=n;n=[];let a=l.length,c=0,h=Ht(this.Iu.get(r)),u=h.length,d=1/0,p=-1/0;for(let f=0;f<u;f++){let b=h[f],m=b.index;for(;c<a;){let y=l[c],g=y.index;if(!(g<m&&o(y))){d=g;break}c++,n.push(y),p=g,d=1/0}if(d-m>=t&&m-p>=t&&o(b))n.push(b),p=m;else if(this.Vu)return l}for(;c<a;c++)o(l[c])&&n.push(l[c])}return n}},Ri=class s{constructor(t){this.Wu=t}Hu(){return this.Wu===null?null:new Ve(Math.floor(this.Wu.Fa()),Math.ceil(this.Wu.bi()))}Uu(){return this.Wu}static $u(){return new s(null)}};function Ap(s,t){return s.weight>t.weight?s:t}var ar=class{constructor(t,e,i,n){this.P_=0,this.ju=null,this.qu=[],this.yo=null,this.Co=null,this.Yu=new lr,this.Ku=new Map,this.Zu=Ri.$u(),this.Gu=!0,this.Xu=new gt,this.Ju=new gt,this.Qu=new gt,this.tc=null,this.nc=0,this.sc=null,this.ec=new Map,this.rc=-1,this.hc=[],this.ac=1,this.yn=e,this.Ro=i,this.lc=e.rightOffset,this.oc=e.barSpacing,this.sn=t,this._c(e),this.yu=n,this.uc(),this.Yu.Bu(e.uniformDistribution),this.cc(),this.dc()}N(){return this.yn}fc(t){Yt(this.Ro,t),this.vc(),this.uc()}mr(t){Yt(this.yn,t),this.yn.fixLeftEdge&&this.mc(),this.yn.fixRightEdge&&this.wc(),t.barSpacing!==void 0&&this.sn.Ms(t.barSpacing),t.rightOffset!==void 0&&this.sn.gs(t.rightOffset),this._c(t),t.minBarSpacing===void 0&&t.maxBarSpacing===void 0||this.sn.Ms(t.barSpacing??this.oc),t.ignoreWhitespaceIndices!==void 0&&t.ignoreWhitespaceIndices!==this.yn.ignoreWhitespaceIndices&&this.dc(),this.vc(),this.uc(),t.enableConflation===void 0&&t.conflationThresholdFactor===void 0||this.cc(),this.Qu.p()}Rn(t){return this.qu[t]?.time??null}en(t){return this.qu[t]??null}Mc(t,e){if(this.qu.length<1)return null;if(this.yu.key(t)>this.yu.key(this.qu[this.qu.length-1].time))return e?this.qu.length-1:null;let i=ci(this.qu,this.yu.key(t),(n,o)=>this.yu.key(n.time)<o);return this.yu.key(t)<this.yu.key(this.qu[i].time)?e?i:null:i}Gi(){return this.P_===0||this.qu.length===0||this.ju===null}gc(){return this.qu.length>0}Ae(){return this.bc(),this.Zu.Hu()}Sc(){return this.bc(),this.Zu.Uu()}xc(){let t=this.Ae();if(t===null)return null;let e={from:t.Fa(),to:t.bi()};return this.Cc(e)}Cc(t){let e=Math.round(t.from),i=Math.round(t.to),n=F(this.yc()),o=F(this.Pc());return{from:F(this.en(Math.max(n,e))),to:F(this.en(Math.min(o,i)))}}kc(t){return{from:F(this.Mc(t.from,!0)),to:F(this.Mc(t.to,!0))}}nn(){return this.P_}W_(t){if(!isFinite(t)||t<=0||this.P_===t)return;let e=this.Sc(),i=this.P_;if(this.P_=t,this.Gu=!0,this.yn.lockVisibleTimeRangeOnResize&&i!==0){let n=this.oc*t/i;this.oc=n}if(this.yn.fixLeftEdge&&e!==null&&e.Fa()<=0){let n=i-t;this.lc-=Math.round(n/this.oc)+1,this.Gu=!0}this.Tc(),this.Rc()}jt(t){if(this.Gi()||!ms(t))return 0;let e=this.Dc()+this.lc-t;return this.P_-(e+.5)*this.oc-1}Ic(t,e){let i=this.Dc(),n=e===void 0?0:e.from,o=e===void 0?t.length:e.to;for(let r=n;r<o;r++){let l=t[r].wt,a=i+this.lc-l,c=this.P_-(a+.5)*this.oc-1;t[r]._t=c}}Vc(t,e){let i=Math.ceil(this.Bc(t));return e&&this.yn.ignoreWhitespaceIndices&&!this.Ec(i)?this.Ac(i):i}gs(t){this.Gu=!0,this.lc=t,this.Rc(),this.sn.Lc(),this.sn.wr()}zc(t){this.tc!==null&&(this.tc.Oc-=t);let e=this.lc;this.gs(e-t),this.nc+=e-this.lc}Nc(){return this.lc+this.nc}wl(){return this.oc}Ms(t){let e=this.oc;if(this.Fc(t),this.yn.rightOffsetPixels!==void 0&&e!==0){let i=this.lc*e/this.oc;this.lc=i}this.Rc(),this.sn.Lc(),this.sn.wr()}Oc(){return this.lc}Ll(){if(this.Gi())return null;if(this.sc!==null)return this.sc;let t=this.oc,e=5*(this.sn.N().layout.fontSize+4)/8*(this.yn.tickMarkMaxCharacterLength||8),i=Math.round(e/t),n=F(this.Ae()),o=Math.max(n.Fa(),n.Fa()-i),r=Math.max(n.bi(),n.bi()-i),l=this.Yu.Lu(t,e,this.yn.ignoreWhitespaceIndices,this.ec,this.rc),a=this.yc()+i,c=this.Pc()-i,h=this.Wc(),u=this.yn.fixLeftEdge||h,d=this.yn.fixRightEdge||h,p=0;for(let f of l){if(!(o<=f.index&&f.index<=r))continue;let b;p<this.hc.length?(b=this.hc[p],b.coord=this.jt(f.index),b.label=this.Hc(f),b.weight=f.weight):(b={needAlignCoordinate:!1,coord:this.jt(f.index),label:this.Hc(f),weight:f.weight},this.hc.push(b)),this.oc>e/2&&!h?b.needAlignCoordinate=!1:b.needAlignCoordinate=u&&f.index<=a||d&&f.index>=c,p++}return this.hc.length=p,this.sc=this.hc,this.hc}Uc(){let t;this.Gu=!0,this.Ms(this.yn.barSpacing),t=this.yn.rightOffsetPixels!==void 0?this.yn.rightOffsetPixels/this.wl():this.yn.rightOffset,this.gs(t)}$c(t){this.Gu=!0,this.ju=t,this.Rc(),this.mc()}jc(t,e){let i=this.Bc(t),n=this.wl(),o=n+e*(n/10);this.Ms(o),this.yn.rightBarStaysOnScroll||this.gs(this.Oc()+(i-this.Bc(t)))}__(t){this.yo&&this.p_(),this.Co===null&&this.tc===null&&(this.Gi()||(this.Co=t,this.qc()))}u_(t){if(this.tc===null)return;let e=ds(this.P_-t,0,this.P_),i=ds(this.P_-F(this.Co),0,this.P_);e!==0&&i!==0&&this.Ms(this.tc.wl*e/i)}c_(){this.Co!==null&&(this.Co=null,this.Yc())}d_(t){this.yo===null&&this.tc===null&&(this.Gi()||(this.yo=t,this.qc()))}f_(t){if(this.yo===null)return;let e=(this.yo-t)/this.wl();this.lc=F(this.tc).Oc+e,this.Gu=!0,this.Rc()}p_(){this.yo!==null&&(this.yo=null,this.Yc())}Kc(){this.Zc(this.yn.rightOffset)}Zc(t,e=400){if(!isFinite(t))throw new RangeError("offset is required and must be finite number");if(!isFinite(e)||e<=0)throw new RangeError("animationDuration (optional) must be finite positive number");let i=this.lc,n=performance.now();this.sn.ps({Gc:o=>(o-n)/e>=1,Xc:o=>{let r=Math.max(0,(o-n)/e);return r>=1?t:i+(t-i)*r},sr:o=>{let r=(performance.now()-n)/e;r<1&&(i-=o/(1-r))}})}Pt(t,e){this.Gu=!0,this.qu=t,this.Yu.Eu(t,e),this.Rc()}Jc(){return this.Xu}Qc(){return this.Ju}td(){return this.Qu}Dc(){return this.ju||0}nd(t,e){let i=t.Du(),n=e&&this.yn.rightOffsetPixels||0;this.Fc((this.P_-n)/i),this.lc=t.bi()-this.Dc(),e&&(this.lc=n?n/this.wl():this.yn.rightOffset),this.Rc(),this.Gu=!0,this.sn.Lc(),this.sn.wr()}sd(){let t=this.yc(),e=this.Pc();if(t===null||e===null)return;let i=!this.yn.rightOffsetPixels&&this.yn.rightOffset||0;this.nd(new Ve(t,e+i),!0)}ed(t){let e=new Ve(t.from,t.to);this.nd(e)}rn(t){return this.Ro.timeFormatter!=null?this.Ro.timeFormatter(t.originalTime):this.yu.formatHorzItem(t.time)}dc(){if(!this.yn.ignoreWhitespaceIndices)return;this.ec.clear();let t=this.sn.Jn();for(let e of t)for(let i of e.pl())this.ec.set(i,!0);this.rc++}rd(){return this.ac}xl(){let t=1/(window.devicePixelRatio||1),e=this.yn.minBarSpacing;if(e>=t)return[1];let i=[1],n=2;for(;n<=512;)e<t/n&&i.push(n),n*=2;return i}Wc(){let t=this.sn.N().handleScroll,e=this.sn.N().handleScale;return!(t.horzTouchDrag||t.mouseWheel||t.pressedMouseMove||t.vertTouchDrag||e.axisDoubleClickReset.time||e.axisPressedMouseMove.time||e.mouseWheel||e.pinch)}yc(){return this.qu.length===0?null:0}Pc(){return this.qu.length===0?null:this.qu.length-1}hd(t){return(this.P_-1-t)/this.oc}Bc(t){let e=this.hd(t),i=this.Dc()+this.lc-e;return Math.round(1e6*i)/1e6}Fc(t){let e=this.oc;this.oc=t,this.Tc(),e!==this.oc&&(this.Gu=!0,this.ad(),this.cc())}bc(){if(!this.Gu)return;if(this.Gu=!1,this.Gi())return void this.ld(Ri.$u());let t=this.Dc(),e=this.P_/this.oc,i=this.lc+t,n=new Ve(i-e+1,i);this.ld(new Ri(n))}Tc(){let t=ds(this.oc,this.od(),this._d());this.oc!==t&&(this.oc=t,this.Gu=!0)}_d(){return this.yn.maxBarSpacing>0?this.yn.maxBarSpacing:.5*this.P_}od(){return this.yn.fixLeftEdge&&this.yn.fixRightEdge&&this.qu.length!==0?this.P_/this.qu.length:this.yn.minBarSpacing}cc(){if(!this.yn.enableConflation)return void(this.ac=1);let t=1/(window.devicePixelRatio||1)*(this.yn.conflationThresholdFactor??1);if(this.oc>=t)return void(this.ac=1);let e=t/this.oc,i=Math.pow(2,Math.floor(Math.log2(e)));this.ac=Math.min(i,512)}Rc(){let t=this.ud();t!==null&&this.lc<t&&(this.lc=t,this.Gu=!0);let e=this.dd();this.lc>e&&(this.lc=e,this.Gu=!0)}ud(){let t=this.yc(),e=this.ju;return t===null||e===null?null:t-e-1+(this.yn.fixLeftEdge?this.P_/this.oc:Math.min(2,this.qu.length,this.P_/this.oc))}dd(){return this.yn.fixRightEdge?0:this.P_/this.oc-Math.min(2,this.qu.length,this.P_/this.oc)}qc(){this.tc={wl:this.wl(),Oc:this.Oc()}}Yc(){this.tc=null}Hc(t){let e=this.Ku.get(t.weight);return e===void 0&&(e=new rr(i=>this.fd(i),this.yu),this.Ku.set(t.weight,e)),e.Pu(t)}fd(t){return this.yu.formatTickmark(t,this.Ro)}ld(t){let e=this.Zu;this.Zu=t,Xa(e.Hu(),this.Zu.Hu())||this.Xu.p(),Xa(e.Uu(),this.Zu.Uu())||this.Ju.p(),this.ad()}ad(){this.sc=null}vc(){this.ad(),this.Ku.clear()}uc(){this.yu.updateFormatter(this.Ro)}mc(){if(!this.yn.fixLeftEdge)return;let t=this.yc();if(t===null)return;let e=this.Ae();if(e===null)return;let i=e.Fa()-t;if(i<0){let n=this.lc-i-1;this.gs(n)}this.Tc()}wc(){this.Rc(),this.Tc()}Ec(t){return!this.yn.ignoreWhitespaceIndices||this.ec.get(t)||!1}Ac(t){let e=function*(n){let o=Math.round(n),r=o<n,l=1;for(;;)r?(yield o+l,yield o-l):(yield o-l,yield o+l),l++}(t),i=this.Pc();for(;i;){let n=e.next().value;if(this.ec.get(n))return n;if(n<0||n>i)break}return t}_c(t){if(t.rightOffsetPixels!==void 0){let e=t.rightOffsetPixels/(t.barSpacing||this.oc);this.sn.gs(e)}}},tc,ec,ic,pn,sc;(function(s){s[s.OnTouchEnd=0]="OnTouchEnd",s[s.OnNextTap=1]="OnNextTap"})(tc||(tc={}));var cr=class{constructor(t,e,i){this.pd=null,this.vd=[],this.md=[],this.wd=null,this.P_=0,this.Md=null,this.gd=new gt,this.bd=new gt,this.Sd=null,this.xd=t,this.yn=e,this.yu=i,this.Do=new So(this.yn.layout.colorParsers),this.Cd=new Mo(this),this.na=new ar(this,e.timeScale,this.yn.localization,i),this.Ct=new $o(this,e.crosshair),this.yd=new tr(e.crosshair),e.addDefaultPane&&(this.Pd(0),this.vd[0].F_(2)),this.kd=this.Td(0),this.Rd=this.Td(1)}Ta(){this.Dd(Ot.ys())}wr(){this.Dd(Ot.Cs())}Ka(){this.Dd(new Ot(1))}Ra(t){let e=this.Id(t);this.Dd(e)}uu(){return this.Md}Vd(t){if(this.Md?._u===t?._u&&this.Md?.gu?.ie===t?.gu?.ie&&this.Md?.gu?.ne===t?.gu?.ne&&this.Md?.Mu===t?.Mu&&this.Md?.re===t?.re)return;let e=this.Md;this.Md=t,e!==null&&this.Ra(e._u),t!==null&&t._u!==e?._u&&this.Ra(t._u)}N(){return this.yn}mr(t){Yt(this.yn,t),this.vd.forEach(e=>e.L_(t)),t.timeScale!==void 0&&this.na.mr(t.timeScale),t.localization!==void 0&&this.na.fc(t.localization),(t.leftPriceScale||t.rightPriceScale)&&this.gd.p(),this.kd=this.Td(0),this.Rd=this.Td(1),this.Ta()}Bd(t,e,i=0){let n=this.vd[i];if(n===void 0)return;if(t==="left")return Yt(this.yn,{leftPriceScale:e}),n.L_({leftPriceScale:e}),this.gd.p(),void this.Ta();if(t==="right")return Yt(this.yn,{rightPriceScale:e}),n.L_({rightPriceScale:e}),this.gd.p(),void this.Ta();let o=this.Ed(t,i);o!==null&&(o.Ft.mr(e),this.gd.p())}Ed(t,e){let i=this.vd[e];if(i===void 0)return null;let n=i.z_(t);return n!==null?{Kn:i,Ft:n}:null}Et(){return this.na}Zn(){return this.vd}Ad(){return this.Ct}Ld(){return this.bd}zd(t,e){t.Uo(e),this.Lc()}W_(t){this.P_=t,this.na.W_(this.P_),this.vd.forEach(e=>e.W_(t)),this.Lc()}Od(t){this.vd.length!==1&&(Pt(t>=0&&t<this.vd.length,"Invalid pane index"),this.vd.splice(t,1),this.Ta())}Nd(t,e){if(this.vd.length<2)return;Pt(t>=0&&t<this.vd.length,"Invalid pane index");let i=this.vd[t],n=this.vd.reduce((u,d)=>u+d.N_(),0),o=this.vd.reduce((u,d)=>u+d.$t(),0),r=o-30*(this.vd.length-1);e=Math.min(r,Math.max(30,e));let l=n/o,a=i.$t();i.F_(e*l);let c=e-a,h=this.vd.length-1;for(let u of this.vd)if(u!==i){let d=Math.min(r,Math.max(30,u.$t()-c/h));c-=u.$t()-d,h-=1;let p=d*l;u.F_(p)}this.Ta()}Fd(t,e){Pt(t>=0&&t<this.vd.length&&e>=0&&e<this.vd.length,"Invalid pane index");let i=this.vd[t],n=this.vd[e];this.vd[t]=n,this.vd[e]=i,this.Ta()}Wd(t,e){if(Pt(t>=0&&t<this.vd.length&&e>=0&&e<this.vd.length,"Invalid pane index"),t===e)return;let[i]=this.vd.splice(t,1);this.vd.splice(e,0,i),this.Ta()}J_(t,e,i){t.J_(e,i)}Q_(t,e,i){t.Q_(e,i),this.Da(),this.Dd(this.Hd(t,2))}tu(t,e){t.tu(e),this.Dd(this.Hd(t,2))}iu(t,e,i){e.Lo()||t.iu(e,i)}nu(t,e,i){e.Lo()||(t.nu(e,i),this.Da(),this.Dd(this.Hd(t,2)))}su(t,e){e.Lo()||(t.su(e),this.Dd(this.Hd(t,2)))}hu(t,e){t.hu(e),this.Dd(this.Hd(t,2))}Ud(t){this.na.__(t)}$d(t,e){let i=this.Et();if(i.Gi()||e===0)return;let n=i.nn();t=Math.max(1,Math.min(t,n)),i.jc(t,e),this.Lc()}jd(t){this.qd(0),this.Yd(t),this.Kd()}Zd(t){this.na.u_(t),this.Lc()}Gd(){this.na.c_(),this.wr()}qd(t){this.na.d_(t)}Yd(t){this.na.f_(t),this.Lc()}Kd(){this.na.p_(),this.wr()}Jn(){return this.md}Wn(){return this.wd===null&&(this.wd=this.md.filter(t=>t.It())),this.wd}ka(){this.wd=null}Xd(t,e,i,n,o){this.Ct.In(t,e);let r=NaN,l=this.na.Vc(t,!0),a=this.na.Ae();a!==null&&(l=Math.min(Math.max(a.Fa(),l),a.bi())),l=this.Ct.Fn(l);let c=n.kn(),h=c.Lt();if(h!==null&&(r=c.Tn(e,h)),r=this.yd.yl(r,l,n),this.Ct.An(l,r,n),this.Ka(),!o){let u=Wc(n,t,e);this.Vd(u&&{_u:u._u,gu:u.gu,Mu:u.Mu||null,re:u.re}),this.bd.p(this.Ct.Bt(),{x:t,y:e},i)}}Jd(t,e,i){let n=i.kn(),o=n.Lt(),r=n.Nt(t,F(o)),l=this.na.Mc(e,!0),a=this.na.jt(F(l));this.Xd(a,r,null,i,!0)}Qd(t){this.Ad().zn(),this.Ka(),t||this.bd.p(null,null,null)}Da(){let t=this.Ct.Kn();if(t!==null){let e=this.Ct.Bn(),i=this.Ct.En();this.Xd(e,i,null,t)}this.Ct.Nn()}tf(t,e,i){let n=this.na.Rn(0);e!==void 0&&i!==void 0&&this.na.Pt(e,i);let o=this.na.Rn(0),r=this.na.Dc(),l=this.na.Ae();if(l!==null&&n!==null&&o!==null){let a=l.Oe(r),c=this.yu.key(n)>this.yu.key(o),h=t!==null&&t>r&&!c,u=this.na.N().allowShiftVisibleRangeOnWhitespaceReplacement,d=a&&(i!==void 0||u)&&this.na.N().shiftVisibleRangeOnNewBar;if(h&&!d){let p=t-r;return this.na.$c(t),this.na.zc(p),void this.if(p)}}this.na.$c(t)}Ea(t){t!==null&&t.lu()}Ks(t){if(function(i){return i instanceof ws}(t))return t;let e=this.vd.find(i=>i.Dt().includes(t));return e===void 0?null:e}Lc(){this.vd.forEach(t=>t.lu()),this.Da()}m(){this.vd.forEach(t=>t.m()),this.vd.length=0,this.yn.localization.priceFormatter=void 0,this.yn.localization.percentageFormatter=void 0,this.yn.localization.timeFormatter=void 0}nf(){return this.Cd}Js(){return this.Cd.N()}O_(){return this.gd}sf(t,e){let i=this.Pd(e);this.ef(t,i),this.md.push(t),this.ka(),this.md.length===1?this.Ta():this.wr()}rf(t){let e=this.Ks(t),i=this.md.indexOf(t);Pt(i!==-1,"Series not found");let n=F(e);this.md.splice(i,1),n.a_(t),t.m&&t.m(),this.ka(),this.na.dc(),this.hf(n)}Pa(t,e){let i=F(this.Ks(t));i.a_(t,!0),i.r_(t,e,!0)}sd(){let t=Ot.Cs();t.us(),this.Dd(t)}af(t){let e=Ot.Cs();e.fs(t),this.Dd(e)}ws(){let t=Ot.Cs();t.ws(),this.Dd(t)}Ms(t){let e=Ot.Cs();e.Ms(t),this.Dd(e)}gs(t){let e=Ot.Cs();e.gs(t),this.Dd(e)}ps(t){this.pd=t;let e=Ot.Cs();e.ps(t),this.Dd(e)}cs(){this.pd=null;let t=Ot.Cs();t.cs(),this.Dd(t)}lf(){let t=this.yn.defaultVisiblePriceScaleId,e=this.yn.leftPriceScale.visible;return e!==this.yn.rightPriceScale.visible?e?"left":"right":t}_f(t,e){if(Pt(e>=0,"Index should be greater or equal to 0"),e===this.uf(t))return;let i=F(this.Ks(t));i.a_(t);let n=this.Pd(e);this.ef(t,n);let o=!1;i.Pl().length===0&&(o=this.hf(i)),o||this.Ta()}cf(){return this.Rd}$(){return this.kd}Ut(t){let e=this.Rd,i=this.kd;if(e===i)return e;if(t=Math.max(0,Math.min(100,Math.round(100*t))),this.Sd===null||this.Sd.oh!==i||this.Sd._h!==e)this.Sd={oh:i,_h:e,df:new Map};else{let o=this.Sd.df.get(t);if(o!==void 0)return o}let n=this.Do.tt(i,e,t/100);return this.Sd.df.set(t,n),n}ff(t){return this.vd.indexOf(t)}Xi(){return this.Do}pf(){return this.vf()}vf(t){let e=new ws(this.na,this);this.vd.push(e);let i=t??this.vd.length-1,n=Ot.ys();return n.es(i,{rs:0,hs:!0}),this.Dd(n),e}Pd(t){return Pt(t>=0,"Index should be greater or equal to 0"),(t=Math.min(this.vd.length,t))<this.vd.length?this.vd[t]:this.vf(t)}uf(t){return this.vd.findIndex(e=>e.q_().includes(t))}Hd(t,e){let i=new Ot(e);if(t!==null){let n=this.vd.indexOf(t);i.es(n,{rs:e})}return i}Id(t,e){return e===void 0&&(e=2),this.Hd(this.Ks(t),e)}Dd(t){this.xd&&this.xd(t),this.vd.forEach(e=>e.mu().Mr().Pt())}ef(t,e){let i=t.N().priceScaleId,n=i!==void 0?i:this.lf();e.r_(t,n),kn(n)||t.mr(t.N())}Td(t){let e=this.yn.layout;return e.background.type==="gradient"?t===0?e.background.topColor:e.background.bottomColor:e.background.color}hf(t){return!t.j_()&&t.Pl().length===0&&this.vd.length>1&&(this.vd.splice(this.ff(t),1),this.Ta(),!0)}if(t){this.pd!==null&&this.pd.sr(t)}};function Dc(s){if(s>=1)return 0;let t=0;for(;t<8;t++){let e=Math.round(s);if(Math.abs(e-s)<1e-8)return t;s*=10}return t}function hr(s){return!li(s)&&!Ms(s)}function qc(s){return li(s)}(function(s){s[s.Disabled=0]="Disabled",s[s.Continuous=1]="Continuous",s[s.OnDataUpdate=2]="OnDataUpdate"})(ec||(ec={})),function(s){s[s.LastBar=0]="LastBar",s[s.LastVisible=1]="LastVisible"}(ic||(ic={})),function(s){s.Solid="solid",s.VerticalGradient="gradient"}(pn||(pn={})),function(s){s[s.Year=0]="Year",s[s.Month=1]="Month",s[s.DayOfMonth=2]="DayOfMonth",s[s.Time=3]="Time",s[s.TimeWithSeconds=4]="TimeWithSeconds"}(sc||(sc={}));var nc=s=>s.getUTCFullYear();function Np(s,t,e){return t.replace(/yyyy/g,(i=>Ie(nc(i),4))(s)).replace(/yy/g,(i=>Ie(nc(i)%100,2))(s)).replace(/MMMM/g,((i,n)=>new Date(i.getUTCFullYear(),i.getUTCMonth(),1).toLocaleString(n,{month:"long"}))(s,e)).replace(/MMM/g,((i,n)=>new Date(i.getUTCFullYear(),i.getUTCMonth(),1).toLocaleString(n,{month:"short"}))(s,e)).replace(/MM/g,(i=>Ie((n=>n.getUTCMonth()+1)(i),2))(s)).replace(/dd/g,(i=>Ie((n=>n.getUTCDate())(i),2))(s))}var fn=class{constructor(t="yyyy-MM-dd",e="default"){this.mf=t,this.wf=e}Pu(t){return Np(t,this.mf,this.wf)}},ur=class{constructor(t){this.Mf=t||"%h:%m:%s"}Pu(t){return this.Mf.replace("%h",Ie(t.getUTCHours(),2)).replace("%m",Ie(t.getUTCMinutes(),2)).replace("%s",Ie(t.getUTCSeconds(),2))}},Op={gf:"yyyy-MM-dd",bf:"%h:%m:%s",Sf:" ",xf:"default"},dr=class{constructor(t={}){let e={...Op,...t};this.Cf=new fn(e.gf,e.xf),this.yf=new ur(e.bf),this.Pf=e.Sf}Pu(t){return`${this.Cf.Pu(t)}${this.Pf}${this.yf.Pu(t)}`}};function Qs(s){return 60*s*60*1e3}function uo(s){return 60*s*1e3}var Us=[{kf:(oc=1,1e3*oc),Tf:10},{kf:uo(1),Tf:20},{kf:uo(5),Tf:21},{kf:uo(30),Tf:22},{kf:Qs(1),Tf:30},{kf:Qs(3),Tf:31},{kf:Qs(6),Tf:32},{kf:Qs(12),Tf:33}],oc;function rc(s,t){if(s.getUTCFullYear()!==t.getUTCFullYear())return 70;if(s.getUTCMonth()!==t.getUTCMonth())return 60;if(s.getUTCDate()!==t.getUTCDate())return 50;for(let e=Us.length-1;e>=0;--e)if(Math.floor(t.getTime()/Us[e].kf)!==Math.floor(s.getTime()/Us[e].kf))return Us[e].Tf;return 0}function po(s){let t=s;if(Ms(s)&&(t=Hr(s)),!hr(t))throw new Error("time must be of type BusinessDay");let e=new Date(Date.UTC(t.year,t.month-1,t.day,0,0,0,0));return{Rf:Math.round(e.getTime()/1e3),Df:t}}function lc(s){if(!qc(s))throw new Error("time must be of type isUTCTimestamp");return{Rf:s}}var Wp=/^\d\d\d\d-\d\d-\d\d$/;function Hr(s){if(!Wp.test(s))throw new Error(`Invalid date string=${s}, expected format=yyyy-mm-dd`);let t=new Date(s);if(isNaN(t.getTime()))throw new Error(`Invalid date string=${s}, expected format=yyyy-mm-dd`);return{day:t.getUTCDate(),month:t.getUTCMonth()+1,year:t.getUTCFullYear()}}function ac(s){Ms(s.time)&&(s.time=Hr(s.time))}var bn=class{options(){return this.yn}setOptions(t){this.yn=t,this.updateFormatter(t.localization)}preprocessData(t){Array.isArray(t)?function(e){e.forEach(ac)}(t):ac(t)}createConverterToInternalObj(t){return F(function(e){return e.length===0?null:hr(e[0].time)||Ms(e[0].time)?po:lc}(t))}key(t){return typeof t=="object"&&"Rf"in t?t.Rf:this.key(this.convertHorzItemToInternal(t))}cacheKey(t){let e=t;return e.Df===void 0?new Date(1e3*e.Rf).getTime():new Date(Date.UTC(e.Df.year,e.Df.month-1,e.Df.day)).getTime()}convertHorzItemToInternal(t){return qc(e=t)?lc(e):hr(e)?po(e):po(Hr(e));var e}updateFormatter(t){if(!this.yn)return;let e=t.dateFormat;this.yn.timeScale.timeVisible?this.If=new dr({gf:e,bf:this.yn.timeScale.secondsVisible?"%h:%m:%s":"%h:%m",Sf:"   ",xf:t.locale}):this.If=new fn(e,t.locale)}formatHorzItem(t){let e=t;return this.If.Pu(new Date(1e3*e.Rf))}formatTickmark(t,e){let i=function(o,r,l){switch(o){case 0:case 10:return r?l?4:3:2;case 20:case 21:case 22:case 30:case 31:case 32:case 33:return r?3:2;case 50:return 2;case 60:return 1;case 70:return 0}}(t.weight,this.yn.timeScale.timeVisible,this.yn.timeScale.secondsVisible),n=this.yn.timeScale;if(n.tickMarkFormatter!==void 0){let o=n.tickMarkFormatter(t.originalTime,i,e.locale);if(o!==null)return o}return function(o,r,l){let a={timeZone:"UTC"};switch(r){case 0:a.year="numeric";break;case 1:a.month="short";break;case 2:a.day="numeric";break;case 3:a.hour12=!1,a.hour="2-digit",a.minute="2-digit";break;case 4:a.hour12=!1,a.hour="2-digit",a.minute="2-digit",a.second="2-digit"}return(o.Df===void 0?new Date(1e3*o.Rf):new Date(Date.UTC(o.Df.year,o.Df.month-1,o.Df.day))).toLocaleString(l,a)}(t.time,i,e.locale)}maxTickMarkWeight(t){let e=t.reduce(Ap,t[0]).weight;return e>30&&e<50&&(e=30),e}fillWeightsForPoints(t,e){(function(i,n=0){if(i.length===0)return;let o=n===0?null:i[n-1].time.Rf,r=o!==null?new Date(1e3*o):null,l=0;for(let a=n;a<i.length;++a){let c=i[a],h=new Date(1e3*c.time.Rf);r!==null&&(c.timeWeight=rc(h,r)),l+=c.time.Rf-(o||c.time.Rf),o=c.time.Rf,r=h}if(n===0&&i.length>1){let a=Math.ceil(l/(i.length-1)),c=new Date(1e3*(i[0].time.Rf-a));i[0].timeWeight=rc(new Date(1e3*i[0].time.Rf),c)}})(t,e)}static Vf(t){return Yt({localization:{dateFormat:"dd MMM 'yy"}},t??{})}},Fi=typeof window<"u";function cc(){return!!Fi&&window.navigator.userAgent.toLowerCase().indexOf("firefox")>-1}function fo(){return!!Fi&&/iPhone|iPad|iPod/.test(window.navigator.platform)}function Dp(s,t){switch(s){case"custom":return t!==void 0?"custom-object":"series";case"price-line":return"custom-price-line";case"marker":return"series-marker";case"primitive":return"primitive";default:return"series"}}function pr(s){return s+s%2}function qp(s){Fi&&window.chrome!==void 0&&s.addEventListener("mousedown",t=>{if(t.button===1)return t.preventDefault(),!1})}var Ii=class{constructor(t,e,i){this.Bf=0,this.Ef=null,this.Af={_t:Number.NEGATIVE_INFINITY,ut:Number.POSITIVE_INFINITY},this.Lf=0,this.zf=null,this.Of={_t:Number.NEGATIVE_INFINITY,ut:Number.POSITIVE_INFINITY},this.Nf=null,this.Ff=!1,this.Wf=null,this.Hf=null,this.Uf=!1,this.$f=!1,this.jf=!1,this.qf=null,this.Yf=null,this.Kf=null,this.Zf=null,this.Gf=null,this.Xf=null,this.Jf=null,this.Qf=0,this.tp=!1,this.ip=!1,this.np=!1,this.sp=0,this.ep=null,this.rp=!fo(),this.hp=n=>{this.ap(n)},this.lp=n=>{if(this.op(n)){let o=this._p(n);if(++this.Lf,this.zf&&this.Lf>1){let{up:r}=this.cp(ke(n),this.Of);r<30&&!this.jf&&this.dp(o,this.pp.fp),this.vp()}}else{let o=this._p(n);if(++this.Bf,this.Ef&&this.Bf>1){let{up:r}=this.cp(ke(n),this.Af);r<5&&!this.$f&&this.mp(o,this.pp.wp),this.Mp()}}},this.gp=t,this.pp=e,this.yn=i,this.bp()}m(){this.qf!==null&&(this.qf(),this.qf=null),this.Yf!==null&&(this.Yf(),this.Yf=null),this.Zf!==null&&(this.Zf(),this.Zf=null),this.Gf!==null&&(this.Gf(),this.Gf=null),this.Xf!==null&&(this.Xf(),this.Xf=null),this.Kf!==null&&(this.Kf(),this.Kf=null),this.Sp(),this.Mp()}xp(t){this.Zf&&this.Zf();let e=this.Cp.bind(this);if(this.Zf=()=>{this.gp.removeEventListener("mousemove",e)},this.gp.addEventListener("mousemove",e),this.op(t))return;let i=this._p(t);this.mp(i,this.pp.yp),this.rp=!0}Mp(){this.Ef!==null&&clearTimeout(this.Ef),this.Bf=0,this.Ef=null,this.Af={_t:Number.NEGATIVE_INFINITY,ut:Number.POSITIVE_INFINITY}}vp(){this.zf!==null&&clearTimeout(this.zf),this.Lf=0,this.zf=null,this.Of={_t:Number.NEGATIVE_INFINITY,ut:Number.POSITIVE_INFINITY}}Cp(t){if(this.np||this.Hf!==null||this.op(t))return;let e=this._p(t);this.mp(e,this.pp.Pp),this.rp=!0}kp(t){let e=bo(t.changedTouches,F(this.ep));if(e===null||(this.sp=Ys(t),this.Jf!==null)||this.ip)return;this.tp=!0;let i=this.cp(ke(e),F(this.Hf)),{Tp:n,Rp:o,up:r}=i;if(this.Uf||!(r<5)){if(!this.Uf){let l=.5*n,a=o>=l&&!this.yn.Dp(),c=l>o&&!this.yn.Ip();a||c||(this.ip=!0),this.Uf=!0,this.jf=!0,this.Sp(),this.vp()}if(!this.ip){let l=this._p(t,e);this.dp(l,this.pp.Vp),_i(t)}}}Bp(t){if(t.button!==0)return;let e=this.cp(ke(t),F(this.Wf)),{up:i}=e;if(i>=5&&(this.$f=!0,this.Mp()),this.$f){let n=this._p(t);this.mp(n,this.pp.Ep)}}cp(t,e){let i=Math.abs(e._t-t._t),n=Math.abs(e.ut-t.ut);return{Tp:i,Rp:n,up:i+n}}Ap(t){let e=bo(t.changedTouches,F(this.ep));if(e===null&&t.touches.length===0&&(e=t.changedTouches[0]),e===null)return;this.ep=null,this.sp=Ys(t),this.Sp(),this.Hf=null,this.Xf&&(this.Xf(),this.Xf=null);let i=this._p(t,e);if(this.dp(i,this.pp.Lp),++this.Lf,this.zf&&this.Lf>1){let{up:n}=this.cp(ke(e),this.Of);n<30&&!this.jf&&this.dp(i,this.pp.fp),this.vp()}else this.jf||(this.dp(i,this.pp.zp),this.pp.zp&&_i(t));this.Lf===0&&_i(t),t.touches.length===0&&this.Ff&&(this.Ff=!1,_i(t))}ap(t){if(t.button!==0)return;let e=this._p(t);if(this.Wf=null,this.np=!1,this.Gf&&(this.Gf(),this.Gf=null),cc()&&this.gp.ownerDocument.documentElement.removeEventListener("mouseleave",this.hp),!this.op(t))if(this.mp(e,this.pp.Op),++this.Bf,this.Ef&&this.Bf>1){let{up:i}=this.cp(ke(t),this.Af);i<5&&!this.$f&&this.mp(e,this.pp.wp),this.Mp()}else this.$f||this.mp(e,this.pp.Np)}Sp(){this.Nf!==null&&(clearTimeout(this.Nf),this.Nf=null)}Fp(t){if(this.ep!==null)return;let e=t.changedTouches[0];this.ep=e.identifier,this.sp=Ys(t);let i=this.gp.ownerDocument.documentElement;this.jf=!1,this.Uf=!1,this.ip=!1,this.Hf=ke(e),this.Xf&&(this.Xf(),this.Xf=null);{let o=this.kp.bind(this),r=this.Ap.bind(this);this.Xf=()=>{i.removeEventListener("touchmove",o),i.removeEventListener("touchend",r)},i.addEventListener("touchmove",o,{passive:!1}),i.addEventListener("touchend",r,{passive:!1}),this.Sp(),this.Nf=setTimeout(this.Wp.bind(this,t),240)}let n=this._p(t,e);this.dp(n,this.pp.Hp),this.zf||(this.Lf=0,this.zf=setTimeout(this.vp.bind(this),500),this.Of=ke(e))}Up(t){if(t.button!==0)return;let e=this.gp.ownerDocument.documentElement;cc()&&e.addEventListener("mouseleave",this.hp),this.$f=!1,this.Wf=ke(t),this.Gf&&(this.Gf(),this.Gf=null);{let n=this.Bp.bind(this),o=this.ap.bind(this);this.Gf=()=>{e.removeEventListener("mousemove",n),e.removeEventListener("mouseup",o)},e.addEventListener("mousemove",n),e.addEventListener("mouseup",o)}if(this.np=!0,this.op(t))return;let i=this._p(t);this.mp(i,this.pp.$p),this.Ef||(this.Bf=0,this.Ef=setTimeout(this.Mp.bind(this),500),this.Af=ke(t))}bp(){this.gp.addEventListener("mouseenter",this.xp.bind(this)),this.gp.addEventListener("touchcancel",this.Sp.bind(this));{let t=this.gp.ownerDocument,e=i=>{this.pp.jp&&(i.composed&&this.gp.contains(i.composedPath()[0])||i.target&&this.gp.contains(i.target)||this.pp.jp())};this.Yf=()=>{t.removeEventListener("touchstart",e)},this.qf=()=>{t.removeEventListener("mousedown",e)},t.addEventListener("mousedown",e),t.addEventListener("touchstart",e,{passive:!0})}fo()&&(this.Kf=()=>{this.gp.removeEventListener("dblclick",this.lp)},this.gp.addEventListener("dblclick",this.lp)),this.gp.addEventListener("mouseleave",this.qp.bind(this)),this.gp.addEventListener("touchstart",this.Fp.bind(this),{passive:!0}),qp(this.gp),this.gp.addEventListener("mousedown",this.Up.bind(this)),this.Yp(),this.gp.addEventListener("touchmove",()=>{},{passive:!1})}Yp(){this.pp.Kp===void 0&&this.pp.Zp===void 0&&this.pp.Gp===void 0||(this.gp.addEventListener("touchstart",t=>this.Xp(t.touches),{passive:!0}),this.gp.addEventListener("touchmove",t=>{if(t.touches.length===2&&this.Jf!==null&&this.pp.Zp!==void 0){let e=hc(t.touches[0],t.touches[1])/this.Qf;this.pp.Zp(this.Jf,e),_i(t)}},{passive:!1}),this.gp.addEventListener("touchend",t=>{this.Xp(t.touches)}))}Xp(t){t.length===1&&(this.tp=!1),t.length!==2||this.tp||this.Ff?this.Jp():this.Qp(t)}Qp(t){let e=this.gp.getBoundingClientRect()||{left:0,top:0};this.Jf={_t:(t[0].clientX-e.left+(t[1].clientX-e.left))/2,ut:(t[0].clientY-e.top+(t[1].clientY-e.top))/2},this.Qf=hc(t[0],t[1]),this.pp.Kp!==void 0&&this.pp.Kp(),this.Sp()}Jp(){this.Jf!==null&&(this.Jf=null,this.pp.Gp!==void 0&&this.pp.Gp())}qp(t){if(this.Zf&&this.Zf(),this.op(t)||!this.rp)return;let e=this._p(t);this.mp(e,this.pp.tv),this.rp=!fo()}Wp(t){let e=bo(t.touches,F(this.ep));if(e===null)return;let i=this._p(t,e);this.dp(i,this.pp.iv),this.jf=!0,this.Ff=!0}op(t){return t.sourceCapabilities&&t.sourceCapabilities.firesTouchEvents!==void 0?t.sourceCapabilities.firesTouchEvents:Ys(t)<this.sp+500}dp(t,e){e&&e.call(this.pp,t)}mp(t,e){e&&e.call(this.pp,t)}_p(t,e){let i=e||t,n=this.gp.getBoundingClientRect()||{left:0,top:0};return{clientX:i.clientX,clientY:i.clientY,pageX:i.pageX,pageY:i.pageY,screenX:i.screenX,screenY:i.screenY,localX:i.clientX-n.left,localY:i.clientY-n.top,ctrlKey:t.ctrlKey,altKey:t.altKey,shiftKey:t.shiftKey,metaKey:t.metaKey,nv:!t.type.startsWith("mouse")&&t.type!=="contextmenu"&&t.type!=="click",sv:t.type,ev:i.target,Su:t.view,rv:()=>{t.type!=="touchstart"&&_i(t)}}}};function hc(s,t){let e=s.clientX-t.clientX,i=s.clientY-t.clientY;return Math.sqrt(e*e+i*i)}function _i(s){s.cancelable&&s.preventDefault()}function ke(s){return{_t:s.pageX,ut:s.pageY}}function Ys(s){return s.timeStamp||performance.now()}function bo(s,t){for(let e=0;e<s.length;++e)if(s[e].identifier===t)return s[e];return null}var fr=class{constructor(t,e,i){this.hv=null,this.av=null,this.lv=!0,this.ov=null,this._v=t,this.uv=t.cv()[e],this.dv=t.cv()[i],this.fv=document.createElement("tr"),this.fv.style.height="1px",this.pv=document.createElement("td"),this.pv.style.position="relative",this.pv.style.padding="0",this.pv.style.margin="0",this.pv.setAttribute("colspan","3"),this.vv(),this.fv.appendChild(this.pv),this.lv=this._v.N().layout.panes.enableResize,this.lv?this.mv():(this.hv=null,this.av=null)}m(){this.av!==null&&this.av.m()}wv(){return this.fv}Mv(){return ut({width:this.uv.Mv().width,height:1})}gv(){return ut({width:this.uv.gv().width,height:1*window.devicePixelRatio})}bv(t,e,i){let n=this.gv();t.fillStyle=this._v.N().layout.panes.separatorColor,t.fillRect(e,i,n.width,n.height)}Pt(){this.vv(),this._v.N().layout.panes.enableResize!==this.lv&&(this.lv=this._v.N().layout.panes.enableResize,this.lv?this.mv():(this.hv!==null&&(this.pv.removeChild(this.hv.Sv),this.pv.removeChild(this.hv.xv),this.hv=null),this.av!==null&&(this.av.m(),this.av=null)))}mv(){let t=document.createElement("div"),e=t.style;e.position="fixed",e.display="none",e.zIndex="49",e.top="0",e.left="0",e.width="100%",e.height="100%",e.cursor="row-resize",this.pv.appendChild(t);let i=document.createElement("div"),n=i.style;n.position="absolute",n.zIndex="50",n.top="-4px",n.height="9px",n.width="100%",n.backgroundColor="",n.cursor="row-resize",this.pv.appendChild(i);let o={yp:this.Cv.bind(this),tv:this.yv.bind(this),$p:this.Pv.bind(this),Hp:this.Pv.bind(this),Ep:this.kv.bind(this),Vp:this.kv.bind(this),Op:this.Tv.bind(this),Lp:this.Tv.bind(this)};this.av=new Ii(i,o,{Dp:()=>!1,Ip:()=>!0}),this.hv={xv:i,Sv:t}}vv(){this.pv.style.backgroundColor=this._v.N().layout.panes.separatorColor}Cv(t){this.hv!==null&&(this.hv.xv.style.backgroundColor=this._v.N().layout.panes.separatorHoverColor)}yv(t){this.hv!==null&&this.ov===null&&(this.hv.xv.style.backgroundColor="")}Pv(t){if(this.hv===null)return;let e=this.uv.Rv().N_()+this.dv.Rv().N_(),i=e/(this.uv.Mv().height+this.dv.Mv().height),n=30*i;e<=2*n||(this.ov={Dv:t.pageY,Iv:this.uv.Rv().N_(),Vv:e-n,Bv:e,Ev:i,Av:n},this.hv.Sv.style.display="block")}kv(t){let e=this.ov;if(e===null)return;let i=(t.pageY-e.Dv)*e.Ev,n=ds(e.Iv+i,e.Av,e.Vv);this.uv.Rv().F_(n),this.dv.Rv().F_(e.Bv-n),this._v.Qt().Ta()}Tv(t){this.ov!==null&&this.hv!==null&&(this.ov=null,this.hv.Sv.style.display="none")}};function mo(s,t){return s.Lv-t.Lv}function yo(s,t,e){let i=(s.Lv-t.Lv)/(s.wt-t.wt);return Math.sign(i)*Math.min(Math.abs(i),e)}var br=class{constructor(t,e,i,n){this.zv=null,this.Ov=null,this.Nv=null,this.Fv=null,this.Wv=null,this.Hv=0,this.Uv=0,this.$v=t,this.jv=e,this.qv=i,this.Ps=n}Yv(t,e){if(this.zv!==null){if(this.zv.wt===e)return void(this.zv.Lv=t);if(Math.abs(this.zv.Lv-t)<this.Ps)return}this.Fv=this.Nv,this.Nv=this.Ov,this.Ov=this.zv,this.zv={wt:e,Lv:t}}we(t,e){if(this.zv===null||this.Ov===null||e-this.zv.wt>50)return;let i=0,n=yo(this.zv,this.Ov,this.jv),o=mo(this.zv,this.Ov),r=[n],l=[o];if(i+=o,this.Nv!==null){let c=yo(this.Ov,this.Nv,this.jv);if(Math.sign(c)===Math.sign(n)){let h=mo(this.Ov,this.Nv);if(r.push(c),l.push(h),i+=h,this.Fv!==null){let u=yo(this.Nv,this.Fv,this.jv);if(Math.sign(u)===Math.sign(n)){let d=mo(this.Nv,this.Fv);r.push(u),l.push(d),i+=d}}}}let a=0;for(let c=0;c<r.length;++c)a+=l[c]/i*r[c];Math.abs(a)<this.$v||(this.Wv={Lv:t,wt:e},this.Uv=a,this.Hv=function(c,h){let u=Math.log(h);return Math.log(1*u/-c)/u}(Math.abs(a),this.qv))}Xc(t){let e=F(this.Wv),i=this.Kv(t);return e.Lv+this.Uv*(Math.pow(this.qv,i)-1)/Math.log(this.qv)}sr(t){this.Wv!==null&&(this.Wv.Lv=this.Wv.Lv-t)}Gc(t){return this.Wv===null||this.Kv(t)===this.Hv}Kv(t){let e=F(this.Wv),i=Math.max(0,t-e.wt);return Math.min(i,this.Hv)}},mr=class{constructor(t,e){this.Zv=void 0,this.Gv=void 0,this.Xv=void 0,this.vn=!1,this.Jv=t,this.Qv=e,this.tm()}Pt(){this.tm()}im(){this.Zv&&this.Jv.removeChild(this.Zv),this.Gv&&this.Jv.removeChild(this.Gv),this.Zv=void 0,this.Gv=void 0}nm(){return this.vn!==this.sm()||this.Xv!==this.rm()}rm(){return this.Qv.Qt().Xi().J(this.Qv.N().layout.textColor)>160?"dark":"light"}sm(){return this.Qv.N().layout.attributionLogo}hm(){let t=new URL(location.href);return t.hostname?"&utm_source="+t.hostname+t.pathname:""}tm(){this.nm()&&(this.im(),this.vn=this.sm(),this.vn&&(this.Xv=this.rm(),this.Gv=document.createElement("style"),this.Gv.innerText="a#tv-attr-logo{--fill:#131722;--stroke:#fff;position:absolute;left:10px;bottom:10px;height:19px;width:35px;margin:0;padding:0;border:0;z-index:3;}a#tv-attr-logo[data-dark]{--fill:#D1D4DC;--stroke:#131722;}",this.Zv=document.createElement("a"),this.Zv.href=`https://www.tradingview.com/?utm_medium=lwc-link&utm_campaign=lwc-chart${this.hm()}&utm_content=lwc-5.3.0`,this.Zv.title="Charting by TradingView",this.Zv.id="tv-attr-logo",this.Zv.target="_blank",this.Zv.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="35" height="19" fill="none"><g fill-rule="evenodd" clip-path="url(#a)" clip-rule="evenodd"><path fill="var(--stroke)" d="M2 0H0v10h6v9h21.4l.5-1.3 6-15 1-2.7H23.7l-.5 1.3-.2.6a5 5 0 0 0-7-.9V0H2Zm20 17h4l5.2-13 .8-2h-7l-1 2.5-.2.5-1.5 3.8-.3.7V17Zm-.8-10a3 3 0 0 0 .7-2.7A3 3 0 1 0 16.8 7h4.4ZM14 7V2H2v6h6v9h4V7h2Z"/><path fill="var(--fill)" d="M14 2H2v6h6v9h6V2Zm12 15h-7l6-15h7l-6 15Zm-7-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/></g><defs><clipPath id="a"><path fill="var(--stroke)" d="M0 0h35v19H0z"/></clipPath></defs></svg>',this.Zv.toggleAttribute("data-dark",this.Xv==="dark"),this.Jv.appendChild(this.Gv),this.Jv.appendChild(this.Zv)))}};function hi(s,t){let e=F(s.ownerDocument).createElement("canvas");s.appendChild(e);let i=ro(e,{type:"device-pixel-content-box",options:{allowResizeObserver:!0},transform:(n,o)=>({width:Math.max(n.width,o.width),height:Math.max(n.height,o.height)})});return i.resizeCanvasElement(t),i}function ui(s){s.width=1,s.height=1,s.getContext("2d")?.clearRect(0,0,1,1)}function Js(s,t,e,i){s.Yh&&s.Yh(t,e,i)}function hs(s,t,e,i){s.st(t,e,i)}function yr(s,t,e,i){Vc(s(e,i),t,i)}function Vc(s,t,e){for(let i of s){let n=i.Tt(e);n!==null&&t(n)}}function go(s,t){return e=>function(i){return i.Ft!==void 0}(e)?(e.Ft()?.vl()??"")!==t?[]:e.tl?.(s)??[]:[]}function uc(s,t,e,i){if(!s.length)return;let n=0,o=s[0].$t(i,!0),r=t===1?e/2-(s[0].Hi()-o/2):s[0].Hi()-o/2-e/2;r=Math.max(0,r);for(let l=1;l<s.length;l++){let a=s[l],c=s[l-1],h=c.$t(i,!1),u=a.Hi(),d=c.Hi();if(t===1?u>d-h:u<d+h){let p=d-h*t;a.Ui(p);let f=p-t*h/2;if((t===1?f<0:f>e)&&r>0){let b=t===1?-1-f:f-e,m=Math.min(b,r);for(let y=n;y<s.length;y++)s[y].Ui(s[y].Hi()+t*m);r-=m}}else n=l,r=t===1?d-h-u:u-(d+h)}}var mn=class{constructor(t,e,i,n){this.Ki=null,this.am=null,this.lm=!1,this.om=new ai(200),this._m=null,this.um=0,this.dm=!1,this.fm=()=>{this.dm||this.yt.pm().Qt().wr()},this.vm=()=>{this.dm||this.yt.pm().Qt().wr()},this.yt=t,this.yn=e,this.To=e.layout,this.Cd=i,this.wm=n==="left",this.Mm=go("normal",n),this.gm=go("top",n),this.bm=go("bottom",n),this.pv=document.createElement("div"),this.pv.style.height="100%",this.pv.style.overflow="hidden",this.pv.style.width="25px",this.pv.style.left="0",this.pv.style.position="relative",this.Sm=hi(this.pv,ut({width:16,height:16})),this.Sm.subscribeSuggestedBitmapSizeChanged(this.fm);let o=this.Sm.canvasElement;o.style.position="absolute",o.style.zIndex="1",o.style.left="0",o.style.top="0",this.xm=hi(this.pv,ut({width:16,height:16})),this.xm.subscribeSuggestedBitmapSizeChanged(this.vm);let r=this.xm.canvasElement;r.style.position="absolute",r.style.zIndex="2",r.style.left="0",r.style.top="0";let l={$p:this.Pv.bind(this),Hp:this.Pv.bind(this),Ep:this.kv.bind(this),Vp:this.kv.bind(this),jp:this.Cm.bind(this),Op:this.Tv.bind(this),Lp:this.Tv.bind(this),wp:this.ym.bind(this),fp:this.ym.bind(this),yp:this.Pm.bind(this),tv:this.yv.bind(this)};this.av=new Ii(this.xm.canvasElement,l,{Dp:()=>!this.yn.handleScroll.vertTouchDrag,Ip:()=>!0})}m(){this.av.m(),this.xm.unsubscribeSuggestedBitmapSizeChanged(this.vm),ui(this.xm.canvasElement),this.xm.dispose(),this.Sm.unsubscribeSuggestedBitmapSizeChanged(this.fm),ui(this.Sm.canvasElement),this.Sm.dispose(),this.Ki!==null&&this.Ki.o_().u(this),this.Ki=null}wv(){return this.pv}P(){return this.To.fontSize}km(){let t=this.Cd.N();return this._m!==t.k&&(this.om.Os(),this._m=t.k),t}Tm(){if(this.Ki===null)return 0;let t=0,e=this.km(),i=F(this.Sm.canvasElement.getContext("2d",{colorSpace:this.yt.pm().N().layout.colorSpace}));i.save();let n=this.Ki.Ll();i.font=this.Rm(),n.length>0&&(t=Math.max(this.om.Ii(i,n[0].so),this.om.Ii(i,n[n.length-1].so)));let o=this.Dm();for(let c=o.length;c--;){let h=this.om.Ii(i,o[c].ri());h>t&&(t=h)}let r=this.Ki.Lt();if(r!==null&&this.am!==null&&(l=this.yn.crosshair).mode!==2&&l.horzLine.visible&&l.horzLine.labelVisible){let c=this.Ki.Tn(1,r),h=this.Ki.Tn(this.am.height-2,r);t=Math.max(t,this.om.Ii(i,this.Ki.Ji(Math.floor(Math.min(c,h))+.11111111111111,r)),this.om.Ii(i,this.Ki.Ji(Math.ceil(Math.max(c,h))-.11111111111111,r)))}var l;i.restore();let a=t||34;return pr(Math.ceil(e.S+e.C+e.V+e.B+5+a))}Im(t){this.am!==null&&we(this.am,t)||(this.am=t,this.dm=!0,this.Sm.resizeCanvasElement(t),this.xm.resizeCanvasElement(t),this.dm=!1,this.pv.style.width=`${t.width}px`,this.pv.style.height=`${t.height}px`)}Vm(){return F(this.am).width}un(t){this.Ki!==t&&(this.Ki!==null&&this.Ki.o_().u(this),this.Ki=t,t.o_().i(this.mo.bind(this),this))}Ft(){return this.Ki}Os(){let t=this.yt.Rv();this.yt.pm().Qt().hu(t,F(this.Ft()))}Bm(t){if(this.am===null)return;let e={colorSpace:this.yt.pm().N().layout.colorSpace};if(t!==1){this.Em(),this.Sm.applySuggestedBitmapSize();let n=$e(this.Sm,e);n!==null&&(n.useBitmapCoordinateSpace(o=>{this.Am(o),this.Lm(o)}),this.yt.zm(n,this.bm),this.Om(n),this.yt.zm(n,this.Mm),this.Nm(n))}this.xm.applySuggestedBitmapSize();let i=$e(this.xm,e);i!==null&&(i.useBitmapCoordinateSpace(({context:n,bitmapSize:o})=>{n.clearRect(0,0,o.width,o.height)}),this.Fm(i),this.yt.zm(i,this.gm))}gv(){return this.Sm.bitmapSize}bv(t,e,i,n){let o=this.gv();if(o.width>0&&o.height>0&&(t.drawImage(this.Sm.canvasElement,e,i),n)){let r=this.xm.canvasElement;t.drawImage(r,e,i)}}Pt(){this.Ki?.Ll()}Pv(t){if(this.Ki===null||this.Ki.Gi()||!this.yn.handleScale.axisPressedMouseMove.price)return;let e=this.yt.pm().Qt(),i=this.yt.Rv();this.lm=!0,e.J_(i,this.Ki,t.localY)}kv(t){if(this.Ki===null||!this.yn.handleScale.axisPressedMouseMove.price)return;let e=this.yt.pm().Qt(),i=this.yt.Rv(),n=this.Ki;e.Q_(i,n,t.localY)}Cm(){if(this.Ki===null||!this.yn.handleScale.axisPressedMouseMove.price)return;let t=this.yt.pm().Qt(),e=this.yt.Rv(),i=this.Ki;this.lm&&(this.lm=!1,t.tu(e,i))}Tv(t){if(this.Ki===null||!this.yn.handleScale.axisPressedMouseMove.price)return;let e=this.yt.pm().Qt(),i=this.yt.Rv();this.lm=!1,e.tu(i,this.Ki)}ym(t){this.yn.handleScale.axisDoubleClickReset.price&&this.Os()}Pm(t){this.Ki!==null&&(!this.yt.pm().Qt().N().handleScale.axisPressedMouseMove.price||this.Ki.qe()||this.Ki.Oo()||this.Wm(1))}yv(t){this.Wm(0)}Dm(){let t=[],e=this.Ki===null?void 0:this.Ki;return(i=>{for(let n=0;n<i.length;++n){let o=i[n].qn(this.yt.Rv(),e);for(let r=0;r<o.length;r++)t.push(o[r])}})(this.yt.Rv().Dt()),t}Am({context:t,bitmapSize:e}){let{width:i,height:n}=e,o=this.yt.Rv().Qt(),r=o.$(),l=o.cf();r===l?wn(t,0,0,i,n,r):Ic(t,0,0,i,n,r,l)}Lm({context:t,bitmapSize:e,horizontalPixelRatio:i}){if(this.am===null||this.Ki===null||!this.Ki.N().borderVisible)return;t.fillStyle=this.Ki.N().borderColor;let n=Math.max(1,Math.floor(this.km().S*i)),o;o=this.wm?e.width-n:0,t.fillRect(o,0,n,e.height)}Om(t){if(this.am===null||this.Ki===null)return;let e=this.Ki.Ll(),i=this.Ki.N(),n=this.km(),o=this.wm?this.am.width-n.C:0;i.borderVisible&&i.ticksVisible&&t.useBitmapCoordinateSpace(({context:r,horizontalPixelRatio:l,verticalPixelRatio:a})=>{r.fillStyle=i.borderColor;let c=Math.max(1,Math.floor(a)),h=Math.floor(.5*a),u=Math.round(n.C*l);r.beginPath();for(let d of e)r.rect(Math.floor(o*l),Math.round(d.Il*a)-h,u,c);r.fill()}),t.useMediaCoordinateSpace(({context:r})=>{r.font=this.Rm(),r.fillStyle=i.textColor??this.To.textColor,r.textAlign=this.wm?"right":"left",r.textBaseline="middle";let l=this.wm?Math.round(o-n.V):Math.round(o+n.C+n.V),a=e.map(c=>this.om.Di(r,c.so));for(let c=e.length;c--;){let h=e[c];r.fillText(h.so,l,h.Il+a[c])}})}Em(){if(this.am===null||this.Ki===null)return;let t=this.am.height/2,e=[],i=this.Ki.Dt().slice(),n=this.yt.Rv(),o=this.km();this.Ki===n.Gs()&&this.yt.Rv().Dt().forEach(a=>{n.Zs(a)&&i.push(a)});let r=this.Ki.Pl()[0],l=this.Ki;i.forEach(a=>{let c=a.qn(n,l);c.forEach(h=>{h.$i()&&h.Wi()===null&&(h.Ui(null),e.push(h))}),r===a&&c.length>0&&(t=c[0].Ei())}),this.Ki.N().alignLabels&&this.Hm(e,o,t)}Hm(t,e,i){if(this.am===null)return;let n=t.filter(r=>r.Ei()<=i),o=t.filter(r=>r.Ei()>i);n.sort((r,l)=>l.Ei()-r.Ei()),n.length&&o.length&&o.push(n[0]),o.sort((r,l)=>r.Ei()-l.Ei());for(let r of t){let l=Math.floor(r.$t(e)/2),a=r.Ei();a>-l&&a<l&&r.Ui(l),a>this.am.height-l&&a<this.am.height+l&&r.Ui(this.am.height-l)}uc(n,1,this.am.height,e),uc(o,-1,this.am.height,e)}Nm(t){if(this.am===null)return;let e=this.Dm(),i=this.km(),n=this.wm?"right":"left";e.forEach(o=>{o.ji()&&o.Tt(F(this.Ki)).st(t,i,this.om,n)})}Fm(t){if(this.am===null||this.Ki===null)return;let e=this.yt.pm().Qt(),i=[],n=this.yt.Rv(),o=e.Ad().qn(n,this.Ki);o.length&&i.push(o);let r=this.km(),l=this.wm?"right":"left";i.forEach(a=>{a.forEach(c=>{c.Tt(F(this.Ki)).st(t,r,this.om,l)})})}Wm(t){this.pv.style.cursor=t===1?"ns-resize":"default"}mo(){let t=this.Tm();this.um<t&&this.yt.pm().Qt().Ta(),this.um=t}Rm(){return gs(this.To.fontSize,this.To.fontFamily)}};function Vp(s,t){return s.Ja?.(t)??[]}function vo(s,t){return s.jn?.(t)??[]}function dc(s,t){return s.cn?.(t)??[]}function jp(s,t){return s.Ya?.(t)??[]}var gr=class s{constructor(t,e){this.am=ut({width:0,height:0}),this.Um=null,this.$m=null,this.jm=null,this.qm=null,this.Ym=!1,this.Km=new gt,this.Zm=new gt,this.Gm=0,this.Xm=!1,this.Jm=null,this.Qm=!1,this.tw=null,this.iw=null,this.dm=!1,this.fm=()=>{this.dm||this.nw===null||this.sn().wr()},this.vm=()=>{this.dm||this.nw===null||this.sn().wr()},this.Qv=t,this.nw=e,this.nw.vu().i(this.sw.bind(this),this,!0),this.ew=document.createElement("td"),this.ew.style.padding="0",this.ew.style.position="relative";let i=document.createElement("div");i.style.width="100%",i.style.height="100%",i.style.position="relative",i.style.overflow="hidden",this.rw=document.createElement("td"),this.rw.style.padding="0",this.hw=document.createElement("td"),this.hw.style.padding="0",this.ew.appendChild(i),this.Sm=hi(i,ut({width:16,height:16})),this.Sm.subscribeSuggestedBitmapSizeChanged(this.fm);let n=this.Sm.canvasElement;n.style.position="absolute",n.style.zIndex="1",n.style.left="0",n.style.top="0",this.xm=hi(i,ut({width:16,height:16})),this.xm.subscribeSuggestedBitmapSizeChanged(this.vm);let o=this.xm.canvasElement;o.style.position="absolute",o.style.zIndex="2",o.style.left="0",o.style.top="0",this.fv=document.createElement("tr"),this.fv.appendChild(this.rw),this.fv.appendChild(this.ew),this.fv.appendChild(this.hw),this.aw(),this.av=new Ii(this.xm.canvasElement,this,{Dp:()=>this.Jm===null&&!this.Qv.N().handleScroll.vertTouchDrag,Ip:()=>this.Jm===null&&!this.Qv.N().handleScroll.horzTouchDrag})}m(){this.Um!==null&&this.Um.m(),this.$m!==null&&this.$m.m(),this.jm=null,this.xm.unsubscribeSuggestedBitmapSizeChanged(this.vm),ui(this.xm.canvasElement),this.xm.dispose(),this.Sm.unsubscribeSuggestedBitmapSizeChanged(this.fm),ui(this.Sm.canvasElement),this.Sm.dispose(),this.nw!==null&&(this.nw.vu().u(this),this.nw.m()),this.av.m()}Rv(){return F(this.nw)}lw(t){this.nw!==null&&this.nw.vu().u(this),this.nw=t,this.nw!==null&&this.nw.vu().i(s.prototype.sw.bind(this),this,!0),this.aw(),this.Qv.cv().indexOf(this)===this.Qv.cv().length-1?(this.jm=this.jm??new mr(this.ew,this.Qv),this.jm.Pt()):(this.jm?.im(),this.jm=null)}pm(){return this.Qv}wv(){return this.fv}aw(){if(this.nw!==null&&(this.ow(),this.sn().Jn().length!==0)){if(this.Um!==null){let t=this.nw.G_();this.Um.un(F(t))}if(this.$m!==null){let t=this.nw.X_();this.$m.un(F(t))}}}_w(){this.Um!==null&&this.Um.Pt(),this.$m!==null&&this.$m.Pt()}N_(){return this.nw!==null?this.nw.N_():0}F_(t){this.nw&&this.nw.F_(t)}yp(t){if(!this.nw)return;this.uw();let e=t.localX,i=t.localY;this.cw(e,i,t)}$p(t){this.uw(),this.dw(),this.cw(t.localX,t.localY,t)}Pp(t){if(!this.nw)return;this.uw();let e=t.localX,i=t.localY;this.cw(e,i,t)}Np(t){this.nw!==null&&(this.uw(),this.cw(t.localX,t.localY,t),this.fw(t))}wp(t){this.nw!==null&&this.pw(this.Zm,t)}fp(t){this.wp(t)}Ep(t){this.uw(),this.mw(t),this.cw(t.localX,t.localY,t)}Op(t){this.nw!==null&&(this.uw(),this.Xm=!1,this.ww(t))}zp(t){this.nw!==null&&this.fw(t)}iv(t){if(this.Xm=!0,this.Jm===null){let e={x:t.localX,y:t.localY};this.Mw(e,e,t)}}tv(t){this.nw!==null&&(this.uw(),this.nw.Qt().Vd(null),this.gw())}bw(){return this.Km}Sw(){return this.Zm}Kp(){this.Gm=1,this.sn().cs()}Zp(t,e){if(!this.Qv.N().handleScale.pinch)return;let i=5*(e-this.Gm);this.Gm=e,this.sn().$d(t._t,i)}Hp(t){this.Xm=!1,this.Qm=this.Jm!==null,this.dw();let e=this.sn().Ad();this.Jm!==null&&e.It()&&(this.tw={x:e.ni(),y:e.si()},this.Jm={x:t.localX,y:t.localY})}Vp(t){if(this.nw===null)return;let e=t.localX,i=t.localY;if(this.Jm!==null){this.Qm=!1;let n=F(this.tw),o=n.x+(e-this.Jm.x),r=n.y+(i-this.Jm.y);return void this.cw(o,r,t)}this.mw(t)}Lp(t){this.pm().N().trackingMode.exitMode===0&&(this.Qm=!0),this.xw(),this.ww(t)}Qs(t,e){let i=this.nw;return i===null?null:Wc(i,t,e)}Cw(t,e){F(e==="left"?this.Um:this.$m).Im(ut({width:t,height:this.am.height}))}Mv(){return this.am}Im(t){we(this.am,t)||(this.am=t,this.dm=!0,this.Sm.resizeCanvasElement(t),this.xm.resizeCanvasElement(t),this.dm=!1,this.ew.style.width=t.width+"px",this.ew.style.height=t.height+"px")}yw(){let t=F(this.nw);t.K_(t.G_()),t.K_(t.X_());for(let e of t.Pl())if(t.Zs(e)){let i=e.Ft();i!==null&&t.K_(i),e.Nn()}for(let e of t.wu())e.Nn()}gv(){return this.Sm.bitmapSize}bv(t,e,i,n){let o=this.gv();if(o.width>0&&o.height>0&&(t.drawImage(this.Sm.canvasElement,e,i),n)){let r=this.xm.canvasElement;t!==null&&t.drawImage(r,e,i)}}Bm(t){if(t===0||this.nw===null)return;t>1&&this.yw(),this.Um!==null&&this.Um.Bm(t),this.$m!==null&&this.$m.Bm(t);let e={colorSpace:this.Qv.N().layout.colorSpace};if(t!==1){this.Sm.applySuggestedBitmapSize();let n=$e(this.Sm,e);n!==null&&(n.useBitmapCoordinateSpace(o=>{this.Am(o)}),this.nw&&(this.Pw(n,Vp),this.kw(n),this.Pw(n,vo),this.Pw(n,dc)))}this.xm.applySuggestedBitmapSize();let i=$e(this.xm,e);i!==null&&(i.useBitmapCoordinateSpace(({context:n,bitmapSize:o})=>{n.clearRect(0,0,o.width,o.height)}),this.Tw(i),this.Pw(i,jp),this.Pw(i,dc))}Rw(){return this.Um}Dw(){return this.$m}zm(t,e){this.Pw(t,e)}sw(){this.nw!==null&&this.nw.vu().u(this),this.nw=null}fw(t){this.pw(this.Km,t)}pw(t,e){let i=e.localX,n=e.localY;t.v()&&t.p(this.sn().Et().Vc(i),{x:i,y:n},e)}Am({context:t,bitmapSize:e}){let{width:i,height:n}=e,o=this.sn(),r=o.$(),l=o.cf();r===l?wn(t,0,0,i,n,l):Ic(t,0,0,i,n,r,l)}kw(t){let e=F(this.nw),i=e.mu().Mr().Tt(e);i!==null&&i.st(t,!1)}Tw(t){this.Iw(t,vo,hs,this.sn().Ad())}Pw(t,e){let i=F(this.nw),n=e===vo?this.Vw():null,o=n===null?null:this.Bw(n,i),r=i.wu();if(o===null||n===null){let c=i.ou();return this.Ew(t,e,Js,r,c),void this.Ew(t,e,hs,r,c)}let l=i.Dt(),a=c=>c===n?o.Xa:void 0;this.Ew(t,e,Js,r,l,a),this.Ew(t,e,hs,r,l,a),this.Iw(t,e,Js,n,o.Ya),this.Iw(t,e,hs,n,o.Ya)}Ew(t,e,i,n,o,r){for(let l of n)this.Iw(t,e,i,l);if(r!==void 0)for(let l of o)this.Iw(t,e,i,l,r(l));else for(let l of o)this.Iw(t,e,i,l)}Vw(){let t=F(this.nw),e=t.Qt().uu()?._u;if(!t.Qt().N().hoveredSeriesOnTop||e===void 0)return null;for(let i of t.Dt())if(i===e)return i;return null}Bw(t,e){let i=t.Ga?.(e)??null;return i===null||i.Ya.length===0?null:i}Iw(t,e,i,n,o){let r=F(this.nw),l=r.Qt().uu(),a=l!==null&&l._u===n,c=l!==null&&a&&l.gu!==void 0?l.gu.ne:void 0,h=u=>i(u,t,a,c);o===void 0?yr(e,h,n,r):Vc(o,h,r)}ow(){if(this.nw===null)return;let t=this.Qv,e=this.nw.G_().N().visible,i=this.nw.X_().N().visible;e||this.Um===null||(this.rw.removeChild(this.Um.wv()),this.Um.m(),this.Um=null),i||this.$m===null||(this.hw.removeChild(this.$m.wv()),this.$m.m(),this.$m=null);let n=t.Qt().nf();e&&this.Um===null&&(this.Um=new mn(this,t.N(),n,"left"),this.rw.appendChild(this.Um.wv())),i&&this.$m===null&&(this.$m=new mn(this,t.N(),n,"right"),this.hw.appendChild(this.$m.wv()))}Aw(t){return t.nv&&this.Xm||this.Jm!==null}cw(t,e,i){t=Math.max(0,Math.min(t,this.am.width-1)),e=Math.max(0,Math.min(e,this.am.height-1)),this.sn().Xd(t,e,i,F(this.nw))}gw(){this.sn().Qd()}xw(){this.Qm&&(this.Jm=null,this.gw())}Mw(t,e,i){this.Jm=t,this.Qm=!1,this.cw(e.x,e.y,i);let n=this.sn().Ad();this.tw={x:n.ni(),y:n.si()}}sn(){return this.Qv.Qt()}ww(t){if(!this.Ym)return;let e=this.sn(),i=this.Rv();if(e.su(i,i.kn()),this.qm=null,this.Ym=!1,e.Kd(),this.iw!==null){let n=performance.now(),o=e.Et();this.iw.we(o.Oc(),n),this.iw.Gc(n)||e.ps(this.iw)}}uw(){this.Jm=null}dw(){if(this.nw){if(this.sn().cs(),document.activeElement!==document.body&&document.activeElement!==document.documentElement)F(document.activeElement).blur();else{let t=document.getSelection();t!==null&&t.removeAllRanges()}!this.nw.kn().Gi()&&this.sn().Et().Gi()}}mw(t){if(this.nw===null)return;let e=this.sn(),i=e.Et();if(i.Gi())return;let n=this.Qv.N(),o=n.handleScroll,r=n.kineticScroll;if((!o.pressedMouseMove||t.nv)&&(!o.horzTouchDrag&&!o.vertTouchDrag||!t.nv))return;let l=this.nw.kn(),a=performance.now();if(this.qm!==null||this.Aw(t)||(this.qm={x:t.clientX,y:t.clientY,Rf:a,Lw:t.localX,zw:t.localY}),this.qm!==null&&!this.Ym&&(this.qm.x!==t.clientX||this.qm.y!==t.clientY)){if(t.nv&&r.touch||!t.nv&&r.mouse){let c=i.wl();this.iw=new br(.2/c,7/c,.997,15/c),this.iw.Yv(i.Nc(),this.qm.Rf)}else this.iw=null;l.Gi()||e.iu(this.nw,l,t.localY),e.qd(t.localX),this.Ym=!0}this.Ym&&(l.Gi()||e.nu(this.nw,l,t.localY),e.Yd(t.localX),this.iw!==null&&this.iw.Yv(i.Nc(),a))}},yn=class{constructor(t,e,i,n,o){this.xt=!0,this.am=ut({width:0,height:0}),this.fm=()=>this.Bm(3),this.wm=t==="left",this.Cd=i.nf,this.yn=e,this.Ow=n,this.Nw=o,this.pv=document.createElement("div"),this.pv.style.width="25px",this.pv.style.height="100%",this.pv.style.overflow="hidden",this.Sm=hi(this.pv,ut({width:16,height:16})),this.Sm.subscribeSuggestedBitmapSizeChanged(this.fm)}m(){this.Sm.unsubscribeSuggestedBitmapSizeChanged(this.fm),ui(this.Sm.canvasElement),this.Sm.dispose()}wv(){return this.pv}Mv(){return this.am}Im(t){we(this.am,t)||(this.am=t,this.Sm.resizeCanvasElement(t),this.pv.style.width=`${t.width}px`,this.pv.style.height=`${t.height}px`,this.xt=!0)}Bm(t){if(t<3&&!this.xt||this.am.width===0||this.am.height===0)return;this.xt=!1,this.Sm.applySuggestedBitmapSize();let e=$e(this.Sm,{colorSpace:this.yn.layout.colorSpace});e!==null&&e.useBitmapCoordinateSpace(i=>{this.Am(i),this.Lm(i)})}gv(){return this.Sm.bitmapSize}bv(t,e,i){let n=this.gv();n.width>0&&n.height>0&&t.drawImage(this.Sm.canvasElement,e,i)}Lm({context:t,bitmapSize:e,horizontalPixelRatio:i,verticalPixelRatio:n}){if(!this.Ow())return;t.fillStyle=this.yn.timeScale.borderColor;let o=Math.floor(this.Cd.N().S*i),r=Math.floor(this.Cd.N().S*n),l=this.wm?e.width-o:0;t.fillRect(l,0,o,r)}Am({context:t,bitmapSize:e}){wn(t,0,0,e.width,e.height,this.Nw())}};function Kr(s){return t=>t.il?.(s)??[]}var Hp=Kr("normal"),Kp=Kr("top"),Qp=Kr("bottom"),vr=class{constructor(t,e){this.Fw=null,this.Ww=null,this.M=null,this.Hw=!1,this.am=ut({width:0,height:0}),this.Uw=new gt,this.om=new ai(5),this.dm=!1,this.fm=()=>{this.dm||this.Qv.Qt().wr()},this.vm=()=>{this.dm||this.Qv.Qt().wr()},this.Qv=t,this.yu=e,this.yn=t.N().layout,this.Zv=document.createElement("tr"),this.$w=document.createElement("td"),this.$w.style.padding="0",this.jw=document.createElement("td"),this.jw.style.padding="0",this.pv=document.createElement("td"),this.pv.style.height="25px",this.pv.style.padding="0",this.qw=document.createElement("div"),this.qw.style.width="100%",this.qw.style.height="100%",this.qw.style.position="relative",this.qw.style.overflow="hidden",this.pv.appendChild(this.qw),this.Sm=hi(this.qw,ut({width:16,height:16})),this.Sm.subscribeSuggestedBitmapSizeChanged(this.fm);let i=this.Sm.canvasElement;i.style.position="absolute",i.style.zIndex="1",i.style.left="0",i.style.top="0",this.xm=hi(this.qw,ut({width:16,height:16})),this.xm.subscribeSuggestedBitmapSizeChanged(this.vm);let n=this.xm.canvasElement;n.style.position="absolute",n.style.zIndex="2",n.style.left="0",n.style.top="0",this.Zv.appendChild(this.$w),this.Zv.appendChild(this.pv),this.Zv.appendChild(this.jw),this.Yw(),this.Qv.Qt().O_().i(this.Yw.bind(this),this),this.av=new Ii(this.xm.canvasElement,this,{Dp:()=>!0,Ip:()=>!this.Qv.N().handleScroll.horzTouchDrag})}m(){this.av.m(),this.Fw!==null&&this.Fw.m(),this.Ww!==null&&this.Ww.m(),this.xm.unsubscribeSuggestedBitmapSizeChanged(this.vm),ui(this.xm.canvasElement),this.xm.dispose(),this.Sm.unsubscribeSuggestedBitmapSizeChanged(this.fm),ui(this.Sm.canvasElement),this.Sm.dispose()}wv(){return this.Zv}Kw(){return this.Fw}Zw(){return this.Ww}$p(t){if(this.Hw)return;this.Hw=!0;let e=this.Qv.Qt();!e.Et().Gi()&&this.Qv.N().handleScale.axisPressedMouseMove.time&&e.Ud(t.localX)}Hp(t){this.$p(t)}jp(){let t=this.Qv.Qt();!t.Et().Gi()&&this.Hw&&(this.Hw=!1,this.Qv.N().handleScale.axisPressedMouseMove.time&&t.Gd())}Ep(t){let e=this.Qv.Qt();!e.Et().Gi()&&this.Qv.N().handleScale.axisPressedMouseMove.time&&e.Zd(t.localX)}Vp(t){this.Ep(t)}Op(){this.Hw=!1;let t=this.Qv.Qt();t.Et().Gi()&&!this.Qv.N().handleScale.axisPressedMouseMove.time||t.Gd()}Lp(){this.Op()}wp(){this.Qv.N().handleScale.axisDoubleClickReset.time&&this.Qv.Qt().ws()}fp(){this.wp()}yp(){this.Qv.Qt().N().handleScale.axisPressedMouseMove.time&&this.Wm(1)}tv(){this.Wm(0)}Mv(){return this.am}Gw(){return this.Uw}Xw(t,e,i){we(this.am,t)||(this.am=t,this.dm=!0,this.Sm.resizeCanvasElement(t),this.xm.resizeCanvasElement(t),this.dm=!1,this.pv.style.width=`${t.width}px`,this.pv.style.height=`${t.height}px`,this.Uw.p(t)),this.Fw!==null&&this.Fw.Im(ut({width:e,height:t.height})),this.Ww!==null&&this.Ww.Im(ut({width:i,height:t.height}))}Jw(){let t=this.Qw();return Math.ceil(t.S+t.C+t.P+t.A+t.I+t.tM)}Pt(){this.Qv.Qt().Et().Ll()}gv(){return this.Sm.bitmapSize}bv(t,e,i,n){let o=this.gv();if(o.width>0&&o.height>0&&(t.drawImage(this.Sm.canvasElement,e,i),n)){let r=this.xm.canvasElement;t.drawImage(r,e,i)}}Bm(t){if(t===0)return;let e={colorSpace:this.yn.colorSpace};if(t!==1){this.Sm.applySuggestedBitmapSize();let n=$e(this.Sm,e);n!==null&&(n.useBitmapCoordinateSpace(o=>{this.Am(o),this.Lm(o),this.iM(n,Qp)}),this.Om(n),this.iM(n,Hp)),this.Fw!==null&&this.Fw.Bm(t),this.Ww!==null&&this.Ww.Bm(t)}this.xm.applySuggestedBitmapSize();let i=$e(this.xm,e);i!==null&&(i.useBitmapCoordinateSpace(({context:n,bitmapSize:o})=>{n.clearRect(0,0,o.width,o.height)}),this.nM([...this.Qv.Qt().Jn(),this.Qv.Qt().Ad()],i),this.iM(i,Kp))}iM(t,e){let i=this.Qv.Qt().Jn();for(let n of i)yr(e,o=>Js(o,t,!1,void 0),n,void 0);for(let n of i)yr(e,o=>hs(o,t,!1,void 0),n,void 0)}Am({context:t,bitmapSize:e}){wn(t,0,0,e.width,e.height,this.Qv.Qt().cf())}Lm({context:t,bitmapSize:e,verticalPixelRatio:i}){if(this.Qv.N().timeScale.borderVisible){t.fillStyle=this.sM();let n=Math.max(1,Math.floor(this.Qw().S*i));t.fillRect(0,0,e.width,n)}}Om(t){let e=this.Qv.Qt().Et(),i=e.Ll();if(!i||i.length===0)return;let n=this.yu.maxTickMarkWeight(i),o=this.Qw(),r=e.N();r.borderVisible&&r.ticksVisible&&t.useBitmapCoordinateSpace(({context:l,horizontalPixelRatio:a,verticalPixelRatio:c})=>{l.strokeStyle=this.sM(),l.fillStyle=this.sM();let h=Math.max(1,Math.floor(a)),u=Math.floor(.5*a);l.beginPath();let d=Math.round(o.C*c);for(let p=i.length;p--;){let f=Math.round(i[p].coord*a);l.rect(f-u,0,h,d)}l.fill()}),t.useMediaCoordinateSpace(({context:l})=>{let a=o.S+o.C+o.A+o.P/2;l.textAlign="center",l.textBaseline="middle",l.fillStyle=this.H(),l.font=this.Rm();for(let c of i)if(c.weight<n){let h=c.needAlignCoordinate?this.eM(l,c.coord,c.label):c.coord;l.fillText(c.label,h,a)}this.Qv.N().timeScale.allowBoldLabels&&(l.font=this.rM());for(let c of i)if(c.weight>=n){let h=c.needAlignCoordinate?this.eM(l,c.coord,c.label):c.coord;l.fillText(c.label,h,a)}})}eM(t,e,i){let n=this.om.Ii(t,i),o=n/2,r=Math.floor(e-o)+.5;return r<0?e+=Math.abs(0-r):r+n>this.am.width&&(e-=Math.abs(this.am.width-(r+n))),e}nM(t,e){let i=this.Qw();for(let n of t)for(let o of n.dn())o.Tt().st(e,i)}sM(){return this.Qv.N().timeScale.borderColor}H(){return this.yn.textColor}F(){return this.yn.fontSize}Rm(){return gs(this.F(),this.yn.fontFamily)}rM(){return gs(this.F(),this.yn.fontFamily,"bold")}Qw(){this.M===null&&(this.M={S:1,L:NaN,A:NaN,I:NaN,tn:NaN,C:5,P:NaN,k:"",Qi:new ai,tM:0});let t=this.M,e=this.Rm();if(t.k!==e){let i=this.F();t.P=i,t.k=e,t.A=3*i/12,t.I=3*i/12,t.tn=9*i/12,t.L=0,t.tM=4*i/12,t.Qi.Os()}return this.M}Wm(t){this.pv.style.cursor=t===1?"ew-resize":"default"}Yw(){let t=this.Qv.Qt(),e=t.N();e.leftPriceScale.visible||this.Fw===null||(this.$w.removeChild(this.Fw.wv()),this.Fw.m(),this.Fw=null),e.rightPriceScale.visible||this.Ww===null||(this.jw.removeChild(this.Ww.wv()),this.Ww.m(),this.Ww=null);let i={nf:this.Qv.Qt().nf()},n=()=>e.leftPriceScale.borderVisible&&t.Et().N().borderVisible,o=()=>t.cf();e.leftPriceScale.visible&&this.Fw===null&&(this.Fw=new yn("left",e,i,n,o),this.$w.appendChild(this.Fw.wv())),e.rightPriceScale.visible&&this.Ww===null&&(this.Ww=new yn("right",e,i,n,o),this.jw.appendChild(this.Ww.wv()))}},Up=!!Fi&&!(!navigator.userAgentData||!Array.isArray(navigator.userAgentData.brands))&&navigator.userAgentData.brands.some(s=>s.brand.includes("Chromium"))&&!!Fi&&(navigator?.userAgentData?.platform?navigator.userAgentData.platform==="Windows":navigator.userAgent.toLowerCase().indexOf("win")>=0),xr=class{constructor(t,e,i){var n;this.hM=[],this.aM=[],this.lM=0,this.lo=0,this.P_=0,this.oM=0,this._M=0,this.uM=null,this.cM=!1,this.Km=new gt,this.Zm=new gt,this.bd=new gt,this.dM=null,this.fM=null,this.Jv=t,this.yn=e,this.yu=i,this.Zv=document.createElement("div"),this.Zv.classList.add("tv-lightweight-charts"),this.Zv.style.overflow="hidden",this.Zv.style.direction="ltr",this.Zv.style.width="100%",this.Zv.style.height="100%",(n=this.Zv).style.userSelect="none",n.style.webkitUserSelect="none",n.style.msUserSelect="none",n.style.MozUserSelect="none",n.style.webkitTapHighlightColor="transparent",this.pM=document.createElement("table"),this.pM.setAttribute("cellspacing","0"),this.Zv.appendChild(this.pM),this.vM=this.mM.bind(this),xo(this.yn)&&this.wM(!0),this.sn=new cr(this.xd.bind(this),this.yn,i),this.Qt().Ld().i(this.MM.bind(this),this),this.gM=new vr(this,this.yu),this.pM.appendChild(this.gM.wv());let o=e.autoSize&&this.bM(),r=this.yn.width,l=this.yn.height;if(o||r===0||l===0){let a=t.getBoundingClientRect();r=r||a.width,l=l||a.height}this.SM(r,l),this.xM(),t.appendChild(this.Zv),this.CM(),this.sn.Et().td().i(this.sn.Ta.bind(this.sn),this),this.sn.O_().i(this.sn.Ta.bind(this.sn),this)}Qt(){return this.sn}N(){return this.yn}cv(){return this.hM}yM(){return this.gM}m(){this.wM(!1),this.lM!==0&&window.cancelAnimationFrame(this.lM),this.sn.Ld().u(this),this.sn.Et().td().u(this),this.sn.O_().u(this),this.sn.m();for(let t of this.hM)this.pM.removeChild(t.wv()),t.bw().u(this),t.Sw().u(this),t.m();this.hM=[];for(let t of this.aM)this.PM(t);this.aM=[],F(this.gM).m(),this.Zv.parentElement!==null&&this.Zv.parentElement.removeChild(this.Zv),this.bd.m(),this.Km.m(),this.Zm.m(),this.kM()}SM(t,e,i=!1){if(this.lo===e&&this.P_===t)return;let n=function(l){let a=Math.floor(l.width),c=Math.floor(l.height);return ut({width:a-a%2,height:c-c%2})}(ut({width:t,height:e}));this.lo=n.height,this.P_=n.width;let o=this.lo+"px",r=this.P_+"px";if(this.TM()||(F(this.Zv).style.height=o,F(this.Zv).style.width=r),this.pM.style.height=o,this.pM.style.width=r,i){this.lM!==0&&(window.cancelAnimationFrame(this.lM),this.lM=0),this.cM=!1;let l=Ot.ys();this.uM!==null&&(l.Ss(this.uM),this.uM=null),this.RM(l,performance.now())}else this.sn.Ta()}Bm(t){t===void 0&&(t=Ot.ys());for(let e=0;e<this.hM.length;e++)this.hM[e].Bm(t._s(e).rs);this.yn.timeScale.visible&&this.gM.Bm(t.ls())}mr(t){let e=xo(this.yn);this.sn.mr(t);let i=xo(this.yn);i!==e&&this.wM(i),t.layout?.panes&&this.DM(),this.CM(),this.IM(t)}bw(){return this.Km}Sw(){return this.Zm}Ld(){return this.bd}VM(t=!1){this.uM!==null&&(this.RM(this.uM,performance.now()),this.uM=null);let e=this.BM(null),i=document.createElement("canvas");i.width=e.width,i.height=e.height;let n=F(i.getContext("2d"));return this.BM(n,t),i}EM(t){return t==="left"&&!this.AM()||t==="right"&&!this.LM()||this.hM.length===0?0:F(t==="left"?this.hM[0].Rw():this.hM[0].Dw()).Vm()}TM(){return this.yn.autoSize&&this.dM!==null}xv(){return this.Zv}zM(t){this.fM=t,this.fM?this.xv().style.setProperty("cursor",t):this.xv().style.removeProperty("cursor")}OM(){return this.fM}NM(t){return Ht(this.hM[t]).Mv()}DM(){this.aM.forEach(t=>{t.Pt()})}IM(t){(t.autoSize!==void 0||!this.dM||t.width===void 0&&t.height===void 0)&&(t.autoSize&&!this.dM&&this.bM(),t.autoSize===!1&&this.dM!==null&&this.kM(),t.autoSize||t.width===void 0&&t.height===void 0||this.SM(t.width||this.P_,t.height||this.lo))}BM(t,e){let i=0,n=0,o=this.hM[0],r=(a,c)=>{let h=0;for(let u=0;u<this.hM.length;u++){let d=this.hM[u],p=F(a==="left"?d.Rw():d.Dw()),f=p.gv();if(t!==null&&p.bv(t,c,h,e),h+=f.height,u<this.hM.length-1){let b=this.aM[u],m=b.gv();t!==null&&b.bv(t,c,h),h+=m.height}}};this.AM()&&(r("left",0),i+=F(o.Rw()).gv().width);for(let a=0;a<this.hM.length;a++){let c=this.hM[a],h=c.gv();if(t!==null&&c.bv(t,i,n,e),n+=h.height,a<this.hM.length-1){let u=this.aM[a],d=u.gv();t!==null&&u.bv(t,i,n),n+=d.height}}i+=o.gv().width,this.LM()&&(r("right",i),i+=F(o.Dw()).gv().width);let l=(a,c,h)=>{F(a==="left"?this.gM.Kw():this.gM.Zw()).bv(F(t),c,h)};if(this.yn.timeScale.visible){let a=this.gM.gv();if(t!==null){let c=0;this.AM()&&(l("left",c,n),c=F(o.Rw()).gv().width),this.gM.bv(t,c,n,e),c+=a.width,this.LM()&&l("right",c,n)}n+=a.height}return ut({width:i,height:n})}FM(){let t=0,e=0,i=0;for(let m of this.hM)this.AM()&&(e=Math.max(e,F(m.Rw()).Tm(),this.yn.leftPriceScale.minimumWidth)),this.LM()&&(i=Math.max(i,F(m.Dw()).Tm(),this.yn.rightPriceScale.minimumWidth)),t+=m.N_();e=pr(e),i=pr(i);let n=this.P_,o=this.lo,r=Math.max(n-e-i,0),l=1*this.aM.length,a=this.yn.timeScale.visible,c=a?Math.max(this.gM.Jw(),this.yn.timeScale.minimumHeight):0;var h;c=(h=c)+h%2;let u=l+c,d=o<u?0:o-u,p=d/t,f=0,b=window.devicePixelRatio||1;for(let m=0;m<this.hM.length;++m){let y=this.hM[m];y.lw(this.sn.Zn()[m]);let g=0,v=0;v=m===this.hM.length-1?d-f:Math.round(y.N_()*p*b)/b,g=Math.max(v,2),f+=g,y.Im(ut({width:r,height:g})),this.AM()&&y.Cw(e,"left"),this.LM()&&y.Cw(i,"right"),y.Rv()&&this.sn.zd(y.Rv(),g)}this.gM.Xw(ut({width:a?r:0,height:c}),a?e:0,a?i:0),this.sn.W_(r),this.oM!==e&&(this.oM=e),this._M!==i&&(this._M=i)}wM(t){t?this.Zv.addEventListener("wheel",this.vM,{passive:!1}):this.Zv.removeEventListener("wheel",this.vM)}WM(t){switch(t.deltaMode){case t.DOM_DELTA_PAGE:return 120;case t.DOM_DELTA_LINE:return 32}return Up?1/window.devicePixelRatio:1}mM(t){if(!(t.deltaX!==0&&this.yn.handleScroll.mouseWheel||t.deltaY!==0&&this.yn.handleScale.mouseWheel))return;let e=this.WM(t),i=e*t.deltaX/100,n=-e*t.deltaY/100;if(t.cancelable&&t.preventDefault(),n!==0&&this.yn.handleScale.mouseWheel){let o=Math.sign(n)*Math.min(1,Math.abs(n)),r=t.clientX-this.Zv.getBoundingClientRect().left;this.Qt().$d(r,o)}i!==0&&this.yn.handleScroll.mouseWheel&&this.Qt().jd(-80*i)}RM(t,e){let i=t.ls();i===3&&this.HM(),i!==3&&i!==2||(this.UM(t),this.$M(t,e),this.gM.Pt(),this.hM.forEach(n=>{n._w()}),this.uM?.ls()===3&&(this.uM.Ss(t),this.HM(),this.UM(this.uM),this.$M(this.uM,e),t=this.uM,this.uM=null)),this.Bm(t)}$M(t,e){for(let i of t.bs())this.xs(i,e)}UM(t){let e=this.sn.Zn();for(let i=0;i<e.length;i++)t._s(i).hs&&e[i].au()}xs(t,e){let i=this.sn.Et();switch(t.ds){case 0:i.sd();break;case 1:i.ed(t.Wt);break;case 2:i.Ms(t.Wt);break;case 3:i.gs(t.Wt);break;case 4:i.Uc();break;case 5:i.gs(t.Wt.Xc(e))}}xd(t){this.uM!==null?this.uM.Ss(t):this.uM=t,this.cM||(this.cM=!0,this.lM=window.requestAnimationFrame(e=>{if(this.cM=!1,this.lM=0,this.uM!==null){let i=this.uM;this.uM=null,this.RM(i,e);for(let n of i.bs())if(n.ds===5&&!n.Wt.Gc(e)){this.Qt().ps(n.Wt);break}}}))}HM(){this.xM()}PM(t){this.pM.removeChild(t.wv()),t.m()}xM(){let t=this.sn.Zn(),e=t.length,i=this.hM.length;for(let n=e;n<i;n++){let o=Ht(this.hM.pop());this.pM.removeChild(o.wv()),o.bw().u(this),o.Sw().u(this),o.m();let r=this.aM.pop();r!==void 0&&this.PM(r)}for(let n=i;n<e;n++){let o=new gr(this,t[n]);if(o.bw().i(this.jM.bind(this,o),this),o.Sw().i(this.qM.bind(this,o),this),this.hM.push(o),n>0){let r=new fr(this,n-1,n);this.aM.push(r),this.pM.insertBefore(r.wv(),this.gM.wv())}this.pM.insertBefore(o.wv(),this.gM.wv())}for(let n=0;n<e;n++){let o=t[n],r=this.hM[n];r.Rv()!==o?r.lw(o):r.aw()}this.CM(),this.FM()}YM(t,e,i,n){let o=new Map;t!==null&&this.sn.Jn().forEach(h=>{let u=h.Un().Hn(t);u!==null&&o.set(h,u)});let r;if(t!==null){let h=this.sn.Et().en(t)?.originalTime;h!==void 0&&(r=h)}let l=this.Qt().uu(),a=this.KM(n),c=function(h,u){let d=h!==null&&h._u instanceof $i?h._u:void 0,p=h?.gu?.ie,f=u!==void 0&&u!==-1?u:void 0;return h===null||h.re===void 0?{ZM:d,GM:p}:{ZM:d,GM:p,XM:{ds:h.re,JM:(b=h._u,m=h.re,b instanceof ws?"pane-primitive":m==="marker"||m==="primitive"?"series-primitive":"series"),QM:Dp(h.re,p),q_:d,tg:p,ig:f}};var b,m}(l,a);return{th:r,$n:t??void 0,ng:e??void 0,ig:a!==-1?a:void 0,ZM:c.ZM,sg:o,GM:c.GM,XM:c.XM,eg:i??void 0}}KM(t){let e=-1;if(t)e=this.hM.indexOf(t);else{let i=this.Qt().Ad().Kn();i!==null&&(e=this.Qt().Zn().indexOf(i))}return e}jM(t,e,i,n){this.Km.p(()=>this.YM(e,i,n,t))}qM(t,e,i,n){this.Zm.p(()=>this.YM(e,i,n,t))}MM(t,e,i){this.zM(this.Qt().uu()?.Mu??null),this.bd.p(()=>this.YM(t,e,i))}CM(){let t=this.yn.timeScale.visible?"":"none";this.gM.wv().style.display=t}AM(){return this.hM[0].Rv().G_().N().visible}LM(){return this.hM[0].Rv().X_().N().visible}bM(){return"ResizeObserver"in window&&(this.dM=new ResizeObserver(t=>{let e=t[t.length-1];if(!e)return;let i=e.contentRect.width,n=e.contentRect.height;this.SM(i,n,!0)}),this.dM.observe(this.Jv,{box:"border-box"}),!0)}kM(){this.dM!==null&&this.dM.disconnect(),this.dM=null}};function xo(s){return!!(s.handleScroll.mouseWheel||s.handleScale.mouseWheel)}function Yp(s){return s.open===void 0&&s.value===void 0}function Gp(s){return function(t){return t.open!==void 0}(s)||function(t){return t.value!==void 0}(s)}function pc(s,t,e,i){let n=e.value,o={$n:t,wt:s,Wt:[n,n,n,n],th:i};return e.color!==void 0&&(o.R=e.color),o}function Jp(s,t,e,i){let n=e.value,o={$n:t,wt:s,Wt:[n,n,n,n],th:i};return e.lineColor!==void 0&&(o.vt=e.lineColor),e.topColor!==void 0&&(o.oh=e.topColor),e.bottomColor!==void 0&&(o._h=e.bottomColor),o}function Zp(s,t,e,i){let n=e.value,o={$n:t,wt:s,Wt:[n,n,n,n],th:i};return e.topLineColor!==void 0&&(o.uh=e.topLineColor),e.bottomLineColor!==void 0&&(o.dh=e.bottomLineColor),e.topFillColor1!==void 0&&(o.fh=e.topFillColor1),e.topFillColor2!==void 0&&(o.ph=e.topFillColor2),e.bottomFillColor1!==void 0&&(o.mh=e.bottomFillColor1),e.bottomFillColor2!==void 0&&(o.wh=e.bottomFillColor2),o}function Xp(s,t,e,i){let n={$n:t,wt:s,Wt:[e.open,e.high,e.low,e.close],th:i};return e.color!==void 0&&(n.R=e.color),n}function tf(s,t,e,i){let n={$n:t,wt:s,Wt:[e.open,e.high,e.low,e.close],th:i};return e.color!==void 0&&(n.R=e.color),e.borderColor!==void 0&&(n.Ht=e.borderColor),e.wickColor!==void 0&&(n.ah=e.wickColor),n}function ef(s,t,e,i,n){let o=Ht(n)(e),r=Math.max(...o),l=Math.min(...o),a=o[o.length-1],c=[a,r,l,a],{time:h,color:u,...d}=e;return{$n:t,wt:s,Wt:c,th:i,ce:d,R:u}}function Ci(s){return s.Wt!==void 0}function fc(s,t){return t.customValues!==void 0&&(s.rg=t.customValues),s}function oi(s){return(t,e,i,n,o,r)=>function(l,a){return a?a(l):Yp(l)}(i,r)?fc({wt:t,$n:e,th:n},i):fc(s(t,e,i,n,o),i)}function bc(s){return{Candlestick:oi(tf),Bar:oi(Xp),Area:oi(Jp),Baseline:oi(Zp),Histogram:oi(pc),Line:oi(pc),Custom:oi(ef)}[s]}function mc(s){return{$n:0,hg:new Map,Na:s}}function yc(s,t){if(s!==void 0&&s.length!==0)return{ag:t.key(s[0].wt),lg:t.key(s[s.length-1].wt)}}function gc(s){let t;return s.forEach(e=>{t===void 0&&(t=e.th)}),Ht(t)}var wr=class{constructor(t){this.og=new Map,this._g=new Map,this.ug=new Map,this.cg=[],this.yu=t}m(){this.og.clear(),this._g.clear(),this.ug.clear(),this.cg=[]}dg(t,e){let i=this.og.size!==0,n=!1,o=this._g.get(t);if(o!==void 0)if(this._g.size===1)i=!1,n=!0,this.og.clear();else for(let a of this.cg)a.pointData.hg.delete(t)&&(n=!0);let r=[];if(e.length!==0){let a=e.map(p=>p.time),c=this.yu.createConverterToInternalObj(e),h=bc(t.Sh()),u=t.cl(),d=t.dl();r=e.map((p,f)=>{let b=c(p.time),m=this.yu.key(b),y=this.og.get(m);y===void 0&&(y=mc(b),this.og.set(m,y),n=!0);let g=h(b,y.$n,p,a[f],u,d);return y.hg.set(t,g),g})}i&&this.fg(),this.pg(t,r);let l=-1;if(n){let a=[];this.og.forEach(c=>{a.push({timeWeight:0,time:c.Na,pointData:c,originalTime:gc(c.hg)})}),a.sort((c,h)=>this.yu.key(c.time)-this.yu.key(h.time)),l=this.vg(a)}return this.mg(t,l,function(a,c,h){let u=yc(a,h),d=yc(c,h);if(u!==void 0&&d!==void 0)return{wg:!1,Ba:u.lg>=d.lg&&u.ag>=d.ag}}(this._g.get(t),o,this.yu))}rf(t){return this.dg(t,[])}Mg(t,e,i){if(i&&t.Wa())throw new Error("Historical updates are not supported when conflation is enabled. Conflation requires data to be processed in order.");let n=e;(function(y){y.th===void 0&&(y.th=y.time)})(n),this.yu.preprocessData(e);let o=this.yu.createConverterToInternalObj([e])(e.time),r=this.ug.get(t);if(!i&&r!==void 0&&this.yu.key(o)<this.yu.key(r))throw new Error(`Cannot update oldest data, last time=${r}, new time=${o}`);let l=this.og.get(this.yu.key(o));if(i&&l===void 0)throw new Error("Cannot update non-existing data point when historicalUpdate is true");let a=l===void 0;l===void 0&&(l=mc(o),this.og.set(this.yu.key(o),l));let c=bc(t.Sh()),h=t.cl(),u=t.dl(),d=c(o,l.$n,e,n.th,h,u),p=!i&&!a&&r!==void 0&&this.yu.key(o)===this.yu.key(r);l.hg.set(t,d),i?this.gg(t,d,l.$n):p&&t.Wa()&&Ci(d)?(t.Dr(d),this.bg(t,d)):this.bg(t,d);let f={Ba:Ci(d),wg:i};if(!a)return this.mg(t,-1,f);let b={timeWeight:0,time:l.Na,pointData:l,originalTime:gc(l.hg)},m=ci(this.cg,this.yu.key(b.time),(y,g)=>this.yu.key(y.time)<g);this.cg.splice(m,0,b);for(let y=m;y<this.cg.length;++y)Gs(this.cg[y].pointData,y);return this.yu.fillWeightsForPoints(this.cg,m),this.mg(t,m,f)}Sg(t,e){let i=this._g.get(t);if(i===void 0||e<=0)return[[],this.xg()];e=Math.min(e,i.length);let n=i.splice(-e).reverse();i.length===0?this.ug.delete(t):this.ug.set(t,i[i.length-1].wt);for(let o of n){let r=this.og.get(this.yu.key(o.wt));if(r&&(r.hg.delete(t),r.hg.size===0)){this.og.delete(this.yu.key(r.Na)),this.cg.splice(r.$n,1);for(let l=r.$n;l<this.cg.length;++l)Gs(this.cg[l].pointData,l)}}return[n,this.mg(t,this.cg.length-1,{wg:!1,Ba:!1})]}bg(t,e){let i=this._g.get(t);i===void 0&&(i=[],this._g.set(t,i));let n=i.length!==0?i[i.length-1]:null;n===null||this.yu.key(e.wt)>this.yu.key(n.wt)?Ci(e)&&i.push(e):Ci(e)?i[i.length-1]=e:i.splice(-1,1),this.ug.set(t,e.wt)}gg(t,e,i){let n=this._g.get(t);n===void 0&&(n=[],this._g.set(t,n));let o=ci(n,i,(a,c)=>a.$n<c),r=o<n.length&&n[o].$n===i,l=this.ug.get(t);(l===void 0||this.yu.key(e.wt)>this.yu.key(l))&&this.ug.set(t,e.wt),Ci(e)?r?n[o]=e:n.splice(o,0,e):r&&n.splice(o,1)}pg(t,e){e.length!==0?(this._g.set(t,e.filter(Ci)),this.ug.set(t,e[e.length-1].wt)):(this._g.delete(t),this.ug.delete(t))}fg(){for(let t of this.cg)t.pointData.hg.size===0&&this.og.delete(this.yu.key(t.time))}vg(t){let e=-1;for(let i=0;i<this.cg.length&&i<t.length;++i){let n=this.cg[i],o=t[i];if(this.yu.key(n.time)!==this.yu.key(o.time)){e=i;break}o.timeWeight=n.timeWeight,Gs(o.pointData,i)}if(e===-1&&this.cg.length!==t.length&&(e=Math.min(this.cg.length,t.length)),e===-1)return this.cg=t,-1;for(let i=e;i<t.length;++i)Gs(t[i].pointData,i);return this.yu.fillWeightsForPoints(t,e),this.cg=t,e}Cg(){if(this._g.size===0)return null;let t=0;return this._g.forEach(e=>{e.length!==0&&(t=Math.max(t,e[e.length-1].$n))}),t}mg(t,e,i){let n=this.xg();if(e!==-1)this._g.forEach((o,r)=>{n.q_.set(r,{ce:o,yg:r===t?i:void 0})}),this._g.has(t)||n.q_.set(t,{ce:[],yg:i}),n.Et.Pg=this.cg,n.Et.kg=e;else{let o=this._g.get(t);n.q_.set(t,{ce:o||[],yg:i})}return n}xg(){return{q_:new Map,Et:{Dc:this.Cg()}}}};function Gs(s,t){s.$n=t,s.hg.forEach(e=>{e.$n=t})}function sf(s,t){return s._t<t}function nf(s,t){return t<s._t}function kr(s,t,e,i){return ci(s,t,sf,e,i)}function Mr(s,t,e,i){return jr(s,t,nf,e,i)}function Zs(s,t,e){return{se:s,ee:t,re:e}}function vc(s,t,e,i){return s>=t-i&&s<=e+i}function us(s,t,e,i,n,o){let r=n-e,l=o-i;if(r===0&&l===0)return Math.hypot(s-e,t-i);let a=((s-e)*r+(t-i)*l)/(r*r+l*l),c=Math.max(0,Math.min(1,a)),h=e+r*c,u=i+l*c;return Math.hypot(s-h,t-u)}var wo=[0,0];function of(s,t,e){return t===void 0||t.wt!==s.wt-1?s._t-e/2:(t._t+s._t)/2}function rf(s,t,e){return t===void 0||t.wt!==s.wt+1?s._t+e/2:(s._t+t._t)/2}function Qr(s,t,e,i,n,o,r){if(t===null||t.from>=t.to||s.length===0)return null;let l=n/2+o,a=kr(s,e-l,t.from,t.to),c=Mr(s,e+l,a,t.to);if(a>=c)return null;let h=Number.POSITIVE_INFINITY;for(let u=a;u<c;u++){let d=s[u],p=u>t.from?s[u-1]:void 0,f=u<t.to-1?s[u+1]:void 0,b=of(d,p,n)-o,m=rf(d,f,n)+o;if(e<b||e>m)continue;r(d,wo);let y=wo[0],g=wo[1],v=Math.min(y,g),x=Math.max(y,g),w=v-o,M=x+o;if(i>=v&&i<=x)h=Math.min(h,0);else if(i>=w&&i<=M){let _=Math.min(Math.abs(i-v),Math.abs(x-i));h=Math.min(h,_)}}return Number.isFinite(h)?Zs(h,0,"series-range"):null}function lf(s,t){return s.wt<t}function af(s,t){return t<s.wt}function jc(s,t,e){let i=t.Fa(),n=t.bi(),o=ci(s,i,lf),r=jr(s,n,af);if(!e)return{from:o,to:r};let l=o,a=r;return o>0&&o<s.length&&s[o].wt>=i&&(l=o-1),r>0&&r<s.length&&s[r-1].wt<=n&&(a=r+1),{from:l,to:a}}var ks=class{constructor(t,e,i){this.Tg=!0,this.Rg=!0,this.Dg=!0,this.Ig=[],this.Vg=null,this.Bg=-1,this.le=t,this.oe=e,this.Eg=i}Pt(t){this.Tg=!0,t==="data"&&(this.Rg=!0),t==="options"&&(this.Dg=!0)}Tt(){return this.le.It()?(this.Ag(),this.Vg===null?null:this.Lg):null}Qs(t,e){return this.le.It()?(this.Ag(),this.Vg===null?null:this.zg(t,e)):null}zg(t,e){return null}Og(){this.Ig=this.Ig.map(t=>({...t,...this.le.xa().xh(t.wt)}))}Ng(){this.Vg=null}Ag(){let t=this.oe.Et(),e=t.N().enableConflation?t.rd():0;e!==this.Bg&&(this.Rg=!0,this.Bg=e),this.Rg&&(this.Fg(),this.Rg=!1),this.Dg&&(this.Og(),this.Dg=!1),this.Tg&&(this.Wg(),this.Tg=!1)}Wg(){let t=this.le.Ft(),e=this.oe.Et();if(this.Ng(),e.Gi()||t.Gi())return;let i=e.Ae();if(i===null||this.le.Un().Rh()===0)return;let n=this.le.Lt();n!==null&&(this.Vg=jc(this.Ig,i,this.Eg),this.Hg(t,e,n.Wt),this.Ug())}},Sr=class{constructor(t,e){this.$g=t,this.Ki=e}st(t,e,i){this.$g.draw(t,this.Ki,e,i)}};function cf(s){switch(s){case"point":return 2;case"range":return 0;default:return 1}}var _r=class extends ks{constructor(t,e,i){super(t,e,!1),this.Kh=i,this.$g=this.Kh.renderer(),this.Lg=new Sr(this.$g,n=>this.jg(n))}get ba(){return this.Kh.conflationReducer}Ua(t){return this.Kh.priceValueBuilder(t)}fl(t){return this.Kh.isWhitespace(t)}zg(t,e){let i=this.$g.hitTest?.(t,e,r=>this.jg(r));if(i!=null)return{se:(n=i).distance,ee:cf(n.type),re:"custom",Mu:n.cursorStyle,ie:n.objectId,ne:n.hitTestData};var n;let o=Qr(this.Ig,this.Vg,t,e,this.oe.Et().wl(),this.le.N().hitTestTolerance,(r,l)=>{let a=r.qg,c=NaN,h=NaN;if(a!==void 0&&!this.Kh.isWhitespace(a))for(let u of this.Kh.priceValueBuilder(a)){let d=this.jg(u);d!==null&&(c=Number.isNaN(c)?d:Math.min(c,d),h=Number.isNaN(h)?d:Math.max(h,d))}l[0]=c,l[1]=h});return o===null?null:{...o,re:"custom"}}Fg(){let t=this.le.xa();this.Ig=this.le.$a().Eh().map(e=>({wt:e.$n,_t:NaN,...t.xh(e.$n),qg:e.ce}))}Hg(t,e){e.Ic(this.Ig,ys(this.Vg))}Ug(){this.Kh.update({bars:this.Ig.map(hf),barSpacing:this.oe.Et().wl(),visibleRange:this.Vg,conflationFactor:this.oe.Et().rd()},this.le.N())}jg(t){let e=this.le.Lt();return e===null?null:this.le.Ft().Nt(t,e.Wt)}};function hf(s){return{x:s._t,time:s.wt,originalData:s.qg,barColor:s.eh}}var uf={color:"#2196f3"},df=(s,t,e)=>{let i=qe(e);return new _r(s,t,i)};function Ur(s){let t={value:s.Wt[3],time:s.th};return s.rg!==void 0&&(t.customValues=s.rg),t}function xc(s){let t=Ur(s);return s.R!==void 0&&(t.color=s.R),t}function pf(s){let t=Ur(s);return s.vt!==void 0&&(t.lineColor=s.vt),s.oh!==void 0&&(t.topColor=s.oh),s._h!==void 0&&(t.bottomColor=s._h),t}function ff(s){let t=Ur(s);return s.uh!==void 0&&(t.topLineColor=s.uh),s.dh!==void 0&&(t.bottomLineColor=s.dh),s.fh!==void 0&&(t.topFillColor1=s.fh),s.ph!==void 0&&(t.topFillColor2=s.ph),s.mh!==void 0&&(t.bottomFillColor1=s.mh),s.wh!==void 0&&(t.bottomFillColor2=s.wh),t}function Hc(s){let t={open:s.Wt[0],high:s.Wt[1],low:s.Wt[2],close:s.Wt[3],time:s.th};return s.rg!==void 0&&(t.customValues=s.rg),t}function bf(s){let t=Hc(s);return s.R!==void 0&&(t.color=s.R),t}function mf(s){let t=Hc(s),{R:e,Ht:i,ah:n}=s;return e!==void 0&&(t.color=e),i!==void 0&&(t.borderColor=i),n!==void 0&&(t.wickColor=n),t}function Xs(s){return{Area:pf,Line:xc,Baseline:ff,Histogram:xc,Bar:bf,Candlestick:mf,Custom:yf}[s]}function yf(s){let t=s.th;return{...s.ce,time:t}}var gf={vertLine:{color:"#9598A1",width:1,style:3,visible:!0,labelVisible:!0,labelBackgroundColor:"#131722"},horzLine:{color:"#9598A1",width:1,style:3,visible:!0,labelVisible:!0,labelBackgroundColor:"#131722"},mode:1,doNotSnapToHiddenSeriesIndices:!1},vf={vertLines:{color:"#D6DCDE",style:0,visible:!0},horzLines:{color:"#D6DCDE",style:0,visible:!0}},xf={background:{type:"solid",color:"#FFFFFF"},textColor:"#191919",fontSize:12,fontFamily:Fc,panes:{enableResize:!0,separatorColor:"#E0E3EB",separatorHoverColor:"rgba(178, 181, 189, 0.2)"},attributionLogo:!0,colorSpace:"srgb",colorParsers:[]},ko={autoScale:!0,mode:0,invertScale:!1,alignLabels:!0,borderVisible:!0,borderColor:"#2B2B43",entireTextOnly:!1,visible:!1,ticksVisible:!1,scaleMargins:{bottom:.1,top:.2},minimumWidth:0,ensureEdgeTickMarksVisible:!1,tickMarkDensity:2.5},wf={rightOffset:0,barSpacing:6,minBarSpacing:.5,maxBarSpacing:0,fixLeftEdge:!1,fixRightEdge:!1,lockVisibleTimeRangeOnResize:!1,rightBarStaysOnScroll:!1,borderVisible:!0,borderColor:"#2B2B43",visible:!0,timeVisible:!1,secondsVisible:!0,shiftVisibleRangeOnNewBar:!0,allowShiftVisibleRangeOnWhitespaceReplacement:!1,ticksVisible:!1,uniformDistribution:!1,minimumHeight:0,allowBoldLabels:!0,ignoreWhitespaceIndices:!1,enableConflation:!1,conflationThresholdFactor:1,precomputeConflationOnInit:!1,precomputeConflationPriority:"background"};function wc(){return{addDefaultPane:!0,hoveredSeriesOnTop:!0,width:0,height:0,autoSize:!1,layout:xf,crosshair:gf,grid:vf,overlayPriceScales:{...ko},leftPriceScale:{...ko,visible:!1},rightPriceScale:{...ko,visible:!0},defaultVisiblePriceScaleId:"right",timeScale:wf,localization:{locale:Fi?navigator.language:"",dateFormat:"dd MMM 'yy"},handleScroll:{mouseWheel:!0,pressedMouseMove:!0,horzTouchDrag:!0,vertTouchDrag:!0},handleScale:{axisPressedMouseMove:{time:!0,price:!0},axisDoubleClickReset:{time:!0,price:!0},mouseWheel:!0,pinch:!0},kineticScroll:{mouse:!1,touch:!0},trackingMode:{exitMode:1}}}var gn=class{constructor(t,e,i){this._v=t,this.Yg=e,this.Kg=i??0}applyOptions(t){this._v.Qt().Bd(this.Yg,t,this.Kg)}options(){let t=this._v.Qt(),e=t.Ed(this.Yg,this.Kg);return e==null?Nc(t.N().overlayPriceScales):e.Ft.N()}width(){return kn(this.Yg)?this._v.EM(this.Yg):0}setVisibleRange(t){this.setAutoScale(!1),this.Ki().Ko(new Gt(t.from,t.to))}getVisibleRange(){let t,e,i=this.Ki().lr();if(i===null)return null;if(this.Ki().ro()){let n=this.Ki().b_(),o=Dc(n);i=Ti(i,this.Ki().ao()),t=Number((Math.round(i.Qe()/n)*n).toFixed(o)),e=Number((Math.round(i.tr()/n)*n).toFixed(o))}else t=i.Qe(),e=i.tr();return{from:t,to:e}}setAutoScale(t){this.applyOptions({autoScale:t})}Ki(){return F(this._v.Qt().Ed(this.Yg,this.Kg)).Ft}},Cr=class{constructor(t,e,i,n){this._v=t,this.yt=i,this.Zg=e,this.Gg=n}getHeight(){return this.yt.$t()}setHeight(t){let e=this._v.Qt(),i=e.ff(this.yt);e.Nd(i,t)}getStretchFactor(){return this.yt.N_()}setStretchFactor(t){this.yt.F_(t),this._v.Qt().Ta()}paneIndex(){return this._v.Qt().ff(this.yt)}moveTo(t){let e=this.paneIndex();e!==t&&(Pt(t>=0&&t<this._v.cv().length,"Invalid pane index"),this._v.Qt().Wd(e,t))}getSeries(){return this.yt.q_().map(t=>this.Zg(t))??[]}getHTMLElement(){let t=this._v.cv();return t&&t.length!==0&&t[this.paneIndex()]?t[this.paneIndex()].wv():null}attachPrimitive(t){this.yt._l(t),t.attached&&t.attached({chart:this.Gg,requestUpdate:()=>this.yt.Qt().Ta()})}detachPrimitive(t){this.yt.ul(t)}priceScale(t){if(this.yt.z_(t)===null)throw new Error(`Cannot find price scale with id: ${t}`);return new gn(this._v,t,this.paneIndex())}setPreserveEmptyPane(t){this.yt.U_(t)}preserveEmptyPane(){return this.yt.j_()}addCustomSeries(t,e={},i=0){return this.Gg.addCustomSeries(t,e,i)}addSeries(t,e={}){return this.Gg.addSeries(t,e,this.paneIndex())}},kf={color:"#FF0000",price:0,lineStyle:2,lineWidth:1,hitTestTolerance:7,lineVisible:!0,axisLabelVisible:!0,title:"",axisLabelColor:"",axisLabelTextColor:""},vn=class{constructor(t){this.ur=t}applyOptions(t){this.ur.mr(t)}options(){return this.ur.N()}Xg(){return this.ur}},Lr=class{constructor(t,e,i,n,o,r){this.Jg=new gt,this.le=t,this.Qg=e,this.tb=i,this.yu=o,this.Gg=n,this.ib=r}m(){this.Jg.m()}priceFormatter(){return this.le.el()}priceToCoordinate(t){let e=this.le.Lt();return e===null?null:this.le.Ft().Nt(t,e.Wt)}coordinateToPrice(t){let e=this.le.Lt();return e===null?null:this.le.Ft().Tn(t,e.Wt)}barsInLogicalRange(t){if(t===null)return null;let e=new Ri(new Ve(t.from,t.to)).Hu(),i=this.le.Un();if(i.Gi())return null;let n=i.Hn(e.Fa(),1),o=i.Hn(e.bi(),-1),r=F(i.Dh()),l=F(i.Qn());if(n!==null&&o!==null&&n.$n>o.$n)return{barsBefore:t.from-r,barsAfter:l-t.to};let a={barsBefore:n===null||n.$n===r?t.from-r:n.$n-r,barsAfter:o===null||o.$n===l?l-t.to:l-o.$n};return n!==null&&o!==null&&(a.from=n.th,a.to=o.th),a}setData(t){this.yu,this.le.Sh(),this.Qg.nb(this.le,t),this.sb("full")}update(t,e=!1){this.le.Sh(),this.Qg.eb(this.le,t,e),this.sb("update")}pop(t=1){let e=this.Qg.rb(this.le,t);e.length!==0&&this.sb("update");let i=Xs(this.seriesType());return e.map(n=>i(n))}dataByIndex(t,e){let i=this.le.Un().Hn(t,e);return i===null?null:Xs(this.seriesType())(i)}data(){let t=Xs(this.seriesType());return this.le.Un().Eh().map(e=>t(e))}subscribeDataChanged(t){this.Jg.i(t)}unsubscribeDataChanged(t){this.Jg._(t)}applyOptions(t){this.le.mr(t)}options(){return Fe(this.le.N())}priceScale(){return this.tb.priceScale(this.le.Ft().vl(),this.getPane().paneIndex())}createPriceLine(t){let e=Yt(Fe(kf),t),i=this.le.Aa(e);return new vn(i)}removePriceLine(t){this.le.La(t.Xg())}priceLines(){return this.le.za().map(t=>new vn(t))}seriesType(){return this.le.Sh()}lastValueData(t){let e=this.le.Le(t);return e.ze?{noData:!0}:{noData:!1,price:e.Mt,color:e.R}}attachPrimitive(t){this.le._l(t),t.attached&&t.attached({chart:this.Gg,series:this,requestUpdate:()=>this.le.Qt().Ta(),horzScaleBehavior:this.yu})}detachPrimitive(t){this.le.ul(t),t.detached&&t.detached(),this.le.Qt().Ta()}getPane(){let t=this.le,e=F(this.le.Qt().Ks(t));return this.ib(e)}moveToPane(t){this.le.Qt()._f(this.le,t)}seriesOrder(){let t=this.le.Qt().Ks(this.le);return t===null?-1:t.q_().indexOf(this.le)}setSeriesOrder(t){let e=this.le.Qt().Ks(this.le);e!==null&&e.pu(this.le,t)}sb(t){this.Jg.v()&&this.Jg.p(t)}},Tr=class{constructor(t,e,i){this.hb=new gt,this.Ju=new gt,this.Uw=new gt,this.sn=t,this.na=t.Et(),this.gM=e,this.na.Jc().i(this.ab.bind(this)),this.na.Qc().i(this.lb.bind(this)),this.gM.Gw().i(this.ob.bind(this)),this.yu=i}m(){this.na.Jc().u(this),this.na.Qc().u(this),this.gM.Gw().u(this),this.hb.m(),this.Ju.m(),this.Uw.m()}scrollPosition(){return this.na.Oc()}scrollToPosition(t,e){e?this.na.Zc(t,1e3):this.sn.gs(t)}scrollToRealTime(){this.na.Kc()}getVisibleRange(){let t=this.na.xc();return t===null?null:{from:t.from.originalTime,to:t.to.originalTime}}setVisibleRange(t){let e={from:this.yu.convertHorzItemToInternal(t.from),to:this.yu.convertHorzItemToInternal(t.to)},i=this.na.kc(e);this.sn.af(i)}getVisibleLogicalRange(){let t=this.na.Sc();return t===null?null:{from:t.Fa(),to:t.bi()}}setVisibleLogicalRange(t){Pt(t.from<=t.to,"The from index cannot be after the to index."),this.sn.af(t)}resetTimeScale(){this.sn.ws()}fitContent(){this.sn.sd()}logicalToCoordinate(t){let e=this.sn.Et();return e.Gi()?null:e.jt(t)}coordinateToLogical(t){return this.na.Gi()?null:this.na.Vc(t)}timeToIndex(t,e){let i=this.yu.convertHorzItemToInternal(t);return this.na.Mc(i,e)}timeToCoordinate(t){let e=this.timeToIndex(t,!1);return e===null?null:this.na.jt(e)}coordinateToTime(t){let e=this.sn.Et(),i=e.Vc(t),n=e.en(i);return n===null?null:n.originalTime}width(){return this.gM.Mv().width}height(){return this.gM.Mv().height}subscribeVisibleTimeRangeChange(t){this.hb.i(t)}unsubscribeVisibleTimeRangeChange(t){this.hb._(t)}subscribeVisibleLogicalRangeChange(t){this.Ju.i(t)}unsubscribeVisibleLogicalRangeChange(t){this.Ju._(t)}subscribeSizeChange(t){this.Uw.i(t)}unsubscribeSizeChange(t){this.Uw._(t)}applyOptions(t){this.na.mr(t)}options(){return{...Fe(this.na.N()),barSpacing:this.na.wl()}}ab(){this.hb.v()&&this.hb.p(this.getVisibleRange())}lb(){this.Ju.v()&&this.Ju.p(this.getVisibleLogicalRange())}ob(t){this.Uw.p(t.width,t.height)}};function kc(s){return function(t){if(Ds(t.handleScale)){let i=t.handleScale;t.handleScale={axisDoubleClickReset:{time:i,price:i},axisPressedMouseMove:{time:i,price:i},mouseWheel:i,pinch:i}}else if(t.handleScale!==void 0){let{axisPressedMouseMove:i,axisDoubleClickReset:n}=t.handleScale;Ds(i)&&(t.handleScale.axisPressedMouseMove={time:i,price:i}),Ds(n)&&(t.handleScale.axisDoubleClickReset={time:n,price:n})}let e=t.handleScroll;Ds(e)&&(t.handleScroll={horzTouchDrag:e,vertTouchDrag:e,mouseWheel:e,pressedMouseMove:e})}(s),s}var Rr=class{constructor(t,e,i){this._b=new Map,this.ub=new Map,this.cb=new gt,this.fb=new gt,this.pb=new gt,this.vd=new WeakMap,this.mb=new wr(e);let n=i===void 0?Fe(wc()):Yt(Fe(wc()),kc(i));this.wb=e,this._v=new xr(t,n,e),this._v.bw().i(r=>{this.cb.v()&&this.cb.p(this.Mb(r()))},this),this._v.Sw().i(r=>{this.fb.v()&&this.fb.p(this.Mb(r()))},this),this._v.Ld().i(r=>{this.pb.v()&&this.pb.p(this.Mb(r()))},this);let o=this._v.Qt();this.gb=new Tr(o,this._v.yM(),this.wb)}remove(){this._v.bw().u(this),this._v.Sw().u(this),this._v.Ld().u(this),this.gb.m(),this._v.m(),this._b.clear(),this.ub.clear(),this.cb.m(),this.fb.m(),this.pb.m(),this.mb.m()}resize(t,e,i){this.autoSizeActive()||this._v.SM(t,e,i)}addCustomSeries(t,e={},i=0){let n=(o=>({type:"Custom",isBuiltIn:!1,defaultOptions:{...uf,...o.defaultOptions()},bb:df,Sb:o}))(qe(t));return this.xb(n,e,i)}addSeries(t,e={},i=0){return this.xb(t,e,i)}removeSeries(t){let e=Ht(this._b.get(t)),i=this.mb.rf(e);this._v.Qt().rf(e),this.Cb(i),this._b.delete(t),this.ub.delete(e)}nb(t,e){this.Cb(this.mb.dg(t,e))}eb(t,e,i){this.Cb(this.mb.Mg(t,e,i))}rb(t,e){let[i,n]=this.mb.Sg(t,e);return i.length!==0&&this.Cb(n),i}subscribeClick(t){this.cb.i(t)}unsubscribeClick(t){this.cb._(t)}subscribeCrosshairMove(t){this.pb.i(t)}unsubscribeCrosshairMove(t){this.pb._(t)}subscribeDblClick(t){this.fb.i(t)}unsubscribeDblClick(t){this.fb._(t)}priceScale(t,e=0){return new gn(this._v,t,e)}timeScale(){return this.gb}applyOptions(t){this._v.mr(kc(t))}options(){return this._v.N()}takeScreenshot(t=!1,e=!1){let i,n;try{e||(i=this._v.Qt().N().crosshair.mode,this._v.mr({crosshair:{mode:2}})),n=this._v.VM(t)}finally{e||i===void 0||this._v.Qt().mr({crosshair:{mode:i}})}return n}addPane(t=!1){let e=this._v.Qt().pf();return e.U_(t),this.yb(e)}removePane(t){this._v.Qt().Od(t)}swapPanes(t,e){this._v.Qt().Fd(t,e)}autoSizeActive(){return this._v.TM()}chartElement(){return this._v.xv()}panes(){return this._v.Qt().Zn().map(t=>this.yb(t))}paneSize(t=0){let e=this._v.NM(t);return{height:e.height,width:e.width}}setCrosshairPosition(t,e,i){let n=this._b.get(i);if(n===void 0)return;let o=this._v.Qt().Ks(n);o!==null&&this._v.Qt().Jd(t,e,o)}clearCrosshairPosition(){this._v.Qt().Qd(!0)}horzBehaviour(){return this.wb}xb(t,e={},i=0){Pt(t.bb!==void 0),function(a){if(a===void 0||a.type==="custom")return;let c=a;c.minMove!==void 0&&c.precision===void 0&&(c.precision=Dc(c.minMove))}(e.priceFormat),t.type==="Candlestick"&&function(a){a.borderColor!==void 0&&(a.borderUpColor=a.borderColor,a.borderDownColor=a.borderColor),a.wickColor!==void 0&&(a.wickUpColor=a.wickColor,a.wickDownColor=a.wickColor)}(e);let n=Yt(Fe(Ec),Fe(t.defaultOptions),e),o=t.bb,r=new $i(this._v.Qt(),t.type,n,o,t.Sb);this._v.Qt().sf(r,i);let l=new Lr(r,this,this,this,this.wb,a=>this.yb(a));return this._b.set(l,r),this.ub.set(r,l),l}Cb(t){let e=this._v.Qt();for(let i of t.q_.keys())i.Va();e.tf(t.Et.Dc,t.Et.Pg,t.Et.kg),t.q_.forEach((i,n)=>n.ht(i.ce,i.yg)),e.Et().dc(),e.Lc()}Pb(t){return Ht(this.ub.get(t))}kb(t){return t!==void 0&&this.ub.has(t)?this.Pb(t):void 0}Mb(t){let e=new Map;t.sg.forEach((o,r)=>{let l=r.Sh(),a=Xs(l)(o);if(l!=="Custom")Pt(Gp(a));else{let c=r.dl();Pt(!c||c(a)===!1)}e.set(this.Pb(r),a)});let i=this.kb(t.ZM),n=t.XM===void 0?void 0:{type:t.XM.ds,sourceKind:t.XM.JM,objectKind:t.XM.QM,series:this.kb(t.XM.q_),objectId:t.XM.tg,paneIndex:t.XM.ig};return{time:t.th,logical:t.$n,point:t.ng,paneIndex:t.ig,hoveredInfo:n,hoveredSeries:i,hoveredObjectId:t.GM,seriesData:e,sourceEvent:t.eg}}yb(t){let e=this.vd.get(t);return e||(e=new Cr(this._v,i=>this.Pb(i),t,this),this.vd.set(t,e)),e}};function Mf(s){if(Ms(s)){let t=document.getElementById(s);return Pt(t!==null,`Cannot find element in DOM with id=${s}`),t}return s}function Sf(s,t,e){let i=Mf(s),n=new Rr(i,t,e);return t.setOptions(n.options()),n}function Yr(s,t){return Sf(s,new bn,bn.Vf(t))}function cs(s,t,e,i){return Math.hypot(e-s,i-t)}function _f(s,t,e,i,n,o,r,l=0){if(t.length===0||i.from>=t.length||i.to<=0)return;let{context:a,horizontalPixelRatio:c,verticalPixelRatio:h}=s,u=t[i.from],d=o(s,u),p=u;if(i.to-i.from<2){let f=n/2;a.beginPath();let b={_t:u._t-f,ut:u.ut},m={_t:u._t+f,ut:u.ut};a.moveTo(b._t*c,b.ut*h),a.lineTo(m._t*c,m.ut*h),r(s,d,b,m)}else{let f=l>0,b=0,m=(g,v)=>{if(r(s,d,p,v),a.beginPath(),d=g,p=v,f){let x=b%l;a.lineDashOffset=x,b=x}},y=p;a.beginPath(),a.moveTo(u._t*c,u.ut*h);for(let g=i.from+1;g<i.to;++g){y=t[g];let v=y._t*c,x=y.ut*h,w=o(s,y);switch(e){case 0:if(a.lineTo(v,x),f){let M=t[g-1],_=M._t*c,C=M.ut*h;b+=cs(_,C,v,x)}break;case 1:{let M=t[g-1],_=M.ut*h;a.lineTo(v,_),f&&(b+=Math.abs(y._t-M._t)*c),w!==d&&(m(w,y),a.lineTo(v,_)),a.lineTo(v,x),f&&(b+=Math.abs(y.ut-M.ut)*h);break}case 2:{let[M,_]=Qc(t,g),C=M._t*c,L=M.ut*h,I=_._t*c,R=_.ut*h;if(a.bezierCurveTo(C,L,I,R,v,x),f){let P=t[g-1],O=P._t*c,E=P.ut*h,j=cs(O,E,v,x),B=cs(O,E,C,L)+cs(C,L,I,R)+cs(I,R,v,x);b+=(j+B)/2}break}}e!==1&&w!==d&&(m(w,y),a.moveTo(v,x))}(p!==y||p===y&&e===1)&&r(s,d,p,y),f&&(a.lineDashOffset=0)}}function Kc(s,t){let e=t._t-s._t;return e!==0?(t.ut-s.ut)/e:0}function Mc(s,t,e,i){return t===null?i:function(n,o,r,l){if(n<=0||r<=0)return 0;let a=(o*r+l*n)/(n+r);return(Math.sign(o)+Math.sign(l))*Math.min(Math.abs(o),Math.abs(l),.5*Math.abs(a))}(Math.abs(t._t-s._t),Kc(s,t),e,i)}function Sc(s,t,e){return{_t:s._t+t,ut:s.ut+t*e}}function Qc(s,t){let e=s[t-1],i=s[t],n=i._t-e._t,o=Kc(e,i),r=t>1?s[t-2]:null,l=t<s.length-1?s[t+1]:null,a=n/3;return[Sc(e,a,Mc(e,r,n,o)),Sc(i,-a,Mc(i,l,n,o))]}function Cf(s,t){let e=s.context;e.strokeStyle=t,e.stroke()}var zr=class extends Me{constructor(){super(...arguments),this.rt=null}ht(t){this.rt=t}et(t){if(this.rt===null)return;let{ot:e,lt:i,Tb:n,Rb:o,ct:r,Zt:l,Db:a}=this.rt;if(i===null)return;let c=t.context;c.lineCap="butt",c.lineWidth=r*t.verticalPixelRatio;let h=ri(c,l);c.lineJoin="round";let u=this.Ib.bind(this),d=function(p){return p.reduce((f,b)=>f+b,0)}(h);o!==void 0&&_f(t,e,o,i,n,u,Cf,d),a&&function(p,f,b,m,y){if(m.to-m.from<=0)return;let{horizontalPixelRatio:g,verticalPixelRatio:v,context:x}=p,w=null,M=Math.max(1,Math.floor(g))%2/2,_=b*v+M;for(let C=m.to-1;C>=m.from;--C){let L=f[C];if(L){let I=y(p,L);I!==w&&(w!==null&&x.fill(),x.beginPath(),x.fillStyle=I,w=I);let R=Math.round(L._t*g)+M,P=L.ut*v;x.moveTo(R,P),x.arc(R,P,_,0,2*Math.PI)}}x.fill()}(t,e,a,i,u)}},Er=class extends zr{Ib(t,e){return e.vt}};function _c(s,t,e,i,n){let o=1-n;return o*o*o*s+3*o*o*n*t+3*o*n*n*e+n*n*n*i}function Lf(s,t,e,i,n,o,r,l){switch(n){case 1:{let a=us(s,t,e._t,e.ut,i._t,e.ut),c=us(s,t,i._t,e.ut,i._t,i.ut),h=Math.min(a,c);return h<=l?h:null}case 2:{let[a,c]=Qc(o,r),h=function(u,d,p){let f=Number.POSITIVE_INFINITY,b=p[0];for(let m=1;m<=12;m++){let y=m/12,g={_t:_c(p[0]._t,p[1]._t,p[2]._t,p[3]._t,y),ut:_c(p[0].ut,p[1].ut,p[2].ut,p[3].ut,y)};f=Math.min(f,us(u,d,b._t,b.ut,g._t,g.ut)),b=g}return f}(s,t,[e,a,c,i]);return h<=l?h:null}default:{let a=us(s,t,e._t,e.ut,i._t,i.ut);return a<=l?a:null}}}var xn=class extends ks{constructor(t,e){super(t,e,!0)}Hg(t,e,i){e.Ic(this.Ig,ys(this.Vg)),t.Xo(this.Ig,i,ys(this.Vg))}Vb(t,e){return{wt:t,Mt:e,_t:NaN,ut:NaN}}Fg(){let t=this.le.xa();this.Ig=this.le.$a().Eh().map(e=>{let i;if((e.Gr??1)>1){let n=e.Wt[1],o=e.Wt[2],r=e.Wt[3];i=Math.abs(n-r)>Math.abs(o-r)?n:o}else i=e.Wt[3];return this.Bb(e.$n,i,t)})}},$r=class extends xn{zg(t,e){let i=this.le.N();return function(n,o,r,l,a,c,h,u=0,d=0){if(o===null||o.from>=o.to||n.length===0)return null;let p=Math.max(c/2,h??0)+d,f=Number.POSITIVE_INFINITY;if(h!==void 0){let x=h+d,w=kr(n,r-x,o.from,o.to),M=Mr(n,r+x,w,o.to);for(let _=w;_<M;_++){let C=n[_];if(!vc(r,C._t,C._t,h+d))continue;let L=Math.hypot(r-C._t,l-C.ut);L<=h+d&&(f=Math.min(f,L))}}if(o.to-o.from<2){let x=n[o.from],w=Math.max(u/2,p),M=us(r,l,x._t-w,x.ut,x._t+w,x.ut);return M<=p&&(f=Math.min(f,M)),Number.isFinite(f)?Zs(f,2,"series-point"):null}let b=Number.POSITIVE_INFINITY,m=kr(n,r-p,o.from,o.to),y=Mr(n,r+p,m,o.to),g=Math.max(o.from+1,m),v=Math.min(o.to,y+1);for(let x=g;x<v;x++){let w=n[x-1],M=n[x];if(!vc(r,w._t,M._t,p))continue;let _=Lf(r,l,w,M,a,n,x,p);_!==null&&(b=Math.min(b,_))}return Number.isFinite(f)?Zs(f,2,"series-point"):Number.isFinite(b)?Zs(b,1,"series-line"):null}(this.Ig,this.Vg,t,e,i.lineType,i.lineVisible?i.lineWidth:1,i.pointMarkersVisible?i.pointMarkersRadius||i.lineWidth/2+2:void 0,this.oe.Et().wl(),i.hitTestTolerance)}},Fr=class extends $r{constructor(){super(...arguments),this.Lg=new Er}Bb(t,e,i){return{...this.Vb(t,e),...i.xh(t)}}Ug(){let t=this.le.N(),e={ot:this.Ig,Zt:t.lineStyle,Rb:t.lineVisible?t.lineType:void 0,ct:t.lineWidth,Db:t.pointMarkersVisible?t.pointMarkersRadius||t.lineWidth/2+2:void 0,lt:this.Vg,Tb:this.oe.Et().wl()};this.Lg.ht(e)}},Gr={type:"Line",isBuiltIn:!0,defaultOptions:{color:"#2196f3",lineStyle:0,lineWidth:3,lineType:0,lineVisible:!0,crosshairMarkerVisible:!0,crosshairMarkerRadius:4,crosshairMarkerBorderColor:"",crosshairMarkerBorderWidth:2,crosshairMarkerBackgroundColor:"",lastPriceAnimation:0,pointMarkersVisible:!1},bb:(s,t)=>new Fr(s,t)};var Ir=class extends ks{constructor(t,e){super(t,e,!1)}zg(t,e){return Qr(this.Ig,this.Vg,t,e,this.oe.Et().wl(),this.le.N().hitTestTolerance,(i,n)=>{n[0]=i.i_,n[1]=i.n_})}Hg(t,e,i){e.Ic(this.Ig,ys(this.Vg)),t.Qo(this.Ig,i,ys(this.Vg))}wS(t,e,i){return{wt:t,qr:e.Wt[0],Yr:e.Wt[1],Kr:e.Wt[2],Zr:e.Wt[3],_t:NaN,t_:NaN,i_:NaN,n_:NaN,s_:NaN}}Fg(){let t=this.le.xa();this.Ig=this.le.$a().Eh().map(e=>this.Bb(e.$n,e,t))}};var Pr=class extends Me{constructor(){super(...arguments),this.qt=null,this.dS=0}ht(t){this.qt=t}et(t){if(this.qt===null||this.qt.Un.length===0||this.qt.lt===null)return;let{horizontalPixelRatio:e}=t;this.dS=function(o,r){if(o>=2.5&&o<=4)return Math.floor(3*r);let l=1-.2*Math.atan(Math.max(4,o)-4)/(.5*Math.PI),a=Math.floor(o*l*r),c=Math.floor(o*r),h=Math.min(a,c);return Math.max(Math.floor(r),h)}(this.qt.wl,e),this.dS>=2&&Math.floor(e)%2!=this.dS%2&&this.dS--;let i=this.qt.Un;this.qt.MS&&this.gS(t,i,this.qt.lt),this.qt.gi&&this.Lm(t,i,this.qt.lt);let n=this.bS(e);(!this.qt.gi||this.dS>2*n)&&this.SS(t,i,this.qt.lt)}gS(t,e,i){if(this.qt===null)return;let{context:n,horizontalPixelRatio:o,verticalPixelRatio:r}=t,l="",a=Math.min(Math.floor(o),Math.floor(this.qt.wl*o));a=Math.max(Math.floor(o),Math.min(a,this.dS));let c=Math.floor(.5*a),h=null;for(let u=i.from;u<i.to;u++){let d=e[u];d.hh!==l&&(n.fillStyle=d.hh,l=d.hh);let p=Math.round(Math.min(d.t_,d.s_)*r),f=Math.round(Math.max(d.t_,d.s_)*r),b=Math.round(d.i_*r),m=Math.round(d.n_*r),y=Math.round(o*d._t)-c,g=y+a-1;h!==null&&(y=Math.max(h+1,y),y=Math.min(y,g));let v=g-y+1;n.fillRect(y,b,v,p-b),n.fillRect(y,f+1,v,m-f),h=g}}bS(t){let e=Math.floor(1*t);this.dS<=2*e&&(e=Math.floor(.5*(this.dS-1)));let i=Math.max(Math.floor(t),e);return this.dS<=2*i?Math.max(Math.floor(t),Math.floor(1*t)):i}Lm(t,e,i){if(this.qt===null)return;let{context:n,horizontalPixelRatio:o,verticalPixelRatio:r}=t,l="",a=this.bS(o),c=null;for(let h=i.from;h<i.to;h++){let u=e[h];u.rh!==l&&(n.fillStyle=u.rh,l=u.rh);let d=Math.round(u._t*o)-Math.floor(.5*this.dS),p=d+this.dS-1,f=Math.round(Math.min(u.t_,u.s_)*r),b=Math.round(Math.max(u.t_,u.s_)*r);if(c!==null&&(d=Math.max(c+1,d),d=Math.min(d,p)),this.qt.wl*o>2*a)yp(n,d,f,p-d+1,b-f+1,a);else{let m=p-d+1;n.fillRect(d,f,m,b-f+1)}c=p}}SS(t,e,i){if(this.qt===null)return;let{context:n,horizontalPixelRatio:o,verticalPixelRatio:r}=t,l="",a=this.bS(o);for(let c=i.from;c<i.to;c++){let h=e[c],u=Math.round(Math.min(h.t_,h.s_)*r),d=Math.round(Math.max(h.t_,h.s_)*r),p=Math.round(h._t*o)-Math.floor(.5*this.dS),f=p+this.dS-1;if(h.eh!==l){let b=h.eh;n.fillStyle=b,l=b}this.qt.gi&&(p+=a,u+=a,f-=a,d-=a),u>d||n.fillRect(p,u,f-p+1,d-u+1)}}},Br=class extends Ir{constructor(){super(...arguments),this.Lg=new Pr}Bb(t,e,i){return{...this.wS(t,e,i),...i.xh(t)}}Ug(){let t=this.le.N();this.Lg.ht({Un:this.Ig,wl:this.oe.Et().wl(),MS:t.wickVisible,gi:t.borderVisible,lt:this.Vg})}},Uc={type:"Candlestick",isBuiltIn:!0,defaultOptions:{upColor:"#26a69a",downColor:"#ef5350",wickVisible:!0,borderVisible:!0,borderColor:"#378658",borderUpColor:"#26a69a",borderDownColor:"#ef5350",wickColor:"#737375",wickUpColor:"#26a69a",wickDownColor:"#ef5350"},bb:(s,t)=>new Br(s,t)},Ar=class extends Me{constructor(){super(...arguments),this.qt=null,this.xS=[]}ht(t){this.qt=t,this.xS=[]}et({context:t,horizontalPixelRatio:e,verticalPixelRatio:i}){if(this.qt===null||this.qt.ot.length===0||this.qt.lt===null)return;this.xS.length||this.CS(e);let n=Math.max(1,Math.floor(i)),o=Math.round(this.qt.yS*i)-Math.floor(n/2),r=o+n;for(let l=this.qt.lt.from;l<this.qt.lt.to;l++){let a=this.qt.ot[l],c=this.xS[l-this.qt.lt.from],h=Math.round(a.ut*i),u,d;t.fillStyle=a.eh,h<=o?(u=h,d=r):(u=o,d=h-Math.floor(n/2)+n),t.fillRect(c.Fa,u,c.bi-c.Fa+1,d-u)}}CS(t){if(this.qt===null||this.qt.ot.length===0||this.qt.lt===null)return void(this.xS=[]);let e=Math.ceil(this.qt.wl*t)<=1?0:Math.max(1,Math.floor(t)),i=Math.round(this.qt.wl*t)-e;this.xS=new Array(this.qt.lt.to-this.qt.lt.from);for(let o=this.qt.lt.from;o<this.qt.lt.to;o++){let r=this.qt.ot[o],l=Math.round(r._t*t),a,c;if(i%2){let h=(i-1)/2;a=l-h,c=l+h}else{let h=i/2;a=l-h,c=l+h-1}this.xS[o-this.qt.lt.from]={Fa:a,bi:c,PS:l,de:r._t*t,wt:r.wt}}for(let o=this.qt.lt.from+1;o<this.qt.lt.to;o++){let r=this.xS[o-this.qt.lt.from],l=this.xS[o-this.qt.lt.from-1];r.wt===l.wt+1&&r.Fa-l.bi!==e+1&&(l.PS>l.de?l.bi=r.Fa-e-1:r.Fa=l.bi+e+1)}let n=Math.ceil(this.qt.wl*t);for(let o=this.qt.lt.from;o<this.qt.lt.to;o++){let r=this.xS[o-this.qt.lt.from];r.bi<r.Fa&&(r.bi=r.Fa);let l=r.bi-r.Fa+1;n=Math.min(l,n)}if(e>0&&n<4)for(let o=this.qt.lt.from;o<this.qt.lt.to;o++){let r=this.xS[o-this.qt.lt.from];r.bi-r.Fa+1>n&&(r.PS>r.de?r.bi-=1:r.Fa+=1)}}},Nr=class extends xn{constructor(){super(...arguments),this.Lg=new Ar}zg(t,e){let i=this.le.Ft().Nt(this.le.N().base,F(this.le.Lt()).Wt);return i===null?null:Qr(this.Ig,this.Vg,t,e,this.oe.Et().wl(),this.le.N().hitTestTolerance,(n,o)=>{o[0]=n.ut,o[1]=i})}Bb(t,e,i){return{...this.Vb(t,e),...i.xh(t)}}Ug(){let t={ot:this.Ig,wl:this.oe.Et().wl(),lt:this.Vg,yS:this.le.Ft().Nt(this.le.N().base,F(this.le.Lt()).Wt)};this.Lg.ht(t)}},Jr={type:"Histogram",isBuiltIn:!0,defaultOptions:{color:"#26a69a",base:0},bb:(s,t)=>new Nr(s,t)};var Or=class{constructor(t,e){this.le=t,this.Qh=e,this.TS()}detach(){this.le.detachPrimitive(this.Qh)}getSeries(){return this.le}applyOptions(t){this.Qh&&this.Qh.mr&&this.Qh.mr(t)}TS(){this.le.attachPrimitive(this.Qh)}},Tf={autoScale:!0,zOrder:"normal"};function Yc(s,t){return Mn(Math.min(Math.max(s,12),30)*t)}function Pi(s,t){let e=s==="circle"?.8:s==="square"?.7:1;return Mn(Math.max(t,12)*e)}function Gc(s){return function(t){let e=Math.ceil(t);return e%2!=0?e-1:e}(Yc(s,1))}function Jc(s){return Math.max(Yc(s,.1),3)}function Cc(s,t,e){return t?s:e?Math.ceil(s/2):0}function Lc(s,t,e,i){let n=(Pi("arrowUp",i)-1)/2*e.XS,o=(Mn(i/2)-1)/2*e.XS;t.beginPath(),s?(t.moveTo(e._t-n,e.ut),t.lineTo(e._t,e.ut-n),t.lineTo(e._t+n,e.ut),t.lineTo(e._t+o,e.ut),t.lineTo(e._t+o,e.ut+n),t.lineTo(e._t-o,e.ut+n),t.lineTo(e._t-o,e.ut)):(t.moveTo(e._t-n,e.ut),t.lineTo(e._t,e.ut+n),t.lineTo(e._t+n,e.ut),t.lineTo(e._t+o,e.ut),t.lineTo(e._t+o,e.ut-n),t.lineTo(e._t-o,e.ut-n),t.lineTo(e._t-o,e.ut)),t.fill()}function Tc(s,t,e,i,n,o){let r=(Pi("arrowUp",i)-1)/2,l=(Mn(i/2)-1)/2;return n>=t-l-2&&n<=t+l+2&&o>=(s?e:e-r)-2&&o<=(s?e+r:e)+2?!0:(()=>{if(n<t-r-3||n>t+r+3||o<(s?e-r-3:e)||o>(s?e:e+r+3))return!1;let a=Math.abs(n-t);return Math.abs(o-e)+3>=a/2})()}var Wr=class{constructor(){this.qt=null,this.$s=new ai,this.F=-1,this.W="",this._m="",this.JS="normal"}ht(t){this.qt=t}js(t,e,i){this.F===t&&this.W===e||(this.F=t,this.W=e,this._m=gs(t,e),this.$s.Os()),this.JS=i}Qs(t,e){if(this.qt===null||this.qt.lt===null)return null;for(let i=this.qt.lt.from;i<this.qt.lt.to;i++){let n=this.qt.ot[i];if(n&&zf(n,t,e))return{zOrder:"normal",externalId:n.ie??"",itemType:"marker"}}return null}draw(t){this.JS!=="aboveSeries"&&t.useBitmapCoordinateSpace(e=>{this.et(e)})}drawBackground(t){this.JS==="aboveSeries"&&t.useBitmapCoordinateSpace(e=>{this.et(e)})}et({context:t,horizontalPixelRatio:e,verticalPixelRatio:i}){if(this.qt!==null&&this.qt.lt!==null){t.textBaseline="middle",t.font=this._m;for(let n=this.qt.lt.from;n<this.qt.lt.to;n++){let o=this.qt.ot[n];o.ri!==void 0&&(o.ri.nn=this.$s.Ii(t,o.ri.QS),o.ri.$t=this.F,o.ri._t=o._t-o.ri.nn/2),Rf(o,t,e,i)}}}};function Rf(s,t,e,i){t.fillStyle=s.R,s.ri!==void 0&&function(n,o,r,l,a,c){n.save(),n.scale(a,c),n.fillText(o,r,l),n.restore()}(t,s.ri.QS,s.ri._t,s.ri.ut,e,i),function(n,o,r){if(n.Rh!==0){switch(n.tx){case"arrowDown":return void Lc(!1,o,r,n.Rh);case"arrowUp":return void Lc(!0,o,r,n.Rh);case"circle":return void function(l,a,c){let h=(Pi("circle",c)-1)/2;l.beginPath(),l.arc(a._t,a.ut,h*a.XS,0,2*Math.PI,!1),l.fill()}(o,r,n.Rh);case"square":return void function(l,a,c){let h=Pi("square",c),u=(h-1)*a.XS/2,d=a._t-u,p=a.ut-u;l.fillRect(d,p,h*a.XS,h*a.XS)}(o,r,n.Rh)}n.tx}}(s,t,function(n,o,r){let l=Math.max(1,Math.floor(o))%2/2;return{_t:Math.round(n._t*o)+l,ut:n.ut*r,XS:o}}(s,e,i))}function zf(s,t,e){return!(s.ri===void 0||!function(i,n,o,r,l,a){let c=r/2;return l>=i&&l<=i+o&&a>=n-c&&a<=n+c}(s.ri._t,s.ri.ut,s.ri.nn,s.ri.$t,t,e))||function(i,n,o){if(i.Rh===0)return!1;switch(i.tx){case"arrowDown":return Tc(!0,i._t,i.ut,i.Rh,n,o);case"arrowUp":return Tc(!1,i._t,i.ut,i.Rh,n,o);case"circle":return function(r,l,a,c,h){let u=2+Pi("circle",a)/2,d=r-c,p=l-h;return Math.sqrt(d*d+p*p)<=u}(i._t,i.ut,i.Rh,n,o);case"square":return function(r,l,a,c,h){let u=Pi("square",a),d=(u-1)/2,p=r-d,f=l-d;return c>=p&&c<=p+u&&h>=f&&h<=f+u}(i._t,i.ut,i.Rh,n,o)}}(s,t,e)}function Rc(s){return s==="atPriceTop"||s==="atPriceBottom"||s==="atPriceMiddle"}function Ef(s,t,e,i,n,o,r,l){let a=function(f,b,m){if(Rc(b.position)&&b.price!==void 0)return b.price;if("value"in(y=f)&&typeof y.value=="number")return f.value;var y;if(function(g){return"open"in g&&"high"in g&&"low"in g&&"close"in g}(f)){if(b.position==="inBar")return f.close;if(b.position==="aboveBar")return m?f.low:f.high;if(b.position==="belowBar")return m?f.high:f.low}}(e,t,r.priceScale().options().invertScale);if(a===void 0)return;let c=Rc(t.position),h=l.timeScale(),u=li(t.size)?Math.max(t.size,0):1,d=Gc(h.options().barSpacing)*u,p=d/2;switch(s.Rh=d,t.position){case"inBar":case"atPriceMiddle":return s.ut=F(r.priceToCoordinate(a)),void(s.ri!==void 0&&(s.ri.ut=s.ut+p+o+.6*n));case"aboveBar":case"atPriceTop":{let f=c?0:i.ix;return s.ut=F(r.priceToCoordinate(a))-p-f,s.ri!==void 0&&(s.ri.ut=s.ut-p-.6*n,i.ix+=1.2*n),void(c||(i.ix+=d+o))}case"belowBar":case"atPriceBottom":{let f=c?0:i.nx;return s.ut=F(r.priceToCoordinate(a))+p+f,s.ri!==void 0&&(s.ri.ut=s.ut+p+o+.6*n,i.nx+=1.2*n),void(c||(i.nx+=d+o))}}}var Dr=class{constructor(t,e,i){this.sx=[],this.xt=!0,this.hx=!0,this.Xt=new Wr,this.Re=t,this.Qv=e,this.qt={ot:[],lt:null},this.yn=i}renderer(){if(!this.Re.options().visible)return null;this.xt&&this.Ag();let t=this.Qv.options().layout;return this.Xt.js(t.fontSize,t.fontFamily,this.yn.zOrder),this.Xt.ht(this.qt),this.Xt}lx(t){this.sx=t,this.Pt("data")}Pt(t){this.xt=!0,t==="data"&&(this.hx=!0)}ox(t){this.xt=!0,this.yn=t}zOrder(){return this.yn.zOrder==="aboveSeries"?"top":this.yn.zOrder}Ag(){let t=this.Qv.timeScale(),e=this.sx;this.hx&&(this.qt.ot=e.map(c=>({wt:c.time,_t:0,ut:0,Rh:0,tx:c.shape,R:c.color,ie:c.id,_x:c._x,ri:void 0})),this.hx=!1);let i=this.Qv.options().layout;this.qt.lt=null;let n=t.getVisibleLogicalRange();if(n===null)return;let o=new Ve(Math.floor(n.from),Math.ceil(n.to));if(this.Re.dataByIndex(0,1)===null||this.qt.ot.length===0)return;let r=NaN,l=Jc(t.options().barSpacing),a={ix:l,nx:l};this.qt.lt=jc(this.qt.ot,o,!0);for(let c=this.qt.lt.from;c<this.qt.lt.to;c++){let h=e[c];h.time!==r&&(a.ix=l,a.nx=l,r=h.time);let u=this.qt.ot[c];u._t=F(t.logicalToCoordinate(h.time)),h.text!==void 0&&h.text.length>0&&(u.ri={QS:h.text,_t:0,ut:0,nn:0,$t:0});let d=this.Re.dataByIndex(h.time,0);d!==null&&Ef(u,h,d,a,i.fontSize,l,this.Re,this.Qv)}this.xt=!1}};function zc(s){return{...Tf,...s}}var qr=class{constructor(t){this.Kh=null,this.sx=[],this.ux=[],this.vx=null,this.Re=null,this.Qv=null,this.mx=!0,this.wx=null,this.Mx=null,this.gx=null,this.bx=!0,this.yn=zc(t)}attached(t){this.Sx(),this.Qv=t.chart,this.Re=t.series,this.Kh=new Dr(this.Re,F(this.Qv),this.yn),this.ZS=t.requestUpdate,this.Re.subscribeDataChanged(e=>this.sb(e)),this.bx=!0,this.ES()}ES(){this.ZS&&this.ZS()}detached(){this.Re&&this.vx&&this.Re.unsubscribeDataChanged(this.vx),this.Qv=null,this.Re=null,this.Kh=null,this.vx=null}lx(t){this.bx=!0,this.sx=t,this.Sx(),this.mx=!0,this.Mx=null,this.ES()}xx(){return this.sx}paneViews(){return this.Kh?[this.Kh]:[]}updateAllViews(){this.Cx()}hitTest(t,e){return this.Kh?this.Kh.renderer()?.Qs(t,e)??null:null}autoscaleInfo(t,e){if(this.yn.autoScale&&this.Kh){let i=this.yx();if(i)return{priceRange:null,margins:i}}return null}mr(t){this.yn=zc({...this.yn,...t}),this.ES&&this.ES()}yx(){let t=F(this.Qv).timeScale().options().barSpacing;if(this.mx||t!==this.gx){if(this.gx=t,this.sx.length>0){let e=Jc(t),i=1.5*Gc(t)+2*e,n=this.Px();this.wx={above:Cc(i,n.aboveBar,n.inBar),below:Cc(i,n.belowBar,n.inBar)}}else this.wx=null;this.mx=!1}return this.wx}Px(){return this.Mx===null&&(this.Mx=this.sx.reduce((t,e)=>(t[e.position]||(t[e.position]=!0),t),{inBar:!1,aboveBar:!1,belowBar:!1,atPriceTop:!1,atPriceBottom:!1,atPriceMiddle:!1})),this.Mx}Sx(){if(!this.bx||!this.Qv||!this.Re)return;let t=this.Qv.timeScale(),e=this.Re?.data();if(t.getVisibleLogicalRange()==null||!this.Re||e.length===0)return void(this.ux=[]);let i=t.timeToIndex(F(e[0].time),!0);this.ux=this.sx.map((n,o)=>{let r=t.timeToIndex(n.time,!0),l=r<i?1:-1,a=F(this.Re).dataByIndex(r,l),c={time:t.timeToIndex(F(a).time,!1),position:n.position,shape:n.shape,color:n.color,id:n.id,_x:o,text:n.text,size:n.size,price:n.price,th:n.time};if(n.position==="atPriceTop"||n.position==="atPriceBottom"||n.position==="atPriceMiddle"){if(n.price===void 0)throw new Error(`Price is required for position ${n.position}`);return{...c,position:n.position,price:n.price}}return{...c,position:n.position,price:n.price}}),this.bx=!1}Cx(t){this.Kh&&(this.Sx(),this.Kh.lx(this.ux),this.Kh.ox(this.yn),this.Kh.Pt(t))}sb(t){this.bx=!0,this.ES()}},Vr=class extends Or{constructor(t,e,i){super(t,e),i&&this.setMarkers(i)}setMarkers(t){this.Qh.lx(t)}markers(){return this.Qh.xx()}};function Zc(s,t,e){let i=new Vr(s,new qr(e??{}));return t&&i.setMarkers(t),i}var ux={...Ec,color:"#2196f3"};var $f=Object.defineProperty,Ff=(s,t,e)=>t in s?$f(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e,ot=(s,t,e)=>Ff(s,typeof t!="symbol"?t+"":t,e),mi=6;function rt(){return mi}function Ui(){return mi-6}function ne(){return 6+mi}function If(s,t){let e=mi;mi=Math.max(6,Number.isFinite(s)?s:6);try{return t()}finally{mi=e}}var Xc=9;function Z(s){if(s.lineStyle==="dashed")return"6 4";if(s.lineStyle==="dotted")return"2 3"}function le(s){return Math.max(mi,(s?.width??1)/2+2+Ui())}function Es(s){if(s.fillBackground===!1)return{fill:"none",fillOpacity:0};let t=s.backgroundColor||s.color,e=s.transparency!=null?Math.max(0,Math.min(1,(100-s.transparency)/100)):.08;return{fill:t,fillOpacity:e}}function st(s,t,e,i){let n=i.x-e.x,o=i.y-e.y,r=n*n+o*o;if(r===0)return Math.hypot(s-e.x,t-e.y);let l=((s-e.x)*n+(t-e.y)*o)/r;return l=Math.max(0,Math.min(1,l)),Math.hypot(s-(e.x+l*n),t-(e.y+l*o))}function qi(s,t,e){let i=!1;for(let n=0,o=e.length-1;n<e.length;o=n++){let r=e[n].x,l=e[n].y,a=e[o].x,c=e[o].y;l>t!=c>t&&s<(a-r)*(t-l)/(c-l||1e-9)+r&&(i=!i)}return i}function Jt(s,t){let e=Math.min(s.x,t.x),i=Math.max(s.x,t.x),n=Math.min(s.y,t.y),o=Math.max(s.y,t.y);return[{x:e,y:n},{x:i,y:n},{x:i,y:o},{x:e,y:o}]}function ht(s){if(typeof s=="number")return s;if(typeof s=="string"){let t=Date.parse(s);return Number.isFinite(t)?t/1e3:null}return typeof s=="object"&&s!==null&&"year"in s?Date.UTC(s.year,s.month-1,s.day)/1e3:null}var Nh={color:"#2962ff",width:1,lineStyle:"solid"};function Pf(s,t){if(!s||!t)return!0;let e=/^(\d+)([A-Z]+)?$/.exec(t.trim().toUpperCase());if(!e)return!0;let i=Math.max(1,parseInt(e[1],10)),n=(o,r)=>o.on&&r>=o.from&&r<=o.to;switch(e[2]){case"T":return s.ticks;case"R":return s.ranges;case"S":return n(s.seconds,i);case"D":return n(s.days,i);case"W":return n(s.weeks,i);case"M":return n(s.months,i);case void 0:return i%60===0?n(s.hours,i/60):i<60?n(s.minutes,i):n(s.hours,Math.round(i/60));default:return!0}}var _t="#808080",Kt="#f23645",Wt="#ff9800",jt="#4caf50",Ct="#089981",Et="#00bcd4",H="#2962ff",Yi="#9c27b0",me="#e91e63",Wi="#673ab7",Qe=[{coeff:0,color:_t,visible:!0},{coeff:.236,color:Kt,visible:!0},{coeff:.382,color:Wt,visible:!0},{coeff:.5,color:jt,visible:!0},{coeff:.618,color:Ct,visible:!0},{coeff:.786,color:Et,visible:!0},{coeff:1,color:_t,visible:!0},{coeff:1.618,color:H,visible:!0},{coeff:2.618,color:Kt,visible:!0},{coeff:3.618,color:Yi,visible:!0},{coeff:4.236,color:me,visible:!0},{coeff:1.272,color:Wt,visible:!1},{coeff:1.414,color:Kt,visible:!1},{coeff:2.272,color:Wt,visible:!1},{coeff:2.414,color:jt,visible:!1},{coeff:2,color:Ct,visible:!1},{coeff:3,color:Et,visible:!1},{coeff:3.272,color:_t,visible:!1},{coeff:3.414,color:H,visible:!1},{coeff:4,color:Kt,visible:!1},{coeff:4.272,color:Yi,visible:!1},{coeff:4.414,color:me,visible:!1},{coeff:4.618,color:Wt,visible:!1},{coeff:4.764,color:Ct,visible:!1}],Be=[{coeff:.25,color:"#ffb74d",visible:!1},{coeff:.382,color:"#81c784",visible:!1},{coeff:.5,color:Ct,visible:!0},{coeff:.618,color:Ct,visible:!1},{coeff:.75,color:Et,visible:!1},{coeff:1,color:H,visible:!0},{coeff:1.5,color:Yi,visible:!1},{coeff:1.75,color:me,visible:!1},{coeff:2,color:"#f77c80",visible:!1}],xl=[{coeff:1/8,color:Wt,visible:!0,label:"1/8"},{coeff:1/4,color:Ct,visible:!0,label:"1/4"},{coeff:1/3,color:jt,visible:!0,label:"1/3"},{coeff:1/2,color:Ct,visible:!0,label:"1/2"},{coeff:1,color:Et,visible:!0,label:"1/1"},{coeff:2,color:H,visible:!0,label:"2/1"},{coeff:3,color:Yi,visible:!0,label:"3/1"},{coeff:4,color:me,visible:!0,label:"4/1"},{coeff:8,color:Kt,visible:!0,label:"8/1"}],wl=[{coeff:.236,color:Kt,visible:!0},{coeff:.382,color:Wt,visible:!0},{coeff:.5,color:jt,visible:!0},{coeff:.618,color:Ct,visible:!0},{coeff:.786,color:Et,visible:!0},{coeff:1,color:_t,visible:!0},{coeff:1.618,color:H,visible:!1},{coeff:2.618,color:Kt,visible:!1},{coeff:3.618,color:Wi,visible:!1},{coeff:4.236,color:me,visible:!1},{coeff:4.618,color:me,visible:!1}],En=[{coeff:0,color:_t,visible:!0},{coeff:.25,color:Wt,visible:!0},{coeff:.382,color:Et,visible:!0},{coeff:.5,color:jt,visible:!0},{coeff:.618,color:Ct,visible:!0},{coeff:.75,color:H,visible:!0},{coeff:1,color:_t,visible:!0}],kl=[{coeff:0,color:_t,visible:!0,width:2,style:"solid"},{coeff:.382,color:Kt,visible:!0,width:2,style:"solid"},{coeff:.5,color:"#81c784",visible:!1,width:2,style:"solid"},{coeff:.618,color:jt,visible:!0,width:2,style:"solid"},{coeff:1,color:Ct,visible:!0,width:2,style:"solid"},{coeff:1.382,color:Et,visible:!0,width:2,style:"solid"},{coeff:1.618,color:_t,visible:!0,width:2,style:"solid"},{coeff:2,color:H,visible:!0,width:2,style:"solid"},{coeff:2.382,color:me,visible:!0,width:2,style:"solid"},{coeff:2.618,color:Yi,visible:!0,width:2,style:"solid"},{coeff:3,color:"#673ab7",visible:!0,width:2,style:"solid"}],Ml={visible:!0,color:_t,width:2,style:"dashed"},Sl=Ml,Bf={visible:!0,color:_t,width:2,style:"solid"},Bi=(s,t)=>({color:s,width:2,visible:t}),wt=(s,t,e,i)=>({color:s,width:2,visible:t,x:e,y:i}),$n=[Bi(_t,!0),Bi(Wt,!0),Bi(Et,!0),Bi(jt,!0),Bi(Ct,!0),Bi(_t,!0)],Fn=[wt("#b39ddb",!1,8,1),wt(Kt,!1,5,1),wt(_t,!1,4,1),wt(Wt,!1,3,1),wt(Et,!0,2,1),wt(jt,!0,1,1),wt(Ct,!0,1,2),wt(Ct,!1,1,3),wt(H,!1,1,4),wt("#9575cd",!1,1,5),wt("#b39ddb",!1,1,8)],In=[wt(Wt,!0,1,0),wt(Wt,!0,1,1),wt(Wt,!0,1.5,0),wt(Et,!0,2,0),wt(Et,!0,2,1),wt(jt,!0,3,0),wt(jt,!0,3,1),wt(Ct,!0,4,0),wt(Ct,!0,4,1),wt(H,!0,5,0),wt(H,!0,5,1)],Oh={visible:!0,color:"rgba(21, 56, 153, 0.8)",width:1,style:"solid"},_l=[{coeff:0,color:_t,visible:!0},{coeff:1,color:H,visible:!0},{coeff:2,color:H,visible:!0},{coeff:3,color:H,visible:!0},{coeff:5,color:H,visible:!0},{coeff:8,color:H,visible:!0},{coeff:13,color:H,visible:!0},{coeff:21,color:H,visible:!0},{coeff:34,color:H,visible:!0},{coeff:55,color:H,visible:!0},{coeff:89,color:H,visible:!0}],Cl=[{coeff:1,color:jt,visible:!0},{coeff:2,color:"#808000",visible:!1},{coeff:3,color:"#00897b",visible:!1}],th=[{visible:!0,color:jt,width:1,style:"solid"},{visible:!0,color:"#808000",width:1,style:"solid"},{visible:!0,color:"#00897b",width:1,style:"solid"}],Ll=[{coeff:.236,color:Kt,visible:!0},{coeff:.382,color:Wt,visible:!0},{coeff:.5,color:Ct,visible:!0},{coeff:.618,color:jt,visible:!0},{coeff:.786,color:Et,visible:!0},{coeff:1,color:_t,visible:!0},{coeff:1.618,color:H,visible:!0},{coeff:2.618,color:me,visible:!0},{coeff:3.618,color:H,visible:!0},{coeff:4.236,color:me,visible:!0},{coeff:4.618,color:Kt,visible:!0}],Tl=[{coeff:.236,color:Kt,visible:!0},{coeff:.382,color:Wt,visible:!0},{coeff:.5,color:Ct,visible:!0},{coeff:.618,color:jt,visible:!0},{coeff:.786,color:Et,visible:!0},{coeff:1,color:_t,visible:!0},{coeff:1.618,color:H,visible:!0},{coeff:2.618,color:me,visible:!0},{coeff:3.618,color:H,visible:!0},{coeff:4.236,color:me,visible:!0},{coeff:4.618,color:Kt,visible:!0}],Pn=[{coeff:0,color:_t,visible:!0},{coeff:.25,color:Wt,visible:!0},{coeff:.382,color:Et,visible:!0},{coeff:.5,color:jt,visible:!0},{coeff:.618,color:Ct,visible:!0},{coeff:.75,color:H,visible:!0},{coeff:1,color:_t,visible:!0}],Af=7,Nf={upColor:"#ACE5DC",downColor:"#FAA1A4",drawBorder:!0,borderUpColor:"#089981",borderDownColor:"#F23645",drawWick:!0,wickColor:"#808080"},Wh={base:{visible:!0,color:Kt,width:1,style:"dashed"},up:{visible:!0,color:H,width:2,style:"solid"},down:{visible:!0,color:H,width:2,style:"solid"}};function Of(s){let t=(e,i,n)=>({visible:e,color:i,width:n,style:"solid"});return{rowsLayout:"rows",rows:24,volume:"upDown",vaVolume:70,extendRight:!1,visible:!0,showValues:!1,valuesColor:"#DBDBDB",percentWidth:30,placement:s==="anchored-volume-profile"?"right":"left",upColor:"rgba(38, 198, 218, 0.5)",downColor:"rgba(236, 64, 122, 0.5)",vaUpColor:"rgba(38, 198, 218, 0.75)",vaDownColor:"rgba(236, 64, 122, 0.75)",vah:t(!1,"#DBDBDB",2),val:t(!1,"#DBDBDB",2),poc:t(!0,"#DBDBDB",2),developingPoc:t(!1,"#DBDBDB",1),developingVah:t(!1,"#00BCD4",1),developingVal:t(!1,"#00BCD4",1),boxColor:"rgba(38, 198, 218, 0.05)"}}function Rl(s,t){return{...Of(s),...t.vp??{}}}var Vn=[-.25,0,.25,.5,.75,1,1.25].map((s,t)=>({coeff:s,color:H,visible:t===1||t===3||t===5,width:t===1||t===5?2:1,style:t===3?"dashed":"solid"})),Wf=Be.map(s=>s.coeff===.5?{...s,color:Et}:s),zl={"horizontal-line":{kind:"horizontal-line",pointCount:1,preview:"none",isBbox:!1,hotkey:"Alt + H",defaults:{width:2,textColor:"#2962ff",showPriceLabels:!0}},"horizontal-ray":{kind:"horizontal-ray",pointCount:1,preview:"none",isBbox:!1,hotkey:"Alt + J",defaults:{width:2,showPriceLabels:!0}},"vertical-line":{kind:"vertical-line",pointCount:1,preview:"none",isBbox:!1,hotkey:"Alt + V",defaults:{width:2,textColor:"#2962ff",showTime:!0,extendLine:!0}},"cross-line":{kind:"cross-line",pointCount:1,preview:"none",isBbox:!1,hotkey:"Alt + C",defaults:{width:2,textColor:"#ffffff",showPriceLabels:!0,showTime:!0}},"arrow-marker":{kind:"arrow-marker",pointCount:2,preview:"line",isBbox:!1,defaults:{color:"#1e53e5",width:2,textColor:"#1e53e5",fontSize:16,bold:!0}},"arrow-mark-up":{kind:"arrow-mark-up",pointCount:1,preview:"none",isBbox:!1,defaults:{color:"#089981",fontSize:14}},"arrow-mark-down":{kind:"arrow-mark-down",pointCount:1,preview:"none",isBbox:!1,defaults:{color:"#cc2f3c",fontSize:14}},"price-label":{kind:"price-label",pointCount:1,preview:"none",isBbox:!1,defaults:{color:H,textColor:"#ffffff",fontSize:14,backgroundColor:H,borderColor:H,transparency:0}},"flag-mark":{kind:"flag-mark",pointCount:1,preview:"none",isBbox:!1,defaults:{color:"#2962ff"}},"trend-line":{kind:"trend-line",pointCount:2,preview:"line",isBbox:!1,hotkey:"Alt + T",defaults:{width:2,textColor:"#2962ff",fontSize:14,horzLabelsAlign:"center",vertLabelsAlign:"bottom"}},ray:{kind:"ray",pointCount:2,preview:"line",isBbox:!1,defaults:{width:2,textColor:"#2962ff",fontSize:14,horzLabelsAlign:"center",vertLabelsAlign:"bottom",extendRight:!0}},"extended-line":{kind:"extended-line",pointCount:2,preview:"line",isBbox:!1,defaults:{width:2,textColor:"#2962ff",fontSize:14,horzLabelsAlign:"center",vertLabelsAlign:"bottom",extendLeft:!0,extendRight:!0}},"info-line":{kind:"info-line",pointCount:2,preview:"line",isBbox:!1,defaults:{width:2,textColor:"#2962ff",fontSize:14,horzLabelsAlign:"center",vertLabelsAlign:"bottom",showStats:!0,showPriceRange:!0,showPercentPriceRange:!0,showPipsPriceRange:!0,showBarsRange:!0,showDateTimeRange:!0,showDistance:!0,showAngle:!0}},"trend-angle":{kind:"trend-angle",pointCount:2,preview:"line",isBbox:!1,defaults:{width:2,fontSize:12}},"long-position":{kind:"long-position",pointCount:1,preview:"none",isBbox:!1,defaults:{color:_t,width:1,textColor:"#ffffff",fontSize:12,stopColor:"#f23645",stopTransparency:80,targetColor:"#089981",targetTransparency:80,showPriceLabels:!0,accountSize:1e3,riskPercent:25,lotSize:1,riskDisplayMode:"percents",leverage:1e4,qtyPrecision:"default"}},"short-position":{kind:"short-position",pointCount:1,preview:"none",isBbox:!1,defaults:{color:_t,width:1,textColor:"#ffffff",fontSize:12,stopColor:"#f23645",stopTransparency:80,targetColor:"#089981",targetTransparency:80,showPriceLabels:!0,accountSize:1e3,riskPercent:25,lotSize:1,riskDisplayMode:"percents",leverage:1e4,qtyPrecision:"default"}},"gann-fan":{kind:"gann-fan",pointCount:2,preview:"line",isBbox:!1,defaults:{width:2,levels:xl,fillBackground:!0,transparency:80}},"gann-box":{kind:"gann-box",pointCount:2,preview:"rect",isBbox:!0,defaults:{color:"rgba(21, 56, 153, 0.8)",width:2,lineStyle:"solid",levels:Pn,vLevels:Pn,showLeftLabels:!0,showRightLabels:!0,showTopLabels:!0,showBottomLabels:!0,fillBackground:!0,transparency:80,fillVertBackground:!0,vertTransparency:80,fans:{visible:!1,color:"#9C9C9C"},reverse:!1}},"fib-time-zone":{kind:"fib-time-zone",pointCount:2,preview:"line",isBbox:!1,defaults:{width:2,levels:_l,fillBackground:!1,transparency:80,showLabels:!0,horzLabelsAlign:"right",vertLabelsAlign:"bottom"}},"fib-circles":{kind:"fib-circles",pointCount:2,preview:"line",isBbox:!1,defaults:{color:_t,width:2,levels:Tl,fillBackground:!0,transparency:80}},"fib-speed-resistance-fan":{kind:"fib-speed-resistance-fan",pointCount:2,preview:"line",isBbox:!1,defaults:{width:2,levels:En,vLevels:En,fillBackground:!0,transparency:80,showLeftLabels:!0,showRightLabels:!0,showTopLabels:!0,showBottomLabels:!0,reverse:!1,fanGrid:Oh}},"fib-speed-resistance-arcs":{kind:"fib-speed-resistance-arcs",pointCount:2,preview:"line",isBbox:!1,defaults:{width:2,levels:Ll,fillBackground:!0,transparency:80}},"fib-spiral":{kind:"fib-spiral",pointCount:2,preview:"line",isBbox:!1,defaults:{color:Et,width:2}},"trend-based-fib-time":{kind:"trend-based-fib-time",pointCount:3,preview:"line",isBbox:!1,defaults:{width:2,levels:kl,fibTrendLine:Ml,fillBackground:!0,transparency:80,showLabels:!0,horzLabelsAlign:"right",vertLabelsAlign:"bottom"}},"gann-square-fixed":{kind:"gann-square-fixed",pointCount:2,preview:"line",isBbox:!1,defaults:{width:2,gannLevels:$n,gannFans:Fn,gannArcs:In,fillBackground:!0,transparency:80,reverse:!1}},"gann-square":{kind:"gann-square",pointCount:2,preview:"line",isBbox:!1,defaults:{width:2,gannLevels:$n,gannFans:Fn,gannArcs:In,fillBackground:!0,transparency:80,reverse:!1,showLabels:!0,labelFontSize:12}},sector:{kind:"sector",pointCount:3,preview:"line",isBbox:!1,defaults:{color:"#9c9c9c",width:2,fillBackground:!0,transparency:80,sectorColor1:H,sectorColor2:Yi}},"fib-wedge":{kind:"fib-wedge",pointCount:3,preview:"line",isBbox:!1,defaults:{width:2,levels:wl,fillBackground:!0,transparency:80}},pitchfan:{kind:"pitchfan",pointCount:3,preview:"line",isBbox:!1,defaults:{color:"#f23645",width:2,levels:Wf,fillBackground:!0,transparency:80}},"cyclic-lines":{kind:"cyclic-lines",pointCount:2,preview:"line",isBbox:!1,defaults:{color:"#80ccdb",width:2}},"sine-line":{kind:"sine-line",pointCount:2,preview:"line",isBbox:!1,defaults:{color:"#159980",width:2}},"time-cycles":{kind:"time-cycles",pointCount:2,preview:"line",isBbox:!1,defaults:{color:"#159980",width:2,fillBackground:!0,backgroundColor:"#6aa84f",transparency:50}},"fib-retracement":{kind:"fib-retracement",pointCount:2,preview:"line",isBbox:!1,hotkey:"Alt + F",defaults:{width:2,levels:Qe,fillBackground:!0,transparency:80}},arrow:{kind:"arrow",pointCount:2,preview:"line",isBbox:!1,defaults:{width:2,textColor:H,fontSize:14,horzLabelsAlign:"center",vertLabelsAlign:"bottom",leftEnd:0,rightEnd:1}},rectangle:{kind:"rectangle",pointCount:2,preview:"rect",isBbox:!0,hotkey:"Alt + Shift + R",defaults:{color:"#9c27b0",width:2,fillBackground:!0,backgroundColor:"#9c27b0",transparency:50,rectMiddleLine:{visible:!1,color:"#9c27b0",width:1,style:"dashed"}}},circle:{kind:"circle",pointCount:2,preview:"line",isBbox:!1,defaults:{width:2,color:"#ff9800",fillBackground:!0,backgroundColor:"#ff9800",transparency:80}},ellipse:{kind:"ellipse",pointCount:3,preview:"line",isBbox:!1,defaults:{width:2,color:"#f23645",fillBackground:!0,backgroundColor:"#f23645",transparency:50}},"price-range":{kind:"price-range",pointCount:2,preview:"rect",isBbox:!1,defaults:{width:2,color:H,fillBackground:!0,backgroundColor:H,transparency:85,textColor:"#ffffff",fontSize:12,customTextColor:H,customTextSize:12}},"date-range":{kind:"date-range",pointCount:2,preview:"rect",isBbox:!1,defaults:{width:2,color:H,fillBackground:!0,backgroundColor:H,transparency:85,textColor:"#ffffff",fontSize:12,customTextColor:H,customTextSize:12}},"date-and-price-range":{kind:"date-and-price-range",pointCount:2,preview:"rect",isBbox:!1,defaults:{width:2,color:H,fillBackground:!0,backgroundColor:H,transparency:85,textColor:"#ffffff",fontSize:12,customTextColor:H,customTextSize:12}},"position-forecast":{kind:"position-forecast",pointCount:2,preview:"line",isBbox:!1,defaults:{width:2,color:"#2962FF",transparency:10,sourceTextColor:"#ffffff",sourceBackColor:"#2962FF",sourceStrokeColor:"#2962FF",targetTextColor:"#ffffff",targetBackColor:"#2962FF",targetStrokeColor:"#2962FF",successTextColor:"#ffffff",successBackground:"#4caf50",failureTextColor:"#ffffff",failureBackground:"#F23645"}},"bar-pattern":{kind:"bar-pattern",pointCount:2,preview:"rect",isBbox:!0},"ghost-feed":{kind:"ghost-feed",pointCount:2,preview:"line",isBbox:!1,variableLength:!0,defaults:{variance:50,transparency:50}},triangle:{kind:"triangle",pointCount:3,preview:"none",isBbox:!1,defaults:{width:2,color:"#089981",fillBackground:!0,backgroundColor:"#089981",transparency:80}},"parallel-channel":{kind:"parallel-channel",pointCount:3,preview:"line",isBbox:!1,defaults:{width:2,levels:Vn,fillBackground:!0,transparency:80,textColor:H,fontSize:14,horzLabelsAlign:"left",vertLabelsAlign:"bottom"}},pitchfork:{kind:"pitchfork",pointCount:3,preview:"line",isBbox:!1,defaults:{color:"#f23645",width:2,levels:Be,fillBackground:!0,transparency:80}},"trend-based-fib-extension":{kind:"trend-based-fib-extension",pointCount:3,preview:"line",isBbox:!1,defaults:{width:2,levels:Qe,fillBackground:!0,transparency:80}},"disjoint-channel":{kind:"disjoint-channel",pointCount:3,preview:"line",isBbox:!1,defaults:{color:"#089981",width:2,fillBackground:!0,backgroundColor:"#089981",transparency:80,textColor:"#089981",fontSize:14,horzLabelsAlign:"left",vertLabelsAlign:"bottom",showPrices:!1,priceLabelTextColor:"#089981",priceLabelFontSize:12,leftEnd:0,rightEnd:0}},"flat-top-bottom":{kind:"flat-top-bottom",pointCount:3,preview:"line",isBbox:!1,defaults:{color:"#ff9800",width:2,fillBackground:!0,backgroundColor:"#ff9800",transparency:80,textColor:"#ff9800",fontSize:14,horzLabelsAlign:"left",vertLabelsAlign:"bottom",showPrices:!1,priceLabelTextColor:"#ff9800",priceLabelFontSize:12,leftEnd:0,rightEnd:0}},"schiff-pitchfork":{kind:"schiff-pitchfork",pointCount:3,preview:"line",isBbox:!1,defaults:{color:"#f23645",width:2,levels:Be,fillBackground:!0,transparency:80}},"modified-schiff-pitchfork":{kind:"modified-schiff-pitchfork",pointCount:3,preview:"line",isBbox:!1,defaults:{color:"#f23645",width:2,levels:Be,fillBackground:!0,transparency:80}},"inside-pitchfork":{kind:"inside-pitchfork",pointCount:3,preview:"line",isBbox:!1,defaults:{color:"#f23645",width:2,levels:Be,fillBackground:!0,transparency:80}},"fib-channel":{kind:"fib-channel",pointCount:3,preview:"line",isBbox:!1,defaults:{width:2,levels:Qe,fillBackground:!0,transparency:80,showPrices:!0,showCoeffs:!0,fibLevelsAsPercents:!1,labelFontSize:12,horzLabelsAlign:"left",vertLabelsAlign:"middle"}},"rotated-rectangle":{kind:"rotated-rectangle",pointCount:3,preview:"line",isBbox:!1,defaults:{color:"#4caf50",width:2,fillBackground:!0,backgroundColor:"#4caf50",transparency:50}},curve:{kind:"curve",pointCount:2,preview:"line",isBbox:!1,defaults:{width:2,fillBackground:!1,backgroundColor:"#2962ff",transparency:50}},arc:{kind:"arc",pointCount:3,preview:"line",isBbox:!1,defaults:{width:2,color:"#e91e63",fillBackground:!0,backgroundColor:"#e91e63",transparency:80}},"double-curve":{kind:"double-curve",pointCount:2,preview:"line",isBbox:!1,defaults:{color:Wi,width:2,fillBackground:!1,backgroundColor:Wi,transparency:80}},"abcd-pattern":{kind:"abcd-pattern",pointCount:4,preview:"line",isBbox:!1,defaults:{color:Ct,width:2,textColor:"#ffffff",fontSize:12}},"xabcd-pattern":{kind:"xabcd-pattern",pointCount:5,preview:"line",isBbox:!1,defaults:{color:H,width:2,textColor:"#ffffff",backgroundColor:H,fillBackground:!0,transparency:85,fontSize:12}},"cypher-pattern":{kind:"cypher-pattern",pointCount:5,preview:"line",isBbox:!1,defaults:{color:H,width:2,textColor:"#ffffff",backgroundColor:H,fillBackground:!0,transparency:85,fontSize:12}},"head-and-shoulders":{kind:"head-and-shoulders",pointCount:7,preview:"line",isBbox:!1,defaults:{color:Ct,width:2,textColor:"#ffffff",fontSize:12,fillBackground:!0,backgroundColor:Ct,transparency:85}},"triangle-pattern":{kind:"triangle-pattern",pointCount:4,preview:"line",isBbox:!1,defaults:{color:Wi,width:2,textColor:"#ffffff",fontSize:12,fillBackground:!0,backgroundColor:Wi,transparency:85}},"three-drives-pattern":{kind:"three-drives-pattern",pointCount:7,preview:"line",isBbox:!1,defaults:{color:Wi,width:2,textColor:"#ffffff",fontSize:12}},"elliott-impulse":{kind:"elliott-impulse",pointCount:6,preview:"line",isBbox:!1,defaults:{color:"#3d85c6",width:2}},"elliott-correction":{kind:"elliott-correction",pointCount:4,preview:"line",isBbox:!1,defaults:{color:"#3d85c6",width:2}},"elliott-triangle":{kind:"elliott-triangle",pointCount:6,preview:"line",isBbox:!1,defaults:{color:Wt,width:2}},"elliott-double-combo":{kind:"elliott-double-combo",pointCount:4,preview:"line",isBbox:!1,defaults:{color:"#6aa84f",width:2}},"elliott-triple-combo":{kind:"elliott-triple-combo",pointCount:6,preview:"line",isBbox:!1,defaults:{color:"#6aa84f",width:2}},polyline:{kind:"polyline",pointCount:2,preview:"line",isBbox:!1,variableLength:!0,defaults:{color:Et,width:2,fillBackground:!0,transparency:80}},path:{kind:"path",pointCount:2,preview:"line",isBbox:!1,variableLength:!0,defaults:{width:2,leftEnd:0,rightEnd:1}},brush:{kind:"brush",pointCount:2,preview:"line",isBbox:!1,freehand:!0,defaults:{color:Et,width:2,fillBackground:!1,backgroundColor:Et,transparency:80,leftEnd:0,rightEnd:0}},highlighter:{kind:"highlighter",pointCount:2,preview:"line",isBbox:!1,freehand:!0,defaults:{color:"#f23645",width:20}},text:{kind:"text",pointCount:1,preview:"none",isBbox:!1,textEditable:!0,defaults:{color:H,fontSize:14,fillBackground:!1,backgroundColor:H,transparency:75,drawBorder:!1,borderColor:"#707070",wordWrap:!1,wordWrapWidth:200}},note:{kind:"note",pointCount:2,preview:"line",isBbox:!1,textEditable:!0,defaults:{color:"#dbdbdb",textColor:"#dbdbdb",backgroundColor:"#2e2e2e",fillBackground:!0,fontSize:14}},pin:{kind:"pin",pointCount:1,preview:"none",isBbox:!1,textEditable:!0,defaults:{color:"#2962ff",textColor:"#dbdbdb",fontSize:14,fillBackground:!0,backgroundColor:"#2e2e2e",transparency:0,drawBorder:!1,borderColor:"#4a4a4a"}},comment:{kind:"comment",pointCount:1,preview:"none",isBbox:!1,textEditable:!0,defaults:{color:H,textColor:"#ffffff",fontSize:16,backgroundColor:H,borderColor:H,transparency:0}},"price-note":{kind:"price-note",pointCount:2,preview:"line",isBbox:!1,textEditable:!0,defaults:{color:H,textColor:H,fontSize:14,horzLabelsAlign:"center",vertLabelsAlign:"bottom",priceLabelTextColor:"#ffffff",priceLabelFontSize:12,priceLabelBackgroundColor:H,priceLabelBorderColor:H}},signpost:{kind:"signpost",pointCount:1,preview:"none",isBbox:!1,textEditable:!0,defaults:{fontSize:12,showImage:!1,plateColor:H,signpostPosition:50}},callout:{kind:"callout",pointCount:2,preview:"line",isBbox:!1,textEditable:!0,defaults:{color:"#0097a7",width:2,textColor:"#ffffff",fontSize:14,backgroundColor:"#0097a7",transparency:50,wordWrap:!1,wordWrapWidth:200}},"font-icon":{kind:"font-icon",pointCount:1,preview:"none",isBbox:!1,defaults:{fontSize:72,color:H}},table:{kind:"table",pointCount:1,preview:"none",isBbox:!1,defaults:{color:"#575757",backgroundColor:"#0f0f0f",textColor:"#dbdbdb",fontSize:14,horzLabelsAlign:"left"}},image:{kind:"image",pointCount:1,preview:"none",isBbox:!1,defaults:{transparency:0}},"regression-trend":{kind:"regression-trend",pointCount:2,preview:"line",isBbox:!1,defaults:{upperDeviation:2,lowerDeviation:-2,useUpperDeviation:!0,useLowerDeviation:!0,regressionSource:"close",showPearsons:!0,fillBackground:!0,transparency:70,regressionLines:Wh}},"anchored-vwap":{kind:"anchored-vwap",pointCount:1,preview:"none",isBbox:!1,defaults:{color:"#1e88e5",width:1,vwapSource:"hlc3",levels:Cl,fillBackground:!0,backgroundColor:"#4caf50",transparency:95}},"fixed-range-volume-profile":{kind:"fixed-range-volume-profile",pointCount:2,preview:"rect",isBbox:!0},"anchored-volume-profile":{kind:"anchored-volume-profile",pointCount:1,preview:"none",isBbox:!1}},Df=new Set(Object.keys(zl));function rl(s){if(s&&Df.has(s))return zl[s]}function Vi(s){let t={...Nh,...zl[s].defaults,...qf(s)};return t.levels&&(t.levels=t.levels.map(e=>({...e}))),t}var qf=()=>{};function Vf(s,t){let e=s[0];return Math.hypot(e.x-t.x,e.y-t.y)<=ne()?{hit:"handle",handleIndex:0}:Math.abs(t.x-e.x)<=Xc+rt()&&Math.abs(t.y-e.y)<=Xc+rt()?{hit:"body"}:null}var jf=[{font:11,circle:14,bold:!0},{font:16,circle:22,bold:!1},{font:18,circle:22,bold:!1},{font:20,circle:28,bold:!1},{font:24,circle:36,bold:!0}],Hf={"elliott-impulse":["0","1","2","3","4","5"],"elliott-correction":["0","A","B","C"],"elliott-triangle":["0","A","B","C","D","E"],"elliott-double-combo":["0","W","X","Y"],"elliott-triple-combo":["0","W","X","Y","X","Z"]},eh=["0","i","ii","iii","iv","v"];function Kf(s,t){let e=Hf[s]??[];return s==="elliott-impulse"?t===1?eh:t===3?eh.map(i=>i.toUpperCase()):e:t%2===1?e.map(i=>i.toLowerCase()):e}function Dh(s,t,e){let i=14-Math.max(0,Math.min(14,Math.round(s.style.elliottDegree??Af))),n=Math.floor(i/3),o=["","brackets","circle"][i%3],r=jf[n],l=Kf(s.kind,n),a=10+r.circle/2,c=t.length>2?Math.sign(t[2].y-t[1].y):1,h=[];return t.forEach((u,d)=>{if(d===0&&!e)return;let p=d%2===0?c:-c,f=l[d]??String(d);h.push({index:d,text:o==="brackets"?`(${f})`:f,cx:u.x,cy:u.y+(p===1?a:-a),radius:r.circle/2,font:r.font,bold:r.bold,deco:o})}),h}function qh(s,t){let[e,i,n]=s,o=i.x-e.x,r=i.y-e.y,l=Math.hypot(o,r)||1,a=r/l,c=-o/l;if(t){let u=n?Math.abs((n.x-e.x)*a+(n.y-e.y)*c):0;return[{x:e.x+a*u,y:e.y+c*u},{x:i.x+a*u,y:i.y+c*u},{x:i.x-a*u,y:i.y-c*u},{x:e.x-a*u,y:e.y-c*u}]}let h=n?(n.x-i.x)*-a+(n.y-i.y)*-c:0;return[e,i,{x:i.x-a*h,y:i.y-c*h},{x:e.x-a*h,y:e.y-c*h}]}function Ce(s,t){var e;let i={...t,...s?.labelContext},n=(e=s?.formatLabel)==null?void 0:e.call(s,i);return n==null?i:{...i,text:n}}function vt(s,t){return s!=null&&s.formatLabel?Ce(s,t).text:t.text}function Vh(s,t,e){if(!(s!=null&&s.formatLabel))return e();let i=s.labelContext;s.labelContext={kind:t.kind,drawingId:t.id};try{return e()}finally{s.labelContext=i}}var Zt;function Qf(){return Zt}var Uf="\u2212";function El(s,t,e){let i=Math.abs(s),n=e?i.toLocaleString("en-US",{minimumFractionDigits:t,maximumFractionDigits:t}):i.toFixed(t);return s<0?`${Uf}${n}`:n}function Yf(s){let t=[[1e9,"\u202FB"],[1e6,"\u202FM"],[1e3,"\u202FK"]];for(let[e,i]of t)if(Math.abs(s)>=e)return`${Number((s/e).toFixed(2))}${i}`;return String(Math.round(s))}function gi(s,t){return Zt?Zt.formatNumber(s,t,!1):s.toFixed(t)}function jh(s,t){return Zt?Zt.formatNumber(s,t,!1):El(s,t,!1)}function Hh(s,t){return Zt?Zt.formatNumber(s,t,!0):El(s,t,!0)}function Xi(s,t,e=!0){return Zt?Zt.formatPercent(s,t):`${e?El(s,t,!1):s.toFixed(t)}%`}function Kh(s,t){return Zt?Zt.formatVolume(s):t?t(s):Yf(s)}function $t(s,t=String(s)){if(!Zt||!Number.isFinite(s)||/e/i.test(t))return t;let e=t.indexOf(".");return Zt.formatNumber(s,e<0?0:t.length-e-1,!1)}var Gf=[["tpPriceOffset","TP price offset",!0],["tpPercentOffset","TP percent offset",!0],["tpTickOffset","TP tick offset",!0],["tpAmount","TP amount",!0],["tpPL","TP PL",!1],["openClosePL","Open/closed PL",!0],["qty","Qty",!0],["riskRewardRatio","Risk/reward ratio",!0],["slPriceOffset","SL price offset",!0],["slPercentOffset","SL percent offset",!0],["slTickOffset","SL tick offset",!0],["slAmount","SL amount",!0],["slPL","SL PL",!1]];function Tn(s,t){var e;return((e=s.positionStats)==null?void 0:e[t])??Gf.find(i=>i[0]===t)[2]}function Sn(s,t){return Hh(s,t)}function Jf(s,t){return jh(s,t)}function ih(s,t,e,i,n,o,r,l,a){let c=m=>Tn(s,t+m),h=!!s.compactStats,u=Sn(e,o),d=i!==0?100*e/i:0,p=Xi(i!==0?Math.round(100*1e3*e/i)/1e3:0,3,!1),f=Math.round(e/n),b="";return c("PriceOffset")&&(b+=h?u:`${t==="tp"?"Target":"Stop"}: ${u}`),c("PercentOffset")&&(b+=b!==""?` (${p})`:p),c("TickOffset")&&(b+=(b!==""?" ":"")+Sn(f,0)),c("Amount")&&(b+=h?(b!==""?" ":"")+$t(r):(b!==""?", ":"")+`Amount: ${$t(r)}`),c("PL")&&(b+=h?(b!==""?" ":"")+Sn(l,o):(b!==""?", ":"")+`PnL: ${Sn(l,o)}`),b&&vt(a,{id:t==="tp"?"position-target":"position-stop",text:b,distance:e,percent:d,ticks:f,amount:r,pnl:l,digits:o})}function Zf(s,t,e,i,n,o,r){let l=!!s.compactStats,a=t!=null?Jf(t,o):null,c="";return Tn(s,"openClosePL")&&a&&(c+=l?a:`${e?"Closed":"Open"} PnL: ${a}`),Tn(s,"qty")&&(c+=(c!==""?l?" ~ ":", ":"")+(l?$t(i):`Qty: ${$t(i)}`)),Tn(s,"riskRewardRatio")&&(c+=(c!==""?`
`:"")+(l?$t(n):`Risk/reward ratio: ${$t(n)}`)),c&&vt(r,{id:"position-middle",text:c,pnl:t,closed:e,qty:i,ratio:n})}var Rs={accountSize:1e3,risk:25,leverage:1e4};function Qh(s,t){let e=s.points[0],i=s.points[1],n=e&&i?Math.abs(i.price-e.price):0;return{stop:s.style.stopLevel??(n||t*100),profit:s.style.profitLevel??(n||t*100)}}function Xf(s){let t=s.accountSize??Rs.accountSize;return s.riskDisplayMode==="money"?Math.min(s.riskAmount??t*(s.riskPercent??Rs.risk)/100,t):(s.riskPercent??Rs.risk)/100*t}function tb(s,t){if(!t||t==="default")return Math.floor(s);let e=Math.pow(10,parseInt(t,10));return Math.round(s*e)/e}function eb(s,t,e){let i=s.accountSize??Rs.accountSize,n=s.leverage??Rs.leverage,o=e>0?Xf(s)/e:1/0,r=t>0?n*i/t:1/0,l=Math.min(o,r),a=Number.isFinite(l)?l:0,c=s.lotSize&&s.lotSize>0?s.lotSize:1;return{qty:a,shown:tb(a/c,s.qtyPrecision)}}function $l(s,t,e){if(s.kind!=="long-position"&&s.kind!=="short-position")return null;let[i,n]=t,o=s.points[0].price,{stop:r,profit:l}=Qh(s,e?.pipSize()??.01),a=s.kind==="long-position"?1:-1,c=e?.priceToY(o+a*l)??i.y-40,h=e?.priceToY(o-a*r)??i.y+40;return c==null||h==null?null:{anchors:[i,{x:n.x,y:i.y},{x:i.x,y:h},{x:i.x,y:c}],yStop:h,yTarget:c,stop:r,profit:l}}function ib(s,t,e,i,n){if(!n||s.points.length<2)return null;let o=n.bars();if(o.length===0)return null;let r=o.length-1,l=n.timeToBarIndex(s.points[0].time),a=s.points[1];if(!a)return null;let c=n.timeToBarIndex(a.time);if(l==null||c==null||c<0)return null;let h=s.points[0].price,u=Math.min(r,c-1),d=null;for(let m=Math.max(l,0);m<=u;m++)if(o[m].high>=h&&o[m].low<=h){d=m;break}let p=null,f=null;if(d!=null)for(let m=d;m<=u;m++){let y=o[m];if(t==="long"?y.low<=e?f=e:y.high>=i&&(f=i):y.high>=e?f=e:y.low<=i&&(f=i),f!=null){p=m;break}}if(p!=null&&f!=null)return{entryIndex:d,closeIndex:p,closed:!0,closePrice:f,barIndex:Math.min(r,p)};let b=Math.min(r,c);return{entryIndex:d,closeIndex:null,closed:!1,closePrice:o[b].close,barIndex:b}}function Uh(s,t){let[e,i]=t;if(!e||!i)return null;if(s.kind==="gann-square-fixed"){let r=i.x-e.x,l=i.y-e.y,a=Math.hypot(r,l);if(a<1e-9)return null;let c={x:e.x+5*a*(r<0?-1:1),y:e.y+5*a*(l<0?-1:1)};return{start:e,end:c,dx:c.x-e.x,dy:c.y-e.y}}let[n,o]=s.style.reverse?[i,e]:[e,i];return{start:n,end:o,dx:o.x-n.x,dy:o.y-n.y}}function Yh(s,t){return t.map((e,i)=>({l:e,t:i/5})).filter(e=>e.l.visible).map(({l:e,t:i})=>({color:e.color,width:e.width,x:s.start.x+i*s.dx,y:s.start.y+i*s.dy}))}function Gh(s,t){return t.filter(e=>e.visible).map(e=>{let i=e.x>e.y?{x:s.end.x,y:s.start.y+e.y/e.x*s.dy}:{x:s.start.x+e.x/e.y*s.dx,y:s.end.y};return{color:e.color,width:e.width,from:s.start,to:i}})}function Jh(s,t){let e=s.dx!==0?s.dy/s.dx:0,i=(r,l)=>e!==0?Math.hypot(r,l/e):Math.abs(r),n=0,o=[];for(let r of t){if(!r.visible)continue;let l=i(r.x/5*s.dx,r.y/5*s.dy);o.push({color:r.color,width:r.width,r:l,prev:n}),n=l}return o}function sb(s,t,e){let i=s.dx<0?-1:1,n=s.dy<0?-1:1,o=s.dx!==0?Math.abs(s.dy/s.dx):1,r=i*n>0?1:0,{x:l,y:a}=s.start,c=`M ${l+i*t} ${a} A ${t} ${t*o} 0 0 ${r} ${l} ${a+n*t*o}`,h=e>0?`L ${l} ${a+n*e*o} A ${e} ${e*o} 0 0 ${1-r} ${l+i*e} ${a}`:`L ${l} ${a}`,u=`M ${l+i*e} ${a} L ${l+i*t} ${a} A ${t} ${t*o} 0 0 ${r} ${l} ${a+n*t*o} ${h} Z`;return{stroke:c,fill:u}}function Zh(s){return{left:Math.min(s.start.x,s.end.x),top:Math.min(s.start.y,s.end.y),right:Math.max(s.start.x,s.end.x),bottom:Math.max(s.start.y,s.end.y)}}function Xh(s,t,e){var i;let n=s.style,[o,r]=t,l=Math.min(o.x,r.x),a=Math.max(o.x,r.x),c=Math.min(o.y,r.y),h=Math.max(o.y,r.y),u=n.levels??Pn,d=n.vLevels??Pn,[p,f]=s.points,b=!!n.reverse,m=w=>{let M=b?f.price:p.price,_=b?p.price-f.price:f.price-p.price;return e?.priceToY(M+w*_)??(b?r.y+w*(o.y-r.y):o.y+w*(r.y-o.y))},y=e?.timeToBarIndex(p.time)??null,g=e?.timeToBarIndex(f.time)??null,v=w=>{if(e&&y!=null&&g!=null){let M=b?g:y,_=b?y-g:g-y,C=e.barIndexToTime(Math.round(M+w*_)),L=C!=null?e.timeToX(C):null;if(L!=null)return L}return b?r.x+w*(o.x-r.x):o.x+w*(r.x-o.x)},x=[];if((i=n.fans)!=null&&i.visible)for(let w=0;w<u.length;w++){let M=v(u[w].coeff);x.push([{x:l,y:h},{x:M,y:c}],[{x:a,y:h},{x:M,y:c}],[{x:l,y:c},{x:M,y:h}],[{x:a,y:c},{x:M,y:h}]);let _=d[w];if(!_)continue;let C=m(_.coeff);x.push([{x:l,y:h},{x:a,y:C}],[{x:a,y:h},{x:l,y:C}],[{x:l,y:c},{x:a,y:C}],[{x:a,y:c},{x:l,y:C}])}return{left:l,right:a,top:c,bottom:h,h:u.filter(w=>w.visible).map(w=>({...w,y:m(w.coeff)})),v:d.filter(w=>w.visible).map(w=>({...w,x:v(w.coeff)})),fanLines:x}}var tu=[.236,.382,.5,.618,1];function Fl(s,t,e,i){let n=s.style;if(s.kind==="fib-retracement"&&t.length>=2&&s.points.length>=2){let[o,r]=t,l=s.points[0].price,a=s.points[1].price,c=!!n.fibLevelsBasedOnLogScale&&!!(i!=null&&i.isLog())&&l>0&&a>0,h=d=>{let p=n.reverse?l:a,f=n.reverse?a:l;return c?Math.exp(Math.log(p)+d*(Math.log(f)-Math.log(p))):p+d*(f-p)},u=d=>n.reverse?o.y+(r.y-o.y)*d:r.y+(o.y-r.y)*d;return{left:n.extendLeft?0:Math.min(o.x,r.x),right:n.extendRight?e:Math.max(o.x,r.x),yOf:d=>c?u(d):i?.priceToY(h(d))??u(d),priceOf:h}}if(s.kind==="trend-based-fib-extension"&&t.length>=3&&s.points.length>=3){let[,o,r]=t,l=s.points[0].price,a=s.points[1].price,c=s.points[2].price,h=n.reverse?l-a:a-l,u=n.reverse?t[0].y-t[1].y:t[1].y-t[0].y,d=!!n.fibLevelsBasedOnLogScale&&!!(i!=null&&i.isLog())&&l>0&&a>0&&c>0,p=b=>{if(!d)return c+h*b;let m=n.reverse?Math.log(l)-Math.log(a):Math.log(a)-Math.log(l);return Math.exp(Math.log(c)+b*m)},f=b=>r.y+u*b;return{left:n.extendLeft?0:Math.min(o.x,r.x),right:n.extendRight?e:Math.max(o.x,r.x),yOf:b=>d?f(b):i?.priceToY(p(b))??f(b),priceOf:p}}return null}function Le(s,t){return(s.levels??t).filter(e=>e.visible).slice().sort((e,i)=>e.coeff-i.coeff)}function Lt(s){return s.fillBackground===!1?0:Math.max(0,Math.min(1,(100-(s.transparency??80))/100))}function ae(s,t){return s.width??t.width}function Te(s,t){return s.style?Z({...t,lineStyle:s.style}):Z(t)}function Bn(s,t,e,i,n){let o=t.x-s.x,r=t.y-s.y,l=Math.hypot(o,r)||1;return{l:e?{x:s.x-o/l*n,y:s.y-r/l*n}:s,r:i?{x:t.x+o/l*n,y:t.y+r/l*n}:t}}function eu(s,t,e){let i=t.x-s.x||1,n=t.y-s.y;return{x:i*e,y:n}}function iu(s,t){let[e,i,n]=t,o={x:(i.x+n.x)/2,y:(i.y+n.y)/2},r={x:(n.x-i.x)/2,y:(n.y-i.y)/2},l=e,a;if(s==="schiff-pitchfork")l={x:e.x,y:(e.y+i.y)/2},a={x:o.x-l.x,y:o.y-l.y};else if(s==="modified-schiff-pitchfork")l={x:(e.x+i.x)/2,y:(e.y+i.y)/2},a={x:o.x-l.x,y:o.y-l.y};else if(s==="inside-pitchfork"){let c={x:(e.x+i.x)/2,y:(e.y+i.y)/2};l=o,a={x:n.x-c.x,y:n.y-c.y}}else a={x:o.x-l.x,y:o.y-l.y};return Math.hypot(a.x,a.y)<1e-6?null:{pivot:l,dir:a,t1:i,t2:n,mid:o,half:r}}function Di(s,t,e){if(t.x<=0)return s;let i=(e-s.x)/t.x;return{x:e,y:s.y+t.y*i}}function su(s,t,e,i){let[n,o,r]=t;if(!n||!o||!r)return[];let[l,a,c]=s.points,h=e&&l?e.timeToBarIndex(l.time):null,u=e&&a?e.timeToBarIndex(a.time):null,d=e&&c?e.timeToBarIndex(c.time):null;return h!=null&&u!=null&&h===u?[]:i.map(p=>{let f=null;if(e&&h!=null&&u!=null&&d!=null){let b=e.barIndexToTime(Math.round(d+p.coeff*(u-h)));f=b!=null?e.timeToX(b):null}return{...p,x:f??r.x+p.coeff*(o.x-n.x)}})}var Ss=null,Zr=null;function Je(s,t,e,i){return Ss||(Ss=document.createElement("canvas").getContext("2d")),Ss?(Zr??(Zr=getComputedStyle(document.body).fontFamily),Ss.font=`${i?"italic ":""}${e?"bold ":""}${t}px ${Zr}`,Ss.measureText(s).width):s.length*t*.6}function jn(s,t,e,i,n){let o=s.split(/\r\n|\r|\n/);if(n==null||!Number.isFinite(n)||n<=0)return o;let r=c=>Je(c,t,e,i);if(r("x")>n)return o;let l=c=>{let h=[];for(;c.length;){let u=0,d=c.length;for(;u<d;){let f=u+d>>1;r(c.slice(0,f+1))>n?d=f:u=f+1}let p=Math.max(1,u);h.push(c.slice(0,p)),c=c.slice(p)}return h},a=[];for(let c of o){if(r(c)<=n){a.push(c);continue}let h=[],u=c;do{let f=u.match(/\s+/);if(!f||f.index===void 0){h.push({word:u,spaces:""});break}h.push({word:u.slice(0,f.index),spaces:f[0]}),u=u.slice(f.index+f[0].length)}while(u.length);let d="",p=0;for(;p<h.length;){let f=h[p],b=`${d}${f.word}`;if(r(b)>n){if(d!=="")a.push(d),d="";else if(b.length===1)a.push(b),f.word="";else{let m=l(b);for(let y=0;y<m.length-1;y++)a.push(m[y]);f.word=m[m.length-1]}continue}if(b=`${d}${f.word}${f.spaces}`,r(b)<n){d=b,p+=1;continue}a.push(l(b)[0]),d="",p+=1}d!==""&&a.push(d)}return a}function St(s){let t=s.fs,e=s.wrapWidth!=null?jn(s.text,t,!!s.bold,!!s.italic,s.wrapWidth):s.text.split(`
`);s.maxHeight!=null&&(e=e.slice(0,Math.max(0,Math.floor(s.maxHeight/t))));let i=s.padV??t/3,n=s.padH??t/3,o=s.offsetX??0,r=s.offsetY??0,l=s.boxWidthFromWrap&&s.wrapWidth!=null?s.wrapWidth:Math.max(0,...e.map(w=>Je(w,t,!!s.bold,!!s.italic))),a=Math.round(l+2*n);a%2&&(a+=1);let c=s.lineSpacing??0,h=t*e.length+c*Math.max(0,e.length-1)+2*i,u=s.vert==="bottom"?s.y-h-r:s.vert==="middle"?s.y-h/2:s.y+r,d=s.horz==="left"?s.x+o:s.horz==="center"?s.x-a/2:s.x-a-o,p=s.horz==="center"?d+a/2:s.horz==="left"?d:d+a,f=s.vert==="middle"?u+h/2:s.vert==="top"?u:u+h,b=s.horz==="left"?d+n:s.horz==="right"?d+a-n:d+a/2,m=s.horz==="left"?"start":s.horz==="right"?"end":"middle",y=s.angle??0,g=Math.cos(y),v=Math.sin(y),x=(w,M)=>({x:(w-p)*g-(M-f)*v+p,y:(w-p)*v+(M-f)*g+f});return{lines:e,fs:t,lineStep:t+c,tx:b,y0:u+i+t/2+.05*t,anchor:m,rotate:`rotate(${y*180/Math.PI} ${p} ${f})`,box:{left:d,top:u,width:a,height:h},poly:[x(d,u),x(d+a,u),x(d+a,u+h),x(d,u+h)]}}function nu(s,t,e,i){let[n,o]=t,r=s.points[0];if(!n||!o||!r)return null;let l=Math.round(Math.atan2(o.y-n.y,o.x-n.x)*180/Math.PI),[a,c]=l>=-135&&l<=-45?["center","bottom"]:l>-45&&l<45?["left","middle"]:l>=45&&l<=135?["center","top"]:["right","middle"],h=s.style,u=gi(r.price,e),d=vt(i,{id:"price",text:u,price:r.price,digits:e});return St({x:o.x,y:o.y,text:d,fs:h.priceLabelFontSize??12,bold:h.priceLabelBold,italic:h.priceLabelItalic,horz:a,vert:c,padV:6,padH:8})}function ou(s,t,e){let[i,n]=t;if(!s.text||!i||!n)return null;let o=s.style,r=Math.min(i.x,n.x),l=Math.max(i.x,n.x),a=Math.min(i.y,n.y),c=Math.max(i.y,n.y),h=!!o.extendLeft,u=!!o.extendRight,d=(r<=e||h)&&(l>=0||u),p=o.fontSize??14,f=p/3,b=o.horzLabelsAlign??"center",m=o.vertLabelsAlign??"middle",y=m==="middle",g=y?f:0,v={x:b==="left"?h?d?0:l:r:b==="right"?u?d?e:r:l:((h&&d?0:r)+(u&&d?e:l))/2,y:y?(a+c)/2:m==="top"?c:a,text:s.text,fs:p,bold:o.bold,italic:o.italic,vert:m,horz:b,padV:f,padH:g,wrapWidth:y?(u?e:l)-(h?0:r)-2*g:void 0,maxHeight:y?c-a:void 0},x=St(v);if(b==="left"&&h||b==="right"&&u){let w=h?0:Math.max(r,0),M=(u?e:Math.min(l,e))-w-x.box.width;if(M<0)return St({...v,offsetX:M})}return x}function _n(s,t){return Math.floor(s/t+.5+1e-7)}function ru(s){let t=new Array(s.length),e=NaN,i=!0;for(let n=0;n<s.length;n++){let o=s[n],r;o.close>o.open?r=!0:o.close<o.open?r=!1:o.close>e?r=!0:o.close<e?r=!1:r=i,t[n]=r,e=o.close,i=r}return t}function nb(s,t,e,i){let n=Math.max(1,Math.round(i)),o=Math.max(0,t-s);if(e==="Ticks Per Row"){let r=Math.floor(s/n)*n;return{start:r,tpr:n,count:Math.max(1,Math.ceil((t-r)/n))}}return{start:s,...ob(o,n)}}function ob(s,t){let e=r=>Math.max(1,Math.ceil(s/r)),i=Math.max(1,Math.floor(s/t)),n=Math.max(1,Math.ceil(s/t)),o=Math.abs(e(i)-t)<=Math.abs(e(n)-t)?i:n;return{tpr:o,count:e(o)}}function rb(s){let t=0,e=(s.length-1)/2;for(let i=1;i<s.length;i++)(s[i]>s[t]||s[i]===s[t]&&Math.abs(i-e)<=Math.abs(t-e))&&(t=i);return t}function lb(s,t,e){let i=0;for(let c of s)i+=c;let n=i*Math.max(0,Math.min(100,e))/100,o=t,r=t,l=s[t]??0,a=s.length;for(;o>0||r<a-1;){let c=r<a-1?s[r+1]:-1,h=o>0?s[o-1]:-1,u;c!==h?u=c>h:u=r+1-t<=t-(o-1);let d=u?c:h;if(l+d>n)break;l+=d,u?r++:o--}return[o,r]}function sh(s,t,e,i,n,o,r){if(i<e)return null;let l=1/0,a=-1/0;for(let g=e;g<=i;g++){let v=_n(s[g].low,n),x=_n(s[g].high,n);v<l&&(l=v),x>a&&(a=x)}if(!Number.isFinite(l)||!Number.isFinite(a))return null;let c,h,u;"fixedTpr"in o?(h=Math.max(1,o.fixedTpr),c=Math.floor(l/h)*h,u=Math.max(1,Math.ceil((a-c)/h))):{start:c,tpr:h,count:u}=nb(l,a,o.layout,o.rowSize);let d=new Array(u).fill(0),p=new Array(u).fill(0);for(let g=e;g<=i;g++){let v=s[g],x=v.volume??0;if(!(x>0))continue;let w=t[g]?d:p,M=_n(v.low,n)-c,_=_n(v.high,n)-c;if(_<=M){w[Math.min(u-1,Math.max(0,Math.floor(M/h)))]+=x;continue}let C=_-M,L=Math.max(0,Math.floor(M/h)),I=Math.min(u-1,Math.ceil(_/h)-1);for(let R=L;R<=I;R++){let P=Math.max(M,R*h),O=Math.min(_,(R+1)*h);O>P&&(w[R]+=x*(O-P)/C)}}let f=d.map((g,v)=>g+p[v]),b=rb(f),[m,y]=lb(f,b,r);return{lo:c*n,step:h*n,up:d,down:p,poc:b,vaLo:m,vaHi:y,boxLo:l*n,boxHi:a*n}}function ab(s){return{poc:s.lo+(s.poc+.5)*s.step,vah:s.lo+(s.vaHi+1)*s.step,val:s.lo+s.vaLo*s.step}}var cb=[["1",60],["5",300],["15",900],["30",1800],["60",3600],["240",14400],["1D",86400]];function hb(s,t){if(t||s<=300)return"1S";for(let[e,i]of cb)if(s/i<5e3)return e;return"1D"}function nh(s,t){let e=0,i=s.length;for(;e<i;){let n=e+i>>1;s[n].time<t?e=n+1:i=n}return e}function Hn(s,t,e){let i=Math.min(t,e),n=Math.max(t,e),o=[];for(let r of s){let l=ht(r.time);l!=null&&l>=i&&l<=n&&o.push(r)}return o}function ub(s){let t=s.length;if(t<2)return null;let e=0,i=0,n=0,o=0,r=0;for(let p=0;p<t;p++){let f=s[p];e+=p,i+=f,n+=p*p,o+=p*f,r+=f*f}let l=t*n-e*e;if(Math.abs(l)<1e-9)return null;let a=(t*o-e*i)/l,c=(i-a*e)/t,h=0;for(let p=0;p<t;p++){let f=s[p]-(c+a*p);h+=f*f}let u=t*r-i*i,d=u>1e-12?(t*o-e*i)/Math.sqrt(l*u):0;return{m:a,b:c,sd:Math.sqrt(h/(t-1)),r:d}}function db(s,t){let[e,i]=s;if(i.x<=e.x||t<=i.x)return s;let n=(t-e.x)/(i.x-e.x);return[e,{x:t,y:e.y+(i.y-e.y)*n}]}function lu(s,t,e){let i=s.points[1],n=ht(s.points[0].time),o=i?ht(i.time):null;if(!t||n==null||o==null)return null;let r=Hn(t.bars(),n,o),l=s.style.regressionSource??"close",a=ub(r.map(C=>au(C,l)));if(!a)return null;let c=r.length,h=a.b,u=a.b+a.m*(c-1),d=-1/0,p=-1/0;for(let C=0;C<c;C++){let L=a.b+a.m*C;d=Math.max(d,r[C].high-L),p=Math.max(p,L-r[C].low)}let f=s.style.useUpperDeviation===!1?d:(s.style.upperDeviation??2)*a.sd,b=s.style.useLowerDeviation===!1?-p:(s.style.lowerDeviation??-2)*a.sd,m=(C,L)=>{let I=t.timeToX(C),R=t.priceToY(L);return I==null||R==null?null:{x:I,y:R}},y=m(r[0].time,h),g=m(r[c-1].time,u);if(!y||!g)return null;let v=m(r[0].time,h+f),x=m(r[c-1].time,u+f),w=m(r[0].time,h+b),M=m(r[c-1].time,u+b),_=C=>s.style.extendRight&&e!=null?db(C,e):C;return{center:_([y,g]),upper:v&&x?_([v,x]):null,lower:w&&M?_([w,M]):null,pearsons:a.r,anchors:n<=o?[y,g]:[g,y]}}function au(s,t){switch(t){case"open":return s.open;case"high":return s.high;case"low":return s.low;case"close":return s.close;case"hl2":return(s.high+s.low)/2;case"ohlc4":return(s.open+s.high+s.low+s.close)/4;case"hlcc4":return(s.high+s.low+s.close+s.close)/4;case"hlc3":default:return(s.high+s.low+s.close)/3}}function ll(s,t,e){let i=e==="upper"?s.vwapUpper:s.vwapLower,n=(s.levels??Cl)[t],o=th[t]??th[0];return i?.[t]??{...o,color:n?.color??o.color,width:n?.width??o.width}}var oh=new WeakMap;function cu(s,t,e,i){let n=t[t.length-1],o=`${e}|${i}|${t.length}|${n?`${ht(n.time)}:${n.close}:${n.volume}`:""}`,r=oh.get(t);r||(r=new Map,oh.set(t,r));let l=r.get(s.id);if(l&&l.key===o)return l.data;let a=0,c=t.length;for(;a<c;){let y=a+c>>1,g=ht(t[y].time);g!=null&&g<e?a=y+1:c=y}let h=t.length-a,u=new Float64Array(Math.max(0,h)),d=new Float64Array(Math.max(0,h)),p=0,f=0,b=0;for(let y=0;y<h;y++){let g=t[a+y],v=au(g,i),x=g.volume&&g.volume>0?g.volume:1;p+=v*x,f+=v*v*x,b+=x;let w=p/b;u[y]=w,d[y]=Math.sqrt(Math.max(0,f/b-w*w))}let m={start:a,vwap:u,sd:d};return r.set(s.id,{key:o,data:m}),m}function rh(s,t){let e=0,i=s.length;for(;e<i;){let n=e+i>>1,o=ht(s[n].time);o!=null&&o<t?e=n+1:i=n}return e}function pb(s,t){var e;return t?((e=fb(s,t.bars()))==null?void 0:e.vwap)??null:null}function fb(s,t){let e=s.points[0]?ht(s.points[0].time):null;if(e==null||t.length===0)return null;let i=cu(s,t,e,s.style.vwapSource??"hlc3"),n=i.vwap.length-1;return n>=0?{vwap:i.vwap[n],sd:i.sd[n]}:null}function hu(s,t){let e=ht(s.points[0].time),i={line:[],bands:[]};if(!t||e==null)return i;let n=s.style.vwapSource??"hlc3";i.bands=(s.style.levels??Cl).map((u,d)=>({level:u,index:d,upper:[],lower:[]})).filter(u=>u.level.visible);let o=s.style.vwapBandsMode==="percent",r=t.bars();if(r.length===0)return i;let l=cu(s,r,e,n),a=l.start,c=r.length,h=t.visibleTimeRange();h&&(a=Math.max(a,rh(r,h.from)-1),c=Math.min(c,rh(r,h.to)+2));for(let u=a;u<c;u++){let d=u-l.start,p=r[u],f=l.vwap[d],b=t.timeToX(p.time),m=t.priceToY(f);if(!(b==null||m==null)&&(i.line.push({x:b,y:m}),i.bands.length>0)){let y=o?f*.01:l.sd[d];for(let g of i.bands){let v=t.priceToY(f+g.level.coeff*y),x=t.priceToY(f-g.level.coeff*y);v!=null&&g.upper.push({x:b,y:v}),x!=null&&g.lower.push({x:b,y:x})}}}return i}function uu(s,t,e=32){let i=t.x-s.x,n=t.y-s.y;if(Math.abs(i)<1||Math.abs(n)<1)return[s,t];let o=Math.abs(i),r=Math.abs(n),l=n<0?Math.PI/2:-Math.PI/2,a=i>0?0:n<0?Math.PI:-Math.PI,c=[];for(let h=0;h<=e;h++){let u=l+(a-l)*h/e;c.push({x:s.x+o*Math.cos(u),y:t.y+r*Math.sin(u)})}return c}function bb(s,t){let e=s.points[1];if(!t||!e)return"waiting";let i=ht(e.time);if(i==null)return"waiting";let n=t.bars();if(n.length===0)return"waiting";let o=ht(n[n.length-1].time);if(o==null||i>o)return"waiting";let r=null,l=!1;for(let a=n.length-1;a>=0;a--){let c=ht(n[a].time);if(c!=null&&c<=i){r=n[a],l=a===n.length-1;break}}return r?(e.price>s.points[0].price?r.high>=e.price:r.low<=e.price)?"success":l?"waiting":"failure":"waiting"}var lh=new WeakMap;function mb(s){let t=lh.get(s);return(!t||t.length!==s.length)&&(t=ru(s),lh.set(s,t)),t}function du(s,t,e,i={}){let n=Hn(s,t,e);if(n.length===0)return null;let o=Math.min(1,Math.max(0,i.vaShare??.7))*100,r=i.tick&&i.tick>0?i.tick:.01,l={layout:i.rowsLayout==="ticks"?"Ticks Per Row":"Number Of Rows",rowSize:Math.max(1,Math.round(i.rows??24))},a=ht(n[0].time)??0,c=ht(n[n.length-1].time)??a,h=n,u=0,d=n.length-1,p=i.lower;if(p){let v=p.barEnd(c),x=p.bars(hb(v-a,p.seconds),a);if(x&&x.length){let w=x,M=nh(w,a),_=nh(w,v)-1;_>=M&&(h=x,u=M,d=_)}}let f=h===n?ru(n):mb(h),b=sh(h,f,u,d,r,l,o);if(!b)return null;let m=null;if(i.developing){m=[];let v=u;for(let x=0;x<n.length;x++){let w=x+1<n.length?ht(n[x+1].time)??1/0:1/0;for(;v+1<=d&&(ht(h[v+1].time)??0)<w;)v++;if((ht(h[u].time)??0)>=w)continue;let M=v===d?b:sh(h,f,u,v,r,l,o);if(!M)continue;let _=ab(M);m.push({time:n[x].time,poc:_.poc,vah:_.vah,val:_.val})}}let y=b.up.map((v,x)=>({up:v,down:b.down[x]})),g=y.map(v=>v.up+v.down);return{lo:b.lo,hi:b.lo+y.length*b.step,step:b.step,rows:y,poc:b.poc,vaFrom:b.vaLo,vaTo:b.vaHi,maxTotal:Math.max(...g),maxDelta:Math.max(...y.map(v=>Math.abs(v.up-v.down))),lastTime:n[n.length-1].time,developing:m}}function pu(s,t){let e=Rl(s.kind,s.style);return{rowsLayout:e.rowsLayout,rows:e.rows,tick:t.pipSize(),vaShare:e.vaVolume/100,developing:e.developingPoc.visible||e.developingVah.visible||e.developingVal.visible,lower:t.lowerTimeframe}}function fu(s,t,e){if(!e)return null;let i=e.bars();if(i.length===0)return null;let n=ht(s.points[0].time),o=ht(i[i.length-1].time);if(n==null||o==null)return null;let r=du(i,n,o,pu(s,e));if(!r)return null;let l=e.timeToX(r.lastTime),a=e.priceToY(r.hi),c=e.priceToY(r.lo);return l==null||a==null||c==null?null:{left:t[0].x,right:l,top:Math.min(a,c),bottom:Math.max(a,c),vp:r}}function bu(s,t,e){if(!e||s.points.length<2||t.length<2)return null;let i=ht(s.points[0].time),n=ht(s.points[1].time);if(i==null||n==null)return null;let o=e.bars(),r=Rl(s.kind,s.style).extendRight,l=o.length?ht(o[o.length-1].time):null,a=Math.min(i,n),c=r&&l!=null?Math.max(l,a):Math.max(i,n),h=du(o,a,c,pu(s,e));if(!h)return null;let u=e.priceToY(h.hi),d=e.priceToY(h.lo);if(u==null||d==null)return null;let p=Math.min(t[0].x,t[1].x),f=r?e.timeToX(h.lastTime):null,b=f!=null?Math.max(p,f):Math.max(t[0].x,t[1].x);return{left:p,right:b,top:Math.min(u,d),bottom:Math.max(u,d),vp:h}}function mu(s,t,e,i){let[n,o]=t,r=(s.style.levels??i).filter(w=>w.visible),l=(s.style.vLevels??s.style.levels??i).filter(w=>w.visible),a=!!s.style.reverse,c=s.points[0],h=s.points[1]??s.points[0],u=a?c.price:h.price,d=a?h.price-c.price:c.price-h.price,p=a?n.y:o.y,f=a?o.y-n.y:n.y-o.y,b=r.map(w=>{let M=e?.priceToY(u+w.coeff*d)??p+w.coeff*f;return{coeff:w.coeff,color:w.color,y:M}}),m=e?.timeToBarIndex(c.time)??null,y=e?.timeToBarIndex(h.time)??null,g=a?n.x:o.x,v=a?o.x-n.x:n.x-o.x,x=l.map(w=>{let M=null;if(e&&m!=null&&y!=null){let _=e.barIndexToTime(Math.round((a?m:y)+w.coeff*(a?y-m:m-y)));M=_!=null?e.timeToX(_):null}return{coeff:w.coeff,color:w.color,x:M??g+w.coeff*v}});return{h:b,v:x,box:{left:Math.min(n.x,o.x),top:Math.min(n.y,o.y),right:Math.max(n.x,o.x),bottom:Math.max(n.y,o.y)}}}function al(s,t,e,i){let n=t.x-s.x,o=t.y-s.y,r=Math.hypot(n,o);if(r<1e-9)return t;let l=Math.max(1,2*(e+i)/r);return{x:s.x+n*l,y:s.y+o*l}}var yb=["bars","oc","line","line-open","line-high","line-low","line-hl2"];function ah(s,t){let[e,i,n,o]=s;switch(t){case"bars":return[i,n];case"oc":return[e,o];case"line":return[o];case"line-open":return[e];case"line-high":return[i];case"line-low":return[n];default:return[(i+n)/2]}}function ch(s,t,e,i){let[n,o,r,l]=s;if(t==="line-hl2")return(o+r)/2;let a=e!==i;switch(t){case"bars":return a?o:r;case"oc":return a?n:l;case"line":return l;case"line-open":return n;case"line-high":return o;default:return r}}function yu(s,t,e){var i;if(s.kind!=="bar-pattern"||!e)return null;let n=((i=s.pattern)==null?void 0:i.bars)??[];if(n.length===0||t.length<2)return null;let o=s.style,[r,l]=t,a=yb.includes(o.patternMode??"")?o.patternMode:"bars",c=n;if(o.mirrored){let O=1/0,E=-1/0;for(let j of c)O=Math.min(O,j[2],j[1]),E=Math.max(E,j[1],j[2]);if(O<E){let j=(O+E)/2,B=z=>j-(z-j);c=c.map(([z,$,D,G])=>[B(z),B($),B(D),B(G)])}}o.flipped&&(c=[...c].reverse());let h=!!o.mirrored!=!!o.flipped,u=h?s.points[1].price:s.points[0].price,d=h?s.points[0].price:s.points[1].price,p=e.priceToY(u),f=e.priceToY(d),b=ch(c[0],a,!0,!!o.flipped),m=ch(c[c.length-1],a,!1,!!o.flipped),y=e.priceToY(b),g=e.priceToY(m);if(p==null||f==null||y==null||g==null)return null;let v=g!==y?+((f-p)/(g-y)).toFixed(8):1,x=O=>(e.priceToY(O)??0)*v,w=e.timeToBarIndex(s.points[0].time),M=e.timeToBarIndex(s.points[1].time),_=w==null||M==null||w<=M?{x:r.x,y:p}:{x:l.x,y:f},C=c.length,L=C>1?Math.abs(r.x-l.x)/(C-1):0,I=_.y-x(b),R=c.map((O,E)=>Math.round(_.x+E*L+.5)),P=a!=="bars"&&a!=="oc";return P?{lineMode:P,bars:[],line:c.map((O,E)=>({x:R[E],y:Math.round(x(ah(O,a)[0]))+I}))}:{lineMode:P,line:[],bars:c.map((O,E)=>{let[j,B]=ah(O,a),z=Math.round(x(j))+I,$=Math.round(x(B))+I;return{x:R[E],top:Math.min(z,$),bottom:Math.max(z,$)}})}}var _s=null;function gb(s,t){return _s||(_s=document.createElement("canvas").getContext("2d")),_s?(_s.font=t,_s.measureText(s).width):s.length*8}function gu(s,t){let e=s.text??"";if(e===""||s.kind!=="arrow-mark-up"&&s.kind!=="arrow-mark-down")return null;let i=s.style,n=i.fontSize??14,o=n/3,r=Math.ceil(n),l=e.split(`
`),a=`${i.italic?"italic ":""}${i.bold?"bold ":""}${n}px ${getComputedStyle(document.body).fontFamily}`,c=Math.round(Math.max(...l.map(d=>gb(d,a)))+2*o);c%2&&(c+=1);let h=l.length*r+2*o,u=s.kind==="arrow-mark-up"?t.y+20:t.y-20-h;return{left:t.x-c/2,top:u,width:c,height:h,lines:l,lineH:r,pad:o}}var yi=8,be=1,vb=2,vu=120,xu=1.3,xb="#2962ff",wb="rgba(41, 98, 255, 0.2)",hh=3,ji=1024;function kb(s){return ji+(s.row==null?0:s.row+1)*ji+(s.col==null?0:s.col+1)}function wu(s){if(s<ji)return null;let t=s-ji,e=Math.floor(t/ji),i=t%ji;return{row:e===0?null:e-1,col:i===0?null:i-1}}function Ze(s){return s.tableCells??[["","",""],["","",""],["","",""]]}function $s(s){var t;let e=((t=Ze(s)[0])==null?void 0:t.length)??0,i=s.tableColWidths??[];return Array.from({length:e},(n,o)=>i[o]??vu)}function Il(s){let t=Ze(s).length,e=s.tableRowHeights??[];return Array.from({length:t},(i,n)=>e[n]??0)}var ku=s=>s.fontSize??14,Mu=s=>Je("0",s,!1,!1);function Mb(s){return Mu(s)+2*yi+2*be}function Su(s){return s+2*yi+be}function Sb(s,t){return Math.max(s-2*yi-2*be,Mu(t))}function _u(s,t,e){return s===""?[]:jn(s,e,!1,!1,Sb(t,e))}function _b(s,t){return s*t+(s-1)*t*(xu-1)+2*yi+2*be}function Cu(s,t=Ze(s),e=$s(s)){let i=ku(s),n=Il(s),o=[];return{heights:n.map((r,l)=>{var a;let c=Su(i);for(let h=0;h<e.length;h++)c=Math.max(c,_b(_u(((a=t[l])==null?void 0:a[h])??"",e[h],i).length,i));return o.push(c),Math.max(r,c)}),mins:o}}function Pl(s,t){let e=s.style,i=ku(e),n=Ze(e),o=$s(e),{heights:r}=Cu(e,n,o),l=[Math.round(t.x)],a=0;for(let u of o)a+=u,l.push(Math.round(t.x+a));let c=[Math.round(t.y)];a=0;for(let u of r)a+=u,c.push(Math.round(t.y+a));let h=n.map(u=>u.map((d,p)=>_u(d,o[p],i)));return{left:l[0],top:c[0],right:l[l.length-1],bottom:c[c.length-1],xs:l,ys:c,cells:n,lines:h,fs:i}}function Lu(s){return[{x:s.left,y:s.top},{x:s.left,y:s.bottom},{x:s.right,y:s.top},{x:s.right,y:s.bottom}]}function Cb(s,t,e){if(e){let i=null,n=null;if(t.x>=s.left&&t.x<=s.right){for(let o=0;o<s.ys.length-1;o++)if(Math.abs(t.y-s.ys[o+1])<=hh+Ui()){i=o;break}}if(t.y>=s.top&&t.y<=s.bottom){for(let o=0;o<s.xs.length-1;o++)if(Math.abs(t.x-s.xs[o+1])<=hh+Ui()){n=o;break}}if(i!=null||n!=null)return{edge:{row:i,col:n}}}for(let i=0;i<s.ys.length-1;i++)for(let n=0;n<s.xs.length-1;n++)if(t.x>=s.xs[n]&&t.x<=s.xs[n+1]&&t.y>=s.ys[i]&&t.y<=s.ys[i+1])return{cell:[i,n]};return null}function cl(s,t,e){let i=a=>a.reduce((c,h)=>c+h,0),n=i(s),o=Math.max(e,i(t));if(n===o)return[...s];if(o<n)for(let a=0;a<s.length;a++)s[a]===t[a]&&(n-=s[a],o-=s[a]);let r=o/n,l=s.map((a,c)=>Math.max(t[c],a*r));return i(l)>o+.01?cl(l,t,e):l}function Lb(s,t,e){var i;let n=Ze(s).map(c=>[...c]),o=$s(s),r=Il(s),[l,a]=e??[n.length-1,(((i=n[0])==null?void 0:i.length)??1)-1];if(t==="row"){let c=l+1;n.splice(c,0,new Array(o.length).fill("")),r.splice(c,0,0)}else{let c=a+1;for(let h of n)h.splice(c,0,"");o.splice(c,0,vu)}return{tableCells:n,tableColWidths:o,tableRowHeights:r}}function Tb(s,t){var e;let i=Ze(s);return t==="row"?i.length>1:(((e=i[0])==null?void 0:e.length)??0)>1}function Rb(s,t,e){let i=Ze(s).map(c=>[...c]),n=$s(s),o=Il(s),[r,l]=e;if(t==="row")i.splice(r,1),o.splice(r,1);else{for(let c of i)c.splice(l,1);n.splice(l,1)}let a=[Math.min(r,i.length-1),Math.min(l,n.length-1)];return{patch:{tableCells:i,tableColWidths:n,tableRowHeights:o},cell:a}}function zb(s,t,e){let i=Ze(s).map(n=>[...n]);return i[t[0]]&&(i[t[0]][t[1]]=e),{tableCells:i}}var uh=2e3;var Ts=new Map,Eb=()=>Promise.reject(new Error("no image reader")),hl=new Set;function $b(s){return hl.add(s),()=>hl.delete(s)}function Fb(){for(let s of hl)s()}function Ib(s){return new Promise((t,e)=>{let i=new Image;i.onload=()=>t({url:s,width:i.naturalWidth,height:i.naturalHeight}),i.onerror=()=>e(new Error("image decode failed")),i.src=s})}function Bl(s){if(!s)return null;let t=Ts.get(s);return t&&t!=="loading"&&t!=="error"?t:(t||(Ts.set(s,"loading"),Eb(s).then(e=>Ib(URL.createObjectURL(e))).then(e=>Ts.set(s,e),e=>{Ts.set(s,"error"),console.warn("[image] read failed:",e)}).then(Fb)),null)}function Pb(s){return!!s&&Ts.get(s)==="error"}function Tu(s,t){let e=s.image,i=Bl(e?.name);if(!e||!i||i.width>uh||i.height>uh)return null;let n=t.x+(e.dx??0);return{left:n-e.cssWidth/2,top:t.y-e.cssHeight/2,right:n+e.cssWidth/2,bottom:t.y+e.cssHeight/2}}function Ru(s){return[{x:s.left+1,y:s.top+1},{x:s.right-1,y:s.top+1},{x:s.left+1,y:s.bottom-1},{x:s.right-1,y:s.bottom-1}]}var Bb=[[-1,-1],[1,-1],[-1,1],[1,1]];function Ab(s,t,e,i){let n=Math.min(Math.min(1,e/4/s),Math.min(1,i/4/t));return{cssWidth:Math.round(n*s),cssHeight:Math.round(n*t)}}var zu=(s,t)=>vt(s,{id:"caption",text:t}),Nb="Add text",Ob={text:"Text",note:"Add text",pin:"Note",comment:"Comment","price-note":"Price note",signpost:"Signpost",callout:"Callout"};function Wb(s,t){let e=!!(s.text&&s.text.length>0);return{txt:e?s.text:zu(t,Ob[s.kind]??"Text"),faint:!e}}function Eu(s,t,e,i,n){let{txt:o,faint:r}=Wb(s,n),l=t.fontSize??14,a=Je(o,l,!1,!1)+16,c=l+12,h=Math.round(180*Math.atan2(i.y-e.y,i.x-e.x)/Math.PI),u=i.x,d=i.y-c/2;return h>=-135&&h<=-45?(u=i.x-a/2,d=i.y-c):h>-45&&h<45?u=i.x:h>=45&&h<=135?(u=i.x-a/2,d=i.y):u=i.x-a,{txt:o,faint:r,fs:l,box:{left:u,top:d,width:a,height:c}}}function Re(s,t){return s.text?{text:s.text,faint:!1}:{text:zu(t,Nb),faint:!0}}function $u(s,t,e){let i=s.style,n=i.fontSize??14,o=n/6;return St({x:t.x,y:t.y,text:Re(s,e).text,fs:n,bold:i.bold,italic:i.italic,vert:"top",horz:"left",padV:o,padH:o,wrapWidth:i.wordWrap?i.wordWrapWidth??200:void 0,boxWidthFromWrap:!0})}function Fu(s,t,e){let i=s.style.fontSize??16,n=Math.round(i/1.3),o=St({x:t.x,y:t.y,text:Re(s,e).text,fs:i,vert:"bottom",horz:"left",padV:n,padH:12}),r=Math.min(o.box.width,i+2*n)/2;return{l:o,r}}function Db(s,t,e,i,[n,o,r,l]){return`M ${s+n} ${t} H ${s+e-o} A ${o} ${o} 0 0 1 ${s+e} ${t+o} V ${t+i-r} A ${r} ${r} 0 0 1 ${s+e-r} ${t+i} H ${s+l} A ${l} ${l} 0 0 1 ${s} ${t+i-l} V ${t+n} A ${n} ${n} 0 0 1 ${s+n} ${t} Z`}var qb="m12 30 .88-.77C20.25 22.73 24 17.07 24 12.09 24 5.04 18.54 0 12 0S0 5.04 0 12.1c0 4.97 3.75 10.64 11.12 17.13L12 30Zm0-13a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z";function Iu(s,t,e,i){let n=s.style,o=n.fontSize??14,r=Math.min(236,e),l=jn(Re(s,i).text,o,!!n.bold,!!n.italic,r-24),a=l.length*o+24;l.length>1&&(a+=5*(l.length-1));let c=Math.round(t.x-r/2),h=Math.round(t.y-30-a-13),u=t.x<24||t.x+24>e,d=u?null:"top";return h<10?h=t.y+13:u||(d="bottom"),c<10?c=10:c+r+10>e&&(c=e-r-10),{fs:o,width:r,height:a,left:c,top:h,lines:l,caret:d,marker:{left:t.x-12,top:t.y-30,right:t.x+12,bottom:t.y}}}function dh(s,t){let{left:e,top:i,width:n,height:o,caret:r}=s,l=4,a=t-6,c=t+6,h=`M ${e} ${i+l} A ${l} ${l} 0 0 1 ${e+l} ${i}`;return r==="top"&&(h+=` L ${a} ${i} L ${t} ${i-10} L ${c} ${i}`),h+=` L ${e+n-l} ${i} A ${l} ${l} 0 0 1 ${e+n} ${i+l} L ${e+n} ${i+o-l} A ${l} ${l} 0 0 1 ${e+n-l} ${i+o}`,r==="bottom"&&(h+=` L ${c} ${i+o} L ${t} ${i+o+10} L ${a} ${i+o}`),h+=` L ${e+l} ${i+o} A ${l} ${l} 0 0 1 ${e} ${i+o-l} Z`,h}function Vb(s){let t=s?.pipSize()??.01;return Math.max(0,Math.min(8,Math.round(-Math.log10(t))))}function Pu(s,t){let e=Vb(t),i=gi(s,e);return vt(t,{id:"price",text:i,price:s,digits:e})}function Bu(s,t,e){let i=Je(s,e,!0,!1)+20,n=e+10,o=t.x+9,r=t.y-(n+15);return{x:o,y:r,w:i,h:n,fs:e}}function jb(s){let{x:t,y:e,w:i,h:n}=s,o=3;return`M ${t+12} ${e+n} L ${t-9} ${e+n+15} L ${t+5} ${e+n} L ${t+o} ${e+n} A ${o} ${o} 0 0 1 ${t} ${e+n-o} L ${t} ${e+o} A ${o} ${o} 0 0 1 ${t+o} ${e} L ${t+i-o} ${e} A ${o} ${o} 0 0 1 ${t+i} ${e+o} L ${t+i} ${e+n-o} A ${o} ${o} 0 0 1 ${t+i-o} ${e+n} Z`}function Au(s,t,e){let i=s.style,n=i.fontSize??14,o=i.wordWrap?i.wordWrapWidth??200:void 0,r=jn(Re(s,e).text,n,!!i.bold,!!i.italic,o),l=o??Math.max(0,...r.map(p=>Je(p,n,!!i.bold,!!i.italic))),a=n*r.length,c=l+20,h=a+20,u=t.x-c/2,d=t.y-h/2;return{fs:n,lines:r,textW:l,textH:a,x:u,y:d,w:c,h,wrap:o}}function Hb(s,t,e){let{x:i,y:n,w:o,h:r,textW:l,textH:a}=s,c=t.x-i,h=t.y-n,u=e.x-i,d=e.y-n,p=0;t.x>i+o?p=20:t.x>i&&(p=10),t.y>n+r?p+=2:t.y>n&&(p+=1);let f=l+4>16,b=a+4>16,m=(v,x)=>`${i+v} ${n+x}`,y=(v,x)=>`A 8 8 0 0 1 ${m(v,x)}`,g=`M ${m(8,0)}`;return p===10?g+=f?` L ${m(u-8,0)} L ${m(c,h)} L ${m(u+8,0)} L ${m(o-8,0)}`:` L ${m(c,h)} L ${m(o-8,0)}`:g+=` L ${m(o-8,0)}`,g+=p===20?` L ${m(c,h)} L ${m(o,8)}`:` ${y(o,8)}`,p===21?g+=b?` L ${m(o,d-8)} L ${m(c,h)} L ${m(o,d+8)} L ${m(o,r-8)}`:` L ${m(c,h)} L ${m(o,r-8)}`:g+=` L ${m(o,r-8)}`,g+=p===22?` L ${m(c,h)} L ${m(o-8,r)}`:` ${y(o-8,r)}`,p===12?g+=f?` L ${m(u+8,r)} L ${m(c,h)} L ${m(u-8,r)} L ${m(8,r)}`:` L ${m(c,h)} L ${m(8,r)}`:g+=` L ${m(8,r)}`,g+=p===2?` L ${m(c,h)} L ${m(0,r-8)}`:` ${y(0,r-8)}`,p===1?g+=b?` L ${m(0,d+8)} L ${m(c,h)} L ${m(0,d-8)} L ${m(0,8)}`:` L ${m(c,h)} L ${m(0,8)}`:g+=` L ${m(0,8)}`,g+=p===0?` L ${m(c,h)} L ${m(8,0)}`:` ${y(8,0)}`,g+" Z"}var di={pole:"#808080",labelBg:"#0f0f0f",labelBorder:"#2e2e2e",labelText:"#dbdbdb",plateBorder:"#0f0f0f"};function Nu(s,t){let e=s.barAt(t.time);return e?{high:e.high,low:e.low}:null}function Ou(s,t,e){let i=Nu(s,t),n=s.priceToY(t.price);if(n==null)return 50;let o=1,r=e/2;i?(o=t.price>=i.low?1:-1,r=s.priceToY(o===1?i.high:i.low)??r):o=n<=e/2?1:-1;let l=o===1?r:e-r,a=Math.min(e,Math.abs(n-r));return l>0?Math.max(0,Math.min(100,100*a/l))*o:50*o}function Kb(s,t,e,i){let n=Math.min(t,Math.max(0,i===1?e:t-e));return e-i*Math.abs(n*s/100)}function Al(s,t,e,i){let n=s.style,o=n.signpostPosition??50,r=o>=0?1:-1,l=Nu(e,s.points[0]),a=l?e.priceToY(r===1?l.high:l.low):null,c=a!=null,h=c?a:i/2,u=c?h-r*3:i,d=n.fontSize??12,p=M=>St({x:t.x,y:M,text:Re(s,e).text,fs:d,bold:n.bold,italic:n.italic,vert:r===1?"top":"bottom",horz:"center",padV:6,padH:8,wrapWidth:134,lineSpacing:3}),f=Kb(o,i,h,r),b=p(f),m=b.box.height,y=r===1?Math.min(u-m,f):Math.max(u+m,f);y!==f&&(f=y,b=p(f));let g=n.showImage?80:0,v=f+(m+g)*r,x=f+(m+10+35)*r,w=n.showImage?[f+m*r,f+m*r+10*r]:null;return{l:b,anchor:{x:t.x,y:f},poleStart:u,poleEnd:v,plateY:x,gap:w,n:r,x:t.x}}function ph(s,t,e,i){let n=t.yToPrice(i);return n==null?null:Ou(t,{time:s.points[0].time,price:n},e)}var Rt=()=>({hit:"body",background:!0}),pi=(s,t)=>t&&s?.hit==="body"&&s.background?{hit:"body"}:s,Vt=s=>s.style.fillBackground!==!1;function Kn(s,t,e){for(let i=0;i<t.length;i++)if(st(s.x,s.y,t[i],t[(i+1)%t.length])<=e)return!0;return!1}function Ge(s,t,e,i,n){return Math.abs(s.y-t)<=n&&s.x>=Math.min(e,i)-n&&s.x<=Math.max(e,i)+n}function Gi(s,t,e,i,n){return Math.abs(s.x-t)<=n&&s.y>=Math.min(e,i)-n&&s.y<=Math.max(e,i)+n}function vi(s,t,e,i,n){return s.x>=Math.min(t,i)&&s.x<=Math.max(t,i)&&s.y>=Math.min(e,n)&&s.y<=Math.max(e,n)}function Wu(s,t,e,i,n){return(s/(e+n))**2+(t/(i+n))**2>1?!1:!(e>n&&i>n&&(s/(e-n))**2+(t/(i-n))**2<1)}var Ue=(s,t)=>le({...s,width:t??s.width});function fh(s,t,e={}){let i=e.fills!==!1,n=null;for(let o=s.length-1;o>=0;o--){let r=t(s[o]);if(r){if(r.hit==="body"&&r.background){i&&(n??(n={item:s[o],hit:r}));continue}return{item:s[o],hit:r}}}return n}function Se(s,t){return fi(s,t.left,t.top,t.left+t.width,t.top+t.height)}function fi(s,t,e,i,n){let o=Ui();return s.x>=t-o&&s.x<=i+o&&s.y>=e-o&&s.y<=n+o}function J(s,t){let e=-1,i=ne();for(let n=0;n<s.length;n++){let o=Math.hypot(s[n].x-t.x,s[n].y-t.y);o<=i&&(e<0||o<i)&&(e=n,i=o)}return e<0?null:{hit:"handle",handleIndex:e}}function Qb(s,t,e,i=rt()){let n=s[0];return Math.hypot(.9*e-t.x,n.y-t.y)<=ne()?{hit:"handle",handleIndex:0}:Math.abs(t.y-n.y)<=i?{hit:"body"}:null}function Ub(s,t,e,i=rt()){let n=s[0];return Math.hypot(n.x-t.x,.9*e-t.y)<=ne()?{hit:"handle",handleIndex:0}:Math.abs(t.x-n.x)<=i?{hit:"body"}:null}function Yb(s,t,e=rt()){let i=s[0];return Math.hypot(i.x-t.x,i.y-t.y)<=ne()?{hit:"handle",handleIndex:0}:Math.abs(t.y-i.y)<=e||Math.abs(t.x-i.x)<=e?{hit:"body"}:null}function Du(s,t,e=rt()){let i=s[0];return Math.hypot(i.x-t.x,i.y-t.y)<=ne()?{hit:"handle",handleIndex:0}:t.x>=i.x-ne()&&Math.abs(t.y-i.y)<=e?{hit:"body"}:null}function Gb(s,t,e,i,n){let o=J(t,e);if(o)return o;let r=s.style,l=Fl(s,t,i,n);if(!l)return null;let a=[];for(let h of Le(r,Qe)){let u=l.yOf(h.coeff);if(Ge(e,u,l.left,l.right,Ue(r,ae(h,r))))return{hit:"body"};a.push(u)}let c=r.fibTrendLine??Sl;if(c.visible){let h=s.kind==="trend-based-fib-extension"?[[t[0],t[1]],[t[1],t[2]]]:[[t[0],t[1]]];for(let[u,d]of h)if(st(e.x,e.y,u,d)<=Ue(r,c.width))return{hit:"body"}}return!Vt(s)||a.length<2?null:vi(e,l.left,Math.min(...a),l.right,Math.max(...a))?Rt():null}function Jb(s,t,e,i,n){let o=J(t,e);if(o)return o;let r=s.style,l=r.extendLeft??s.kind==="extended-line",a=r.extendRight??(s.kind==="ray"||s.kind==="extended-line"),[c,h]=t,u=c,d=h,p=h.x-c.x,f=h.y-c.y,b=Math.hypot(p,f);if(b>1e-6){let m=(i+n)*2;a&&(d={x:h.x+p/b*m,y:h.y+f/b*m}),l&&(u={x:c.x-p/b*m,y:c.y-f/b*m})}return st(e.x,e.y,u,d)<=le(r)?{hit:"body"}:null}function qu(s,t,e=rt()){return J(s,t)||(st(t.x,t.y,s[0],s[1])<=e?{hit:"body"}:null)}function Zb(s,t,e,i){if(!s.points[0]||!s.points[1])return null;let n=$l(s,t,i);if(!n)return null;let{anchors:o,yStop:r,yTarget:l}=n,[a,c]=t,h=J(o,e);if(h)return h;let u=Math.min(a.x,c.x),d=Math.max(a.x,c.x),p=le(s.style);for(let f of[a.y,l,r])if(Ge(e,f,u,d,p))return{hit:"body"};return vi(e,u,l,u+Math.max(8,d-u),r)?Rt():null}function Qn(s,t,e,i,n){let o=t.x-s.x,r=t.y-s.y,l=Math.hypot(o,r)||1;return[e?{x:s.x-o/l*n,y:s.y-r/l*n}:s,i?{x:t.x+o/l*n,y:t.y+r/l*n}:t]}function Nl(s,t,e,i,n,o,r,l){let a=e.x-t.x,c=e.y-t.y,h=a*i.y-c*i.x;if(Math.abs(h)<1e-9)return!1;let u=s.x-t.x,d=s.y-t.y,p=(u*i.y-d*i.x)/h,f=(a*d-c*u)/h;return(r||p>=0)&&(l||p<=1)&&f>=Math.min(n,o)&&f<=Math.max(n,o)}function Xb(s,t,e,i,n){let o=J(t,e);if(o)return o;let r=iu(s.kind,t);if(!r)return null;let l=s.style,a=f=>Di(f,r.dir,i),c=(i+n)*2,h=Math.hypot(r.dir.x,r.dir.y)||1,u=f=>l.extendLines?{x:f.x-r.dir.x/h*c,y:f.y-r.dir.y/h*c}:f,d=[[u(r.pivot),a(r.pivot)],[t[1],t[2]]],p=(l.levels??Be).filter(f=>f.visible);for(let f of p)for(let b of[1,-1]){let m={x:r.mid.x+r.half.x*f.coeff*b,y:r.mid.y+r.half.y*f.coeff*b};d.push([u(m),a(m)])}for(let[f,b]of d)if(st(e.x,e.y,f,b)<=rt())return{hit:"body"};if(l.fillBackground!==!1&&p.length>0){let f=Math.max(...p.map(m=>m.coeff)),b={x:r.mid.x+r.dir.x,y:r.mid.y+r.dir.y};if(Nl(e,r.mid,b,r.half,-f,f,!!l.extendLines,!0))return Rt()}return null}function tm(s,t,e,i,n){let o=J(t,e);if(o)return o;let[r,l]=t,a=(i+n)*2,c=(s.style.levels??xl).filter(h=>h.visible);for(let h of c){let u=eu(r,l,h.coeff),d=Math.hypot(u.x,u.y)||1,p={x:r.x+u.x/d*a,y:r.y+u.y/d*a};if(st(e.x,e.y,r,p)<=rt())return{hit:"body"}}return null}function em(s,t,e,i){let n=J(t,e);if(n)return n;let o=t[1].x-t[0].x,r=(s.style.levels??_l).filter(l=>l.visible);for(let l of r)if(Math.abs(e.x-(t[0].x+o*l.coeff))<=Math.max(i,(l.width??1)/2+2))return{hit:"body"};return st(e.x,e.y,t[0],t[1])<=i?{hit:"body"}:null}function im(s,t,e){let i=J(t,e);if(i)return i;let n=s.style,[o,r]=t;if(s.fmt!==2){let m=Math.hypot(r.x-o.x,r.y-o.y),y=Math.hypot(e.x-o.x,e.y-o.y),g=le(n);return tu.some(v=>Math.abs(y-m*v)<=g)?{hit:"body"}:st(e.x,e.y,o,r)<=rt()?{hit:"body"}:null}let l=(o.x+r.x)/2,a=(o.y+r.y)/2,c=Math.abs(r.x-o.x)/2,h=Math.abs(r.y-o.y)/2,u=e.x-l,d=e.y-a,p=(n.levels??Tl).filter(m=>m.visible);for(let m of p)if(Wu(u,d,c*m.coeff,h*m.coeff,Ue(n,ae(m,n))))return{hit:"body"};let f=n.fibTrendLine??Sl;if(f.visible&&st(e.x,e.y,o,r)<=Ue(n,f.width))return{hit:"body"};if(!Vt(s)||p.length===0)return null;let b=Math.max(...p.map(m=>m.coeff));return c*b>0&&h*b>0&&(u/(c*b))**2+(d/(h*b))**2<=1?Rt():null}function sm(s,t,e,i,n,o){let[r,l,a]=t,c=l.x-r.x===0?0:(a.x-r.x)/(l.x-r.x),h=a.y-(r.y+(l.y-r.y)*c),u={x:r.x,y:r.y+h},d={x:l.x,y:l.y+h},p={x:(r.x+l.x)/2,y:(r.y+l.y)/2},f=[r,l,u,d,{x:p.x,y:p.y+h},p],b=J(f,e);if(b)return b;let m=s.style,y=(m.levels??Vn).filter(v=>v.visible);if(y.length===0)return null;let g=(n+o)*2;for(let v of y){let x=h*v.coeff,[w,M]=Qn({x:r.x,y:r.y+x},{x:l.x,y:l.y+x},!!m.extendLeft,!!m.extendRight,g);if(st(e.x,e.y,w,M)<=i)return{hit:"body"}}return m.fillBackground!==!1&&Nl(e,r,l,{x:0,y:h},y[0].coeff,y[y.length-1].coeff,!!m.extendLeft,!!m.extendRight)?Rt():null}function nm(s,t,e,i,n,o){let[r,l,a]=t,c={x:l.x,y:a.y},h={x:r.x,y:a.y+(l.y-r.y)},u=J([r,l,c,h],e);if(u)return u;let d=s.style,p=(n+o)*2;for(let[f,b]of[[r,l],[h,c]]){let[m,y]=Qn(f,b,!!d.extendLeft,!!d.extendRight,p);if(st(e.x,e.y,m,y)<=i)return{hit:"body"}}return null}function om(s,t,e,i,n,o){let r=J(t,e);if(r)return r;let[l,a,c]=t,h=s.style,u=(n+o)*2;for(let[d,p]of[[l,a],[{x:l.x,y:c.y},{x:a.x,y:c.y}]]){let[f,b]=Qn(d,p,!!h.extendLeft,!!h.extendRight,u);if(st(e.x,e.y,f,b)<=i)return{hit:"body"}}return null}function rm(s,t,e,i,n,o){let r=J(t,e);if(r)return r;let[l,a,c]=t;if(!c)return st(e.x,e.y,l,a)<=i?{hit:"body"}:null;let h=s.style,u={x:c.x-l.x,y:c.y-l.y},d=(h.levels??Qe).filter(f=>f.visible).map(f=>f.coeff);if(d.length===0)return null;let p=(n+o)*2;for(let f of d){let[b,m]=Qn({x:l.x+u.x*f,y:l.y+u.y*f},{x:a.x+u.x*f,y:a.y+u.y*f},!!h.extendLeft,!!h.extendRight,p);if(st(e.x,e.y,b,m)<=i)return{hit:"body"}}return h.fillBackground===!1?null:Nl(e,l,a,u,Math.min(...d),Math.max(...d),!!h.extendLeft,!!h.extendRight)?Rt():null}function lm(s,t,e,i){let n=J(t,e);if(n)return n;let[o,r,l]=t;if(!l)return null;let a=(o.x+r.x)/2,c=(o.y+r.y)/2,h=Math.max(1,Math.hypot(r.x-o.x,r.y-o.y)/2),u=Math.atan2(r.y-o.y,r.x-o.x),d=-Math.sin(u),p=Math.cos(u),f=Math.max(1,Math.abs((l.x-a)*d+(l.y-c)*p)),b=e.x-a,m=e.y-c,y=b*Math.cos(-u)-m*Math.sin(-u),g=b*Math.sin(-u)+m*Math.cos(-u);return(y/(h+i))**2+(g/(f+i))**2>1?null:h>i&&f>i&&(y/(h-i))**2+(g/(f-i))**2<1?Vt(s)?Rt():null:{hit:"body"}}function Vu(s,t){let[e,i,n,o]=Jt(s,t);return[{x:(e.x+i.x)/2,y:e.y},{x:i.x,y:(i.y+n.y)/2},{x:(o.x+n.x)/2,y:n.y},{x:e.x,y:(e.y+o.y)/2}]}function ju(s,t,e=!1){let[i,n]=s,o=J(e?[...Jt(i,n),...Vu(i,n)]:Jt(i,n),t);if(o)return o;let r=Math.min(i.x,n.x),l=Math.max(i.x,n.x),a=Math.min(i.y,n.y),c=Math.max(i.y,n.y);return t.x>=r-rt()&&t.x<=l+rt()&&t.y>=a-rt()&&t.y<=c+rt()?{hit:"body"}:null}function am(s,t,e,i,n){var o;let r=ju(t,e,!0);if(r?.hit==="handle")return r;let l=s.style,[a,c]=t,h=l.width??1,u=l.extendLeft?-h:Math.min(a.x,c.x),d=l.extendRight?i+h:Math.max(a.x,c.x),p=Math.min(a.y,c.y),f=Math.max(a.y,c.y);if(Kn(e,[{x:u,y:p},{x:d,y:p},{x:d,y:f},{x:u,y:f}],n))return{hit:"body"};let b=(o=ou(s,t,i))==null?void 0:o.box;return b&&Se(e,b)?{hit:"body"}:Vt(s)&&e.x>=u&&e.x<=d&&e.y>=p&&e.y<=f?Rt():null}function cm(s,t,e,i){let n=J(t,e);if(n)return n;let[o,r]=t,l=Math.hypot(r.x-o.x,r.y-o.y),a=Math.hypot(e.x-o.x,e.y-o.y);return Math.abs(a-l)<=i?{hit:"body"}:a<l&&Vt(s)?Rt():null}function hm(s,t,e,i){let n=J(t,e);if(n)return n;let[o,r]=t,l=s.style.extendLeft?0:Math.min(o.x,r.x),a=s.style.extendRight?i:Math.max(o.x,r.x),c=le(s.style);return Ge(e,o.y,l,a,c)||Ge(e,r.y,l,a,c)?{hit:"body"}:Gi(e,Math.round((o.x+r.x)/2),o.y,r.y,c)?{hit:"body"}:Vt(s)&&vi(e,l,o.y,a,r.y)?Rt():null}function um(s,t,e,i){let n=J(t,e);if(n)return n;let[o,r]=t,l=s.style.extendTop?0:Math.min(o.y,r.y),a=s.style.extendBottom?i:Math.max(o.y,r.y),c=le(s.style);return Gi(e,o.x,l,a,c)||Gi(e,r.x,l,a,c)?{hit:"body"}:Ge(e,Math.round((o.y+r.y)/2),o.x,r.x,c)?{hit:"body"}:Vt(s)&&vi(e,o.x,l,r.x,a)?Rt():null}function dm(s,t,e){let i=J(t,e);if(i)return i;let n=s.style,[o,r]=t,l=le(n);return Ge(e,Math.round((o.y+r.y)/2),o.x,r.x,l)||Gi(e,Math.round((o.x+r.x)/2),o.y,r.y,l)?{hit:"body"}:n.drawBorder&&Kn(e,Jt(o,r),Ue(n,n.borderWidth??1))?{hit:"body"}:Vt(s)&&vi(e,o.x,o.y,r.x,r.y)?Rt():null}function pm(s,t,e,i){let n=s.fmt===2,o=qh(t,n),r=n?[t[0],t[1],...o]:t;return J(r,e)||(Kn(e,o,i)?{hit:"body"}:Vt(s)&&qi(e.x,e.y,o)?Rt():null)}function fm(s,t,e,i){return J(t,e)||(Kn(e,t,i)?{hit:"body"}:Vt(s)&&t.length>=3&&qi(e.x,e.y,t)?Rt():null)}function Hi(s,t,e=rt()){for(let i=1;i<s.length;i++)if(st(t.x,t.y,s[i-1],s[i])<=e)return{hit:"body"};return null}function bm(s,t,e,i,n=rt()){let o=J(t,e);if(o)return o;let r=yu(s,t,i);if(!r){let[l,a]=t;return Math.abs(e.x-l.x)<=n||Math.abs(e.x-a.x)<=n?{hit:"body"}:st(e.x,e.y,l,a)<=n?{hit:"body"}:null}if(r.lineMode){for(let l=1;l<r.line.length;l++)if(st(e.x,e.y,r.line[l-1],r.line[l])<=n)return{hit:"body"};return null}for(let l of r.bars)if(Math.abs(e.x-l.x)<=1+n&&e.y>=l.top-n&&e.y<=l.bottom+n)return{hit:"body"};return null}function mm(s,t,e,i){let n=J(t,e);if(n)return n;let o=t[0],r=i==="up"?o.y:o.y-22;if(fi(e,o.x-9.75,r,o.x+9.75,r+22))return{hit:"body"};let l=gu(s,o);return l&&Se(e,l)?{hit:"body"}:null}function ym(s,t,e,i,n){let o=J(t,e);if(o)return o;let[r,l]=t,a=mu(s,t,n,En),c=Math.max(i,Math.abs(l.y-r.y)+Math.max(r.y,l.y)),h=[...a.h.map(p=>({x:l.x,y:p.y})),...a.v.map(p=>({x:p.x,y:l.y}))];for(let p of h){let f=al(r,p,i,c);if(st(e.x,e.y,r,f)<=rt())return{hit:"body"}}let u={x:l.x,y:r.y},d={x:r.x,y:l.y};for(let[p,f]of[[r,u],[u,l],[l,d],[d,r]])if(st(e.x,e.y,p,f)<=rt())return{hit:"body"};return null}function gm(s,t,e,i){let n=J(t,e);if(n)return n;let[o,r,l]=t;if(!l)return null;let a={x:(r.x+l.x)/2,y:(r.y+l.y)/2},c={x:(l.x-r.x)/2,y:(l.y-r.y)/2},h=i*4,u=[a],d=(s.style.levels??Be).filter(p=>p.visible);for(let p of d)u.push({x:a.x+c.x*p.coeff,y:a.y+c.y*p.coeff}),u.push({x:a.x-c.x*p.coeff,y:a.y-c.y*p.coeff});for(let p of u){let f=p.x-o.x,b=p.y-o.y,m=Math.hypot(f,b)||1,y={x:o.x+f/m*h,y:o.y+b/m*h};if(st(e.x,e.y,o,y)<=rt())return{hit:"body"}}return st(e.x,e.y,r,l)<=rt()?{hit:"body"}:null}function vm(s,t,e,i,n){let o=J(t,e);if(o)return o;let[r,l,a]=t;if(st(e.x,e.y,r,l)<=i)return{hit:"body"};if(a&&st(e.x,e.y,l,a)<=i)return{hit:"body"};let c=(s.style.levels??kl).filter(h=>h.visible);for(let h of su(s,t,n,c))if(Math.abs(e.x-h.x)<=Math.max(i,(h.width??1)/2+2))return{hit:"body"};return null}function xm(s,t,e){let i=J(t,e);if(i)return i;let n=Uh(s,t);if(!n)return null;let o=s.style;for(let p of Yh(n,o.gannLevels??$n)){let f=Ue(o,p.width);if(Gi(e,p.x,n.start.y,n.end.y,f)||Ge(e,p.y,n.start.x,n.end.x,f))return{hit:"body"}}for(let p of Gh(n,o.gannFans??Fn))if(st(e.x,e.y,p.from,p.to)<=Ue(o,p.width))return{hit:"body"};let r=Zh(n),l=n.dx!==0?Math.abs(n.dy/n.dx):1,a=e.x-n.start.x,c=e.y-n.start.y,h=Jh(n,o.gannArcs??In),u=p=>e.x>=r.left-p&&e.x<=r.right+p&&e.y>=r.top-p&&e.y<=r.bottom+p;for(let p of h){let f=Ue(o,p.width);if(u(f)&&Wu(a,c,p.r,p.r*l,f))return{hit:"body"}}if(!Vt(s)||h.length===0||!u(0))return null;let d=Math.max(...h.map(p=>p.r));return d>0&&d*l>0&&(a/d)**2+(c/(d*l))**2<=1?Rt():null}function wm(s,t,e,i){let n=J(Jt(t[0],t[1]),e);if(n)return n;let o=s.style,r=Xh(s,t,i),l=le(o);if(r.h.some(h=>Ge(e,h.y,r.left,r.right,l)))return{hit:"body"};if(r.v.some(h=>Gi(e,h.x,r.top,r.bottom,l)))return{hit:"body"};if(r.fanLines.some(([h,u])=>st(e.x,e.y,h,u)<=l))return{hit:"body"};let a=r.h.map(h=>h.y),c=r.v.map(h=>h.x);return o.fillBackground!==!1&&a.length>=2&&vi(e,r.left,Math.min(...a),r.right,Math.max(...a))||o.fillVertBackground!==!1&&c.length>=2&&vi(e,Math.min(...c),r.top,Math.max(...c),r.bottom)?Rt():null}function km(s,t,e,i){let n=J(t,e);if(n)return n;let[o,r,l]=t;if(!l)return st(e.x,e.y,o,r)<=i?{hit:"body"}:null;let a=Math.hypot(r.x-o.x,r.y-o.y);if(a<1e-6)return null;let c=Math.atan2(r.y-o.y,r.x-o.x),h=Math.atan2(l.y-o.y,l.x-o.x),u={x:o.x+Math.cos(h)*a,y:o.y+Math.sin(h)*a};if(st(e.x,e.y,o,r)<=i||st(e.x,e.y,o,u)<=i)return{hit:"body"};let d=h-c;for(;d>Math.PI;)d-=2*Math.PI;for(;d<-Math.PI;)d+=2*Math.PI;let p=Math.hypot(e.x-o.x,e.y-o.y),f=Math.atan2(e.y-o.y,e.x-o.x)-c;for(;f>Math.PI;)f-=2*Math.PI;for(;f<-Math.PI;)f+=2*Math.PI;return(d>=0?f>=-.05&&f<=d+.05:f<=.05&&f>=d-.05)?Math.abs(p-a)<=i?{hit:"body"}:p<a&&Vt(s)?Rt():null:null}function Mm(s,t,e){let i=J(t,e);if(i)return i;let[n,o,r]=t;if(!r)return null;let l=Math.hypot(o.x-n.x,o.y-n.y);if(l<1e-6)return null;let a=Math.atan2(o.y-n.y,o.x-n.x),c=Math.atan2(r.y-n.y,r.x-n.x),h={x:n.x+Math.cos(c)*l,y:n.y+Math.sin(c)*l};if(st(e.x,e.y,n,o)<=rt())return{hit:"body"};if(st(e.x,e.y,n,h)<=rt())return{hit:"body"};let u=c-a;for(;u>Math.PI;)u-=2*Math.PI;for(;u<-Math.PI;)u+=2*Math.PI;let d=Math.hypot(e.x-n.x,e.y-n.y),p=Math.atan2(e.y-n.y,e.x-n.x)-a;for(;p>Math.PI;)p-=2*Math.PI;for(;p<-Math.PI;)p+=2*Math.PI;if(u>=0?p>=-.05&&p<=u+.05:p<=.05&&p>=u-.05){let f=(s.style.levels??wl).filter(b=>b.visible);for(let b of f)if(Math.abs(d-l*b.coeff)<=rt())return{hit:"body"}}return null}function Sm(s,t,e){let i=J(t,e);if(i)return i;let[n,o]=t,r=Math.hypot(o.x-n.x,o.y-n.y);if(r<1e-6)return null;let l=o.y>=n.y?1:-1;if((e.y-n.y)*l<-rt())return null;let a=Math.hypot(e.x-n.x,e.y-n.y),c=(s.style.levels??Ll).filter(h=>h.visible);for(let h of c)if(Math.abs(a-r*h.coeff)<=rt())return{hit:"body"};return null}var Cs=[0,1,2,3,5,8,13,21,34,55,89];function Hu(s,t,e=!1){let i=t.x-s.x,n=t.y-s.y,o=Math.hypot(i,n);if(o<1e-6)return[];let r=Math.atan2(n,i),l=[],a=50*(Cs.length-1);for(let c=0;c<=a;c++){let h=c/50,u=Math.floor(h),d=Math.ceil(h);if(d>=Cs.length)break;let p=Math.pow(h-u,1.15),f=(Cs[u]+(Cs[d]-Cs[u])*p)*(o/5),b=r+(e?-1:1)*c*Math.PI/100;l.push({x:s.x+Math.cos(b)*f,y:s.y+Math.sin(b)*f})}return l}function Ku(s,t,e){let i=Math.abs(t.x-s.x);if(i<.001)return[];let n=t.y-s.y,o=Math.max(1,i/30),r=[];for(let l=0;l<=e+o;l+=o)r.push({x:l,y:s.y+n/2-Math.cos((l-s.x)*Math.PI/i)*n/2});return r}function ul(s,t=!1,e=!1){let[i,n,o]=s,r=t?-4:0,l=e?5:1,a=Math.ceil(32*(l-r)),c=[];for(let h=0;h<=a;h++){let u=r+(l-r)*h/a,d=1-u;c.push({x:d*d*i.x+2*d*u*n.x+u*u*o.x,y:d*d*i.y+2*d*u*n.y+u*u*o.y})}return c}function Qu(s,t,e){let i=t.x-s.x,n=t.y-s.y,o=Math.hypot(i,n);if(o<.001)return null;let r=i/o,l=n/o,a=-l*(e.x-s.x)+r*(e.y-s.y),c=Math.abs(a);if(c<1)return null;let h=a<0?-1:1,u=1-Math.sqrt(3)/2,d=c/(o*u),p=[];for(let f=0;f<=48;f++){let b=2*Math.PI/3-f/48*(Math.PI/3),m=o/2+o*Math.cos(b),y=h*d*o*(Math.sin(b)-Math.sqrt(3)/2);p.push({x:s.x+r*m-l*y,y:s.y+l*m+r*y})}return p}function dl(s,t=!1,e=!1){let[i,n,o,r]=s,l=t?-3:0,a=e?4:1,c=Math.ceil(32*(a-l)),h=[];for(let u=0;u<=c;u++){let d=l+(a-l)*u/c,p=1-d;h.push({x:p*p*p*i.x+3*p*p*d*n.x+3*p*d*d*o.x+d*d*d*r.x,y:p*p*p*i.y+3*p*p*d*n.y+3*p*d*d*o.y+d*d*d*r.y})}return h}var _m=new Set(["triangle-pattern"]);function Cm(s,t,e){let i=J(t,e);if(i)return i;let n=le(s.style);for(let o=1;o<t.length;o++)if(st(e.x,e.y,t[o-1],t[o])<=n)return{hit:"body"};if(s.kind==="xabcd-pattern"||s.kind==="cypher-pattern")return Vt(s)&&(t.length>=3&&qi(e.x,e.y,[t[0],t[1],t[2]])||t.length>=5&&qi(e.x,e.y,[t[2],t[3],t[4]]))?Rt():null;if(_m.has(s.kind)&&Vt(s)&&t.length>=3&&qi(e.x,e.y,t))return Rt();if(s.kind==="polyline"&&s.closed===!0&&Vt(s)&&t.length>=2){if(st(e.x,e.y,t[t.length-1],t[0])<=n)return{hit:"body"};if(t.length>=3&&qi(e.x,e.y,t))return Rt()}return null}function Lm(s,t,e,i){let n=J(t,e);if(n)return n;for(let r of Dh(s,t,i))if(fi(e,r.cx-r.radius,r.cy-r.radius,r.cx+r.radius,r.cy+r.radius))return{hit:"handle",handleIndex:r.index};if(s.style.showWave===!1)return null;let o=le(s.style);for(let r=1;r<t.length;r++)if(st(e.x,e.y,t[r-1],t[r])<=o)return{hit:"body"};return null}function Tm(s,t,e=rt()){if(s.length===0)return null;let i=s.length-1,n=J([s[0],s[i]],t);return n?.hit==="handle"?{hit:"handle",handleIndex:n.handleIndex===0?0:i}:Hi(s,t,e)}function Ls(s,t,e,i=rt()){return J(t,e)||Hi(s,e,i)}function Rm(s,t,e,i){let n=J(s,t);if(n)return n;let[o,r]=s,l=r.x-o.x;if(Math.abs(l)<.001)return null;for(let a=o.x;l>0?a<=e+i:a>=-i;a+=l)if(Math.abs(t.x-a)<=i)return{hit:"body"};return st(t.x,t.y,o,r)<=i?{hit:"body"}:null}function zm(s,t,e,i){let n=J(s,t);if(n)return n;let[o,r]=s,l=Math.abs(r.x-o.x);if(l<.001)return null;let a=o.y;if(t.y-a>i)return null;let c=l/2,h=Math.min(o.x,r.x),u=Math.floor(-h/l)-1,d=Math.ceil((e-h)/l)+1;for(let p=u;p<=d;p++){let f=h+p*l+c,b=Math.hypot(t.x-f,t.y-a);if(Math.abs(b-c)<=i)return{hit:"body"}}return null}function Em(s,t,e,i){var n;let o=J(t,e);if(o)return o;if(t[1]&&st(e.x,e.y,t[0],t[1])<=rt())return{hit:"body"};let r=i?.pipSize()??.01,l=(n=nu(s,t,Math.max(0,Math.min(8,Math.round(-Math.log10(r)))),i))==null?void 0:n.box;return l&&Se(e,l)?{hit:"body"}:null}function $m(s,t,e,i,n){let o=lu(s,n,i),r=J(o?o.anchors:t,e);if(r)return r;if(!o)return qu(t,e);let l=[o.center,o.upper,o.lower];for(let a of l)if(a&&st(e.x,e.y,a[0],a[1])<=rt())return{hit:"body"};return null}function Fm(s,t,e,i){if(Math.hypot(t[0].x-e.x,t[0].y-e.y)<=ne())return{hit:"handle",handleIndex:0};let n=hu(s,i);if(n.line.length<2)return Du(t,e);let o=Hi(n.line,e);if(o)return o;for(let r of n.bands){if(r.upper.length>=2&&ll(s.style,r.index,"upper").visible&&Hi(r.upper,e))return{hit:"body"};if(r.lower.length>=2&&ll(s.style,r.index,"lower").visible&&Hi(r.lower,e))return{hit:"body"}}return null}function Im(s,t,e=rt()){return J(s,t)||Hi(uu(s[0],s[1]),t,e)}function Pm(s,t){let e=s[0];return Math.hypot(e.x-t.x,e.y-t.y)<=ne()?{hit:"handle",handleIndex:0}:t.x>=e.x-rt()&&t.x<=e.x+17+rt()&&t.y>=e.y-22-rt()&&t.y<=e.y+rt()?{hit:"body"}:null}function Bm(s,t,e,i){if(!s.ghost)return ju(t,e);let n=J(t,e);if(n)return n;let o=rt();if(i){let r=i.priceToY(s.points[0].price),l=i.priceToY(s.points[0].price+s.ghost.amplitude);r!=null&&l!=null&&(o=Math.max(o,Math.abs(l-r)))}for(let r=1;r<t.length;r++)if(st(e.x,e.y,t[r-1],t[r])<=o)return{hit:"body"};return null}function Am(s,t,e,i,n,o,r=!1,l){let a=()=>Vh(o,s,()=>Nm(s,t,e,i,n,o,r));return l==null?a():If(l,a)}function Nm(s,t,e,i,n,o,r){let l=le(s.style);switch(s.kind){case"horizontal-line":return Qb(t,e,i,l);case"horizontal-ray":return Du(t,e,l);case"vertical-line":return Ub(t,e,n,l);case"cross-line":return Yb(t,e,l);case"arrow-mark-up":case"arrow-mark-down":return mm(s,t,e,s.kind==="arrow-mark-up"?"up":"down");case"font-icon":return Vf(t,e);case"table":{let a=Pl(s,t[0]),c=J(Lu(a),e);if(c)return c;let h=Cb(a,e,r);return h?"edge"in h?{hit:"handle",handleIndex:kb(h.edge)}:{hit:"body",cell:h.cell}:null}case"image":{let a=Tu(s,t[0]);return a?J(Ru(a),e)||(fi(e,a.left,a.top,a.right,a.bottom)?{hit:"body"}:null):null}case"price-label":{let a=J(t,e);if(a)return a;let c=Bu(Pu(s.points[0].price,o),t[0],s.style.fontSize??14);return Se(e,{left:c.x,top:c.y,width:c.w,height:c.h})?{hit:"body"}:null}case"flag-mark":return Pm(t,e);case"trend-line":case"ray":case"extended-line":case"info-line":case"arrow":case"trend-angle":return Jb(s,t,e,i,n);case"arrow-marker":return qu(t,e,l);case"position-forecast":return Im(t,e,l);case"long-position":case"short-position":return pi(Zb(s,t,e,o),r);case"bar-pattern":return bm(s,t,e,o,l);case"ghost-feed":return Bm(s,t,e,o);case"gann-box":return wm(s,t,e,o);case"gann-fan":return tm(s,t,e,i,n);case"fib-time-zone":return em(s,t,e,l);case"fib-circles":return im(s,t,e);case"fib-speed-resistance-fan":return ym(s,t,e,i,o);case"pitchfan":return gm(s,t,e,i);case"fib-wedge":return Mm(s,t,e);case"trend-based-fib-time":return vm(s,t,e,l,o);case"gann-square-fixed":case"gann-square":return xm(s,t,e);case"sector":return km(s,t,e,l);case"fib-speed-resistance-arcs":return Sm(s,t,e);case"fib-spiral":return Ls(Hu(t[0],t[1],!!s.style.counterclockwise),t,e,l);case"sine-line":return Ls(Ku(t[0],t[1],i),t,e,l);case"time-cycles":return zm(t,e,i,l);case"cyclic-lines":return Rm(t,e,i,l);case"curve":return Ls(ul(t,!!s.style.extendLeft,!!s.style.extendRight),t,e,l);case"arc":return Ls((t.length===3?Qu(t[0],t[1],t[2]):null)??[t[0],t[1]],t,e,l);case"double-curve":return Ls(dl(t,!!s.style.extendLeft,!!s.style.extendRight),t,e,l);case"text":{let a=$u(s,t[0],o);if(r&&s.style.wordWrap){let c=J([t[0],{x:a.box.left+a.box.width,y:a.box.top+a.box.height/2}],e);if(c&&c.hit==="handle"&&c.handleIndex===1)return c}return Se(e,a.box)?{hit:"body"}:null}case"comment":return J(t,e)||(Se(e,Fu(s,t[0],o).l.box)?{hit:"body"}:null);case"pin":{let a=J(t,e);if(a)return a;let c=Iu(s,t[0],i,o),h=c.marker;return fi(e,h.left,h.top,h.right,h.bottom)?{hit:"body"}:r&&Se(e,{left:c.left,top:c.top,width:c.width,height:c.height})?{hit:"body"}:null}case"signpost":{if(!o)return null;let a=Al(s,t[0],o,n);return Math.hypot(a.anchor.x-e.x,a.anchor.y-e.y)<=ne()?{hit:"handle",handleIndex:0}:st(e.x,e.y,{x:a.x,y:a.poleStart},{x:a.x,y:a.poleEnd})<3+Ui()?{hit:"body"}:s.style.showImage&&Math.hypot(e.x-a.x,e.y-a.plateY)<=38+Ui()?{hit:"body"}:Se(e,a.l.box)?{hit:"body"}:null}case"note":return J(t,e)||(t[1]&&st(e.x,e.y,t[0],t[1])<=rt()?{hit:"body"}:t[1]&&Se(e,Eu(s,s.style,t[0],t[1],o).box)?{hit:"body"}:null);case"price-note":return Em(s,t,e,o);case"callout":{let a=Au(s,t[1],o);return Math.hypot(t[0].x-e.x,t[0].y-e.y)<=ne()?{hit:"handle",handleIndex:0}:r&&a.wrap!=null&&Math.hypot(t[1].x+a.wrap/2+10-e.x,t[1].y-e.y)<=ne()?{hit:"handle",handleIndex:1}:Se(e,{left:a.x,top:a.y,width:a.w,height:a.h})?{hit:"body"}:null}case"regression-trend":return $m(s,t,e,i,o);case"fixed-range-volume-profile":{let a=J(t,e);if(a)return a;let c=bu(s,t,o);return c&&fi(e,c.left,c.top,c.right,c.bottom)?{hit:"body"}:null}case"anchored-volume-profile":{let a=J([t[0]],e);if(a)return a;let c=fu(s,t,o);return c&&fi(e,c.left,c.top,c.right,c.bottom)?{hit:"body"}:null}case"anchored-vwap":return Fm(s,t,e,o);case"elliott-impulse":case"elliott-correction":case"elliott-triangle":case"elliott-double-combo":case"elliott-triple-combo":return Lm(s,t,e,r);case"abcd-pattern":case"xabcd-pattern":case"cypher-pattern":case"head-and-shoulders":case"triangle-pattern":case"three-drives-pattern":case"polyline":case"path":return Cm(s,t,e);case"brush":case"highlighter":return Tm(t,e,l);case"parallel-channel":return sm(s,t,e,l,i,n);case"disjoint-channel":return nm(s,t,e,l,i,n);case"flat-top-bottom":return om(s,t,e,l,i,n);case"pitchfork":case"schiff-pitchfork":case"modified-schiff-pitchfork":case"inside-pitchfork":return Xb(s,t,e,i,n);case"fib-channel":return rm(s,t,e,l,i,n);case"rotated-rectangle":return pm(s,t,e,l);case"trend-based-fib-extension":case"fib-retracement":return Gb(s,t,e,i,o);case"rectangle":return pi(am(s,t,e,o?.timeAxis().width||i,l),r);case"circle":return pi(cm(s,t,e,l),r);case"ellipse":return pi(lm(s,t,e,l),r);case"price-range":return pi(hm(s,t,e,i),r);case"date-range":return pi(um(s,t,e,n),r);case"date-and-price-range":return pi(dm(s,t,e),r);case"triangle":return fm(s,t,e,l)}}function Om(s){let t=s.replace("#",""),e=t.length===3?t.split("").map(i=>i+i).join(""):t;return[parseInt(e.slice(0,2),16),parseInt(e.slice(2,4),16),parseInt(e.slice(4,6),16)]}function oe(s){if(/^rgba?\(/.test(s)){let t=s.match(/[\d.]+/g);if(t&&t.length>=3)return{hex:("#"+t.slice(0,3).map(e=>Number(e).toString(16).padStart(2,"0")).join("")).toUpperCase(),opacity:t[3]!=null?Math.round(Number(t[3])*100):100}}return{hex:(s||"#000000").toUpperCase(),opacity:100}}function Ae(s,t){if(t>=100)return s;let[e,i,n]=Om(s);return`rgba(${e}, ${i}, ${n}, ${(t/100).toFixed(2)})`}function Wm(s){let t=0,e=0,i=0,n=s.match(/^#([0-9a-f]{6})/i);if(n){let o=parseInt(n[1],16);t=o>>16,e=o>>8&255,i=o&255}else{let o=s.match(/rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/i);o&&(t=+o[1],e=+o[2],i=+o[3])}return .199*t+.687*e+.114*i>=150?"#000000":"#ffffff"}var Ai=(s,t)=>({...s,back:t,color:Wm(t)});function Dm(s,t,e){let i=s.style,n=[],o=[];if((s.kind==="vertical-line"||s.kind==="cross-line")&&i.showTime&&s.points[0]&&o.push(Ai({time:s.points[0].time},oe(i.color).hex)),s.kind==="long-position"||s.kind==="short-position"){if(i.showPriceLabels!==!1){let r=$l(s,t,e);if(r){let l=s.points[0].price,a=s.kind==="long-position"?1:-1;n.push(Ai({price:l},"#787b86"),Ai({price:l+a*r.profit},"#089981"),Ai({price:l-a*r.stop},"#f23645"))}}return{price:n,time:o}}if(s.kind==="anchored-vwap"){if(i.vwapPriceLabel!==!1){let r=pb(s,e);r!=null&&n.push(Ai({price:r},oe(i.color).hex))}return{price:n,time:o}}if(i.showPriceLabels&&s.kind!=="vertical-line")for(let r of s.points)n.push(Ai({price:r.price},oe(i.color).hex));return{price:n,time:o}}var Xr=null,Ki=null;function Uu(){return Xr||(Xr=document.createElement("canvas").getContext("2d")),Xr}function se(s,t){let e=Uu();return e?(Ki??(Ki=getComputedStyle(document.body).fontFamily),e.font=`${t}px ${Ki}`,e.measureText(s).width):s.length*t*.6}function qm(s,t){let e=Uu();return e?(Ki??(Ki=getComputedStyle(document.body).fontFamily),e.font=`bold ${t}px ${Ki}`,e.measureText(s).width):s.length*t*.65}function Ji(s,t){return jh(s,t)}function Ol(s){let t=s<0,e=Math.abs(Math.round(s)),i=Math.floor(e/86400);e-=i*86400;let n=Math.floor(e/3600);e-=n*3600;let o=Math.floor(e/60);e-=o*60;let r=[[i,"d"],[n,"h"],[o,"m"],[e,"s"]].filter(([a])=>a);if(Qf())return r.map(([a,c],h)=>`${Hh(t&&h===0?-a:a,0)}${c}`).join(" ");let l=r.map(([a,c])=>`${c==="d"?a.toLocaleString("en-US"):a}${c}`).join(" ");return t?`-${l}`:l}function Vm(s){return Kh(s)}function Fs(s){return s.length%2===1&&s[Math.floor(s.length/2)].trim()!==""}function Yu(s,t,e,i,n,o,r,l,a,c,h){let u=Math.max(0,...e.map(v=>Je(v,i,c,h)))+2*r,d=e.length*n+2*o,p=a==="left"?s.x:a==="right"?s.x-u:s.x-u/2,f=l==="bottom"?s.y-d:l==="top"?s.y:s.y-d/2,b=t*Math.PI/180,m=Math.cos(b),y=Math.sin(b),g=(v,x)=>({x:(v-s.x)*m-(x-s.y)*y+s.x,y:(v-s.x)*y+(x-s.y)*m+s.y});return[g(p,f),g(p+u,f),g(p+u,f+d),g(p,f+d)]}function xt(s,t,e,i){return{t:"group",transform:s.rotate,inert:!0,items:s.lines.map((n,o)=>({t:"text",x:s.tx,y:s.y0+o*s.lineStep,text:n,size:s.fs,anchor:s.anchor,baseline:"central",weight:e?700:400,fontStyle:i?"italic":"normal",fill:t,pre:!0}))}}function Gu(s,t,e,i,n,o){let r=n.text??"";if(r==="")return null;let l=n.vertLabelsAlign??"bottom",a=n.horzLabelsAlign??"left",c=l==="middle",h,u;l==="bottom"?[h,u]=s.y<e.y?[s,t]:[e,i]:l==="top"?[h,u]=s.y>e.y?[s,t]:[e,i]:[h,u]=[{x:(s.x+e.x)/2,y:(s.y+e.y)/2},{x:(t.x+i.x)/2,y:(t.y+i.y)/2}];let d=h.x<u.x?h:u,p=d===h?u:h,f=a==="left"?d:a==="right"?p:{x:(d.x+p.x)/2,y:(d.y+p.y)/2},b=Math.atan((d.y-p.y)/(d.x-p.x)),m=Number.isNaN(b)?0:b*180/Math.PI,y=n.fontSize??14,g=y/3,v=o??(c?g:0),x=r.split(`
`),w=Math.ceil(y),M=x.length*w+2*g,_=l==="bottom"?f.y-M:l==="top"?f.y:f.y-M/2,C=a==="left"?f.x+v:a==="right"?f.x-v:f.x,L=a==="left"?"start":a==="right"?"end":"middle";return{u:f,angle:m,fs:y,lines:x,lineH:w,top:_+g,x:C,anchor:L,vert:l,horz:a,padV:g,padH:v}}function Un(s,t,e,i,n,o){let r=Gu(s,t,e,i,n,o);return r?[{t:"group",transform:`rotate(${r.angle} ${r.u.x} ${r.u.y})`,inert:!0,items:r.lines.map((l,a)=>({t:"text",x:r.x,y:r.top+a*r.lineH,text:l,size:r.fs,anchor:r.anchor,baseline:"hanging",weight:n.bold?700:400,fontStyle:n.italic?"italic":"normal",fill:n.textColor??n.color,pre:!0}))}]:[]}function Ju(s,t,e,i,n,o,r){let l=Gu(s,t,e,i,n,o);return!l||l.vert!=="middle"||!r&&!Fs(l.lines)?null:Yu(l.u,l.angle,l.lines,l.fs,l.lineH,l.padV,l.padH,l.vert,l.horz,!!n.bold,!!n.italic)}var wi={rectangle:[4,5,6,7],disjointChannel:[2],parallelChannel:[4,5],position:[1,2,3],single:[0]},jm=50,Hm={price:"M3 2h11v1H3V2Zm5.5 1.8.35.35 2 2 .36.35-.71.7-.35-.35L9 5.71v6.58l1.15-1.14.35-.36.7.71-.35.35-2 2-.35.36-.35-.36-2-2-.36-.35.71-.7.35.35L8 12.29V5.71L6.85 6.85l-.35.36-.7-.71.35-.35 2-2 .35-.36ZM3.5 16H3v-1h11v1H3.5Z",bars:"M2 3v2H1v9h1v2h1v-2h1V5H3V3H2Zm6.2 4.5-.35.35L6.71 9h4.58l-1.14-1.15-.36-.35.71-.7.35.35 2 2 .36.35-.36.35-2 2-.35.36-.7-.71.35-.35L11.29 10H6.71l1.14 1.15.36.35-.71.7-.35-.35-2-2-.36-.35.36-.35 2-2 .35-.36.7.71ZM3 6H2v7h1V6Zm12-2.5V3h1v2h1v9h-1v2h-1v-2h-1V5h1V3.5ZM15 6h1v7h-1V6Z",angle:"M8.55 2.78 2.7 15H15v-1h-4.01a6.2 6.2 0 0 0-1.36-3.95 7.94 7.94 0 0 0-2.57-1.83l2.4-5-.91-.44ZM6.63 9.12 4.29 14H10a5.18 5.18 0 0 0-1.12-3.3 6.93 6.93 0 0 0-2.24-1.58Z"};function Zu(s,t,e,i,n,o){let r=s.points[0],l=s.points[1];if(!r||!l)return[];let a=[],c=(b,m,y)=>a.push({icon:b,text:vt(n,{id:"stats-row",text:m,row:a.length,parts:y})}),h=l.price-r.price,u=n?.pipSize()??.01,d=Math.max(0,Math.min(8,Math.round(-Math.log10(u))));if(i.showPriceRange||i.showPercentPriceRange||i.showPipsPriceRange){let b=[],m=r.price!==0?h/Math.abs(r.price)*100:null;if(i.showPriceRange||i.showPercentPriceRange){let x=[];if(i.showPriceRange&&x.push(Ji(h,d)),i.showPercentPriceRange){let w=m!=null?Xi(m,2):"";w&&x.push(i.showPriceRange?`(${w})`:w)}b.push(x.join(" "))}let y=Math.round(h/u);i.showPipsPriceRange&&b.push(Ji(y,0));let g=b.join(", "),v=Ce(n,{id:"price-range",text:g,change:h,percent:m,pips:y,digits:d,price0:r.price,price1:l.price});c("price",v.text,[v])}let p=o&&!!i.showDateTimeRange,f=o&&!!i.showDistance;if(i.showBarsRange||p||f){let b=[];if(i.showBarsRange){let m=n?n.timeToBarIndex(r.time):null,y=n?n.timeToBarIndex(l.time):null,g=m!=null&&y!=null?y-m:0,v=`${$t(g)} bars`;b.push({kind:"bars",part:Ce(n,{id:"bars-range",text:v,bars:g})})}if(p){let m=ht(r.time),y=ht(l.time),g=m!=null&&y!=null?y-m:null;if(g!=null){let v=Ol(g);(v||n!=null&&n.formatLabel)&&b.push({kind:"span",part:Ce(n,{id:"time-span",text:v,seconds:g})})}}if(f){let m=Math.round(Math.hypot(e.x-t.x,e.y-t.y)),y=`distance: ${$t(m)} px`;b.push({kind:"dist",part:Ce(n,{id:"distance",text:y,distancePx:m})})}if(b.length){let m=b.map(y=>y.part);if(b.every(y=>y.part.text===""))c("bars","",m);else{let y="";for(let{kind:g,part:v}of b)v.text&&(g==="bars"?y+=v.text:g==="span"?y+=b.some(x=>x.kind==="bars")?` (${v.text})`:v.text:y+=(y?", ":"")+v.text);y&&c("bars",y,m)}}}if(o&&i.showAngle&&Math.hypot(e.x-t.x,e.y-t.y)>0){let b=Math.atan2(-(e.y-t.y),e.x-t.x)*180/Math.PI,m=`${$t(Math.round(b*100)/100)}\xBA`,y=Ce(n,{id:"angle",text:m,degrees:b});c("angle",y.text,[y])}return a}function Xu(s,t,e,i,n,o){let r=t.x-s.x,l=t.y-s.y,a=0,c=1,h=(u,d)=>{if(u===0)return d>=0;let p=d/u;if(u<0){if(p>c)return!1;p>a&&(a=p)}else{if(p<a)return!1;p<c&&(c=p)}return!0};return h(-r,s.x-e)&&h(r,e+n-s.x)&&h(-l,s.y-i)&&h(l,i+o-s.y)&&a<=c}function Km(s,t,e,i){return s.x===t.x&&s.y===t.y?s.x>=0&&s.x<=e&&s.y>=0&&s.y<=i:Xu(s,t,0,0,e,i)}function td(s,t,e,i,n,o,r){if(!n||e.length===0)return[];let l=i===3;if(l&&!Km(s,t,o,r))return[];let a=12,c=18,h=8,u=12,d=e.map(_=>se(_.text,a)),p=(d.length?Math.max(...d):0)+u*2+c+u;Math.round(p)%2!==0&&(p=Math.round(p)+1);let f=c*e.length+h*(e.length-1)+u*2,b={x:(s.x+t.x)/2,y:(s.y+t.y)/2},m=i===0?s:i===2?t:b,y=t.y<s.y&&t.x<s.x||t.y>s.y&&t.x>s.x,g=m.x+12,v=y?m.y-12-f:m.y+12;l&&(s.x!==t.x||s.y!==t.y)&&(g<0?g=0:g+p>o&&(g=o-p),v<0?v=0:v+f>r&&(v=r-f),Xu(s,t,g,v,p,f)&&(v=y?b.y+12:b.y-12-f,g=Math.min(b.x,o)-p));let x=Math.floor(g),w=Math.floor(v),M=[{t:"rect",x,y:w,w:p,h:f,rx:4,ry:4,fill:"#464646",fillOpacity:230/255}];return e.forEach((_,C)=>{let L=w+u+C*(c+h);M.push({t:"path",d:Hm[_.icon],transform:`translate(${x+u}, ${L})`,fill:"#F9F9F9",fillRule:"evenodd"}),M.push({t:"text",x:x+u+c+u,y:L+c/2,text:_.text,size:a,fill:"#FFFFFF",baseline:"central"})}),[{t:"group",inert:!0,items:M}]}function Yn(s,t,e){let i=Math.hypot(t.x-s.x,t.y-s.y)||1,n=(t.x-s.x)/i,o=(t.y-s.y)/i,r=5*e,l=t.x-n*r,a=t.y-o*r;return`M ${l-o*r} ${a+n*r} L ${t.x} ${t.y} L ${l+o*r} ${a-n*r}`}function He(s,t,e){return Math.hypot(t.x-s.x,t.y-s.y)<1?[]:[{t:"path",d:Yn(s,t,e.width),fill:"none",stroke:e.color,strokeWidth:e.width,dash:Z(e),join:"round",cap:(e.lineStyle??"solid")==="solid"?"round":"butt",inert:!0}]}function ed(s){return{...s,horzLabelsAlign:s.horzLabelsAlign??"center",vertLabelsAlign:s.vertLabelsAlign??"bottom"}}function Wl(s,t,e){return Ju(s,t,s,t,ed(e),(e.fontSize??14)/3,!1)}function ts(s,t){return t&&t.length?{items:[{t:"clip",name:s,polys:[t]}],clip:s}:{items:[],clip:void 0}}function Dl(s,t,e,i,n,o,r,l,a){if(!s.points[0]||!s.points[1])return[];let c=Zu(s,t,e,i,r,!0),h=i.statsPosition??(s.kind==="info-line"?1:2),u=l||!!i.showStats,d=[{t:"group",clip:a,items:[...i.leftEnd===1?He(e,t,i):[],...i.rightEnd===1?He(t,e,i):[]]}];return i.showMiddlePoint&&l&&d.push({t:"anchors",pts:[{x:(t.x+e.x)/2,y:(t.y+e.y)/2}]}),d.push(...Un(t,e,t,e,ed(i),(i.fontSize??14)/3)),d.push(...td(t,e,c,h,u,n,o)),d}function Qm(s,t,e){if(!e.text)return null;let i=e.horzLabelsAlign??"center";return St({x:i==="left"?3:i==="right"?t:t/2,y:s,text:e.text,fs:e.fontSize??12,bold:e.bold,italic:e.italic,vert:e.vertLabelsAlign??"middle",horz:i,offsetX:i==="right"?3:0})}function Um(s,t,e){if(!e.text)return null;let i=e.horzLabelsAlign??"center",n={y:s.y,text:e.text,fs:e.fontSize??12,bold:e.bold,italic:e.italic,vert:e.vertLabelsAlign??"top",horz:i};if(i==="right"){let o=St({...n,x:0}).box.width;return s.x+o+3>=t?St({...n,x:s.x+o+3}):St({...n,x:t,offsetX:3})}return St({...n,x:i==="center"?(s.x+t)/2:s.x})}function ql(s,t){return s&&t==="middle"&&Fs(s.lines)?s.poly:null}var Ne=(s,t)=>({t:"hit",a:s,b:t,width:12}),id=s=>(s.lineStyle??"solid")==="solid"?"round":"butt";function Ym(s,t,e,i){let n=s[0],o=Qm(n.y,e,i),r=ts("cut",ql(o,i.vertLabelsAlign??"middle"));return[Ne({x:0,y:n.y},{x:e,y:n.y}),...r.items,{t:"line",a:{x:0,y:n.y},b:{x:e,y:n.y},stroke:i.color,strokeWidth:i.width,dash:Z(i),clip:r.clip},...o?[xt(o,i.textColor??i.color,i.bold,i.italic)]:[],...t?[{t:"anchors",pts:[{x:.9*e,y:n.y}],squares:wi.single}]:[]]}function Gm(s,t,e,i){var n;let o=s[0],r=i.vertLabelsAlign??"middle",l=i.horzLabelsAlign??"center",a=i.textOrientation==="horizontal",c=r==="top"?e:r==="middle"?e/2:0,h=i.text?St(a?{x:o.x,y:c,text:i.text,fs:i.fontSize??14,bold:i.bold,italic:i.italic,horz:l==="left"?"right":l==="right"?"left":"center",vert:r==="top"?"bottom":r==="bottom"?"top":"middle",offsetX:5}:{x:o.x,y:c,text:i.text,fs:i.fontSize??14,bold:i.bold,italic:i.italic,horz:r==="top"?"left":r==="middle"?"center":"right",vert:l==="left"?"bottom":l==="right"?"top":"middle",angle:-Math.PI/2}):null,u=ts("cut",a?h&&(n=i.text)!=null&&n.trim()?h.poly:null:ql(h,r));return[Ne({x:o.x,y:0},{x:o.x,y:e}),...u.items,{t:"line",a:{x:o.x,y:0},b:{x:o.x,y:e},stroke:i.color,strokeWidth:i.width,dash:Z(i),clip:u.clip},...h?[xt(h,i.textColor??i.color,i.bold,i.italic)]:[],...t?[{t:"anchors",pts:[{x:o.x,y:.9*e}],squares:wi.single}]:[]]}function Jm(s,t,e,i,n){let o=s[0],r=Z(n);return[Ne({x:0,y:o.y},{x:e,y:o.y}),Ne({x:o.x,y:0},{x:o.x,y:i}),{t:"line",a:{x:0,y:o.y},b:{x:e,y:o.y},stroke:n.color,strokeWidth:n.width,dash:r},{t:"line",a:{x:o.x,y:0},b:{x:o.x,y:i},stroke:n.color,strokeWidth:n.width,dash:r},...t?[{t:"anchors",pts:[o]}]:[]]}function bh(s,t,e,i,n,o,r,l){let[a,c]=t,h=ts("cut",Wl(a,c,o));return[Ne(a,c),...h.items,{t:"line",a,b:c,stroke:o.color,strokeWidth:o.width,dash:Z(o),cap:id(o),clip:h.clip},...Dl(s,a,c,o,i,n,r,l,h.clip),...e?[{t:"anchors",pts:t}]:[]]}function Cn(s,t,e,i,n,o,r,l,a,c){let[h,u]=t,d=u.x-h.x,p=u.y-h.y,f=Math.hypot(d,p)||1,b=d/f,m=p/f,y=(i+n)*2,g=r?{x:h.x-b*y,y:h.y-m*y}:h,v=l?{x:u.x+b*y,y:u.y+m*y}:u,x=ts("cut",Wl(h,u,o));return[Ne(h,u),...x.items,{t:"line",a:g,b:v,stroke:o.color,strokeWidth:o.width,dash:Z(o),clip:x.clip},...Dl(s,h,u,o,i,n,a,c,x.clip),...e?[{t:"anchors",pts:t}]:[]]}function Zm(s,t,e,i){let n=s[0],o=Um(n,e,i),r=ts("cut",ql(o,i.vertLabelsAlign??"top"));return[Ne(n,{x:e,y:n.y}),...r.items,{t:"line",a:n,b:{x:e,y:n.y},stroke:i.color,strokeWidth:i.width,dash:Z(i),clip:r.clip},...o?[xt(o,i.textColor??i.color,i.bold,i.italic)]:[],...t?[{t:"anchors",pts:[n]}]:[]]}function Xm(s,t,e,i,n,o,r,l){if(s.kind!=="info-line")return[];let[a,c]=t,h=ts("cut",Wl(a,c,o)),u=Math.hypot(c.x-a.x,c.y-a.y)||1,d=(i+n)*2,p=(c.x-a.x)/u,f=(c.y-a.y)/u,b=o.extendLeft?{x:a.x-p*d,y:a.y-f*d}:a,m=o.extendRight?{x:c.x+p*d,y:c.y+f*d}:c;return[Ne(a,c),...h.items,{t:"line",a:b,b:m,stroke:o.color,strokeWidth:o.width,dash:Z(o),cap:"round",clip:h.clip},...Dl(s,a,c,o,i,n,r,l,h.clip),...e?[{t:"anchors",pts:t}]:[]]}function ty(s,t,e,i,n,o,r,l){let[a,c]=t,h=c.x-a.x,u=c.y-a.y,d=o.angle??Math.atan2(-u,h)*180/Math.PI,p=d*Math.PI/180,f=jm,b={x:a.x+f*Math.cos(p),y:a.y-f*Math.sin(p)},m=`M ${a.x} ${a.y} L ${a.x+f} ${a.y} A ${f} ${f} 0 ${Math.abs(p)>Math.PI?1:0} ${p>0?0:1} ${b.x} ${b.y}`,y=o.fontSize??12,g=Math.hypot(h,u)||1,v=(i+n)*2,x=o.extendLeft?{x:a.x-h/g*v,y:a.y-u/g*v}:a,w=o.extendRight?{x:c.x+h/g*v,y:c.y+u/g*v}:c;return[Ne(a,c),{t:"line",a:x,b:w,stroke:o.color,strokeWidth:o.width,dash:Z(o),cap:id(o)},...o.showMiddlePoint&&l?[{t:"anchors",pts:[{x:(a.x+c.x)/2,y:(a.y+c.y)/2}]}]:[],{t:"path",d:m,fill:"none",stroke:o.color,strokeWidth:1,dash:"1 2",inert:!0},{t:"text",x:a.x+f+5+y/3,y:a.y,text:`${$t(Math.round(d*100)/100)}\xBA`,size:y,anchor:"start",baseline:"central",weight:o.bold?700:400,fontStyle:o.italic?"italic":"normal",fill:o.color,inert:!0},...td(a,c,Zu(s,a,c,o,r,!1),o.statsPosition??2,l||!!o.showStats,i,n),...e?[{t:"anchors",pts:t}]:[]]}function ey(s){let[t,e,i]=s,n=e.x-t.x===0?0:(i.x-t.x)/(e.x-t.x),o=i.y-(t.y+(e.y-t.y)*n),r={x:(t.x+e.x)/2,y:(t.y+e.y)/2};return{anchors:[t,e,{x:t.x,y:t.y+o},{x:e.x,y:e.y+o},{x:r.x,y:r.y+o},r],dy:o}}function iy(s){let[t,e,i]=s,n={x:e.x,y:i.y},o={x:t.x,y:i.y+(e.y-t.y)};return{anchors:[t,e,n,o],P:n,A:o}}function sy(s,t,e,i,n){let o=(n.vertLabelsAlign??"bottom")==="middle",r=o?0:i.length>0?i[0].coeff:0,l=o?1:i.length>0?i[i.length-1].coeff:0;return{e:{x:s.x,y:s.y+e*r},t:{x:t.x,y:t.y+e*r},i:{x:s.x,y:s.y+e*l},n:{x:t.x,y:t.y+e*l}}}function ny(s,t,e,i,n){let[o,r]=s,{anchors:l,dy:a}=ey(s),c=(e.levels??Vn).filter(g=>g.visible),h=(i+n)*2,u=g=>Bn({x:o.x,y:o.y+a*g},{x:r.x,y:r.y+a*g},!!e.extendLeft,!!e.extendRight,h),d=Lt(e),p=e.backgroundColor??e.color,f=sy(o,r,a,c,e),b=Ju(f.e,f.t,f.i,f.n,e,void 0,!0),m=b&&b.length?"cut":void 0,y=[];m&&y.push({t:"clip",name:m,polys:[b]}),c.slice(1).forEach((g,v)=>{let x=u(c[v].coeff),w=u(g.coeff);y.push({t:"polygon",pts:[x.l,x.r,w.r,w.l],fill:p,fillOpacity:d,stroke:"transparent"})});for(let g of c){let v=u(g.coeff);y.push({t:"hit",a:v.l,b:v.r,width:12}),y.push({t:"line",a:v.l,b:v.r,stroke:g.color,strokeWidth:ae(g,e),dash:Te(g,e),clip:m})}return y.push(...Un(f.e,f.t,f.i,f.n,e)),t&&y.push({t:"anchors",pts:l,squares:wi.parallelChannel}),y}function mh(s,t,e,i,n){let o=(l,a,c)=>St({x:l.x,y:l.y,text:c,fs:n.priceLabelFontSize??12,bold:n.priceLabelBold,italic:n.priceLabelItalic,vert:"middle",horz:l.x>a.x?"left":"right",offsetX:6,padH:0,padV:0}),r=n.priceLabelTextColor??n.color;return[xt(o(s,t,e),r,n.priceLabelBold,n.priceLabelItalic),xt(o(t,s,i),r,n.priceLabelBold,n.priceLabelItalic)]}function sd(s,t,e,i,n,o,r,l,a,c,h){var u,d;let p=(a+c)*2,f=Bn(t,e,!!l.extendLeft,!!l.extendRight,p),b=Bn(i,n,!!l.extendLeft,!!l.extendRight,p),m=Z(l),y=(l.lineStyle??"solid")==="solid"?"round":"butt",g=Math.max(0,Math.min(8,Math.round(-Math.log10(h?.pipSize()??.01)))),v=w=>vt(h,{id:"price",text:gi(w,g),price:w,digits:g}),x=[];return l.fillBackground!==!1&&x.push({t:"polygon",pts:[f.l,f.r,b.r,b.l],fill:l.backgroundColor??l.color,fillOpacity:Lt(l),stroke:"transparent"}),x.push({t:"hit",a:t,b:e,width:12},{t:"hit",a:i,b:n,width:12},{t:"line",a:f.l,b:f.r,stroke:l.color,strokeWidth:l.width,dash:m,cap:y},{t:"line",a:b.l,b:b.r,stroke:l.color,strokeWidth:l.width,dash:m,cap:y}),l.leftEnd===1&&x.push(...He(e,t,l),...He(n,i,l)),l.rightEnd===1&&x.push(...He(t,e,l),...He(i,n,l)),l.showPrices&&(x.push(...mh(t,e,v(((u=s.points[0])==null?void 0:u.price)??0),v(((d=s.points[1])==null?void 0:d.price)??0),l)),x.push(...mh(n,i,v(o),v(r),l))),x}function oy(s,t,e,i,n,o,r){var l,a;let[c,h]=t,{anchors:u,P:d,A:p}=iy(t),f=((l=s.points[2])==null?void 0:l.price)??s.points[0].price;return[...sd(s,c,h,p,d,f,f+((((a=s.points[1])==null?void 0:a.price)??0)-s.points[0].price),i,n,o,r),...Un(c,h,p,d,i),...e?[{t:"anchors",pts:u,squares:wi.disjointChannel}]:[]]}function ry(s,t,e,i,n,o,r){var l;let[a,c,h]=t,u={x:a.x,y:h.y},d={x:c.x,y:h.y},p=((l=s.points[2])==null?void 0:l.price)??s.points[0].price;return[...sd(s,a,c,u,d,p,p,i,n,o,r),...Un(a,c,u,d,i),...e?[{t:"anchors",pts:t}]:[]]}function Vl(s,t){return t?Xi(100*s,2,!1):$t(Math.round(s*1e4)/1e4)}function ly(s,t,e,i,n,o,r,l){let a="";return n&&(a+=Vl(s,t)),o&&e!=null&&(a+=` (${gi(e,i)})`),a&&vt(r,{id:"fib-level",text:a,coeff:s,price:o?e:null,digits:i})}function An(s){if(!s.text)return null;let t,e;return s.horz==="left"?(t=s.extendLeft?0:s.left,e=s.extendLeft?"left":"right"):s.horz==="right"?(t=s.extendRight?s.paneW:s.right,e=s.extendRight?"right":"left"):(t=((s.extendLeft?0:s.left)+(s.extendRight?s.paneW:s.right))/2,e="center"),St({x:t,y:s.y,text:s.text,fs:s.fs,vert:s.vert,horz:e,offsetX:4})}function Ke(s){let t=s.toFixed(3).replace(/0+$/,"").replace(/\.$/,"")||"0";return $t(Number(t),t)}var Xt=(s,t)=>s?[{t:"anchors",pts:t}]:[],jl=s=>Math.max(0,Math.min(8,Math.round(-Math.log10(s?.pipSize()??.01))));function Hl(s,t){let e=t.filter(i=>!!i&&i.length>0);return e.length?{items:[{t:"clip",name:s,polys:e}],clip:s}:{items:[],clip:void 0}}function xi(s,t,e,i=!1){let n=e.fibTrendLine??(i?Bf:Sl);return n.visible?[{t:"line",a:s,b:t,stroke:n.color,strokeWidth:n.width,dash:Z({...e,lineStyle:n.style}),cap:n.style==="solid"?"round":"butt",inert:!0}]:[]}function nd(s,t,e,i,n,o,r,l,a,c){let h={y:e,left:i,right:n,extendLeft:!!l.extendLeft,extendRight:!!l.extendRight,paneW:a,fs:l.labelFontSize??12},u=l.showCoeffs!==!1,d=l.showPrices!==!1,p=ly(t.coeff,!!l.fibLevelsAsPercents,o,r,u,d,c),f=An({...h,text:p,horz:l.horzLabelsAlign??"left",vert:l.vertLabelsAlign??"middle"}),b=l.showText!==!1&&t.text?An({...h,text:t.text,horz:l.horzTextAlign??"center",vert:l.vertTextAlign??"middle"}):null,m=Hl(s,[f?.poly??null,b?.poly]);return[{t:"hit",a:{x:i,y:e},b:{x:n,y:e},width:10},...m.items,{t:"line",a:{x:i,y:e},b:{x:n,y:e},stroke:t.color,strokeWidth:ae(t,l),dash:Te(t,l),clip:m.clip},...f?[xt(f,t.color)]:[],...b?[xt(b,t.color)]:[]]}function od(s,t,e,i,n){return n>0?s.slice(1).map((o,r)=>{let l=t(s[r].coeff),a=t(o.coeff);return{t:"rect",x:e,y:Math.min(l,a),w:Math.max(1,i-e),h:Math.abs(a-l),fill:o.color,fillOpacity:n,stroke:"none",inert:!0}}):[]}function ay(s,t,e,i,n,o){if(s.kind!=="fib-retracement")return[];let r=Fl(s,t,i,o);if(!r)return[];let[l,a]=t,{left:c,right:h,yOf:u,priceOf:d}=r,p=Le(n,Qe),f=jl(o);return[...od(p,u,c,h,Lt(n)),...p.flatMap((b,m)=>nd(`l${m}`,b,u(b.coeff),c,h,d(b.coeff),f,n,i,o)),...xi(l,a,n),...Xt(e,t)]}function cy(s,t,e,i,n,o){if(s.kind!=="trend-based-fib-extension")return[];let r=Fl(s,t,i,o);if(!r)return[];let{left:l,right:a,yOf:c,priceOf:h}=r,u=Le(n,Qe),d=jl(o);return[...od(u,c,l,a,Lt(n)),...u.flatMap((p,f)=>nd(`l${f}`,p,c(p.coeff),l,a,h(p.coeff),d,n,i,o)),...xi(t[0],t[1],n),...xi(t[1],t[2],n),...Xt(e,t)]}function hy(s,t,e,i,n,o,r){if(s.kind!=="fib-channel")return[];let[l,a,c]=t,h=c.x-l.x,u=c.y-l.y,d=(o+r)*2,p=w=>({l:{x:l.x+h*w,y:l.y+u*w},r:{x:a.x+h*w,y:a.y+u*w}}),f=w=>{let M=p(w);return Bn(M.l,M.r,!!i.extendLeft,!!i.extendRight,d)},b=Le(i,Qe),m=Lt(i),y=jl(n),g=(w,M)=>n?.yToPrice(M)??s.points[0].price+(s.points[2].price-s.points[0].price)*w,v=(w,M)=>{let _=i.showCoeffs!==!1,C=i.showPrices!==!1;if(!_&&!C)return null;let L=g(w.coeff,M.l.y),I=i.fibLevelsAsPercents?Xi(100*w.coeff,2,!1):Ke(w.coeff),R="";_&&(R+=I),C&&(R+=` (${gi(L,y)})`);let P=vt(n,{id:"fib-level",text:R,coeff:w.coeff,price:C?L:null,digits:y}),O=i.horzLabelsAlign??"left",E=O==="left"?M.l:O==="right"?M.r:{x:(M.l.x+M.r.x)/2,y:(M.l.y+M.r.y)/2};return St({x:E.x,y:E.y,text:P,fs:i.labelFontSize??12,vert:i.vertLabelsAlign??"middle",horz:O==="left"?"right":O==="right"?"left":"center",offsetX:4})},x=[];return m>0&&b.slice(1).forEach((w,M)=>{let _=f(b[M].coeff),C=f(w.coeff);x.push({t:"polygon",pts:[_.l,_.r,C.r,C.l],fill:b[M].color,fillOpacity:m,stroke:"none",inert:!0})}),b.forEach((w,M)=>{let _=p(w.coeff),C=f(w.coeff),L=v(w,_),I=Hl(`l${M}`,[L?L.poly:null]);x.push({t:"hit",a:_.l,b:_.r,width:12},...I.items),x.push({t:"line",a:C.l,b:C.r,stroke:w.color,strokeWidth:ae(w,i),dash:Te(w,i),clip:I.clip}),L&&x.push(xt(L,w.color))}),x.push(...Xt(e,t)),x}function rd(s,t,e,i,n,o,r){let l=Hl(s,[r]);return[{t:"hit",a:{x:e,y:0},b:{x:e,y:i},width:8},...l.items,{t:"line",a:{x:e,y:0},b:{x:e,y:i},stroke:t.color,strokeWidth:ae(t,n),dash:Te(t,n),clip:l.clip},...o?[xt(o,t.color)]:[]]}function uy(s,t,e,i,n,o){let[r,l,a]=t,c=n.fibTrendLine??Ml,h=Z({...n,lineStyle:c.style,width:c.width}),u=su(s,t,o,Le(n,kl)),d=Lt(n),p=n.vertLabelsAlign??"bottom",f=n.horzLabelsAlign??"right",b=f==="left"?"right":f==="right"?"left":"center",m=(g,v)=>n.showLabels===!1?null:St({x:g,y:p==="top"?0:p==="middle"?.5*i:i,text:$t(v),fs:12,vert:p,horz:b,offsetX:2}),y=[];return c.visible&&(y.push({t:"line",a:r,b:l,stroke:c.color,strokeWidth:c.width,dash:h}),a&&y.push({t:"line",a:l,b:a,stroke:c.color,strokeWidth:c.width,dash:h})),d>0&&u.slice(1).forEach((g,v)=>{let x=u[v].x;y.push({t:"rect",x:Math.min(x,g.x),y:0,w:Math.max(1,Math.abs(g.x-x)),h:i,fill:g.color,fillOpacity:d,stroke:"none",inert:!0})}),u.forEach((g,v)=>{let x=m(g.x,g.coeff);y.push(...rd(`l${v}`,g,g.x,i,n,x,x&&f==="center"?x.poly:null))}),y.push(...Xt(e,t)),y}function dy(s,t,e,i){let[n,o]=s,r=i.vertLabelsAlign??"bottom",l=i.horzLabelsAlign??"right",a=l==="left"?"right":l==="right"?"left":"center",c=(f,b)=>i.showLabels===!1?null:St({x:f,y:r==="top"?0:r==="middle"?.5*e:e,text:$t(b),fs:12,vert:r,horz:a,offsetX:2}),h=o.x-n.x,u=Le(i,_l),d=Lt(i),p=[{t:"line",a:n,b:o,stroke:"#808080",strokeWidth:1,dash:"6 4"}];return d>0&&u.slice(1).forEach((f,b)=>{let m=n.x+h*u[b].coeff,y=n.x+h*f.coeff;p.push({t:"rect",x:Math.min(m,y),y:0,w:Math.max(1,Math.abs(y-m)),h:e,fill:f.color,fillOpacity:d,stroke:"none",inert:!0})}),u.forEach((f,b)=>{let m=n.x+h*f.coeff,y=c(m,f.coeff);p.push(...rd(`l${b}`,f,m,e,i,y,y&&r==="middle"&&Fs(y.lines)?y.poly:null))}),p.push(...Xt(t,s)),p}function py(s,t,e,i){let[n,o]=t;if(s.fmt!==2){let f=Math.hypot(o.x-n.x,o.y-n.y),b=Z(i);return[...tu.map(m=>({t:"circle",cx:n.x,cy:n.y,r:f*m,fill:"none",stroke:i.color,strokeWidth:i.width,dash:b,strokeOpacity:m===1?1:.55})),{t:"line",a:n,b:o,stroke:i.color,strokeWidth:1,strokeOpacity:.4,dash:"2 3"},...Xt(e,t)]}let r=(n.x+o.x)/2,l=(n.y+o.y)/2,a=Math.abs(o.x-n.x)/2,c=Math.abs(o.y-n.y)/2,h=(i.levels??Tl).filter(f=>f.visible),u=Lt(i),d=f=>`M ${r-a*f} ${l} a ${a*f} ${c*f} 0 1 0 ${2*a*f} 0 a ${a*f} ${c*f} 0 1 0 ${-2*a*f} 0 Z`,p=[];u>0&&h.forEach((f,b)=>p.push({t:"path",d:d(f.coeff)+(b>0?" "+d(h[b-1].coeff):""),fill:f.color,fillOpacity:u,fillRule:"evenodd",stroke:"none",inert:!0}));for(let f of h){let b=i.showCoeffs!==!1?An({text:Vl(f.coeff,!!i.fibLevelsAsPercents),y:l+c*f.coeff,left:r,right:r,extendLeft:!1,extendRight:!1,paneW:0,horz:"left",vert:"middle",fs:12}):null;p.push({t:"ellipse",cx:r,cy:l,rx:a*f.coeff,ry:c*f.coeff,fill:"none",stroke:f.color,strokeWidth:ae(f,i),dash:Te(f,i)}),b&&p.push(xt(b,f.color))}return p.push(...xi(n,o,i),...Xt(e,t)),p}function fy(s,t,e,i,n,o,r){let[l,a]=t,c=mu(s,t,r,En),h=Z(o),u=Lt(o),d=c.h.map(_=>({color:_.color,far:al(l,{x:a.x,y:_.y},i,n)})),p=c.v.map(_=>({color:_.color,far:al(l,{x:_.x,y:a.y},i,n)})),f=_=>_.slice(1).map((C,L)=>({color:C.color,pts:[l,C.far,_[L].far]})),{left:b,top:m,right:y,bottom:g}=c.box,v=o.fanGrid??Oh,x=Z({...o,lineStyle:v.style,width:v.width}),w=(_,C,L,I,R,P,O)=>St({x:_,y:C,text:Ke(L),fs:12,vert:I,horz:R,offsetX:P,offsetY:O}),M=[];if(u>0)for(let _ of[...f(d),...f(p)])M.push({t:"polygon",pts:_.pts,fill:_.color,fillOpacity:u,stroke:"none",inert:!0});for(let _ of c.h)v.visible&&M.push({t:"line",a:{x:b,y:_.y},b:{x:y,y:_.y},stroke:v.color,strokeWidth:v.width,dash:x,inert:!0}),o.showLeftLabels!==!1&&M.push(xt(w(b,_.y,_.coeff,"middle","right",5,0),_.color)),o.showRightLabels!==!1&&M.push(xt(w(y,_.y,_.coeff,"middle","left",5,0),_.color));for(let _ of c.v)v.visible&&M.push({t:"line",a:{x:_.x,y:m},b:{x:_.x,y:g},stroke:v.color,strokeWidth:v.width,dash:x,inert:!0}),o.showTopLabels!==!1&&M.push(xt(w(_.x,m,_.coeff,"bottom","center",0,5),_.color)),o.showBottomLabels!==!1&&M.push(xt(w(_.x,g,_.coeff,"top","center",0,5),_.color));for(let _ of[...d,...p])M.push({t:"hit",a:l,b:_.far,width:12}),M.push({t:"line",a:l,b:_.far,stroke:_.color,strokeWidth:o.width,dash:h,cap:"round"});return M.push(...Xt(e,t)),M}function by(s,t,e){let[i,n]=s,o=Math.hypot(n.x-i.x,n.y-i.y),r=n.y>=i.y?1:-1,l=Z(e),a=Le(e,Ll),c=Lt(e),h=!!e.fullCircles,u=p=>h?`M ${i.x-p} ${i.y} A ${p} ${p} 0 1 0 ${i.x+p} ${i.y} A ${p} ${p} 0 1 0 ${i.x-p} ${i.y}`:`M ${i.x-p} ${i.y} A ${p} ${p} 0 0 ${r>0?0:1} ${i.x+p} ${i.y}`,d=[];if(o>=1e-6){c>0&&a.slice(1).forEach((p,f)=>{let b=o*a[f].coeff,m=o*p.coeff,y=h?`${u(m)} Z ${u(b)} Z`:`M ${i.x-m} ${i.y} A ${m} ${m} 0 0 ${r>0?0:1} ${i.x+m} ${i.y} L ${i.x+b} ${i.y} A ${b} ${b} 0 0 ${r>0?1:0} ${i.x-b} ${i.y} Z`;d.push({t:"path",d:y,fill:p.color,fillOpacity:c,fillRule:"evenodd",stroke:"none",inert:!0})});for(let p of a){let f=o*p.coeff;if(d.push({t:"hitPath",d:u(f),width:12}),d.push({t:"path",d:u(f),fill:"none",stroke:p.color,strokeWidth:ae(p,e),dash:Te(p,e)??l}),e.showCoeffs!==!1){let b=An({text:Vl(p.coeff,!1),y:i.y+r*f,left:i.x,right:i.x,extendLeft:!1,extendRight:!1,paneW:0,horz:"left",vert:"middle",fs:12});b&&d.push(xt(b,p.color))}}d.push(...xi(i,n,e))}return d.push(...Xt(t,s)),d}function my(s,t,e,i,n){let[o,r]=s,l=Hu(o,r,!!n.counterclockwise),a=Z(n),c=r.x-o.x,h=r.y-o.y,u=Math.hypot(c,h)||1,d=(e+i)*2,p={x:r.x+c/u*d,y:r.y+h/u*d};return[...l.length>=2?[{t:"line",a:o,b:p,stroke:n.color,strokeWidth:n.width,dash:a},{t:"polyline",pts:l,fill:"none",stroke:n.color,strokeWidth:n.width,dash:a,join:"round",cap:"round"}]:[],...Xt(t,s)]}function yy(s,t,e){let[i,n,o]=s,r=Math.hypot(n.x-i.x,n.y-i.y);if(r<1e-6)return Xt(t,s);let l=Math.atan2(n.y-i.y,n.x-i.x),a=Math.atan2(o.y-i.y,o.x-i.x),c={x:i.x+Math.cos(a)*r,y:i.y+Math.sin(a)*r},h=a-l;for(;h>Math.PI;)h-=2*Math.PI;for(;h<-Math.PI;)h+=2*Math.PI;let u=Z(e),d=Le(e,wl),p=Lt(e),f=24,b=y=>{let g=[];for(let v=0;v<=f;v++){let x=l+h*v/f;g.push({x:i.x+Math.cos(x)*y,y:i.y+Math.sin(x)*y})}return g},m=[{t:"hit",a:i,b:n,width:12},{t:"hit",a:i,b:c,width:12}];p>0&&d.slice(1).forEach((y,g)=>{let v=b(r*y.coeff),x=b(r*d[g].coeff).reverse();m.push({t:"polygon",pts:[...v,...x],fill:y.color,fillOpacity:p,stroke:"none",inert:!0})}),m.push(...xi(i,n,e,!0),...xi(i,c,e,!0));for(let y of d){let g=r*y.coeff,v=l+h/2;m.push({t:"polyline",pts:b(g),fill:"none",stroke:y.color,strokeWidth:ae(y,e),dash:Te(y,e)??u}),e.showCoeffs!==!1&&m.push({t:"text",x:i.x+Math.cos(v)*(g+8),y:i.y+Math.sin(v)*(g+8),text:Ke(y.coeff),size:11,fill:y.color,anchor:"middle",inert:!0})}return m.push(...Xt(t,s)),m}function gy(s,t,e,i){let[n,o,r]=s,l={x:(o.x+r.x)/2,y:(o.y+r.y)/2},a={x:(r.x-o.x)/2,y:(r.y-o.y)/2},c=Z(i),h=Le(i,Be),u=Lt(i),d=e*4,p=m=>{let y=m.x-n.x,g=m.y-n.y,v=Math.hypot(y,g)||1;return{x:n.x+y/v*d,y:n.y+g/v*d}},f=[...h.slice().reverse().map(m=>({t:{x:l.x-a.x*m.coeff,y:l.y-a.y*m.coeff},color:m.color,lvl:m})),{t:l,color:i.color},...h.map(m=>({t:{x:l.x+a.x*m.coeff,y:l.y+a.y*m.coeff},color:m.color,lvl:m}))],b=[{t:"line",a:o,b:r,stroke:i.color,strokeWidth:i.width,dash:c}];for(let m of f)b.push({t:"hit",a:n,b:p(m.t),width:12});u>0&&f.slice(1).forEach((m,y)=>b.push({t:"polygon",pts:[n,p(f[y].t),p(m.t)],fill:m.color,fillOpacity:u,stroke:"none",inert:!0}));for(let m of f)b.push({t:"line",a:n,b:p(m.t),stroke:m.color,strokeWidth:m.lvl?ae(m.lvl,i):i.width,dash:m.lvl?Te(m.lvl,i):c});return b.push(...Xt(t,s)),b}var zs=(s,t)=>s?[{t:"anchors",pts:t}]:[];function vy(s,t,e,i,n){var o;let r=Uh(s,t);if(!r)return zs(e,t);let l=i.gannLevels??$n,a=Yh(r,l),c=Gh(r,i.gannFans??Fn),h=Jh(r,i.gannArcs??In),u=Zh(r),d=i.fillBackground===!1?0:Math.max(0,Math.min(1,(100-(i.transparency??80))/100)),p=(()=>{if(s.kind!=="gann-square"||i.showLabels===!1||!n)return[];let[v,x]=s.points,w=n.timeToBarIndex(v.time),M=n.timeToBarIndex(x.time);if(w==null||M==null)return[];let _=i.reverse?-1:1,C=(x.price-v.price)*_,L=(M-w)*_,I=Math.max(0,Math.min(8,Math.round(-Math.log10(n.pipSize())))),R=i.labelFontSize??12,P=($,D,G,K,tt,ct)=>St({x:$,y:D,text:G,fs:R,bold:i.bold,italic:i.italic,horz:K,vert:tt,offsetX:10,offsetY:ct}),O=Ji(C,I),E=vt(n,{id:"price",text:O,price:C,digits:I}),j=$t(L),B=vt(n,{id:"bars-range",text:j,bars:L}),z=[P(r.start.x,r.end.y,E,L>0?"right":"left",C>0?"bottom":"top",C>0?8:10),P(r.end.x,r.start.y,B,L>0?"left":"right",C>0?"top":"bottom",C>0?10:8)];if(L!==0){let $=Math.abs(C/L),D=$t(Number($.toFixed(7))),G=vt(n,{id:"gann-ratio",text:D,ratio:$});z.push(P(r.end.x,r.end.y,G,L>0?"left":"right",C>0?"bottom":"top",C>0?8:10))}return z})(),f=((o=l[l.length-1])==null?void 0:o.color)??"#808080",b=u.right-u.left,m=u.bottom-u.top,y=[{t:"clipRect",name:"box",x:u.left,y:u.top,w:b,h:m,idPrefix:"gann-clip-"},{t:"rect",x:u.left,y:u.top,w:b,h:m,fill:"transparent"}];for(let v of a)y.push({t:"line",a:{x:v.x,y:r.start.y},b:{x:v.x,y:r.end.y},stroke:v.color,strokeWidth:v.width,inert:!0}),y.push({t:"line",a:{x:r.start.x,y:v.y},b:{x:r.end.x,y:v.y},stroke:v.color,strokeWidth:v.width,inert:!0});for(let v of c)y.push({t:"line",a:v.from,b:v.to,stroke:v.color,strokeWidth:v.width,cap:"round",inert:!0});let g=[];for(let v of h){let x=sb(r,v.r,v.prev);d>0&&g.push({t:"path",d:x.fill,fill:v.color,fillOpacity:d,stroke:"none"}),g.push({t:"path",d:x.stroke,fill:"none",stroke:v.color,strokeWidth:v.width})}y.push({t:"group",clip:"box",inert:!0,items:g});for(let v of p)y.push(xt(v,f,i.bold,i.italic));return y.push(...zs(e,t)),y}function xy(s,t,e,i,n){let[o,r]=s,l=(e+i)*2,a=r.x-o.x,c=r.y-o.y,h=(n.levels??xl).map((y,g)=>({...y,index:g+1})).filter(y=>y.visible),u=Lt(n),d=y=>y>1?{x:r.x,y:o.y+c/y}:{x:o.x+a*y,y:r.y},p=y=>{let g=eu(o,r,y),v=Math.hypot(g.x,g.y)||1;return{x:o.x+g.x/v*l,y:o.y+g.y/v*l}},f=[];h.forEach((y,g)=>{y.index<4&&g<h.length-1?f.push({from:y.coeff,to:h[g+1].coeff,color:y.color}):y.index>4&&g>0&&f.push({from:y.coeff,to:h[g-1].coeff,color:y.color})});let b=12/3,m=[{t:"hit",a:o,b:r,width:12}];for(let y of h)m.push({t:"hit",a:o,b:p(y.coeff),width:12});if(u>0)for(let y of f)m.push({t:"polygon",pts:[o,p(y.from),p(y.to)],fill:y.color,fillOpacity:u,stroke:"none",inert:!0});for(let y of h){let g=p(y.coeff),v=d(y.coeff);m.push({t:"line",a:o,b:g,stroke:y.color,strokeWidth:ae(y,n),dash:Te(y,n)}),n.showLabels!==!1&&m.push({t:"text",x:v.x+b,y:v.y,text:y.label??Ke(y.coeff),size:12,fill:y.color,anchor:"start",baseline:"central",inert:!0})}return m.push(...zs(t,s)),m}function wy(s,t,e,i,n){let{left:o,right:r,top:l,bottom:a,h:c,v:h,fanLines:u}=Xh(s,t,n),d=Jt(t[0],t[1]),p=Z(i),f=i.fillBackground!==!1?Math.max(0,Math.min(1,(100-(i.transparency??80))/100)):0,b=i.fillVertBackground!==!1?Math.max(0,Math.min(1,(100-(i.vertTransparency??80))/100)):0,m=i.fans??{color:"#9C9C9C"},y=(v,x,w,M,_,C,L,I)=>xt(St({x:v,y:x,text:w,fs:12,horz:_,vert:C,offsetX:L,offsetY:I}),M),g=[{t:"rect",x:o,y:l,w:Math.max(1,r-o),h:Math.max(1,a-l),fill:"transparent"}];c.forEach((v,x)=>{x>0&&f>0&&g.push({t:"rect",x:o,y:Math.min(v.y,c[x-1].y),w:r-o,h:Math.abs(v.y-c[x-1].y),fill:v.color,fillOpacity:f,inert:!0}),g.push({t:"line",a:{x:o,y:v.y},b:{x:r,y:v.y},stroke:v.color,strokeWidth:i.width,dash:p}),i.showLeftLabels!==!1&&g.push(y(o,v.y,Ke(v.coeff),v.color,"right","middle",5,0)),i.showRightLabels!==!1&&g.push(y(r,v.y,Ke(v.coeff),v.color,"left","middle",5,0))}),h.forEach((v,x)=>{x>0&&b>0&&g.push({t:"rect",x:Math.min(v.x,h[x-1].x),y:l,w:Math.abs(v.x-h[x-1].x),h:a-l,fill:v.color,fillOpacity:b,inert:!0}),g.push({t:"line",a:{x:v.x,y:l},b:{x:v.x,y:a},stroke:v.color,strokeWidth:i.width,dash:p}),i.showTopLabels!==!1&&g.push(y(v.x,l,Ke(v.coeff),v.color,"center","bottom",0,3)),i.showBottomLabels!==!1&&g.push(y(v.x,a,Ke(v.coeff),v.color,"center","top",0,5))});for(let[v,x]of u)g.push({t:"line",a:v,b:x,stroke:m.color,strokeWidth:i.width,dash:p,inert:!0});return g.push(...zs(e,d)),g}function ky(s,t,e,i,n){let o=iu(s,t);if(!o)return[];let r=Di(o.pivot,o.dir,i),l=Math.hypot(o.dir.x,o.dir.y)||1,a=y=>n.extendLines?{x:y.x-o.dir.x/l*i*4,y:y.y-o.dir.y/l*i*4}:y,c=Z(n),h=Le(n,Be),u=Lt(n),d=(y,g)=>({x:o.mid.x+o.half.x*y*g,y:o.mid.y+o.half.y*y*g}),p=[],f=0;for(let y of h)p.push({from:f,to:y.coeff,color:y.color}),f=y.coeff;let b=[1,-1],m=[{t:"hit",a:o.pivot,b:r,width:12}];for(let y of b)for(let g of h){let v=d(g.coeff,y);m.push({t:"hit",a:v,b:Di(v,o.dir,i),width:12})}if(u>0)for(let y of b)for(let g of p){let v=d(g.from,y),x=d(g.to,y);m.push({t:"polygon",pts:[a(v),Di(v,o.dir,i),Di(x,o.dir,i),a(x)],fill:g.color,fillOpacity:u,stroke:"none",inert:!0})}m.push({t:"line",a:t[1],b:t[2],stroke:n.color,strokeWidth:n.width,dash:c,cap:"round"}),m.push({t:"line",a:a(o.pivot),b:r,stroke:n.color,strokeWidth:n.width,dash:c,cap:"round"});for(let y of b)for(let g of h)m.push({t:"line",a:a(d(g.coeff,y)),b:Di(d(g.coeff,y),o.dir,i),stroke:g.color,strokeWidth:ae(g,n),dash:Te(g,n),cap:"round"});return m.push(...zs(e,t)),m}var My=.06;function Gn(s,t){let e=Es(s);return t&&e.fillOpacity>0?{fill:e.fill,fillOpacity:Math.min(1,e.fillOpacity+My)}:e}function ld(s,t,e,i){return s.text?[{t:"text",x:t,y:e,text:s.text,size:i.fontSize??14,fill:i.textColor??i.color,anchor:"middle",baseline:"middle",weight:i.bold?700:400,fontStyle:i.italic?"italic":"normal",inert:!0}]:[]}function Sy(s,t){if(s.length<2)return[];let e=[];return t.leftEnd===1&&e.push(...He(s[1],s[0],t)),t.rightEnd===1&&e.push(...He(s[s.length-2],s[s.length-1],t)),e}var pl=s=>s.map((t,e)=>`${e===0?"M":"L"} ${t.x} ${t.y}`).join(" "),re=(s,t,e)=>s?[e?{t:"anchors",pts:t,squares:e}:{t:"anchors",pts:t}]:[];function _y(s,t,e,i,n,o){let[r,l]=t,a=n.extendLeft?-n.width:Math.min(r.x,l.x),c=n.extendRight?i+n.width:Math.max(r.x,l.x),h=Math.min(r.y,l.y),u=Math.max(r.y,l.y),d=Gn(n,o),p=ou(s,t,i),f=n.rectMiddleLine,b=[{t:"rect",x:a,y:h,w:c-a,h:u-h,fill:d.fill,fillOpacity:d.fillOpacity,stroke:n.color,strokeWidth:n.width,dash:Z(n)}];if(f!=null&&f.visible){let m=p&&(n.vertLabelsAlign??"middle")==="middle"&&Fs(p.lines)?p.poly:null,y=m&&m.length?"mid":void 0;y&&b.push({t:"clip",name:y,polys:[m]});let g=Math.floor((h+u)/2);b.push({t:"line",a:{x:a,y:g},b:{x:c,y:g},stroke:f.color,strokeWidth:f.width,dash:Z({...n,lineStyle:f.style,width:f.width}),cap:"butt",clip:y,inert:!0})}return p&&b.push(xt(p,n.textColor??n.color,n.bold,n.italic)),b.push(...re(e,[...Jt(r,l),...Vu(r,l)],wi.rectangle)),b}function Cy(s,t,e,i){let n=s.fmt===2,o=qh(t,n),r=Es(i),l=n?[t[0],t[1],...o]:t;return[{t:"polygon",pts:o,fill:r.fill,fillOpacity:r.fillOpacity,stroke:i.color,strokeWidth:i.width,dash:Z(i),join:"round"},...re(e,l)]}function Ly(s,t,e,i,n){let[o,r]=t,l=Math.hypot(r.x-o.x,r.y-o.y),a=Gn(i,n);return[{t:"circle",cx:o.x,cy:o.y,r:Math.max(0,l),fill:a.fill,fillOpacity:a.fillOpacity,stroke:i.color,strokeWidth:i.width,dash:Z(i)},...ld(s,o.x,o.y,i),...re(e,t)]}function Ty(s,t,e,i,n){let[o,r,l]=t,a=(o.x+r.x)/2,c=(o.y+r.y)/2,h=Math.max(1,Math.hypot(r.x-o.x,r.y-o.y)/2),u=Math.atan2(r.y-o.y,r.x-o.x),d=-Math.sin(u),p=Math.cos(u),f=Math.max(1,Math.abs((l.x-a)*d+(l.y-c)*p)),b=u*180/Math.PI,m=Gn(i,n);return[{t:"group",transform:`rotate(${b} ${a} ${c})`,items:[{t:"ellipse",cx:a,cy:c,rx:h,ry:f,fill:"transparent",stroke:"transparent",strokeWidth:12},{t:"ellipse",cx:a,cy:c,rx:h,ry:f,fill:m.fill,fillOpacity:m.fillOpacity,stroke:i.color,strokeWidth:i.width,dash:Z(i)}]},...ld(s,a,c,i),...re(e,t)]}function Ry(s,t,e,i){let n=Gn(e,i);return[{t:"polygon",pts:s,fill:n.fill,fillOpacity:n.fillOpacity,stroke:e.color,strokeWidth:e.width,dash:Z(e),join:"round"},...re(t,s)]}function zy(s,t,e){let[i,n]=s,o=Z(e),r=s.length===3?Qu(i,n,s[2]):null;if(!r)return[{t:"line",a:i,b:n,stroke:e.color,strokeWidth:e.width,dash:o,cap:"round"},...re(t,s)];let l=pl(r),a=Es(e);return[{t:"path",d:`${l} Z`,fill:a.fill,fillOpacity:a.fillOpacity,stroke:"none"},{t:"path",d:l,fill:"none",stroke:e.color,strokeWidth:e.width,dash:o,cap:"round"},...re(t,s)]}function ad(s,t,e,i,n,o){let r=[];if(e.fillBackground){let l=Es(e);r.push({t:"path",d:pl(n)+" Z",fill:l.fill,fillOpacity:l.fillOpacity,stroke:"none"})}if(r.push({t:"path",d:pl(i),fill:"none",stroke:e.color,strokeWidth:e.width,dash:Z(e),cap:"round"}),r.push(...Sy(n,e)),t){for(let[l,a]of o)r.push({t:"line",a:l,b:a,stroke:e.color,strokeOpacity:.3,dash:"3 3"});r.push({t:"anchors",pts:s})}return r}function Ey(s,t,e){let i=s.length>=3?s:[s[0],{x:(s[0].x+s[1].x)/2,y:(s[0].y+s[1].y)/2},s[1]],[n,o,r]=i,l=ul(i,!!e.extendLeft,!!e.extendRight),a=e.extendLeft||e.extendRight?ul(i):l;return ad(s,t,e,l,a,[[n,o],[r,o]])}function $y(s,t,e){let i=s.length>=4?s:[s[0],{x:s[0].x+(s[1].x-s[0].x)/3,y:s[0].y+(s[1].y-s[0].y)/3},{x:s[0].x+(s[1].x-s[0].x)*2/3,y:s[0].y+(s[1].y-s[0].y)*2/3},s[1]],[n,o,r,l]=i,a=dl(i,!!e.extendLeft,!!e.extendRight),c=e.extendLeft||e.extendRight?dl(i):a;return ad(s,t,e,a,c,[[n,o],[l,r]])}function Fy(s,t,e){let[i,n,o]=s,r=Math.hypot(n.x-i.x,n.y-i.y);if(!o||r<1e-6)return[{t:"line",a:i,b:n,stroke:e.color,strokeWidth:e.width},...re(t,s)];let l=Math.atan2(n.y-i.y,n.x-i.x),a=Math.atan2(o.y-i.y,o.x-i.x),c={x:i.x+Math.cos(a)*r,y:i.y+Math.sin(a)*r},h=a-l;for(;h>Math.PI;)h-=2*Math.PI;for(;h<-Math.PI;)h+=2*Math.PI;let u=[];for(let p=0;p<=32;p++){let f=l+h*p/32;u.push({x:i.x+Math.cos(f)*r,y:i.y+Math.sin(f)*r})}let d=e.fillBackground===!1?0:Math.max(0,Math.min(1,(100-(e.transparency??80))/100));return[{t:"radialGradient",name:"sector",idPrefix:"sector-grad-",cx:i.x,cy:i.y,r,stops:[{offset:0,color:e.sectorColor1??"#2962ff",opacity:d},{offset:1,color:e.sectorColor2??"#9c27b0",opacity:d}]},{t:"polygon",pts:[i,...u],fillRef:"sector",stroke:"none"},{t:"line",a:i,b:n,stroke:e.color,strokeWidth:e.width},{t:"line",a:i,b:c,stroke:e.color,strokeWidth:e.width},{t:"polyline",pts:u,fill:"none",stroke:e.color,strokeWidth:e.width},...re(t,s)]}function Iy(s,t,e,i,n){let[o,r]=s,l=r.x-o.x,a=Z(n),c=[{t:"line",a:o,b:r,stroke:"#808080",strokeWidth:1,dash:"6 4"}];if(Math.abs(l)>=2)for(let h=o.x;l>0?h<=e+2:h>=-2;h+=l)c.push({t:"line",a:{x:h,y:0},b:{x:h,y:i},stroke:n.color,strokeWidth:n.width,dash:a});return c.push(...re(t,s)),c}function Py(s,t,e,i){let n=Ku(s[0],s[1],e),o=[];return n.length>=2&&o.push({t:"polyline",pts:n,fill:"none",stroke:i.color,strokeWidth:i.width,dash:Z(i)}),o.push(...re(t,s)),o}function By(s,t,e,i){let[n,o]=s,r=Math.abs(o.x-n.x),l=r/2,a=Z(i),c=Es(i),h=n.y,u=[];if(r>=2){let d=Math.min(n.x,o.x),p=Math.floor(-d/r)-1,f=Math.ceil((e-d)/r)+1;for(let b=p;b<=f;b++){let m=d+b*r;c.fillOpacity>0&&u.push({t:"path",d:`M ${m} ${h} A ${l} ${l} 0 0 1 ${m+r} ${h} Z`,fill:c.fill,fillOpacity:c.fillOpacity,stroke:"none",inert:!0}),u.push({t:"path",d:`M ${m} ${h} A ${l} ${l} 0 0 1 ${m+r} ${h}`,fill:"none",stroke:i.color,strokeWidth:i.width,dash:a})}}return u.push(...re(t,s)),u}var Kl={"xabcd-pattern":["X","A","B","C","D"],"cypher-pattern":["X","A","B","C","D"],"abcd-pattern":["A","B","C","D"],"head-and-shoulders":["","LS","","H","","RS",""],"triangle-pattern":["A","B","C","D"],"three-drives-pattern":["1","2","3","4","5","6","7"],"elliott-impulse":["0","1","2","3","4","5"],"elliott-correction":["0","A","B","C"],"elliott-triangle":["0","A","B","C","D","E"],"elliott-double-combo":["0","W","X","Y"],"elliott-triple-combo":["0","W","X","Y","X","Z"]},Ay=new Set(["polyline"]);function Ny(s,t,e,i){let n=[];if(i.showWave!==!1)n.push({t:"polyline",pts:t,fill:"none",stroke:"transparent",strokeWidth:Math.max(12,i.width)}),n.push({t:"polyline",pts:t,fill:"none",stroke:i.color,strokeWidth:i.width,dash:Z(i),join:"round",cap:"round"});else for(let o of t)n.push({t:"circle",cx:o.x,cy:o.y,r:12,fill:"transparent",stroke:"none"});for(let o of Dh(s,t,e))n.push({t:"rect",x:o.cx-o.radius,y:o.cy-o.radius,w:2*o.radius,h:2*o.radius,fill:"transparent",stroke:"none"}),o.deco==="circle"&&n.push({t:"circle",cx:o.cx,cy:o.cy,r:o.radius-.5,fill:"none",stroke:i.color,strokeWidth:1,inert:!0}),n.push({t:"text",x:o.cx,y:o.cy+.05*o.font,text:o.text,size:o.font,weight:o.bold?700:400,fill:i.color,anchor:"middle",baseline:"central",inert:!0});return e&&n.push({t:"anchors",pts:t}),n}function cd(s,t){let e=s[t-1]??s[t+1]??s[t],i=s[t+1]??s[t-1]??s[t];return s[t].y<=Math.min(e.y,i.y)?-8:16}function Nn(s,t,e,i,n){let o=i.length*n.fontSize*.62+8,r=n.fontSize+6,l=e<0?t+e-r:e>0?t+e:t-r/2;return{t:"group",inert:!0,items:[{t:"rect",x:s-o/2,y:l,w:o,h:r,rx:4,fill:n.bg},{t:"text",x:s,y:l+r/2+.5,text:i,size:n.fontSize,weight:n.bold?700:400,fontStyle:n.italic?"italic":"normal",fill:n.fg,anchor:"middle",baseline:"middle"}]}}function _e(s,t,e,i){let n=t-s;if(Math.abs(n)<1e-12)return"\u221E";let o=Math.pow(10,i);return $t(Math.round(Math.abs((e-t)/n)*o)/o)}function fl(s,t,e,i){return[{t:"hit",a:s,b:t,width:12},{t:"line",a:s,b:t,stroke:e,strokeWidth:i,dash:"2 3"}]}function Zi(s,t,e,i,n,o){return[...fl(s[t],s[e],o.bg,i),Nn((s[t].x+s[e].x)/2,(s[t].y+s[e].y)/2,0,n,o)]}var es=s=>({bg:s.color,fg:s.textColor??"#ffffff",fontSize:s.fontSize??12,bold:s.bold,italic:s.italic});function hd(s,t,e){let i=es(e),n=[];return s.forEach((o,r)=>{t[r]&&n.push(Nn(o.x,o.y,cd(s,r)<0?-5:5,t[r],i))}),n}var Is=s=>({t:"polyline",pts:s,fill:"none",stroke:"transparent",strokeWidth:12});function Oy(s,t,e,i){let n=es(i),o=s.points.map(l=>l.price),r=[Is(t),{t:"polyline",pts:t,fill:"none",stroke:i.color,strokeWidth:i.width,dash:Z(i),join:"round"}];return t.length>=3&&r.push(...Zi(t,0,2,i.width,_e(o[0],o[1],o[2],3),n)),t.length>=4&&r.push(...Zi(t,1,3,i.width,_e(o[1],o[2],o[3],3),n)),r.push(...hd(t,Kl[s.kind],i)),e&&r.push({t:"anchors",pts:t}),r}function Wy(s,t,e,i){let n=s.kind==="cypher-pattern",o=es(i),r=i.backgroundColor??i.color,l=i.fillBackground===!1?0:Lt(i),a=s.points.map(h=>h.price),c=[];if(l>0&&t.length>=3&&c.push({t:"polygon",pts:[t[0],t[1],t[2]],fill:r,fillOpacity:l,stroke:"none"}),l>0&&t.length>=5&&c.push({t:"polygon",pts:[t[2],t[3],t[4]],fill:r,fillOpacity:l,stroke:"none"}),c.push(Is(t),{t:"polyline",pts:t,fill:"none",stroke:i.color,strokeWidth:i.width,dash:Z(i),join:"round"}),t.length>=3&&c.push(...Zi(t,0,2,1,_e(a[0],a[1],a[2],3),o)),t.length>=4&&c.push(...Zi(t,1,3,1,n?_e(a[1],a[0],a[3],3):_e(a[1],a[2],a[3],3),o)),t.length>=5){let h=n?_e(a[0],a[2],a[4],3):_e(a[0],a[1],a[4],3);c.push(...fl(t[0],t[4],i.color,1),...fl(t[2],t[4],i.color,1),Nn((t[2].x+t[4].x)/2,(t[2].y+t[4].y)/2,0,_e(a[2],a[3],a[4],3),o),Nn((t[0].x+t[4].x)/2,(t[0].y+t[4].y)/2,0,h,o))}return c.push(...hd(t,Kl[s.kind],i)),e&&c.push({t:"anchors",pts:t}),c}function Dy(s,t,e,i){let n=es(i),o=s.points.map(l=>l.price),r=[Is(t),{t:"polyline",pts:t,fill:"none",stroke:i.color,strokeWidth:i.width,dash:Z(i),join:"round"}];return t.length>=4&&r.push(...Zi(t,1,3,i.width,_e(o[1],o[2],o[3],2),n)),t.length>=6&&r.push(...Zi(t,3,5,i.width,_e(o[3],o[4],o[5],2),n)),e&&r.push({t:"anchors",pts:t}),r}function bi(s,t,e,i){let n=i.fontSize/3,o=Je(e,i.fontSize,!!i.bold,!!i.italic)+2*n,r=i.fontSize+2*n,l=t?s.y-5-r:s.y+5;return{t:"group",inert:!0,items:[{t:"rect",x:s.x-o/2,y:l,w:o,h:r,rx:4,fill:i.bg},{t:"text",x:s.x,y:l+r/2,text:e,size:i.fontSize,weight:i.bold?700:400,fontStyle:i.italic?"italic":"normal",fill:i.fg,anchor:"middle",baseline:"central"}]}}function qy(s,t,e){let[i,n,o,r]=s,l=es(e),a=null;if(Math.abs(o.x-i.x)>=1&&Math.abs(r.x-n.x)>=1){let h=(o.y-i.y)/(o.x-i.x),u=(r.y-n.y)/(r.x-n.x);if(Math.abs(h-u)>=1e-6){let d=Math.min(i.x,n.x,o.x,r.x),p={x:d,y:i.y+(d-i.x)*h},f={x:d,y:n.y+(d-n.x)*u},b=(n.y-i.y+(i.x*h-n.x*u))/(h-u);b<d&&(d=Math.max(i.x,n.x,o.x,r.x),p={x:d,y:i.y+(d-i.x)*h},f={x:d,y:n.y+(d-n.x)*u}),a=[p,f,{x:b,y:i.y+(b-i.x)*h}]}}let c=[Is(s)];return a&&c.push({t:"polygon",pts:a,fill:e.fillBackground===!1?"none":e.backgroundColor??e.color,fillOpacity:Lt({...e,transparency:e.transparency??85}),stroke:e.color,strokeWidth:e.width,dash:Z({...e,lineStyle:"dotted"}),inert:!0}),c.push({t:"polyline",pts:s,fill:"none",stroke:e.color,strokeWidth:e.width,join:"round"},bi(i,n.y>i.y,"A",l),bi(n,n.y<i.y,"B",l),bi(o,o.y<n.y,"C",l),bi(r,r.y<o.y,"D",l)),t&&c.push({t:"anchors",pts:s}),c}function yh(s,t,e,i){let n={x:t.x-s.x,y:t.y-s.y},o={x:i.x-e.x,y:i.y-e.y},r=n.x*o.y-n.y*o.x;if(Math.abs(r)<1e-9)return null;let l=((e.x-s.x)*n.y-(e.y-s.y)*n.x)/r;return l<0||l>1?null:{x:e.x+o.x*l,y:e.y+o.y*l}}function Vy(s,t,e,i=null){let n=Lt({...e,transparency:e.transparency??85}),o=e.backgroundColor??e.color,[r,l,a,c,h,u,d]=s,p=yh(a,h,r,l),f=yh(a,h,u,d),b=(v,x)=>({x:v.x+(x.x-v.x)*10,y:v.y+(x.y-v.y)*10}),m=es(e),y=(v,x,w)=>({t:"polygon",pts:[v,x,w],fill:o,fillOpacity:n,stroke:"none",inert:!0}),g=[Is(s)];return e.fillBackground!==!1&&(g.push(y(a,c,h)),p&&g.push(y(p,l,a)),f&&g.push(y(h,u,f))),g.push({t:"line",a:p??b(h,a),b:f??b(a,h),stroke:e.color,strokeWidth:e.width,dash:Z({...e,lineStyle:"dotted"}),inert:!0},{t:"polyline",pts:s,fill:"none",stroke:e.color,strokeWidth:e.width,dash:Z(e),join:"round"},bi(l,l.y<r.y,vt(i,{id:"caption",text:"Left Shoulder"}),m),bi(c,c.y<a.y,vt(i,{id:"caption",text:"Head"}),m),bi(u,u.y<h.y,vt(i,{id:"caption",text:"Right Shoulder"}),m)),t&&g.push({t:"anchors",pts:s}),g}function jy(s,t=5){if(s.length<2)return s;let e=Math.max(1,t),i=[s[0]];for(let o=1;o<s.length;o++){let r=s[o].x-s[o-1].x,l=s[o].y-s[o-1].y,a=Math.hypot(r,l),c=Math.min(5,Math.floor(a/e));for(let h=0;h<c-1;h++)i.push({x:s[o-1].x+r/c*h,y:s[o-1].y+l/c*h});i.push(s[o])}let n=new Array(i.length);for(let o=0;o<i.length;o++){let r=0,l=0;for(let a=0;a<e;a++){let c=i[Math.max(o-a,0)],h=i[Math.min(o+a,i.length-1)];r+=c.x+h.x,l+=c.y+h.y}n[o]={x:r*.5/e,y:l*.5/e}}return n.push(i[i.length-1]),n}function Hy(s,t,e,i,n=null){if(s.kind==="triangle-pattern"&&t.length>=4)return qy(t,e,i);if(s.kind==="head-and-shoulders"&&t.length>=7)return Vy(t,e,i,n);if(s.kind==="abcd-pattern"&&t.length>=2)return Oy(s,t,e,i);if((s.kind==="xabcd-pattern"||s.kind==="cypher-pattern")&&t.length>=2)return Wy(s,t,e,i);if(s.kind==="three-drives-pattern"&&t.length>=2)return Dy(s,t,e,i);if(s.kind.startsWith("elliott-"))return Ny(s,t,e,i);let o=Kl[s.kind],r=Ay.has(s.kind)&&s.closed===!0,l=s.kind==="highlighter",a=s.kind==="brush"||l,c=i.width,h=a?jy(t):t,u=a?void 0:Z(i),d=a&&t.length>1?[t[0],t[t.length-1]]:t,p=[];if(r){let f=i.backgroundColor??i.color,b=i.fillBackground!==void 0?Lt(i):.08;p.push({t:"polygon",pts:h,fill:f,fillOpacity:b,stroke:"transparent",strokeWidth:12},{t:"polygon",pts:h,fill:f,fillOpacity:b,stroke:i.color,strokeWidth:i.width,dash:u,join:"round"})}else{s.kind==="brush"&&i.fillBackground===!0&&p.push({t:"polygon",pts:h,fill:i.backgroundColor??i.color,fillOpacity:Lt(i),stroke:"none",inert:!0}),p.push({t:"polyline",pts:h,fill:"none",stroke:"transparent",strokeWidth:Math.max(12,c)},{t:"polyline",pts:h,fill:"none",stroke:i.color,strokeWidth:c,strokeOpacity:l?.2:1,dash:u,join:"round",cap:"round"});let f=(m,y)=>{let g=Math.hypot(y.x-m.x,y.y-m.y),v=(i.lineStyle??"solid")==="solid"&&g>=1?{x:m.x+(y.x-m.x)*(g+i.width/2)/g,y:m.y+(y.y-m.y)*(g+i.width/2)/g}:y;return{t:"path",d:Yn(m,v,i.width),fill:"none",stroke:i.color,strokeWidth:i.width,dash:u,join:"round",cap:"round",inert:!0}},b=s.kind==="path"||s.kind==="brush";b&&h.length>1&&(i.leftEnd??0)===1&&p.push(f(h[1],h[0])),b&&h.length>1&&(i.rightEnd??(s.kind==="path"?1:0))===1&&p.push(f(h[h.length-2],h[h.length-1]))}return o&&t.forEach((f,b)=>{p.push({t:"text",x:f.x,y:f.y+cd(t,b),text:o[b]??String(b+1),size:11,fill:i.color,anchor:"middle"})}),e&&p.push({t:"anchors",pts:d}),p}function Ky(s){return s<92?18:Math.min(Math.max(s*.25,18),106,s*.9)}function Qy(s,t,e){let[i,n]=s,o=Math.hypot(n.x-i.x,n.y-i.y),r=e.fontSize??16,l=(R,P,O)=>e.text?[{t:"text",x:R,y:P,text:e.text,anchor:O,size:r,weight:e.bold!==!1?700:400,fontStyle:e.italic?"italic":"normal",fill:e.textColor??e.color,inert:!0}]:[];if(o<1){let R=[{t:"circle",cx:n.x,cy:n.y,r:9,fill:e.color},...l(n.x+12,n.y+r*.35,"start")];return t&&R.push({t:"anchors",pts:[n]}),R}let a=i;if(o<22){let R={x:(n.x-i.x)/o,y:(n.y-i.y)/o};a={x:n.x-R.x*22,y:n.y-R.y*22}}let c=n.x-a.x,h=n.y-a.y,u=Math.hypot(c,h),d=c/u,p=h/u,f=-p,b=d,m=Ky(u),y=u>=35?.1:0,g=[{x:0,y:0},{x:u-m+m*y,y:1.22*m/4},{x:u-m,y:1.22*m/2},{x:u,y:0}],v=(R,P)=>({x:a.x+d*R.x+f*R.y*P,y:a.y+p*R.x+b*R.y*P}),x=[...g.map(R=>v(R,1)),...g.slice(0,g.length-1).reverse().map(R=>v(R,-1))],w=Math.min(5,Math.max(2,Math.round(.02*u))),M=Math.atan2(c,h),_=i.x,C=i.y,L="middle";M>-Math.PI/4&&M<Math.PI/4?C-=8:M>3*Math.PI/4||M<-3*Math.PI/4?C+=8+r:M<0?(_+=10,L="start",C+=r*.35):(_-=10,L="end",C+=r*.35);let I=[{t:"hit",a,b:n,width:Math.max(12,1.22*m/2)},{t:"polygon",pts:x,fill:e.color,stroke:e.color,strokeWidth:w,join:"round",cap:"round"},...l(_,C,L)];return t&&I.push({t:"anchors",pts:s}),I}function Uy(s,t){let e=t==="up"?1:-1,i=e*12,n=e*10,o=19.5/2,r=5;return`M ${s.x} ${s.y} L ${s.x+o} ${s.y+i} L ${s.x+r} ${s.y+i} L ${s.x+r} ${s.y+i+n} L ${s.x-r} ${s.y+i+n} L ${s.x-r} ${s.y+i} L ${s.x-o} ${s.y+i} Z`}function gh(s,t,e,i,n){let o=t[0],r=gu(s,o),l=i.fontSize??14,a=[{t:"path",d:Uy(o,n),fill:i.color}];return r&&(a.push({t:"rect",x:r.left,y:r.top,w:r.width,h:r.height,fill:"transparent"}),r.lines.forEach((c,h)=>{a.push({t:"text",x:o.x,y:r.top+r.pad+h*r.lineH,text:c,anchor:"middle",baseline:"hanging",size:l,weight:i.bold?700:400,fontStyle:i.italic?"italic":"normal",fill:i.textColor??i.color,inert:!0,pre:!0})})),e&&a.push({t:"anchors",pts:[o]}),a}var vh=22,Ln=17,tl=12,Yy=5;function Gy(s,t,e){let i=s[0],n=i.y-vh,o=i.x,r=[{x:o,y:n},{x:o+Ln,y:n},{x:o+Ln-Yy,y:n+tl/2},{x:o+Ln,y:n+tl},{x:o,y:n+tl}],l=[{t:"rect",x:o-6,y:n-6,w:Ln+12,h:vh+12,fill:"transparent"},{t:"line",a:{x:o,y:n},b:{x:o,y:i.y},stroke:e.color,strokeWidth:Math.max(2,e.width+1),cap:"round"},{t:"polygon",pts:r,fill:e.color,stroke:e.color,strokeWidth:1,join:"round"}];return t&&l.push({t:"anchors",pts:[i]}),l}function Jy(s,t,e,i,n){let o=t[0],r=Pu(s.points[0].price,n),l=i.fontSize??14,a=Bu(r,o,l),c=100-(i.transparency??0),h=i.borderColor??i.color,u=[{t:"path",d:jb(a),fill:Ae(oe(i.backgroundColor??i.color).hex,c),stroke:h,strokeWidth:2,join:"round"},{t:"text",x:a.x+10,y:a.y+a.h/2+Math.floor(.35*l),text:r,size:l,weight:"bold",fill:i.textColor??"#ffffff",pre:!0},{t:"circle",cx:o.x,cy:o.y,r:2.5,fill:Ae(oe(h).hex,c),stroke:"#0f0f0f",strokeWidth:1}];return e&&u.push({t:"anchors",pts:[o]}),u}var Zy=28;function Xy(s,t,e){let[i]=t,n=s.style.fontSize??Zy,o=n/2,r=[];return e&&r.push({t:"rect",x:i.x-o-2,y:i.y-o-2,w:n+4,h:n+4,fill:"none",stroke:"#2962ff",strokeWidth:1,dash:"3 3",rx:3}),r.push({t:"glyph",x:i.x-o,y:i.y-o,size:n,glyph:s.glyph??"",color:s.style.color}),[{t:"group",items:r}]}var tg="#089981",eg="#f23645";function ig(s,t){let e=[];for(let i of s){let n=i.up?tg:eg,o=Math.min(i.openY,i.closeY),r=Math.max(1,Math.abs(i.closeY-i.openY));e.push({t:"line",a:{x:i.x,y:i.highY},b:{x:i.x,y:i.lowY},stroke:n,strokeWidth:1},{t:"rect",x:i.x-t/2,y:o,w:t,h:r,fill:n})}return e}function sg(s,t,e,i,n){if(s.kind!=="bar-pattern")return[];let[o,r]=t,l=yu(s,t,n),a=e?[{t:"anchors",pts:t}]:[];if(!l){let u={stroke:"#808080",strokeWidth:1,inert:!0};return[{t:"line",a:{x:o.x,y:0},b:{x:o.x,y:99999},...u},{t:"line",a:{x:r.x,y:0},b:{x:r.x,y:99999},...u},{t:"line",a:o,b:r,...u},...a]}let c=i.color,h=le(i);return l.lineMode?[{t:"polyline",pts:l.line,fill:"none",stroke:"transparent",strokeWidth:h*2},{t:"polyline",pts:l.line,fill:"none",stroke:c,strokeOpacity:.9,strokeWidth:2,inert:!0},...a]:[...l.bars.map(u=>({t:"rect",x:u.x-1-h,y:u.top-h,w:2+2*h,h:u.bottom-u.top+2*h,fill:"transparent"})),{t:"group",inert:!0,items:l.bars.map(u=>({t:"rect",x:u.x-1,y:u.top,w:2,h:Math.max(1,u.bottom-u.top),fill:c,fillOpacity:.9,stroke:c,strokeWidth:1}))},...a]}function xh(s){let t=s>>>0;return()=>{t+=1831565813;let e=Math.imul(t^t>>>15,1|t);return e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}}var wh=14;function ng(s,t,e,i,n){if(s.kind!=="ghost-feed")return[];if(s.ghost&&n&&s.points.length>=2){let M=s.ghost.amplitude,_=Math.max(0,Math.min(1,(i.variance??50)/100)),C=[],L=8,I=!1;for(let R=0;R<s.points.length-1;R++){let P=n.timeToBarIndex(s.points[R].time),O=n.timeToBarIndex(s.points[R+1].time);if(P==null||O==null||P===O)continue;I=!0;let E=t[R].x<=t[R+1].x,j=n.priceToY(E?s.points[R].price:s.points[R+1].price),B=n.priceToY(E?s.points[R+1].price:s.points[R].price);if(j==null||B==null)continue;let z=Math.min(P,O),$=Math.abs(O-P)-(R===0?0:1),D=$>1?(B-j)/($-1):0;for(let G=0;G<$;G++){let K=n.barIndexToTime(z+G),tt=K==null?null:n.timeToX(K);if(tt==null)continue;if(G>0){let ue=n.barIndexToTime(z+G-1),ze=ue==null?null:n.timeToX(ue);ze!=null&&(L=Math.abs(tt-ze)||L)}let ct=n.yToPrice(j+G*D);if(ct==null)continue;let ce=xh((s.ghost.seed^Math.imul(R,2654435769)^Math.imul(G,2654435761))>>>0),he=M*(1-2*ce())*_,At=Math.max(1e-9,M*(1+(.5-ce())*_)),Dt=he-At/2,nt=Dt+ce()*At,Qt=Dt+ce()*At,kt=n.priceToY(ct+nt),Nt=n.priceToY(ct+Dt+At),ye=n.priceToY(ct+Dt),ge=n.priceToY(ct+Qt);kt==null||Nt==null||ye==null||ge==null||C.push({x:tt,openY:kt,highY:Nt,lowY:ye,closeY:ge,up:Qt>=nt})}}if(I){let R=Math.floor(.3*L),P=i.ghostCandle??Nf,O=n.priceToY(s.points[0].price),E=n.priceToY(s.points[0].price+M),j=O!=null&&E!=null?Math.abs(E-O):10,B=[];for(let $ of C)P.drawWick&&B.push({t:"line",a:{x:$.x,y:$.highY},b:{x:$.x,y:$.lowY},stroke:P.wickColor,strokeWidth:1}),B.push({t:"rect",x:Math.round($.x)-R-.5,y:Math.min($.openY,$.closeY),w:2*R+1,h:Math.max(1,Math.abs($.closeY-$.openY)),fill:$.up?P.upColor:P.downColor,stroke:P.drawBorder?$.up?P.borderUpColor:P.borderDownColor:"none",strokeWidth:1});let z=[{t:"polyline",pts:t,fill:"none",stroke:"transparent",strokeWidth:Math.max(12,j*2)},{t:"polyline",pts:t,fill:"none",stroke:"#808080",strokeWidth:1,inert:!0},{t:"group",inert:!0,opacity:1-(i.transparency??50)/100,items:B}];return e&&z.push({t:"anchors",pts:t}),z}}let[o,r]=t,l=Math.min(o.x,r.x),a=Math.max(o.x,r.x),c=Math.min(o.y,r.y),h=Math.max(o.y,r.y),u=a-l,d=h-c,p=Math.round((s.points[0].price+s.points[1].price)*1e3)^((ht(s.points[0].time)??0)|0),f=xh(p),b=u/wh,m=Math.max(1,b*.6),y=d*.06,g=d*.12,v=c+d/2,x=[];for(let M=0;M<wh;M++){let _=v,C=(f()-.5)*2*g,L=_+C;L=Math.max(c+y,Math.min(h-y,L));let I=Math.min(_,L)-f()*y,R=Math.max(_,L)+f()*y;x.push({x:l+b*(M+.5),openY:_,highY:I,lowY:R,closeY:L,up:L<=_}),v=L}let w=[{t:"rect",x:l,y:c,w:u,h:d,fill:i.color,fillOpacity:.04,stroke:i.color,strokeWidth:i.width,dash:"4 3"},{t:"line",a:{x:l,y:c+d/2},b:{x:a,y:c+d/2},stroke:i.color,strokeWidth:1,strokeOpacity:.4,dash:"2 3",inert:!0},{t:"group",inert:!0,items:ig(x,m)}];if(e)for(let M of Jt(o,r))w.push({t:"circle",cx:M.x,cy:M.y,r:6,fill:"#fff",stroke:i.color,strokeWidth:1.5,cursor:"nwse-resize"});return w}var og="#2e2e2e",rg={dx:0,dy:1,blur:4,color:"rgba(0,0,0,0.4)"};function lg(s,t,e,i){let n=e/2,o=10+n,r=Math.min(s.y,t.y),l=Math.max(s.y,t.y),a;if(s.y>t.y){a=r-o;let c=n-a;if(c>0){let h=l+o;h+n<=i?a=h:a+=c}}else{a=l+o;let c=a+n-i;if(c>0){let h=r-o;h-n>=0?a=h:a-=c}}return a}function Ql(s,t,e,i,n){let o=h=>h!==!1,r=[],l=(h,u)=>r.push(vt(e,{id:"stats-row",text:h,row:r.length,parts:u})),[a,c]=s.points;if(!a||!c)return r;if(i){let h=a.price,u=c.price,d=u-h,p=e?.pipSize()??.01,f=Math.max(0,Math.min(8,Math.round(-Math.log10(p)))),b=o(t.showPriceRange),m=o(t.showPercentPriceRange),y=o(t.showPipsPriceRange),g="",v=h!==0?100*d/Math.abs(h):null;if(b&&(g+=Ji(d,f)),m){let w=v??0;b&&(g+=" ("),g+=Xi(Math.round(w*100)/100,2),b&&(g+=")")}let x=Math.round(d/p);if(y&&(b?g+=m?" ":", ":m&&(g+=", "),g+=Ji(x,0)),g){let w=Ce(e,{id:"price-range",text:g,change:d,percent:v,pips:x,digits:f,price0:h,price1:u});l(w.text,[w])}}if(n){let h=o(t.showBarsRange),u=o(t.showDateTimeRange),d=o(t.showVolume),p=ht(a.time),f=ht(c.time),b=e?.timeToBarIndex(a.time)??null,m=e?.timeToBarIndex(c.time)??null,y=[];if(h&&b!=null&&m!=null){let g=m-b,v=`${$t(g)} bars`;y.push({kind:"bars",part:Ce(e,{id:"bars-range",text:v,bars:g})})}if(u&&p!=null&&f!=null){let g=f-p,v=Ol(g);y.push({kind:"span",part:Ce(e,{id:"time-span",text:v,seconds:g})})}if(y.length){let g=y.map(v=>v.part);if(y.every(v=>v.part.text===""))l("",g);else{let v="";for(let x of y)x.part.text&&(x.kind==="bars"?v+=x.part.text:v+=(v?", ":"")+x.part.text);v&&l(v,g)}}if(d&&e&&p!=null&&f!=null){let g=Hn(e.bars(),Math.min(p,f),Math.max(p,f)),v=0,x=!1;for(let w of g)w.volume!=null&&(v+=w.volume,x=!0);if(x){let w=`Vol ${Vm(v)}`,M=Ce(e,{id:"volume",text:w,volume:v});l(M.text,[M])}}}return r}function ag(s,t,e,i,n,o){if(!n.length)return[];let r=o.fontSize??12,l=r*.4+r/3,a=r*.2+r/3,c=n.map(f=>se(f,r)),h=(c.length?Math.max(...c):0)+l*2,u=r*n.length+8*Math.max(0,n.length-1)+a*2,d=lg(t,e,u,i),p=[];return o.fillLabelBackground!==!1&&p.push({t:"rect",x:s-h/2,y:d-u/2,w:h,h:u,rx:4,fill:o.labelBackgroundColor??og,shadow:rg}),n.forEach((f,b)=>{p.push({t:"text",x:s,y:d-u/2+a+b*(r+8)+r/2,text:f,size:r,fill:o.textColor??"#ffffff",anchor:"middle",baseline:"central"})}),[{t:"group",inert:!0,items:p}]}function ud(s,t,e){let i=e.text??"";if(i==="")return null;let n=e.customTextSize??12,o=i.split(`
`),r=Math.ceil(n),l=Math.round((s.y+t.y)/2);return{x:(s.x+t.x)/2,cy:l,top:l-o.length*r/2,lines:o,lineH:r,fs:n}}function cg(s,t,e){let i=ud(s,t,e);if(!i||!Fs(i.lines))return{items:[],clip:void 0};let n=i.fs/3,o=Yu({x:i.x,y:i.cy},0,i.lines,i.fs,i.lineH,n,n,"middle","center",!!e.customTextBold,!!e.customTextItalic);return o.length?{items:[{t:"clip",name:"text",polys:[o]}],clip:"text"}:{items:[],clip:void 0}}function hg(s,t,e){let i=ud(s,t,e);return i?i.lines.map((n,o)=>({t:"text",x:i.x,y:i.top+o*i.lineH,text:n,anchor:"middle",baseline:"hanging",size:i.fs,weight:e.customTextBold?700:400,fontStyle:e.customTextItalic?"italic":"normal",fill:e.customTextColor??"#2962ff",inert:!0,pre:!0})):[]}function ug(s){return s.fillBackground===!1?0:Math.max(0,Math.min(1,(100-(s.transparency??85))/100))}function Ul(s,t,e,i,n){let o=ug(n);return{t:"rect",x:s,y:t,w:e,h:i,fill:o>0?n.backgroundColor??n.color:"transparent",fillOpacity:o>0?o:1}}var Ye=(s,t,e)=>({t:"line",a:s,b:t,stroke:e.color,strokeWidth:e.width,cap:"round"}),On=(s,t,e)=>({t:"path",d:Yn(s,t,e.width),fill:"none",stroke:e.color,strokeWidth:e.width,cap:"round",join:"round"});function Yl(s,t,e,i,n,o,r,l,a){let c=cg(e,i,l),h=[...c.items,...s,{t:"group",clip:c.clip,items:t},...ag((e.x+i.x)/2,e,i,r,a,l),...hg(n[0],n[1],l)];return o&&h.push({t:"anchors",pts:n}),h}function dg(s,t,e,i,n,o,r){if(s.kind!=="price-range")return[];let[l,a]=t,c=o.extendLeft?0:Math.min(l.x,a.x),h=o.extendRight?i:Math.max(l.x,a.x),u=Math.round((l.x+a.x)/2),d=Ql(s,o,r,!0,!1),p=[Ye({x:u,y:l.y},{x:u,y:a.y},o)];Math.abs(a.y-l.y)>=15*o.width&&p.push(On({x:u,y:l.y},{x:u,y:a.y},o));let f=[Ul(c,Math.min(l.y,a.y),Math.max(1,h-c),Math.abs(a.y-l.y),o),Ye({x:c,y:l.y},{x:h,y:l.y},o),Ye({x:c,y:a.y},{x:h,y:a.y},o)];return Yl(f,p,l,a,t,e,n,o,d)}function pg(s,t,e,i,n,o){if(s.kind!=="date-range")return[];let[r,l]=t,a=n.extendTop?0:Math.min(r.y,l.y),c=n.extendBottom?i:Math.max(r.y,l.y),h=Math.round((r.y+l.y)/2),u=Ql(s,n,o,!1,!0),d=[Ye({x:r.x,y:h},{x:l.x,y:h},n)];Math.abs(l.x-r.x)>=15*n.width&&d.push(On({x:r.x,y:h},{x:l.x,y:h},n));let p=[Ul(Math.min(r.x,l.x),a,Math.max(1,Math.abs(l.x-r.x)),Math.max(1,c-a),n),Ye({x:r.x,y:a},{x:r.x,y:c},n),Ye({x:l.x,y:a},{x:l.x,y:c},n)];return Yl(p,d,r,l,t,e,i,n,u)}function fg(s,t,e,i,n,o){if(s.kind!=="date-and-price-range")return[];let[r,l]=t,a=Math.round((r.y+l.y)/2),c=Math.round((r.x+l.x)/2),h=Ql(s,n,o,!0,!0),u=n.drawBorder?n.borderWidth??1:0,d=u/2,p=r.x+Math.sign(l.x-r.x)*d,f=l.x+Math.sign(r.x-l.x)*d,b=r.y+Math.sign(l.y-r.y)*d,m=l.y+Math.sign(r.y-l.y)*d,y=[Ul(Math.min(r.x,l.x),Math.min(r.y,l.y),Math.max(1,Math.abs(l.x-r.x)),Math.max(1,Math.abs(l.y-r.y)),n)];u>0&&y.push({t:"rect",x:Math.min(r.x,l.x),y:Math.min(r.y,l.y),w:Math.abs(l.x-r.x),h:Math.abs(l.y-r.y),fill:"none",stroke:n.borderColor??n.color,strokeWidth:u});let g=[Ye({x:p,y:a},{x:f,y:a},n),Ye({x:c,y:b},{x:c,y:m},n)];return Math.abs(l.x-r.x)>=25*n.width&&g.push(On({x:p,y:a},{x:f,y:a},n)),Math.abs(l.y-r.y)>=25*n.width&&g.push(On({x:c,y:b},{x:c,y:m},n)),Yl(y,g,r,l,t,e,i,n,h)}function bg(s,t,e,i,n,o){let r=n.regressionLines??Wh,l=lu(s,o,i);if(!l){let d=[{t:"line",a:t[0],b:t[1],stroke:r.base.color,strokeWidth:r.base.width,dash:Z({...n,lineStyle:r.base.style}),cap:"round"}];return e&&d.push({t:"anchors",pts:t}),d}let a=[{seg:l.lower,st:r.down},{seg:l.center,st:r.base},{seg:l.upper,st:r.up}].filter(d=>!!d.seg&&d.st.visible),c=Lt(n),h=[];c>0&&a.slice(1).forEach((d,p)=>{let f=a[p].seg;h.push({t:"polygon",pts:[f[0],f[1],d.seg[1],d.seg[0]],fill:d.st.color,fillOpacity:c,stroke:"none",inert:!0})});for(let d of a)h.push({t:"hit",a:d.seg[0],b:d.seg[1],width:12},{t:"line",a:d.seg[0],b:d.seg[1],stroke:d.st.color,strokeWidth:d.st.width,dash:Z({...n,lineStyle:d.st.style}),cap:"round"});let u=l.lower;if(n.showPearsons!==!1&&u){let d=vt(o,{id:"pearson",text:$t(l.pearsons),r:l.pearsons});h.push({t:"text",x:u[0].x,y:u[0].y+4,text:d,anchor:"middle",baseline:"hanging",size:12,fill:r.down.color,inert:!0})}return e&&h.push({t:"anchors",pts:l.anchors}),h}function mg(s,t,e,i,n,o){let r=Z(n),l=hu(s,o),a=[{t:"circle",cx:t[0].x,cy:t[0].y,r:12,fill:"transparent"}];if(e&&a.push({t:"anchors",pts:t}),l.line.length<2){let u={x:i,y:t[0].y};return[{t:"hit",a:t[0],b:u,width:12},{t:"line",a:t[0],b:u,stroke:n.color,strokeWidth:n.width,dash:r},...a]}let c=[],h=(u,d,p,f)=>[{t:"polyline",pts:u,fill:"none",stroke:"transparent",strokeWidth:12,join:"round"},{t:"polyline",pts:u,fill:"none",stroke:d,strokeWidth:p,dash:f,join:"round"}];for(let u of l.bands)if(!(u.upper.length<2||u.lower.length<2)){n.fillBackground!==!1&&u.index===0&&c.push({t:"polygon",pts:[...u.upper,...u.lower.slice().reverse()],fill:n.backgroundColor??"#4caf50",fillOpacity:Lt({...n,transparency:n.transparency??95}),stroke:"none",inert:!0});for(let[d,p]of[["upper",u.upper],["lower",u.lower]]){let f=ll(n,u.index,d);f.visible&&c.push(...h(p,f.color,f.width))}}return c.push(...h(l.line,n.color,n.width,r),...a),c}var kh=s=>s==="dashed"?"6 4":s==="dotted"?"2 3":void 0;function yg(s){return Kh(s,gg)}function gg(s){let t=Math.abs(s),e=(i,n)=>`${(s<0?-i:i).toFixed(i>=100?0:i>=10?1:2)}${n}`;return t>=1e9?e(t/1e9,"B"):t>=1e6?e(t/1e6,"M"):t>=1e3?e(t/1e3,"K"):String(Math.round(s))}function dd(s,t,e){let i=Rl(e.kind,e.style),{left:n,right:o,top:r,bottom:l,vp:a}=s,c=Math.max(1,o-n),h=Math.max(0,Math.min(100,i.percentWidth))/100*c,u=i.placement==="right",d=b=>{let m=t.priceToY(a.lo+(b+1)*a.step)??r,y=t.priceToY(a.lo+b*a.step)??l;return{y:Math.min(m,y),h:Math.abs(y-m)}},p=[];if(i.visible){let b=i.volume==="delta"?a.maxDelta:a.maxTotal,m=11;a.rows.forEach((y,g)=>{let v=d(g),x=g>=a.vaFrom&&g<=a.vaTo,w=x?i.vaUpColor:i.upColor,M=x?i.vaDownColor:i.downColor,_=Math.max(1,v.h-1),C=R=>b>0?R/b*h:0,L=i.volume==="total"?[{w:C(y.up+y.down),color:w}]:i.volume==="delta"?[{w:C(Math.abs(y.up-y.down)),color:y.up>=y.down?w:M}]:[{w:C(y.up),color:w},{w:C(y.down),color:M}],I=0;for(let R of L){let P=u?o-I-R.w:n+I;p.push({t:"rect",x:P,y:v.y,w:R.w,h:_,fill:R.color}),I+=R.w}if(i.showValues&&v.h>=m-2){let R=i.volume==="delta"?y.up-y.down:y.up+y.down,P=yg(R),O=vt(t,{id:"volume",text:P,volume:R});p.push({t:"text",x:u?o-I-4:n+I+4,y:v.y+v.h/2,text:O,size:m,fill:i.valuesColor,anchor:u?"end":"start",baseline:"central"})}})}let f=(b,m)=>{let y=t.priceToY(b);y!=null&&p.push({t:"line",a:{x:n,y},b:{x:o,y},stroke:m.color,strokeWidth:m.width,dash:kh(m.style)})};if(i.vah.visible&&f(a.lo+(a.vaTo+1)*a.step,i.vah),i.val.visible&&f(a.lo+a.vaFrom*a.step,i.val),i.poc.visible&&f(a.lo+(a.poc+.5)*a.step,i.poc),a.developing){let b=(m,y)=>{if(!y.visible)return;let g=[];for(let v of a.developing){let x=t.timeToX(v.time),w=t.priceToY(m(v));x==null||w==null||(g.length&&g.push({x,y:g[g.length-1].y}),g.push({x,y:w}))}g.length>1&&p.push({t:"polyline",pts:g,fill:"none",stroke:y.color,strokeWidth:y.width,dash:kh(y.style)})};b(m=>m.poc,i.developingPoc),b(m=>m.vah,i.developingVah),b(m=>m.val,i.developingVal)}return[{t:"rect",x:n,y:r,w:c,h:Math.max(1,l-r),fill:i.boxColor},{t:"group",inert:!0,items:p}]}function vg(s,t,e,i){let n=bu(s,t,i),o=n&&i?dd(n,i,s):[];return e&&o.push({t:"anchors",pts:t}),o}function xg(s,t,e,i){let n=fu(s,t,i),o=n&&i?dd(n,i,s):[];return e&&o.push({t:"anchors",pts:[t[0]]}),o}var Mh=new Map;function wg(s,t){let e=Mh.get(t);e||(e=new Intl.DateTimeFormat("en-US",{timeZone:t,year:"numeric",month:"numeric",day:"numeric",weekday:"short",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}),Mh.set(t,e));let i=e.formatToParts(new Date(s*1e3)),n=o=>{var r;return((r=i.find(l=>l.type===o))==null?void 0:r.value)??""};return{y:Number(n("year")),m:Number(n("month")),d:Number(n("day")),wd:n("weekday"),hh:n("hour"),mi:n("minute"),ss:n("second")}}var el=(s,t)=>String(s).padStart(t,"0");function kg(s,t){let e=wg(s,t);return{date:`${el(e.y,4)}-${el(e.m,2)}-${el(e.d,2)}`,time:`${e.hh}:${e.mi}`}}var Rn={href:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAQAAABKmM6bAAAAZ0lEQVR4Xl2OsQmAMBRErwgSsHAJV3GHgEVKl3ADixSClViKYPkHfEI+Wsg1j8dxnCQCiQ1jJRFcFIybHsNYCCJXvCSsJonzp/YXbiKzs7d8pavyEBP2yQEji5YV+1KIkmjI/ouRID31wXKLSuZPUAAAAABJRU5ErkJggg==",w:9,h:9},Mg={href:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAsAAAAKCAQAAADI+WwIAAAAb0lEQVQIHWXAMQpBAQAG4L9eKQdQSr3JpFzC5CoOoJzBSUzK+iallNWkrG99pUymDxHw5Z+RdX4ZOpnmm57aXiuWunnScXAxTGLhqMyNth1muVNq1AYKK2wVeTBGo8JZP2/mgEk+KWxQ5ZfSUS8vV97kThm/FD/aAAAAAElFTkSuQmCC",w:11,h:10},Sg={href:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAQAAABKmM6bAAAARElEQVR4AWMgHvy/9//5f34gzQZiQYSeAyEPkOYE0iAhMJOTAc4ixXjR/13/r/7////h/zn/pSFCT/43/lcHS6X9fwgANMArS3ikrioAAAAASUVORK5CYII=",w:9,h:9};function il(s,t,e,i,n,o,r,l){let a=r.fontSize??12,c=4,h=a/3,u=Math.max(...n.map(f=>se(f,a)))+c*2,d=a*n.length+h*2,p=e==="bottom"?t-i-d:e==="top"?t+i:t-d/2+i;return{t:"group",inert:!0,items:[{t:"rect",x:s-u/2,y:p,w:u,h:d,rx:4,fill:o,stroke:l??"none",strokeWidth:l?1:0},...n.map((f,b)=>({t:"text",x:s,y:p+h+b*a+a/2,text:f,anchor:"middle",baseline:"central",size:a,fill:r.textColor??"#ffffff"}))]}}function Sh(s,t,e,i,n,o){let r=$l(s,t,o);if(!r)return[];let[l,a]=t,c=s.points[0].price,h=Math.min(l.x,a.x),u=Math.max(l.x,a.x),d=Math.max(8,u-h),p=(h+u)/2,f=oe(n.stopColor??"#f23645").hex,b=oe(n.targetColor??"#089981").hex,m=n.stopTransparency??80,y=n.targetTransparency??80,g=Ae(b,100-y),v=Ae(f,100-m),{yStop:x,yTarget:w,stop:M,profit:_}=r,C=n.accountSize??1e3,{qty:L,shown:I}=eb(n,c,M),R=Ut=>parseFloat(Ut.toFixed(2)),P=R(C+_*L),O=R(C-M*L),E=M>0?Math.round(100*_/M)/100:0,j=i==="long"?1:-1,B=ib(s,i,c-j*M,c+j*_,o),z=B?(B.closePrice-c)*j:null,$=o?.pipSize()??.01,D=Math.max(0,Math.min(8,Math.round(-Math.log10($)))),G=ih(n,"tp",_,c,$,D,P,_*L,o),K=ih(n,"sl",M,c,$,D,O,-M*L,o),tt=Zf(n,z,!!(B!=null&&B.closed),I,E,D,o),ct=tt?tt.split(`
`):[],ce=z!=null&&z<0?f:z!=null&&z>0?b:n.color,he=Ut=>{var de;let pe=(de=(o?.bars()??[])[Ut])==null?void 0:de.time;return pe!=null&&o?o.timeToX(pe):null},At=B&&o?o.priceToY(B.closePrice):null,Dt=B?.entryIndex!=null?he(B.entryIndex):a.x,nt=B?.closeIndex!=null?he(B.closeIndex):a.x,Qt=Dt!=null&&nt!=null&&At!=null&&Dt!==nt?{x:Math.min(Dt,nt),y:Math.min(l.y,At),w:Math.abs(nt-Dt),h:Math.abs(At-l.y)}:null,kt=B?he(B.closed?B.closeIndex:B.barIndex):null,Nt=B?.entryIndex!=null&&Dt!=null&&kt!=null&&At!=null?{from:{x:Dt,y:l.y},to:{x:kt,y:At}}:null,ye=e||!!n.showStats,ge=Math.max(0,se(G,n.fontSize??12),se(K,n.fontSize??12),...ct.map(Ut=>se(Ut,n.fontSize??12)))+8,ue=u-h-ge-6<=8,ze=ue?14:0,Ee=ue?(w<x?1:-1)*(_>M?-1:1)*(.5*((n.fontSize??12)*2+2*(n.fontSize??12)/3)+6+8):0,It=[{t:"rect",x:h,y:Math.min(w,x),w:d,h:Math.abs(w-x),fill:"transparent"},{t:"rect",x:h,y:Math.min(l.y,x),w:d,h:Math.abs(x-l.y),fill:v}];return Qt&&z!=null&&z<0&&It.push({t:"rect",...Qt,fill:f,fillOpacity:1-(m/100)**3}),It.push({t:"rect",x:h,y:Math.min(l.y,w),w:d,h:Math.abs(w-l.y),fill:g}),Qt&&z!=null&&z>0&&It.push({t:"rect",...Qt,fill:b,fillOpacity:1-(y/100)**3}),Nt&&It.push({t:"line",a:Nt.from,b:Nt.to,stroke:n.color,strokeWidth:1,dash:"6 4",inert:!0},{t:"path",d:Yn(Nt.from,Nt.to,1),fill:"none",stroke:n.color,strokeWidth:1,inert:!0}),It.push({t:"line",a:{x:h,y:l.y},b:{x:u,y:l.y},stroke:n.color,strokeWidth:n.width},{t:"line",a:{x:h,y:w},b:{x:u,y:w},stroke:g,strokeWidth:n.width},{t:"line",a:{x:h,y:x},b:{x:u,y:x},stroke:v,strokeWidth:n.width}),ye&&(G&&It.push(il(p,w,w<l.y?"bottom":"top",ze,[G],b,n)),ct.length>0&&It.push(il(p,l.y,"middle",Ee,ct,ce,n,"#ffffff")),K&&It.push(il(p,x,x>l.y?"top":"bottom",ze,[K],f,n))),e&&It.push({t:"anchors",pts:r.anchors,squares:wi.position}),It}var _g="#202020",_h=Rn.w;function Ch(s,t,e){let i=ht(s);if(i==null)return"";let n=e?.timeInfo()??{timeZone:"UTC",intraday:!0},{date:o,time:r}=kg(i,n.timeZone),l=n.intraday?`${o}${t}${r}`:o;return vt(e,{id:"forecast-date",text:l,time:i,timeZone:n.timeZone,intraday:n.intraday})}function Lh(s){let t=d=>se(d.text,d.size)+(d.clockThen?_h+2*se(" ",d.size)+se(d.clockThen,d.size):0),e=Math.max(...s.rows.map(t))+12,i=s.height,n=Math.max(20,Math.min(e-15,s.cx+e-s.paneW+5)),o=s.cx-n,r=s.below?s.y+11:s.y-11-i,l=s.below?r:r+i,a=s.y+(s.below?3:-3),c=r+4,h=[{t:"rect",x:o,y:r,w:e,h:i,rx:3,fill:s.bg,fillOpacity:s.opacity,stroke:s.stroke,strokeOpacity:s.opacity,strokeWidth:2},{t:"path",d:`M ${s.cx-5} ${l} L ${s.cx} ${a} L ${s.cx+5} ${l} Z`,fill:s.bg,fillOpacity:s.opacity},{t:"circle",cx:s.cx,cy:s.y,r:3,fill:_g}];for(let d of s.rows){let p=d.dy!=null?r+d.dy:c;if(c=p+d.size+4,h.push({t:"text",x:o+6,y:p,text:d.text,size:d.size,fill:s.fg,baseline:"hanging"}),d.clockThen){let f=o+6+se(d.text,d.size)+se(" ",d.size);h.push({t:"image",href:Rn.href,x:f,y:p+1,w:Rn.w,h:Rn.h},{t:"text",x:f+_h+se(" ",d.size),y:p,text:d.clockThen,size:d.size,fill:s.fg,baseline:"hanging"})}}let u=s.banner;if(u){let d=u.above?r-18-2:r+i+2,p=qm(u.text,14),f=o+Math.round((e-p)/2),b=u.icon,m=u.above?d+Math.abs(18-b.h)/2:d+8-Math.abs(18-b.h)/2;h.push({t:"rect",x:o-1,y:d,w:e+2,h:18,rx:5,fill:u.bg,fillOpacity:s.opacity},{t:"text",x:f,y:d+3,text:u.text,size:14,weight:"bold",fill:u.fg,baseline:"hanging"},{t:"image",href:b.href,x:f-b.w-4,y:m,w:b.w,h:b.h})}return{t:"group",inert:!0,items:h}}function Cg(s,t,e,i,n,o){if(s.kind!=="position-forecast")return[];let[r,l]=t,a=l.y<=r.y,c=uu(r,l),h=c[c.length-2]??r,u=Math.hypot(l.x-h.x,l.y-h.y)||1,d=(l.x-h.x)/u,p=(l.y-h.y)/u,f=Math.max(8,4*n.width),b=l.x-d*f,m=l.y-p*f,y=[l,{x:b-p*(f/2),y:m+d*(f/2)},{x:b+p*(f/2),y:m-d*(f/2)}],g=s.points[1].price-s.points[0].price,v=s.points[0].price!==0?g/Math.abs(s.points[0].price)*100:0,x=ht(s.points[0].time),w=ht(s.points[1].time),M=x!=null&&w!=null?w-x:null,_=M!=null?Ol(M):"",C=o?.pipSize()??.01,L=Math.max(0,Math.min(8,Math.round(-Math.log10(C)))),I=bb(s,o),R=s.points[0].price,P=s.points[1].price,O=vt(o,{id:"forecast",text:`${Ji(g,L)} (${Xi(Math.round(v*100)/100,2)})${_?` in ${_}`:""}`,change:g,percent:v,seconds:M,digits:L}),E=vt(o,{id:"price",text:gi(R,L),price:R,digits:L}),j=vt(o,{id:"price",text:gi(P,L),price:P,digits:L}),B=Math.max(0,Math.min(1,(100-(n.transparency??10))/100)),z=[{t:"polyline",pts:c,fill:"none",stroke:"transparent",strokeWidth:12},{t:"polyline",pts:c,fill:"none",stroke:n.color,strokeWidth:n.width,join:"round"},{t:"polygon",pts:y,fill:n.color,stroke:n.color,strokeWidth:1,join:"round"},Lh({cx:r.x,y:r.y,below:a,paneW:i,height:32,rows:[{text:E,size:12,dy:4},{text:Ch(s.points[0].time," ",o),size:10,dy:18}],bg:n.sourceBackColor??"#2962FF",stroke:n.sourceStrokeColor??"#2962FF",fg:n.sourceTextColor??"#ffffff",opacity:B}),Lh({cx:l.x,y:l.y,below:!a,paneW:i,height:38,rows:[{text:O,size:14,dy:5},{text:j,size:11,dy:22,clockThen:Ch(s.points[1].time,"  ",o)}],bg:n.targetBackColor??"#2962FF",stroke:n.targetStrokeColor??"#2962FF",fg:n.targetTextColor??"#ffffff",opacity:B,banner:I==="waiting"?void 0:{text:vt(o,{id:"caption",text:I==="success"?"SUCCESS":"FAILURE"}),icon:I==="success"?Mg:Sg,bg:I==="success"?n.successBackground??"#4caf50":n.failureBackground??"#F23645",fg:I==="success"?n.successTextColor??"#ffffff":n.failureTextColor??"#ffffff",above:a}})];return e&&z.push({t:"anchors",pts:t}),z}var pd={dx:0,dy:2,blur:4,color:"rgba(0,0,0,0.4)"},Lg={dx:0,dy:1,blur:4,color:"rgba(0,0,0,0.4)"},Ps=s=>Ae(oe(s).hex,50);function Tg(s,t,e,i,n=null){let o=s.style,r=$u(s,t,n),l=Re(s).faint,a=Math.max(1,Math.round(Math.max((o.fontSize??14)/12,1))),c=e?"#2962ff":i?"rgba(41, 98, 255, 0.4)":null,h=r.box,u=[{t:"rect",x:h.left,y:h.top,w:h.width,h:h.height,fill:o.fillBackground?Ae(oe(o.backgroundColor??o.color).hex,100-(o.transparency??75)):"transparent"}];if(o.drawBorder&&u.push({t:"rect",x:h.left-a/2,y:h.top-a/2,w:h.width+a,h:h.height+a,fill:"none",stroke:o.borderColor??"#707070",strokeWidth:a,inert:!0}),u.push(xt(r,l?Ps(o.color):o.color,o.bold,o.italic)),c){let d=o.drawBorder?a:0;u.push({t:"path",d:`M ${h.left-d-2} ${h.top-d-2} h ${h.width+2*d+4} v ${h.height+2*d+4} h ${-(h.width+2*d+4)} Z M ${h.left-d} ${h.top-d} v ${h.height+2*d} h ${h.width+2*d} v ${-(h.height+2*d)} Z`,fill:c,fillRule:"evenodd",inert:!0})}return e&&o.wordWrap&&u.push({t:"anchors",pts:[{x:h.left+h.width,y:h.top+h.height/2}]}),u}function Rg(s,t,e,i,n=null){let o=s.style,r=[{t:"path",d:qb,transform:`translate(${t.x-12} ${t.y-30})`,fill:o.color,fillRule:"evenodd"}];if(!e)return r;let l=Iu(s,t,i,n),a=Re(s).faint,c=o.textColor??"#dbdbdb",h=[];return o.fillBackground!==!1&&h.push({t:"path",d:dh(l,t.x),fill:Ae(oe(o.backgroundColor??"#2e2e2e").hex,100-(o.transparency??0)),shadow:pd}),o.drawBorder&&h.push({t:"path",d:dh(l,t.x),fill:"none",stroke:o.borderColor??"#4a4a4a",strokeWidth:1,inert:!0}),l.lines.forEach((u,d)=>{h.push({t:"text",x:l.left+12,y:l.top+12+l.fs/2+d*(l.fs+5),text:u,baseline:"central",size:l.fs,weight:o.bold?700:400,fontStyle:o.italic?"italic":"normal",fill:a?Ps(c):c,pre:!0,inert:!0})}),r.push({t:"group",items:h},{t:"anchors",pts:[t]}),r}function zg(s,t,e,i,n=null){let[o,r]=t;if(!r)return[];let{txt:l,faint:a,fs:c,box:h}=Eu(s,i,o,r,n),u=h.left,d=h.top,p=h.width,f=h.height,b=i.color??"#dbdbdb",m=[{t:"hit",a:o,b:r,width:12},{t:"line",a:o,b:r,stroke:b,strokeWidth:1},{t:"circle",cx:o.x,cy:o.y,r:2,fill:b},{t:"circle",cx:o.x,cy:o.y,r:2.5,fill:"none",stroke:"#1f1f1f",strokeWidth:1},{t:"rect",x:u,y:d,w:p,h:f,rx:4,fill:i.fillBackground===!1?"transparent":i.backgroundColor??"#2e2e2e",stroke:i.drawBorder?i.borderColor??"#4a4a4a":void 0,strokeWidth:i.drawBorder?1:void 0,shadow:i.fillBackground===!1&&!i.drawBorder?void 0:pd},{t:"text",x:u+8,y:d+f/2,text:l,size:c,weight:i.bold?700:400,fontStyle:i.italic?"italic":"normal",fill:i.textColor??"#dbdbdb",baseline:"central",opacity:a?.6:1}];return e&&m.push({t:"anchors",pts:t}),m}function Eg(s,t,e,i,n=null){let[o]=t,{l:r,r:l}=Fu(s,o,n),a=Re(s).faint,c=i.textColor??"#ffffff",h=r.box,u=[{t:"path",d:Db(h.left,h.top,h.width,h.height,[l,l,l,2]),fill:Ae(oe(i.backgroundColor??i.color).hex,100-(i.transparency??0)),stroke:i.borderColor??i.color,strokeWidth:2},xt(r,a?Ps(c):c)];return e&&u.push({t:"anchors",pts:t}),u}function $g(s,t,e,i,n){let o=e?Al(s,t,e,i):null;if(!o)return[];let r=[{t:"line",a:{x:o.x,y:o.poleStart},b:{x:o.x,y:o.poleEnd},stroke:di.pole,strokeWidth:1}];o.gap&&r.push({t:"line",a:{x:o.x,y:o.gap[0]},b:{x:o.x,y:o.gap[1]},stroke:di.pole,strokeWidth:1}),s.style.showImage&&r.push({t:"circle",cx:o.x,cy:o.plateY,r:35,fill:s.style.plateColor??"#2962ff",stroke:di.plateBorder,strokeWidth:1,shadow:Lg},{t:"text",x:o.x,y:o.plateY,text:s.glyph||"\u{1F642}",anchor:"middle",baseline:"central",size:32,inert:!0});let l=o.l.box;return r.push({t:"rect",x:l.left,y:l.top,w:l.width,h:l.height,rx:4,fill:di.labelBg,stroke:di.labelBorder,strokeWidth:1},xt(o.l,Re(s).faint?Ps(di.labelText):di.labelText,s.style.bold,s.style.italic)),n&&r.push({t:"anchors",pts:[o.anchor],squares:wi.single}),r}function Fg(s,t,e,i,n){let[o,r]=t,l=n?.pipSize()??.01,a=Math.max(0,Math.min(8,Math.round(-Math.log10(l)))),c=nu(s,t,a,n),h=(()=>{if(!s.text)return null;let f=o.x<r.x?o:r,b=f===o?r:o,m=i.horzLabelsAlign??"center",y=m==="left"?f:m==="right"?b:{x:(o.x+r.x)/2,y:(o.y+r.y)/2},g=Math.atan((b.y-f.y)/(b.x-f.x));return St({x:y.x,y:y.y,text:s.text,fs:i.fontSize??14,bold:i.bold,italic:i.italic,vert:i.vertLabelsAlign??"bottom",horz:m,angle:Number.isNaN(g)?0:g})})(),u=h&&(i.vertLabelsAlign??"bottom")==="middle"?h.poly:null,d=u&&u.length?"text":void 0,p=[{t:"hit",a:o,b:r,width:12}];if(h&&p.push(xt(h,i.textColor??"#2962ff",i.bold,i.italic)),p.push({t:"circle",cx:o.x,cy:o.y,r:2,fill:i.color}),d&&p.push({t:"clip",name:d,polys:[u]}),p.push({t:"line",a:o,b:r,stroke:i.color,strokeWidth:1,cap:"round",clip:d}),c){let f=c.box;p.push({t:"rect",x:f.left,y:f.top,w:f.width,h:f.height,rx:4,fill:i.priceLabelBackgroundColor??"#2962ff",stroke:i.priceLabelBorderColor??"#2962ff",strokeWidth:1},xt(c,i.priceLabelTextColor??"#ffffff",i.priceLabelBold,i.priceLabelItalic))}return p.push({t:"circle",cx:o.x,cy:o.y,r:2.5,fill:"none",stroke:"#0f0f0f",strokeWidth:1,inert:!0}),e&&p.push({t:"anchors",pts:t}),p}function Ig(s,t,e,i,n=null){let[o,r]=t,l=Au(s,r,n),a=Re(s).faint,c=i.textColor??"#ffffff",h=[{t:"path",d:Hb(l,o,r),fill:Ae(oe(i.backgroundColor??i.color).hex,100-(i.transparency??50)),stroke:i.borderColor??i.color,strokeWidth:i.width,join:"round"}];return l.lines.forEach((u,d)=>{h.push({t:"text",x:l.x+10,y:l.y+10+d*l.fs+l.fs/2,text:u,baseline:"central",size:l.fs,weight:i.bold?700:400,fontStyle:i.italic?"italic":"normal",fill:a?Ps(c):c,pre:!0})}),e&&h.push({t:"anchors",pts:l.wrap!=null?[o,{x:r.x+l.wrap/2+10,y:r.y}]:[o]}),h}function Pg(s,t,e,i){let n=Pl(s,t),o=s.style,r=n.right-n.left,l=n.bottom-n.top,a="";for(let f of n.ys)a+=`M${n.left} ${f}h${r}v${be}h${-r}Z`;for(let f of n.xs)a+=`M${f} ${n.top}h${be}v${l}h${-be}Z`;let c="";if(i!=null&&i.cell&&i.cell[0]<n.ys.length-1&&i.cell[1]<n.xs.length-1){let[f,b]=i.cell,m=n.xs[b],y=n.xs[b+1],g=n.ys[f],v=n.ys[f+1],x=be,w=vb;c=[[m+x,g+x,y-m-x,w],[m+x,v-w,y-m-x,w],[m+x,g+x,w,v-g-x],[y-w,g+x,w,v-g-x]].map(([M,_,C,L])=>`M${M} ${_}h${C}v${L}h${-C}Z`).join("")}let h="";i!=null&&i.edge&&(i.edge.col!=null&&n.xs[i.edge.col+1]!=null&&(h+=`M${n.xs[i.edge.col+1]-3} ${n.top}h7v${n.bottom-n.top}h-7Z`),i.edge.row!=null&&n.ys[i.edge.row+1]!=null&&(h+=`M${n.left} ${n.ys[i.edge.row+1]-3}h${n.right-n.left}v7h${-(n.right-n.left)}Z`));let u=o.horzLabelsAlign??"left",d=[];n.cells.forEach((f,b)=>{f.forEach((m,y)=>{var g;let v=i!=null&&i.editing&&i.cell&&i.cell[0]===b&&i.cell[1]===y?[]:((g=n.lines[b])==null?void 0:g[y])??[],x=n.xs[y],w=n.xs[y+1],M=u==="right"?w-be-yi:u==="center"?x+(w-x)/2:x+be+yi,_=n.ys[b]+be+yi+n.fs/2+.05*n.fs;v.forEach((C,L)=>{d.push({t:"text",x:M,y:_+L*n.fs*xu,text:C,anchor:u==="right"?"end":u==="center"?"middle":"start",baseline:"central",size:n.fs,fill:o.textColor??"#dbdbdb",pre:!0})})})});let p=[{t:"rect",x:n.left-3,y:n.top-3,w:r+7,h:l+7,fill:"transparent"},{t:"rect",x:n.left,y:n.top,w:r,h:l,fill:o.backgroundColor??"#0f0f0f"},{t:"path",d:a,fill:o.color,crisp:!0}];return c&&p.push({t:"path",d:c,fill:xb,crisp:!0}),p.push({t:"group",inert:!0,items:d}),h&&p.push({t:"path",d:h,fill:wb,inert:!0}),e&&p.push({t:"anchors",pts:Lu(n)}),p}function Bg(s,t,e){var i,n;let o=Tu(s,t);if(!o)return[];let r=[{t:"image",href:((n=Bl((i=s.image)==null?void 0:i.name))==null?void 0:n.url)??"",x:o.left,y:o.top,w:o.right-o.left,h:o.bottom-o.top,stretch:!0,opacity:(100-(s.style.transparency??0))/100}];return e&&r.push({t:"anchors",pts:Ru(o)}),r}function sl(s,t,e){return Vh(e.coords,s,()=>Ag(s,t,e))}function Ag(s,t,e){let{w:i,h:n,coords:o,selected:r}=e,l=!!e.hovered,a=r||l,c=s.style;switch(s.kind){case"horizontal-line":return Ym(t,r,i,c);case"vertical-line":return Gm(t,r,n,c);case"cross-line":return Jm(t,r,i,n,c);case"trend-line":return c.extendLeft||c.extendRight?Cn(s,t,r,i,n,c,!!c.extendLeft,!!c.extendRight,o,a):bh(s,t,r,i,n,c,o,a);case"horizontal-ray":return Zm(t,r,i,c);case"ray":return Cn(s,t,r,i,n,c,c.extendLeft??!1,c.extendRight??!0,o,a);case"extended-line":return Cn(s,t,r,i,n,c,c.extendLeft??!0,c.extendRight??!0,o,a);case"info-line":return Xm(s,t,r,i,n,c,o,a);case"trend-angle":return ty(s,t,r,i,n,c,o,a);case"arrow":{let h={...c,leftEnd:c.leftEnd??0,rightEnd:c.rightEnd??1};return h.extendLeft||h.extendRight?Cn(s,t,r,i,n,h,!!h.extendLeft,!!h.extendRight,o,a):bh(s,t,r,i,n,h,o,a)}case"long-position":return Sh(s,t,r,"long",c,o);case"short-position":return Sh(s,t,r,"short",c,o);case"position-forecast":return Cg(s,t,r,i,c,o);case"parallel-channel":return ny(t,r,c,i,n);case"disjoint-channel":return oy(s,t,r,c,i,n,o);case"flat-top-bottom":return ry(s,t,r,c,i,n,o);case"fib-retracement":return ay(s,t,r,i,c,o);case"trend-based-fib-extension":return cy(s,t,r,i,c,o);case"fib-channel":return hy(s,t,r,c,o,i,n);case"trend-based-fib-time":return uy(s,t,r,n,c,o);case"fib-time-zone":return dy(t,r,n,c);case"fib-circles":return py(s,t,r,c);case"fib-speed-resistance-fan":return fy(s,t,r,i,n,c,o);case"fib-speed-resistance-arcs":return by(t,r,c);case"fib-spiral":return my(t,r,i,n,c);case"fib-wedge":return yy(t,r,c);case"pitchfan":return gy(t,r,i,c);case"pitchfork":case"schiff-pitchfork":case"modified-schiff-pitchfork":case"inside-pitchfork":return ky(s.kind,t,r,i,c);case"gann-fan":return xy(t,r,i,n,c);case"gann-box":return wy(s,t,r,c,o);case"gann-square-fixed":case"gann-square":return vy(s,t,r,c,o);case"rectangle":return _y(s,t,r,i,c,l);case"rotated-rectangle":return Cy(s,t,r,c);case"circle":return Ly(s,t,r,c,l);case"ellipse":return Ty(s,t,r,c,l);case"triangle":return Ry(t,r,c,l);case"arc":return zy(t,r,c);case"curve":return Ey(t,r,c);case"double-curve":return $y(t,r,c);case"sector":return Fy(t,r,c);case"cyclic-lines":return Iy(t,r,i,n,c);case"sine-line":return Py(t,r,i,c);case"time-cycles":return By(t,r,i,c);case"abcd-pattern":case"xabcd-pattern":case"cypher-pattern":case"head-and-shoulders":case"triangle-pattern":case"three-drives-pattern":case"elliott-impulse":case"elliott-correction":case"elliott-triangle":case"elliott-double-combo":case"elliott-triple-combo":case"polyline":case"path":case"brush":case"highlighter":return Hy(s,t,r,c,o);case"arrow-marker":return Qy(t,r,c);case"arrow-mark-up":return gh(s,t,r,c,"up");case"arrow-mark-down":return gh(s,t,r,c,"down");case"flag-mark":return Gy(t,r,c);case"price-label":return Jy(s,t,r,c,o);case"font-icon":return Xy(s,t,r);case"bar-pattern":return sg(s,t,r,c,o);case"ghost-feed":return ng(s,t,r,c,o);case"price-range":return dg(s,t,r,i,n,c,o);case"date-range":return pg(s,t,r,n,c,o);case"date-and-price-range":return fg(s,t,r,n,c,o);case"regression-trend":return bg(s,t,r,i,c,o);case"anchored-vwap":return mg(s,t,r,i,c,o);case"fixed-range-volume-profile":return vg(s,t,r,o);case"anchored-volume-profile":return xg(s,t,r,o);case"text":return Tg(s,t[0],e.textSelected??r,l,o);case"pin":return Rg(s,t[0],r,i,o);case"note":return zg(s,t,r,c,o);case"comment":return Eg(s,t,r,c,o);case"price-note":return Fg(s,t,r,c,o);case"signpost":return $g(s,t[0],o,n,r);case"callout":return Ig(s,t,r,c,o);case"table":return Pg(s,t[0],r,e.tableUi??null);case"image":return Bg(s,t[0],r)}return[]}function Ng(s,t){return s.map(e=>({t:"group",inert:!0,items:[{t:"circle",cx:e.x,cy:e.y,r:9,fill:"#fff",stroke:t,strokeWidth:1.5},{t:"path",d:`M ${e.x-2} ${e.y-.5} v -1.5 a 2 2 0 0 1 4 0 v 1.5`,fill:"none",stroke:t,strokeWidth:1.2},{t:"rect",x:e.x-3.2,y:e.y-.5,w:6.4,h:4.6,rx:1,fill:t}]}))}function Og(s){if(!Array.isArray(s))return[];let t=[];for(let e of s)!e||typeof e!="object"||typeof e.id!="string"||typeof e.kind!="string"||!Array.isArray(e.points)||e.points.length===0||!e.points.every(i=>i!=null&&typeof i=="object"&&"time"in i&&"price"in i&&typeof i.price=="number")||((!e.style||typeof e.style!="object")&&(e.style={...Nh}),t.push(Wg(e)));return t}function Wg(s){let t=s.points,e=t.length,i=n=>({...n});switch(s.kind){case"polyline":return s.closed===void 0?{...s,closed:!0}:s;case"fib-speed-resistance-fan":{let n=s.style.levels;if(!n)return s;let o=l=>n.some(a=>a.coeff===l);if(o(0)&&o(1))return s;let r=[...o(0)?[]:[{coeff:0,color:"#808080",visible:!0}],...n,...o(1)?[]:[{coeff:1,color:"#808080",visible:!0}]];return{...s,style:{...s.style,levels:r}}}case"parallel-channel":{if(s.style.levels)return s;let n=s.style,{middleLine:o,...r}=n,l=Vn.map(a=>({...a,color:n.color,...a.coeff===0||a.coeff===1?{width:n.width,style:n.lineStyle??"solid"}:{},...a.coeff===.5?{visible:o!==!1}:{}}));return{...s,style:{...r,levels:l}}}case"fib-wedge":case"pitchfan":if(e===2){let n={time:t[1].time,price:2*t[0].price-t[1].price};return{...s,points:[t[0],t[1],n]}}return s;case"ellipse":if(e===2){let n=(t[0].price+t[1].price)/2,o=Number(t[0].time),r=Number(t[1].time),l=Number.isFinite(o)&&Number.isFinite(r)?(o+r)/2:Number(t[0].time);return{...s,points:[{time:t[0].time,price:n},{time:t[1].time,price:n},{time:l,price:t[1].price}]}}return s;case"price-note":return e===1?{...s,points:[t[0],i(t[0])]}:s;case"head-and-shoulders":return e===5?{...s,points:[i(t[0]),...t,i(t[4])]}:s;case"elliott-impulse":case"elliott-triangle":case"elliott-triple-combo":return e===5?{...s,points:[i(t[0]),...t]}:s;case"elliott-correction":case"elliott-double-combo":return e===3?{...s,points:[i(t[0]),...t]}:s;case"note":return e===1?{...s,kind:"pin",points:[t[0]]}:s;case"anchored-volume-profile":return e>1?{...s,points:[t[0]]}:s;case"anchored-vwap":return s.style.fillBackground===void 0?{...s,style:{...s.style,fillBackground:!1}}:s;case"circle":if(s.fmt!==2&&e===2){let n=Number(t[0].time),o=Number(t[1].time),r={time:Number.isFinite(n)&&Number.isFinite(o)?(n+o)/2:t[0].time,price:(t[0].price+t[1].price)/2};return{...s,fmt:2,points:[r,i(t[1])]}}return s;case"arc":return s.fmt!==2&&e===3?{...s,fmt:2,points:[t[0],t[2],t[1]]}:s;default:return s}}var Th=3,fd=5,Dg=2,qg=10,Vg=240,bd=50;function Ni(s,t,e){return t.anchored?[{x:t.anchored.x*e.w,y:t.anchored.y*e.h}]:md(s,t.points)}function bl(s,t,e,i,n,o){if(t.anchored&&o&&o.w>0&&o.h>0)return{...t,anchored:{x:(e[0].x+i)/o.w,y:(e[0].y+n)/o.h}};let r=[];for(let l of e){let a=dt(s,{x:l.x+i,y:l.y+n});if(!a)return null;r.push(a)}return jg(s,t.points,r)?bt(t,r.map((l,a)=>{var c;return{time:((c=t.points[a])==null?void 0:c.time)??l.time,price:l.price}})):bt(t,r)}function jg(s,t,e){if(t.length!==e.length)return!1;for(let i=0;i<t.length;i++){if(t[i].time===e[i].time)continue;let n=s.timeToBarIndex(t[i].time),o=s.timeToBarIndex(e[i].time);if(n==null||o==null||n!==o)return!1}return!0}function Tt(s,t){let e=s.timeToX(t.time),i=s.priceToY(t.price);return e==null||i==null?null:{x:e,y:i}}function md(s,t){let e=[];for(let i of t){let n=Tt(s,i);if(!n)return null;e.push(n)}return e}function dt(s,t){let e=s.xToTime(t.x),i=s.yToPrice(t.y);return e==null||i==null?null:{time:e,price:i}}function Hg(s,t,e,i,n=!0){let o=t.barAt(s.time);if(!o)return null;let r=n?[o.open,o.high,o.low,o.close]:[];if(r.length===0)return null;let l=t.priceToY(s.price),a=r[0],c=1/0;for(let h of r){let u=t.priceToY(h),d=l!=null&&u!=null?Math.abs(u-l):Math.abs(s.price-h);d<c&&(c=d,a=h)}return e==="weak"&&l!=null&&c>=bd?null:{time:s.time,price:a}}function Kg(s,t,e,i){let n;try{n=i(s.time)}catch{return null}let o=n?.values.filter(Number.isFinite);if(!n||!(o!=null&&o.length))return null;let r=t.priceToY(s.price),l=o[0],a=1/0;for(let c of o){let h=t.priceToY(c),u=r!=null&&h!=null?Math.abs(h-r):Math.abs(s.price-c);u<a&&(a=u,l=c)}return e==="weak"&&r!=null&&a>=bd?null:{time:n.time,price:l}}function bt(s,t){switch(s.kind){case"horizontal-line":case"horizontal-ray":case"vertical-line":case"cross-line":case"arrow-mark-up":case"arrow-mark-down":case"price-label":case"flag-mark":case"text":case"pin":case"comment":case"signpost":case"font-icon":case"table":case"image":case"anchored-vwap":return{...s,points:[t[0]]};case"price-note":case"note":return{...s,points:[t[0],t[1]]};case"arrow-marker":case"trend-line":case"ray":case"extended-line":case"info-line":case"trend-angle":case"long-position":case"short-position":case"gann-fan":case"gann-box":case"gann-square-fixed":case"gann-square":case"fib-time-zone":case"fib-circles":case"fib-speed-resistance-fan":case"fib-speed-resistance-arcs":case"fib-spiral":case"cyclic-lines":case"sine-line":case"time-cycles":case"arrow":case"rectangle":case"circle":case"fib-retracement":case"price-range":case"date-range":case"date-and-price-range":case"position-forecast":case"bar-pattern":case"callout":case"regression-trend":case"fixed-range-volume-profile":return{...s,points:[t[0],t[1]]};case"anchored-volume-profile":return{...s,points:[t[0]]};case"triangle":case"parallel-channel":case"pitchfork":case"schiff-pitchfork":case"modified-schiff-pitchfork":case"inside-pitchfork":case"trend-based-fib-extension":case"trend-based-fib-time":case"sector":case"disjoint-channel":case"flat-top-bottom":case"fib-channel":case"rotated-rectangle":case"curve":case"fib-wedge":case"pitchfan":case"ellipse":case"arc":return{...s,points:[t[0],t[1],t[2]]};case"double-curve":return{...s,points:[t[0],t[1],t[2],t[3]]};case"abcd-pattern":case"xabcd-pattern":case"cypher-pattern":case"head-and-shoulders":case"triangle-pattern":case"three-drives-pattern":case"elliott-impulse":case"elliott-correction":case"elliott-triangle":case"elliott-double-combo":case"elliott-triple-combo":case"polyline":case"path":case"brush":case"highlighter":case"ghost-feed":return{...s,points:t}}}function yd(s,t){return Math.atan2(-(t.y-s.y),t.x-s.x)*180/Math.PI}var Qg=new Set(["abcd-pattern","xabcd-pattern","cypher-pattern","head-and-shoulders","triangle-pattern","three-drives-pattern","elliott-impulse","elliott-correction","elliott-triangle","elliott-double-combo","elliott-triple-combo"]);function ml(s,t){switch(s){case"horizontal-line":case"horizontal-ray":case"vertical-line":case"cross-line":case"arrow-mark-up":case"arrow-mark-down":case"price-label":case"flag-mark":case"text":case"pin":case"comment":case"signpost":case"font-icon":case"table":case"image":case"anchored-vwap":return{kind:s,points:[t[0]]};case"price-note":return{kind:s,points:[t[0],t[1]]};case"note":return{kind:s,points:[t[0],t[1]]};case"long-position":case"short-position":return{kind:s,points:[t[0],{...t[0]}]};case"parallel-channel":{let[e,i,n]=t,o=Number(e.time),r=Number(i.time),l=Number(n.time);if(Number.isFinite(o)&&Number.isFinite(r)&&Number.isFinite(l)&&r!==o){let a=(l-o)/(r-o),c=n.price-(e.price+(i.price-e.price)*a);return{kind:s,points:[e,i,{time:e.time,price:e.price+c}]}}return{kind:s,points:[e,i,n]}}case"arrow-marker":case"trend-line":case"ray":case"extended-line":case"info-line":case"trend-angle":case"gann-fan":case"gann-box":case"gann-square-fixed":case"gann-square":case"fib-time-zone":case"fib-speed-resistance-fan":case"fib-speed-resistance-arcs":case"fib-spiral":case"cyclic-lines":case"sine-line":case"time-cycles":case"arrow":case"rectangle":case"fib-retracement":case"price-range":case"date-range":case"date-and-price-range":case"position-forecast":case"bar-pattern":case"callout":case"regression-trend":case"fixed-range-volume-profile":return{kind:s,points:[t[0],t[1]]};case"anchored-volume-profile":return{kind:s,points:[t[0]]};case"circle":return{kind:s,points:[t[0],t[1]],fmt:2};case"arc":return{kind:s,points:[t[0],t[1],t[2]],fmt:2};case"fib-circles":return{kind:s,points:[t[0],t[1]],fmt:2};case"rotated-rectangle":return{kind:s,points:[t[0],t[1],t[2]],fmt:2};case"triangle":case"pitchfork":case"schiff-pitchfork":case"modified-schiff-pitchfork":case"inside-pitchfork":case"trend-based-fib-extension":case"trend-based-fib-time":case"sector":case"disjoint-channel":case"flat-top-bottom":case"fib-channel":case"fib-wedge":case"pitchfan":case"ellipse":return{kind:s,points:[t[0],t[1],t[2]]};case"curve":{let e={time:(Number(t[0].time)+Number(t[1].time))/2,price:(t[0].price+t[1].price)/2};return{kind:s,points:[t[0],e,t[1]]}}case"double-curve":{let e=Number(t[0].time),i=Number(t[1].time),n={time:e+(i-e)/3,price:t[0].price+(t[1].price-t[0].price)/3},o={time:e+(i-e)*2/3,price:t[0].price+(t[1].price-t[0].price)*2/3};return{kind:s,points:[t[0],n,o,t[1]]}}case"abcd-pattern":case"xabcd-pattern":case"cypher-pattern":case"head-and-shoulders":case"triangle-pattern":case"three-drives-pattern":case"elliott-impulse":case"elliott-correction":case"elliott-triangle":case"elliott-double-combo":case"elliott-triple-combo":case"polyline":case"path":case"brush":case"highlighter":case"ghost-feed":return{kind:s,points:t.slice()}}return null}function Ug(s,t,e,i,n){let o=s.points[0],r=e.pipSize(),l=e.yToPrice(0),a=e.yToPrice(Math.max(1,n)),c=l!=null&&a!=null?Math.abs(l-a):0,h=Math.max(r,Math.round((c||r*500)*.2/r)*r),u=e.bars(),d=e.timeToBarIndex(o.time)??u.length,p=e.barIndexToTime(d),f=e.barIndexToTime(d+1),b=p!=null?e.timeToX(p):null,m=f!=null?e.timeToX(f):null,y=b!=null&&m!=null?Math.abs(m-b):0,g=y>0?Math.round(i/y):0,v=d+Math.max(3,Math.round(.15*g)),x=e.barIndexToTime(v)??o.time,w={...Vi(t),stopLevel:h,profitLevel:h};return{...s,points:[o,{time:x,price:o.price}],style:w}}function Yg(s,t,e){let i=s.points[1];if(!i)return s;let n=ht(s.points[0].time),o=ht(i.time);if(n==null||o==null)return s;let r=Hn(t.bars(),Math.min(n,o),Math.max(n,o));if(r.length===0)return s;let l=r[0],a=r[r.length-1],c=t.priceToY(l.high),h=c!=null?t.yToPrice(c-.05*e)??l.high:l.high,u=h+(a.low-l.high);return{...s,points:[{time:l.time,price:h},{time:a.time,price:u}],pattern:{base:l.open,bars:r.map(d=>[d.open,d.high,d.low,d.close])}}}function Gg(s,t){let e=t.bars(),i=t.pipSize(),n=e.length>0?e.reduce((r,l)=>r+(l.high-l.low),0)/e.length:0,o=n>0?Math.max(1,Math.round(n/i))*i:Math.abs(s.points[0].price)*.01||1;return{...s,ghost:{seed:Math.floor(Math.random()*2147483647),amplitude:o}}}function Jg(s,t){let e=s.points[0],i=s.points[s.points.length-1];if(!e||!i)return s;let n=Tt(t,e),o=Tt(t,i);if(!n||!o)return s;let r=o.x-n.x,l=o.y-n.y,a=Math.hypot(r,l)||1,c=-l/a*a*.15,h=r/a*a*.15,u=d=>dt(t,{x:n.x+r*d+c,y:n.y+l*d+h});if(s.kind==="curve"){let d=u(.5);return d?{...s,points:[s.points[0],d,s.points[2]]}:s}if(s.kind==="double-curve"){let d=u(.3333333333333333),p=u(2/3);return!d||!p?s:{...s,points:[s.points[0],d,p,s.points[3]]}}return s}function Zg(s,t){let e=Tt(t,s.points[0]),i=s.points[1]?Tt(t,s.points[1]):null;return!e||!i?s:{...s,style:{...s.style??Vi("trend-angle"),angle:yd(e,i)}}}function gd(s,t){let[e,i]=s.points;if(!e||!i||t.isLog())return s;let n=t.timeToBarIndex(e.time),o=t.timeToBarIndex(i.time);if(n==null||o==null)return s;let r=t.priceToY(e.price),l=t.priceToY(e.price+1),a=t.barIndexToTime(n),c=t.barIndexToTime(n+1),h=a!=null?t.timeToX(a):null,u=c!=null?t.timeToX(c):null;if(r==null||l==null||h==null||u==null||r===l)return s;let d=Math.abs(u-h)/Math.abs(l-r),p=i.price-e.price>=0?1:-1;return{...s,points:[e,{...i,price:e.price+p*Math.abs(o-n)*d}]}}function Rh(s,t,e,i,n={}){let o=ml(s,t);return o?((s==="long-position"||s==="short-position")&&e&&(o=Ug(o,s,e,i.w,i.h)),(s==="curve"||s==="double-curve")&&e&&(o=Jg(o,e)),s==="gann-square"&&e&&(o=gd(o,e)),s==="bar-pattern"&&e&&(o=Yg(o,e,Math.max(1,i.h))),s==="trend-angle"&&e&&(o=Zg(o,e)),s==="polyline"&&n.closed!==void 0&&(o={...o,closed:n.closed}),s==="ghost-feed"&&e&&(o=Gg(o,e)),s==="font-icon"&&(o={...o,glyph:n.glyph}),o):null}var vd=new Set(["trend-line","ray","extended-line","info-line","arrow","trend-angle","arrow-marker","circle","fib-circles","fib-speed-resistance-fan","price-note","note","rotated-rectangle"]),Xg=new Set(["parallel-channel","flat-top-bottom","disjoint-channel"]);function zn(s,t){let e=s.barIndexToTime(t),i=e==null?null:s.timeToX(e);return e==null||i==null?null:{i:t,time:e,x:i}}function Wn(s,t){let e=s.xToTime(t),i=e==null?null:s.timeToBarIndex(e);return i==null?null:zn(s,i)}function Qi(s,t,e){let i=s.timeToX(e.time),n=s.timeToX(t.time),o=s.priceToY(e.price),r=s.priceToY(t.price);if(i==null||n==null||o==null||r==null)return t;let l=n-i,a=r-o,c=Math.round(Math.atan2(l,a)/Math.PI*4);if(Math.abs(c)===2)return{time:t.time,price:e.price};if(c===0||Math.abs(c)===4)return{time:e.time,price:t.price};let h=Math.hypot(l,a),u=l<0?-1:1,d=a<0?-1:1,p=Math.max(Math.abs(a),Math.abs(l));p/=p*Math.SQRT2/h;let f=Wn(s,i+p*u);if(!f)return t;let b=s.yToPrice(o+Math.abs(f.x-i)*d);return b==null?t:{time:f.time,price:b}}function xd(s,t,e){let i=Tt(s,t),n=Tt(s,e);if(!i||!n)return t;let o=i.x-n.x,r=i.y-n.y,l=Math.max(Math.abs(o),Math.abs(r)),a=Wn(s,n.x+l*(o<0?-1:1));if(!a)return t;let c=s.yToPrice(n.y+Math.abs(a.x-n.x)*(r<0?-1:1));return c==null?t:{time:a.time,price:c}}var je=[4.5,9,11.25,18,22.5,36,45],nl=(()=>{let s=[],t=je.length-1,e=1,i=0,n=0;for(;n<1e10;)n=je[i]*e,s.push(Math.round(n)),s.push(Math.ceil(-n)),i===t-1&&(e*=10),i=(i+1)%t;return s.sort((o,r)=>o-r)})();function wd(s,t,e){let i=t.time,n=s.timeToBarIndex(t.time),o=s.timeToBarIndex(e.time);if(n!=null&&o!=null){let a=n-o;if(a!==0){let c=nl.length-2;for(;c>=0&&!(nl[c]<a);--c);c+=a>0?1:0,i=s.barIndexToTime(o+nl[c])??i}}let r=t.price,l=Math.round(1e6*(t.price-e.price))/1e6;if(l!==0){let a=je[0],c=je[je.length-1],h=1,u=Math.abs(l);for(;u<a*h||c*h<u;)u<a*h?h*=.1:c*h<u&&(h*=10);let d=c*h;for(let p=je.length-2;p>=0&&!(je[p]*h<u);--p)d=je[p]*h;r=e.price+(l>=0?d:-d)}return{time:i,price:r}}function kd(s,t,e,i){let n=Math.atan2(e.y-t.y,e.x-t.x)+Math.PI/2,o=i??Math.hypot(e.x-t.x,e.y-t.y)/2;return dt(s,{x:(t.x+e.x)/2+Math.cos(n)*o,y:(t.y+e.y)/2+Math.sin(n)*o})}function zh(s,t,e,i){let n=t.length;if(n===0)return{point:e};if(vd.has(s))return{point:Qi(i,e,t[n-1])};if(Xg.has(s))return{point:n===1?Qi(i,e,t[0]):e};if(s==="rectangle")return{point:n===1?xd(i,e,t[0]):e};if(s==="gann-box")return{point:wd(i,e,t[0])};if(s==="ellipse"&&n===1){let o=Qi(i,e,t[0]),r=Tt(i,t[0]),l=Tt(i,o),a=r&&l?kd(i,r,l):null;return a?{point:o,extra:a}:{point:o}}return{point:e}}function Gl(s,t){let e=Math.abs(s),i=Math.abs(t);return e<10&&i<10?{dx:s,dy:t}:e<i?{dx:0,dy:t}:{dx:s,dy:0}}function Eh(s,t,e){return t&&Tt(s,t)||e}function tv(s,t,e){let i=s.start;if(s.mode.hit!=="handle")return{cursor:t};let n=s.mode.handleIndex,o=i.points,r=s.startScreen,l=h=>dt(e,h),a=(h,u=Qi)=>{let d=l(t);return h?{cursor:d?Eh(e,u(e,d,h),t):t}:{cursor:t}},c=(h,u)=>{if(!u)return{cursor:t};let d={x:h.x+t.x-s.startCursor.x,y:h.y+t.y-s.startCursor.y},p=l(d);if(!p)return{cursor:t};let f=Eh(e,Qi(e,p,u),d);return{cursor:{x:s.startCursor.x+f.x-h.x,y:s.startCursor.y+f.y-h.y}}};switch(i.kind){case"circle":{if(n===1)return a(o[0]);if(n===0&&r[0]){let h=Gl(t.x-r[0].x,t.y-r[0].y);return{cursor:{x:r[0].x+h.dx,y:r[0].y+h.dy}}}return{cursor:t}}case"rotated-rectangle":return a(n===0?o[1]:o[n===1?0:1]);case"parallel-channel":{let[h,u,d]=r;if(!h||!u||!d)return{cursor:t};let p={x:u.x+d.x-h.x,y:u.y+d.y-h.y},f=l(p);return n===0?c(h,o[1]):n===1?c(u,o[0]):n===2&&f?c(d,f):n===3?c(p,o[2]):{cursor:t}}case"flat-top-bottom":case"disjoint-channel":return n===1?a(o[0]):{cursor:t};case"ellipse":return{cursor:t,drawing:n<=1?Md(s,t,e,!0):void 0};case"rectangle":{if(r.length!==2)return{cursor:t};let h=Jt(r[0],r[1]);if(n<4){let u=l(h[(n+2)%4]);return u?a(u,xd):{cursor:t}}return{cursor:t,drawing:iv(s,t,e)}}case"gann-box":{if(r.length!==2||n>=4)return{cursor:t};let h=l(Jt(r[0],r[1])[(n+2)%4]);return h?a(h,wd):{cursor:t}}case"gann-square":return{cursor:t,drawing:n<=1?ev(s,t,e):void 0}}return vd.has(i.kind)&&n<=1&&o.length>=2?a(o[n===0?1:0]):{cursor:t}}function Md(s,t,e,i,n=o=>o){let o=s.start;if(o.kind!=="ellipse"||s.mode.hit!=="handle")return null;let r=s.mode.handleIndex,[l,a,c]=s.startScreen;if(!l||!a||!c||r>1)return null;let h=dt(e,t);if(!h)return null;let u=o.points[r===0?1:0],d=i?Qi(e,h,u):n(h),p=[...o.points];p[r]=d;let f=Tt(e,p[0]),b=Tt(e,p[1]);if(!f||!b)return null;let m=a.x-l.x,y=a.y-l.y,g=Math.hypot(m,y)||1,v=Math.abs(((c.x-l.x)*y-(c.y-l.y)*m)/g),x=kd(e,f,b,i?void 0:v);if(!x)return null;if(p[2]=x,i&&e.timeToBarIndex(p[0].time)===e.timeToBarIndex(p[1].time)){let w=p[r],M=p[r===0?1:0],_=Tt(e,w),C=Tt(e,M),L=e.timeToX(w.time),I=e.timeToX(x.time);if(_&&C&&L!=null&&I!=null){let R=2*Math.abs(L-I)*(M.price>w.price?1:-1),P=e.yToPrice(C.y+R);P!=null&&(p[r]={time:w.time,price:P})}}return bt(o,p)}function ev(s,t,e){let i=s.start;if(s.mode.hit!=="handle")return null;let n=s.mode.handleIndex,[o,r]=i.points,l=e.timeToBarIndex(o.time),a=e.timeToBarIndex(r.time),c=dt(e,t);if(!c||l==null||a==null||l===a)return null;let h=Math.abs(r.price-o.price)/Math.abs(a-l),u=n===0?r:o,d=e.timeToBarIndex(c.time),p=e.timeToBarIndex(u.time);if(d==null||p==null)return null;let f=[...i.points];return f[n]={time:c.time,price:u.price+(c.price-u.price>0?1:-1)*Math.abs(d-p)*h},bt(i,f)}function iv(s,t,e){let i=s.start;if(s.mode.hit!=="handle")return null;let[n,,o]=Jt(s.startScreen[0],s.startScreen[1]),{x:r,y:l}=n,{x:a,y:c}=o,h=s.mode.handleIndex;if(h===5||h===7){let p=h===5?t.x-a:r-t.x;h===5?a+=p:r-=p,l-=p/2,c+=p/2}else{let p=h===4?l-t.y:t.y-c,f=Wn(e,r),b=Wn(e,a);if(!f||!b)return null;let m=zn(e,b.i+1),y=m?m.x-b.x:0;if(y<=0)return null;let g=Math.round(p/y),v=zn(e,f.i-g),x=zn(e,b.i+g);if(!v||!x)return null;let w=x.x-b.x;r=v.x,a=x.x,h===4?l-=w:c+=w}let u=dt(e,{x:r,y:l}),d=dt(e,{x:a,y:c});return!u||!d?null:bt(i,[u,d])}function sv(s,t,e,i){let n=s.start;if(n.kind!=="long-position"&&n.kind!=="short-position"||s.mode.hit!=="handle")return null;let o=s.mode.handleIndex,[r,l]=n.points,a=e.pipSize(),c=n.kind==="long-position"?1:-1,{stop:h,profit:u}=Qh(n,a);if(o===0){let p=dt(e,t);if(!p)return null;let f=i(p);return bt(n,[f,{time:l.time,price:f.price}])}if(o===1){let p=e.xToTime(t.x);return p==null?null:bt(n,[r,{time:p,price:r.price}])}let d=e.yToPrice(t.y);if(d==null)return null;if(o===2){let p=Math.max(a,(r.price-d)*c);return{...n,style:{...n.style,stopLevel:p,profitLevel:u}}}if(o===3){let p=Math.max(a,(d-r.price)*c);return{...n,style:{...n.style,profitLevel:p,stopLevel:h}}}return null}function nv(s,t,e){let i=s.start;if(i.kind!=="parallel-channel"||s.mode.hit!=="handle")return null;let[n,o,r]=s.startScreen;if(!n||!o||!r)return null;let l=s.mode.handleIndex,a=t.x-s.startCursor.x,c=t.y-s.startCursor.y,h=d=>dt(e,d),u=i.points;if(l===0||l===2){let d=h({x:n.x+a,y:n.y+c}),p=h({x:r.x+a,y:r.y+c});return!d||!p?null:bt(i,[d,u[1],p])}if(l===1||l===3){let d=h({x:o.x+a,y:o.y+c});return d?bt(i,[u[0],d,u[2]]):null}if(l===4){let d=h({x:r.x,y:r.y+c});return d?bt(i,[u[0],u[1],d]):null}if(l===5){let d=h({x:n.x,y:n.y+c}),p=h({x:o.x,y:o.y+c}),f=h({x:r.x,y:r.y+c});return!d||!p||!f?null:bt(i,[d,p,f])}return null}function ov(s,t,e,i){let n=s.start;if(n.kind!=="disjoint-channel"||s.mode.hit!=="handle")return null;let o=s.mode.handleIndex,r=n.points;if(o===0||o===1){let a=dt(e,t);if(!a)return null;let c=r.slice();return c[o]=i(a),bt(n,c)}let l=e.yToPrice(t.y);if(l==null)return null;if(o===2)return bt(n,[r[0],r[1],{time:r[2].time,price:l}]);if(o===3){let a=r[2].price+r[1].price-l;return bt(n,[{time:r[0].time,price:a},r[1],r[2]])}return null}function rv(s,t,e,i){let n=s.start;if(n.kind!=="rotated-rectangle"||s.mode.hit!=="handle")return null;let o=s.mode.handleIndex,r=dt(e,t);if(!r)return null;let l=n.points.slice();if(o>=2)return l[2]=r,bt(n,l);let[a,c,h]=s.startScreen,u=c.x-a.x,d=c.y-a.y,p=Math.hypot(u,d)||1,f=Math.abs(((h.x-a.x)*d-(h.y-a.y)*u)/p),b=i(r);l[o]=b;let m=o===0?Tt(e,b):a,y=o===1?Tt(e,b):c;if(!m||!y)return null;let g=Math.hypot(y.x-m.x,y.y-m.y)||1,v=dt(e,{x:m.x+(y.y-m.y)/g*f,y:m.y-(y.x-m.x)/g*f});return v?(l[2]=v,bt(n,l)):null}function lv(s,t,e,i,n=!1){return av(e,s.start,cv(s,t,e,i,n))}function av(s,t,e){if(!e||e.points.length!==t.points.length)return e;let i=!1,n=e.points.map((o,r)=>{let l=t.points[r];if(o.time===l.time)return o;let a=s.timeToBarIndex(l.time);return a==null||a!==s.timeToBarIndex(o.time)?o:(i=!0,{time:l.time,price:o.price})});return i?{...e,points:n}:e}function cv(s,t,e,i,n){var o,r;let l=rl(s.start.kind);if(n&&s.mode.hit==="handle"){let d=tv(s,t,e);if(d.drawing!==void 0)return d.drawing;t=d.cursor}if(n&&s.mode.hit==="body"){let d=Gl(t.x-s.startCursor.x,t.y-s.startCursor.y);t={x:s.startCursor.x+d.dx,y:s.startCursor.y+d.dy}}if(s.mode.hit==="handle")switch(s.start.kind){case"long-position":case"short-position":return sv(s,t,e,i);case"parallel-channel":return nv(s,t,e);case"table":return hv(s,t,e);case"signpost":{let d=((o=s.pane)==null?void 0:o.h)??0,p=ph(s.start,e,d,t.y);return p==null?null:{...s.start,style:{...s.start.style,signpostPosition:p}}}case"text":{if(s.mode.handleIndex!==1)break;let d=s.start.style.fontSize??14;return{...s.start,style:{...s.start.style,wordWrapWidth:Math.max(100,t.x-s.startScreen[0].x-Math.floor(d/6))}}}case"callout":{if(s.mode.handleIndex!==1)break;let d=s.start.style,p=d.wordWrapWidth??200,f=s.startScreen[1].x-p/2-10,b=Math.max(100,t.x-f-10),m=dt(e,{x:f+b/2+10,y:s.startScreen[1].y});return m?{...bt(s.start,[s.start.points[0],m]),style:{...d,wordWrapWidth:b}}:null}case"image":return uv(s,t,e);case"pin":if(s.start.anchored)return bl(e,s.start,s.startScreen,t.x-s.startCursor.x,t.y-s.startCursor.y,s.pane);break;case"polyline":{let d=s.mode.handleIndex,p=s.startScreen.length;if(p>2&&(d===0||d===p-1)){let f=s.startScreen[d===0?p-1:0];if(Math.hypot(t.x-f.x,t.y-f.y)<fd){let b=dt(e,t);if(!b)return null;let m=s.start.points.slice();return m[d]=i(b),{...bt(s.start,m),closed:!0}}}break}case"disjoint-channel":return ov(s,t,e,i);case"ellipse":if(s.mode.handleIndex<=1)return Md(s,t,e,!1,i);break;case"rotated-rectangle":if(s.start.fmt===2)return rv(s,t,e,i);break;case"horizontal-line":{let d=dt(e,t);return d?bt(s.start,[{time:s.start.points[0].time,price:i(d).price}]):null}case"vertical-line":{let d=dt(e,t);return d?bt(s.start,[{time:i(d).time,price:s.start.points[0].price}]):null}}if(s.mode.hit==="body"&&s.start.kind==="signpost"){let d=t.x-s.startCursor.x,p=t.y-s.startCursor.y,f=dt(e,{x:s.startScreen[0].x+d,y:s.startScreen[0].y}),b=((r=s.pane)==null?void 0:r.h)??0,m=Al(s.start,s.startScreen[0],e,b);if(!f)return null;let y=bt(s.start,[{time:f.time,price:s.start.points[0].price}]),g=ph(y,e,b,m.anchor.y+p);return g==null?y:{...y,style:{...y.style,signpostPosition:g}}}if(s.mode.hit==="body")return bl(e,s.start,s.startScreen,t.x-s.startCursor.x,t.y-s.startCursor.y,s.pane);if(s.start.kind==="rectangle"&&s.mode.handleIndex>=4&&s.startScreen.length===2){let[d,,p]=Jt(s.startScreen[0],s.startScreen[1]),{x:f,y:b}=d,{x:m,y}=p;switch(s.mode.handleIndex){case 4:b=t.y;break;case 5:m=t.x;break;case 6:y=t.y;break;case 7:f=t.x;break}let g=dt(e,{x:f,y:b}),v=dt(e,{x:m,y});return!g||!v?null:bt(s.start,[g,v])}if(l!=null&&l.isBbox&&s.startScreen.length===2&&s.mode.handleIndex<4){let d=Jt(s.startScreen[0],s.startScreen[1])[(s.mode.handleIndex+2)%4],p=dt(e,t),f=dt(e,d);return!p||!f?null:bt(s.start,[i(p),f])}let a=dt(e,t);if(!a)return null;let c=s.mode.handleIndex,h=s.start.points.slice();if(c<0||c>=h.length)return null;h[c]=i(a);let u=bt(s.start,h);if(u.kind==="trend-angle"&&s.startScreen.length===2&&c<=1){let d=c===0?t:s.startScreen[0],p=c===1?t:s.startScreen[1];return{...u,style:{...u.style,angle:yd(d,p)}}}return u}function Sd(s,t){let e=s.xToTime(t);if(e==null)return null;let i=s.timeToX(e);if(i==null||i<=t+1e-6)return e;let n=s.timeToBarIndex(e);return n==null?e:s.barIndexToTime(n-1)??e}function hv(s,t,e){if(s.mode.hit!=="handle")return null;let i=s.start,n=i.style,o=s.mode.handleIndex,r=s.startScreen[0],l=n.fontSize??14,a=$s(n),{heights:c,mins:h}=Cu(n),u=Mb(l),d=a.map(()=>u),p=z=>z.reduce(($,D)=>$+D,0),f=p(a),b=p(c),m=wu(o);if(m){let z={};if(m.col!=null){let $=r.x+p(a.slice(0,m.col));z.tableColWidths=a.map((D,G)=>G===m.col?Math.max(u,t.x-$):D)}if(m.row!=null){let $=r.y+p(c.slice(0,m.row));z.tableRowHeights=c.map((D,G)=>G===m.row?Math.max(h[G],t.y-$):D)}return{...i,style:{...n,...z}}}if(o>3)return null;let y=o===0||o===1,g=o===0||o===2,v={x:r.x+(y?0:f),y:r.y+(g?0:b)},x={x:v.x+(y?f:-f),y:v.y+(g?b:-b)},w=u*a.length,M=p(h),_=y?Math.min(t.x,x.x-w):Math.max(t.x,x.x+w),C=g?Math.min(t.y,x.y-M):Math.max(t.y,x.y+M),L=i.points[0].time,I=i.anchored&&s.pane&&s.pane.w>0&&s.pane.h>0?s.pane:null;if(y&&!I){let z=Sd(e,_),$=z==null?null:e.timeToX(z);if(z==null||$==null)return null;L=z,_=$}let R=i.points[0].price;if(g&&!I){let z=e.yToPrice(C);if(z==null)return null;R=z}let P=v.x-_,O=v.y-C,E=cl(a,d,y?f+P:f-P);y&&(E[E.length-1]+=Math.round(r.x+f)-_-p(E));let j=cl(c,h,g?b+O:b-O),B=Su(l);if(I){let z=y?_:r.x,$=g?C:r.y;return{...i,anchored:{x:z/I.w,y:$/I.h},style:{...n,tableColWidths:E.map(D=>Math.max(D,u)),tableRowHeights:j.map(D=>Math.max(D,B))}}}return{...i,points:[{time:L,price:R}],style:{...n,tableColWidths:E.map(z=>Math.max(z,u)),tableRowHeights:j.map(z=>Math.max(z,B))}}}function uv(s,t,e){let i=s.start,n=i.image,o=Bl(n?.name);if(!n||!o||s.mode.hit!=="handle"||s.mode.handleIndex>3)return null;let[r,l]=Bb[s.mode.handleIndex],a={x:s.startScreen[0].x+(n.dx??0),y:s.startScreen[0].y},c={x:a.x-r*n.cssWidth/2,y:a.y-l*n.cssHeight/2},h=Math.max(Math.abs(c.x-t.x)/o.width,Math.abs(c.y-t.y)/o.height),u=Math.round(o.width*h),d=Math.round(o.height*h),p={x:c.x+r*u/2,y:c.y+l*d/2},f=dt(e,p);if(!f)return null;let b=e.timeToX(f.time);return{...i,points:[f],image:{...n,cssWidth:u,cssHeight:d,dx:b==null?0:p.x-b}}}function dv(s,t){if(t.length<2)return"grab";let e=0,i=0;for(let l of t)e+=l.x,i+=l.y;e/=t.length,i/=t.length;let n=s.x-e,o=s.y-i;if(Math.hypot(n,o)<1)return"grab";let r=(Math.atan2(o,n)*180/Math.PI+360)%180;return r<22.5||r>=157.5?"ew-resize":r<67.5?"nwse-resize":r<112.5?"ns-resize":"nesw-resize"}var pv=new Set(["text","pin","table"]);function fv(s){return pv.has(s)}function bv(s,t,e){if(!fv(s.kind)||e.w<=0||e.h<=0)return null;if(!s.anchored){let c=Tt(t,s.points[0]);return c?{...s,anchored:{x:c.x/e.w,y:c.y/e.h}}:null}let i=s.anchored.x*e.w,n=s.anchored.y*e.h,o=Sd(t,i),r=t.yToPrice(n);if(o==null||r==null)return null;let{anchored:l,...a}=s;return bt(a,[{time:o,price:r}])}var mv=1;function yv(s,t,e,i=()=>[],n=()=>({timeZone:"UTC",intraday:!0}),o=()=>null){return{priceToY:r=>t.priceToCoordinate(r),yToPrice:r=>t.coordinateToPrice(r),isLog:()=>t.priceScale().options().mode===mv,timeToX:r=>{let l=s.timeScale().timeToCoordinate(r);if(l!=null)return l;let a=e();if(a.length===0)return null;let c=Bt(r);if(c==null)return null;let h=$h(a,c,o());return h==null?null:vv(s,h)},xToTime:r=>{let l=s.timeScale().coordinateToTime(r);if(l!=null)return l;let a=e();if(a.length===0)return null;let c=s.timeScale().coordinateToLogical(r),h=Bt(a[a.length-1].time);if(c==null||h==null)return null;let u=o();if(u&&c>a.length-1){let f=Math.round(c-(a.length-1));if(f<=0)return a[a.length-1].time;let b=u.time(f,h);if(b!=null)return b}let d=Bt(a[0].time);if(u!=null&&u.pastTime&&d!=null&&c<0){let f=Math.round(-c);if(f<=0)return a[0].time;let b=u.pastTime(f,d);if(b!=null)return b}let p=Dn(a);return p<=0?null:c>a.length-1?h+Math.max(1,Math.round(c-(a.length-1)))*p:Math.round(h+(c-(a.length-1))*p)},barAt:r=>xv(e(),r),timeToBarIndex:r=>{let l=e();if(l.length===0)return null;let a=Bt(r);if(a==null)return null;let c=$h(l,a,o());return c==null?null:Math.round(c)},barIndexToTime:r=>{let l=e();if(l.length===0)return null;if(r>=0&&r<l.length)return l[r].time;let a=l.length-1,c=Bt(l[a].time);if(c==null)return null;let h=o();if(h&&r>a){let p=h.time(r-a,c);if(p!=null)return p}let u=Bt(l[0].time);if(h!=null&&h.pastTime&&u!=null&&r<0){let p=h.pastTime(-r,u);if(p!=null)return p}let d=Dn(l);return Math.round(c+(r-a)*d)},bars:e,visibleTimeRange:()=>{let r=s.timeScale().getVisibleRange();if(!r)return null;let l=Bt(r.from),a=Bt(r.to);return l==null||a==null?null:{from:l,to:a}},indicatorValuesAt:r=>i(Bt(r)),pipSize:()=>{let r=t.options().priceFormat;return r&&typeof r.minMove=="number"&&r.minMove>0?r.minMove:.01},addPriceLine:r=>t.createPriceLine(r),removePriceLine:r=>t.removePriceLine(r),zoomToScreenRect:(r,l,a,c)=>{let h=s.timeScale(),u=h.coordinateToLogical(Math.min(r,l)),d=h.coordinateToLogical(Math.max(r,l));u!=null&&d!=null&&d>u&&h.setVisibleLogicalRange({from:u,to:d});let p=t.coordinateToPrice(a),f=t.coordinateToPrice(c);if(p!=null&&f!=null){let b=Math.min(p,f),m=Math.max(p,f);if(m>b){let y=t.priceScale();y.setAutoScale(!1),y.setVisibleRange({from:b,to:m})}}},formatTime:r=>{let l=s.options().localization.timeFormatter;if(l)return l(r);let a=Bt(r);if(a==null)return String(r);let c=s.options(),h=new Date(a*1e3),u=new Intl.DateTimeFormat(c.localization.locale,{month:"short",timeZone:"UTC"}).format(h),d=`${h.getUTCDate()} ${u} '${String(h.getUTCFullYear()%100).padStart(2,"0")}`;if(!c.timeScale.timeVisible)return d;let p=b=>String(b).padStart(2,"0"),f=`${p(h.getUTCHours())}:${p(h.getUTCMinutes())}${c.timeScale.secondsVisible?`:${p(h.getUTCSeconds())}`:""}`;return`${d}   ${f}`},timeInfo:()=>n(),timeAxis:()=>{let r=s.options().layout;return{height:s.timeScale().height(),width:s.timeScale().width(),fontSize:r.fontSize,fontFamily:r.fontFamily}}}}function Bt(s){if(typeof s=="number")return s;if(typeof s=="string"){let t=Date.parse(s);return Number.isFinite(t)?t/1e3:null}return typeof s=="object"&&s!==null&&"year"in s?Date.UTC(s.year,s.month-1,s.day)/1e3:null}function Dn(s){if(s.length<2)return 86400;let t=[];for(let e=Math.max(1,s.length-50);e<s.length;e++){let i=Bt(s[e-1].time),n=Bt(s[e].time);i!=null&&n!=null&&n>i&&t.push(n-i)}return t.length===0?86400:(t.sort((e,i)=>e-i),t[Math.floor(t.length/2)])}function $h(s,t,e){let i=s.length,n=Bt(s[0].time),o=Bt(s[i-1].time);if(n==null||o==null)return null;let r=e?.timeKey??(a=>a),l=r(t);if(l>=r(o)){if(e)return i-1+e.slots(t,o);if(t<=o)return i-1;let a=Dn(s);return a>0?i-1+Math.floor((t-o)/a):null}if(l<r(n)){if(e!=null&&e.pastSlots)return-e.pastSlots(t,n);let a=Dn(s);return a>0?(t-n)/a:null}return gv(s,l,r)}function gv(s,t,e){let i=0,n=s.length-1;for(;i<n;){let o=i+n+1>>1,r=Bt(s[o].time);r!=null&&e(r)<=t?i=o:n=o-1}return i}function vv(s,t){let e=s.timeScale(),i=Math.floor(t),n=e.logicalToCoordinate(i);if(n==null)return null;let o=t-i;if(o===0)return n;let r=e.logicalToCoordinate(i+1);return r==null?n:n+o*(r-n)}function xv(s,t){if(s.length===0)return null;let e=Bt(t);if(e==null)return s[0];let i=s[0],n=1/0;for(let o of s){let r=Bt(o.time);if(r==null)continue;let l=Math.abs(r-e);l<n&&(i=o,n=l)}return i}var Fh="#1e53e5";function wv(s,t,e){let i={clips:new Map,grads:new Map};for(let n of t)yl(s,n,e,i)}function yl(s,t,e,i){switch(t.t){case"clip":{let r=t.polys;i.clips.set(t.name,l=>{let a=new Path2D;a.rect(-1e5,-1e5,2*1e5,2*1e5);for(let c of r)if(c.length){a.moveTo(c[0].x,c[0].y);for(let h=1;h<c.length;h++)a.lineTo(c[h].x,c[h].y);a.closePath()}l.clip(a,"evenodd")});return}case"clipRect":{let{x:r,y:l,w:a,h:c}=t;i.clips.set(t.name,h=>{let u=new Path2D;u.rect(r,l,a,c),h.clip(u)});return}case"radialGradient":{let r=s.createRadialGradient(t.cx,t.cy,0,t.cx,t.cy,t.r);for(let l of t.stops)r.addColorStop(l.offset,Cd(l.color,l.opacity));i.grads.set(t.name,r);return}case"hit":case"hitPath":return;case"anchors":Tv(s,t.pts,t.squares,e.anchors);return}let n="clip"in t&&t.clip?i.clips.get(t.clip):void 0,o=!!n||t.t==="group"||"transform"in t&&!!t.transform;switch(o&&s.save(),n&&n(s),t.t){case"line":{let r=new Path2D;r.moveTo(t.a.x,t.a.y),r.lineTo(t.b.x,t.b.y),Oi(s,r,t,i,!1);break}case"polyline":case"polygon":{let r=new Path2D;t.pts.forEach((l,a)=>a===0?r.moveTo(l.x,l.y):r.lineTo(l.x,l.y)),t.t==="polygon"&&t.pts.length&&r.closePath(),Oi(s,r,t,i,!0);break}case"path":{t.transform&&ol(s,t.transform),Oi(s,new Path2D(t.d),t,i,!0);break}case"rect":{if(t.w<0||t.h<0)break;let r=new Path2D,l=Math.min(t.rx??t.ry??0,t.w/2),a=Math.min(t.ry??t.rx??0,t.h/2);l>0||a>0?gl(r,t.x,t.y,t.w,t.h,l,a):r.rect(t.x,t.y,t.w,t.h),Oi(s,r,t,i,!0);break}case"circle":{if(t.r<=0)break;let r=new Path2D;r.arc(t.cx,t.cy,t.r,0,Math.PI*2),Oi(s,r,t,i,!0);break}case"ellipse":{if(t.transform&&ol(s,t.transform),t.rx<=0||t.ry<=0)break;let r=new Path2D;r.ellipse(t.cx,t.cy,t.rx,t.ry,0,0,Math.PI*2),Oi(s,r,t,i,!0);break}case"text":Sv(s,t,e);break;case"image":Cv(s,t,e);break;case"glyph":Lv(s,t,e);break;case"group":{if(t.transform&&ol(s,t.transform),t.opacity!=null&&t.opacity<1){let r=kv(s);if(r){for(let l of t.items)yl(r,l,e,i);s.save(),s.setTransform(1,0,0,1,0,0),s.globalAlpha*=t.opacity,s.drawImage(r.canvas,0,0),s.restore();break}s.globalAlpha*=t.opacity}for(let r of t.items)yl(s,r,e,i);break}}o&&s.restore()}function kv(s){let t=s.canvas.width,e=s.canvas.height;if(!t||!e)return null;let i=document.createElement("canvas");i.width=t,i.height=e;let n=i.getContext("2d");return n?(n.setTransform(s.getTransform()),n):null}function Oi(s,t,e,i,n){let o=e.fillRef?i.grads.get(e.fillRef)??null:n?e.fill??"#000000":null,r=e.stroke,l=e.shadow;if(o&&o!=="none"&&o!=="transparent"&&(s.save(),l&&Ih(s,l),s.globalAlpha*=e.fillOpacity??1,s.fillStyle=o,s.fill(t,e.fillRule==="evenodd"?"evenodd":"nonzero"),s.restore()),r&&r!=="none"&&r!=="transparent"){let a=e.strokeWidth??1;if(a<=0)return;s.save(),l&&(!o||o==="none"||o==="transparent")&&Ih(s,l),s.globalAlpha*=e.strokeOpacity??1,s.strokeStyle=r,s.lineWidth=a,s.lineCap=e.cap??"butt",s.lineJoin=e.join??"miter",s.setLineDash(Mv(e.dash)),s.stroke(t),s.restore()}}function Ih(s,t){s.shadowOffsetX=t.dx,s.shadowOffsetY=t.dy,s.shadowBlur=t.blur,s.shadowColor=t.color}function Mv(s){if(!s||s==="none")return[];let t=s.split(/[\s,]+/).map(Number).filter(e=>Number.isFinite(e)&&e>=0);return!t.length||t.every(e=>e===0)?[]:t.length%2?[...t,...t]:t}function gl(s,t,e,i,n,o,r){s.moveTo(t+o,e),s.lineTo(t+i-o,e),s.ellipse(t+i-o,e+r,o,r,0,-Math.PI/2,0),s.lineTo(t+i,e+n-r),s.ellipse(t+i-o,e+n-r,o,r,0,0,Math.PI/2),s.lineTo(t+o,e+n),s.ellipse(t+o,e+n-r,o,r,0,Math.PI/2,Math.PI),s.lineTo(t,e+r),s.ellipse(t+o,e+r,o,r,0,Math.PI,3*Math.PI/2),s.closePath()}function ol(s,t){let e=/(rotate|translate|scale|matrix)\s*\(([^)]*)\)/g,i;for(;i=e.exec(t);){let n=i[2].split(/[\s,]+/).filter(Boolean).map(Number);switch(i[1]){case"rotate":{let o=(n[0]??0)*Math.PI/180;n.length>=3?(s.translate(n[1],n[2]),s.rotate(o),s.translate(-n[1],-n[2])):s.rotate(o);break}case"translate":s.translate(n[0]??0,n[1]??0);break;case"scale":s.scale(n[0]??1,n[1]??n[0]??1);break;case"matrix":s.transform(n[0],n[1],n[2],n[3],n[4],n[5]);break}}}function Sv(s,t,e){let i=t.pre?t.text:t.text.replace(/\s+/g," ").trim();if(!i)return;s.save(),t.opacity!=null&&(s.globalAlpha*=t.opacity);let n=t.weight==="bold"?700:t.weight??400;s.font=`${t.fontStyle==="italic"?"italic ":""}${n} ${t.size}px ${t.family??e.fontFamily}`,s.textAlign=t.anchor==="middle"?"center":t.anchor==="end"?"right":"left";let o=t.y;t.baseline==="central"?(s.textBaseline="alphabetic",o+=_v(s)):s.textBaseline=t.baseline==="middle"?"middle":t.baseline==="hanging"?"hanging":"alphabetic",s.fillStyle=t.fill??"#000000",s.fillText(i,t.x,o),s.restore()}var Ph=new Map;function _v(s){let t=Ph.get(s.font);if(t==null){let e=s.measureText("H");t=(e.fontBoundingBoxAscent-e.fontBoundingBoxDescent)/2,Ph.set(s.font,t)}return t}var Bh=new Map;function _d(s,t){let e=Bh.get(s);return e||(e=new Image,e.onload=()=>{var i;return(i=t.onAsyncLoad)==null?void 0:i.call(t)},e.src=s,Bh.set(s,e)),e.complete&&e.naturalWidth>0?e:null}function Cv(s,t,e){if(!t.href)return;let i=_d(t.href,e);if(i){if(s.save(),t.opacity!=null&&(s.globalAlpha*=t.opacity),t.stretch)s.drawImage(i,t.x,t.y,t.w,t.h);else{let n=Math.min(t.w/i.naturalWidth,t.h/i.naturalHeight),o=i.naturalWidth*n,r=i.naturalHeight*n;s.drawImage(i,t.x+(t.w-o)/2,t.y+(t.h-r)/2,o,r)}s.restore()}}function Lv(s,t,e){let i=t.glyph.trim();if(i){if(i.startsWith("<svg")){let n=i.replace(/currentColor/g,t.color);/xmlns=/.test(n)||(n=n.replace("<svg",'<svg xmlns="http://www.w3.org/2000/svg"'));let o=_d(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(n)}`,e);o&&s.drawImage(o,t.x,t.y,t.size,t.size);return}s.save(),s.font=`${t.size-4}px ${e.fontFamily}`,s.textAlign="center",s.textBaseline="middle",s.fillStyle=t.color,s.fillText(i,t.x+t.size/2,t.y+t.size/2),s.restore()}}function Tv(s,t,e,i){let n=i.selected?2:1;t.forEach((o,r)=>{let l=!!(e!=null&&e.includes(r));if(s.save(),i.hovered===r){s.strokeStyle=Cd(Fh,.2),s.lineWidth=3;let c=new Path2D;l?gl(c,o.x-6-1.5,o.y-6-1.5,15,15,4.5,4.5):c.arc(o.x,o.y,6+1.5,0,Math.PI*2),s.stroke(c)}let a=new Path2D;if(l){let c=12-n;gl(a,o.x-6+n/2,o.y-6+n/2,c,c,3,3)}else a.arc(o.x,o.y,6-n/2,0,Math.PI*2);s.fillStyle=i.fillAt(o.y),s.fill(a),s.strokeStyle=Fh,s.lineWidth=n,s.stroke(a),s.restore()})}function Cd(s,t){if(t>=1)return s;let e=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(s);if(e){let n=e[1].length===3?e[1].split("").map(r=>r+r).join(""):e[1],o=parseInt(n,16);return`rgba(${o>>16}, ${o>>8&255}, ${o&255}, ${t})`}let i=/^rgba?\(([^)]*)\)$/i.exec(s);if(i){let[n,o,r,l]=i[1].split(/[\s,/]+/).filter(Boolean).map(Number);return`rgba(${n}, ${o}, ${r}, ${(l??1)*t})`}return s}var Pe=s=>s.pointerType==="touch"||s.pointerType==="pen",Rv=()=>`dw_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`,qn=class{constructor(t,e,i={}){ot(this,"chart"),ot(this,"series"),ot(this,"opts"),ot(this,"coords"),ot(this,"primitive"),ot(this,"el"),ot(this,"listeners",{change:new Set,add:new Set,update:new Set,remove:new Set,selection:new Set,tool:new Set,visibility:new Set,textEdit:new Set,gestureEnd:new Set,tableEdit:new Set}),ot(this,"list",[]),ot(this,"selected",[]),ot(this,"visible",!0),ot(this,"hovered",null),ot(this,"spec",null),ot(this,"glyph"),ot(this,"pending",[]),ot(this,"cursor",null),ot(this,"gesture",null),ot(this,"tableUi",null),ot(this,"hoverCursor",null),ot(this,"keyShift",!1),ot(this,"keyCtrl",!1),ot(this,"ptrShift",!1),ot(this,"ptrCtrl",!1),ot(this,"savedScroll",null),ot(this,"gestureOff",[]),ot(this,"touchGuardOff",null),ot(this,"heldTouches",null),ot(this,"heldTouchesOff",null),ot(this,"releaseWanted",!1),ot(this,"lastTouch",!1),ot(this,"lastTouchLike",!1),ot(this,"cancelTap",null),ot(this,"off",[]),this.chart=t,this.series=e,this.opts={magnet:"off",...i};let n=i.bars??(()=>Ev(e));this.coords=yv(t,e,n,()=>[],i.timeInfo),i.formatLabel&&(this.coords.formatLabel=i.formatLabel),this.primitive=new vl(this),e.attachPrimitive(this.primitive),this.el=t.chartElement(),this.listen(this.el,"pointerdown",o=>this.onPointerDown(o),!0),this.listen(this.el,"pointermove",o=>this.onHover(o)),this.listen(this.el,"pointerleave",()=>{this.hoverCursor=null,this.setHover(null)}),this.listen(this.el,"dblclick",o=>this.onDoubleClick(o),!0),i.keyboard!==!1&&(this.listen(window,"keydown",o=>this.onKey(o)),this.listen(window,"keyup",o=>this.onKey(o))),this.listen(window,"blur",()=>{this.keyShift=this.keyCtrl=this.ptrShift=this.ptrCtrl=!1}),this.off.push($b(()=>{var o;for(let r of this.list)r.kind==="image"&&Pb((o=r.image)==null?void 0:o.name)&&this.remove(r.id);this.redraw()}))}on(t,e){return this.listeners[t].add(e),()=>this.listeners[t].delete(e)}setTool(t,e={}){let i=t?rl(t)??null:null;i&&this.setDrawingsVisible(!0),this.spec=i,this.glyph=e.glyph,this.pending=[],this.cursor=null,this.emit("tool",i?i.kind:null),this.redraw()}tool(){var t;return((t=this.spec)==null?void 0:t.kind)??null}cancelPending(){this.pending.length&&(this.pending=[],this.cursor=null,this.redraw())}setMagnet(t){this.opts.magnet=t}setInterval(t){this.opts.interval=t,this.dropHidden(),this.redraw()}setDrawingsVisible(t){this.visible!==t&&(this.visible=t,t||(this.spec&&this.setTool(null),this.dropHidden()),this.emit("visibility",t),this.redraw())}drawingsVisible(){return this.visible}setStayInDrawingMode(t){this.opts.stayInDrawingMode=t}setTouchHitTolerance(t){this.opts.touchHitTolerance=t}setInteractive(t){this.opts.interactive=t,!t&&(this.pending=[],this.hoverCursor=null,this.cursor=null,this.setHover(null),this.selected.length&&this.select([]),this.redraw())}setFormatLabel(t){this.coords.formatLabel=t,this.redraw()}drawings(){return this.list}get(t){return this.list.find(e=>e.id===t)}add(t){let e={id:Rv(),style:Vi(t.kind),...t};return this.list=[...this.list,e],this.emit("add",e),this.changed(),e.id}update(t){let e=this.get(t.id);e&&(this.list=this.list.map(i=>i.id===t.id?t:i),this.dropHidden(),this.emit("update",t,e),this.changed())}setHidden(t,e){let i=this.get(t);!i||!!i.hidden===e||this.update({...i,hidden:e})}remove(t){let e=this.get(t);e&&(this.list=this.list.filter(i=>i.id!==t),this.selected.includes(t)&&this.select(this.selected.filter(i=>i!==t)),this.emit("remove",e),this.changed())}clear(){this.list=[],this.select([]),this.changed()}bringToFront(t){this.reorder(t,this.list.length-1)}sendToBack(t){this.reorder(t,0)}select(t){this.selected=t.filter(e=>this.get(e)),this.tableUi&&!this.selected.includes(this.tableUi.id)&&(this.tableUi=null),this.emit("selection",this.selected),this.redraw()}selection(){return this.selected}addImage(t){let{w:e,h:i}=this.paneSize(),n=dt(this.coords,{x:e/2,y:i/2});if(!n)return null;let o=Vi("image"),r=this.add({kind:"image",points:[n],image:{name:t.name,...Ab(t.width,t.height,e,i)},style:{...o,transparency:t.transparency??o.transparency}});return this.select([r]),r}toggleAnchored(t){let e=this.get(t);if(!e)return!1;let i=bv(e,this.coords,this.paneSize());return i?(this.update(i),this.emit("gestureEnd"),!0):!1}tableState(){return this.tableUi}setTableCellText(t,e,i){let n=this.get(t);n?.kind==="table"&&this.update({...n,style:{...n.style,...zb(n.style,e,i)}})}endTableEdit(){this.tableUi&&(this.tableUi={...this.tableUi,editing:!1}),this.redraw()}tableOp(t,e){var i,n;let o=this.get(t);if(o?.kind!=="table")return;let r=((i=this.tableUi)==null?void 0:i.id)===t?this.tableUi.cell:null;if(e==="insert-column"||e==="insert-row")this.update({...o,style:{...o.style,...Lb(o.style,e==="insert-row"?"row":"column",r)}});else{let l=e==="remove-row"?"row":"column";if(!r||!Tb(o.style,l))return;let a=Rb(o.style,l,r);this.update({...o,style:{...o.style,...a.patch}}),this.tableUi={id:t,cell:a.cell,editing:((n=this.tableUi)==null?void 0:n.editing)??!1,edge:null}}this.emit("gestureEnd")}exportJSON(){return JSON.stringify(this.list)}importJSON(t){let e=typeof t=="string"?JSON.parse(t):t;return this.list=Og(e),this.select([]),this.changed(),this.list.length}redraw(){this.primitive.requestUpdate()}destroy(){this.endGesture(),this.releaseChart(!0);for(let t of[...this.gestureOff])t();for(let t of this.off)t();this.series.detachPrimitive(this.primitive)}scenes(t,e){var i,n;let o=[],r=this.coords,l={w:t,h:e};for(let c of this.list){if(!this.shown(c))continue;let h=Ni(r,c,l);if(!h)continue;let u=this.selected.includes(c.id),d=((i=this.hovered)==null?void 0:i.id)===c.id&&!c.locked,p=u||d&&!this.spec,f=c.kind==="table"&&u&&((n=this.tableUi)==null?void 0:n.id)===c.id?this.tableUi:null,b=sl(c,h,{w:t,h:e,coords:r,selected:p&&!c.locked,hovered:d,textSelected:u,tableUi:f});o.push({scene:b,selected:u,hoveredAnchor:d?this.hovered.anchor:-1}),u&&c.locked&&o.push({scene:Ng(h,c.style.color),selected:u,hoveredAnchor:-1})}let a=this.previewScene(t,e);return a&&o.push({scene:a,selected:!1,hoveredAnchor:-1}),o}axisViews(){let t=[],e=[],i=this.coords,n=this.paneSize(),o=this.series.priceFormatter();for(let r of this.list){if(!this.shown(r))continue;let l=Ni(i,r,n);if(!l)continue;let a=Dm(r,l,i);for(let c of a.price){let h=i.priceToY(c.price);h!=null&&t.push(Ah(h,o.format(c.price),c.back,c.color))}for(let c of a.time){let h=i.timeToX(c.time);h!=null&&e.push(Ah(h,i.formatTime(c.time),c.back,c.color))}}return{price:t,time:e}}hoveredId(){var t;return((t=this.hovered)==null?void 0:t.id)??null}cursorAt(){var t;return this.opts.interactive===!1?null:this.spec?"crosshair":(t=this.gesture)!=null&&t.active?this.gesture.mode.hit==="body"?"move":this.hoverCursor:this.hoverCursor}fontFamily(){return this.opts.fontFamily??this.chart.options().layout.fontFamily}backgroundAt(t,e){let i=this.chart.options().layout.background;return i.type==="gradient"&&i.topColor&&i.bottomColor?$v(i.topColor,i.bottomColor,e>0?Math.max(0,Math.min(1,t/e)):0):i.color??"#ffffff"}listen(t,e,i,n=!1){t.addEventListener(e,i,n),this.off.push(()=>t.removeEventListener(e,i,n))}emit(t,...e){for(let i of this.listeners[t])i(...e)}changed(){this.emit("change",this.list),this.redraw()}reorder(t,e){let i=this.list.findIndex(r=>r.id===t);if(i<0)return;let n=this.list.slice(),[o]=n.splice(i,1);n.splice(Math.max(0,Math.min(n.length,e)),0,o),this.list=n,this.changed()}shown(t){return this.visible&&!t.hidden&&(this.opts.interval==null||Pf(t.visibility,this.opts.interval))}dropHidden(){let t=e=>{let i=this.get(e);return!!i&&this.shown(i)};this.hovered&&!t(this.hovered.id)&&(this.hovered=null,this.hoverCursor=null),this.selected.every(t)||this.select(this.selected.filter(t))}paneSize(){try{let t=this.chart.paneSize(this.series.getPane().paneIndex());return{w:t.width,h:t.height}}catch{return{w:0,h:0}}}toPane(t){let{w:e,h:i}=this.paneSize();return{x:Math.min(Math.max(t.x,0),e),y:Math.min(Math.max(t.y,0),i)}}placementPoint(t){return this.opts.clampToPane&&this.spec&&this.pending.length?this.toPane(t):t}panePoint(t){let e=(this.series.getPane().getHTMLElement()??this.el).getBoundingClientRect(),i=this.chart.priceScale("left").width(),n=this.el.getBoundingClientRect().left;return{x:t.clientX-n-i,y:t.clientY-e.top}}magnet(){var t;let e=this.opts.magnet??"off",i=e==="strong"?"strong":"weak",n=this.pending.length>0||!!((t=this.gesture)!=null&&t.active)&&this.gesture.mode.hit==="handle";return this.shift&&n?{enabled:!1,mode:i}:this.ctrl?{enabled:e==="off",mode:"strong"}:{enabled:e!=="off",mode:i}}snapFn(){let t=this.magnet();return t.enabled?e=>this.magnetOf(e,t.mode)??e:e=>e}magnetOf(t,e){let i=this.opts.magnetSource;return i?Kg(t,this.coords,e,i):Hg(t,this.coords,e)}dataAt(t){let e=dt(this.coords,t);return e?this.snapFn()(e):null}aimAt(t){let e=this.magnet();if(!e.enabled)return t;let i=dt(this.coords,t),n=i?this.magnetOf(i,e.mode):null;return n&&Tt(this.coords,n)||t}hitTopmost(t,e,i){let{w:n,h:o}=this.paneSize();if(t.x<0||t.x>n||t.y<0||t.y>o)return null;let r=h=>u=>{if(!this.shown(u))return null;let d=Ni(this.coords,u,{w:n,h:o});return d?Am(u,d,t,n,o,this.coords,this.selected.includes(u.id),h):null},l=i?this.opts.touchHitTolerance:void 0,a=null;if(l!=null&&l>6){let h=fh(this.list,r(),{fills:!1});h&&(a={item:h.item,hit:r(l)(h.item)??h.hit})}a??(a=fh(this.list,r(l),{fills:e}));let c=a&&Ni(this.coords,a.item,{w:n,h:o});return a&&c?{drawing:a.item,mode:a.hit,pts:c}:null}setHover(t){var e,i;((e=this.hovered)==null?void 0:e.id)===t?.id&&((i=this.hovered)==null?void 0:i.anchor)===t?.anchor||(this.hovered=t,this.redraw())}holdChart(t){if(this.savedScroll)return;let e=this.chart.options();if(this.savedScroll={handleScroll:structuredClone(e.handleScroll),handleScale:structuredClone(e.handleScale)},this.chart.applyOptions({handleScroll:!1,handleScale:!1}),Pe(t)){let i=n=>n.preventDefault();this.el.addEventListener("touchmove",i,{passive:!1}),this.touchGuardOff=()=>this.el.removeEventListener("touchmove",i),this.opts.secondFingerPinch||this.trackTouches(t.pointerId)}}trackTouches(t){this.heldTouches=new Set([t]);let e=i=>{let n=i;!Pe(n)||!this.heldTouches||(this.heldTouches.delete(n.pointerId),!this.heldTouches.size&&this.releaseWanted&&this.releaseChart())};window.addEventListener("pointerup",e,!0),window.addEventListener("pointercancel",e,!0),this.heldTouchesOff=()=>{window.removeEventListener("pointerup",e,!0),window.removeEventListener("pointercancel",e,!0)}}releaseChart(t=!1){var e,i,n;if(!t&&(e=this.heldTouches)!=null&&e.size){this.releaseWanted=!0;return}this.releaseWanted=!1,(i=this.heldTouchesOff)==null||i.call(this),this.heldTouchesOff=null,this.heldTouches=null,(n=this.touchGuardOff)==null||n.call(this),this.touchGuardOff=null,this.savedScroll&&(this.chart.applyOptions(this.savedScroll),this.savedScroll=null)}gestureListen(t,e,i){t.addEventListener(e,i);let n=()=>{t.removeEventListener(e,i);let o=this.gestureOff.indexOf(n);o>=0&&this.gestureOff.splice(o,1)};return this.gestureOff.push(n),n}onRelease(t,e){let i=r=>{n(),o(),e(r)},n=this.gestureListen(t,"pointerup",i),o=this.gestureListen(t,"pointercancel",i)}get shift(){return this.opts.keyboard===!1?this.ptrShift:this.keyShift}get ctrl(){return this.opts.keyboard===!1?this.ptrCtrl:this.keyCtrl}pointerMods(t){this.ptrShift=!!t.shiftKey,this.ptrCtrl=!!(t.ctrlKey||t.metaKey)}onKey(t){let e=t.type==="keydown";if(t.key==="Shift"?this.keyShift=e:(t.key==="Control"||t.key==="Meta")&&(this.keyCtrl=e),!e||this.opts.interactive===!1)return;let i=t.target;if(!(i&&(i.tagName==="INPUT"||i.tagName==="TEXTAREA"||i.isContentEditable))){if(t.key==="Escape"){if(this.pending.length)this.pending=[],this.redraw(),this.emit("gestureEnd");else if(this.spec)this.setTool(null);else if(this.selected.length)this.select([]);else return;t.preventDefault()}else if((t.key==="Delete"||t.key==="Backspace")&&this.selected.length){let n=this.selected.filter(o=>{var r;return!((r=this.get(o))!=null&&r.locked)});if(!n.length)return;for(let o of n)this.remove(o);t.preventDefault()}}}onHover(t){var e,i;if(this.pointerMods(t),this.opts.interactive===!1||this.gesture||t.buttons)return;let n=this.panePoint(t);if(this.spec){this.cursor=this.placementPoint(n),this.redraw();return}let o=this.hitTopmost(n,t.pointerType==="touch",Pe(t));this.setHover(o?{id:o.drawing.id,anchor:o.mode.hit==="handle"?o.mode.handleIndex:-1}:null);let r=o?.drawing.kind==="table"&&o.mode.hit==="handle"?wu(o.mode.handleIndex):null,l=this.tableUi;o?.drawing.kind==="table"&&this.selected.includes(o.drawing.id)?((((e=l?.edge)==null?void 0:e.row)??-1)!==(r?.row??-1)||(((i=l?.edge)==null?void 0:i.col)??-1)!==(r?.col??-1)||l?.id!==o.drawing.id)&&(this.tableUi=l&&l.id===o.drawing.id?{...l,edge:r}:{id:o.drawing.id,cell:null,editing:!1,edge:r},this.redraw()):l!=null&&l.edge&&(this.tableUi={...l,edge:null},this.redraw()),this.hoverCursor=o?o.drawing.locked?"default":r?r.col!=null&&r.row!=null?"default":r.col!=null?"ew-resize":"ns-resize":o.mode.hit==="handle"?dv(o.pts[o.mode.handleIndex]??n,o.pts):this.selected.includes(o.drawing.id)?"move":"pointer":null}onPointerDown(t){var e,i,n;if(this.opts.interactive===!1||t.button!==0)return;if(Pe(t)&&t.isPrimary===!1){(e=this.heldTouches)==null||e.add(t.pointerId),this.spec&&this.cancelPlacement(),(i=this.cancelTap)==null||i.call(this);return}Pe(t)&&this.heldTouches&&this.releaseChart(!0),this.lastTouch=t.pointerType==="touch",this.lastTouchLike=Pe(t),this.pointerMods(t);let o=this.panePoint(t),{w:r,h:l}=this.paneSize();if(o.x<0||o.x>r||o.y<0||o.y>l){if(!(this.opts.clampToPane&&this.spec&&this.pending.length))return;o=this.toPane(o)}if(this.spec){if(t.stopPropagation(),this.holdChart(t),this.spec.freehand)this.startFreehand(o);else if(Pe(t)&&!(this.pending.length===0&&(this.spec.variableLength||this.spec.pointCount>1)))this.liftPlace(this.spec,o);else{let a=this.pending.length===0;this.placementClick(o),this.opts.dragToPlace&&a&&this.pending.length===1&&!((n=this.spec)!=null&&n.variableLength)?this.dragPlace(this.spec,o):this.onRelease(window,()=>this.releaseChart())}return}this.selectionDown(t,o)}onDoubleClick(t){var e,i;if(this.opts.interactive===!1)return;if((e=this.spec)!=null&&e.variableLength){t.stopPropagation(),this.finishVariable(!1);return}if(this.spec)return;let n=this.hitTopmost(this.panePoint(t),this.lastTouch,this.lastTouchLike);n&&(i=rl(n.drawing.kind))!=null&&i.textEditable&&(t.stopPropagation(),this.emit("textEdit",n.drawing,zv(n.drawing,n.pts)))}placementClick(t){let e=this.spec;if(e.kind==="image")return;let i=t,n=this.pending,o=this.coords;if(e.variableLength&&n.length>=1){let p=f=>{let b=Tt(o,f);return!!b&&Math.hypot(b.x-i.x,b.y-i.y)<fd};if(p(n[n.length-1])){n.length>=2&&this.finishVariable(!1);return}if(e.kind==="polyline"&&n.length>=2&&p(n[0])){this.finishVariable(!0);return}}let r=this.dataAt(i);if(!r)return;let l=this.shift?zh(e.kind,n,r,o):{point:r},a=l.point,c=l.extra?[...n,a,l.extra]:[...n,a];if(e.variableLength||c.length<e.pointCount){this.pending=c,this.cursor=i,this.redraw();return}let{w:h,h:u}=this.paneSize(),d=Rh(e.kind,c,o,{w:h,h:u},{glyph:this.glyph});d&&e.kind==="signpost"&&(d={...d,style:{...Vi("signpost"),signpostPosition:Ou(o,c[0],u)}}),this.pending=[],this.cursor=null,d?this.placeNew(d,e.textEditable?i:null):this.afterPlacement()}dragPlace(t,e){let i=this.gestureListen(document,"pointermove",n=>{this.pointerMods(n),this.cursor=this.placementPoint(this.panePoint(n)),this.redraw()});this.onRelease(document,n=>{if(i(),this.releaseChart(),n.type==="pointercancel"||this.spec!==t||this.pending.length!==1)return;this.pointerMods(n);let o=this.placementPoint(this.panePoint(n));Math.hypot(o.x-e.x,o.y-e.y)>=Th&&this.placementClick(o)})}liftPlace(t,e){this.cursor=this.placementPoint(e),this.redraw();let i=this.gestureListen(document,"pointermove",n=>{this.pointerMods(n),this.cursor=this.placementPoint(this.panePoint(n)),this.redraw()});this.onRelease(window,n=>{if(i(),this.releaseChart(),this.spec!==t)return;let o=()=>{this.pending.length||this.emit("gestureEnd")};if(n.type==="pointercancel")return o();this.pointerMods(n);let r=this.panePoint(n),{w:l,h:a}=this.paneSize();if(r.x<0||r.x>l||r.y<0||r.y>a){if(!this.opts.clampToPane)return o();r=this.toPane(r)}this.placementClick(r)})}cancelPlacement(){let t=this.gestureOff.length>0||this.pending.length>0;for(let e of[...this.gestureOff])e();this.releaseChart(),this.pending=[],this.cursor=null,this.redraw(),t&&this.emit("gestureEnd")}tapSelect(t,e){let i=performance.now(),n=!1,o=h=>{let u=this.panePoint(h);return Math.hypot(u.x-e.x,u.y-e.y)>=qg},r=this.gestureListen(document,"pointermove",h=>{o(h)&&(n=!0)}),l=()=>{r(),a(),c(),this.cancelTap=null},a=this.gestureListen(document,"pointerup",h=>{l();let u=performance.now()-i>(this.opts.tapMaxDuration??Vg);n||u||o(h)||!this.get(t)||(this.select([t]),this.emit("gestureEnd"))}),c=this.gestureListen(document,"pointercancel",l);this.cancelTap=l}finishVariable(t){let e=this.spec;if(!(e!=null&&e.variableLength)||this.pending.length<2)return;let{w:i,h:n}=this.paneSize(),o=Rh(e.kind,this.pending,this.coords,{w:i,h:n},{closed:t});this.pending=[],this.cursor=null,o?this.placeNew(o,null):this.afterPlacement()}placeNew(t,e){let i=this.add(t);this.opts.stayInDrawingMode||this.select([i]);let n=this.get(i);n&&e&&this.emit("textEdit",n,e),this.afterPlacement()}afterPlacement(){this.emit("gestureEnd"),this.opts.stayInDrawingMode?this.redraw():this.setTool(null)}startFreehand(t){let e=this.spec,i=dt(this.coords,t);if(!i)return;this.pending=[i],this.cursor=t;let n=t,o=l=>{this.pointerMods(l);let a=this.panePoint(l);if(this.cursor=a,Math.hypot(a.x-n.x,a.y-n.y)<Dg)return;let c=dt(this.coords,a);c&&(n=a,this.pending=[...this.pending,c],this.redraw())},r=this.gestureListen(document,"pointermove",l=>o(l));this.onRelease(document,l=>{r(),this.releaseChart();let a=l.type==="pointercancel"?[]:this.pending;this.pending=[],this.cursor=null;let c=a.length>=2?ml(e.kind,a):null;c?this.placeNew(c,null):this.afterPlacement()})}selectionDown(t,e){let i=this.hitTopmost(e,t.pointerType==="touch",Pe(t)),n=t.ctrlKey||t.metaKey;if(!i){!n&&this.selected.length&&this.select([]);return}if(Pe(t)&&!this.selected.includes(i.drawing.id)){this.tapSelect(i.drawing.id,e);return}t.stopPropagation(),this.holdChart(t);let o=this.selected,r=o.includes(i.drawing.id),l=r&&o.length>1;if(!n&&!r&&this.select([i.drawing.id]),i.drawing.locked){n?this.toggle(i.drawing.id):l&&this.select([i.drawing.id]),this.onRelease(window,()=>this.releaseChart());return}let a=this.paneSize(),c=l&&i.mode.hit==="body"?o.map(p=>this.get(p)).filter(p=>!!p&&!p.locked&&this.shown(p)).map(p=>({start:p,startScreen:Ni(this.coords,p,a)})).filter(p=>!!p.startScreen):void 0;this.gesture={id:i.drawing.id,start:i.drawing,startCursor:e,startScreen:i.pts,mode:i.mode,active:!1,group:c,pendingToggle:n,pendingCollapse:!n&&l,pane:a,canDrag:i.mode.hit==="handle"||r};let h=p=>{this.pointerMods(p);let f=this.panePoint(p);this.dragMove(this.opts.clampToPane?this.toPane(f):f)},u=this.gestureListen(document,"pointermove",p=>h(p)),d=()=>{var p,f;u();let b=this.gesture;if(b&&!b.active&&(b.pendingToggle?this.toggle(b.id):b.pendingCollapse&&this.select([b.id]),b.start.kind==="table"&&!n&&(b.mode.hit==="body"&&b.mode.cell&&r?this.openCell(b.start,b.mode.cell):b.mode.hit==="handle"&&b.mode.handleIndex<4&&((p=this.tableUi)==null?void 0:p.id)===b.id&&(this.tableUi={...this.tableUi,cell:null,editing:!1},this.redraw()))),b!=null&&b.active&&b.start.kind==="image"){let m=this.get(b.id);if(((f=m?.image)==null?void 0:f.dx)!=null){let{dx:y,...g}=m.image;this.update({...m,image:g})}}this.endGesture(),this.emit("gestureEnd")};this.onRelease(document,d)}dragMove(t){let e=this.gesture;if(!e)return;if(!e.active){if(!e.canDrag||Math.hypot(t.x-e.startCursor.x,t.y-e.startCursor.y)<Th)return;if(e.pendingToggle&&e.mode.hit==="body"&&!e.group){let{id:n,...o}=e.start;this.add(o),this.select([e.id])}e.active=!0,e.pendingToggle=!1,e.pendingCollapse=!1}if(e.group){let n={dx:t.x-e.startCursor.x,dy:t.y-e.startCursor.y},{dx:o,dy:r}=this.shift?Gl(n.dx,n.dy):n;for(let l of e.group){let a=bl(this.coords,l.start,l.startScreen,o,r,this.paneSize());a&&this.update(a)}return}let i=lv(e,t,this.coords,this.snapFn(),this.shift);i&&this.update(i)}endGesture(){this.gesture=null,this.releaseChart()}openCell(t,e){this.tableUi={id:t.id,cell:e,editing:!0,edge:null},this.redraw();let i=Ni(this.coords,t,this.paneSize());if(!i)return;let n=Pl(t,i[0]),[o,r]=e;this.emit("tableEdit",t,e,{left:n.xs[r],top:n.ys[o],width:n.xs[r+1]-n.xs[r],height:n.ys[o+1]-n.ys[o]})}toggle(t){this.select(this.selected.includes(t)?this.selected.filter(e=>e!==t):[...this.selected,t])}previewScene(t,e){let i=this.spec,n=this.pending,o=this.cursor;if(!i||!n.length||!o)return null;let r=this.coords,l=n.map(p=>Tt(r,p)).filter(p=>!!p);if(!l.length)return null;let a=Vi(i.kind),c=this.aimAt(o),h=l.map(p=>({t:"circle",cx:p.x,cy:p.y,r:3,fill:a.color}));if(!i.variableLength&&!i.freehand&&!Qg.has(i.kind)&&l.length===n.length&&l.length<i.pointCount){let p=this.dataAt(c),f=p&&this.shift?zh(i.kind,n,p,r):null,b=f?f.point:p;if(b){let m=[...n,b];for(f!=null&&f.extra&&m.push(f.extra);m.length<i.pointCount;)m.push(b);let y=ml(i.kind,m),g=y&&i.kind==="gann-square"?gd(y,r):y,v=g?{...g,id:"__preview__",style:a}:null,x=v?md(r,v.points):null;if(v&&x)return[...sl(v,x,{w:t,h:e,coords:r,selected:!1}),...h]}}if(i.freehand&&l.length>=2)return sl({id:"__preview__",kind:i.kind,points:n,style:a},l,{w:t,h:e,coords:r,selected:!1});let u=l[l.length-1],d=[];return l.length>=2&&d.push({t:"polyline",pts:l,fill:"none",stroke:a.color,strokeWidth:a.width,cap:"round"}),d.push({t:"line",a:u,b:c,stroke:a.color,strokeWidth:a.width,cap:"round"}),[...d,...h]}};function zv(s,t){return(s.kind==="callout"||s.kind==="note")&&t[1]?t[1]:s.kind==="price-note"&&t[1]?{x:(t[0].x+t[1].x)/2,y:(t[0].y+t[1].y)/2}:t[0]}function Ev(s){return s.data().map(t=>{let e=t,i=e.value??e.close??0;return{time:e.time,open:e.open??i,high:e.high??i,low:e.low??i,close:e.close??i,volume:e.volume}})}function $v(s,t,e){let i=/^#([0-9a-f]{6})$/i.exec(s),n=/^#([0-9a-f]{6})$/i.exec(t);if(!i||!n)return s;let o=parseInt(i[1],16),r=parseInt(n[1],16),l=a=>Math.round((o>>a&255)+((r>>a&255)-(o>>a&255))*e);return"#"+(l(16)<<16|l(8)<<8|l(0)).toString(16).padStart(6,"0")}function Ah(s,t,e,i){return{coordinate:()=>s,text:()=>t,backColor:()=>e,textColor:()=>i,visible:()=>!0,tickVisible:()=>!0}}var vl=class{constructor(t){ot(this,"m"),ot(this,"request",null),ot(this,"view"),ot(this,"axis",{price:[],time:[]}),this.m=t;let e={draw:i=>this.draw(i)};this.view={zOrder:()=>"top",renderer:()=>e}}attached(t){this.request=t.requestUpdate}detached(){this.request=null}paneViews(){return[this.view]}updateAllViews(){this.axis=this.m.axisViews()}priceAxisViews(){return this.axis.price}timeAxisViews(){return this.axis.time}requestUpdate(){var t;(t=this.request)==null||t.call(this)}hitTest(){let t=this.m.cursorAt();return t?{cursorStyle:t,externalId:`lwcd:${this.m.hoveredId()??""}:${t}`,zOrder:"top"}:null}draw(t){t.useMediaCoordinateSpace(({context:e,mediaSize:i})=>{let n=i.width,o=i.height;e.save(),e.beginPath(),e.rect(0,0,n,o),e.clip();let r=this.m.fontFamily(),l=c=>this.m.backgroundAt(c,o),a=()=>this.requestUpdate();for(let c of this.m.scenes(n,o))wv(e,c.scene,{fontFamily:r,anchors:{fillAt:l,selected:c.selected,hovered:c.hoveredAnchor},onAsyncLoad:a});e.restore()})}};var Fv='"Inter", "PingFang SC", "Microsoft YaHei UI", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif',Iv=[{kind:null,label:"\u9009\u62E9 / \u79FB\u52A8 (Esc)",label_en:"Select / Move (Esc)",svg:'<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 2.5l4.2 11 1.6-4.2 4.2-1.6-10-5.2z"/></svg>'},{kind:"trend-line",label:"\u8D8B\u52BF\u7EBF",label_en:"Trend Line",svg:'<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><line x1="2.5" y1="12.5" x2="13.5" y2="3.5"/><circle cx="3" cy="12" r="1.4" fill="currentColor"/><circle cx="13" cy="4" r="1.4" fill="currentColor"/></svg>'},{kind:"ray",label:"\u5C04\u7EBF",label_en:"Ray",svg:'<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><line x1="2.5" y1="12.5" x2="14" y2="3"/><circle cx="3" cy="12" r="1.4" fill="currentColor"/><polyline points="10.5,3 14,3 13.5,6.5"/></svg>'},{kind:"horizontal-line",label:"\u6C34\u5E73\u652F\u6491/\u963B\u529B\u7EBF",label_en:"Horizontal Support/Resistance",svg:'<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><line x1="1.5" y1="8" x2="14.5" y2="8"/><circle cx="8" cy="8" r="1.5" fill="currentColor"/></svg>'},{kind:"parallel-channel",label:"\u5E73\u884C\u901A\u9053 (3\u70B9)",label_en:"Parallel Channel (3-pt)",svg:'<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><line x1="2" y1="9.5" x2="12" y2="3"/><line x1="4" y1="13" x2="14" y2="6.5"/><line x1="3" y1="11.2" x2="13" y2="4.8" stroke-dasharray="2 2" opacity="0.65"/></svg>'},{kind:"rectangle",label:"\u77E9\u5F62\u533A\u95F4",label_en:"Rectangle",svg:'<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><rect x="2.5" y="4" width="11" height="8" rx="1" fill="currentColor" fill-opacity="0.14"/></svg>'},{kind:"fib-retracement",label:"\u6590\u6CE2\u90A3\u5951\u56DE\u64A4",label_en:"Fib Retracement",svg:'<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><line x1="2" y1="3" x2="14" y2="3"/><line x1="2" y1="6.5" x2="14" y2="6.5" stroke-dasharray="2 1.5"/><line x1="2" y1="9.8" x2="14" y2="9.8" stroke-dasharray="2 1.5"/><line x1="2" y1="13" x2="14" y2="13"/></svg>'},{kind:"price-range",label:"\u4EF7\u683C\u6D4B\u8DDD",label_en:"Price Range",svg:'<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="2.5" x2="8" y2="13.5"/><polyline points="5.5,5 8,2.5 10.5,5"/><polyline points="5.5,11 8,13.5 10.5,11"/><line x1="3" y1="2.5" x2="13" y2="2.5" opacity="0.45"/><line x1="3" y1="13.5" x2="13" y2="13.5" opacity="0.45"/></svg>'},{kind:"long-position",label:"\u591A\u5934\u4ED3\u4F4D (Long)",label_en:"Long Position",svg:'<svg viewBox="0 0 16 16" width="13" height="13" fill="none"><rect x="2.5" y="2.5" width="11" height="6" rx="0.8" fill="#10b981" fill-opacity="0.26" stroke="#10b981" stroke-width="1.3"/><rect x="2.5" y="8.5" width="11" height="5" rx="0.8" fill="#ef4444" fill-opacity="0.22" stroke="#ef4444" stroke-width="1.3"/><line x1="2" y1="8.5" x2="14" y2="8.5" stroke="currentColor" stroke-width="1.3"/></svg>'},{kind:"short-position",label:"\u7A7A\u5934\u4ED3\u4F4D (Short)",label_en:"Short Position",svg:'<svg viewBox="0 0 16 16" width="13" height="13" fill="none"><rect x="2.5" y="2.5" width="11" height="5" rx="0.8" fill="#ef4444" fill-opacity="0.22" stroke="#ef4444" stroke-width="1.3"/><rect x="2.5" y="7.5" width="11" height="6" rx="0.8" fill="#10b981" fill-opacity="0.26" stroke="#10b981" stroke-width="1.3"/><line x1="2" y1="7.5" x2="14" y2="7.5" stroke="currentColor" stroke-width="1.3"/></svg>'},{kind:"text",label:"\u6587\u5B57\u6807\u6CE8",label_en:"Text Note",svg:'<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 4h9M8 4v9M6 13h4"/></svg>'}],Pv='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11.3 2.7a1.5 1.5 0 0 1 2.1 2.1L5.8 12.4 2.5 13.5l1.1-3.3 7.7-7.5z"/></svg>',Bv='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 3v5a3.5 3.5 0 0 0 7 0V3"/><line x1="4.5" y1="5.5" x2="6.5" y2="5.5"/><line x1="9.5" y1="5.5" x2="11.5" y2="5.5"/></svg>',Av='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M1.8 8s2.3-4.2 6.2-4.2S14.2 8 14.2 8s-2.3 4.2-6.2 4.2S1.8 8 1.8 8z"/><circle cx="8" cy="8" r="1.7"/></svg>',Nv='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 2l12 12M6.7 6.8a1.8 1.8 0 0 0 2.5 2.5M4.4 4.6C2.8 5.7 1.8 8 1.8 8s2.3 4.2 6.2 4.2c1.2 0 2.3-.3 3.2-.9M11.7 11.3C13.3 10.2 14.2 8 14.2 8s-2.3-4.2-6.2-4.2c-.5 0-1 .1-1.5.2"/></svg>',Ov='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4.5h10M6 4.5V3h4v1.5M4.5 4.5l.7 8.5h5.6l.7-8.5"/></svg>',Wv='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4.5h10M6 4.5V3h4v1.5M4.5 4.5l.7 8.5h5.6l.7-8.5M6.8 7.2l2.4 3.6M9.2 7.2l-2.4 3.6"/></svg>',Dv='<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 2.5l1.2 2.8 2.8 1.2-2.8 1.2-1.2 2.8-1.2-2.8-2.8-1.2 2.8-1.2z"/><path d="M10.5 10.5l3 3M13.5 10.5l-3 3"/></svg>';function qv(s,t){if(typeof s!="string"||!/^\d{4}-\d{2}-\d{2}$/.test(s))return s;let e=new Date(s+"T00:00:00Z");return Number.isNaN(e.getTime())?s:(e.setUTCDate(e.getUTCDate()+t),e.toISOString().slice(0,10))}function Jn(s){if(typeof s=="number"&&Number.isFinite(s))return s>1e11?s:s*1e3;if(typeof s=="string"){let t=s.trim();if(/^\d{4}-\d{2}-\d{2}$/.test(t))return Date.parse(t+"T00:00:00Z");let e=Date.parse(t);return Number.isFinite(e)?e:NaN}return s&&typeof s=="object"&&Number.isFinite(s.year)&&Number.isFinite(s.month)&&Number.isFinite(s.day)?Date.UTC(s.year,s.month-1,s.day):NaN}function Vv(s){return s==="1w"?70:s==="1M"?240:14}function jv(s){return s==="1w"?7:s==="1M"?30:1.42}function Hv(s,t="1d"){if(!Array.isArray(s))return[];let e=Vv(t);return s.map(i=>{if(!i||typeof i!="object")return i;let n={...i,style:i.style?{...i.style}:void 0};if((n.kind==="long-position"||n.kind==="short-position")&&Array.isArray(n.points)&&n.points.length>=1){let o=n.points[0],r=n.points[1]||o,l=r.time,a=Jn(o.time),c=Jn(l);Number.isFinite(a)&&(!Number.isFinite(c)||c-a<2*864e5)&&(l=typeof o.time=="string"?qv(o.time,e):Math.floor(a/1e3)+e*86400);let h={...n.style||{}};h.profitLevel==null&&r&&Number.isFinite(Number(r.price))&&Number(r.price)!==Number(o.price)&&(h.profitLevel=Math.abs(Number(r.price)-Number(o.price))),h.stopLevel==null&&h.profitLevel!=null&&(h.stopLevel=Number((h.profitLevel*.5).toFixed(4))),h.targetColor||(h.targetColor="#089981"),h.stopColor||(h.stopColor="#f23645"),h.targetTransparency==null&&(h.targetTransparency=78),h.stopTransparency==null&&(h.stopTransparency=78),h.fontSize=h.fontSize||11,n.points=[{time:o.time,price:Number(o.price)},{time:l,price:Number(o.price)}],n.style=h}else if(n.kind==="horizontal-line"||n.kind==="horizontal-ray"){let o={...n.style||{}};o.horzLabelsAlign||(o.horzLabelsAlign="left"),o.vertLabelsAlign||(o.vertLabelsAlign="top"),o.fontSize||(o.fontSize=11),n.style=o}return n})}var Kv=1;async function Qv(s,t="1d"){let e=`/api/market/drawings?secid=${encodeURIComponent(s)}&interval=${encodeURIComponent(t)}`,n=await(await fetch(e)).json();return n&&n.ok&&Array.isArray(n.drawings)?n.drawings:[]}async function Uv(s,t="1d",e=[]){let n=await(await fetch("/api/market/drawings",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({secid:s,interval:t,drawings:e})})).json();return n&&n.ok&&Array.isArray(n.drawings)?n.drawings:e}function Ld(s={}){let t=s.persist!==!1,e=`kdrw_${Kv++}`,i=null,n=[],o=null,r=null,l=null,a=null,c=null,h=!1,u="",d="1d",p=0,f=new Map,b=ee({expanded:!1,activeTool:null,magnet:"off",visible:!0,selectedCount:0,drawingCount:0,aiCount:0,extraRightBars:0,textEditor:{open:!1,id:"",x:0,y:0,value:""}});function m(){let z=0;for(let $ of f.values())$==="ai"&&z++;b.aiCount=z}function y(){if(!i)return[];try{let z=JSON.parse(i.exportJSON()||"[]");return Array.isArray(z)?z.map($=>$&&$.id&&f.has($.id)&&!$.owner?{...$,owner:f.get($.id)}:$):[]}catch{return[]}}function g(z){if(!i)return;let $=Hv(Array.isArray(z)?z:[],d);f.clear();let D=0;for(let K of $)if(K&&K.id&&K.owner&&f.set(K.id,K.owner),K&&(K.kind==="long-position"||K.kind==="short-position")&&Array.isArray(K.points)&&K.points.length>=2){let tt=Jn(K.points[0].time),ct=Jn(K.points[1].time);Number.isFinite(tt)&&Number.isFinite(ct)&&ct>tt&&(D=Math.max(D,(ct-tt)/864e5))}let G=D>0?Math.ceil(D/jv(d))+4:0;b.extraRightBars=Math.min(36,Math.max(0,G)),m(),h=!0;try{$.length?i.importJSON($):i.clear(),b.drawingCount=i.drawings().length,b.selectedCount=i.selection().length}catch{try{i.clear();for(let tt of $)try{i.add(tt)}catch{}b.drawingCount=i.drawings().length}catch{}}finally{h=!1}}function v(){if(l&&(clearTimeout(l),l=null),!a)return c||Promise.resolve();let z=a;a=null;let $=Uv(z.sid,z.iv,z.snapshot).catch(()=>{}).finally(()=>{c===$&&(c=null)});return c=$,$}function x(){if(!t||!u||!i)return;let z=u,$=d,D=y();Si.notifyDrawingsChanged(z,$,D,e),a={sid:z,iv:$,snapshot:D},l&&clearTimeout(l),l=setTimeout(()=>{l=null,v()},320)}function w(z,$,D=null){if(B(),!z||!$)return;let G={magnet:b.magnet,dragToPlace:!0,clampToPane:!0,keyboard:!0,interval:d||"1d",fontFamily:Fv};typeof D=="function"&&(G.bars=D),i=new qn(z,$,G),i.setDrawingsVisible(b.visible),n=[i.on("tool",K=>{b.activeTool=K||null}),i.on("selection",K=>{b.selectedCount=Array.isArray(K)?K.length:0}),i.on("visibility",K=>{b.visible=!!K}),i.on("change",K=>{b.drawingCount=Array.isArray(K)?K.length:0,h||x()}),i.on("gestureEnd",()=>{!h&&a&&v()}),i.on("textEdit",(K,tt)=>{!K||!K.id||(b.textEditor.open=!0,b.textEditor.id=K.id,b.textEditor.x=Math.max(8,Math.round(tt&&tt.x||40)),b.textEditor.y=Math.max(8,Math.round(tt&&tt.y||40)),b.textEditor.value=String(K.text||K.style&&K.style.text||""))})],o=Si.subscribe(K=>{!i||K.sourceId===e||K.secid===u&&K.interval===d&&g(K.drawings)}),r=Si.registerFlusher(v),u&&M(u,d)}async function M(z,$="1d"){let D=String(z||"").trim(),G=String($||"1d").trim()||"1d";if(u=D,d=G,i&&typeof i.setInterval=="function")try{i.setInterval(G)}catch{}if(!i)return;if(!t||!D){g([]);return}let K=Si.getCached(D,G);K&&g(K);let tt=++p;try{let ct=await Qv(D,G);if(tt!==p||u!==D||d!==G)return;Si.notifyDrawingsChanged(D,G,ct,e),g(ct)}catch{}}function _(z){if(!i)return;let $=b.activeTool===z&&z!==null?null:z;i.setTool($),b.activeTool=i.tool()}function C(){b.magnet=b.magnet==="off"?"weak":"off",i&&i.setMagnet(b.magnet)}function L(){let z=!b.visible;b.visible=z,i&&i.setDrawingsVisible(z)}function I(){if(!i)return;let z=i.selection().slice();if(!z.length)return;let $=y();for(let D of z)f.delete(D),i.remove(D);m(),si({message:z.length===1?N("Selected drawing deleted","\u9009\u4E2D\u7684 K \u7EBF\u753B\u7EBF\u5DF2\u88AB\u5220\u9664"):N(`${z.length} drawings deleted`,`${z.length} \u6761 K \u7EBF\u753B\u7EBF\u5DF2\u88AB\u5220\u9664`),onUndo(){i&&(g($),x())}})}function R(){if(!i)return;let z=[];for(let[D,G]of f.entries())G==="ai"&&z.push(D);if(!z.length)return;let $=y();for(let D of z){f.delete(D);try{i.remove(D)}catch{}}m(),si({message:N(`${z.length} AI drawings cleared`,`${z.length} \u6761 AI \u753B\u7EBF\u5DF2\u88AB\u6E05\u9664`),onUndo(){i&&(g($),x())}})}function P(){if(!i)return;let z=y();z.length&&(f.clear(),m(),i.clear(),si({message:N(`All ${z.length} drawings cleared`,`\u5168\u90E8 ${z.length} \u6761 K \u7EBF\u753B\u7EBF\u5DF2\u88AB\u6E05\u7A7A`),onUndo(){i&&(g(z),x())}}))}function O(){if(!b.textEditor.open)return;let z=b.textEditor.id,$=String(b.textEditor.value||"").trim();if(b.textEditor.open=!1,!i||!z)return;let D=i.get(z);if(!D)return;let G={...D.style||{},text:$};i.update({...D,text:$,style:G})}function E(){b.textEditor.open=!1}function j(){b.expanded=!b.expanded,!b.expanded&&i&&i.tool()&&i.setTool(null)}function B(){if(v(),r){try{r()}catch{}r=null}for(let z of n)try{z()}catch{}if(n=[],o){try{o()}catch{}o=null}if(i){try{i.destroy()}catch{}i=null}b.activeTool=null,b.selectedCount=0,b.textEditor.open=!1}return{state:b,attach:w,load:M,setTool:_,toggleMagnet:C,toggleVisible:L,removeSelected:I,clearAi:R,clearAll:P,commitTextEdit:O,cancelTextEdit:E,toggleExpanded:j,detach:B}}var Td={name:"KlineDrawBar",props:{ctrl:{type:Object,required:!0}},setup(s){let t=q(null);function e(){We(()=>{t.value&&(t.value.focus(),t.value.select())})}return{tools:Iv,ICO_PENCIL:Pv,ICO_MAGNET:Bv,ICO_EYE:Av,ICO_EYE_OFF:Nv,ICO_TRASH:Ov,ICO_CLEAR:Wv,ICO_CLEAR_AI:Dv,textInputRef:t,focusInput:e,L:N,isEn:Mt}},watch:{"ctrl.state.textEditor.open"(s){s&&this.focusInput()}},template:`
    <div class="kl-draw-bar" :class="{ 'is-open': ctrl.state.expanded || !!ctrl.state.activeTool || ctrl.state.selectedCount > 0 }" @click.stop @mousedown.stop>
      <button type="button" class="kl-d-btn kl-d-toggle" :class="{ active: ctrl.state.expanded || !!ctrl.state.activeTool }"
              :title="ctrl.state.expanded ? L('Collapse Drawing Bar', '\u6536\u8D77\u753B\u7EBF\u5DE5\u5177\u680F') : (L('K-Line Drawing Tools', 'K\u7EBF\u753B\u7EBF\u5DE5\u5177') + (ctrl.state.drawingCount ? ' (' + ctrl.state.drawingCount + ')' : ''))"
              @click="ctrl.toggleExpanded()">
        <span v-html="ICO_PENCIL"></span>
        <span v-if="!ctrl.state.expanded && ctrl.state.drawingCount > 0" class="kl-d-badge">{{ ctrl.state.drawingCount }}</span>
      </button>
      <template v-if="ctrl.state.expanded || !!ctrl.state.activeTool || ctrl.state.selectedCount > 0">
        <span class="kl-d-sep"></span>
        <button v-for="t in tools" :key="String(t.kind)" type="button" class="kl-d-btn"
                :class="{ active: ctrl.state.activeTool === t.kind }"
                :title="isEn ? t.label_en : t.label" :aria-label="isEn ? t.label_en : t.label"
                @click="ctrl.setTool(t.kind)" v-html="t.svg"></button>
        <span class="kl-d-sep"></span>
        <button type="button" class="kl-d-btn" :class="{ active: ctrl.state.magnet !== 'off' }"
                :title="ctrl.state.magnet !== 'off' ? L('OHLC Magnet: On', '\u78C1\u5438\u5438\u9644 OHLC\uFF1A\u5F00') : L('OHLC Magnet: Off', '\u78C1\u5438\u5438\u9644 OHLC\uFF1A\u5173')"
                @click="ctrl.toggleMagnet()" v-html="ICO_MAGNET"></button>
        <button type="button" class="kl-d-btn" :class="{ muted: !ctrl.state.visible }"
                :title="ctrl.state.visible ? L('Hide All Drawings', '\u9690\u85CF\u5168\u90E8\u753B\u7EBF') : L('Show All Drawings', '\u663E\u793A\u5168\u90E8\u753B\u7EBF')"
                @click="ctrl.toggleVisible()" v-html="ctrl.state.visible ? ICO_EYE : ICO_EYE_OFF"></button>
        <button v-if="ctrl.state.selectedCount > 0" type="button" class="kl-d-btn danger"
                :title="L('Delete Selected (Delete)', '\u5220\u9664\u9009\u4E2D\u753B\u7EBF (Delete)')" @click="ctrl.removeSelected()" v-html="ICO_TRASH"></button>
        <button v-if="ctrl.state.aiCount > 0" type="button" class="kl-d-btn danger"
                :title="L('Clear AI Drawings Only', '\u4EC5\u6E05\u9664 AI \u753B\u7EBF\uFF08\u4FDD\u7559\u624B\u5DE5\u753B\u7EBF\uFF09')" @click="ctrl.clearAi()" v-html="ICO_CLEAR_AI"></button>
        <button v-if="ctrl.state.drawingCount > 0" type="button" class="kl-d-btn danger"
                :title="L('Clear All Drawings', '\u6E05\u7A7A\u672C\u56FE\u5168\u90E8\u753B\u7EBF')" @click="ctrl.clearAll()" v-html="ICO_CLEAR"></button>
      </template>
    </div>
    <div v-if="ctrl.state.textEditor.open" class="kl-draw-text-pop"
         :style="{ left: ctrl.state.textEditor.x + 'px', top: ctrl.state.textEditor.y + 'px' }"
         @click.stop @mousedown.stop>
      <input ref="textInputRef" v-model="ctrl.state.textEditor.value" class="kl-draw-text-inp"
             :placeholder="L('Enter label text, press Enter', '\u8F93\u5165\u6807\u6CE8\u6587\u5B57\uFF0C\u56DE\u8F66\u786E\u8BA4')"
             @keydown.enter.prevent="ctrl.commitTextEdit()"
             @keydown.esc.prevent="ctrl.cancelTextEdit()"
             @blur="ctrl.commitTextEdit()" />
    </div>
  `};function is(s){if(typeof s=="number")return s;let t=String(s||"").trim();if(t.length<=10)return t;let e=t.replace(" ","T")+(t.length===16?":00Z":"Z"),i=Date.parse(e);return Number.isFinite(i)?Math.floor(i/1e3):t.slice(0,10)}function te(s,t="cn"){let e=t!=="intl";return{up:s?e?"#ff453a":"#30d158":e?"#d92d20":"#0f9d58",down:s?e?"#30d158":"#ff453a":e?"#0f9d58":"#d92d20",upAlpha:s?e?"rgba(255,69,58,0.68)":"rgba(48,209,88,0.68)":e?"rgba(217,45,32,0.68)":"rgba(15,157,88,0.68)",downAlpha:s?e?"rgba(48,209,88,0.68)":"rgba(255,69,58,0.68)":e?"rgba(15,157,88,0.68)":"rgba(217,45,32,0.68)",accent:s?"#0a84ff":"#007aff",fg:s?"#e5e5ea":"#1d1d1f",muted:s?"#98989d":"#6e6e73",grid:s?"rgba(255,255,255,0.065)":"rgba(15,23,42,0.06)",border:s?"rgba(255,255,255,0.12)":"rgba(15,23,42,0.10)",tooltipBg:s?"rgba(23,31,46,0.94)":"rgba(255,255,255,0.95)"}}var Rd={name:"TradeKlineReplay",components:{KlineDrawBar:Td},props:{replay:{type:Object,default:null},dark:{type:Boolean,default:!1},colorScheme:{type:String,default:"cn"},focusTrade:{type:Object,default:null}},setup(s){let t=q(null),e=q(null),i=null,n=null,o=null,r=0,l=!1,a=Ld({persist:!1});function c(){a.detach(),r&&(cancelAnimationFrame(r),r=0),o&&(o.disconnect(),o=null),i&&(i.remove(),i=null),n&&(n.remove(),n=null)}function h(){c();let d=t.value,p=s.replay;if(!d||!p||!Array.isArray(p.bars)||!p.bars.length)return;let f=te(s.dark,s.colorScheme),b={attributionLogo:!1,background:{type:pn.Solid,color:"transparent"},textColor:f.muted,fontSize:11,fontFamily:'"PingFang SC", "Microsoft YaHei UI", "Microsoft YaHei", -apple-system, sans-serif'},m={vertLines:{visible:!1},horzLines:{color:f.grid}},y=p.bars.some(w=>String(w.time||"").length>10);i=Yr(d,{width:d.clientWidth||720,height:d.clientHeight||300,layout:b,grid:m,crosshair:{mode:vs.Normal},rightPriceScale:{borderColor:f.border},timeScale:{borderColor:f.border,timeVisible:y,secondsVisible:!1,visible:!p.subpane}});let g=i.addSeries(Uc,{upColor:f.up,downColor:f.down,borderUpColor:f.up,borderDownColor:f.down,wickUpColor:f.up,wickDownColor:f.down});g.setData(p.bars.map(w=>({time:is(w.time),open:w.open,high:w.high,low:w.low,close:w.close})));let v=i.addSeries(Jr,{priceFormat:{type:"volume"},priceScaleId:""});v.priceScale().applyOptions({scaleMargins:{top:.83,bottom:0}}),v.setData(p.bars.map(w=>({time:is(w.time),value:w.volume||0,color:w.close>=w.open?s.colorScheme==="intl"?"rgba(15,157,88,0.20)":"rgba(217,45,32,0.20)":s.colorScheme==="intl"?"rgba(217,45,32,0.20)":"rgba(15,157,88,0.20)"})));for(let w of p.overlays||[]){if(!w.data||!w.data.length)continue;i.addSeries(Gr,{color:w.color||f.accent,lineWidth:1.5,priceLineVisible:!1,lastValueVisible:!1}).setData(w.data.map(_=>({..._,time:is(_.time)})))}if(Array.isArray(p.markers)&&p.markers.length){let w=p.markers.map(M=>({...M,time:is(M.time),color:M.shape==="arrowUp"?f.up:f.down}));Zc(g,w)}a.attach(i,g,()=>p.bars||[]),i.timeScale().fitContent();let x=e.value;if(p.subpane&&p.subpane.data&&p.subpane.data.length&&x){n=Yr(x,{width:x.clientWidth||d.clientWidth||720,height:x.clientHeight||106,layout:b,grid:m,crosshair:{mode:vs.Normal},rightPriceScale:{borderColor:f.border},timeScale:{borderColor:f.border,timeVisible:y,secondsVisible:!1}});let w=null;p.subpane.kind==="bar"?(w=n.addSeries(Jr,{priceLineVisible:!1,lastValueVisible:!1}),w.setData(p.subpane.data.map(M=>({time:is(M.time),value:M.value,color:M.value>=0?f.upAlpha:f.downAlpha})))):(w=n.addSeries(Gr,{color:f.accent,lineWidth:1.5,priceLineVisible:!1,lastValueVisible:!0}),w.setData(p.subpane.data.map(M=>({...M,time:is(M.time)}))));for(let M of p.subpane.levels||[])w.createPriceLine({price:Number(M),color:f.border,lineWidth:1,lineStyle:2,axisLabelVisible:!0});n.timeScale().fitContent(),i.timeScale().subscribeVisibleLogicalRangeChange(M=>{if(!(l||!M||!n)){l=!0;try{n.timeScale().setVisibleLogicalRange(M)}catch{}l=!1}}),n.timeScale().subscribeVisibleLogicalRangeChange(M=>{if(!(l||!M||!i)){l=!0;try{i.timeScale().setVisibleLogicalRange(M)}catch{}l=!1}})}o=new ResizeObserver(()=>{r||(r=requestAnimationFrame(()=>{r=0,i&&d.clientWidth>0&&d.clientHeight>0&&i.applyOptions({width:d.clientWidth,height:d.clientHeight}),n&&e.value&&e.value.clientWidth>0&&e.value.clientHeight>0&&n.applyOptions({width:e.value.clientWidth,height:e.value.clientHeight})}))}),o.observe(d),e.value&&o.observe(e.value)}function u(d){if(!i||!s.replay||!s.replay.bars||!d||!d.entry_date)return;let p=s.replay.bars,f=p.findIndex(g=>g.time>=d.entry_date),b=d.exit_date?p.findIndex(g=>g.time>=d.exit_date):f;if(f<0)return;let m=Math.max(0,f-22),y=Math.min(p.length-1,Math.max(f,b<0?f:b)+22);try{i.timeScale().setVisibleRange({from:p[m].time,to:p[y].time})}catch{}}return rs(()=>We(h)),ls(c),qt(()=>[s.replay,s.dark,s.colorScheme,ii.lang],()=>We(h)),qt(()=>s.focusTrade,d=>{d&&We(()=>u(d))}),{mainHost:t,subHost:e,drawCtrl:a,L:N}},template:`
    <div class="bt-kline-wrap">
      <div v-if="replay" class="bt-kline-head">
        <div class="bt-kline-legend">
          <span class="bt-kl-sym">{{ replay.name }} \xB7 {{ replay.symbol }}</span>
          <span v-for="ov in (replay.overlays || [])" :key="ov.name" class="bt-kl-item">
            <i class="bt-kl-swatch" :style="{ background: ov.color }"></i>{{ ov.name }}
          </span>
          <span class="bt-kl-item"><span class="bt-up">\u25B2</span> {{ L('Buy', '\u4E70\u5165') }}</span>
          <span class="bt-kl-item"><span class="bt-down">\u25BC</span> {{ L('Sell', '\u5356\u51FA') }}</span>
        </div>
        <slot name="right"></slot>
      </div>
      <div class="bt-kline-canvas-wrap" style="position:relative">
        <div ref="mainHost" class="bt-kline-canvas"></div>
        <kline-draw-bar :ctrl="drawCtrl" />
      </div>
      <div v-if="replay && replay.subpane" ref="subHost" class="bt-kline-sub">
        <span class="bt-kline-sub-lbl">{{ replay.subpane.name }}</span>
      </div>
    </div>
  `},zd={name:"QuantStatsSyncedChart",props:{result:{type:Object,required:!0},compareRuns:{type:Array,default:()=>[]},dark:{type:Boolean,default:!1},colorScheme:{type:String,default:"cn"},logScale:{type:Boolean,default:!1},rangeKey:{type:String,default:"ALL"},focusRange:{type:Object,default:null}},setup(s){let t=q(null),e=null,i=null,n=!1,o=!1;function r(){let a=t.value,c=s.result;if(!a||!a.clientWidth||!a.clientHeight||!c||!c.series||!c.series.dates||!c.series.dates.length)return;let h=za();if(!h){n||(n=!0,Ea().then(()=>{n=!1,o||r()}).catch(()=>{n=!1}));return}e||(e=h.init(a));let u=te(s.dark,s.colorScheme),d=c.series.dates,p=d.length,f=0,b=100;if(s.focusRange&&s.focusRange.start){let L=Math.max(0,d.findIndex(P=>P>=s.focusRange.start)-10),I=s.focusRange.end&&s.focusRange.end!=="\u672A\u4FEE\u590D"?d.findIndex(P=>P>=s.focusRange.end):p-1,R=Math.min(p-1,(I<0?p-1:I)+10);f=Math.round(L/Math.max(1,p-1)*100),b=Math.max(f+3,Math.round(R/Math.max(1,p-1)*100))}else if(s.rangeKey!=="ALL"){let L={"1M":22,"3M":65,"6M":130,"1Y":252}[s.rangeKey]||p;f=Math.max(0,Math.round((1-L/Math.max(1,p))*100))}let m=s.logScale?(c.series.nav||[]).map(L=>L!=null&&Number(L)>0?Number(L):null):c.series.nav,y=s.logScale?(c.series.benchmark||[]).map(L=>L!=null&&Number(L)>0?Number(L):null):c.series.benchmark,g=s.logScale?(c.series.excess||[]).map(L=>L!=null&&Number(L)>0?Number(L):null):c.series.excess,v=c.meta&&Array.isArray(c.meta.test_range)?c.meta.test_range[0]:null,x=v&&d.includes(v)?{silent:!0,symbol:"none",lineStyle:{color:u.accent,type:"dashed",width:1},label:{formatter:N("OOS","\u6837\u672C\u5916"),color:u.muted,fontSize:10,position:"insideEndTop"},data:[{xAxis:v}]}:void 0,w=[{name:N("Strategy Equity","\u7B56\u7565\u51C0\u503C"),type:"line",xAxisIndex:0,yAxisIndex:0,data:m,showSymbol:!1,lineStyle:{width:2,color:u.accent},markLine:x,areaStyle:s.logScale?void 0:{color:new h.graphic.LinearGradient(0,0,0,1,[{offset:0,color:s.dark?"rgba(10,132,255,0.22)":"rgba(0,122,255,0.15)"},{offset:1,color:"rgba(0,122,255,0.00)"}])}},{name:N("Benchmark","\u57FA\u51C6"),type:"line",xAxisIndex:0,yAxisIndex:0,data:y,showSymbol:!1,lineStyle:{width:1.3,type:"dashed",color:u.muted}},{name:N("Excess","\u8D85\u989D"),type:"line",xAxisIndex:0,yAxisIndex:0,data:g,showSymbol:!1,lineStyle:{width:1.4,color:"#f59e0b"}}],M=[{name:N("Drawdown","\u56DE\u64A4"),type:"line",xAxisIndex:1,yAxisIndex:1,data:c.series.drawdown,showSymbol:!1,lineStyle:{width:1.2,color:u.down},areaStyle:{color:s.colorScheme==="intl"?"rgba(217,45,32,0.16)":"rgba(15,157,88,0.16)"}}],_=["#8b5cf6","#ec4899","#06b6d4","#f97316","#14b8a6"];(s.compareRuns||[]).forEach((L,I)=>{if(!L||!L.result||!L.result.series)return;let R=_[I%_.length],P=new Map,O=new Map,E=L.result.series.dates||[],j=L.result.series.nav||[],B=L.result.series.drawdown||[];for(let $=0;$<E.length;$++)P.set(E[$],j[$]),O.set(E[$],B[$]);let z=(L.customTitle||L.title||"").slice(0,18);w.push({name:z,type:"line",xAxisIndex:0,yAxisIndex:0,connectNulls:!0,showSymbol:!1,lineStyle:{width:1.6,color:R},data:d.map($=>{let D=P.has($)?P.get($):null;return s.logScale&&D!=null&&D<=0?null:D})}),M.push({name:`${z} ${N("DD","\u56DE\u64A4")}`,type:"line",xAxisIndex:1,yAxisIndex:1,connectNulls:!0,showSymbol:!1,lineStyle:{width:1.1,type:"dashed",color:R},data:d.map($=>O.has($)?O.get($):null)})});let C=c.series.daily_returns||d.map(()=>0);e.setOption({backgroundColor:"transparent",animation:!1,tooltip:{trigger:"axis",axisPointer:{type:"cross",lineStyle:{color:u.border,width:1}},backgroundColor:u.tooltipBg,borderColor:u.border,textStyle:{color:u.fg,fontSize:11}},axisPointer:{link:[{xAxisIndex:"all"}]},legend:{top:0,left:48,right:12,type:"scroll",itemWidth:12,itemHeight:3,textStyle:{color:u.muted,fontSize:11}},grid:[{left:50,right:14,top:26,height:"48%"},{left:50,right:14,top:"58%",height:"16%"},{left:50,right:14,top:"77%",height:"13%"}],xAxis:[{type:"category",gridIndex:0,data:d,boundaryGap:!1,axisLine:{lineStyle:{color:u.border}},axisLabel:{show:!1},axisTick:{show:!1}},{type:"category",gridIndex:1,data:d,boundaryGap:!1,axisLine:{lineStyle:{color:u.border}},axisLabel:{show:!1},axisTick:{show:!1}},{type:"category",gridIndex:2,data:d,boundaryGap:!1,axisLine:{lineStyle:{color:u.border}},axisLabel:{color:u.muted,fontSize:10},axisTick:{show:!1}}],yAxis:[{type:s.logScale?"log":"value",gridIndex:0,scale:!0,splitLine:{lineStyle:{color:u.grid}},axisLabel:{color:u.muted,fontSize:10,formatter:L=>Number(L).toFixed(2)}},{type:"value",gridIndex:1,max:0,splitNumber:2,splitLine:{lineStyle:{color:u.grid}},axisLabel:{color:u.muted,fontSize:9.5,formatter:"{value}%"}},{type:"value",gridIndex:2,splitNumber:2,splitLine:{lineStyle:{color:u.grid}},axisLabel:{color:u.muted,fontSize:9.5,formatter:"{value}%"}}],dataZoom:[{type:"inside",xAxisIndex:[0,1,2],start:f,end:b},{type:"slider",xAxisIndex:[0,1,2],height:13,bottom:2,borderColor:"transparent",backgroundColor:u.grid,fillerColor:s.dark?"rgba(10,132,255,0.20)":"rgba(0,122,255,0.12)",handleSize:"90%",showDetail:!1,start:f,end:b}],series:[...w,...M,{name:N("Daily Return","\u65E5\u6536\u76CA"),type:"bar",xAxisIndex:2,yAxisIndex:2,data:C,itemStyle:{color:L=>Number(L.value)>=0?u.upAlpha:u.downAlpha}}]},!0)}let l=0;return rs(()=>{We(()=>{r(),t.value&&(i=new ResizeObserver(a=>{let c=a[0]&&a[0].contentRect;!c||c.width<=0||c.height<=0||(l&&cancelAnimationFrame(l),l=requestAnimationFrame(()=>{l=0,e?e.resize():r()}))}),i.observe(t.value))})}),ls(()=>{o=!0,l&&cancelAnimationFrame(l),i&&i.disconnect(),e&&(e.dispose(),e=null)}),qt(()=>[s.result,s.compareRuns,s.dark,s.colorScheme,s.logScale,s.rangeKey,s.focusRange,ii.lang],()=>We(r)),{elRef:t}},template:'<div ref="elRef" style="width:100%;height:100%"></div>'};function Ed(s,t,e){if(!s||!s.series||!s.series.dates)return{};let i=te(t,e);return{tooltip:{trigger:"axis",backgroundColor:i.tooltipBg,borderColor:i.border,textStyle:{color:i.fg,fontSize:11}},legend:{top:2,left:8,itemWidth:12,itemHeight:3,textStyle:{color:i.muted,fontSize:10.5}},grid:{left:42,right:42,top:28,bottom:22},xAxis:{type:"category",data:s.series.dates,boundaryGap:!1,axisLine:{lineStyle:{color:i.border}},axisLabel:{color:i.muted,fontSize:10}},yAxis:[{type:"value",splitNumber:3,splitLine:{lineStyle:{color:i.grid}},axisLabel:{color:i.muted,fontSize:10}},{type:"value",splitNumber:3,splitLine:{show:!1},axisLabel:{color:i.muted,fontSize:10}}],series:[{name:N("60D Sharpe","60\u65E5\u590F\u666E"),type:"line",data:s.series.rolling_sharpe||[],showSymbol:!1,lineStyle:{width:1.7,color:i.accent}},{name:N("60D Beta","60\u65E5Beta"),type:"line",yAxisIndex:1,data:s.series.rolling_beta||[],showSymbol:!1,lineStyle:{width:1.3,type:"dashed",color:"#f59e0b"}}]}}function $d(s,t,e){let i=s&&s.return_hist;if(!i||!i.bins||!i.bins.length)return{};let n=te(t,e);return{tooltip:{trigger:"axis",backgroundColor:n.tooltipBg,borderColor:n.border,textStyle:{color:n.fg,fontSize:11}},grid:{left:38,right:14,top:18,bottom:24},xAxis:{type:"category",data:i.bins.map(o=>`${o}%`),axisLine:{lineStyle:{color:n.border}},axisLabel:{color:n.muted,fontSize:10}},yAxis:{type:"value",splitNumber:3,splitLine:{lineStyle:{color:n.grid}},axisLabel:{color:n.muted,fontSize:10}},series:[{name:N("Days","\u4EA4\u6613\u65E5"),type:"bar",data:i.counts,itemStyle:{color:o=>Number(i.bins[o.dataIndex])>=0?n.upAlpha:n.downAlpha,borderRadius:[2,2,0,0]}}]}}function Fd(s,t,e){let i=s&&s.latest_holdings||[];if(!i.length)return null;let n=new Map;for(let l of i){let a=(l.industry||"").trim()||N("Other","\u5176\u4ED6");n.set(a,(n.get(a)||0)+(Number(l.weight)||100/i.length))}if(n.size<1)return null;let o=te(t,e),r=[...n.entries()].sort((l,a)=>l[1]-a[1]).slice(-10);return{tooltip:{trigger:"axis",axisPointer:{type:"shadow"},backgroundColor:o.tooltipBg,borderColor:o.border,textStyle:{color:o.fg,fontSize:11}},grid:{left:86,right:24,top:12,bottom:22},xAxis:{type:"value",splitLine:{lineStyle:{color:o.grid}},axisLabel:{color:o.muted,fontSize:10,formatter:"{value}%"}},yAxis:{type:"category",data:r.map(l=>l[0]),axisLine:{lineStyle:{color:o.border}},axisLabel:{color:o.fg,fontSize:10.5}},series:[{name:N("Weight","\u6743\u91CD"),type:"bar",barMaxWidth:14,data:r.map(l=>Number(l[1].toFixed(1))),itemStyle:{color:o.accent,borderRadius:[0,3,3,0]}}]}}function Id(s,t,e){let i=s&&s.feature_importance||[];if(!i.length)return{};let n=te(t,e),o=[...i].reverse();return{tooltip:{trigger:"axis",axisPointer:{type:"shadow"},backgroundColor:n.tooltipBg,borderColor:n.border,textStyle:{color:n.fg,fontSize:11}},grid:{left:150,right:24,top:8,bottom:20},xAxis:{type:"value",splitLine:{lineStyle:{color:n.grid}},axisLabel:{color:n.muted,fontSize:10,formatter:"{value}%"}},yAxis:{type:"category",data:o.map(r=>r.name||r.factor_id),axisLine:{lineStyle:{color:n.border}},axisLabel:{color:n.fg,fontSize:10.5}},series:[{name:N("Share","\u5360\u6BD4"),type:"bar",data:o.map(r=>r.importance_pct),itemStyle:{color:n.accent,borderRadius:[0,3,3,0]},barMaxWidth:13}]}}function Pd(s,t,e,i){if(!s)return{};let n=te(e,i),o=t==="return"?s.return_grid:t==="maxdd"?s.maxdd_grid:s.sharpe_grid,r=o.map(h=>h[2]).filter(h=>h!=null),l=r.length?Math.min(...r):-1,a=r.length?Math.max(...r):1,c=i==="intl"?["#d92d20","#f59e0b","#94a3b8","#22c55e","#0f9d58"]:["#0f9d58","#64748b","#f59e0b","#ef4444","#d92d20"];return{tooltip:{position:"top",backgroundColor:n.tooltipBg,borderColor:n.border,textStyle:{color:n.fg,fontSize:11},formatter:h=>{let[u,d,p]=h.value;if(p==null)return"-";let f=t==="sharpe"?"":"%";return`${s.x_label} ${s.x_vals[u]} \xB7 ${s.y_label} ${s.y_vals[d]}: <b>${p}${f}</b>`}},grid:{left:62,right:56,top:16,bottom:38},xAxis:{type:"category",name:s.x_label,nameLocation:"middle",nameGap:22,data:s.x_vals.map(String),axisLabel:{color:n.muted,fontSize:10.5}},yAxis:{type:"category",name:s.y_label,data:s.y_vals.map(String),axisLabel:{color:n.muted,fontSize:10.5}},visualMap:{min:l,max:a===l?l+1:a,calculable:!0,orient:"vertical",right:4,top:"center",textStyle:{color:n.muted,fontSize:10},inRange:{color:c}},series:[{name:t,type:"heatmap",data:o,label:{show:!0,fontSize:10,color:"#fff",formatter:h=>h.value[2]==null?"":String(h.value[2])}}]}}function Bd(s,t,e){if(!s||!s.quantile_nav||!s.quantile_nav.dates||!s.quantile_nav.dates.length)return{};let i=te(t,e),n=[i.down,"#f97316","#94a3b8","#38bdf8",i.accent,"#6366f1","#8b5cf6","#ec4899","#14b8a6",i.up],o=Object.keys(s.quantile_nav.curves||{}),r=o.map((l,a)=>({name:l,type:"line",data:s.quantile_nav.curves[l],showSymbol:!1,lineStyle:{width:a===0||a===o.length-1?2:1.15,color:a===0?i.down:a===o.length-1?i.up:n[(a+1)%n.length]}}));return s.quantile_nav.long_short&&s.quantile_nav.long_short.length&&r.push({name:N("Long-Short","\u591A\u7A7A"),type:"line",data:s.quantile_nav.long_short,showSymbol:!1,lineStyle:{width:1.8,type:"dashed",color:i.accent}}),{tooltip:{trigger:"axis",backgroundColor:i.tooltipBg,borderColor:i.border,textStyle:{color:i.fg,fontSize:11}},legend:{top:2,left:8,type:"scroll",itemWidth:11,itemHeight:3,textStyle:{color:i.muted,fontSize:10}},grid:{left:44,right:14,top:28,bottom:22},xAxis:{type:"category",data:s.quantile_nav.dates,boundaryGap:!1,axisLine:{lineStyle:{color:i.border}},axisLabel:{color:i.muted,fontSize:10}},yAxis:{type:"value",scale:!0,splitLine:{lineStyle:{color:i.grid}},axisLabel:{color:i.muted,fontSize:10}},series:r}}function Ad(s,t,e){let i=s&&s.quantile_bars||[];if(!i.length)return{};let n=te(t,e);return{tooltip:{trigger:"axis",backgroundColor:n.tooltipBg,borderColor:n.border,textStyle:{color:n.fg,fontSize:11}},grid:{left:46,right:14,top:18,bottom:24},xAxis:{type:"category",data:i.map(o=>o.quantile||o.label||`Q${o.q}`),axisLine:{lineStyle:{color:n.border}},axisLabel:{color:n.muted,fontSize:10.5}},yAxis:{type:"value",splitNumber:3,splitLine:{lineStyle:{color:n.grid}},axisLabel:{color:n.muted,fontSize:10,formatter:"{value} bps"}},series:[{name:N("Mean Ret","\u5747\u503C\u6536\u76CA"),type:"bar",barMaxWidth:28,data:i.map(o=>o.mean_bps!=null?o.mean_bps:o.value),itemStyle:{color:o=>Number(o.value)>=0?n.upAlpha:n.downAlpha,borderRadius:[3,3,0,0]}}]}}function Nd(s,t,e){let i=s&&s.summary||[];if(!i.length)return{};let n=te(t,e);return{tooltip:{trigger:"axis",backgroundColor:n.tooltipBg,borderColor:n.border,textStyle:{color:n.fg,fontSize:11}},legend:{top:2,left:8,itemWidth:12,itemHeight:3,textStyle:{color:n.muted,fontSize:10.5}},grid:{left:44,right:42,top:28,bottom:22},xAxis:{type:"category",data:i.map(o=>o.period),axisLine:{lineStyle:{color:n.border}},axisLabel:{color:n.muted,fontSize:10.5}},yAxis:[{type:"value",splitNumber:3,splitLine:{lineStyle:{color:n.grid}},axisLabel:{color:n.muted,fontSize:10}},{type:"value",splitNumber:3,splitLine:{show:!1},axisLabel:{color:n.muted,fontSize:10}}],series:[{name:"RankIC",type:"bar",barMaxWidth:24,data:i.map(o=>o.ic_mean),itemStyle:{color:o=>Number(o.value)>=0?n.upAlpha:n.downAlpha,borderRadius:[3,3,0,0]}},{name:"ICIR",type:"line",yAxisIndex:1,data:i.map(o=>o.icir),lineStyle:{width:1.8,color:n.accent}}]}}function Od(s,t,e){if(!s||!s.ic_series||!s.ic_series.dates)return{};let i=te(t,e);return{tooltip:{trigger:"axis",backgroundColor:i.tooltipBg,borderColor:i.border,textStyle:{color:i.fg,fontSize:11}},legend:{top:2,left:8,itemWidth:12,itemHeight:3,textStyle:{color:i.muted,fontSize:10.5}},grid:{left:42,right:42,top:28,bottom:22},xAxis:{type:"category",data:s.ic_series.dates,axisLine:{lineStyle:{color:i.border}},axisLabel:{color:i.muted,fontSize:10}},yAxis:[{type:"value",splitNumber:3,splitLine:{lineStyle:{color:i.grid}},axisLabel:{color:i.muted,fontSize:10}},{type:"value",splitNumber:3,splitLine:{show:!1},axisLabel:{color:i.muted,fontSize:10}}],series:[{name:N("Daily IC","\u65E5IC"),type:"bar",data:s.ic_series.ic,itemStyle:{color:n=>Number(n.value)>=0?i.upAlpha:i.downAlpha}},{name:N("20D MA","20\u65E5\u5747\u503C"),type:"line",data:s.ic_series.ma20,showSymbol:!1,lineStyle:{width:1.4,color:i.accent}},{name:N("Cum IC","\u7D2F\u8BA1IC"),type:"line",yAxisIndex:1,data:s.ic_series.cum,showSymbol:!1,lineStyle:{width:1.7,color:"#f59e0b"}}]}}function Wd(s,t,e){let i=s&&s.factor_hist;if(!i||!i.bins||!i.bins.length)return{};let n=te(t,e);return{tooltip:{trigger:"axis",backgroundColor:n.tooltipBg,borderColor:n.border,textStyle:{color:n.fg,fontSize:11}},grid:{left:38,right:14,top:18,bottom:24},xAxis:{type:"category",data:i.bins,axisLine:{lineStyle:{color:n.border}},axisLabel:{color:n.muted,fontSize:10}},yAxis:{type:"value",splitNumber:3,splitLine:{lineStyle:{color:n.grid}},axisLabel:{color:n.muted,fontSize:10}},series:[{name:N("Symbols","\u6807\u7684\u6570"),type:"bar",data:i.counts,itemStyle:{color:n.accent,borderRadius:[2,2,0,0]}}]}}function Dd(s,t,e){if(!s||!s.names||!s.names.length)return{};let i=te(t,e);return{tooltip:{backgroundColor:i.tooltipBg,borderColor:i.border,textStyle:{color:i.fg,fontSize:11},formatter:n=>`${s.names[n.value[0]]} \xD7 ${s.names[n.value[1]]}: <b>${n.value[2]}</b>`},grid:{left:96,right:44,top:14,bottom:68},xAxis:{type:"category",data:s.names,axisLabel:{rotate:32,fontSize:10,color:i.muted}},yAxis:{type:"category",data:s.names,axisLabel:{fontSize:10,color:i.muted}},visualMap:{min:-1,max:1,right:4,top:"center",textStyle:{color:i.muted,fontSize:10},inRange:{color:[i.down,t?"#1e293b":"#f8fafc",i.up]}},series:[{type:"heatmap",data:s.matrix,label:{show:!0,fontSize:10,color:i.fg}}]}}var Yv='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="M8 1.8l1.35 3.65L13 6.8l-3.65 1.35L8 11.8l-1.35-3.65L3 6.8l3.65-1.35L8 1.8z"/><path d="M12.7 11.2l.55 1.5 1.5.55-1.5.55-.55 1.5-.55-1.5-1.5-.55 1.5-.55.55-1.5z"/></svg>',qd={name:"WorkbenchView",components:{O2Echarts:Ws,SymbolPicker:$a,TradeKlineReplay:Rd,QuantStatsSyncedChart:zd},props:{dark:{type:Boolean,default:!1},colorScheme:{type:String,default:"cn"},watchlist:{type:Array,default:()=>[]},showRunsRail:{type:Boolean,default:!0},showRightRail:{type:Boolean,default:!0},showBottomDock:{type:Boolean,default:!0},leftWidth:{type:Number,default:236},rightWidth:{type:Number,default:316},dockHeight:{type:Number,default:210},btForm:{type:Object,required:!0},btJobs:{type:Array,default:()=>[]},activeBtJob:{type:Object,default:null},activeSweepJob:{type:Object,default:null},compareIds:{type:Array,default:()=>[]},compareRuns:{type:Array,default:()=>[]},pinnedJobIds:{type:Array,default:()=>[]},customJobTitles:{type:Object,default:()=>({})},allFactors:{type:Array,default:()=>[]},vectorbtTemplates:{type:Array,default:()=>[]},universeOptions:{type:Array,default:()=>[]},isBtRunning:{type:Boolean,default:!1},isSweepRunning:{type:Boolean,default:!1}},emits:["update:leftWidth","update:rightWidth","update:dockHeight","select-job","delete-job","toggle-compare","clear-compare","toggle-pin-job","rename-job","restore-job-params","set-quick-date","apply-preset","run-backtest","run-sweep","apply-sweep-cell","export-report","ask-ai","toggle-bottom-dock"],setup(s,{emit:t}){let e=q("all"),i=q("time"),n=q(""),o=q(""),r=q(""),l=q("config"),a=q("equity"),c=q("trades"),h=q("all"),u=q(!1),d=q("ALL"),p=q(null),f=q("sharpe"),b=q(!1),m=q(null),y=q(null),g=q(null),v=q(""),x=q(null),w=q(!1),M=ee({xMin:4,xMax:28,xStep:4,yMin:20,yMax:120,yStep:20,xLabel:"\u5FEB\u7EBF",yLabel:"\u6162\u7EBF"});function _(T){let A=so[T]||so.dual_ma;M.xLabel=Mt.value&&A.xLabel_en||A.xLabel,M.xMin=A.xMin,M.xMax=A.xMax,M.xStep=A.xStep,M.yLabel=Mt.value&&A.yLabel_en||A.yLabel,M.yMin=A.yMin,M.yMax=A.yMax,M.yStep=A.yStep}_(s.btForm.strategy),qt(()=>ii.lang,()=>_(s.btForm.strategy)),qt(()=>s.btForm.strategy,T=>{_(T),T==="custom_code"&&(b.value=!0)});let C=U(()=>s.activeBtJob&&s.activeBtJob.result&&s.activeBtJob.result.ok?s.activeBtJob.result:null),L=U(()=>s.activeSweepJob&&s.activeSweepJob.result&&s.activeSweepJob.result.ok?s.activeSweepJob.result:null),I=U(()=>s.btForm.engine==="vectorbt"&&s.btForm.strategy!=="etf_momentum_rotation"),R=U(()=>s.btForm.engine==="vectorbt"&&!["factor_timing","custom_code"].includes(s.btForm.strategy)),P=U(()=>wa(s.activeBtJob)),O=U(()=>ka(s.btForm,s.activeBtJob)),E=U(()=>{let T=s.activeBtJob&&s.activeBtJob.params;return T?T.engine==="qlib"?N("Multi-Factor","\u591A\u56E0\u5B50"):T.strategy==="custom_python"?N("Custom","\u81EA\u5B9A\u4E49"):T.strategy==="etf_momentum_rotation"?N("Rotation","\u8F6E\u52A8"):N("Timing","\u62E9\u65F6"):""}),j=U(()=>{let T=[],A=C.value,Y=s.activeBtJob,X=String(Y&&s.customJobTitles[Y.id]||A&&A.meta&&A.meta.strategy_label||Y&&Y.title||"");A&&A.series&&A.series.dates&&A.series.dates.length>=2&&T.push({kind:"date",text:`${A.series.dates[0]} \u2192 ${A.series.dates[A.series.dates.length-1]}`});let it=P.value||"";if(it)for(let mt of it.split(" \xB7 ")){let Ft=mt.trim();if(!Ft||X.includes(Ft))continue;let yt=/bps$/i.test(Ft),zt=yt?Ft.replace(/佣金\s*([0-9.]+)\s*\/\s*滑点\s*([0-9.]+)\s*bps/,(os,Xe,fe)=>N(`Cost ${Xe}/${fe} bps`,`\u4F63\u91D1 ${Xe} / \u6ED1\u70B9 ${fe} bps`)):Ft;T.push({kind:yt?"cost":"param",text:zt})}return T}),B=U(()=>{let T=n.value.trim().toLowerCase(),A=new Set(s.pinnedJobIds||[]);return(s.btJobs||[]).filter(X=>e.value!=="all"&&!(X.engine||"").toLowerCase().includes(e.value)?!1:T?(s.customJobTitles[X.id]||X.title||"").toLowerCase().includes(T):!0).sort((X,it)=>{let mt=A.has(X.id)?1:0,Ft=A.has(it.id)?1:0;if(mt!==Ft)return Ft-mt;if(i.value==="sharpe"){let yt=X.summary&&X.summary.sharpe!=null?Number(X.summary.sharpe):-999;return(it.summary&&it.summary.sharpe!=null?Number(it.summary.sharpe):-999)-yt}if(i.value==="return"){let yt=X.summary&&X.summary.total_return!=null?Number(X.summary.total_return):-9999;return(it.summary&&it.summary.total_return!=null?Number(it.summary.total_return):-9999)-yt}return(it.created_at||0)-(X.created_at||0)})}),z=U(()=>{let T=C.value;if(!T)return[];if(T.kline_replay&&T.kline_replay.symbol)return[{symbol:T.kline_replay.symbol,name:T.kline_replay.name||T.kline_replay.symbol}];let A=new Map;for(let Y of T.trades||[])Y.symbol&&!A.has(Y.symbol)&&A.set(Y.symbol,Y.name||Y.symbol);for(let Y of T.latest_holdings||[])Y.symbol&&!A.has(Y.symbol)&&A.set(Y.symbol,Y.name||Y.symbol);return[...A.entries()].slice(0,40).map(([Y,X])=>({symbol:Y,name:X}))}),$=U(()=>{let T=C.value;return T?T.kline_replay&&(!v.value||v.value===T.kline_replay.symbol)?T.kline_replay:x.value:null});function D(T){return T.endsWith(".SH")?"1."+T.slice(0,-3):T.endsWith(".SZ")?"0."+T.slice(0,-3):T.endsWith(".HK")?"116."+T.slice(0,-3).padStart(5,"0"):T}function G(T,A,Y,X){if(!T.length)return null;let it=2/(A+1),mt=T[0].close,Ft=T.map((yt,zt)=>(mt=zt===0?yt.close:yt.close*it+mt*(1-it),{time:yt.time,value:Number(mt.toFixed(4))}));return{name:X,color:Y,data:Ft}}async function K(T,A=null){if(!T||!C.value)return;let Y=C.value;if(v.value=T,Y.kline_replay&&Y.kline_replay.symbol===T){x.value=null,A&&(g.value={...A,_ts:Date.now()});return}w.value=!0;try{let X=Y.series&&Y.series.dates||[],it=X[0]||"",mt=X[X.length-1]||"",Ft=Y.meta&&Y.meta.interval||"1d",yt=await ie(`/api/quant/bars?symbol=${encodeURIComponent(T)}&start=${encodeURIComponent(it)}&end=${encodeURIComponent(mt)}&interval=${encodeURIComponent(Ft)}`),zt=yt&&yt.ok&&Array.isArray(yt.bars)?yt.bars:null,os=yt&&yt.name||T,Xe=yt&&yt.overlays||[];if(!zt){let fe=await ie(`/api/market/kline?secid=${encodeURIComponent(D(T))}&interval=1d&limit=800`),ve=fe&&(fe.bars||fe.klines)||[];Array.isArray(ve)&&ve.length&&(os=fe.name||T,zt=ve.map(ft=>({time:String(ft.time||ft.date||"").slice(0,10),open:Number(ft.open),high:Number(ft.high),low:Number(ft.low),close:Number(ft.close),volume:Number(ft.volume||0)})).filter(ft=>ft.time&&(!it||ft.time>=it)&&(!mt||ft.time<=mt)),Xe=[G(zt,20,"#3b82f6","EMA20"),G(zt,60,"#f59e0b","EMA60")].filter(Boolean))}if(zt&&zt.length){let fe=(Y.trades||[]).filter(ft=>ft.symbol===T),ve=[];for(let ft of fe)if(ft.entry_date&&ve.push({time:ft.entry_date,position:"belowBar",shape:"arrowUp",text:`B ${ft.entry_price}`}),ft.exit_date&&ft.status!=="Open"){let ki=Number(ft.return_pct||0);ve.push({time:ft.exit_date,position:"aboveBar",shape:"arrowDown",text:`S ${ki>=0?"+":""}${ki.toFixed(1)}%`})}ve.sort((ft,ki)=>ft.time.localeCompare(ki.time)),x.value={symbol:T,name:os,bars:zt,overlays:Xe,markers:ve,subpane:null},A&&(g.value={...A,_ts:Date.now()})}}finally{w.value=!1}}qt(C,T=>{if(p.value=null,x.value=null,v.value=T&&T.kline_replay?T.kline_replay.symbol:"",T&&T.feature_importance&&T.feature_importance.length&&c.value==="trades"&&!(T.trades&&T.trades.length)&&(c.value="importance"),a.value==="kline"&&T&&!T.kline_replay){let A=z.value[0];A?K(A.symbol):a.value="equity"}}),qt(()=>s.activeSweepJob,T=>{T&&(T.status==="running"||T.status==="done")&&(a.value="sweep")});function tt(T){if(a.value=T,T==="kline"&&C.value&&!C.value.kline_replay&&!x.value){let A=z.value[0];A&&K(A.symbol)}}function ct(T){!T||!T.symbol||(a.value="kline",K(T.symbol,T))}function ce(T){!T||!T.start||(a.value="equity",p.value={start:T.start,end:T.recovery,_ts:Date.now()})}function he(T){s.btForm.engine=T,T==="qlib"?(s.btForm.strategy="qlib_multifactor",["hs300","zz500","us_stocks","hk_stocks","all_cn_stocks"].includes(s.btForm.universe)||(s.btForm.universe="hs300"),b.value=!1):s.btForm.strategy==="qlib_multifactor"&&(s.btForm.strategy="dual_ma")}function At(T){s.btForm.strategy=T,s.btForm.engine=T==="qlib_multifactor"?"qlib":"vectorbt",T==="custom_code"&&(b.value=!0)}function Dt(T){if(!T)return;let A=String(T.secid||"");A.startsWith("1.")&&/^\d+$/.test(A.slice(2))?s.btForm.symbol=A.slice(2)+".SH":A.startsWith("0.")&&/^\d+$/.test(A.slice(2))?s.btForm.symbol=A.slice(2)+".SZ":A.startsWith("116.")&&/^\d+$/.test(A.slice(4))?s.btForm.symbol=String(parseInt(A.slice(4),10)).padStart(4,"0")+".HK":s.btForm.symbol=T.symbol||A}let nt=U(()=>Math.max(1,String(s.btForm.sp.code||"").split(`
`).length));function Qt(T){if((T.ctrlKey||T.metaKey)&&T.key==="Enter"){T.preventDefault(),t("run-backtest");return}if(T.key==="Tab"){T.preventDefault();let A=T.target,Y=A.selectionStart,X=A.selectionEnd,it=s.btForm.sp.code||"";s.btForm.sp.code=it.slice(0,Y)+"    "+it.slice(X),requestAnimationFrame(()=>{A.selectionStart=A.selectionEnd=Y+4})}}function kt(T){y.value&&(y.value.scrollTop=T.target.scrollTop)}function Nt(T){let A=m.value,Y=s.btForm.sp.code||"";if(!A){s.btForm.sp.code=Y+`
`+T;return}let X=A.selectionStart??Y.length,it=A.selectionEnd??Y.length;s.btForm.sp.code=Y.slice(0,X)+T+Y.slice(it),requestAnimationFrame(()=>{A.focus(),A.selectionStart=A.selectionEnd=X+T.length})}function ye(){let T=(A,Y,X)=>{let it=[],mt=Math.max(1,Number(X)||1),Ft=Number(A)||1,yt=Math.max(Ft+mt,Number(Y)||Ft+mt*4);for(let zt=Ft;zt<=yt&&it.length<12;zt+=mt)it.push(Math.round(zt));return it};t("run-sweep",{x_vals:T(M.xMin,M.xMax,M.xStep),y_vals:T(M.yMin,M.yMax,M.yStep)})}function ge(T){T.preventDefault();let A=T.clientX,Y=s.leftWidth,X=mt=>t("update:leftWidth",Math.max(190,Math.min(350,Y+(mt.clientX-A)))),it=()=>{window.removeEventListener("pointermove",X),window.removeEventListener("pointerup",it)};window.addEventListener("pointermove",X),window.addEventListener("pointerup",it)}function ue(T){T.preventDefault();let A=T.clientX,Y=s.rightWidth,X=mt=>t("update:rightWidth",Math.max(276,Math.min(440,Y+(A-mt.clientX)))),it=()=>{window.removeEventListener("pointermove",X),window.removeEventListener("pointerup",it)};window.addEventListener("pointermove",X),window.addEventListener("pointerup",it)}function ze(T){T.preventDefault();let A=T.clientY,Y=s.dockHeight,X=mt=>t("update:dockHeight",Math.max(130,Math.min(460,Y+(A-mt.clientY)))),it=()=>{window.removeEventListener("pointermove",X),window.removeEventListener("pointerup",it)};window.addEventListener("pointermove",X),window.addEventListener("pointerup",it)}function Ee(T){o.value=T.id,r.value=s.customJobTitles[T.id]||T.title||""}function It(T){if(o.value!==T.id)return;let A=r.value.trim();t("rename-job",{id:T.id,title:A}),o.value=""}let Ut=U(()=>{let T=[...C.value&&C.value.trades||[]].reverse();return h.value==="win"?T.filter(A=>Number(A.return_pct)>0):h.value==="loss"?T.filter(A=>Number(A.return_pct)<=0):T}),de=U(()=>s.activeBtJob?[s.activeBtJob,...s.compareRuns||[]]:[]),pe=U(()=>Sa(de.value)),ss=U(()=>Ed(C.value,s.dark,s.colorScheme)),ns=U(()=>$d(C.value,s.dark,s.colorScheme)),Oe=U(()=>Fd(C.value,s.dark,s.colorScheme)),Zn=U(()=>Id(C.value,s.dark,s.colorScheme)),Xn=U(()=>Pd(L.value,f.value,s.dark,s.colorScheme));function to(T){if(T==null)return{};let A=Math.min(.28,Math.abs(Number(T))/18+.04).toFixed(2),Y=Number(T)>=0;return s.colorScheme==="intl"?{background:Y?`rgba(15,157,88,${A})`:`rgba(217,45,32,${A})`}:{background:Y?`rgba(217,45,32,${A})`:`rgba(15,157,88,${A})`}}return{ICONS:Bs,STRATEGY_PRESETS:na,QUICK_SYMBOLS:oa,BENCHMARK_OPTIONS:ra,INTERVAL_OPTIONS:la,FACTOR_SETS:ha,CODE_SNIPPETS:sa,runsFilter:e,runsSort:i,runsQuery:n,editingJobId:o,editingTitle:r,displayJobs:B,rightRailMode:l,mainView:a,dockTab:c,tradeFilter:h,equityLogScale:u,equityRange:d,equityFocusRange:p,sweepMetric:f,sweepCfg:M,showCodePane:b,codeAreaRef:m,codeGutterRef:y,codeLineCount:nt,focusedTrade:g,selectedKlineSymbol:v,klineSymbolOptions:z,activeReplay:$,klineLoading:w,btResult:C,sweepResult:L,isSingleAssetStrategy:I,canSweep:R,jobSnapshotText:P,jobEngineTag:E,jobMetaChips:j,isFormDirty:O,L:N,isEn:Mt,SPARKLE_ICO:Yv,filteredTrades:Ut,allComparedJobs:de,compareDiffRows:pe,rollingChartOpt:ss,retHistOpt:ns,industryExposureOpt:Oe,importanceChartOpt:Zn,sweepHeatmapOpt:Xn,onSwitchMainView:tt,loadSymbolReplay:K,onClickTradeRow:ct,onClickDrawdownRow:ce,selectEngine:he,onStrategyChange:At,onPickSymbol:Dt,onCodeKeydown:Qt,onCodeScroll:kt,insertCodeSnippet:Nt,triggerSweep:ye,startResizeLeft:ge,startResizeRight:ue,startResizeDock:ze,startEditJobTitle:Ee,commitEditJobTitle:It,monthlyCellStyle:to,fmtSigned:As,clsVal:Ns}},template:`
  <div class="bt-ide">
    <!-- Left Navigator: Experiment Runs -->
    <template v-if="showRunsRail">
      <aside class="bt-rail-left" :style="{ width: leftWidth + 'px' }">
        <div class="bt-pane-head">
          <span class="bt-pane-title">{{ L('Runs', '\u5B9E\u9A8C\u8BB0\u5F55') }}</span>
          <aui-highlight class="bt-apple-seg-hl" mode="parent" container-class-name="bt-seg" data-aui-hl="1"
                         :model-value="runsFilter" :controlled-items="true" :click="false">
            <aui-highlight-item v-for="rf in [{k:'all',l:L('All','\u5168\u90E8')},{k:'vectorbt',l:L('Timing','\u62E9\u65F6')},{k:'qlib',l:L('Multi-F','\u9009\u80A1')}]" :key="rf.k" :value="rf.k" as-child>
              <button type="button" :class="['bt-seg-btn', runsFilter === rf.k ? 'on' : '']" @click="runsFilter = rf.k">{{ rf.l }}</button>
            </aui-highlight-item>
          </aui-highlight>
        </div>

        <div class="bt-runs-filter-row">
          <input v-model="runsQuery" type="text" class="bt-search-mini" :placeholder="L('Search runs', '\u641C\u7D22\u5B9E\u9A8C')" />
          <div class="bt-seg">
            <button v-for="sk in [{k:'time',l:L('Time','\u65F6\u95F4')},{k:'sharpe',l:L('Sharpe','\u590F\u666E')},{k:'return',l:L('Ret','\u6536\u76CA')}]" :key="sk.k"
                    type="button" :class="['bt-seg-btn', runsSort === sk.k ? 'on' : '']"
                    @click="runsSort = sk.k">{{ sk.l }}</button>
          </div>
        </div>

        <div v-if="compareIds.length" class="bt-cmp-strip">
          <span>{{ L('Compare (' + compareIds.length + ')', '\u5DF2\u9009 ' + compareIds.length + ' \u9879\u5BF9\u6BD4') }}</span>
          <button type="button" class="bt-text-btn" @click="$emit('clear-compare')">{{ L('Clear', '\u6E05\u7A7A') }}</button>
        </div>

        <div class="bt-runs-scroll">
          <div v-if="!displayJobs.length" class="bt-empty">{{ L('No runs yet', '\u6682\u65E0\u5B9E\u9A8C') }}</div>
          <div v-for="j in displayJobs" :key="j.id"
               :class="['bt-run-row', activeBtJob && activeBtJob.id === j.id ? 'on' : '']"
               @click="$emit('select-job', j.id)"
               @dblclick.stop="startEditJobTitle(j)">
            <div class="bt-run-top">
              <ui-checkbox v-if="j.status === 'done'"
                           :checked="compareIds.includes(j.id)"
                           @click.stop
                           @change="$emit('toggle-compare', j)" />
              <input v-if="editingJobId === j.id" v-model="editingTitle" type="text" class="bt-search-mini"
                     @click.stop @blur="commitEditJobTitle(j)" @keydown.enter.prevent="commitEditJobTitle(j)" />
              <span v-else class="bt-run-title" :title="customJobTitles[j.id] || j.title">{{ customJobTitles[j.id] || j.title }}</span>
              <div :class="['bt-run-actions', pinnedJobIds.includes(j.id) ? 'has-pin' : '']">
                <button type="button" :class="['bt-mini-act', pinnedJobIds.includes(j.id) ? 'pinned' : '']"
                        @click.stop="$emit('toggle-pin-job', j.id)"
                        v-html="pinnedJobIds.includes(j.id) ? ICONS.pinFill : ICONS.pin"></button>
                <button type="button" class="bt-mini-act del" @click.stop="$emit('delete-job', j.id)">\xD7</button>
              </div>
            </div>
            <div class="bt-run-bot ft-mono">
              <template v-if="j.status === 'done' && j.summary && j.summary.total_return != null">
                <span :class="clsVal(j.summary.total_return)">{{ fmtSigned(j.summary.total_return, '%', 1) }}</span>
                <span>SR {{ j.summary.sharpe }}</span>
                <span class="bt-down">{{ j.summary.max_drawdown }}%</span>
              </template>
              <span v-else-if="j.status === 'failed'" class="bt-up">{{ L('Failed', '\u5931\u8D25') }}</span>
              <span v-else>{{ j.progress }}%</span>
            </div>
          </div>
        </div>
      </aside>
      <div class="bt-split-v" @pointerdown="startResizeLeft"></div>
    </template>

    <!-- Center Tearsheet & Canvas -->
    <section class="bt-center">
      <!-- Quiet Progress Bar -->
      <div v-if="isBtRunning || isSweepRunning" class="bt-progress-strip">
        <span>{{ (isBtRunning ? activeBtJob.stage : activeSweepJob.stage) || L('Computing', '\u6B63\u5728\u8BA1\u7B97') }}</span>
        <div class="bt-prog-track">
          <div class="bt-prog-fill" :style="{ width: ((isBtRunning ? activeBtJob.progress : activeSweepJob.progress) || 5) + '%' }"></div>
        </div>
        <span class="ft-mono">{{ (isBtRunning ? activeBtJob.progress : activeSweepJob.progress) || 0 }}%</span>
      </div>
      <div v-else-if="activeBtJob && activeBtJob.status === 'failed'" class="bt-progress-strip err">
        <span>{{ activeBtJob.error }}</span>
      </div>

      <!-- Tearsheet Header (Redesigned Institutional Quant Bar) -->
      <div v-if="btResult" class="bt-tearsheet-head">
        <div class="bt-th-meta">
          <div class="bt-th-identity">
            <div class="bt-th-title-row">
              <span class="bt-th-name">{{ (activeBtJob && customJobTitles[activeBtJob.id]) || btResult.meta.strategy_label || activeBtJob.title }}</span>
              <span v-if="jobEngineTag" class="bt-th-mode-pill">{{ jobEngineTag }}</span>
            </div>
            <div v-if="jobMetaChips.length" class="bt-th-chips ft-mono">
              <span v-for="(chip, ci) in jobMetaChips" :key="'mc-' + ci" :class="['bt-th-chip', 'is-' + chip.kind]">
                {{ chip.text }}
              </span>
            </div>
          </div>
          <div class="bt-th-actions">
            <button type="button" class="bt-th-btn" @click="$emit('export-report')">
              <span class="bt-th-btn-ico" v-html="ICONS.download"></span>
              <span>{{ L('Export', '\u5BFC\u51FA') }}</span>
            </button>
            <button type="button" class="bt-th-btn is-ai" @click="$emit('ask-ai')">
              <span class="bt-th-btn-ico" v-html="SPARKLE_ICO"></span>
              <span>{{ L('AI Diagnose', 'AI \u8BCA\u65AD') }}</span>
            </button>
          </div>
        </div>

        <div class="bt-kpi-strip ft-mono">
          <div class="bt-kpi-item">
            <span class="bt-kpi-lbl">{{ L('Total Return', '\u7D2F\u8BA1\u6536\u76CA') }}</span>
            <span :class="['bt-kpi-val', clsVal(btResult.kpis.total_return)]">
              <aui-metric-number :value="btResult.kpis.total_return" :decimals="2" signed suffix="%" :fallback="fmtSigned(btResult.kpis.total_return)" />
            </span>
          </div>
          <div class="bt-kpi-item">
            <span class="bt-kpi-lbl">{{ L('Annual Return', '\u5E74\u5316\u6536\u76CA') }}</span>
            <span :class="['bt-kpi-val', clsVal(btResult.kpis.annual_return)]">
              <aui-metric-number :value="btResult.kpis.annual_return" :decimals="2" signed suffix="%" :fallback="fmtSigned(btResult.kpis.annual_return)" />
            </span>
          </div>
          <div class="bt-kpi-item">
            <span class="bt-kpi-lbl">{{ L('Benchmark', '\u57FA\u51C6\u6536\u76CA') }}</span>
            <span class="bt-kpi-val">
              <aui-metric-number :value="btResult.kpis.benchmark_return" :decimals="2" signed suffix="%" :fallback="fmtSigned(btResult.kpis.benchmark_return)" />
            </span>
          </div>
          <div class="bt-kpi-item">
            <span class="bt-kpi-lbl">{{ L('Excess Annual', '\u8D85\u989D\u5E74\u5316') }}</span>
            <span :class="['bt-kpi-val', clsVal(btResult.kpis.excess_annual)]">
              <aui-metric-number :value="btResult.kpis.excess_annual" :decimals="2" signed suffix="%" :fallback="fmtSigned(btResult.kpis.excess_annual)" />
            </span>
          </div>
          <div class="bt-kpi-item">
            <span class="bt-kpi-lbl">{{ L('Sharpe', '\u590F\u666E\u6BD4\u7387') }}</span>
            <span class="bt-kpi-val"><aui-metric-number :value="btResult.kpis.sharpe" :decimals="2" /></span>
          </div>
          <div class="bt-kpi-item">
            <span class="bt-kpi-lbl">{{ L('Max Drawdown', '\u6700\u5927\u56DE\u64A4') }}</span>
            <span class="bt-kpi-val bt-down"><aui-metric-number :value="btResult.kpis.max_drawdown" :decimals="2" suffix="%" /></span>
          </div>
          <div class="bt-kpi-item">
            <span class="bt-kpi-lbl">{{ L('Win% / PF', '\u80DC\u7387 / \u76C8\u4E8F\u6BD4') }}</span>
            <span class="bt-kpi-val">{{ btResult.kpis.win_rate }}% / {{ btResult.kpis.profit_factor }}</span>
          </div>
          <div class="bt-kpi-item">
            <span class="bt-kpi-lbl">{{ btResult.meta.oos_rank_ic != null ? L('OOS IC', '\u6837\u672C\u5916 IC') : L('Trades', '\u6210\u4EA4\u7B14\u6570') }}</span>
            <span class="bt-kpi-val">
              <template v-if="btResult.meta.oos_rank_ic != null">{{ fmtSigned(btResult.meta.oos_rank_ic, '', 4) }}</template>
              <template v-else>{{ btResult.kpis.total_trades }}</template>
            </span>
          </div>
        </div>
      </div>

      <!-- Canvas Panel -->
      <div class="bt-canvas-panel">
        <div class="bt-canvas-bar bt-canvas-bar-clean">
          <div class="bt-underline-tabs" role="tablist">
            <button type="button" role="tab" :aria-selected="mainView === 'equity'"
                    :class="['bt-u-tab', mainView === 'equity' ? 'on' : '']"
                    @click="onSwitchMainView('equity')">{{ L('Equity & DD', '\u51C0\u503C\u4E0E\u56DE\u64A4') }}</button>
            <button type="button" role="tab" :aria-selected="mainView === 'kline'"
                    :class="['bt-u-tab', mainView === 'kline' ? 'on' : '']"
                    :disabled="!btResult || (!btResult.kline_replay && !klineSymbolOptions.length)"
                    @click="onSwitchMainView('kline')">{{ L('K-Line Replay', 'K\u7EBF\u590D\u76D8') }}</button>
            <button type="button" role="tab" :aria-selected="mainView === 'risk'"
                    :class="['bt-u-tab', mainView === 'risk' ? 'on' : '']"
                    @click="onSwitchMainView('risk')">{{ L('Risk & Attribution', '\u98CE\u9669\u4E0E\u5F52\u56E0') }}</button>
            <button type="button" role="tab" :aria-selected="mainView === 'sweep'"
                    :class="['bt-u-tab', mainView === 'sweep' ? 'on' : '']"
                    @click="onSwitchMainView('sweep')">{{ L('Param Sweep', '\u53C2\u6570\u626B\u63CF') }}</button>
          </div>

          <div class="bt-canvas-tools">
            <button v-if="btForm.strategy === 'custom_code'" type="button"
                    :class="['o2-text-tab', showCodePane ? 'on' : '']"
                    @click="showCodePane = !showCodePane">{{ L('Code', '\u7B56\u7565\u4EE3\u7801') }}</button>

            <template v-if="mainView === 'equity' && btResult">
              <div class="o2-text-tabs">
                <button v-for="rk in [{k:'1M',l:'1M'},{k:'3M',l:'3M'},{k:'6M',l:'6M'},{k:'1Y',l:'1Y'},{k:'ALL',l:L('ALL','\u5168\u90E8')}]"
                        :key="rk.k" type="button"
                        :class="['o2-text-tab', equityRange === rk.k ? 'on' : '']"
                        @click="equityRange = rk.k; equityFocusRange = null">{{ rk.l }}</button>
              </div>
              <span class="o2-vsep"></span>
              <button type="button" :class="['o2-text-tab', equityLogScale ? 'on' : '']"
                      @click="equityLogScale = !equityLogScale">{{ L('Log', '\u5BF9\u6570') }}</button>
            </template>

            <template v-else-if="mainView === 'kline' && klineSymbolOptions.length > 1">
              <ui-select :value="selectedKlineSymbol || klineSymbolOptions[0].symbol" size="small" show-search style="width:168px"
                        @change="(s) => loadSymbolReplay(s)">
                <ui-select-option v-for="so in klineSymbolOptions" :key="so.symbol" :value="so.symbol">
                  {{ so.name }} \xB7 {{ so.symbol }}
                </ui-select-option>
              </ui-select>
            </template>

            <template v-else-if="mainView === 'sweep'">
              <div class="o2-text-tabs">
                <button type="button" :class="['o2-text-tab', sweepMetric === 'sharpe' ? 'on' : '']" @click="sweepMetric = 'sharpe'">{{ L('Sharpe', '\u590F\u666E') }}</button>
                <button type="button" :class="['o2-text-tab', sweepMetric === 'return' ? 'on' : '']" @click="sweepMetric = 'return'">{{ L('Annual', '\u5E74\u5316') }}</button>
                <button type="button" :class="['o2-text-tab', sweepMetric === 'maxdd' ? 'on' : '']" @click="sweepMetric = 'maxdd'">{{ L('MaxDD', '\u56DE\u64A4') }}</button>
              </div>
            </template>
          </div>
        </div>

        <div class="bt-canvas-stage">
          <!-- Side-by-Side Python Code Workbench -->
          <div v-if="btForm.strategy === 'custom_code' && showCodePane" class="bt-code-pane">
            <div class="bt-code-bar">
              <div class="bt-chip-strip">
                <button v-for="sn in CODE_SNIPPETS" :key="sn.label" type="button" class="bt-chip-btn"
                        @click="insertCodeSnippet(sn.insert)">{{ isEn ? (sn.label_en || sn.label) : sn.label }}</button>
              </div>
              <button type="button" class="bt-primary-btn" :disabled="isBtRunning" @click="$emit('run-backtest')">{{ L('Run', '\u8FD0\u884C') }}</button>
            </div>
            <div class="bt-code-InputWrap">
              <div ref="codeGutterRef" class="bt-code-gutter ft-mono">
                <div v-for="ln in codeLineCount" :key="ln">{{ ln }}</div>
              </div>
              <textarea ref="codeAreaRef" v-model="btForm.sp.code" class="bt-code-area ft-mono" spellcheck="false"
                        @keydown="onCodeKeydown" @scroll="onCodeScroll"></textarea>
            </div>
          </div>

          <div class="bt-canvas-main">
            <div v-if="!btResult && mainView !== 'sweep'" class="bt-empty">{{ L('No backtest results yet', '\u6682\u65E0\u56DE\u6D4B\u7ED3\u679C') }}</div>

            <quant-stats-synced-chart
              v-else-if="mainView === 'equity' && btResult"
              :result="btResult"
              :compare-runs="compareRuns"
              :dark="dark"
              :color-scheme="colorScheme"
              :log-scale="equityLogScale"
              :range-key="equityRange"
              :focus-range="equityFocusRange"
            />

            <template v-else-if="mainView === 'kline'">
              <div v-if="klineLoading" class="bt-empty">{{ L('Loading K-line...', '\u52A0\u8F7D K \u7EBF\u4E2D...') }}</div>
              <trade-kline-replay
                v-else-if="activeReplay"
                :replay="activeReplay"
                :dark="dark"
                :color-scheme="colorScheme"
                :focus-trade="focusedTrade"
              />
              <div v-else class="bt-empty">{{ L('No K-line replay available', '\u6682\u65E0\u53EF\u590D\u76D8 K \u7EBF') }}</div>
            </template>

            <div v-else-if="mainView === 'risk' && btResult" class="bt-grid-scroll">
              <div class="bt-card-grid">
                <div class="bt-card">
                  <div class="bt-card-head"><span>{{ L('Monthly Returns %', '\u6708\u5EA6\u6536\u76CA %') }}</span></div>
                  <div class="bt-card-body bt-scroll">
                    <table class="bt-tbl bt-mheat">
                      <thead><tr><th>{{ L('Year', '\u5E74\u4EFD') }}</th><th v-for="m in 12" :key="m">{{ isEn ? m : (m + '\u6708') }}</th><th>{{ L('YTD', '\u5168\u5E74') }}</th></tr></thead>
                      <tbody>
                        <tr v-for="row in (btResult.monthly_returns || [])" :key="row.year">
                          <td class="ft-mono"><b>{{ row.year }}</b></td>
                          <td v-for="(v, i) in row.months" :key="i" class="ft-mono" :style="monthlyCellStyle(v)">
                            {{ v == null ? '-' : v.toFixed(1) }}
                          </td>
                          <td class="ft-mono" :class="clsVal(row.ytd)"><b>{{ fmtSigned(row.ytd, '%', 1) }}</b></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div class="bt-card">
                  <div class="bt-card-head"><span>{{ L('Worst Drawdowns', '\u6700\u5DEE\u56DE\u64A4\u533A\u95F4') }}</span></div>
                  <div class="bt-card-body bt-scroll">
                    <table class="bt-tbl">
                      <thead><tr><th>#</th><th>{{ L('Start', '\u8D77\u8DCC') }}</th><th>{{ L('Trough', '\u8C37\u5E95') }}</th><th>{{ L('Recovery', '\u4FEE\u590D') }}</th><th class="num">{{ L('Depth', '\u6DF1\u5EA6') }}</th><th class="num">{{ L('Days', '\u5386\u65F6') }}</th></tr></thead>
                      <tbody>
                        <tr v-for="wd in (btResult.worst_drawdowns || [])" :key="wd.rank" class="clickable" @click="onClickDrawdownRow(wd)">
                          <td class="ft-mono">{{ wd.rank }}</td>
                          <td class="ft-mono">{{ wd.start }}</td>
                          <td class="ft-mono">{{ wd.valley }}</td>
                          <td class="ft-mono">{{ wd.recovery }}</td>
                          <td class="ft-mono num bt-down"><b>{{ wd.depth_pct }}%</b></td>
                          <td class="ft-mono num">{{ wd.duration_days }}d</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div class="bt-card">
                  <div class="bt-card-head"><span>{{ L('Rolling Sharpe & Beta', '\u6EDA\u52A8\u590F\u666E\u4E0E Beta') }}</span></div>
                  <div class="bt-card-body"><o2-echarts :option="rollingChartOpt" :theme="dark ? 'dark' : 'light'" /></div>
                </div>

                <div class="bt-card">
                  <div class="bt-card-head">
                    <span>{{ L('Daily Return Dist', '\u65E5\u6536\u76CA\u5206\u5E03') }}</span>
                    <span class="ft-mono bt-muted" style="font-weight:400;font-size:11px">VaR95 {{ btResult.kpis.var_95 }}% \xB7 CVaR95 {{ btResult.kpis.cvar_95 }}%</span>
                  </div>
                  <div class="bt-card-body"><o2-echarts :option="retHistOpt" :theme="dark ? 'dark' : 'light'" /></div>
                </div>

                <div v-if="industryExposureOpt" class="bt-card" style="grid-column: span 2">
                  <div class="bt-card-head"><span>{{ L('Latest Sector Weights', '\u6700\u65B0\u6301\u4ED3\u884C\u4E1A\u6743\u91CD') }}</span></div>
                  <div class="bt-card-body"><o2-echarts :option="industryExposureOpt" :theme="dark ? 'dark' : 'light'" /></div>
                </div>
              </div>
            </div>

            <div v-else-if="mainView === 'sweep'" class="bt-sweep-wrap">
              <div v-if="canSweep" class="bt-sweep-cfg ft-mono">
                <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap">
                  <div class="bt-sweep-axis">
                    <span class="bt-muted">{{ sweepCfg.xLabel }}</span>
                    <input v-model.number="sweepCfg.xMin" type="number" class="bt-num-mini" />
                    <span class="bt-subtle">\u2013</span>
                    <input v-model.number="sweepCfg.xMax" type="number" class="bt-num-mini" />
                    <span class="bt-subtle">{{ L('step', '\u6B65') }}</span>
                    <input v-model.number="sweepCfg.xStep" type="number" class="bt-num-mini" />
                  </div>
                  <div class="bt-sweep-axis">
                    <span class="bt-muted">{{ sweepCfg.yLabel }}</span>
                    <input v-model.number="sweepCfg.yMin" type="number" class="bt-num-mini" />
                    <span class="bt-subtle">\u2013</span>
                    <input v-model.number="sweepCfg.yMax" type="number" class="bt-num-mini" />
                    <span class="bt-subtle">{{ L('step', '\u6B65') }}</span>
                    <input v-model.number="sweepCfg.yStep" type="number" class="bt-num-mini" />
                  </div>
                </div>
                <div style="display:flex;align-items:center;gap:10px">
                  <span v-if="sweepResult && sweepResult.best" class="bt-muted">
                    {{ L('Best', '\u6700\u4F18') }} {{ sweepResult.x_label }} {{ sweepResult.best.x }} \xB7 {{ sweepResult.y_label }} {{ sweepResult.best.y }} \xB7 SR {{ sweepResult.best.sharpe }}
                  </span>
                  <button type="button" class="bt-primary-btn" :disabled="isSweepRunning" @click="triggerSweep">{{ L('Run Sweep', '\u5F00\u59CB\u626B\u63CF') }}</button>
                </div>
              </div>
              <div v-if="!sweepResult" class="bt-empty">{{ canSweep ? L('No parameter sweep generated yet', '\u672A\u751F\u6210\u53C2\u6570\u626B\u63CF') : L('2D grid sweep not supported for this strategy', '\u5F53\u524D\u7B56\u7565\u4E0D\u652F\u6301\u4E8C\u7EF4\u7F51\u683C\u626B\u63CF') }}</div>
              <div v-else style="flex:1;min-height:0">
                <o2-echarts :option="sweepHeatmapOpt" :theme="dark ? 'dark' : 'light'" @chart-click="(p) => $emit('apply-sweep-cell', p)" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Dock (Collapsible: slim 30px summary bar when collapsed) -->
      <template v-if="showBottomDock">
        <div class="bt-split-h" @pointerdown="startResizeDock"></div>
        <div class="bt-dock" :style="{ height: dockHeight + 'px' }">
          <div class="bt-canvas-bar">
            <div class="bt-dock-tabs">
              <button type="button" :class="['bt-tab-btn', dockTab === 'trades' ? 'on' : '']" @click="dockTab = 'trades'">{{ L('Trades', '\u6210\u4EA4\u660E\u7EC6') }}</button>
              <button type="button" :class="['bt-tab-btn', dockTab === 'positions' ? 'on' : '']" @click="dockTab = 'positions'">{{ L('Daily Positions', '\u6BCF\u65E5\u6301\u4ED3') }}</button>
              <button v-if="btResult && btResult.latest_holdings && btResult.latest_holdings.length" type="button"
                      :class="['bt-tab-btn', dockTab === 'holdings' ? 'on' : '']" @click="dockTab = 'holdings'">{{ L('Holdings', '\u6700\u65B0\u6301\u4ED3') }}</button>
              <button v-if="btResult && btResult.rebalance_log && btResult.rebalance_log.length" type="button"
                      :class="['bt-tab-btn', dockTab === 'rebalance' ? 'on' : '']" @click="dockTab = 'rebalance'">{{ L('Rebalances', '\u8C03\u4ED3\u8BB0\u5F55') }}</button>
              <button v-if="btResult && btResult.feature_importance && btResult.feature_importance.length" type="button"
                      :class="['bt-tab-btn', dockTab === 'importance' ? 'on' : '']" @click="dockTab = 'importance'">{{ L('Factor Contrib', '\u56E0\u5B50\u8D21\u732E') }}</button>
              <button v-if="btResult && compareRuns.length" type="button"
                      :class="['bt-tab-btn', dockTab === 'compare' ? 'on' : '']" @click="dockTab = 'compare'">{{ L('Compare', '\u5B9E\u9A8C\u5BF9\u6BD4') }}</button>
              <button type="button" :class="['bt-tab-btn', dockTab === 'logs' ? 'on' : '']" @click="dockTab = 'logs'">{{ L('Logs', '\u65E5\u5FD7') }}</button>
            </div>

            <div class="bt-canvas-tools">
              <div v-if="btResult && dockTab === 'trades'" class="bt-seg">
                <button type="button" :class="['bt-seg-btn', tradeFilter === 'all' ? 'on' : '']" @click="tradeFilter = 'all'">{{ L('All', '\u5168\u90E8') }}</button>
                <button type="button" :class="['bt-seg-btn', tradeFilter === 'win' ? 'on' : '']" @click="tradeFilter = 'win'">{{ L('Win', '\u76C8\u5229') }}</button>
                <button type="button" :class="['bt-seg-btn', tradeFilter === 'loss' ? 'on' : '']" @click="tradeFilter = 'loss'">{{ L('Loss', '\u4E8F\u635F') }}</button>
              </div>
              <button type="button" class="bt-text-btn" @click="$emit('toggle-bottom-dock')">{{ L('Collapse \u25BE', '\u6536\u8D77 \u25BE') }}</button>
            </div>
          </div>

          <div class="bt-dock-body">
            <div v-if="!btResult" class="bt-empty">{{ L('No details available', '\u6682\u65E0\u660E\u7EC6') }}</div>

            <table v-else-if="dockTab === 'trades'" class="bt-tbl">
              <thead>
                <tr>
                  <th>{{ L('Symbol', '\u6807\u7684') }}</th><th>{{ L('Entry', '\u4E70\u5165\u65E5') }}</th><th>{{ L('Exit', '\u5356\u51FA\u65E5') }}</th>
                  <th class="num">{{ L('Entry Px', '\u4E70\u4EF7') }}</th><th class="num">{{ L('Exit Px', '\u5356\u4EF7') }}</th><th class="num">{{ L('Qty', '\u6570\u91CF') }}</th>
                  <th class="num">{{ L('PnL', '\u76C8\u4E8F') }}</th><th class="num">{{ L('Return', '\u6536\u76CA\u7387') }}</th><th class="num">{{ L('Fees', '\u8D39\u7528') }}</th><th class="num">{{ L('Days', '\u5929\u6570') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-if="!filteredTrades.length"><td colspan="10" class="bt-empty">{{ L('No matching trades', '\u65E0\u5339\u914D\u6210\u4EA4') }}</td></tr>
                <tr v-for="(tr, i) in filteredTrades" :key="i" class="clickable" @click="onClickTradeRow(tr)">
                  <td><b>{{ tr.name }}</b> <span class="bt-muted ft-mono">{{ tr.symbol }}</span></td>
                  <td class="ft-mono">{{ tr.entry_date }}</td>
                  <td class="ft-mono">{{ tr.exit_date || '-' }}</td>
                  <td class="ft-mono num">{{ tr.entry_price }}</td>
                  <td class="ft-mono num">{{ tr.exit_price }}</td>
                  <td class="ft-mono num">{{ tr.size }}</td>
                  <td class="ft-mono num" :class="clsVal(tr.pnl)">{{ fmtSigned(tr.pnl, '', 1) }}</td>
                  <td class="ft-mono num" :class="clsVal(tr.return_pct)"><b>{{ fmtSigned(tr.return_pct) }}</b></td>
                  <td class="ft-mono num">{{ tr.fees }}</td>
                  <td class="ft-mono num">{{ tr.holding_days }}d</td>
                </tr>
              </tbody>
            </table>

            <table v-else-if="dockTab === 'positions'" class="bt-tbl">
              <thead>
                <tr>
                  <th>{{ L('Date', '\u65E5\u671F') }}</th><th class="num">{{ L('Equity', '\u603B\u6743\u76CA') }}</th><th class="num">{{ L('Market Val', '\u6301\u4ED3\u5E02\u503C') }}</th>
                  <th class="num">{{ L('Cash', '\u73B0\u91D1') }}</th><th class="num">{{ L('Weight', '\u4ED3\u4F4D') }}</th><th class="num">{{ L('Daily Ret', '\u5F53\u65E5\u6DA8\u8DCC') }}</th><th>{{ L('Holdings', '\u6301\u4ED3\u7EC4\u5408') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="dp in (btResult.daily_positions || [])" :key="dp.date">
                  <td class="ft-mono">{{ dp.date }}</td>
                  <td class="ft-mono num">{{ Number(dp.equity).toLocaleString() }}</td>
                  <td class="ft-mono num">{{ Number(dp.pos_value).toLocaleString() }}</td>
                  <td class="ft-mono num">{{ Number(dp.cash).toLocaleString() }}</td>
                  <td class="ft-mono num">{{ dp.pos_pct }}%</td>
                  <td class="ft-mono num" :class="clsVal(dp.day_ret)"><b>{{ fmtSigned(dp.day_ret) }}</b></td>
                  <td class="bt-muted">{{ dp.summary }}</td>
                </tr>
              </tbody>
            </table>

            <table v-else-if="dockTab === 'holdings'" class="bt-tbl">
              <thead>
                <tr><th>#</th><th>{{ L('Symbol', '\u4EE3\u7801') }}</th><th>{{ L('Name', '\u540D\u79F0') }}</th><th>{{ L('Sector', '\u884C\u4E1A') }}</th><th class="num">{{ L('Last Px', '\u6700\u65B0\u4EF7') }}</th><th class="num">{{ L('Score', '\u5F97\u5206') }}</th><th class="num">{{ L('Target Wt', '\u76EE\u6807\u6743\u91CD') }}</th></tr>
              </thead>
              <tbody>
                <tr v-for="(h, i) in (btResult.latest_holdings || [])" :key="h.symbol" class="clickable"
                    @click="mainView = 'kline'; loadSymbolReplay(h.symbol)">
                  <td class="ft-mono">{{ i + 1 }}</td>
                  <td class="ft-mono">{{ h.symbol }}</td>
                  <td><b>{{ h.name }}</b></td>
                  <td class="bt-muted">{{ h.industry || '-' }}</td>
                  <td class="ft-mono num">{{ h.price != null ? h.price : '-' }}</td>
                  <td class="ft-mono num">{{ h.score != null ? h.score : '-' }}</td>
                  <td class="ft-mono num">{{ h.weight != null ? (h.weight + '%') : '-' }}</td>
                </tr>
              </tbody>
            </table>

            <table v-else-if="dockTab === 'rebalance'" class="bt-tbl">
              <thead><tr><th>{{ L('Rebalance Date', '\u8C03\u4ED3\u65E5\u671F') }}</th><th class="num">{{ L('Positions', '\u6301\u4ED3\u6570') }}</th><th>{{ L('Portfolio', '\u7EC4\u5408\u6807\u7684') }}</th></tr></thead>
              <tbody>
                <tr v-for="rb in [...(btResult.rebalance_log || [])].reverse()" :key="rb.date">
                  <td class="ft-mono">{{ rb.date }}</td>
                  <td class="ft-mono num">{{ (rb.holdings && rb.holdings.length) || rb.count || 0 }}</td>
                  <td class="bt-muted">{{ (rb.holdings || []).map((x) => x.name).join(' \xB7 ') || L('Cash / Flat', '\u73B0\u91D1\u7A7A\u4ED3') }}</td>
                </tr>
              </tbody>
            </table>

            <div v-else-if="dockTab === 'importance'" style="height:100%;width:100%">
              <o2-echarts :option="importanceChartOpt" :theme="dark ? 'dark' : 'light'" />
            </div>

            <table v-else-if="dockTab === 'compare'" class="bt-tbl">
              <thead>
                <tr>
                  <th>{{ L('Experiment', '\u5B9E\u9A8C') }}</th><th class="num">{{ L('Total Ret', '\u7D2F\u8BA1\u6536\u76CA') }}</th><th class="num">{{ L('Annual', '\u5E74\u5316') }}</th><th class="num">{{ L('Excess', '\u8D85\u989D') }}</th>
                  <th class="num">{{ L('Sharpe', '\u590F\u666E') }}</th><th class="num">{{ L('Sortino', '\u7D22\u63D0\u8BFA') }}</th><th class="num">{{ L('MaxDD', '\u6700\u5927\u56DE\u64A4') }}</th><th class="num">{{ L('Win%', '\u80DC\u7387') }}</th>
                  <th v-for="df in compareDiffRows" :key="df.key">{{ df.key }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(cj, rIdx) in allComparedJobs" :key="cj.id">
                  <td><b>{{ customJobTitles[cj.id] || cj.title }}</b></td>
                  <td class="ft-mono num" :class="clsVal(cj.result.kpis.total_return)">{{ fmtSigned(cj.result.kpis.total_return) }}</td>
                  <td class="ft-mono num" :class="clsVal(cj.result.kpis.annual_return)">{{ fmtSigned(cj.result.kpis.annual_return) }}</td>
                  <td class="ft-mono num" :class="clsVal(cj.result.kpis.excess_return)">{{ fmtSigned(cj.result.kpis.excess_return) }}</td>
                  <td class="ft-mono num">{{ cj.result.kpis.sharpe }}</td>
                  <td class="ft-mono num">{{ cj.result.kpis.sortino }}</td>
                  <td class="ft-mono num bt-down">{{ cj.result.kpis.max_drawdown }}%</td>
                  <td class="ft-mono num">{{ cj.result.kpis.win_rate }}%</td>
                  <td v-for="df in compareDiffRows" :key="df.key" class="ft-mono bt-muted">{{ df.values[rIdx] }}</td>
                </tr>
              </tbody>
            </table>

            <div v-else-if="dockTab === 'logs'" class="bt-log-box ft-mono">
              <div v-for="(ln, idx) in (btResult.run_logs || [])" :key="idx" class="bt-log-line">{{ ln }}</div>
            </div>
          </div>
        </div>
      </template>
      <div v-else class="bt-dock-collapsed">
        <div class="bt-dock-collapsed-tabs">
          <button type="button" class="bt-dock-mini-btn" @click="dockTab = 'trades'; $emit('toggle-bottom-dock')">
            {{ L('Trades', '\u6210\u4EA4\u660E\u7EC6') }}<span v-if="btResult && btResult.trades" class="ft-mono bt-muted"> ({{ btResult.trades.length }})</span>
          </button>
          <button type="button" class="bt-dock-mini-btn" @click="dockTab = 'positions'; $emit('toggle-bottom-dock')">{{ L('Positions', '\u6BCF\u65E5\u6301\u4ED3') }}</button>
          <button v-if="btResult && btResult.rebalance_log && btResult.rebalance_log.length" type="button" class="bt-dock-mini-btn"
                  @click="dockTab = 'rebalance'; $emit('toggle-bottom-dock')">{{ L('Rebalances', '\u8C03\u4ED3\u8BB0\u5F55') }}</button>
          <button v-if="btResult && compareRuns.length" type="button" class="bt-dock-mini-btn"
                  @click="dockTab = 'compare'; $emit('toggle-bottom-dock')">{{ L('Compare', '\u5BF9\u6BD4') }} ({{ compareRuns.length + 1 }})</button>
          <button type="button" class="bt-dock-mini-btn" @click="dockTab = 'logs'; $emit('toggle-bottom-dock')">{{ L('Logs', '\u65E5\u5FD7') }}</button>
        </div>
        <button type="button" class="bt-text-btn" @click="$emit('toggle-bottom-dock')">{{ L('Expand \u25B4', '\u5C55\u5F00\u660E\u7EC6 \u25B4') }}</button>
      </div>
    </section>

    <!-- Right Inspector: Unified Config / Runs / Metrics -->
    <template v-if="showRightRail">
      <div class="bt-split-v" @pointerdown="startResizeRight"></div>
      <aside class="bt-rail-right" :style="{ width: rightWidth + 'px' }">
        <div class="bt-pane-head bt-pane-head-tabs">
          <div class="bt-underline-tabs bt-underline-tabs-full" role="tablist">
            <button type="button" :class="['bt-u-tab', rightRailMode === 'config' ? 'on' : '']" @click="rightRailMode = 'config'">{{ L('Parameters', '\u53C2\u6570\u914D\u7F6E') }}</button>
            <button type="button" :class="['bt-u-tab', rightRailMode === 'runs' ? 'on' : '']" @click="rightRailMode = 'runs'">{{ L('Runs', '\u5B9E\u9A8C\u8BB0\u5F55') }}<span v-if="btJobs.length" class="ft-mono bt-muted" style="margin-left:3px;font-size:10.5px">{{ btJobs.length }}</span></button>
            <button type="button" :class="['bt-u-tab', rightRailMode === 'metrics' ? 'on' : '']" @click="rightRailMode = 'metrics'">{{ L('Metrics', '\u7EE9\u6548\u660E\u7EC6') }}</button>
          </div>
        </div>

        <!-- Tab 1: Apple Inset Grouped Configuration Inspector -->
        <div v-if="rightRailMode === 'config'" class="bt-inspector-scroll">
          <div class="bt-inspector-sec">
            <div class="bt-sec-label"><span>{{ L('Presets', '\u9884\u8BBE\u6A21\u677F') }}</span></div>
            <div class="bt-preset-grid">
              <button v-for="p in STRATEGY_PRESETS" :key="p.id" type="button" class="bt-preset-btn"
                      @click="$emit('apply-preset', p)">{{ isEn ? (p.title_en || p.title) : p.title }}</button>
            </div>
          </div>

          <div class="bt-inspector-sec">
            <div class="bt-sec-label">
              <span>{{ L('Date Range', '\u65F6\u95F4\u533A\u95F4') }}</span>
              <div class="bt-chip-strip">
                <button v-for="rk in ['6M','1Y','2Y','3Y','5Y','ALL']" :key="rk" type="button" class="bt-chip-btn"
                        @click="$emit('set-quick-date', rk)">{{ rk === 'ALL' ? L('All', '\u5168\u90E8') : rk }}</button>
              </div>
            </div>
            <div class="bt-inset-group">
              <div class="bt-form-row">
                <span class="bt-row-lbl">{{ L('Start Date', '\u5F00\u59CB\u65E5\u671F') }}</span>
                <div class="bt-row-ctrl"><input v-model="btForm.start_date" type="date" class="bt-date-native ft-mono" /></div>
              </div>
              <div class="bt-form-row">
                <span class="bt-row-lbl">{{ L('End Date', '\u7ED3\u675F\u65E5\u671F') }}</span>
                <div class="bt-row-ctrl"><input v-model="btForm.end_date" type="date" class="bt-date-native ft-mono" /></div>
              </div>
            </div>
          </div>

          <div class="bt-inspector-sec">
            <div class="bt-sec-label"><span>{{ L('Strategy & Universe', '\u7B56\u7565\u4E0E\u6807\u7684') }}</span></div>
            <div class="bt-inset-group">
              <div class="bt-form-row">
                <span class="bt-row-lbl">{{ L('Engine', '\u56DE\u6D4B\u5F15\u64CE') }}</span>
                <div class="bt-row-ctrl">
                  <div class="bt-seg">
                    <button type="button" :class="['bt-seg-btn', btForm.engine === 'vectorbt' ? 'on' : '']" @click="selectEngine('vectorbt')">{{ L('Timing / Rot.', '\u62E9\u65F6\u8F6E\u52A8') }}</button>
                    <button type="button" :class="['bt-seg-btn', btForm.engine === 'qlib' ? 'on' : '']" @click="selectEngine('qlib')">{{ L('Multi-Factor', '\u591A\u56E0\u5B50') }}</button>
                  </div>
                </div>
              </div>

              <div v-if="btForm.engine === 'vectorbt'" class="bt-form-row">
                <span class="bt-row-lbl">{{ L('Strategy', '\u7B56\u7565\u6A21\u578B') }}</span>
                <div class="bt-row-ctrl">
                  <ui-select :value="btForm.strategy" size="small" style="width:168px" @change="onStrategyChange">
                    <ui-select-option v-for="t in vectorbtTemplates" :key="t.id" :value="t.id">{{ t.name }}</ui-select-option>
                  </ui-select>
                </div>
              </div>

              <div v-if="btForm.engine === 'vectorbt'" class="bt-form-row">
                <span class="bt-row-lbl">{{ L('Interval', 'K\u7EBF\u5468\u671F') }}</span>
                <div class="bt-row-ctrl">
                  <ui-select v-model:value="btForm.interval" size="small" style="width:168px">
                    <ui-select-option v-for="iv in INTERVAL_OPTIONS" :key="iv.value" :value="iv.value">{{ isEn ? (iv.label_en || iv.label) : iv.label }}</ui-select-option>
                  </ui-select>
                </div>
              </div>

              <template v-if="isSingleAssetStrategy">
                <div class="bt-form-row col">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                    <span class="bt-row-lbl">{{ L('Symbol', '\u4EA4\u6613\u6807\u7684') }}</span>
                    <div style="display:flex;flex:1;justify-content:flex-end">
                      <symbol-picker mode="select" compact width="196px" :model-value="btForm.symbol" :label="btForm.symbol" :watchlist="watchlist" :placeholder="L('Search ticker or name\u2026', '\u8F93\u5165\u4EE3\u7801\u6216\u540D\u79F0\u641C\u7D22\u2026')" @pick="onPickSymbol" />
                    </div>
                  </div>
                  <div class="bt-chip-strip">
                    <button v-for="qs in QUICK_SYMBOLS" :key="qs.code" type="button"
                            :class="['bt-chip-btn', btForm.symbol === qs.code ? 'on' : '']"
                            @click="btForm.symbol = qs.code">{{ isEn ? (qs.label_en || qs.label) : qs.label }}</button>
                  </div>
                </div>
              </template>
              <div v-else class="bt-form-row">
                <span class="bt-row-lbl">{{ L('Universe', '\u8D44\u4EA7\u6C60') }}</span>
                <div class="bt-row-ctrl">
                  <ui-select v-model:value="btForm.universe" size="small" style="width:168px">
                    <ui-select-option v-for="u in universeOptions" :key="u.value" :value="u.value">{{ u.label }}</ui-select-option>
                  </ui-select>
                </div>
              </div>

              <!-- Strategy-Specific Rows -->
              <template v-if="btForm.strategy === 'dual_ma'">
                <div class="bt-form-row"><span class="bt-row-lbl">\u5FEB\u7EBF\u5468\u671F</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.fast" :min="2" :max="120" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u6162\u7EBF\u5468\u671F</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.slow" :min="5" :max="250" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u6307\u6570\u5747\u7EBF EMA</span><div class="bt-row-ctrl"><ui-switch v-model:checked="btForm.sp.ema" size="small" /></div></div>
              </template>

              <template v-else-if="btForm.strategy === 'macd_trend'">
                <div class="bt-form-row"><span class="bt-row-lbl">\u5FEB\u7EBF\u5468\u671F</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.fast" :min="4" :max="50" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u6162\u7EBF\u5468\u671F</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.slow" :min="10" :max="100" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u4FE1\u53F7\u5468\u671F</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.signal" :min="3" :max="30" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u957F\u671F\u8FC7\u6EE4\u5747\u7EBF</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.ma_filter" :min="0" :max="250" size="small" style="width:92px" /></div></div>
              </template>

              <template v-else-if="btForm.strategy === 'rsi_boll_reversion'">
                <div class="bt-form-row"><span class="bt-row-lbl">RSI \u5468\u671F</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.rsi_window" :min="4" :max="30" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u5E03\u6797\u5468\u671F</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.boll_window" :min="10" :max="60" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u8D85\u5356\u9608\u503C</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.rsi_low" :min="10" :max="50" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u8D85\u4E70\u9608\u503C</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.rsi_high" :min="50" :max="90" size="small" style="width:92px" /></div></div>
              </template>

              <template v-else-if="btForm.strategy === 'turtle_breakout'">
                <div class="bt-form-row"><span class="bt-row-lbl">\u7A81\u7834\u5468\u671F</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.entry_window" :min="5" :max="120" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u79BB\u573A\u5468\u671F</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.exit_window" :min="3" :max="60" size="small" style="width:92px" /></div></div>
              </template>

              <template v-else-if="btForm.strategy === 'etf_momentum_rotation'">
                <div class="bt-form-row"><span class="bt-row-lbl">\u52A8\u91CF\u56DE\u770B</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.lookback" :min="5" :max="120" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u8C03\u4ED3\u95F4\u9694</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.rebalance_days" :min="1" :max="60" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u6301\u4ED3\u6570\u91CF</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.top_k" :min="1" :max="15" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u7A7A\u4ED3\u907F\u9669</span><div class="bt-row-ctrl"><ui-switch v-model:checked="btForm.sp.abs_momentum_filter" size="small" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u98CE\u9669\u8C03\u6574\u52A8\u91CF</span><div class="bt-row-ctrl"><ui-switch v-model:checked="btForm.sp.risk_adjusted" size="small" /></div></div>
              </template>

              <template v-else-if="btForm.strategy === 'factor_timing'">
                <div class="bt-form-row">
                  <span class="bt-row-lbl">\u4FE1\u53F7\u56E0\u5B50</span>
                  <div class="bt-row-ctrl">
                    <ui-select v-model:value="btForm.sp.factor_id" size="small" show-search style="width:168px">
                      <ui-select-option v-for="f in allFactors" :key="f.id" :value="f.id">{{ f.name }}</ui-select-option>
                    </ui-select>
                  </div>
                </div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u5206\u4F4D\u7A97\u53E3</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.pct_window" :min="20" :max="500" :step="10" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u4E70\u5165\u5206\u4F4D</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.buy_quantile" :min="0.05" :max="0.98" :step="0.05" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u5356\u51FA\u5206\u4F4D</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.sell_quantile" :min="0.02" :max="0.95" :step="0.05" size="small" style="width:92px" /></div></div>
              </template>

              <template v-else-if="btForm.strategy === 'custom_code'">
                <div class="bt-form-row">
                  <span class="bt-row-lbl">\u7B56\u7565\u540D\u79F0</span>
                  <div class="bt-row-ctrl"><ui-input v-model:value="btForm.sp.code_name" size="small" style="width:160px" /></div>
                </div>
                <div class="bt-form-row">
                  <span class="bt-row-lbl">\u4EE3\u7801\u5DE5\u4F5C\u533A</span>
                  <div class="bt-row-ctrl">
                    <button type="button" class="bt-text-btn" @click="showCodePane = !showCodePane">{{ showCodePane ? '\u6536\u8D77\u5206\u5C4F' : '\u5C55\u5F00\u5206\u5C4F' }}</button>
                  </div>
                </div>
              </template>

              <template v-else-if="btForm.engine === 'qlib'">
                <div class="bt-form-row">
                  <span class="bt-row-lbl">\u5408\u6210\u6A21\u578B</span>
                  <div class="bt-row-ctrl">
                    <ui-select v-model:value="btForm.sp.model_type" size="small" style="width:160px">
                      <ui-select-option value="lightgbm">LightGBM</ui-select-option>
                      <ui-select-option value="linear_ic">RankIC \u52A0\u6743</ui-select-option>
                    </ui-select>
                  </div>
                </div>
                <div v-if="btForm.custom_factor_ids.length" class="bt-form-row">
                  <span class="bt-row-lbl">\u81EA\u9009\u56E0\u5B50\u7BEE</span>
                  <div class="bt-row-ctrl">
                    <span class="ft-mono bt-muted">{{ btForm.custom_factor_ids.length }} \u9879</span>
                    <button type="button" class="bt-text-btn" @click="btForm.custom_factor_ids = []">\u91CD\u7F6E</button>
                  </div>
                </div>
                <div v-else class="bt-form-row">
                  <span class="bt-row-lbl">\u7279\u5F81\u96C6\u5408</span>
                  <div class="bt-row-ctrl">
                    <ui-select v-model:value="btForm.sp.factor_set" size="small" style="width:160px">
                      <ui-select-option v-for="fs in FACTOR_SETS" :key="fs.id" :value="fs.id">{{ isEn ? (fs.label_en || fs.label) : fs.label }}</ui-select-option>
                    </ui-select>
                  </div>
                </div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u6301\u4ED3\u6570\u91CF</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.topk" :min="3" :max="50" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u5355\u6B21\u8F6E\u6362</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.n_drop" :min="1" :max="20" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u8C03\u4ED3\u95F4\u9694</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.rebalance_days" :min="1" :max="30" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u9884\u6D4B\u5468\u671F</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.label_horizon" :min="1" :max="20" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u8BAD\u7EC3\u96C6\u6BD4\u4F8B</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.sp.train_ratio" :min="0.35" :max="0.75" :step="0.05" size="small" style="width:92px" /></div></div>
              </template>
            </div>
          </div>

          <div class="bt-inspector-sec">
            <div class="bt-sec-label"><span>\u4EA4\u6613\u6210\u672C</span></div>
            <div class="bt-inset-group">
              <div class="bt-form-row"><span class="bt-row-lbl">\u521D\u59CB\u8D44\u91D1</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.init_cash" :min="10000" :step="100000" size="small" style="width:126px" /></div></div>
              <div class="bt-form-row">
                <span class="bt-row-lbl">\u4E1A\u7EE9\u57FA\u51C6</span>
                <div class="bt-row-ctrl">
                  <ui-select v-model:value="btForm.benchmark" size="small" style="width:126px">
                    <ui-select-option v-for="bm in BENCHMARK_OPTIONS" :key="bm.value" :value="bm.value">{{ isEn ? (bm.label_en || bm.label) : bm.label }}</ui-select-option>
                    <ui-select-option v-if="isSingleAssetStrategy" value="self">{{ L('Buy & Hold', '\u6807\u7684\u6301\u6709') }}</ui-select-option>
                  </ui-select>
                </div>
              </div>
              <div class="bt-form-row"><span class="bt-row-lbl">\u4F63\u91D1 bps</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.fees_bps" :min="0" :max="50" :step="0.5" size="small" style="width:92px" /></div></div>
              <div v-if="btForm.engine === 'qlib'" class="bt-form-row"><span class="bt-row-lbl">\u5370\u82B1\u7A0E bps</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.stamp_duty_bps" :min="0" :max="50" :step="0.5" size="small" style="width:92px" /></div></div>
              <div class="bt-form-row"><span class="bt-row-lbl">\u6ED1\u70B9 bps</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.slippage_bps" :min="0" :max="50" :step="1" size="small" style="width:92px" /></div></div>
            </div>
          </div>

          <div v-if="isSingleAssetStrategy" class="bt-inspector-sec">
            <div class="bt-sec-label"><span>\u98CE\u63A7\u9608\u503C</span></div>
            <div class="bt-inset-group">
              <div class="bt-form-row"><span class="bt-row-lbl">\u6B62\u635F %</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.stop_loss_pct" :min="0" :max="50" size="small" style="width:92px" /></div></div>
              <div class="bt-form-row"><span class="bt-row-lbl">\u6B62\u76C8 %</span><div class="bt-row-ctrl"><ui-input-number v-model:value="btForm.take_profit_pct" :min="0" :max="200" size="small" style="width:92px" /></div></div>
            </div>
          </div>
        </div>

        <!-- Tab 2: Integrated Experiment Runs (enables clean 2-column mode) -->
        <div v-else-if="rightRailMode === 'runs'" class="bt-inspector-runs">
          <div class="bt-runs-filter-row">
            <input v-model="runsQuery" type="text" class="bt-search-mini" :placeholder="L('Search runs', '\u641C\u7D22\u5B9E\u9A8C')" />
            <div class="bt-seg">
              <button v-for="sk in [{k:'time',l:L('Time','\u65F6\u95F4')},{k:'sharpe',l:L('Sharpe','\u590F\u666E')},{k:'return',l:L('Ret','\u6536\u76CA')}]" :key="'rrs-' + sk.k"
                      type="button" :class="['bt-seg-btn', runsSort === sk.k ? 'on' : '']"
                      @click="runsSort = sk.k">{{ sk.l }}</button>
            </div>
          </div>
          <div v-if="compareIds.length" class="bt-cmp-strip">
            <span>{{ L('Compare (' + compareIds.length + ')', '\u5DF2\u9009 ' + compareIds.length + ' \u9879\u5BF9\u6BD4') }}</span>
            <button type="button" class="bt-text-btn" @click="$emit('clear-compare')">{{ L('Clear', '\u6E05\u7A7A') }}</button>
          </div>
          <div class="bt-runs-scroll">
            <div v-if="!displayJobs.length" class="bt-empty">{{ L('No runs yet', '\u6682\u65E0\u5B9E\u9A8C') }}</div>
            <div v-for="j in displayJobs" :key="'rr-' + j.id"
                 :class="['bt-run-row', activeBtJob && activeBtJob.id === j.id ? 'on' : '']"
                 @click="$emit('select-job', j.id)"
                 @dblclick.stop="startEditJobTitle(j)">
              <div class="bt-run-top">
                <ui-checkbox v-if="j.status === 'done'"
                             :checked="compareIds.includes(j.id)"
                             @click.stop
                             @change="$emit('toggle-compare', j)" />
                <input v-if="editingJobId === j.id" v-model="editingTitle" type="text" class="bt-search-mini"
                       @click.stop @blur="commitEditJobTitle(j)" @keydown.enter.prevent="commitEditJobTitle(j)" />
                <span v-else class="bt-run-title" :title="customJobTitles[j.id] || j.title">{{ customJobTitles[j.id] || j.title }}</span>
                <div :class="['bt-run-actions', pinnedJobIds.includes(j.id) ? 'has-pin' : '']">
                  <button type="button" :class="['bt-mini-act', pinnedJobIds.includes(j.id) ? 'pinned' : '']"
                          @click.stop="$emit('toggle-pin-job', j.id)"
                          v-html="pinnedJobIds.includes(j.id) ? ICONS.pinFill : ICONS.pin"></button>
                  <button type="button" class="bt-mini-act del" @click.stop="$emit('delete-job', j.id)">\xD7</button>
                </div>
              </div>
              <div class="bt-run-bot ft-mono">
                <template v-if="j.status === 'done' && j.summary && j.summary.total_return != null">
                  <span :class="clsVal(j.summary.total_return)">{{ fmtSigned(j.summary.total_return, '%', 1) }}</span>
                  <span>SR {{ j.summary.sharpe }}</span>
                  <span class="bt-down">{{ j.summary.max_drawdown }}%</span>
                </template>
                <span v-else-if="j.status === 'failed'" class="bt-up">{{ L('Failed', '\u5931\u8D25') }}</span>
                <span v-else>{{ j.progress }}%</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Tab 3: Clean Key-Value Performance Metrics -->
        <div v-else class="bt-inspector-scroll">
          <div v-if="!btResult" class="bt-empty">\u6682\u65E0\u6307\u6807</div>
          <template v-else>
            <div class="bt-inspector-sec">
              <div class="bt-sec-label"><span>\u6536\u76CA\u8868\u73B0</span></div>
              <div class="bt-inset-group">
                <div class="bt-kv-row"><span>\u671F\u672B\u6743\u76CA</span><b class="ft-mono">{{ Number(btResult.kpis.final_equity).toLocaleString() }}</b></div>
                <div class="bt-kv-row"><span>\u7D2F\u8BA1\u6536\u76CA</span><b class="ft-mono" :class="clsVal(btResult.kpis.total_return)">{{ fmtSigned(btResult.kpis.total_return) }}</b></div>
                <div class="bt-kv-row"><span>\u5E74\u5316\u6536\u76CA</span><b class="ft-mono" :class="clsVal(btResult.kpis.annual_return)">{{ fmtSigned(btResult.kpis.annual_return) }}</b></div>
                <div class="bt-kv-row"><span>\u57FA\u51C6\u5E74\u5316</span><b class="ft-mono">{{ fmtSigned(btResult.kpis.benchmark_annual) }}</b></div>
                <div class="bt-kv-row"><span>\u8D85\u989D\u5E74\u5316</span><b class="ft-mono" :class="clsVal(btResult.kpis.excess_annual)">{{ fmtSigned(btResult.kpis.excess_annual) }}</b></div>
                <div class="bt-kv-row"><span>Alpha / Beta</span><b class="ft-mono">{{ fmtSigned(btResult.kpis.alpha) }} / {{ btResult.kpis.beta }}</b></div>
              </div>
            </div>

            <div class="bt-inspector-sec">
              <div class="bt-sec-label"><span>\u98CE\u9669\u6BD4\u7387</span></div>
              <div class="bt-inset-group">
                <div class="bt-kv-row"><span>\u590F\u666E\u6BD4\u7387</span><b class="ft-mono">{{ btResult.kpis.sharpe }}</b></div>
                <div class="bt-kv-row"><span>\u7D22\u63D0\u8BFA\u6BD4\u7387</span><b class="ft-mono">{{ btResult.kpis.sortino }}</b></div>
                <div class="bt-kv-row"><span>\u5361\u739B\u6BD4\u7387</span><b class="ft-mono">{{ btResult.kpis.calmar }}</b></div>
                <div class="bt-kv-row"><span>\u4FE1\u606F\u6BD4\u7387</span><b class="ft-mono">{{ btResult.kpis.info_ratio }}</b></div>
              </div>
            </div>

            <div class="bt-inspector-sec">
              <div class="bt-sec-label"><span>\u56DE\u64A4\u4E0E\u6CE2\u52A8</span></div>
              <div class="bt-inset-group">
                <div class="bt-kv-row"><span>\u6700\u5927\u56DE\u64A4</span><b class="ft-mono bt-down">{{ btResult.kpis.max_drawdown }}%</b></div>
                <div class="bt-kv-row"><span>\u6700\u957F\u6C34\u4E0B\u5929\u6570</span><b class="ft-mono">{{ btResult.kpis.max_dd_days }}d</b></div>
                <div class="bt-kv-row"><span>\u5E74\u5316\u6CE2\u52A8\u7387</span><b class="ft-mono">{{ btResult.kpis.volatility }}%</b></div>
                <div class="bt-kv-row"><span>VaR / CVaR 95%</span><b class="ft-mono bt-down">{{ btResult.kpis.var_95 }}% / {{ btResult.kpis.cvar_95 }}%</b></div>
                <div class="bt-kv-row"><span>\u504F\u5EA6 / \u5CF0\u5EA6</span><b class="ft-mono">{{ btResult.kpis.skew }} / {{ btResult.kpis.kurtosis }}</b></div>
              </div>
            </div>

            <div class="bt-inspector-sec">
              <div class="bt-sec-label"><span>\u4EA4\u6613\u7EDF\u8BA1</span></div>
              <div class="bt-inset-group">
                <div class="bt-kv-row"><span>\u6210\u4EA4\u7B14\u6570</span><b class="ft-mono">{{ btResult.kpis.total_trades }}</b></div>
                <div class="bt-kv-row"><span>\u80DC\u7387 / \u65E5\u80DC\u7387</span><b class="ft-mono">{{ btResult.kpis.win_rate }}% / {{ btResult.kpis.pos_days_pct }}%</b></div>
                <div class="bt-kv-row"><span>\u76C8\u4E8F\u6BD4 / \u671F\u671B</span><b class="ft-mono">{{ btResult.kpis.profit_factor }} / {{ fmtSigned(btResult.kpis.expectancy) }}</b></div>
                <div class="bt-kv-row"><span>\u5747\u76C8 / \u5747\u4E8F</span><b class="ft-mono">{{ fmtSigned(btResult.kpis.avg_win_pct) }} / {{ fmtSigned(btResult.kpis.avg_loss_pct) }}</b></div>
                <div class="bt-kv-row"><span>\u6700\u5927\u8FDE\u76C8 / \u8FDE\u4E8F</span><b class="ft-mono">{{ btResult.kpis.max_win_streak }}d / {{ btResult.kpis.max_loss_streak }}d</b></div>
                <div class="bt-kv-row"><span>\u5E73\u5747\u6301\u4ED3</span><b class="ft-mono">{{ btResult.kpis.avg_holding_days }}d</b></div>
              </div>
            </div>
          </template>
        </div>

        <div class="bt-inspector-foot">
          <div v-if="isFormDirty && activeBtJob" class="bt-dirty-bar">
            <span>{{ L('Params modified', '\u53C2\u6570\u5DF2\u4FEE\u6539') }}</span>
            <button type="button" class="bt-text-btn" @click="$emit('restore-job-params', activeBtJob)">{{ L('Restore', '\u8FD8\u539F') }}</button>
          </div>
          <button type="button" class="bt-primary-btn block" :disabled="isBtRunning" @click="$emit('run-backtest')">
            {{ isBtRunning ? L('Computing...', '\u8BA1\u7B97\u4E2D...') : L('Run Backtest', '\u8FD0\u884C\u56DE\u6D4B') }}
          </button>
          <button v-if="canSweep" type="button" class="bt-ghost-btn" style="width:100%;justify-content:center;height:29px"
                  :disabled="isSweepRunning" @click="mainView = 'sweep'; triggerSweep()">
            {{ isSweepRunning ? L('Scanning...', '\u626B\u63CF\u4E2D...') : L('Param Sensitivity Sweep', '\u53C2\u6570\u654F\u611F\u6027\u626B\u63CF') }}
          </button>
        </div>
      </aside>
    </template>
  </div>
  `};var Vd={name:"FactorLabView",components:{O2Echarts:Ws},props:{dark:{type:Boolean,default:!1},colorScheme:{type:String,default:"cn"},leftWidthPct:{type:Number,default:44},allFactors:{type:Array,default:()=>[]},leaderboardMap:{type:Object,default:()=>({})},universeOptions:{type:Array,default:()=>[]},evalForm:{type:Object,required:!0},selectedFactorId:{type:String,default:""},useCustomExpr:{type:Boolean,default:!1},customFactorExpr:{type:String,default:""},factorBasket:{type:Array,default:()=>[]},evalResult:{type:Object,default:null},activeBatchJob:{type:Object,default:null},activeEvalJob:{type:Object,default:null},isBatchRunning:{type:Boolean,default:!1},isEvalRunning:{type:Boolean,default:!1},corrModalOpen:{type:Boolean,default:!1},corrLoading:{type:Boolean,default:!1},corrResult:{type:Object,default:null}},emits:["update:leftWidthPct","update:selectedFactorId","update:useCustomExpr","update:customFactorExpr","update:corrModalOpen","select-factor","run-eval","run-batch","save-custom-factor","delete-custom-factor","toggle-basket","clear-basket","open-corr","send-basket-qlib","send-factor-timing"],setup(s,{emit:t}){let e=q(null),i=q("ALL"),n=q(""),o=q("abs_icir"),r=q("desc"),l=q(5),a=q(""),c=q("series"),h=q("stocks"),u=q(null),d=q(!!s.useCustomExpr),p=U(()=>{let R=n.value.trim().toLowerCase(),P=(s.allFactors||[]).filter(j=>i.value!=="ALL"&&j.family!==i.value?!1:R?(j.id||"").toLowerCase().includes(R)||(j.name||"").toLowerCase().includes(R)||(j.formula||"").toLowerCase().includes(R):!0).map(j=>{let B=s.leaderboardMap[j.id]||null;return{...j,ic_1d:B?B.ic_1d:null,ic_mean:B?B.ic_mean:null,icir:B?B.icir:null,abs_icir:B?Math.abs(B.icir||0):-1,ic_win_rate:B?B.ic_win_rate:null,ls_spread_bps:B?B.ls_spread_bps:null,turnover_pct:B?B.turnover_pct:null}}),O=o.value,E=r.value==="asc"?1:-1;return P.sort((j,B)=>{let z=j[O]==null?-999999:Number(j[O]),$=B[O]==null?-999999:Number(B[O]);return z===$?String(j.id).localeCompare(String(B.id)):(z-$)*E}),P});function f(R){o.value===R?r.value=r.value==="desc"?"asc":"desc":(o.value=R,r.value="desc")}let b=U(()=>s.useCustomExpr?{id:"custom",name:a.value.trim()||N("Custom Expression","\u81EA\u5B9A\u4E49\u8868\u8FBE\u5F0F"),formula:s.customFactorExpr}:(s.allFactors||[]).find(R=>R.id===s.selectedFactorId)||null),m=U(()=>{let R=s.evalResult&&s.evalResult.summary||[];if(!R.length)return null;let P=R.find(E=>E.period==="5D")||R[0];return{ic1d:(R.find(E=>E.period==="1D")||P).ic_mean,ic5d:P.ic_mean,icir:P.icir,winRate:P.ic_win_rate,spreadBps:P.ls_spread_bps,turnover:P.top_turnover_pct}});function y(R){let P=s.customFactorExpr||"",O=u.value;if(t("update:useCustomExpr",!0),!O){t("update:customFactorExpr",P?`${P} ${R}`:R);return}let E=O.selectionStart??P.length,j=O.selectionEnd??P.length,B=P.slice(0,E)+R+P.slice(j);t("update:customFactorExpr",B),requestAnimationFrame(()=>{O.focus(),O.selectionStart=O.selectionEnd=E+R.length})}function g(R){a.value=R.name,t("update:useCustomExpr",!0),t("update:customFactorExpr",R.expr)}function v(){let R=(s.customFactorExpr||"").trim();R&&(t("save-custom-factor",{name:a.value.trim()||R.slice(0,20),expr:R}),a.value="")}function x(R){R.preventDefault();let P=e.value;if(!P)return;let O=P.getBoundingClientRect(),E=B=>{let z=(B.clientX-O.left)/Math.max(1,O.width)*100;t("update:leftWidthPct",Math.max(32,Math.min(62,Math.round(z*10)/10)))},j=()=>{window.removeEventListener("pointermove",E),window.removeEventListener("pointerup",j)};window.addEventListener("pointermove",E),window.addEventListener("pointerup",j)}let w=U(()=>Bd(s.evalResult,s.dark,s.colorScheme)),M=U(()=>Ad(s.evalResult,s.dark,s.colorScheme)),_=U(()=>Nd(s.evalResult,s.dark,s.colorScheme)),C=U(()=>Od(s.evalResult,s.dark,s.colorScheme)),L=U(()=>Wd(s.evalResult,s.dark,s.colorScheme)),I=U(()=>Dd(s.corrResult,s.dark,s.colorScheme));return{FACTOR_FAMILIES:ua,FORMULA_OPS:da,FORMULA_FIELDS:pa,FORMULA_EXAMPLES:fa,containerRef:e,formulaRef:u,factorFamily:i,factorSearch:n,factorSortKey:o,factorSortDir:r,batchHorizon:l,newCustomName:a,icPanelTab:c,crossPanelTab:h,formulaStudioOpen:d,sortedRows:p,activeFactorMeta:b,primarySummary:m,quantileNavOpt:w,quantileBarOpt:M,icDecayOpt:_,icSeriesOpt:C,factorHistOpt:L,corrHeatmapOpt:I,toggleSort:f,insertToken:y,applyExample:g,handleSaveCustom:v,startSplitResize:x,fmtSigned:As,clsVal:Ns,L:N,isEn:Mt}},template:`
  <div ref="containerRef" class="bt-factor-ide">
    <!-- Left Master Pane: Factor Library + Formula Studio -->
    <div class="bt-fac-left" :style="{ width: leftWidthPct + '%' }">
      <div class="bt-fac-filterbar">
        <div class="bt-seg">
          <button v-for="fam in FACTOR_FAMILIES" :key="fam.id" type="button"
                  :class="['bt-seg-btn', factorFamily === fam.id ? 'on' : '']"
                  @click="factorFamily = fam.id">{{ isEn ? (fam.label_en || fam.label) : fam.label }}</button>
        </div>
        <input v-model="factorSearch" type="text" class="bt-search-mini" :placeholder="L('Search factors or formulas', '\u641C\u7D22\u56E0\u5B50\u6216\u516C\u5F0F')" style="min-width:110px" />
        <div class="bt-seg">
          <button v-for="hz in [1, 5, 10, 20]" :key="hz" type="button"
                  :class="['bt-seg-btn', batchHorizon === hz ? 'on' : '']"
                  @click="batchHorizon = hz">{{ hz }}D</button>
        </div>
        <button type="button" class="bt-ghost-btn" :disabled="isBatchRunning"
                @click="$emit('run-batch', { family: factorFamily === 'Custom' ? 'ALL' : factorFamily, horizon: batchHorizon })">
          {{ isBatchRunning ? L('Scanning', '\u626B\u63CF\u4E2D') : L('Batch Eval', '\u6279\u91CF\u68C0\u9A8C') }}
        </button>
      </div>

      <div v-if="isBatchRunning && activeBatchJob" class="bt-progress-strip">
        <span>{{ activeBatchJob.stage || L('Scanning factors', '\u6B63\u5728\u626B\u63CF\u56E0\u5B50') }}</span>
        <div class="bt-prog-track"><div class="bt-prog-fill" :style="{ width: (activeBatchJob.progress || 5) + '%' }"></div></div>
        <span class="ft-mono">{{ activeBatchJob.progress }}%</span>
      </div>

      <div class="bt-fac-table-wrap">
        <table class="bt-tbl">
          <thead>
            <tr>
              <th style="width:32px"></th>
              <th>{{ L('Factor', '\u56E0\u5B50') }}</th>
              <th>{{ L('Family', '\u5206\u7C7B') }}</th>
              <th class="num sortable" @click="toggleSort('ic_1d')">1D IC {{ factorSortKey==='ic_1d'?(factorSortDir==='desc'?'\u2193':'\u2191'):'' }}</th>
              <th class="num sortable" @click="toggleSort('ic_mean')">5D IC {{ factorSortKey==='ic_mean'?(factorSortDir==='desc'?'\u2193':'\u2191'):'' }}</th>
              <th class="num sortable" @click="toggleSort('abs_icir')">ICIR {{ factorSortKey==='abs_icir'?(factorSortDir==='desc'?'\u2193':'\u2191'):'' }}</th>
              <th class="num sortable" @click="toggleSort('ls_spread_bps')">{{ L('L/S bps', '\u591A\u7A7A bps') }} {{ factorSortKey==='ls_spread_bps'?(factorSortDir==='desc'?'\u2193':'\u2191'):'' }}</th>
              <th class="num sortable" @click="toggleSort('turnover_pct')">{{ L('Turnover', '\u6362\u624B') }} {{ factorSortKey==='turnover_pct'?(factorSortDir==='desc'?'\u2193':'\u2191'):'' }}</th>
              <th style="width:28px"></th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="!sortedRows.length"><td colspan="9" class="bt-empty">{{ L('No matching factors', '\u65E0\u5339\u914D\u56E0\u5B50') }}</td></tr>
            <tr v-for="row in sortedRows" :key="row.id"
                :class="['clickable', !useCustomExpr && selectedFactorId === row.id ? 'on' : '']"
                @click="$emit('select-factor', row)">
              <td @click.stop>
                <ui-checkbox
                  :checked="factorBasket.includes(row.id)"
                  @change="$emit('toggle-basket', row.id)"
                />
              </td>
              <td>
                <div style="font-weight:500">{{ row.name }}</div>
                <div class="ft-mono bt-subtle" style="font-size:10.5px;max-width:190px;overflow:hidden;text-overflow:ellipsis">{{ row.formula }}</div>
              </td>
              <td class="bt-muted">{{ row.family === 'Custom' ? L('Custom', '\u81EA\u5B9A\u4E49') : row.family }}</td>
              <td class="ft-mono num" :class="clsVal(row.ic_1d)">{{ row.ic_1d == null ? '-' : fmtSigned(row.ic_1d, '', 4) }}</td>
              <td class="ft-mono num" :class="clsVal(row.ic_mean)"><b>{{ row.ic_mean == null ? '-' : fmtSigned(row.ic_mean, '', 4) }}</b></td>
              <td class="ft-mono num">{{ row.icir == null ? '-' : fmtSigned(row.icir, '', 3) }}</td>
              <td class="ft-mono num" :class="clsVal(row.ls_spread_bps)">{{ row.ls_spread_bps == null ? '-' : fmtSigned(row.ls_spread_bps, '', 1) }}</td>
              <td class="ft-mono num bt-muted">{{ row.turnover_pct == null ? '-' : (row.turnover_pct + '%') }}</td>
              <td @click.stop>
                <button v-if="row.isCustom" type="button" class="bt-mini-act del" @click="$emit('delete-custom-factor', row.id)">\xD7</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Collapsible Formula Studio (collapsed by default so factor leaderboard gets full height) -->
      <div class="bt-formula-studio" :class="{ collapsed: !formulaStudioOpen && !useCustomExpr }">
        <div class="bt-formula-toggle-bar" @click="formulaStudioOpen = !(formulaStudioOpen || useCustomExpr); if (!formulaStudioOpen) $emit('update:useCustomExpr', false)">
          <span style="font-weight:500;font-size:12px">{{ L('Custom Formula Studio', '\u81EA\u5B9A\u4E49\u56E0\u5B50\u516C\u5F0F') }}</span>
          <span class="bt-muted" style="font-size:11.5px">{{ (formulaStudioOpen || useCustomExpr) ? L('Collapse \u25BE', '\u6536\u8D77 \u25BE') : L('Expand \u25B4', '\u5C55\u5F00\u7F16\u5199 \u25B4') }}</span>
        </div>
        <template v-if="formulaStudioOpen || useCustomExpr">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap">
          <div class="bt-chip-strip">
            <button v-for="op in FORMULA_OPS" :key="op.lbl" type="button" class="bt-chip-btn ft-mono"
                    @click="insertToken(op.insert)">{{ op.lbl }}</button>
            <button v-for="fd in FORMULA_FIELDS" :key="fd.lbl" type="button" class="bt-chip-btn ft-mono"
                    @click="insertToken(fd.insert)">{{ fd.lbl }}</button>
          </div>
          <div class="bt-chip-strip">
            <button v-for="ex in FORMULA_EXAMPLES" :key="ex.name" type="button" class="bt-chip-btn"
                    @click="applyExample(ex)">{{ isEn ? (ex.name_en || ex.name) : ex.name }}</button>
          </div>
        </div>

        <textarea ref="formulaRef" :value="customFactorExpr" class="bt-formula-input ft-mono" spellcheck="false"
                  placeholder="-ts_corr(rank(delta(log(volume), 2)), rank((close - open) / open), 6)"
                  @focus="$emit('update:useCustomExpr', true)"
                  @input="(e) => { $emit('update:useCustomExpr', true); $emit('update:customFactorExpr', e.target.value) }"
                  @keydown.ctrl.enter.prevent="$emit('run-eval', { custom: true })"
                  @keydown.meta.enter.prevent="$emit('run-eval', { custom: true })"></textarea>

        <div style="display:flex;align-items:center;gap:6px">
          <input v-model="newCustomName" type="text" class="bt-search-mini" :placeholder="L('Factor name', '\u56E0\u5B50\u540D\u79F0')" style="max-width:140px" />
          <button type="button" class="bt-ghost-btn" :disabled="!customFactorExpr.trim()" @click="handleSaveCustom">{{ L('Save to List', '\u4FDD\u5B58\u81F3\u5217\u8868') }}</button>
          <span style="flex:1"></span>
          <button type="button" class="bt-primary-btn" :disabled="isEvalRunning || !customFactorExpr.trim()"
                  @click="$emit('update:useCustomExpr', true); $emit('run-eval', { custom: true })">
            {{ isEvalRunning && useCustomExpr ? L('Computing...', '\u8BA1\u7B97\u4E2D...') : L('Evaluate Formula', '\u68C0\u9A8C\u516C\u5F0F') }}
          </button>
        </div>
        </template>
      </div>

      <!-- Basket Action Bar -->
      <div v-if="factorBasket.length" class="bt-basket-dock">
        <span>{{ L('Selected', '\u5DF2\u9009') }} <b>{{ factorBasket.length }}</b> {{ L('factors', '\u9879\u56E0\u5B50') }}</span>
        <div style="display:flex;align-items:center;gap:6px">
          <button type="button" class="bt-ghost-btn" :disabled="factorBasket.length < 2" @click="$emit('open-corr')">{{ L('Correlation', '\u76F8\u5173\u6027') }}</button>
          <button type="button" class="bt-primary-btn" @click="$emit('send-basket-qlib')">{{ L('Send to Multi-Factor', '\u9001\u5165\u591A\u56E0\u5B50') }}</button>
          <button type="button" class="bt-text-btn" @click="$emit('clear-basket')">{{ L('Clear', '\u6E05\u7A7A') }}</button>
        </div>
      </div>
    </div>

    <div class="bt-split-v" @pointerdown="startSplitResize"></div>

    <!-- Right Detail Pane: Alphalens Tearsheet -->
    <div class="bt-fac-right">
      <div class="bt-fac-detail-head">
        <div class="bt-th-meta">
          <div class="bt-th-title-group">
            <span class="bt-th-name">{{ (evalResult && evalResult.factor_name) || (activeFactorMeta && activeFactorMeta.name) || L('Factor Tearsheet', '\u56E0\u5B50\u68C0\u9A8C') }}</span>
            <span v-if="(evalResult && evalResult.formula) || (activeFactorMeta && activeFactorMeta.formula)" class="bt-th-sub ft-mono">
              {{ (evalResult && evalResult.formula) || (activeFactorMeta && activeFactorMeta.formula) }}
            </span>
          </div>

          <div class="bt-th-actions">
            <ui-select v-model:value="evalForm.universe" size="small" style="width:138px" @change="$emit('run-eval')">
              <ui-select-option v-for="u in universeOptions" :key="u.value" :value="u.value">{{ u.label }}</ui-select-option>
            </ui-select>
            <div class="bt-seg">
              <button type="button" :class="['bt-seg-btn', evalForm.quantiles === 5 ? 'on' : '']"
                      @click="evalForm.quantiles = 5; $emit('run-eval')">{{ L('5-Quantile', '5\u5C42') }}</button>
              <button type="button" :class="['bt-seg-btn', evalForm.quantiles === 10 ? 'on' : '']"
                      @click="evalForm.quantiles = 10; $emit('run-eval')">{{ L('10-Quantile', '10\u5C42') }}</button>
            </div>
            <button type="button" :class="['bt-ghost-btn', evalForm.standardize ? 'on' : '']"
                    @click="evalForm.standardize = !evalForm.standardize; $emit('run-eval')">{{ L('Z-Score', '\u6807\u51C6\u5316') }}</button>
            <button type="button" :class="['bt-ghost-btn', evalForm.flip_sign ? 'on' : '']"
                    @click="evalForm.flip_sign = !evalForm.flip_sign; $emit('run-eval')">{{ L('Invert', '\u53CD\u5411') }}</button>
            <button v-if="activeFactorMeta && !useCustomExpr" type="button" class="bt-ghost-btn"
                    @click="$emit('send-factor-timing', activeFactorMeta)">{{ L('Timing Backtest', '\u62E9\u65F6\u56DE\u6D4B') }}</button>
            <button type="button" class="bt-primary-btn" :disabled="isEvalRunning" @click="$emit('run-eval')">
              {{ isEvalRunning ? L('Evaluating', '\u68C0\u9A8C\u4E2D') : L('Run Eval', '\u8FD0\u884C\u68C0\u9A8C') }}
            </button>
          </div>
        </div>

        <div v-if="primarySummary" class="bt-fac-kpi-strip ft-mono">
          <div class="bt-kpi-item">
            <span class="bt-kpi-lbl">1D RankIC</span>
            <span :class="['bt-kpi-val', clsVal(primarySummary.ic1d)]">{{ fmtSigned(primarySummary.ic1d, '', 4) }}</span>
          </div>
          <div class="bt-kpi-item">
            <span class="bt-kpi-lbl">5D RankIC</span>
            <span :class="['bt-kpi-val', clsVal(primarySummary.ic5d)]">{{ fmtSigned(primarySummary.ic5d, '', 4) }}</span>
          </div>
          <div class="bt-kpi-item">
            <span class="bt-kpi-lbl">ICIR</span>
            <span class="bt-kpi-val">{{ fmtSigned(primarySummary.icir, '', 3) }}</span>
          </div>
          <div class="bt-kpi-item">
            <span class="bt-kpi-lbl">{{ L('IC Win%', 'IC \u80DC\u7387') }}</span>
            <span class="bt-kpi-val">{{ primarySummary.winRate != null ? primarySummary.winRate + '%' : '-' }}</span>
          </div>
          <div class="bt-kpi-item">
            <span class="bt-kpi-lbl">{{ L('L/S Daily', '\u591A\u7A7A\u65E5\u5747') }}</span>
            <span :class="['bt-kpi-val', clsVal(primarySummary.spreadBps)]">{{ fmtSigned(primarySummary.spreadBps, ' bps', 1) }}</span>
          </div>
          <div class="bt-kpi-item">
            <span class="bt-kpi-lbl">{{ L('Top Turnover', '\u5934\u90E8\u6362\u624B') }}</span>
            <span class="bt-kpi-val">{{ primarySummary.turnover != null ? primarySummary.turnover + '%' : '-' }}</span>
          </div>
        </div>
      </div>

      <div v-if="isEvalRunning && activeEvalJob" class="bt-progress-strip">
        <span>{{ activeEvalJob.stage || L('Running factor evaluation', '\u6B63\u5728\u8FD0\u884C\u56E0\u5B50\u68C0\u9A8C') }}</span>
        <div class="bt-prog-track"><div class="bt-prog-fill" :style="{ width: (activeEvalJob.progress || 5) + '%' }"></div></div>
        <span class="ft-mono">{{ activeEvalJob.progress }}%</span>
      </div>

      <div class="bt-fac-canvas">
        <div v-if="!evalResult" class="bt-empty" style="padding-top:80px">{{ L('Select a factor on the left or enter a formula to evaluate', '\u9009\u62E9\u5DE6\u4FA7\u56E0\u5B50\u6216\u8F93\u5165\u516C\u5F0F\u8FD0\u884C\u68C0\u9A8C') }}</div>

        <div v-else class="bt-card-grid">
          <div class="bt-card tall">
            <div class="bt-card-head">
              <span>{{ L('Quantile Cumulative Equity', '\u5206\u5C42\u7D2F\u8BA1\u51C0\u503C') }}</span>
              <span class="ft-mono bt-muted" style="font-weight:400;font-size:11px">{{ evalResult.symbol_count }} {{ L('symbols', '\u6807\u7684') }} \xB7 {{ evalResult.date_range[0] }} \u2013 {{ evalResult.date_range[1] }}</span>
            </div>
            <div class="bt-card-body"><o2-echarts :option="quantileNavOpt" :theme="dark ? 'dark' : 'light'" /></div>
          </div>

          <div class="bt-card tall">
            <div class="bt-card-head"><span>{{ L('Quantile Mean Return', '\u5206\u4F4D\u5E73\u5747\u6536\u76CA') }}</span></div>
            <div class="bt-card-body"><o2-echarts :option="quantileBarOpt" :theme="dark ? 'dark' : 'light'" /></div>
          </div>

          <div class="bt-card tall">
            <div class="bt-card-head">
              <span>{{ L('IC Analysis', 'IC \u68C0\u9A8C') }}</span>
              <div class="bt-seg">
                <button type="button" :class="['bt-seg-btn', icPanelTab === 'series' ? 'on' : '']" @click="icPanelTab = 'series'">{{ L('Series', '\u65F6\u5E8F') }}</button>
                <button type="button" :class="['bt-seg-btn', icPanelTab === 'decay' ? 'on' : '']" @click="icPanelTab = 'decay'">{{ L('Decay', '\u8870\u51CF') }}</button>
              </div>
            </div>
            <div class="bt-card-body">
              <o2-echarts :option="icPanelTab === 'series' ? icSeriesOpt : icDecayOpt" :theme="dark ? 'dark' : 'light'" />
            </div>
          </div>

          <div class="bt-card tall">
            <div class="bt-card-head">
              <span>{{ L('Cross-Section', '\u622A\u9762\u7279\u5F81') }} \xB7 {{ evalResult.latest_date }}</span>
              <div class="bt-seg">
                <button type="button" :class="['bt-seg-btn', crossPanelTab === 'stocks' ? 'on' : '']" @click="crossPanelTab = 'stocks'">{{ L('Top/Bottom', '\u5934\u5C3E\u6807\u7684') }}</button>
                <button type="button" :class="['bt-seg-btn', crossPanelTab === 'dist' ? 'on' : '']" @click="crossPanelTab = 'dist'">{{ L('Distribution', '\u6570\u503C\u5206\u5E03') }}</button>
              </div>
            </div>
            <div v-if="crossPanelTab === 'dist'" class="bt-card-body">
              <o2-echarts :option="factorHistOpt" :theme="dark ? 'dark' : 'light'" />
            </div>
            <div v-else class="bt-card-body bt-scroll" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:4px 6px">
              <table class="bt-tbl">
                <thead><tr><th>{{ L('Long', '\u591A\u5934') }}</th><th>{{ L('Name', '\u540D\u79F0') }}</th><th class="num">{{ L('Score', '\u56E0\u5B50\u503C') }}</th></tr></thead>
                <tbody>
                  <tr v-for="(s, i) in (evalResult.top_stocks || []).slice(0, 10)" :key="s.symbol">
                    <td class="ft-mono">{{ i + 1 }}</td>
                    <td>{{ s.name }}</td>
                    <td class="ft-mono num bt-up">{{ fmtSigned(s.factor_val, '', 2) }}</td>
                  </tr>
                </tbody>
              </table>
              <table class="bt-tbl">
                <thead><tr><th>{{ L('Short', '\u7A7A\u5934') }}</th><th>{{ L('Name', '\u540D\u79F0') }}</th><th class="num">{{ L('Score', '\u56E0\u5B50\u503C') }}</th></tr></thead>
                <tbody>
                  <tr v-for="(s, i) in (evalResult.bottom_stocks || []).slice(0, 10)" :key="s.symbol">
                    <td class="ft-mono">{{ i + 1 }}</td>
                    <td>{{ s.name }}</td>
                    <td class="ft-mono num bt-down">{{ fmtSigned(s.factor_val, '', 2) }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>

    <aui-dialog :open="corrModalOpen" :title="L('Cross-Sectional Rank Correlation Matrix', '\u56E0\u5B50\u6A2A\u622A\u9762\u79E9\u76F8\u5173\u77E9\u9635')" :footer="null" width="660px"
                @update:open="(v) => $emit('update:corrModalOpen', v)">
      <div v-if="corrLoading" class="bt-empty">{{ L('Computing correlation...', '\u6B63\u5728\u8BA1\u7B97\u76F8\u5173\u6027...') }}</div>
      <template v-else-if="corrResult">
        <div v-if="corrResult.high_pairs && corrResult.high_pairs.length"
             style="padding:7px 10px;margin-bottom:8px;border-radius:7px;font-size:12px;background:var(--bt-surface);color:var(--bt-text-secondary)">
          {{ L('High collinearity:', '\u9AD8\u5171\u7EBF\u6027\uFF1A') }}
          <span v-for="hp in corrResult.high_pairs" :key="hp.a + hp.b" class="ft-mono" style="margin-right:10px;color:var(--bt-text)">
            {{ hp.a }} \xD7 {{ hp.b }} {{ hp.corr }}
          </span>
        </div>
        <div style="height:360px"><o2-echarts :option="corrHeatmapOpt" :theme="dark ? 'dark' : 'light'" /></div>
      </template>
    </aui-dialog>
  </div>
  `};var jd={name:"WarehouseView",props:{envStatus:{type:Object,required:!0},storeSymbols:{type:Array,default:()=>[]},syncForm:{type:Object,required:!0},autoSync:{type:Object,default:()=>({enabled:!0,cn_time:"16:30",us_time:"06:30",last_cn_date:"",last_us_date:""})},isSyncRunning:{type:Boolean,default:!1},activeSyncJob:{type:Object,default:null},resumableSync:{type:Object,default:null}},emits:["toggle-scope","apply-sync-preset","import-watchlist","run-sync","run-incremental","save-auto-sync","stop-sync","refresh-symbols","pick-backtest-symbol"],setup(s){let t=q("ALL"),e=q(""),i=q(150);qt([t,e],()=>{i.value=150});let n=U(()=>{let h=1;for(let u of s.storeSymbols||[])(u.rows||0)>h&&(h=u.rows);return h}),o=U(()=>{let h=e.value.trim().toLowerCase();return(s.storeSymbols||[]).filter(u=>t.value!=="ALL"&&u.market!==t.value?!1:h?(u.symbol||"").toLowerCase().includes(h)||(u.name||"").toLowerCase().includes(h)||(u.industry||"").toLowerCase().includes(h):!0)}),r=U(()=>o.value.slice(0,i.value));function l(){i.value+=200}let a=U(()=>[{k:"ALL",l:N("All","\u5168\u90E8")},{k:"CN_STOCK",l:N("CN Stock","A\u80A1")},{k:"CN_ETF",l:N("CN ETF","A\u80A1ETF")},{k:"HK_STOCK",l:N("HK Stock","\u6E2F\u80A1")},{k:"US_STOCK",l:N("US Stock","\u7F8E\u80A1")},{k:"US_ETF",l:N("US ETF","\u7F8E\u80A1ETF")},{k:"GLOBAL",l:N("Global","\u5168\u7403")}]);function c(h){return(Mt.value?ma[h]:ba[h])||h||"-"}return{CN_TIER_OPTIONS:aa,SYNC_PRESETS:ca,marketTabs:a,marketFilter:t,symbolSearch:e,displayLimit:i,maxBarsCount:n,filteredSymbols:o,visibleSymbols:r,loadMoreSymbols:l,marketText:c,L:N,isEn:Mt}},template:`
  <div class="bt-ware-shell">
    <!-- Top Warehouse & Engine Overview Strip -->
    <div class="bt-ware-metrics ft-mono">
      <div class="bt-kpi-item">
        <span class="bt-kpi-lbl">{{ L('Synced Symbols', '\u540C\u6B65\u6807\u7684') }}</span>
        <span class="bt-kpi-val">{{ Number((envStatus.store && envStatus.store.symbols) || 0).toLocaleString() }}</span>
      </div>
      <div class="bt-kpi-item">
        <span class="bt-kpi-lbl">{{ L('PIT Financials', 'PIT \u8D22\u62A5') }}</span>
        <span class="bt-kpi-val" style="font-size:13px">
          {{ Number((envStatus.store && envStatus.store.fundamental_rows) || 0).toLocaleString() }}
          <span v-if="envStatus.store && envStatus.store.fundamental_symbols" class="bt-muted" style="font-size:11px">
            ({{ envStatus.store.fundamental_symbols }}{{ isEn ? '' : '\u53EA' }})
          </span>
        </span>
      </div>
      <div class="bt-kpi-item">
        <span class="bt-kpi-lbl">{{ L('Date Span', '\u6570\u636E\u8DE8\u5EA6') }}</span>
        <span class="bt-kpi-val" style="font-size:13px">
          {{ (envStatus.store && envStatus.store.min_date) ? (envStatus.store.min_date + ' \u2013 ' + envStatus.store.max_date) : '-' }}
        </span>
      </div>
      <div class="bt-kpi-item">
        <span class="bt-kpi-lbl">{{ L('Engine Health', '\u5F15\u64CE\u72B6\u6001') }}</span>
        <div class="bt-env-badges">
          <span :class="['bt-env-dot', envStatus.ok ? 'ok' : 'off']">Python</span>
          <span :class="['bt-env-dot', (envStatus.store && envStatus.store.qlib_bin_ready) ? 'ok' : 'off']">Qlib</span>
          <span :class="['bt-env-dot', envStatus.tushare_ready ? 'ok' : 'off']">Tushare</span>
        </div>
      </div>
    </div>

    <div class="bt-ware-body">
      <!-- Left Inspector: Scrollable Market Config + Sticky Sync CTA Footer -->
      <div class="bt-ware-left">
        <div class="bt-ware-left-scroll">
        <!-- Independent Market Cards (each market isolated in its own card) -->
        <div class="bt-inspector-sec">
          <div class="bt-sec-label">
            <span>{{ L('Select Data by Market', '\u6309\u5E02\u573A\u9009\u62E9\u6570\u636E') }}</span>
            <span class="bt-subtle">{{ L('Toggle & Configure', '\u52FE\u9009\u5F00\u542F \xB7 \u72EC\u7ACB\u914D\u7F6E') }}</span>
          </div>
          <div class="bt-mkt-stack">
            <!-- Card 1: A-Shares -->
            <div :class="['bt-mkt-card', syncForm.cnEnabled ? 'on' : 'off']">
              <div class="bt-mkt-head" @click="syncForm.cnEnabled = !syncForm.cnEnabled">
                <div class="bt-mkt-title-wrap">
                  <span class="bt-mkt-title">{{ L('CN A-Shares', 'A\u80A1\u5E02\u573A') }}</span>
                  <span class="bt-mkt-sub">
                    {{ syncForm.cnEnabled ? (syncForm.cnTier === 'all' ? L('All ~5500', '\u5168A ~5500\u53EA') : syncForm.cnTier === 'hs300' ? L('CSI 300', '\u6CAA\u6DF1300') : syncForm.cnTier === 'zz500' ? L('CSI 500', '\u4E2D\u8BC1500') : L('ETF Only', '\u4EC5ETF')) : L('Off', '\u5DF2\u5173\u95ED') }}
                  </span>
                </div>
                <ui-checkbox v-model:checked="syncForm.cnEnabled" @click.stop />
              </div>
              <div v-if="syncForm.cnEnabled" class="bt-mkt-body">
                <div class="bt-seg" style="width:100%;display:grid;grid-template-columns:repeat(4,minmax(0,1fr))">
                  <button v-for="t in CN_TIER_OPTIONS" :key="t.id" type="button"
                          :class="['bt-seg-btn', syncForm.cnTier === t.id ? 'on' : '']"
                          @click="syncForm.cnTier = t.id">{{ isEn ? (t.label_en || t.label) : t.label }}</button>
                </div>
                <div v-if="syncForm.cnTier !== 'etf'" class="bt-pill-row">
                  <button type="button" :class="['bt-pill-chk', syncForm.cnEtf ? 'on' : '']"
                          @click="syncForm.cnEtf = !syncForm.cnEtf">{{ syncForm.cnEtf ? '\u2713 ' : '' }}{{ L('Incl. CN ETF', '\u542BA\u80A1ETF') }}</button>
                  <button v-if="syncForm.cnTier === 'all'" type="button"
                          :class="['bt-pill-chk', syncForm.include_delisted ? 'on' : '']"
                          @click="syncForm.include_delisted = !syncForm.include_delisted">{{ syncForm.include_delisted ? '\u2713 ' : '' }}{{ L('Incl. Delisted', '\u542B\u9000\u5E02\u80A1') }}</button>
                </div>
                <div class="bt-pill-row">
                  <button type="button" :class="['bt-pill-chk', syncForm.cn1d ? 'on' : '']"
                          @click="syncForm.cn1d = !syncForm.cn1d">{{ syncForm.cn1d ? '\u2713 ' : '' }}{{ L('1D', '\u65E5\u7EBF') }}</button>
                  <button type="button" :class="['bt-pill-chk', syncForm.cn5m ? 'on' : '']"
                          @click="syncForm.cn5m = !syncForm.cn5m">{{ syncForm.cn5m ? '\u2713 ' : '' }}{{ L('5m', '5\u5206\u949F') }}</button>
                  <button v-if="syncForm.cnTier !== 'etf'" type="button" :class="['bt-pill-chk', syncForm.cnFund ? 'on' : '']"
                          @click="syncForm.cnFund = !syncForm.cnFund">{{ syncForm.cnFund ? '\u2713 ' : '' }}{{ L('Financials', '\u8D22\u62A5') }}</button>
                  <button v-if="syncForm.cnTier !== 'etf'" type="button" :class="['bt-pill-chk', syncForm.cnMoneyflow ? 'on' : '']"
                          @click="syncForm.cnMoneyflow = !syncForm.cnMoneyflow">{{ syncForm.cnMoneyflow ? '\u2713 ' : '' }}{{ L('Flow', '\u8D44\u91D1\u6D41') }}</button>
                </div>
                <div v-if="syncForm.cn5m" class="bt-mkt-subrow">
                  <span class="bt-mkt-sublbl">{{ L('5m Depth', '5m \u6DF1\u5EA6') }}</span>
                  <div class="bt-seg">
                    <button v-for="y5 in [1, 3, 5, 10]" :key="y5" type="button"
                            :class="['bt-seg-btn', Number(syncForm.years_5m) === y5 ? 'on' : '']"
                            @click="syncForm.years_5m = y5">{{ y5 }}{{ L('Y', '\u5E74') }}</button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Card 2: HK -->
            <div :class="['bt-mkt-card', syncForm.hkEnabled ? 'on' : 'off']">
              <div class="bt-mkt-head" @click="syncForm.hkEnabled = !syncForm.hkEnabled">
                <div class="bt-mkt-title-wrap">
                  <span class="bt-mkt-title">{{ L('HK Market', '\u6E2F\u80A1\u5E02\u573A') }}</span>
                  <span class="bt-mkt-sub">{{ syncForm.hkEnabled ? L('Core Leaders ~60', '\u6838\u5FC3\u9F99\u5934 ~60\u53EA') : L('Off', '\u5DF2\u5173\u95ED') }}</span>
                </div>
                <ui-checkbox v-model:checked="syncForm.hkEnabled" @click.stop />
              </div>
              <div v-if="syncForm.hkEnabled" class="bt-mkt-body">
                <div class="bt-pill-row">
                  <button type="button" :class="['bt-pill-chk', syncForm.hk1d ? 'on' : '']"
                          @click="syncForm.hk1d = !syncForm.hk1d">{{ syncForm.hk1d ? '\u2713 ' : '' }}{{ L('1D', '\u65E5\u7EBF') }}</button>
                  <button type="button" :class="['bt-pill-chk', syncForm.hk5m ? 'on' : '']"
                          @click="syncForm.hk5m = !syncForm.hk5m">{{ syncForm.hk5m ? '\u2713 ' : '' }}{{ L('5m (60D)', '5\u5206\u949F (\u8FD160\u5929)') }}</button>
                </div>
              </div>
            </div>

            <!-- Card 3: US -->
            <div :class="['bt-mkt-card', syncForm.usEnabled ? 'on' : 'off']">
              <div class="bt-mkt-head" @click="syncForm.usEnabled = !syncForm.usEnabled">
                <div class="bt-mkt-title-wrap">
                  <span class="bt-mkt-title">{{ L('US Market', '\u7F8E\u80A1\u5E02\u573A') }}</span>
                  <span class="bt-mkt-sub">{{ syncForm.usEnabled ? L('Core + ETF ~126', '\u6838\u5FC3\u80A1 + ETF ~126\u53EA') : L('Off', '\u5DF2\u5173\u95ED') }}</span>
                </div>
                <ui-checkbox v-model:checked="syncForm.usEnabled" @click.stop />
              </div>
              <div v-if="syncForm.usEnabled" class="bt-mkt-body">
                <div class="bt-pill-row">
                  <button type="button" :class="['bt-pill-chk', syncForm.usStocks ? 'on' : '']"
                          @click="syncForm.usStocks = !syncForm.usStocks">{{ syncForm.usStocks ? '\u2713 ' : '' }}{{ L('US Core', '\u7F8E\u80A1\u6838\u5FC3') }}</button>
                  <button type="button" :class="['bt-pill-chk', syncForm.usEtf ? 'on' : '']"
                          @click="syncForm.usEtf = !syncForm.usEtf">{{ syncForm.usEtf ? '\u2713 ' : '' }}{{ L('US ETF', '\u7F8E\u80A1ETF') }}</button>
                </div>
                <div class="bt-pill-row">
                  <button type="button" :class="['bt-pill-chk', syncForm.us1d ? 'on' : '']"
                          @click="syncForm.us1d = !syncForm.us1d">{{ syncForm.us1d ? '\u2713 ' : '' }}{{ L('1D', '\u65E5\u7EBF') }}</button>
                  <button type="button" :class="['bt-pill-chk', syncForm.us5m ? 'on' : '']"
                          @click="syncForm.us5m = !syncForm.us5m">{{ syncForm.us5m ? '\u2713 ' : '' }}{{ L('5m (60D)', '5\u5206\u949F (\u8FD160\u5929)') }}</button>
                  <button type="button" :class="['bt-pill-chk', syncForm.usFund ? 'on' : '']"
                          @click="syncForm.usFund = !syncForm.usFund">{{ syncForm.usFund ? '\u2713 ' : '' }}{{ L('Financials', '\u8D22\u62A5') }}</button>
                </div>
              </div>
            </div>

            <!-- Card 4: Global -->
            <div :class="['bt-mkt-card', syncForm.globalEnabled ? 'on' : 'off']">
              <div class="bt-mkt-head" @click="syncForm.globalEnabled = !syncForm.globalEnabled">
                <div class="bt-mkt-title-wrap">
                  <span class="bt-mkt-title">{{ L('Global Macro', '\u5168\u7403\u5B8F\u89C2') }}</span>
                  <span class="bt-mkt-sub">{{ syncForm.globalEnabled ? L('Indices / Cmdty / FX / Crypto \xB7 1D', '\u6307\u6570/\u5546\u54C1/\u6C47\u7387/\u52A0\u5BC6 \xB7 \u65E5\u7EBF') : L('Off', '\u5DF2\u5173\u95ED') }}</span>
                </div>
                <ui-checkbox v-model:checked="syncForm.globalEnabled" @click.stop />
              </div>
            </div>
          </div>
        </div>

        <div class="bt-inspector-sec">
          <div class="bt-sec-label">
            <span>{{ L('Time Range & Sync', '\u65F6\u95F4\u8303\u56F4\u4E0E\u540C\u6B65') }}</span>
            <span class="bt-subtle">{{ L('Auto-skip existing dates', '\u81EA\u52A8\u8DF3\u8FC7\u5DF2\u6709\u65E5\u671F') }}</span>
          </div>
          <div class="bt-inset-group">

            <div class="bt-form-row">
              <span class="bt-row-lbl">{{ L('Mode', '\u65F6\u95F4\u65B9\u5F0F') }}</span>
              <div class="bt-row-ctrl">
                <div class="bt-seg">
                  <button type="button" :class="['bt-seg-btn', syncForm.rangeMode === 'years' ? 'on' : '']"
                          @click="syncForm.rangeMode = 'years'">{{ L('By Years', '\u6309\u5E74\u6570') }}</button>
                  <button type="button" :class="['bt-seg-btn', syncForm.rangeMode === 'custom_dates' ? 'on' : '']"
                          @click="syncForm.rangeMode = 'custom_dates'">{{ L('Date Range', '\u8D77\u6B62\u65E5') }}</button>
                </div>
              </div>
            </div>

            <div v-if="syncForm.rangeMode === 'years'" class="bt-form-row">
              <span class="bt-row-lbl">{{ L('Lookback', '\u56DE\u6EAF\u5E74\u6570') }}</span>
              <div class="bt-row-ctrl" style="display:flex;align-items:center;gap:4px">
                <div class="bt-seg">
                  <button v-for="y in [3, 5, 10]" :key="y" type="button"
                          :class="['bt-seg-btn', Number(syncForm.years) === y ? 'on' : '']"
                          @click="syncForm.years = y">{{ y }}{{ L('Y', '\u5E74') }}</button>
                </div>
                <ui-input-number v-model:value="syncForm.years" :min="0.5" :max="20" :step="1" size="small" style="width:62px" />
              </div>
            </div>
            <template v-else>
              <div class="bt-form-row">
                <span class="bt-row-lbl">{{ L('Start Date', '\u5F00\u59CB\u65E5\u671F') }}</span>
                <div class="bt-row-ctrl"><input v-model="syncForm.start_date" type="date" class="bt-date-native ft-mono" /></div>
              </div>
              <div class="bt-form-row">
                <span class="bt-row-lbl">{{ L('End Date', '\u7ED3\u675F\u65E5\u671F') }}</span>
                <div class="bt-row-ctrl"><input v-model="syncForm.end_date" type="date" class="bt-date-native ft-mono" /></div>
              </div>
            </template>

            <div class="bt-form-row col">
              <div style="display:flex;align-items:center;justify-content:space-between">
                <span class="bt-row-lbl">{{ L('Extra Symbols', '\u8FFD\u52A0\u4EE3\u7801') }}</span>
                <button type="button" class="bt-text-btn" @click="$emit('import-watchlist')">{{ L('Import Watchlist', '\u5BFC\u5165\u81EA\u9009') }}</button>
              </div>
              <ui-textarea v-model:value="syncForm.custom_symbols_text" :rows="2" size="small"
                          placeholder="TSLA, NVDA, 600519.SH, 0700.HK" />
            </div>
          </div>
        </div>

        <div class="bt-inspector-sec">
          <div class="bt-sec-label">
            <span>{{ L('Auto Update', '\u81EA\u52A8\u66F4\u65B0') }}</span>
            <span class="bt-subtle">{{ autoSync.enabled ? L('Enabled', '\u5DF2\u542F\u7528') : L('Disabled', '\u5DF2\u5173\u95ED') }}</span>
          </div>
          <div class="bt-inset-group">
            <div class="bt-form-row clickable" @click="autoSync.enabled = !autoSync.enabled; $emit('save-auto-sync')">
              <span class="bt-row-lbl">{{ L('Auto incremental sync after close', '\u4EA4\u6613\u65E5\u76D8\u540E\u81EA\u52A8\u8865\u62C9') }}</span>
              <div class="bt-row-ctrl" @click.stop>
                <ui-checkbox v-model:checked="autoSync.enabled" @change="$emit('save-auto-sync')" />
              </div>
            </div>
            <div v-if="autoSync.enabled" class="bt-autosync-cards">
              <div class="bt-autosync-card">
                <div class="bt-autosync-head">
                  <span class="bt-autosync-mkt">{{ L('CN & HK', 'A\u80A1\u4E0E\u6E2F\u80A1') }}</span>
                  <input v-model="autoSync.cn_time" type="time" class="bt-date-native ft-mono bt-autosync-time" @change="$emit('save-auto-sync')" />
                </div>
                <div class="bt-autosync-foot">
                  <span class="bt-autosync-k">{{ L('Last Sync', '\u6700\u8FD1\u540C\u6B65\u65E5\u671F') }}</span>
                  <span class="bt-autosync-v ft-mono">{{ autoSync.last_cn_date || L('Never', '\u6682\u672A\u6267\u884C') }}</span>
                </div>
              </div>
              <div class="bt-autosync-card">
                <div class="bt-autosync-head">
                  <span class="bt-autosync-mkt">{{ L('US & Global', '\u7F8E\u80A1\u4E0E\u5168\u7403') }}</span>
                  <input v-model="autoSync.us_time" type="time" class="bt-date-native ft-mono bt-autosync-time" @change="$emit('save-auto-sync')" />
                </div>
                <div class="bt-autosync-foot">
                  <span class="bt-autosync-k">{{ L('Last Sync', '\u6700\u8FD1\u540C\u6B65\u65E5\u671F') }}</span>
                  <span class="bt-autosync-v ft-mono">{{ autoSync.last_us_date || L('Never', '\u6682\u672A\u6267\u884C') }}</span>
                </div>
              </div>
            </div>
            <div v-else-if="autoSync.last_cn_date || autoSync.last_us_date" class="bt-autosync-cards">
              <div class="bt-autosync-card">
                <div class="bt-autosync-foot">
                  <span class="bt-autosync-k">{{ L('CN & HK \xB7 Last Sync', 'A\u80A1\u4E0E\u6E2F\u80A1 \xB7 \u6700\u8FD1\u540C\u6B65') }}</span>
                  <span class="bt-autosync-v ft-mono">{{ autoSync.last_cn_date || L('Never', '\u6682\u672A\u6267\u884C') }}</span>
                </div>
              </div>
              <div class="bt-autosync-card">
                <div class="bt-autosync-foot">
                  <span class="bt-autosync-k">{{ L('US & Global \xB7 Last Sync', '\u7F8E\u80A1\u4E0E\u5168\u7403 \xB7 \u6700\u8FD1\u540C\u6B65') }}</span>
                  <span class="bt-autosync-v ft-mono">{{ autoSync.last_us_date || L('Never', '\u6682\u672A\u6267\u884C') }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>

        <!-- Sticky Sync Action Footer -->
        <div class="bt-ware-foot">
          <div v-if="!isSyncRunning && resumableSync" class="bt-ware-foot-sub">
            <span class="ft-mono bt-muted" style="font-size:11px">
              {{ L('Checkpoint', '\u65AD\u70B9\u8FDB\u5EA6') }} {{ resumableSync.done_symbols }} / {{ resumableSync.total_symbols }}
            </span>
            <button type="button" class="bt-text-btn" @click="$emit('run-sync', resumableSync)">{{ L('Resume Sync', '\u7EE7\u7EED\u540C\u6B65') }}</button>
          </div>
          <div v-if="activeSyncJob && isSyncRunning" class="bt-ware-foot-prog">
            <div style="display:flex;justify-content:space-between;font-size:11px" class="bt-muted">
              <span>{{ activeSyncJob.stage }}</span>
              <span class="ft-mono">{{ activeSyncJob.progress }}%</span>
            </div>
            <div class="bt-prog-track" style="width:100%">
              <div class="bt-prog-fill" :style="{ width: (activeSyncJob.progress || 3) + '%' }"></div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:6px">
            <button type="button" class="bt-primary-btn" style="flex:1" :disabled="isSyncRunning" @click="$emit('run-sync')">
              {{ isSyncRunning ? L('Syncing...', '\u540C\u6B65\u4E2D...') : L('Full / Gap Sync', '\u5168\u91CF/\u8865\u7F3A\u540C\u6B65') }}
            </button>
            <button v-if="!isSyncRunning" type="button" class="bt-ghost-btn" @click="$emit('run-incremental')">{{ L('Incremental', '\u589E\u91CF\u66F4\u65B0') }}</button>
            <button v-else type="button" class="bt-ghost-btn" @click="$emit('stop-sync')">{{ L('Pause', '\u6682\u505C') }}</button>
          </div>
        </div>
      </div>

      <!-- Right Table: Local Symbol Coverage (Paginated for 5500+ A-shares) -->
      <div class="bt-ware-right">
        <div class="bt-pane-head" style="padding:0 12px">
          <span class="bt-pane-title">
            {{ L('Local Symbols', '\u672C\u5730\u6807\u7684\u660E\u7EC6') }}
            <span class="bt-muted ft-mono" style="font-size:11.5px;font-weight:400;margin-left:6px">
              {{ filteredSymbols.length.toLocaleString() }}{{ isEn ? '' : ' \u53EA' }}
            </span>
          </span>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
            <div class="bt-seg">
              <button v-for="mk in marketTabs" :key="mk.k" type="button"
                      :class="['bt-seg-btn', marketFilter === mk.k ? 'on' : '']"
                      @click="marketFilter = mk.k">{{ mk.l }}</button>
            </div>
            <input v-model="symbolSearch" type="text" class="bt-search-mini" :placeholder="L('Symbol / Name / Sector', '\u4EE3\u7801 / \u540D\u79F0 / \u884C\u4E1A')" style="width:140px" />
            <button type="button" class="bt-ghost-btn" @click="$emit('refresh-symbols')">{{ L('Refresh', '\u5237\u65B0') }}</button>
          </div>
        </div>

        <div class="bt-card-body bt-scroll">
          <table class="bt-tbl">
            <thead>
              <tr>
                <th>{{ L('Symbol', '\u4EE3\u7801') }}</th><th>{{ L('Name', '\u540D\u79F0') }}</th><th>{{ L('Market', '\u5E02\u573A') }}</th><th>{{ L('Sector', '\u884C\u4E1A') }}</th>
                <th class="num">{{ L('1D Bars', '\u65E5\u7EBF\u6570') }}</th><th>{{ L('Coverage', '\u8986\u76D6\u533A\u95F4') }}</th>
                <th class="num">5m</th><th class="num">{{ L('Val', '\u4F30\u503C') }}</th><th class="num">{{ L('Fin', '\u8D22\u62A5') }}</th><th class="num"></th>
              </tr>
            </thead>
            <tbody>
              <tr v-if="!visibleSymbols.length"><td colspan="10" class="bt-empty">{{ L('No local data yet', '\u6682\u65E0\u672C\u5730\u6570\u636E') }}</td></tr>
              <tr v-for="s in visibleSymbols" :key="s.symbol">
                <td class="ft-mono"><b>{{ s.symbol }}</b></td>
                <td>{{ s.name }}</td>
                <td class="bt-muted">{{ marketText(s.market) }}</td>
                <td class="bt-muted">{{ s.industry || '-' }}</td>
                <td class="ft-mono num">
                  <span class="bt-cov-bar"><i class="bt-cov-fill" :style="{ width: Math.min(100, Math.round((s.rows / maxBarsCount) * 100)) + '%' }"></i></span>
                  {{ s.rows }}
                </td>
                <td class="ft-mono bt-muted">{{ s.min_date }} \u2013 {{ s.max_date }}</td>
                <td class="ft-mono num bt-muted">{{ s.has_5m ? '5m' : '-' }}</td>
                <td class="ft-mono num bt-muted">{{ s.has_basic ? L('Yes', '\u6709') : '-' }}</td>
                <td class="ft-mono num bt-muted">{{ s.has_fundamental ? 'PIT' : '-' }}</td>
                <td class="num">
                  <button type="button" class="bt-text-btn" @click="$emit('pick-backtest-symbol', s)">{{ L('Backtest', '\u56DE\u6D4B') }}</button>
                </td>
              </tr>
            </tbody>
          </table>
          <div v-if="filteredSymbols.length > visibleSymbols.length"
               style="display:flex;justify-content:center;padding:10px 0">
            <button type="button" class="bt-ghost-btn" @click="loadMoreSymbols">
              {{ L('Load more (' + visibleSymbols.length + ' / ' + filteredSymbols.length.toLocaleString() + ')', '\u52A0\u8F7D\u66F4\u591A\uFF08\u5DF2\u663E\u793A ' + visibleSymbols.length + ' / ' + filteredSymbols.length.toLocaleString() + ' \u53EA\uFF09') }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
  `};var n0={name:"BacktestLab",components:{WorkbenchView:qd,FactorLabView:Vd,WarehouseView:jd},props:{dark:{type:Boolean,default:!1},watchlist:{type:Array,default:()=>[]}},emits:["ask-ai"],setup(s,{emit:t}){Ia();let e=ya(),i=q(e.mode||"workbench"),n=U({get:()=>no.scheme,set:k=>no.setScheme(k)}),o=Number(e.layoutVersion||0)>=2,r=q(o?e.showRunsRail===!0:!1),l=q(e.showRightRail!==!1),a=q(o?e.showBottomDock===!0:!1),c=q(Number(e.leftWidth)||236),h=q(Number(e.rightWidth)||316),u=q(Number(e.dockHeight)||210),d=q(Number(e.factorLeftPct)||44),p=U(()=>!r.value&&!l.value&&!a.value),f=null;function b(){if(p.value){let k=f||{l:!0,r:!0,d:!0};r.value=k.l,l.value=k.r,a.value=k.d}else f={l:r.value,r:l.value,d:a.value},r.value=!1,l.value=!1,a.value=!1}let m=q(!1),y=q({ok:!1,python:"",isolated_venv:!1,tushare_ready:!1,packages:{},data_hub:{builtin_available:0,builtin_count:0,external_count:0,tushare_ready:!1},store:{exists:!1,total_rows:0,symbols:0,min_date:"",max_date:"",basic_rows:0,limit_rows:0,bars_5m_rows:0,bars_5m_symbols:0,qlib_bin_ready:!1,disk_mb:0,universes:{},last_sync_at:0},templates:[]}),g=ei([]),v=ei([]),x=q([]),w=ee({}),M=q(Array.isArray(e.pinnedJobIds)?e.pinnedJobIds:[]),_=ee(e.customJobTitles&&typeof e.customJobTitles=="object"?{...e.customJobTitles}:{}),C=ei(null),L=ei(null),I=ei(null),R=ei(null),P=U(()=>Os.job),O=U(()=>Os.resumable||y.value.resumable_sync||null),E=ee(xa(e.btForm||{})),j=q([]),B=q(Array.isArray(e.customFactors)?e.customFactors:[]),z=ee({}),$=q(Array.isArray(e.factorBasket)?e.factorBasket:[]),D=q("wq_alpha006"),G=q(""),K=q(!1),tt=ee({universe:"hs300",quantiles:5,standardize:!0,flip_sign:!1}),ct=new Map,ce=q(!1),he=q(!1),At=q(null),Dt=U(()=>[...B.value.map(S=>({id:S.id,name:S.name,family:"Custom",category:N("Custom","\u81EA\u5B9A\u4E49"),formula:S.expr,isCustom:!0})),...j.value]),nt=ee({cnEnabled:!0,cnTier:"hs300",cnEtf:!0,include_delisted:!1,cn1d:!0,cn5m:!1,cnFund:!0,cnMoneyflow:!1,hkEnabled:!0,hk1d:!0,hk5m:!1,usEnabled:!0,usStocks:!0,usEtf:!0,us1d:!0,us5m:!1,usFund:!0,globalEnabled:!0,rangeMode:"years",years:5,years_5m:3,start_date:va(365*5),end_date:oo(),hs300_limit:300,zz500_limit:500,custom_symbols_text:""});function Qt(k=nt){let S=[];return k.cnEnabled&&((k.cn1d||k.cn5m)&&(k.cnTier==="all"?S.push("cn_all"):k.cnTier==="hs300"?S.push("hs300"):k.cnTier==="zz500"&&S.push("zz500"),(k.cnTier==="etf"||k.cnEtf)&&S.push("etf_pool")),k.cn5m&&S.push("cn_5m"),k.cnFund&&k.cnTier!=="etf"&&S.push("cn_fundamentals"),k.cnMoneyflow&&k.cnTier!=="etf"&&S.push("cn_moneyflow")),k.hkEnabled&&(k.hk1d&&S.push("hk_stocks"),k.hk5m&&S.push("hk_5m")),k.usEnabled&&(k.us1d&&(k.usStocks&&S.push("us_stocks"),k.usEtf&&S.push("us_etf")),k.us5m&&S.push("us_5m"),k.usFund&&S.push("us_fundamentals")),k.globalEnabled&&S.push("global"),[...new Set(S)]}let kt=ee({enabled:!0,cn_time:"16:30",us_time:"06:30",last_cn_date:"",last_us_date:""}),Nt=null;qt(()=>[i.value,n.value,r.value,l.value,a.value,c.value,h.value,u.value,d.value,M.value,_,B.value,$.value,E],()=>{Nt&&clearTimeout(Nt),Nt=setTimeout(()=>{ga({layoutVersion:2,mode:i.value,colorScheme:n.value,showRunsRail:r.value,showRightRail:l.value,showBottomDock:a.value,leftWidth:c.value,rightWidth:h.value,dockHeight:u.value,factorLeftPct:d.value,pinnedJobIds:[...M.value],customJobTitles:{..._},customFactors:[...B.value],factorBasket:[...$.value],btForm:JSON.parse(JSON.stringify(E))})},280)},{deep:!0});function ye(k,S){return`${tt.universe}|${tt.quantiles}|${tt.standardize?1:0}|${tt.flip_sign?1:0}|${S?"expr:"+S.trim():k}`}async function ge(k=!1){m.value=!0;try{let S=await ie("/api/quant/status"+(k?"?force=1":""));S&&S.ok&&(y.value={...y.value,...S},S.auto_sync&&(kt.enabled=S.auto_sync.enabled!==!1,kt.cn_time=S.auto_sync.cn_time||"16:30",kt.us_time=S.auto_sync.us_time||"06:30",kt.last_cn_date=S.auto_sync.last_cn_date||"",kt.last_us_date=S.auto_sync.last_us_date||""),!E.start_date&&S.store&&S.store.min_date&&(E.start_date=S.store.min_date),!E.end_date&&S.store&&S.store.max_date&&(E.end_date=S.store.max_date))}finally{m.value=!1}}async function ue(){let k=await ie("/api/quant/symbols");k&&k.ok&&Array.isArray(k.items)&&(g.value=k.items)}async function ze(){let k=await ie("/api/quant/factors");k&&k.ok&&Array.isArray(k.items)&&(j.value=k.items)}async function Ee(){let k=await ie("/api/quant/leaderboard?universe="+encodeURIComponent(tt.universe));if(k&&k.ok&&Array.isArray(k.items)){for(let S of Object.keys(z))delete z[S];for(let S of k.items)z[S.factor_id]=S}}async function It(k,S=!1){let W=await ie("/api/quant/job/"+encodeURIComponent(k));if(!W||!W.ok||!W.job)return;let Q=W.job;if(Q.job_type==="backtest")C.value=Q,w[Q.id]=Q,S&&(i.value="workbench");else if(Q.job_type==="factor_eval"){if(I.value=Q,Q.result&&Q.result.ok&&Q.params){let V=`${Q.params.universe||"hs300"}|${Q.params.quantiles||5}|${Q.params.standardize!==!1?1:0}|${Q.params.flip_sign?1:0}|${Q.params.custom_expr?"expr:"+Q.params.custom_expr.trim():Q.params.factor_id}`;ct.set(V,Q)}S&&(i.value="factors")}else Q.job_type==="param_sweep"&&(L.value=Q,S&&(i.value="workbench"))}async function Ut(){let k=await ie("/api/quant/jobs?limit=60");if(!k||!k.ok||!Array.isArray(k.items))return;v.value=k.items;let S=!1,W=k.items.find(lt=>lt.job_type==="backtest"&&(lt.status==="pending"||lt.status==="running"));if(W)C.value=W,S=!0;else if(!C.value){let lt=k.items.find(at=>at.job_type==="backtest"&&at.status==="done");lt&&await It(lt.id,!1)}let Q=k.items.find(lt=>lt.job_type==="factor_eval"&&(lt.status==="pending"||lt.status==="running"));if(Q)I.value=Q,S=!0;else if(!I.value){let lt=k.items.find(at=>at.job_type==="factor_eval"&&at.status==="done");lt&&(await It(lt.id,!1),I.value&&I.value.result&&I.value.result.factor_id&&I.value.result.factor_id!=="custom"&&(D.value=I.value.result.factor_id))}let V=k.items.find(lt=>lt.job_type==="param_sweep"&&(lt.status==="pending"||lt.status==="running"));V&&(L.value=V,S=!0);let et=k.items.find(lt=>lt.job_type==="factor_batch"&&(lt.status==="pending"||lt.status==="running"));et&&(R.value=et,S=!0),S&&Oe()}let de=null,pe=!0;function ss(){de&&(clearInterval(de),de=null)}let ns=!1;function Oe(){de||!pe||(de=setInterval(async()=>{if(ns||typeof document<"u"&&document.hidden)return;let k=[C.value,L.value,I.value,R.value].filter(S=>S&&(S.status==="pending"||S.status==="running"));if(!k.length){ss();return}ns=!0;try{let S=!1;for(let W of k){let Q=await ie("/api/quant/job/"+encodeURIComponent(W.id));if(!Q||!Q.ok||!Q.job)continue;let V=Xl(Q.job);if(V.job_type==="backtest"?C.value=V:V.job_type==="param_sweep"?L.value=V:V.job_type==="factor_eval"?I.value=V:V.job_type==="factor_batch"&&(R.value=V),V.status==="done"||V.status==="failed")if(S=!0,V.status==="done"){if(V.job_type==="backtest"){w[V.id]=V;let et=Object.keys(w);et.length>16&&delete w[et[0]],pt.success(N("Backtest complete","\u56DE\u6D4B\u5B8C\u6210"))}else if(V.job_type==="param_sweep")pt.success(N("Parameter sweep complete","\u53C2\u6570\u626B\u63CF\u5B8C\u6210"));else if(V.job_type==="factor_batch")Ee(),pt.success(N("Batch evaluation complete","\u6279\u91CF\u68C0\u9A8C\u5B8C\u6210"));else if(V.job_type==="factor_eval"){if(V.params){let et=ye(V.params.factor_id,V.params.custom_expr);ct.size>=24&&ct.delete(ct.keys().next().value),ct.set(et,V)}Ee(),pt.success(N("Factor evaluation complete","\u56E0\u5B50\u68C0\u9A8C\u5B8C\u6210"))}}else V.error&&pt.error(String(V.error).slice(0,120))}S&&Ut()}finally{ns=!1}},1050))}function Zn(k){let S=y.value.store&&y.value.store.max_date||oo(),W=y.value.store&&y.value.store.min_date||"";if(k==="ALL"){E.start_date=W,E.end_date=S;return}let V={"6M":183,"1Y":365,"2Y":730,"3Y":1095,"5Y":1826}[k]||365,et=new Date(S+"T00:00:00"),lt=new Date(et.getTime()-V*864e5),at=ti=>String(ti).padStart(2,"0"),Mi=`${lt.getFullYear()}-${at(lt.getMonth()+1)}-${at(lt.getDate())}`;E.start_date=W&&Mi<W?W:Mi,E.end_date=S}function Xn(k){k.apply(E),pt.info(N(`Loaded ${k.title_en||k.title}`,`\u5DF2\u8F7D\u5165 ${k.title}`))}function to(k){Ma(E,k)&&(l.value=!0,pt.success(N("Experiment parameters restored","\u5DF2\u56DE\u586B\u5B9E\u9A8C\u53C2\u6570")))}async function T(){if(!y.value.store||!y.value.store.exists){pt.warning(N("Please sync local data first","\u8BF7\u5148\u540C\u6B65\u672C\u5730\u6570\u636E")),i.value="data";return}let k={...E.sp};if(E.strategy==="factor_timing"){let W=B.value.find(Q=>Q.id===E.sp.factor_id);k.custom_expr=W?W.expr:""}E.engine==="qlib"&&E.custom_factor_ids.length&&(k.factor_ids=[...E.custom_factor_ids],k.factor_set=`basket_${E.custom_factor_ids.length}`,k.custom_factors=B.value.filter(W=>E.custom_factor_ids.includes(W.id)));let S=await ni("/api/quant/backtest",{engine:E.engine,strategy:E.strategy,interval:E.engine==="vectorbt"&&E.interval||"1d",symbol:E.symbol,universe:E.universe,benchmark:E.benchmark,start_date:E.start_date,end_date:E.end_date,init_cash:E.init_cash,fees_bps:E.fees_bps,stamp_duty_bps:E.stamp_duty_bps,slippage_bps:E.slippage_bps,stop_loss_pct:E.stop_loss_pct,take_profit_pct:E.take_profit_pct,strategy_params:k});if(!S||!S.ok)return pt.error(S&&S.error||N("Backtest submission failed","\u56DE\u6D4B\u63D0\u4EA4\u5931\u8D25"));C.value={id:S.job_id,job_type:"backtest",title:S.title,engine:S.engine,status:"pending",progress:4,stage:N("Starting backtest engine","\u542F\u52A8\u56DE\u6D4B\u5F15\u64CE")},Oe(),Ut()}async function A(k={}){if(E.engine!=="vectorbt"||["factor_timing","custom_code"].includes(E.strategy))return;let S=await ni("/api/quant/sweep",{strategy:E.strategy,symbol:E.symbol,universe:E.universe,start_date:E.start_date,end_date:E.end_date,fees_bps:E.fees_bps,slippage_bps:E.slippage_bps,strategy_params:{...E.sp},...k});if(!S||!S.ok)return pt.error(S&&S.error||N("Parameter sweep submission failed","\u53C2\u6570\u626B\u63CF\u63D0\u4EA4\u5931\u8D25"));L.value={id:S.job_id,job_type:"param_sweep",title:S.title,status:"pending",progress:5,stage:N("Scanning parameter grid","\u626B\u63CF\u53C2\u6570\u7F51\u683C")},Oe()}function Y(k){let S=L.value&&L.value.result;if(!S||!k||!Array.isArray(k.value))return;let[W,Q,V]=k.value;if(V==null)return;let et=S.x_vals[W],lt=S.y_vals[Q];E.sp[S.x_key]=et,E.sp[S.y_key]=lt,l.value=!0,pt.success(N(`Applied ${S.x_label}=${et} \xB7 ${S.y_label}=${lt}`,`\u5DF2\u586B\u5165 ${S.x_label}=${et} \xB7 ${S.y_label}=${lt}`))}async function X(k={}){let S=k.custom?!0:K.value,W=D.value,Q=S?G.value.trim():"";if(S)W="custom";else{let lt=B.value.find(at=>at.id===W);lt&&(Q=lt.expr,W="custom")}let V=ye(W,Q);if(!k.force&&ct.has(V)){I.value=ct.get(V);return}let et=await ni("/api/quant/factor_eval",{factor_id:W,custom_expr:Q,universe:tt.universe,quantiles:tt.quantiles,standardize:tt.standardize,flip_sign:tt.flip_sign});if(!et||!et.ok)return pt.error(et&&et.error||N("Factor evaluation failed","\u56E0\u5B50\u68C0\u9A8C\u63D0\u4EA4\u5931\u8D25"));I.value={id:et.job_id,job_type:"factor_eval",title:et.title,status:"pending",progress:5,stage:N("Computing quantiles & IC","\u8BA1\u7B97\u5206\u5C42\u4E0E IC")},Oe()}function it(k){D.value=k.id,K.value=!1;let S=k.isCustom?k.formula:"",W=ye(k.isCustom?"custom":k.id,S);if(ct.has(W)){I.value=ct.get(W);return}let Q=v.value.find(V=>V.job_type==="factor_eval"&&V.status==="done"&&V.params&&(V.params.universe||"hs300")===tt.universe&&(k.isCustom?V.params.custom_expr===k.formula:V.params.factor_id===k.id));Q?It(Q.id,!1):X({force:!0})}async function mt({family:k,horizon:S}){let W=await ni("/api/quant/factor_batch",{family:k,universe:tt.universe,horizon:S||5});if(!W||!W.ok)return pt.error(W&&W.error||N("Batch evaluation failed","\u6279\u91CF\u68C0\u9A8C\u63D0\u4EA4\u5931\u8D25"));R.value={id:W.job_id,job_type:"factor_batch",title:W.title,status:"pending",progress:5,stage:N("Scanning factors","\u6279\u91CF\u626B\u63CF\u56E0\u5B50")},Oe()}function Ft({name:k,expr:S}){let W="cf_"+Date.now().toString(36);B.value.unshift({id:W,name:k,expr:S}),D.value=W,K.value=!1,pt.success(N(`Saved factor ${k}`,`\u5DF2\u4FDD\u5B58\u56E0\u5B50 ${k}`))}function yt(k){let S=B.value.findIndex(et=>et.id===k);if(S<0)return;let W=B.value[S],Q=$.value.indexOf(k);B.value=B.value.filter(et=>et.id!==k),$.value=$.value.filter(et=>et!==k);let V=io(W.name||W.id);si({message:N(`Custom factor "${V}" deleted`,`\u81EA\u5B9A\u4E49\u56E0\u5B50\u300C${V}\u300D\u5DF2\u88AB\u5220\u9664`),onUndo(){if(!B.value.some(et=>et.id===W.id)){let et=B.value.slice();et.splice(Math.min(S,et.length),0,W),B.value=et}if(Q>=0&&!$.value.includes(k)){let et=$.value.slice();et.splice(Math.min(Q,et.length),0,k),$.value=et}}})}function zt(k){let S=$.value.indexOf(k);S>=0?$.value.splice(S,1):$.value.push(k)}async function os(){if(!($.value.length<2)){ce.value=!0,he.value=!0,At.value=null;try{let k=await ni("/api/quant/factor_corr",{factor_ids:$.value,universe:tt.universe,custom_factors:B.value.filter(S=>$.value.includes(S.id))});k&&k.ok?At.value=k:pt.error(k&&k.error||N("Correlation calculation failed","\u76F8\u5173\u6027\u8BA1\u7B97\u5931\u8D25"))}finally{he.value=!1}}}function Xe(){$.value.length&&(E.engine="qlib",E.strategy="qlib_multifactor",E.universe=tt.universe,E.custom_factor_ids=[...$.value],l.value=!0,i.value="workbench",pt.success(N(`Loaded ${$.value.length} factors`,`\u5DF2\u8F7D\u5165 ${$.value.length} \u9879\u56E0\u5B50`)))}function fe(k){k&&(E.engine="vectorbt",E.strategy="factor_timing",E.sp.factor_id=k.id,E.custom_factor_ids=[],l.value=!0,i.value="workbench",pt.info(N(`Selected timing factor ${k.name}`,`\u5DF2\u9009\u5165\u62E9\u65F6\u56E0\u5B50 ${k.name}`)))}async function ve(k){let S=x.value.indexOf(k.id);if(S>=0){x.value.splice(S,1);return}if(x.value.length>=5)return pt.warning(N("Compare up to 5 experiments","\u6700\u591A\u5BF9\u6BD4 5 \u9879\u5B9E\u9A8C"));if(x.value.push(k.id),!w[k.id]){let W=await ie("/api/quant/job/"+encodeURIComponent(k.id));W&&W.ok&&W.job&&(w[k.id]=W.job)}}function ft(k){let S=M.value.indexOf(k);S>=0?M.value.splice(S,1):M.value.push(k)}function ki({id:k,title:S}){S?_[k]=S:delete _[k]}async function Hd(k){let S=v.value.findIndex(at=>at.id===k);if(S<0)return;let W=v.value[S],Q=x.value.indexOf(k),V=M.value.indexOf(k),et=C.value&&C.value.id===k?C.value:null;v.value=v.value.filter(at=>at.id!==k),x.value=x.value.filter(at=>at!==k),M.value=M.value.filter(at=>at!==k),et&&(C.value=null);let lt=io(_[k]||W.title||W.strategy||k);si({message:N(`Backtest "${lt}" deleted`,`\u56DE\u6D4B\u8BB0\u5F55\u300C${lt}\u300D\u5DF2\u88AB\u5220\u9664`),onUndo(){if(!v.value.some(at=>at.id===W.id)){let at=v.value.slice();at.splice(Math.min(S,at.length),0,W),v.value=at}if(Q>=0&&!x.value.includes(k)){let at=x.value.slice();at.splice(Math.min(Q,at.length),0,k),x.value=at}if(V>=0&&!M.value.includes(k)){let at=M.value.slice();at.splice(Math.min(V,at.length),0,k),M.value=at}et&&(C.value=et)},async onCommit({flush:at}){let Mi=await ia("/api/quant/job/delete",{id:k},at);if(!at&&Mi&&!Mi.ok){if(!v.value.some(ti=>ti.id===W.id)){let ti=v.value.slice();ti.splice(Math.min(S,ti.length),0,W),v.value=ti}pt.error(Mi.error||N("Failed to delete backtest","\u5220\u9664\u56DE\u6D4B\u8BB0\u5F55\u5931\u8D25"))}}})}function Kd(k){}function Qd(k){k&&typeof k.apply=="function"&&(k.apply(nt),pt.info(N(`Switched to "${k.label_en||k.label}" preset`,`\u5DF2\u5207\u6362\u5230\u300C${k.label}\u300D\u65B9\u6848`)))}function Ud(){let k=s.watchlist||[];if(!k.length)return pt.info(N("Watchlist is empty","\u81EA\u9009\u5217\u8868\u4E3A\u7A7A"));let S=k.map(Q=>Q.secid||Q.symbol).filter(Boolean),W=nt.custom_symbols_text.trim();nt.custom_symbols_text=W?`${W}, ${S.join(", ")}`:S.join(", "),pt.success(N(`Imported ${S.length} symbols`,`\u5DF2\u5BFC\u5165 ${S.length} \u53EA\u6807\u7684`))}async function Yd(k=null){let S=k&&typeof k=="object"&&k.task_key,W=Qt(nt),Q;if(S){let V=k.params||{};Q={scopes:Array.isArray(V.scopes)&&V.scopes.length?V.scopes:W,start_date:V.start_date||k.start_date||nt.start_date,end_date:V.end_date||k.end_date||nt.end_date,years_5m:V.years_5m||Number(nt.years_5m)||3,hs300_limit:V.hs300_limit||nt.hs300_limit,zz500_limit:V.zz500_limit||nt.zz500_limit,custom_symbols:V.custom_symbols||"",resume_task_key:k.task_key}}else{let V=(nt.custom_symbols_text||"").trim();if(!W.length&&!V)return pt.warning(N("Select at least one market or enter custom symbols","\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u5E02\u573A\u6216\u8F93\u5165\u81EA\u5B9A\u4E49\u4EE3\u7801"));Q={scopes:W,include_delisted:!!nt.include_delisted,hs300_limit:nt.hs300_limit,zz500_limit:nt.zz500_limit,years_5m:Number(nt.years_5m)||3,custom_symbols:V},nt.rangeMode==="custom_dates"?(Q.start_date=nt.start_date,Q.end_date=nt.end_date):Q.years=Number(nt.years)||5}await La(Q,!!S)}async function Gd(){let k={scopes:Qt(nt),years:Number(nt.years)||5,years_5m:Number(nt.years_5m)||3,include_delisted:!!nt.include_delisted,custom_symbols:(nt.custom_symbols_text||"").trim()};await Ta(k)}async function Jd(){let k=await ni("/api/quant/auto_sync",{enabled:!!kt.enabled,cn_time:kt.cn_time||"16:30",us_time:kt.us_time||"06:30",scopes:Qt(nt),default_years:Number(nt.years)||5});k&&k.ok?(kt.enabled=k.enabled!==!1,kt.cn_time=k.cn_time||"16:30",kt.us_time=k.us_time||"06:30",pt.success(kt.enabled?N("Auto post-close sync enabled","\u5DF2\u5F00\u542F\u76D8\u540E\u81EA\u52A8\u589E\u91CF\u66F4\u65B0"):N("Auto post-close sync disabled","\u5DF2\u5173\u95ED\u76D8\u540E\u81EA\u52A8\u66F4\u65B0"))):pt.error(k&&k.error||N("Failed to save auto-sync settings","\u81EA\u52A8\u66F4\u65B0\u8BBE\u7F6E\u4FDD\u5B58\u5931\u8D25"))}function Zd(k){!k||!k.symbol||(E.engine="vectorbt",(E.strategy==="qlib_multifactor"||E.strategy==="etf_momentum_rotation")&&(E.strategy="dual_ma"),E.symbol=k.symbol,k.market==="US_STOCK"||k.market==="US_ETF"?E.benchmark="^GSPC":k.market==="HK_STOCK"?E.benchmark="^HSI":E.benchmark="000300.SH",i.value="workbench",l.value=!0,pt.info(N(`Selected symbol ${k.name||k.symbol}`,`\u5DF2\u9009\u5165\u6807\u7684 ${k.name||k.symbol}`)))}function Xd(){if(!C.value)return;let k={...C.value,title:_[C.value.id]||C.value.title};Ba(k,n.value)}function tp(){let k=C.value&&C.value.result;if(!k||!k.kpis)return;let S=k.kpis,W=k.meta||{};t("ask-ai",(Mt.value?["Diagnose this backtest report as a senior quantitative PM (evaluate overfitting, tail risk, cost sensitivity, and improvements):",`- Strategy: ${W.strategy_label||W.strategy} \xB7 Engine: ${k.engine}`,`- Window: ${k.series.dates[0]} ~ ${k.series.dates[k.series.dates.length-1]} (${k.series.dates.length} trading days)`,`- Returns: Total ${S.total_return}% | Annual ${S.annual_return}% | Benchmark(${W.benchmark}) ${S.benchmark_return}% | Excess Annual ${S.excess_annual}%`,`- Risk: Sharpe ${S.sharpe} | Sortino ${S.sortino} | Calmar ${S.calmar} | MaxDD ${S.max_drawdown}% (${S.max_dd_date}) | VaR95 ${S.var_95}%`,`- Trades: ${S.total_trades} | Win Rate ${S.win_rate}% | Profit Factor ${S.profit_factor} | Expectancy ${S.expectancy}%`]:["\u8BF7\u4EE5\u8D44\u6DF1\u91CF\u5316\u57FA\u91D1\u7ECF\u7406\u89C6\u89D2\u6DF1\u5EA6\u8BCA\u65AD\u8FD9\u4EFD\u56DE\u6D4B\u62A5\u544A\uFF08\u8BC4\u4F30\u8FC7\u62DF\u5408\u3001\u5C3E\u90E8\u98CE\u9669\u3001\u6210\u672C\u654F\u611F\u6027\u4E0E\u6539\u8FDB\u65B9\u6848\uFF09\uFF1A",`- \u7B56\u7565\uFF1A${W.strategy_label||W.strategy} \xB7 \u5F15\u64CE\uFF1A${k.engine}`,`- \u533A\u95F4\uFF1A${k.series.dates[0]} ~ ${k.series.dates[k.series.dates.length-1]} (${k.series.dates.length} \u4EA4\u6613\u65E5)`,`- \u6536\u76CA\uFF1A\u7D2F\u8BA1 ${S.total_return}% | \u5E74\u5316 ${S.annual_return}% | \u57FA\u51C6(${W.benchmark}) ${S.benchmark_return}% | \u8D85\u989D\u5E74\u5316 ${S.excess_annual}%`,`- \u98CE\u9669\uFF1A\u590F\u666E ${S.sharpe} | \u7D22\u63D0\u8BFA ${S.sortino} | \u5361\u739B ${S.calmar} | \u6700\u5927\u56DE\u64A4 ${S.max_drawdown}% (${S.max_dd_date}) | VaR95 ${S.var_95}%`,`- \u4EA4\u6613\uFF1A${S.total_trades}\u7B14 | \u80DC\u7387 ${S.win_rate}% | \u76C8\u4E8F\u6BD4 ${S.profit_factor} | \u671F\u671B\u6536\u76CA ${S.expectancy}%`]).join(`
`))}let ep=U(()=>v.value.filter(k=>k.job_type==="backtest")),ip=U(()=>I.value&&I.value.result&&I.value.result.ok?I.value.result:null),Jl=U(()=>!!(C.value&&(C.value.status==="pending"||C.value.status==="running"))),sp=U(()=>!!(L.value&&(L.value.status==="pending"||L.value.status==="running"))),np=U(()=>!!(R.value&&(R.value.status==="pending"||R.value.status==="running"))),op=U(()=>!!(I.value&&(I.value.status==="pending"||I.value.status==="running"))),rp=U(()=>Os.isRunning),lp=U(()=>(y.value.templates||[]).filter(k=>k.engine==="vectorbt")),ap=U(()=>{let k=(W,Q)=>W?String(W).replace(/\s*[\(（].*?[\)）]/g,"").trim():Q,S=y.value.store&&y.value.store.universes||{};return[{value:"hs300",label:Mt.value?"CSI 300":k(S.hs300&&S.hs300.label,"\u6CAA\u6DF1300")},{value:"zz500",label:Mt.value?"CSI 500":k(S.zz500&&S.zz500.label,"\u4E2D\u8BC1500")},{value:"etf_pool",label:Mt.value?"CN ETF":k(S.etf_pool&&S.etf_pool.label,"A\u80A1 ETF")},{value:"us_stocks",label:Mt.value?"US Core":k(S.us_stocks&&S.us_stocks.label,"\u7F8E\u80A1\u6838\u5FC3")},{value:"us_etf",label:Mt.value?"US ETF":k(S.us_etf&&S.us_etf.label,"\u7F8E\u80A1 ETF")},{value:"hk_stocks",label:Mt.value?"HK Core":k(S.hk_stocks&&S.hk_stocks.label,"\u6E2F\u80A1\u6838\u5FC3")},{value:"global_core",label:Mt.value?"Global Macro":k(S.global_core&&S.global_core.label,"\u5168\u7403\u5B8F\u89C2")},{value:"all_cn_stocks",label:Mt.value?"All A-Shares":k(S.all_cn_stocks&&S.all_cn_stocks.label,"\u5168\u90E8 A \u80A1")}]}),cp=U(()=>x.value.filter(k=>!C.value||k!==C.value.id).map(k=>{let S=w[k];return S?{...S,customTitle:_[k]||""}:null}).filter(k=>k&&k.result&&k.result.ok));qt(()=>tt.universe,()=>Ee()),qt(i,k=>{k==="data"&&!g.value.length&&ue(),k==="factors"&&Ee()});function Zl(k){pe&&(k.ctrlKey||k.metaKey)&&k.key==="Enter"&&i.value==="workbench"&&!Jl.value&&(k.preventDefault(),T())}let eo=null;return rs(()=>{pe=!0,Ca(!0),ge(),ze(),Ee(),Ut(),window.addEventListener("keydown",Zl),eo=_a(()=>{ge(!0),ue(),Ut()})}),ta(()=>{pe=!0,Oe()}),ea(()=>{pe=!1,ss()}),ls(()=>{pe=!1,ss(),Nt&&clearTimeout(Nt),window.removeEventListener("keydown",Zl),eo&&eo()}),{ICONS:Bs,mode:i,colorScheme:n,showRunsRail:r,showRightRail:l,showBottomDock:a,leftWidth:c,rightWidth:h,dockHeight:u,factorLeftPct:d,isCanvasMaximized:p,toggleCanvasMaximize:b,envLoading:m,envStatus:y,storeSymbols:g,btJobs:ep,compareIds:x,compareRuns:cp,pinnedJobIds:M,customJobTitles:_,activeBtJob:C,activeSweepJob:L,activeEvalJob:I,activeBatchJob:R,activeSyncJob:P,resumableSync:O,btForm:E,allFactors:Dt,leaderboardMap:z,factorBasket:$,selectedFactorId:D,customFactorExpr:G,useCustomExpr:K,evalForm:tt,evalResult:ip,corrModalOpen:ce,corrLoading:he,corrResult:At,syncForm:nt,autoSyncForm:kt,isBtRunning:Jl,isSweepRunning:sp,isBatchRunning:np,isEvalRunning:op,isSyncRunning:rp,vectorbtTemplates:lp,universeOptions:ap,loadStatus:ge,loadJobs:Ut,loadStoreSymbols:ue,openJobDetail:It,setQuickDateRange:Zn,applyPreset:Xn,handleRestoreJobParams:to,runBacktest:T,runParamSweep:A,applySweepCell:Y,runFactorEval:X,onSelectFactorRow:it,runFactorBatch:mt,saveCustomFactor:Ft,deleteCustomFactor:yt,toggleBasket:zt,openFactorCorrModal:os,sendBasketToQlib:Xe,sendSingleFactorToTiming:fe,toggleCompare:ve,togglePinJob:ft,renameJob:ki,deleteJob:Hd,toggleSyncScope:Kd,applySyncPreset:Qd,importWatchlistToSync:Ud,runSync:Yd,runIncrementalSync:Gd,saveAutoSyncConfig:Jd,stopGlobalSync:Ra,pickBacktestSymbol:Zd,exportCurrentReport:Xd,askAiReviewBacktest:tp,L:N}},template:`
  <div :class="['bt-shell', colorScheme === 'intl' ? 'scheme-intl' : 'scheme-cn']">
    <!-- Clean Underline Navigation Toolbar -->
    <header class="bt-topbar bt-topbar-clean">
      <div class="bt-tb-left">
        <div class="bt-underline-tabs" role="tablist">
          <button type="button" :class="['bt-u-tab', mode === 'workbench' ? 'on' : '']" @click="mode = 'workbench'">{{ L('Backtest', '\u56DE\u6D4B') }}</button>
          <button type="button" :class="['bt-u-tab', mode === 'factors' ? 'on' : '']" @click="mode = 'factors'">{{ L('Factors', '\u56E0\u5B50') }}</button>
          <button type="button" :class="['bt-u-tab', mode === 'data' ? 'on' : '']" @click="mode = 'data'">{{ L('Data & Engine', '\u6570\u636E\u4E0E\u5F15\u64CE') }}</button>
        </div>
      </div>

      <div class="bt-tb-right">
        <template v-if="mode === 'workbench'">
          <button type="button" :class="['bt-icon-btn', showRunsRail ? 'on' : '']" :aria-label="L('Runs Rail', '\u5B9E\u9A8C\u680F')"
                  @click="showRunsRail = !showRunsRail" v-html="ICONS.paneLeft"></button>
          <button type="button" :class="['bt-icon-btn', showBottomDock ? 'on' : '']" :aria-label="L('Details Dock', '\u660E\u7EC6\u680F')"
                  @click="showBottomDock = !showBottomDock" v-html="ICONS.paneBottom"></button>
          <button type="button" :class="['bt-icon-btn', showRightRail ? 'on' : '']" :aria-label="L('Inspector', '\u68C0\u67E5\u5668')"
                  @click="showRightRail = !showRightRail" v-html="ICONS.paneRight"></button>
          <button type="button" :class="['bt-icon-btn', isCanvasMaximized ? 'on' : '']" :aria-label="L('Focus Canvas', '\u4E13\u6CE8\u753B\u5E03')"
                  @click="toggleCanvasMaximize" v-html="isCanvasMaximized ? ICONS.collapse : ICONS.expand"></button>
        </template>

        <span class="bt-tb-divider"></span>
        <button type="button" class="bt-icon-btn" :disabled="envLoading" :aria-label="L('Refresh', '\u5237\u65B0')"
                @click="loadStatus(true); loadJobs()" v-html="ICONS.refresh"></button>
      </div>
    </header>

    <workbench-view
      v-if="mode === 'workbench'"
      :dark="dark"
      :color-scheme="colorScheme"
      :watchlist="watchlist"
      :show-runs-rail="showRunsRail"
      :show-right-rail="showRightRail"
      :show-bottom-dock="showBottomDock"
      @toggle-bottom-dock="showBottomDock = !showBottomDock"
      v-model:leftWidth="leftWidth"
      v-model:rightWidth="rightWidth"
      v-model:dockHeight="dockHeight"
      :bt-form="btForm"
      :bt-jobs="btJobs"
      :active-bt-job="activeBtJob"
      :active-sweep-job="activeSweepJob"
      :compare-ids="compareIds"
      :compare-runs="compareRuns"
      :pinned-job-ids="pinnedJobIds"
      :custom-job-titles="customJobTitles"
      :all-factors="allFactors"
      :vectorbt-templates="vectorbtTemplates"
      :universe-options="universeOptions"
      :is-bt-running="isBtRunning"
      :is-sweep-running="isSweepRunning"
      @select-job="(id) => openJobDetail(id, false)"
      @delete-job="deleteJob"
      @toggle-compare="toggleCompare"
      @clear-compare="compareIds = []"
      @toggle-pin-job="togglePinJob"
      @rename-job="renameJob"
      @restore-job-params="handleRestoreJobParams"
      @set-quick-date="setQuickDateRange"
      @apply-preset="applyPreset"
      @run-backtest="runBacktest"
      @run-sweep="runParamSweep"
      @apply-sweep-cell="applySweepCell"
      @export-report="exportCurrentReport"
      @ask-ai="askAiReviewBacktest"
    />

    <factor-lab-view
      v-else-if="mode === 'factors'"
      :dark="dark"
      :color-scheme="colorScheme"
      v-model:leftWidthPct="factorLeftPct"
      v-model:selectedFactorId="selectedFactorId"
      v-model:useCustomExpr="useCustomExpr"
      v-model:customFactorExpr="customFactorExpr"
      v-model:corrModalOpen="corrModalOpen"
      :all-factors="allFactors"
      :leaderboard-map="leaderboardMap"
      :universe-options="universeOptions"
      :eval-form="evalForm"
      :factor-basket="factorBasket"
      :eval-result="evalResult"
      :active-batch-job="activeBatchJob"
      :active-eval-job="activeEvalJob"
      :is-batch-running="isBatchRunning"
      :is-eval-running="isEvalRunning"
      :corr-loading="corrLoading"
      :corr-result="corrResult"
      @select-factor="onSelectFactorRow"
      @run-eval="runFactorEval"
      @run-batch="runFactorBatch"
      @save-custom-factor="saveCustomFactor"
      @delete-custom-factor="deleteCustomFactor"
      @toggle-basket="toggleBasket"
      @clear-basket="factorBasket = []"
      @open-corr="openFactorCorrModal"
      @send-basket-qlib="sendBasketToQlib"
      @send-factor-timing="sendSingleFactorToTiming"
    />

    <warehouse-view
      v-else
      :env-status="envStatus"
      :store-symbols="storeSymbols"
      :sync-form="syncForm"
      :auto-sync="autoSyncForm"
      :is-sync-running="isSyncRunning"
      :active-sync-job="activeSyncJob"
      :resumable-sync="resumableSync"
      @toggle-scope="toggleSyncScope"
      @apply-sync-preset="applySyncPreset"
      @import-watchlist="importWatchlistToSync"
      @run-sync="runSync"
      @run-incremental="runIncrementalSync"
      @save-auto-sync="saveAutoSyncConfig"
      @stop-sync="stopGlobalSync"
      @refresh-symbols="loadStoreSymbols"
      @pick-backtest-symbol="pickBacktestSymbol"
    />
  </div>
  `};export{n0 as BacktestLab,Ca as hydrateActiveSync,no as marketColorStore,_a as onQuantSyncEvent,Os as quantSyncStore,La as startGlobalSync,Ta as startIncrementalSync,Ra as stopGlobalSync};
