import{e as Xe,f as Yt}from"./chunk-GUVBETSZ.js";import{a as We,b as He}from"./chunk-RQAPBMUR.js";import{a as re,b as Ke,c as ce,d as de,e as Ue,f as be,g as Ge,i as Ye,j as Qe}from"./chunk-YTFSKBU5.js";import"./chunk-M5T7XRAB.js";import{A as le,B as Kt,C as Ut,D as Te,E as oe,F as Be,G as Ie,H as Oe,I as De,J as Ne,K as Gt,L as je,M as Pe,N as qe,O as Je,P as Ve,a as he,b as se,c as ne,e as U,g as ct,h as Rt,i as ye,j as ge,k as xe,l as ke,m as we,n as _e,o as Se,p as Le,q as Fe,r as Re,s as Ce,t as Ee,u as ie,v as $e,w as ze,x as Ht,y as Me,z as Ae}from"./chunk-BLVSDXNS.js";import{c as Ft,d as st,e as d}from"./chunk-Z2OEUEJN.js";import{B as lt,K as _,a as pt,c as me,e as m,f as Lt,k as zt,p as ve,q as fe,s as qt,v as Jt}from"./chunk-D4K3IWQY.js";import"./chunk-VC46IEJQ.js";var Oa=`
/* ============================================================================
 * O2 Quantitative Lab \u2014 Apple Human Interface Guidelines (Clarity \xB7 Deference \xB7 Depth)
 * ============================================================================ */
.bt-shell, .bt-shell * { box-sizing: border-box; }

.bt-shell {
  --bt-surface: #f5f5f7;
  --bt-elevated: #ffffff;
  --bt-grouped: #ffffff;
  --bt-track: rgba(118, 118, 128, 0.11);
  --bt-thumb: #ffffff;
  --bt-thumb-shadow: 0 1px 2.5px rgba(0, 0, 0, 0.11), 0 0 0 0.5px rgba(0, 0, 0, 0.05);
  --bt-hairline: rgba(15, 23, 42, 0.08);
  --bt-hairline-strong: rgba(15, 23, 42, 0.13);
  --bt-hover: rgba(15, 23, 42, 0.04);
  --bt-selected: rgba(0, 122, 255, 0.09);
  --bt-accent: #007aff;
  --bt-accent-hover: #0066d6;
  --bt-text: #1d1d1f;
  --bt-text-secondary: #6e6e73;
  --bt-text-tertiary: #86868b;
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
  --bt-surface: #0b0f17;
  --bt-elevated: #121824;
  --bt-grouped: #171f2e;
  --bt-track: rgba(148, 163, 184, 0.13);
  --bt-thumb: #263145;
  --bt-thumb-shadow: 0 1px 3px rgba(0, 0, 0, 0.42), inset 0 0.5px 0 rgba(255, 255, 255, 0.08);
  --bt-hairline: rgba(255, 255, 255, 0.075);
  --bt-hairline-strong: rgba(255, 255, 255, 0.13);
  --bt-hover: rgba(255, 255, 255, 0.045);
  --bt-selected: rgba(10, 132, 255, 0.16);
  --bt-accent: #0a84ff;
  --bt-accent-hover: #409cff;
  --bt-text: #f5f5f7;
  --bt-text-secondary: #98989d;
  --bt-text-tertiary: #6e6e73;
  --bt-up: #ff453a;
  --bt-down: #30d158;
  --bt-up-soft: rgba(255, 69, 58, 0.14);
  --bt-down-soft: rgba(48, 209, 88, 0.14);
}

html[data-theme="dark"] .bt-shell.scheme-intl {
  --bt-up: #30d158;
  --bt-down: #ff453a;
  --bt-up-soft: rgba(48, 209, 88, 0.14);
  --bt-down-soft: rgba(255, 69, 58, 0.14);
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
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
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
  gap: 10px;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  padding-right: 4px;
  box-sizing: border-box;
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
`,Ze=!1;function ta(){if(Ze||typeof document>"u")return;let e=document.getElementById("o2-quant-styles");e||(e=document.createElement("style"),e.id="o2-quant-styles",document.head.appendChild(e)),e.textContent=Oa,Ze=!0}function mt(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ea(e,u,l,s,i){let r=(e||[]).map(W=>Number(W)).filter(W=>Number.isFinite(W));if(r.length<2)return"";let f=Math.min(...r),g=Math.max(...r)-f||1,k=10,$=u-k*2,C=l-k*2,S=r.map((W,q)=>{let Z=(k+q/(r.length-1)*$).toFixed(1),O=(k+(1-(W-f)/g)*C).toFixed(1);return`${Z},${O}`}).join(" "),p=`${k},${l-k} ${S} ${u-k},${l-k}`;return`
    <svg viewBox="0 0 ${u} ${l}" style="width:100%;height:${l}px;display:block">
      ${i?`<polygon points="${p}" fill="${i}" />`:""}
      <polyline points="${S}" fill="none" stroke="${s}" stroke-width="1.8" stroke-linejoin="round" />
    </svg>
  `}function aa(e,u="cn"){if(!e||!e.result||!e.result.kpis)return;let l=e.result,s=l.kpis,i=l.meta||{},r=l.series&&l.series.dates||[],f=u==="cn"?"#d92d20":"#0f9d58",R=u==="cn"?"#0f9d58":"#d92d20",g=L=>Number(L)>0?f:Number(L)<0?R:"#1d1d1f",k=(L,y="%")=>L==null?"-":`${Number(L)>0?"+":""}${Number(L).toFixed(2)}${y}`,$=ea(l.series&&l.series.nav,880,210,"#007aff","rgba(0,122,255,0.10)"),C=ea(l.series&&l.series.drawdown,880,110,R,"rgba(217,45,32,0.08)"),z=(l.monthly_returns||[]).map(L=>`
    <tr>
      <td><b>${L.year}</b></td>
      ${(L.months||[]).map(y=>`<td style="color:${y==null?"#86868b":g(y)}">${y==null?"-":y.toFixed(1)}</td>`).join("")}
      <td style="color:${g(L.ytd)};font-weight:600">${k(L.ytd,"%")}</td>
    </tr>
  `).join(""),S=(l.trades||[]).slice(-80).reverse().map(L=>`
    <tr>
      <td>${mt(L.name)} <span style="color:#86868b">${mt(L.symbol)}</span></td>
      <td>${mt(L.entry_date)}</td>
      <td>${mt(L.exit_date)}</td>
      <td class="r">${L.entry_price}</td>
      <td class="r">${L.exit_price}</td>
      <td class="r" style="color:${g(L.pnl)}">${k(L.pnl,"")}</td>
      <td class="r" style="color:${g(L.return_pct)};font-weight:600">${k(L.return_pct,"%")}</td>
      <td class="r">${L.holding_days}d</td>
    </tr>
  `).join(""),p=Ft.lang!=="zh",W=p?["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"].map(L=>`<th>${L}</th>`).join(""):Array.from({length:12},(L,y)=>`<th>${y+1}\u6708</th>`).join(""),q=`<!DOCTYPE html>
<html lang="${p?"en":"zh-CN"}">
<head>
<meta charset="utf-8" />
<title>${mt(i.strategy_label||e.title)}</title>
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
    <h1>${mt(i.strategy_label||e.title)}</h1>
    <div class="sub">${mt(r[0]||"")} ~ ${mt(r[r.length-1]||"")} \xB7 ${r.length} ${p?"Trading Days":"\u4EA4\u6613\u65E5"} \xB7 ${p?"Benchmark":"\u57FA\u51C6"} ${mt(i.benchmark||"-")} \xB7 ${mt(l.engine||"")}</div>
    <div class="kpis">
      <div class="kpi"><span>${p?"Total Return":"\u7D2F\u8BA1\u6536\u76CA"}</span><b style="color:${g(s.total_return)}">${k(s.total_return)}</b></div>
      <div class="kpi"><span>${p?"Annual Return":"\u5E74\u5316\u6536\u76CA"}</span><b style="color:${g(s.annual_return)}">${k(s.annual_return)}</b></div>
      <div class="kpi"><span>${p?"Excess Annual":"\u8D85\u989D\u5E74\u5316"}</span><b style="color:${g(s.excess_annual)}">${k(s.excess_annual)}</b></div>
      <div class="kpi"><span>${p?"Sharpe Ratio":"\u590F\u666E\u6BD4\u7387"}</span><b>${s.sharpe}</b></div>
      <div class="kpi"><span>${p?"Max Drawdown":"\u6700\u5927\u56DE\u64A4"}</span><b style="color:${R}">${s.max_drawdown}%</b></div>
      <div class="kpi"><span>${p?"Win Rate / PF":"\u80DC\u7387 / \u76C8\u4E8F\u6BD4"}</span><b>${s.win_rate}% / ${s.profit_factor}</b></div>
    </div>
  </div>
  <div class="card">
    <h2>${p?"Strategy Equity Curve":"\u7B56\u7565\u51C0\u503C"}</h2>
    ${$}
    <h2 style="margin-top:12px">${p?"Underwater Drawdown":"\u6C34\u4E0B\u56DE\u64A4"}</h2>
    ${C}
  </div>
  <div class="card">
    <h2>${p?"Monthly Returns %":"\u6708\u5EA6\u6536\u76CA %"}</h2>
    <table>
      <thead><tr><th>${p?"Year":"\u5E74\u4EFD"}</th>${W}<th>${p?"YTD":"\u5168\u5E74"}</th></tr></thead>
      <tbody>${z}</tbody>
    </table>
  </div>
  <div class="card">
    <h2>${p?"Recent Trades":"\u8FD1\u671F\u6210\u4EA4\u660E\u7EC6"}</h2>
    <table>
      <thead><tr><th>${p?"Symbol":"\u6807\u7684"}</th><th>${p?"Entry":"\u4E70\u5165\u65E5"}</th><th>${p?"Exit":"\u5356\u51FA\u65E5"}</th><th class="r">${p?"Entry Px":"\u4E70\u4EF7"}</th><th class="r">${p?"Exit Px":"\u5356\u4EF7"}</th><th class="r">${p?"PnL":"\u76C8\u4E8F"}</th><th class="r">${p?"Return":"\u6536\u76CA\u7387"}</th><th class="r">${p?"Hold":"\u6301\u4ED3"}</th></tr></thead>
      <tbody>${S}</tbody>
    </table>
  </div>
</div>
</body>
</html>`,Z=new Blob([q],{type:"text/html;charset=utf-8"}),O=URL.createObjectURL(Z),j=document.createElement("a");j.href=O,j.download=`tearsheet-${(i.symbol||i.universe||"backtest").replace(/[^a-zA-Z0-9._-]/g,"_")}-${r[r.length-1]||"report"}.html`,document.body.appendChild(j),j.click(),document.body.removeChild(j),setTimeout(()=>URL.revokeObjectURL(O),1500)}function Mt(e){if(typeof e=="number")return e;let u=String(e||"").trim();if(u.length<=10)return u;let l=u.replace(" ","T")+(u.length===16?":00Z":"Z"),s=Date.parse(l);return Number.isFinite(s)?Math.floor(s/1e3):u.slice(0,10)}function rt(e,u="cn"){let l=u!=="intl";return{up:e?l?"#ff453a":"#30d158":l?"#d92d20":"#0f9d58",down:e?l?"#30d158":"#ff453a":l?"#0f9d58":"#d92d20",upAlpha:e?l?"rgba(255,69,58,0.68)":"rgba(48,209,88,0.68)":l?"rgba(217,45,32,0.68)":"rgba(15,157,88,0.68)",downAlpha:e?l?"rgba(48,209,88,0.68)":"rgba(255,69,58,0.68)":l?"rgba(15,157,88,0.68)":"rgba(217,45,32,0.68)",accent:e?"#0a84ff":"#007aff",fg:e?"#e5e5ea":"#1d1d1f",muted:e?"#98989d":"#6e6e73",grid:e?"rgba(255,255,255,0.065)":"rgba(15,23,42,0.06)",border:e?"rgba(255,255,255,0.12)":"rgba(15,23,42,0.10)",tooltipBg:e?"rgba(23,31,46,0.94)":"rgba(255,255,255,0.95)"}}var sa={name:"TradeKlineReplay",components:{KlineDrawBar:Qe},props:{replay:{type:Object,default:null},dark:{type:Boolean,default:!1},colorScheme:{type:String,default:"cn"},focusTrade:{type:Object,default:null}},setup(e){let u=m(null),l=m(null),s=null,i=null,r=null,f=0,R=!1,g=Ye({persist:!1});function k(){g.detach(),f&&(cancelAnimationFrame(f),f=0),r&&(r.disconnect(),r=null),s&&(s.remove(),s=null),i&&(i.remove(),i=null)}function $(){k();let z=u.value,S=e.replay;if(!z||!S||!Array.isArray(S.bars)||!S.bars.length)return;let p=rt(e.dark,e.colorScheme),W={attributionLogo:!1,background:{type:Ke.Solid,color:"transparent"},textColor:p.muted,fontSize:11,fontFamily:'"PingFang SC", "Microsoft YaHei UI", "Microsoft YaHei", -apple-system, sans-serif'},q={vertLines:{visible:!1},horzLines:{color:p.grid}},Z=S.bars.some(y=>String(y.time||"").length>10);s=ce(z,{width:z.clientWidth||720,height:z.clientHeight||300,layout:W,grid:q,crosshair:{mode:re.Normal},rightPriceScale:{borderColor:p.border},timeScale:{borderColor:p.border,timeVisible:Z,secondsVisible:!1,visible:!S.subpane}});let O=s.addSeries(Ue,{upColor:p.up,downColor:p.down,borderUpColor:p.up,borderDownColor:p.down,wickUpColor:p.up,wickDownColor:p.down});O.setData(S.bars.map(y=>({time:Mt(y.time),open:y.open,high:y.high,low:y.low,close:y.close})));let j=s.addSeries(be,{priceFormat:{type:"volume"},priceScaleId:""});j.priceScale().applyOptions({scaleMargins:{top:.83,bottom:0}}),j.setData(S.bars.map(y=>({time:Mt(y.time),value:y.volume||0,color:y.close>=y.open?e.colorScheme==="intl"?"rgba(15,157,88,0.20)":"rgba(217,45,32,0.20)":e.colorScheme==="intl"?"rgba(217,45,32,0.20)":"rgba(15,157,88,0.20)"})));for(let y of S.overlays||[]){if(!y.data||!y.data.length)continue;s.addSeries(de,{color:y.color||p.accent,lineWidth:1.5,priceLineVisible:!1,lastValueVisible:!1}).setData(y.data.map(I=>({...I,time:Mt(I.time)})))}if(Array.isArray(S.markers)&&S.markers.length){let y=S.markers.map(F=>({...F,time:Mt(F.time),color:F.shape==="arrowUp"?p.up:p.down}));Ge(O,y)}g.attach(s,O,()=>S.bars||[]),s.timeScale().fitContent();let L=l.value;if(S.subpane&&S.subpane.data&&S.subpane.data.length&&L){i=ce(L,{width:L.clientWidth||z.clientWidth||720,height:L.clientHeight||106,layout:W,grid:q,crosshair:{mode:re.Normal},rightPriceScale:{borderColor:p.border},timeScale:{borderColor:p.border,timeVisible:Z,secondsVisible:!1}});let y=null;S.subpane.kind==="bar"?(y=i.addSeries(be,{priceLineVisible:!1,lastValueVisible:!1}),y.setData(S.subpane.data.map(F=>({time:Mt(F.time),value:F.value,color:F.value>=0?p.upAlpha:p.downAlpha})))):(y=i.addSeries(de,{color:p.accent,lineWidth:1.5,priceLineVisible:!1,lastValueVisible:!0}),y.setData(S.subpane.data.map(F=>({...F,time:Mt(F.time)}))));for(let F of S.subpane.levels||[])y.createPriceLine({price:Number(F),color:p.border,lineWidth:1,lineStyle:2,axisLabelVisible:!0});i.timeScale().fitContent(),s.timeScale().subscribeVisibleLogicalRangeChange(F=>{if(!(R||!F||!i)){R=!0;try{i.timeScale().setVisibleLogicalRange(F)}catch{}R=!1}}),i.timeScale().subscribeVisibleLogicalRangeChange(F=>{if(!(R||!F||!s)){R=!0;try{s.timeScale().setVisibleLogicalRange(F)}catch{}R=!1}})}r=new ResizeObserver(()=>{f||(f=requestAnimationFrame(()=>{f=0,s&&z.clientWidth>0&&z.clientHeight>0&&s.applyOptions({width:z.clientWidth,height:z.clientHeight}),i&&l.value&&l.value.clientWidth>0&&l.value.clientHeight>0&&i.applyOptions({width:l.value.clientWidth,height:l.value.clientHeight})}))}),r.observe(z),l.value&&r.observe(l.value)}function C(z){if(!s||!e.replay||!e.replay.bars||!z||!z.entry_date)return;let S=e.replay.bars,p=S.findIndex(O=>O.time>=z.entry_date),W=z.exit_date?S.findIndex(O=>O.time>=z.exit_date):p;if(p<0)return;let q=Math.max(0,p-22),Z=Math.min(S.length-1,Math.max(p,W<0?p:W)+22);try{s.timeScale().setVisibleRange({from:S[q].time,to:S[Z].time})}catch{}}return qt(()=>zt($)),Jt(k),lt(()=>[e.replay,e.dark,e.colorScheme,Ft.lang],()=>zt($)),lt(()=>e.focusTrade,z=>{z&&zt(()=>C(z))}),{mainHost:u,subHost:l,drawCtrl:g,L:d}},template:`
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
  `},na={name:"QuantStatsSyncedChart",props:{result:{type:Object,required:!0},compareRuns:{type:Array,default:()=>[]},dark:{type:Boolean,default:!1},colorScheme:{type:String,default:"cn"},logScale:{type:Boolean,default:!1},rangeKey:{type:String,default:"ALL"},focusRange:{type:Object,default:null}},setup(e){let u=m(null),l=null,s=null,i=!1,r=!1;function f(){let g=u.value,k=e.result;if(!g||!g.clientWidth||!g.clientHeight||!k||!k.series||!k.series.dates||!k.series.dates.length)return;let $=We();if(!$){i||(i=!0,He().then(()=>{i=!1,r||f()}).catch(()=>{i=!1}));return}l||(l=$.init(g));let C=rt(e.dark,e.colorScheme),z=k.series.dates,S=z.length,p=0,W=100;if(e.focusRange&&e.focusRange.start){let x=Math.max(0,z.findIndex(K=>K>=e.focusRange.start)-10),E=e.focusRange.end&&e.focusRange.end!=="\u672A\u4FEE\u590D"?z.findIndex(K=>K>=e.focusRange.end):S-1,H=Math.min(S-1,(E<0?S-1:E)+10);p=Math.round(x/Math.max(1,S-1)*100),W=Math.max(p+3,Math.round(H/Math.max(1,S-1)*100))}else if(e.rangeKey!=="ALL"){let x={"1M":22,"3M":65,"6M":130,"1Y":252}[e.rangeKey]||S;p=Math.max(0,Math.round((1-x/Math.max(1,S))*100))}let q=e.logScale?(k.series.nav||[]).map(x=>x!=null&&Number(x)>0?Number(x):null):k.series.nav,Z=e.logScale?(k.series.benchmark||[]).map(x=>x!=null&&Number(x)>0?Number(x):null):k.series.benchmark,O=e.logScale?(k.series.excess||[]).map(x=>x!=null&&Number(x)>0?Number(x):null):k.series.excess,j=k.meta&&Array.isArray(k.meta.test_range)?k.meta.test_range[0]:null,L=j&&z.includes(j)?{silent:!0,symbol:"none",lineStyle:{color:C.accent,type:"dashed",width:1},label:{formatter:d("OOS","\u6837\u672C\u5916"),color:C.muted,fontSize:10,position:"insideEndTop"},data:[{xAxis:j}]}:void 0,y=[{name:d("Strategy Equity","\u7B56\u7565\u51C0\u503C"),type:"line",xAxisIndex:0,yAxisIndex:0,data:q,showSymbol:!1,lineStyle:{width:2,color:C.accent},markLine:L,areaStyle:e.logScale?void 0:{color:new $.graphic.LinearGradient(0,0,0,1,[{offset:0,color:e.dark?"rgba(10,132,255,0.22)":"rgba(0,122,255,0.15)"},{offset:1,color:"rgba(0,122,255,0.00)"}])}},{name:d("Benchmark","\u57FA\u51C6"),type:"line",xAxisIndex:0,yAxisIndex:0,data:Z,showSymbol:!1,lineStyle:{width:1.3,type:"dashed",color:C.muted}},{name:d("Excess","\u8D85\u989D"),type:"line",xAxisIndex:0,yAxisIndex:0,data:O,showSymbol:!1,lineStyle:{width:1.4,color:"#f59e0b"}}],F=[{name:d("Drawdown","\u56DE\u64A4"),type:"line",xAxisIndex:1,yAxisIndex:1,data:k.series.drawdown,showSymbol:!1,lineStyle:{width:1.2,color:C.down},areaStyle:{color:e.colorScheme==="intl"?"rgba(217,45,32,0.16)":"rgba(15,157,88,0.16)"}}],I=["#8b5cf6","#ec4899","#06b6d4","#f97316","#14b8a6"];(e.compareRuns||[]).forEach((x,E)=>{if(!x||!x.result||!x.result.series)return;let H=I[E%I.length],K=new Map,c=new Map,G=x.result.series.dates||[],M=x.result.series.nav||[],ot=x.result.series.drawdown||[];for(let tt=0;tt<G.length;tt++)K.set(G[tt],M[tt]),c.set(G[tt],ot[tt]);let J=(x.customTitle||x.title||"").slice(0,18);y.push({name:J,type:"line",xAxisIndex:0,yAxisIndex:0,connectNulls:!0,showSymbol:!1,lineStyle:{width:1.6,color:H},data:z.map(tt=>{let ft=K.has(tt)?K.get(tt):null;return e.logScale&&ft!=null&&ft<=0?null:ft})}),F.push({name:`${J} ${d("DD","\u56DE\u64A4")}`,type:"line",xAxisIndex:1,yAxisIndex:1,connectNulls:!0,showSymbol:!1,lineStyle:{width:1.1,type:"dashed",color:H},data:z.map(tt=>c.has(tt)?c.get(tt):null)})});let P=k.series.daily_returns||z.map(()=>0);l.setOption({backgroundColor:"transparent",animation:!1,tooltip:{trigger:"axis",axisPointer:{type:"cross",lineStyle:{color:C.border,width:1}},backgroundColor:C.tooltipBg,borderColor:C.border,textStyle:{color:C.fg,fontSize:11}},axisPointer:{link:[{xAxisIndex:"all"}]},legend:{top:0,left:48,right:12,type:"scroll",itemWidth:12,itemHeight:3,textStyle:{color:C.muted,fontSize:11}},grid:[{left:50,right:14,top:26,height:"48%"},{left:50,right:14,top:"58%",height:"16%"},{left:50,right:14,top:"77%",height:"13%"}],xAxis:[{type:"category",gridIndex:0,data:z,boundaryGap:!1,axisLine:{lineStyle:{color:C.border}},axisLabel:{show:!1},axisTick:{show:!1}},{type:"category",gridIndex:1,data:z,boundaryGap:!1,axisLine:{lineStyle:{color:C.border}},axisLabel:{show:!1},axisTick:{show:!1}},{type:"category",gridIndex:2,data:z,boundaryGap:!1,axisLine:{lineStyle:{color:C.border}},axisLabel:{color:C.muted,fontSize:10},axisTick:{show:!1}}],yAxis:[{type:e.logScale?"log":"value",gridIndex:0,scale:!0,splitLine:{lineStyle:{color:C.grid}},axisLabel:{color:C.muted,fontSize:10,formatter:x=>Number(x).toFixed(2)}},{type:"value",gridIndex:1,max:0,splitNumber:2,splitLine:{lineStyle:{color:C.grid}},axisLabel:{color:C.muted,fontSize:9.5,formatter:"{value}%"}},{type:"value",gridIndex:2,splitNumber:2,splitLine:{lineStyle:{color:C.grid}},axisLabel:{color:C.muted,fontSize:9.5,formatter:"{value}%"}}],dataZoom:[{type:"inside",xAxisIndex:[0,1,2],start:p,end:W},{type:"slider",xAxisIndex:[0,1,2],height:13,bottom:2,borderColor:"transparent",backgroundColor:C.grid,fillerColor:e.dark?"rgba(10,132,255,0.20)":"rgba(0,122,255,0.12)",handleSize:"90%",showDetail:!1,start:p,end:W}],series:[...y,...F,{name:d("Daily Return","\u65E5\u6536\u76CA"),type:"bar",xAxisIndex:2,yAxisIndex:2,data:P,itemStyle:{color:x=>Number(x.value)>=0?C.upAlpha:C.downAlpha}}]},!0)}let R=0;return qt(()=>{zt(()=>{f(),u.value&&(s=new ResizeObserver(g=>{let k=g[0]&&g[0].contentRect;!k||k.width<=0||k.height<=0||(R&&cancelAnimationFrame(R),R=requestAnimationFrame(()=>{R=0,l?l.resize():f()}))}),s.observe(u.value))})}),Jt(()=>{r=!0,R&&cancelAnimationFrame(R),s&&s.disconnect(),l&&(l.dispose(),l=null)}),lt(()=>[e.result,e.compareRuns,e.dark,e.colorScheme,e.logScale,e.rangeKey,e.focusRange,Ft.lang],()=>zt(f)),{elRef:u}},template:'<div ref="elRef" style="width:100%;height:100%"></div>'};function ia(e,u,l){if(!e||!e.series||!e.series.dates)return{};let s=rt(u,l);return{tooltip:{trigger:"axis",backgroundColor:s.tooltipBg,borderColor:s.border,textStyle:{color:s.fg,fontSize:11}},legend:{top:2,left:8,itemWidth:12,itemHeight:3,textStyle:{color:s.muted,fontSize:10.5}},grid:{left:42,right:42,top:28,bottom:22},xAxis:{type:"category",data:e.series.dates,boundaryGap:!1,axisLine:{lineStyle:{color:s.border}},axisLabel:{color:s.muted,fontSize:10}},yAxis:[{type:"value",splitNumber:3,splitLine:{lineStyle:{color:s.grid}},axisLabel:{color:s.muted,fontSize:10}},{type:"value",splitNumber:3,splitLine:{show:!1},axisLabel:{color:s.muted,fontSize:10}}],series:[{name:d("60D Sharpe","60\u65E5\u590F\u666E"),type:"line",data:e.series.rolling_sharpe||[],showSymbol:!1,lineStyle:{width:1.7,color:s.accent}},{name:d("60D Beta","60\u65E5Beta"),type:"line",yAxisIndex:1,data:e.series.rolling_beta||[],showSymbol:!1,lineStyle:{width:1.3,type:"dashed",color:"#f59e0b"}}]}}function la(e,u,l){let s=e&&e.return_hist;if(!s||!s.bins||!s.bins.length)return{};let i=rt(u,l);return{tooltip:{trigger:"axis",backgroundColor:i.tooltipBg,borderColor:i.border,textStyle:{color:i.fg,fontSize:11}},grid:{left:38,right:14,top:18,bottom:24},xAxis:{type:"category",data:s.bins.map(r=>`${r}%`),axisLine:{lineStyle:{color:i.border}},axisLabel:{color:i.muted,fontSize:10}},yAxis:{type:"value",splitNumber:3,splitLine:{lineStyle:{color:i.grid}},axisLabel:{color:i.muted,fontSize:10}},series:[{name:d("Days","\u4EA4\u6613\u65E5"),type:"bar",data:s.counts,itemStyle:{color:r=>Number(s.bins[r.dataIndex])>=0?i.upAlpha:i.downAlpha,borderRadius:[2,2,0,0]}}]}}function oa(e,u,l){let s=e&&e.latest_holdings||[];if(!s.length)return null;let i=new Map;for(let R of s){let g=(R.industry||"").trim()||d("Other","\u5176\u4ED6");i.set(g,(i.get(g)||0)+(Number(R.weight)||100/s.length))}if(i.size<1)return null;let r=rt(u,l),f=[...i.entries()].sort((R,g)=>R[1]-g[1]).slice(-10);return{tooltip:{trigger:"axis",axisPointer:{type:"shadow"},backgroundColor:r.tooltipBg,borderColor:r.border,textStyle:{color:r.fg,fontSize:11}},grid:{left:86,right:24,top:12,bottom:22},xAxis:{type:"value",splitLine:{lineStyle:{color:r.grid}},axisLabel:{color:r.muted,fontSize:10,formatter:"{value}%"}},yAxis:{type:"category",data:f.map(R=>R[0]),axisLine:{lineStyle:{color:r.border}},axisLabel:{color:r.fg,fontSize:10.5}},series:[{name:d("Weight","\u6743\u91CD"),type:"bar",barMaxWidth:14,data:f.map(R=>Number(R[1].toFixed(1))),itemStyle:{color:r.accent,borderRadius:[0,3,3,0]}}]}}function ra(e,u,l){let s=e&&e.feature_importance||[];if(!s.length)return{};let i=rt(u,l),r=[...s].reverse();return{tooltip:{trigger:"axis",axisPointer:{type:"shadow"},backgroundColor:i.tooltipBg,borderColor:i.border,textStyle:{color:i.fg,fontSize:11}},grid:{left:150,right:24,top:8,bottom:20},xAxis:{type:"value",splitLine:{lineStyle:{color:i.grid}},axisLabel:{color:i.muted,fontSize:10,formatter:"{value}%"}},yAxis:{type:"category",data:r.map(f=>f.name||f.factor_id),axisLine:{lineStyle:{color:i.border}},axisLabel:{color:i.fg,fontSize:10.5}},series:[{name:d("Share","\u5360\u6BD4"),type:"bar",data:r.map(f=>f.importance_pct),itemStyle:{color:i.accent,borderRadius:[0,3,3,0]},barMaxWidth:13}]}}function ca(e,u,l,s){if(!e)return{};let i=rt(l,s),r=u==="return"?e.return_grid:u==="maxdd"?e.maxdd_grid:e.sharpe_grid,f=r.map($=>$[2]).filter($=>$!=null),R=f.length?Math.min(...f):-1,g=f.length?Math.max(...f):1,k=s==="intl"?["#d92d20","#f59e0b","#94a3b8","#22c55e","#0f9d58"]:["#0f9d58","#64748b","#f59e0b","#ef4444","#d92d20"];return{tooltip:{position:"top",backgroundColor:i.tooltipBg,borderColor:i.border,textStyle:{color:i.fg,fontSize:11},formatter:$=>{let[C,z,S]=$.value;if(S==null)return"-";let p=u==="sharpe"?"":"%";return`${e.x_label} ${e.x_vals[C]} \xB7 ${e.y_label} ${e.y_vals[z]}: <b>${S}${p}</b>`}},grid:{left:62,right:56,top:16,bottom:38},xAxis:{type:"category",name:e.x_label,nameLocation:"middle",nameGap:22,data:e.x_vals.map(String),axisLabel:{color:i.muted,fontSize:10.5}},yAxis:{type:"category",name:e.y_label,data:e.y_vals.map(String),axisLabel:{color:i.muted,fontSize:10.5}},visualMap:{min:R,max:g===R?R+1:g,calculable:!0,orient:"vertical",right:4,top:"center",textStyle:{color:i.muted,fontSize:10},inRange:{color:k}},series:[{name:u,type:"heatmap",data:r,label:{show:!0,fontSize:10,color:"#fff",formatter:$=>$.value[2]==null?"":String($.value[2])}}]}}function da(e,u,l){if(!e||!e.quantile_nav||!e.quantile_nav.dates||!e.quantile_nav.dates.length)return{};let s=rt(u,l),i=[s.down,"#f97316","#94a3b8","#38bdf8",s.accent,"#6366f1","#8b5cf6","#ec4899","#14b8a6",s.up],r=Object.keys(e.quantile_nav.curves||{}),f=r.map((R,g)=>({name:R,type:"line",data:e.quantile_nav.curves[R],showSymbol:!1,lineStyle:{width:g===0||g===r.length-1?2:1.15,color:g===0?s.down:g===r.length-1?s.up:i[(g+1)%i.length]}}));return e.quantile_nav.long_short&&e.quantile_nav.long_short.length&&f.push({name:d("Long-Short","\u591A\u7A7A"),type:"line",data:e.quantile_nav.long_short,showSymbol:!1,lineStyle:{width:1.8,type:"dashed",color:s.accent}}),{tooltip:{trigger:"axis",backgroundColor:s.tooltipBg,borderColor:s.border,textStyle:{color:s.fg,fontSize:11}},legend:{top:2,left:8,type:"scroll",itemWidth:11,itemHeight:3,textStyle:{color:s.muted,fontSize:10}},grid:{left:44,right:14,top:28,bottom:22},xAxis:{type:"category",data:e.quantile_nav.dates,boundaryGap:!1,axisLine:{lineStyle:{color:s.border}},axisLabel:{color:s.muted,fontSize:10}},yAxis:{type:"value",scale:!0,splitLine:{lineStyle:{color:s.grid}},axisLabel:{color:s.muted,fontSize:10}},series:f}}function ba(e,u,l){let s=e&&e.quantile_bars||[];if(!s.length)return{};let i=rt(u,l);return{tooltip:{trigger:"axis",backgroundColor:i.tooltipBg,borderColor:i.border,textStyle:{color:i.fg,fontSize:11}},grid:{left:46,right:14,top:18,bottom:24},xAxis:{type:"category",data:s.map(r=>r.quantile||r.label||`Q${r.q}`),axisLine:{lineStyle:{color:i.border}},axisLabel:{color:i.muted,fontSize:10.5}},yAxis:{type:"value",splitNumber:3,splitLine:{lineStyle:{color:i.grid}},axisLabel:{color:i.muted,fontSize:10,formatter:"{value} bps"}},series:[{name:d("Mean Ret","\u5747\u503C\u6536\u76CA"),type:"bar",barMaxWidth:28,data:s.map(r=>r.mean_bps!=null?r.mean_bps:r.value),itemStyle:{color:r=>Number(r.value)>=0?i.upAlpha:i.downAlpha,borderRadius:[3,3,0,0]}}]}}function ua(e,u,l){let s=e&&e.summary||[];if(!s.length)return{};let i=rt(u,l);return{tooltip:{trigger:"axis",backgroundColor:i.tooltipBg,borderColor:i.border,textStyle:{color:i.fg,fontSize:11}},legend:{top:2,left:8,itemWidth:12,itemHeight:3,textStyle:{color:i.muted,fontSize:10.5}},grid:{left:44,right:42,top:28,bottom:22},xAxis:{type:"category",data:s.map(r=>r.period),axisLine:{lineStyle:{color:i.border}},axisLabel:{color:i.muted,fontSize:10.5}},yAxis:[{type:"value",splitNumber:3,splitLine:{lineStyle:{color:i.grid}},axisLabel:{color:i.muted,fontSize:10}},{type:"value",splitNumber:3,splitLine:{show:!1},axisLabel:{color:i.muted,fontSize:10}}],series:[{name:"RankIC",type:"bar",barMaxWidth:24,data:s.map(r=>r.ic_mean),itemStyle:{color:r=>Number(r.value)>=0?i.upAlpha:i.downAlpha,borderRadius:[3,3,0,0]}},{name:"ICIR",type:"line",yAxisIndex:1,data:s.map(r=>r.icir),lineStyle:{width:1.8,color:i.accent}}]}}function pa(e,u,l){if(!e||!e.ic_series||!e.ic_series.dates)return{};let s=rt(u,l);return{tooltip:{trigger:"axis",backgroundColor:s.tooltipBg,borderColor:s.border,textStyle:{color:s.fg,fontSize:11}},legend:{top:2,left:8,itemWidth:12,itemHeight:3,textStyle:{color:s.muted,fontSize:10.5}},grid:{left:42,right:42,top:28,bottom:22},xAxis:{type:"category",data:e.ic_series.dates,axisLine:{lineStyle:{color:s.border}},axisLabel:{color:s.muted,fontSize:10}},yAxis:[{type:"value",splitNumber:3,splitLine:{lineStyle:{color:s.grid}},axisLabel:{color:s.muted,fontSize:10}},{type:"value",splitNumber:3,splitLine:{show:!1},axisLabel:{color:s.muted,fontSize:10}}],series:[{name:d("Daily IC","\u65E5IC"),type:"bar",data:e.ic_series.ic,itemStyle:{color:i=>Number(i.value)>=0?s.upAlpha:s.downAlpha}},{name:d("20D MA","20\u65E5\u5747\u503C"),type:"line",data:e.ic_series.ma20,showSymbol:!1,lineStyle:{width:1.4,color:s.accent}},{name:d("Cum IC","\u7D2F\u8BA1IC"),type:"line",yAxisIndex:1,data:e.ic_series.cum,showSymbol:!1,lineStyle:{width:1.7,color:"#f59e0b"}}]}}function ma(e,u,l){let s=e&&e.factor_hist;if(!s||!s.bins||!s.bins.length)return{};let i=rt(u,l);return{tooltip:{trigger:"axis",backgroundColor:i.tooltipBg,borderColor:i.border,textStyle:{color:i.fg,fontSize:11}},grid:{left:38,right:14,top:18,bottom:24},xAxis:{type:"category",data:s.bins,axisLine:{lineStyle:{color:i.border}},axisLabel:{color:i.muted,fontSize:10}},yAxis:{type:"value",splitNumber:3,splitLine:{lineStyle:{color:i.grid}},axisLabel:{color:i.muted,fontSize:10}},series:[{name:d("Symbols","\u6807\u7684\u6570"),type:"bar",data:s.counts,itemStyle:{color:i.accent,borderRadius:[2,2,0,0]}}]}}function va(e,u,l){if(!e||!e.names||!e.names.length)return{};let s=rt(u,l);return{tooltip:{backgroundColor:s.tooltipBg,borderColor:s.border,textStyle:{color:s.fg,fontSize:11},formatter:i=>`${e.names[i.value[0]]} \xD7 ${e.names[i.value[1]]}: <b>${i.value[2]}</b>`},grid:{left:96,right:44,top:14,bottom:68},xAxis:{type:"category",data:e.names,axisLabel:{rotate:32,fontSize:10,color:s.muted}},yAxis:{type:"category",data:e.names,axisLabel:{fontSize:10,color:s.muted}},visualMap:{min:-1,max:1,right:4,top:"center",textStyle:{color:s.muted,fontSize:10},inRange:{color:[s.down,u?"#1e293b":"#f8fafc",s.up]}},series:[{type:"heatmap",data:e.matrix,label:{show:!0,fontSize:10,color:s.fg}}]}}var Da='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="M8 1.8l1.35 3.65L13 6.8l-3.65 1.35L8 11.8l-1.35-3.65L3 6.8l3.65-1.35L8 1.8z"/><path d="M12.7 11.2l.55 1.5 1.5.55-1.5.55-.55 1.5-.55-1.5-1.5-.55 1.5-.55.55-1.5z"/></svg>',fa={name:"WorkbenchView",components:{O2Echarts:Yt,SymbolPicker:Xe,TradeKlineReplay:sa,QuantStatsSyncedChart:na},props:{dark:{type:Boolean,default:!1},colorScheme:{type:String,default:"cn"},watchlist:{type:Array,default:()=>[]},showRunsRail:{type:Boolean,default:!0},showRightRail:{type:Boolean,default:!0},showBottomDock:{type:Boolean,default:!0},leftWidth:{type:Number,default:236},rightWidth:{type:Number,default:316},dockHeight:{type:Number,default:210},btForm:{type:Object,required:!0},btJobs:{type:Array,default:()=>[]},activeBtJob:{type:Object,default:null},activeSweepJob:{type:Object,default:null},compareIds:{type:Array,default:()=>[]},compareRuns:{type:Array,default:()=>[]},pinnedJobIds:{type:Array,default:()=>[]},customJobTitles:{type:Object,default:()=>({})},allFactors:{type:Array,default:()=>[]},vectorbtTemplates:{type:Array,default:()=>[]},universeOptions:{type:Array,default:()=>[]},isBtRunning:{type:Boolean,default:!1},isSweepRunning:{type:Boolean,default:!1}},emits:["update:leftWidth","update:rightWidth","update:dockHeight","select-job","delete-job","toggle-compare","clear-compare","toggle-pin-job","rename-job","restore-job-params","set-quick-date","apply-preset","run-backtest","run-sweep","apply-sweep-cell","export-report","ask-ai"],setup(e,{emit:u}){let l=m("all"),s=m("time"),i=m(""),r=m(""),f=m(""),R=m("config"),g=m("equity"),k=m("trades"),$=m("all"),C=m(!1),z=m("ALL"),S=m(null),p=m("sharpe"),W=m(!1),q=m(null),Z=m(null),O=m(null),j=m(""),L=m(null),y=m(!1),F=pt({xMin:4,xMax:28,xStep:4,yMin:20,yMax:120,yStep:20,xLabel:"\u5FEB\u7EBF",yLabel:"\u6162\u7EBF"});function I(n){let o=ie[n]||ie.dual_ma;F.xLabel=st.value&&o.xLabel_en||o.xLabel,F.xMin=o.xMin,F.xMax=o.xMax,F.xStep=o.xStep,F.yLabel=st.value&&o.yLabel_en||o.yLabel,F.yMin=o.yMin,F.yMax=o.yMax,F.yStep=o.yStep}I(e.btForm.strategy),lt(()=>Ft.lang,()=>I(e.btForm.strategy)),lt(()=>e.btForm.strategy,n=>{I(n),n==="custom_code"&&(W.value=!0)});let P=_(()=>e.activeBtJob&&e.activeBtJob.result&&e.activeBtJob.result.ok?e.activeBtJob.result:null),x=_(()=>e.activeSweepJob&&e.activeSweepJob.result&&e.activeSweepJob.result.ok?e.activeSweepJob.result:null),E=_(()=>e.btForm.engine==="vectorbt"&&e.btForm.strategy!=="etf_momentum_rotation"),H=_(()=>e.btForm.engine==="vectorbt"&&!["factor_timing","custom_code"].includes(e.btForm.strategy)),K=_(()=>Ie(e.activeBtJob)),c=_(()=>Oe(e.btForm,e.activeBtJob)),G=_(()=>{let n=e.activeBtJob&&e.activeBtJob.params;return n?n.engine==="qlib"?d("Multi-Factor","\u591A\u56E0\u5B50"):n.strategy==="custom_python"?d("Custom","\u81EA\u5B9A\u4E49"):n.strategy==="etf_momentum_rotation"?d("Rotation","\u8F6E\u52A8"):d("Timing","\u62E9\u65F6"):""}),M=_(()=>{let n=[],o=P.value,w=e.activeBtJob,A=String(w&&e.customJobTitles[w.id]||o&&o.meta&&o.meta.strategy_label||w&&w.title||"");o&&o.series&&o.series.dates&&o.series.dates.length>=2&&n.push({kind:"date",text:`${o.series.dates[0]} \u2192 ${o.series.dates[o.series.dates.length-1]}`});let B=K.value||"";if(B)for(let Q of B.split(" \xB7 ")){let nt=Q.trim();if(!nt||A.includes(nt))continue;let X=/bps$/i.test(nt),at=X?nt.replace(/佣金\s*([0-9.]+)\s*\/\s*滑点\s*([0-9.]+)\s*bps/,(Pt,_t,bt)=>d(`Cost ${_t}/${bt} bps`,`\u4F63\u91D1 ${_t} / \u6ED1\u70B9 ${bt} bps`)):nt;n.push({kind:X?"cost":"param",text:at})}return n}),ot=_(()=>{let n=i.value.trim().toLowerCase(),o=new Set(e.pinnedJobIds||[]);return(e.btJobs||[]).filter(A=>l.value!=="all"&&!(A.engine||"").toLowerCase().includes(l.value)?!1:n?(e.customJobTitles[A.id]||A.title||"").toLowerCase().includes(n):!0).sort((A,B)=>{let Q=o.has(A.id)?1:0,nt=o.has(B.id)?1:0;if(Q!==nt)return nt-Q;if(s.value==="sharpe"){let X=A.summary&&A.summary.sharpe!=null?Number(A.summary.sharpe):-999;return(B.summary&&B.summary.sharpe!=null?Number(B.summary.sharpe):-999)-X}if(s.value==="return"){let X=A.summary&&A.summary.total_return!=null?Number(A.summary.total_return):-9999;return(B.summary&&B.summary.total_return!=null?Number(B.summary.total_return):-9999)-X}return(B.created_at||0)-(A.created_at||0)})}),J=_(()=>{let n=P.value;if(!n)return[];if(n.kline_replay&&n.kline_replay.symbol)return[{symbol:n.kline_replay.symbol,name:n.kline_replay.name||n.kline_replay.symbol}];let o=new Map;for(let w of n.trades||[])w.symbol&&!o.has(w.symbol)&&o.set(w.symbol,w.name||w.symbol);for(let w of n.latest_holdings||[])w.symbol&&!o.has(w.symbol)&&o.set(w.symbol,w.name||w.symbol);return[...o.entries()].slice(0,40).map(([w,A])=>({symbol:w,name:A}))}),tt=_(()=>{let n=P.value;return n?n.kline_replay&&(!j.value||j.value===n.kline_replay.symbol)?n.kline_replay:L.value:null});function ft(n){return n.endsWith(".SH")?"1."+n.slice(0,-3):n.endsWith(".SZ")?"0."+n.slice(0,-3):n.endsWith(".HK")?"116."+n.slice(0,-3).padStart(5,"0"):n}function yt(n,o,w,A){if(!n.length)return null;let B=2/(o+1),Q=n[0].close,nt=n.map((X,at)=>(Q=at===0?X.close:X.close*B+Q*(1-B),{time:X.time,value:Number(Q.toFixed(4))}));return{name:A,color:w,data:nt}}async function et(n,o=null){if(!n||!P.value)return;let w=P.value;if(j.value=n,w.kline_replay&&w.kline_replay.symbol===n){L.value=null,o&&(O.value={...o,_ts:Date.now()});return}y.value=!0;try{let A=w.series&&w.series.dates||[],B=A[0]||"",Q=A[A.length-1]||"",nt=w.meta&&w.meta.interval||"1d",X=await ct(`/api/quant/bars?symbol=${encodeURIComponent(n)}&start=${encodeURIComponent(B)}&end=${encodeURIComponent(Q)}&interval=${encodeURIComponent(nt)}`),at=X&&X.ok&&Array.isArray(X.bars)?X.bars:null,Pt=X&&X.name||n,_t=X&&X.overlays||[];if(!at){let bt=await ct(`/api/market/kline?secid=${encodeURIComponent(ft(n))}&interval=1d&limit=800`),ut=bt&&(bt.bars||bt.klines)||[];Array.isArray(ut)&&ut.length&&(Pt=bt.name||n,at=ut.map(Y=>({time:String(Y.time||Y.date||"").slice(0,10),open:Number(Y.open),high:Number(Y.high),low:Number(Y.low),close:Number(Y.close),volume:Number(Y.volume||0)})).filter(Y=>Y.time&&(!B||Y.time>=B)&&(!Q||Y.time<=Q)),_t=[yt(at,20,"#3b82f6","EMA20"),yt(at,60,"#f59e0b","EMA60")].filter(Boolean))}if(at&&at.length){let bt=(w.trades||[]).filter(Y=>Y.symbol===n),ut=[];for(let Y of bt)if(Y.entry_date&&ut.push({time:Y.entry_date,position:"belowBar",shape:"arrowUp",text:`B ${Y.entry_price}`}),Y.exit_date&&Y.status!=="Open"){let Et=Number(Y.return_pct||0);ut.push({time:Y.exit_date,position:"aboveBar",shape:"arrowDown",text:`S ${Et>=0?"+":""}${Et.toFixed(1)}%`})}ut.sort((Y,Et)=>Y.time.localeCompare(Et.time)),L.value={symbol:n,name:Pt,bars:at,overlays:_t,markers:ut,subpane:null},o&&(O.value={...o,_ts:Date.now()})}}finally{y.value=!1}}lt(P,n=>{if(S.value=null,L.value=null,j.value=n&&n.kline_replay?n.kline_replay.symbol:"",n&&n.feature_importance&&n.feature_importance.length&&k.value==="trades"&&!(n.trades&&n.trades.length)&&(k.value="importance"),g.value==="kline"&&n&&!n.kline_replay){let o=J.value[0];o?et(o.symbol):g.value="equity"}}),lt(()=>e.activeSweepJob,n=>{n&&(n.status==="running"||n.status==="done")&&(g.value="sweep")});function dt(n){if(g.value=n,n==="kline"&&P.value&&!P.value.kline_replay&&!L.value){let o=J.value[0];o&&et(o.symbol)}}function Vt(n){!n||!n.symbol||(g.value="kline",et(n.symbol,n))}function At(n){!n||!n.start||(g.value="equity",S.value={start:n.start,end:n.recovery,_ts:Date.now()})}function Tt(n){e.btForm.engine=n,n==="qlib"?(e.btForm.strategy="qlib_multifactor",["hs300","zz500","us_stocks","hk_stocks","all_cn_stocks"].includes(e.btForm.universe)||(e.btForm.universe="hs300"),W.value=!1):e.btForm.strategy==="qlib_multifactor"&&(e.btForm.strategy="dual_ma")}function Qt(n){e.btForm.strategy=n,e.btForm.engine=n==="qlib_multifactor"?"qlib":"vectorbt",n==="custom_code"&&(W.value=!0)}function V(n){if(!n)return;let o=String(n.secid||"");o.startsWith("1.")&&/^\d+$/.test(o.slice(2))?e.btForm.symbol=o.slice(2)+".SH":o.startsWith("0.")&&/^\d+$/.test(o.slice(2))?e.btForm.symbol=o.slice(2)+".SZ":o.startsWith("116.")&&/^\d+$/.test(o.slice(4))?e.btForm.symbol=String(parseInt(o.slice(4),10)).padStart(4,"0")+".HK":e.btForm.symbol=n.symbol||o}let Bt=_(()=>Math.max(1,String(e.btForm.sp.code||"").split(`
`).length));function it(n){if((n.ctrlKey||n.metaKey)&&n.key==="Enter"){n.preventDefault(),u("run-backtest");return}if(n.key==="Tab"){n.preventDefault();let o=n.target,w=o.selectionStart,A=o.selectionEnd,B=e.btForm.sp.code||"";e.btForm.sp.code=B.slice(0,w)+"    "+B.slice(A),requestAnimationFrame(()=>{o.selectionStart=o.selectionEnd=w+4})}}function gt(n){Z.value&&(Z.value.scrollTop=n.target.scrollTop)}function It(n){let o=q.value,w=e.btForm.sp.code||"";if(!o){e.btForm.sp.code=w+`
`+n;return}let A=o.selectionStart??w.length,B=o.selectionEnd??w.length;e.btForm.sp.code=w.slice(0,A)+n+w.slice(B),requestAnimationFrame(()=>{o.focus(),o.selectionStart=o.selectionEnd=A+n.length})}function Ot(){let n=(o,w,A)=>{let B=[],Q=Math.max(1,Number(A)||1),nt=Number(o)||1,X=Math.max(nt+Q,Number(w)||nt+Q*4);for(let at=nt;at<=X&&B.length<12;at+=Q)B.push(Math.round(at));return B};u("run-sweep",{x_vals:n(F.xMin,F.xMax,F.xStep),y_vals:n(F.yMin,F.yMax,F.yStep)})}function Dt(n){n.preventDefault();let o=n.clientX,w=e.leftWidth,A=Q=>u("update:leftWidth",Math.max(190,Math.min(350,w+(Q.clientX-o)))),B=()=>{window.removeEventListener("pointermove",A),window.removeEventListener("pointerup",B)};window.addEventListener("pointermove",A),window.addEventListener("pointerup",B)}function Xt(n){n.preventDefault();let o=n.clientX,w=e.rightWidth,A=Q=>u("update:rightWidth",Math.max(276,Math.min(440,w+(o-Q.clientX)))),B=()=>{window.removeEventListener("pointermove",A),window.removeEventListener("pointerup",B)};window.addEventListener("pointermove",A),window.addEventListener("pointerup",B)}function xt(n){n.preventDefault();let o=n.clientY,w=e.dockHeight,A=Q=>u("update:dockHeight",Math.max(130,Math.min(460,w+(o-Q.clientY)))),B=()=>{window.removeEventListener("pointermove",A),window.removeEventListener("pointerup",B)};window.addEventListener("pointermove",A),window.addEventListener("pointerup",B)}function Ct(n){r.value=n.id,f.value=e.customJobTitles[n.id]||n.title||""}function kt(n){if(r.value!==n.id)return;let o=f.value.trim();u("rename-job",{id:n.id,title:o}),r.value=""}let wt=_(()=>{let n=[...P.value&&P.value.trades||[]].reverse();return $.value==="win"?n.filter(o=>Number(o.return_pct)>0):$.value==="loss"?n.filter(o=>Number(o.return_pct)<=0):n}),vt=_(()=>e.activeBtJob?[e.activeBtJob,...e.compareRuns||[]]:[]),Nt=_(()=>Ne(vt.value)),jt=_(()=>ia(P.value,e.dark,e.colorScheme)),ht=_(()=>la(P.value,e.dark,e.colorScheme)),Zt=_(()=>oa(P.value,e.dark,e.colorScheme)),te=_(()=>ra(P.value,e.dark,e.colorScheme)),ee=_(()=>ca(x.value,p.value,e.dark,e.colorScheme));function Wt(n){if(n==null)return{};let o=Math.min(.28,Math.abs(Number(n))/18+.04).toFixed(2),w=Number(n)>=0;return e.colorScheme==="intl"?{background:w?`rgba(15,157,88,${o})`:`rgba(217,45,32,${o})`}:{background:w?`rgba(217,45,32,${o})`:`rgba(15,157,88,${o})`}}return{ICONS:Ht,STRATEGY_PRESETS:ge,QUICK_SYMBOLS:xe,BENCHMARK_OPTIONS:ke,INTERVAL_OPTIONS:we,FACTOR_SETS:Le,CODE_SNIPPETS:ye,runsFilter:l,runsSort:s,runsQuery:i,editingJobId:r,editingTitle:f,displayJobs:ot,rightRailMode:R,mainView:g,dockTab:k,tradeFilter:$,equityLogScale:C,equityRange:z,equityFocusRange:S,sweepMetric:p,sweepCfg:F,showCodePane:W,codeAreaRef:q,codeGutterRef:Z,codeLineCount:Bt,focusedTrade:O,selectedKlineSymbol:j,klineSymbolOptions:J,activeReplay:tt,klineLoading:y,btResult:P,sweepResult:x,isSingleAssetStrategy:E,canSweep:H,jobSnapshotText:K,jobEngineTag:G,jobMetaChips:M,isFormDirty:c,L:d,isEn:st,SPARKLE_ICO:Da,filteredTrades:wt,allComparedJobs:vt,compareDiffRows:Nt,rollingChartOpt:jt,retHistOpt:ht,industryExposureOpt:Zt,importanceChartOpt:te,sweepHeatmapOpt:ee,onSwitchMainView:dt,loadSymbolReplay:et,onClickTradeRow:Vt,onClickDrawdownRow:At,selectEngine:Tt,onStrategyChange:Qt,onPickSymbol:V,onCodeKeydown:it,onCodeScroll:gt,insertCodeSnippet:It,triggerSweep:Ot,startResizeLeft:Dt,startResizeRight:Xt,startResizeDock:xt,startEditJobTitle:Ct,commitEditJobTitle:kt,monthlyCellStyle:Wt,fmtSigned:Kt,clsVal:Ut}},template:`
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
              <input v-if="j.status === 'done'" type="checkbox" class="bt-chk"
                     :checked="compareIds.includes(j.id)"
                     @click.stop="$emit('toggle-compare', j)" />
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
            <button v-if="isFormDirty" type="button" class="bt-th-btn is-warn" @click="$emit('restore-job-params', activeBtJob)">
              <span class="bt-th-btn-ico" v-html="ICONS.restore"></span>
              <span>{{ L('Restore Params', '\u56DE\u586B\u53C2\u6570') }}</span>
            </button>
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
              <a-select :value="selectedKlineSymbol || klineSymbolOptions[0].symbol" size="small" show-search style="width:168px"
                        @change="(s) => loadSymbolReplay(s)">
                <a-select-option v-for="so in klineSymbolOptions" :key="so.symbol" :value="so.symbol">
                  {{ so.name }} \xB7 {{ so.symbol }}
                </a-select-option>
              </a-select>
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

      <!-- Bottom Dock -->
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

            <div v-if="btResult && dockTab === 'trades'" class="bt-canvas-tools">
              <div class="bt-seg">
                <button type="button" :class="['bt-seg-btn', tradeFilter === 'all' ? 'on' : '']" @click="tradeFilter = 'all'">{{ L('All', '\u5168\u90E8') }}</button>
                <button type="button" :class="['bt-seg-btn', tradeFilter === 'win' ? 'on' : '']" @click="tradeFilter = 'win'">{{ L('Win', '\u76C8\u5229') }}</button>
                <button type="button" :class="['bt-seg-btn', tradeFilter === 'loss' ? 'on' : '']" @click="tradeFilter = 'loss'">{{ L('Loss', '\u4E8F\u635F') }}</button>
              </div>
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
    </section>

    <!-- Right Inspector: Strategy Config & Metrics -->
    <template v-if="showRightRail">
      <div class="bt-split-v" @pointerdown="startResizeRight"></div>
      <aside class="bt-rail-right" :style="{ width: rightWidth + 'px' }">
        <div class="bt-pane-head bt-pane-head-tabs">
          <div class="bt-underline-tabs bt-underline-tabs-full" role="tablist">
            <button type="button" :class="['bt-u-tab', rightRailMode === 'config' ? 'on' : '']" @click="rightRailMode = 'config'">{{ L('Parameters', '\u53C2\u6570\u914D\u7F6E') }}</button>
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
                  <a-select :value="btForm.strategy" size="small" style="width:168px" @change="onStrategyChange">
                    <a-select-option v-for="t in vectorbtTemplates" :key="t.id" :value="t.id">{{ t.name }}</a-select-option>
                  </a-select>
                </div>
              </div>

              <div v-if="btForm.engine === 'vectorbt'" class="bt-form-row">
                <span class="bt-row-lbl">{{ L('Interval', 'K\u7EBF\u5468\u671F') }}</span>
                <div class="bt-row-ctrl">
                  <a-select v-model:value="btForm.interval" size="small" style="width:168px">
                    <a-select-option v-for="iv in INTERVAL_OPTIONS" :key="iv.value" :value="iv.value">{{ isEn ? (iv.label_en || iv.label) : iv.label }}</a-select-option>
                  </a-select>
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
                  <a-select v-model:value="btForm.universe" size="small" style="width:168px">
                    <a-select-option v-for="u in universeOptions" :key="u.value" :value="u.value">{{ u.label }}</a-select-option>
                  </a-select>
                </div>
              </div>

              <!-- Strategy-Specific Rows -->
              <template v-if="btForm.strategy === 'dual_ma'">
                <div class="bt-form-row"><span class="bt-row-lbl">\u5FEB\u7EBF\u5468\u671F</span><div class="bt-row-ctrl"><a-input-number v-model:value="btForm.sp.fast" :min="2" :max="120" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u6162\u7EBF\u5468\u671F</span><div class="bt-row-ctrl"><a-input-number v-model:value="btForm.sp.slow" :min="5" :max="250" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u6307\u6570\u5747\u7EBF EMA</span><div class="bt-row-ctrl"><aui-switch v-model:checked="btForm.sp.ema" size="small" /></div></div>
              </template>

              <template v-else-if="btForm.strategy === 'macd_trend'">
                <div class="bt-form-row"><span class="bt-row-lbl">\u5FEB\u7EBF\u5468\u671F</span><div class="bt-row-ctrl"><a-input-number v-model:value="btForm.sp.fast" :min="4" :max="50" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u6162\u7EBF\u5468\u671F</span><div class="bt-row-ctrl"><a-input-number v-model:value="btForm.sp.slow" :min="10" :max="100" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u4FE1\u53F7\u5468\u671F</span><div class="bt-row-ctrl"><a-input-number v-model:value="btForm.sp.signal" :min="3" :max="30" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u957F\u671F\u8FC7\u6EE4\u5747\u7EBF</span><div class="bt-row-ctrl"><a-input-number v-model:value="btForm.sp.ma_filter" :min="0" :max="250" size="small" style="width:92px" /></div></div>
              </template>

              <template v-else-if="btForm.strategy === 'rsi_boll_reversion'">
                <div class="bt-form-row"><span class="bt-row-lbl">RSI \u5468\u671F</span><div class="bt-row-ctrl"><a-input-number v-model:value="btForm.sp.rsi_window" :min="4" :max="30" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u5E03\u6797\u5468\u671F</span><div class="bt-row-ctrl"><a-input-number v-model:value="btForm.sp.boll_window" :min="10" :max="60" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u8D85\u5356\u9608\u503C</span><div class="bt-row-ctrl"><a-input-number v-model:value="btForm.sp.rsi_low" :min="10" :max="50" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u8D85\u4E70\u9608\u503C</span><div class="bt-row-ctrl"><a-input-number v-model:value="btForm.sp.rsi_high" :min="50" :max="90" size="small" style="width:92px" /></div></div>
              </template>

              <template v-else-if="btForm.strategy === 'turtle_breakout'">
                <div class="bt-form-row"><span class="bt-row-lbl">\u7A81\u7834\u5468\u671F</span><div class="bt-row-ctrl"><a-input-number v-model:value="btForm.sp.entry_window" :min="5" :max="120" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u79BB\u573A\u5468\u671F</span><div class="bt-row-ctrl"><a-input-number v-model:value="btForm.sp.exit_window" :min="3" :max="60" size="small" style="width:92px" /></div></div>
              </template>

              <template v-else-if="btForm.strategy === 'etf_momentum_rotation'">
                <div class="bt-form-row"><span class="bt-row-lbl">\u52A8\u91CF\u56DE\u770B</span><div class="bt-row-ctrl"><a-input-number v-model:value="btForm.sp.lookback" :min="5" :max="120" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u8C03\u4ED3\u95F4\u9694</span><div class="bt-row-ctrl"><a-input-number v-model:value="btForm.sp.rebalance_days" :min="1" :max="60" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u6301\u4ED3\u6570\u91CF</span><div class="bt-row-ctrl"><a-input-number v-model:value="btForm.sp.top_k" :min="1" :max="15" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u7A7A\u4ED3\u907F\u9669</span><div class="bt-row-ctrl"><aui-switch v-model:checked="btForm.sp.abs_momentum_filter" size="small" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u98CE\u9669\u8C03\u6574\u52A8\u91CF</span><div class="bt-row-ctrl"><aui-switch v-model:checked="btForm.sp.risk_adjusted" size="small" /></div></div>
              </template>

              <template v-else-if="btForm.strategy === 'factor_timing'">
                <div class="bt-form-row">
                  <span class="bt-row-lbl">\u4FE1\u53F7\u56E0\u5B50</span>
                  <div class="bt-row-ctrl">
                    <a-select v-model:value="btForm.sp.factor_id" size="small" show-search style="width:168px">
                      <a-select-option v-for="f in allFactors" :key="f.id" :value="f.id">{{ f.name }}</a-select-option>
                    </a-select>
                  </div>
                </div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u5206\u4F4D\u7A97\u53E3</span><div class="bt-row-ctrl"><a-input-number v-model:value="btForm.sp.pct_window" :min="20" :max="500" :step="10" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u4E70\u5165\u5206\u4F4D</span><div class="bt-row-ctrl"><a-input-number v-model:value="btForm.sp.buy_quantile" :min="0.05" :max="0.98" :step="0.05" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u5356\u51FA\u5206\u4F4D</span><div class="bt-row-ctrl"><a-input-number v-model:value="btForm.sp.sell_quantile" :min="0.02" :max="0.95" :step="0.05" size="small" style="width:92px" /></div></div>
              </template>

              <template v-else-if="btForm.strategy === 'custom_code'">
                <div class="bt-form-row">
                  <span class="bt-row-lbl">\u7B56\u7565\u540D\u79F0</span>
                  <div class="bt-row-ctrl"><a-input v-model:value="btForm.sp.code_name" size="small" style="width:160px" /></div>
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
                    <a-select v-model:value="btForm.sp.model_type" size="small" style="width:160px">
                      <a-select-option value="lightgbm">LightGBM</a-select-option>
                      <a-select-option value="linear_ic">RankIC \u52A0\u6743</a-select-option>
                    </a-select>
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
                    <a-select v-model:value="btForm.sp.factor_set" size="small" style="width:160px">
                      <a-select-option v-for="fs in FACTOR_SETS" :key="fs.id" :value="fs.id">{{ isEn ? (fs.label_en || fs.label) : fs.label }}</a-select-option>
                    </a-select>
                  </div>
                </div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u6301\u4ED3\u6570\u91CF</span><div class="bt-row-ctrl"><a-input-number v-model:value="btForm.sp.topk" :min="3" :max="50" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u5355\u6B21\u8F6E\u6362</span><div class="bt-row-ctrl"><a-input-number v-model:value="btForm.sp.n_drop" :min="1" :max="20" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u8C03\u4ED3\u95F4\u9694</span><div class="bt-row-ctrl"><a-input-number v-model:value="btForm.sp.rebalance_days" :min="1" :max="30" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u9884\u6D4B\u5468\u671F</span><div class="bt-row-ctrl"><a-input-number v-model:value="btForm.sp.label_horizon" :min="1" :max="20" size="small" style="width:92px" /></div></div>
                <div class="bt-form-row"><span class="bt-row-lbl">\u8BAD\u7EC3\u96C6\u6BD4\u4F8B</span><div class="bt-row-ctrl"><a-input-number v-model:value="btForm.sp.train_ratio" :min="0.35" :max="0.75" :step="0.05" size="small" style="width:92px" /></div></div>
              </template>
            </div>
          </div>

          <div class="bt-inspector-sec">
            <div class="bt-sec-label"><span>\u4EA4\u6613\u6210\u672C</span></div>
            <div class="bt-inset-group">
              <div class="bt-form-row"><span class="bt-row-lbl">\u521D\u59CB\u8D44\u91D1</span><div class="bt-row-ctrl"><a-input-number v-model:value="btForm.init_cash" :min="10000" :step="100000" size="small" style="width:126px" /></div></div>
              <div class="bt-form-row">
                <span class="bt-row-lbl">\u4E1A\u7EE9\u57FA\u51C6</span>
                <div class="bt-row-ctrl">
                  <a-select v-model:value="btForm.benchmark" size="small" style="width:126px">
                    <a-select-option v-for="bm in BENCHMARK_OPTIONS" :key="bm.value" :value="bm.value">{{ isEn ? (bm.label_en || bm.label) : bm.label }}</a-select-option>
                    <a-select-option v-if="isSingleAssetStrategy" value="self">{{ L('Buy & Hold', '\u6807\u7684\u6301\u6709') }}</a-select-option>
                  </a-select>
                </div>
              </div>
              <div class="bt-form-row"><span class="bt-row-lbl">\u4F63\u91D1 bps</span><div class="bt-row-ctrl"><a-input-number v-model:value="btForm.fees_bps" :min="0" :max="50" :step="0.5" size="small" style="width:92px" /></div></div>
              <div v-if="btForm.engine === 'qlib'" class="bt-form-row"><span class="bt-row-lbl">\u5370\u82B1\u7A0E bps</span><div class="bt-row-ctrl"><a-input-number v-model:value="btForm.stamp_duty_bps" :min="0" :max="50" :step="0.5" size="small" style="width:92px" /></div></div>
              <div class="bt-form-row"><span class="bt-row-lbl">\u6ED1\u70B9 bps</span><div class="bt-row-ctrl"><a-input-number v-model:value="btForm.slippage_bps" :min="0" :max="50" :step="1" size="small" style="width:92px" /></div></div>
            </div>
          </div>

          <div v-if="isSingleAssetStrategy" class="bt-inspector-sec">
            <div class="bt-sec-label"><span>\u98CE\u63A7\u9608\u503C</span></div>
            <div class="bt-inset-group">
              <div class="bt-form-row"><span class="bt-row-lbl">\u6B62\u635F %</span><div class="bt-row-ctrl"><a-input-number v-model:value="btForm.stop_loss_pct" :min="0" :max="50" size="small" style="width:92px" /></div></div>
              <div class="bt-form-row"><span class="bt-row-lbl">\u6B62\u76C8 %</span><div class="bt-row-ctrl"><a-input-number v-model:value="btForm.take_profit_pct" :min="0" :max="200" size="small" style="width:92px" /></div></div>
            </div>
          </div>
        </div>

        <!-- Tab 2: Clean Key-Value Performance Metrics -->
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
  `};var ha={name:"FactorLabView",components:{O2Echarts:Yt},props:{dark:{type:Boolean,default:!1},colorScheme:{type:String,default:"cn"},leftWidthPct:{type:Number,default:44},allFactors:{type:Array,default:()=>[]},leaderboardMap:{type:Object,default:()=>({})},universeOptions:{type:Array,default:()=>[]},evalForm:{type:Object,required:!0},selectedFactorId:{type:String,default:""},useCustomExpr:{type:Boolean,default:!1},customFactorExpr:{type:String,default:""},factorBasket:{type:Array,default:()=>[]},evalResult:{type:Object,default:null},activeBatchJob:{type:Object,default:null},activeEvalJob:{type:Object,default:null},isBatchRunning:{type:Boolean,default:!1},isEvalRunning:{type:Boolean,default:!1},corrModalOpen:{type:Boolean,default:!1},corrLoading:{type:Boolean,default:!1},corrResult:{type:Object,default:null}},emits:["update:leftWidthPct","update:selectedFactorId","update:useCustomExpr","update:customFactorExpr","update:corrModalOpen","select-factor","run-eval","run-batch","save-custom-factor","delete-custom-factor","toggle-basket","clear-basket","open-corr","send-basket-qlib","send-factor-timing"],setup(e,{emit:u}){let l=m(null),s=m("ALL"),i=m(""),r=m("abs_icir"),f=m("desc"),R=m(5),g=m(""),k=m("series"),$=m("stocks"),C=m(null),z=_(()=>{let E=i.value.trim().toLowerCase(),H=(e.allFactors||[]).filter(G=>s.value!=="ALL"&&G.family!==s.value?!1:E?(G.id||"").toLowerCase().includes(E)||(G.name||"").toLowerCase().includes(E)||(G.formula||"").toLowerCase().includes(E):!0).map(G=>{let M=e.leaderboardMap[G.id]||null;return{...G,ic_1d:M?M.ic_1d:null,ic_mean:M?M.ic_mean:null,icir:M?M.icir:null,abs_icir:M?Math.abs(M.icir||0):-1,ic_win_rate:M?M.ic_win_rate:null,ls_spread_bps:M?M.ls_spread_bps:null,turnover_pct:M?M.turnover_pct:null}}),K=r.value,c=f.value==="asc"?1:-1;return H.sort((G,M)=>{let ot=G[K]==null?-999999:Number(G[K]),J=M[K]==null?-999999:Number(M[K]);return ot===J?String(G.id).localeCompare(String(M.id)):(ot-J)*c}),H});function S(E){r.value===E?f.value=f.value==="desc"?"asc":"desc":(r.value=E,f.value="desc")}let p=_(()=>e.useCustomExpr?{id:"custom",name:g.value.trim()||d("Custom Expression","\u81EA\u5B9A\u4E49\u8868\u8FBE\u5F0F"),formula:e.customFactorExpr}:(e.allFactors||[]).find(E=>E.id===e.selectedFactorId)||null),W=_(()=>{let E=e.evalResult&&e.evalResult.summary||[];if(!E.length)return null;let H=E.find(c=>c.period==="5D")||E[0];return{ic1d:(E.find(c=>c.period==="1D")||H).ic_mean,ic5d:H.ic_mean,icir:H.icir,winRate:H.ic_win_rate,spreadBps:H.ls_spread_bps,turnover:H.top_turnover_pct}});function q(E){let H=e.customFactorExpr||"",K=C.value;if(u("update:useCustomExpr",!0),!K){u("update:customFactorExpr",H?`${H} ${E}`:E);return}let c=K.selectionStart??H.length,G=K.selectionEnd??H.length,M=H.slice(0,c)+E+H.slice(G);u("update:customFactorExpr",M),requestAnimationFrame(()=>{K.focus(),K.selectionStart=K.selectionEnd=c+E.length})}function Z(E){g.value=E.name,u("update:useCustomExpr",!0),u("update:customFactorExpr",E.expr)}function O(){let E=(e.customFactorExpr||"").trim();E&&(u("save-custom-factor",{name:g.value.trim()||E.slice(0,20),expr:E}),g.value="")}function j(E){E.preventDefault();let H=l.value;if(!H)return;let K=H.getBoundingClientRect(),c=M=>{let ot=(M.clientX-K.left)/Math.max(1,K.width)*100;u("update:leftWidthPct",Math.max(32,Math.min(62,Math.round(ot*10)/10)))},G=()=>{window.removeEventListener("pointermove",c),window.removeEventListener("pointerup",G)};window.addEventListener("pointermove",c),window.addEventListener("pointerup",G)}let L=_(()=>da(e.evalResult,e.dark,e.colorScheme)),y=_(()=>ba(e.evalResult,e.dark,e.colorScheme)),F=_(()=>ua(e.evalResult,e.dark,e.colorScheme)),I=_(()=>pa(e.evalResult,e.dark,e.colorScheme)),P=_(()=>ma(e.evalResult,e.dark,e.colorScheme)),x=_(()=>va(e.corrResult,e.dark,e.colorScheme));return{FACTOR_FAMILIES:Fe,FORMULA_OPS:Re,FORMULA_FIELDS:Ce,FORMULA_EXAMPLES:Ee,containerRef:l,formulaRef:C,factorFamily:s,factorSearch:i,factorSortKey:r,factorSortDir:f,batchHorizon:R,newCustomName:g,icPanelTab:k,crossPanelTab:$,sortedRows:z,activeFactorMeta:p,primarySummary:W,quantileNavOpt:L,quantileBarOpt:y,icDecayOpt:F,icSeriesOpt:I,factorHistOpt:P,corrHeatmapOpt:x,toggleSort:S,insertToken:q,applyExample:Z,handleSaveCustom:O,startSplitResize:j,fmtSigned:Kt,clsVal:Ut,L:d,isEn:st}},template:`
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
                <input type="checkbox" class="bt-chk"
                       :checked="factorBasket.includes(row.id)"
                       @change="$emit('toggle-basket', row.id)" />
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

      <!-- Docked Formula Studio -->
      <div class="bt-formula-studio">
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
            <a-select v-model:value="evalForm.universe" size="small" style="width:138px" @change="$emit('run-eval')">
              <a-select-option v-for="u in universeOptions" :key="u.value" :value="u.value">{{ u.label }}</a-select-option>
            </a-select>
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
  `};var ya={name:"WarehouseView",props:{envStatus:{type:Object,required:!0},storeSymbols:{type:Array,default:()=>[]},syncForm:{type:Object,required:!0},autoSync:{type:Object,default:()=>({enabled:!0,cn_time:"16:30",us_time:"06:30",last_cn_date:"",last_us_date:""})},isSyncRunning:{type:Boolean,default:!1},activeSyncJob:{type:Object,default:null},resumableSync:{type:Object,default:null}},emits:["toggle-scope","apply-sync-preset","import-watchlist","run-sync","run-incremental","save-auto-sync","stop-sync","refresh-symbols","pick-backtest-symbol"],setup(e){let u=m("ALL"),l=m(""),s=m(150);lt([u,l],()=>{s.value=150});let i=_(()=>{let $=1;for(let C of e.storeSymbols||[])(C.rows||0)>$&&($=C.rows);return $}),r=_(()=>{let $=l.value.trim().toLowerCase();return(e.storeSymbols||[]).filter(C=>u.value!=="ALL"&&C.market!==u.value?!1:$?(C.symbol||"").toLowerCase().includes($)||(C.name||"").toLowerCase().includes($)||(C.industry||"").toLowerCase().includes($):!0)}),f=_(()=>r.value.slice(0,s.value));function R(){s.value+=200}let g=_(()=>[{k:"ALL",l:d("All","\u5168\u90E8")},{k:"CN_STOCK",l:d("CN Stock","A\u80A1")},{k:"CN_ETF",l:d("CN ETF","A\u80A1ETF")},{k:"HK_STOCK",l:d("HK Stock","\u6E2F\u80A1")},{k:"US_STOCK",l:d("US Stock","\u7F8E\u80A1")},{k:"US_ETF",l:d("US ETF","\u7F8E\u80A1ETF")},{k:"GLOBAL",l:d("Global","\u5168\u7403")}]);function k($){return(st.value?ze[$]:$e[$])||$||"-"}return{CN_TIER_OPTIONS:_e,SYNC_PRESETS:Se,marketTabs:g,marketFilter:u,symbolSearch:l,displayLimit:s,maxBarsCount:i,filteredSymbols:r,visibleSymbols:f,loadMoreSymbols:R,marketText:k,L:d,isEn:st}},template:`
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
    </div>

    <div class="bt-ware-body">
      <!-- Left Inspector: Market Selection, Sync & Auto-Sync -->
      <div class="bt-ware-left">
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
                <input type="checkbox" class="bt-chk" v-model="syncForm.cnEnabled" @click.stop />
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
                <input type="checkbox" class="bt-chk" v-model="syncForm.hkEnabled" @click.stop />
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
                <input type="checkbox" class="bt-chk" v-model="syncForm.usEnabled" @click.stop />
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
                <input type="checkbox" class="bt-chk" v-model="syncForm.globalEnabled" @click.stop />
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
                <a-input-number v-model:value="syncForm.years" :min="0.5" :max="20" :step="1" size="small" style="width:62px" />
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
              <a-textarea v-model:value="syncForm.custom_symbols_text" :rows="2" size="small"
                          placeholder="TSLA, NVDA, 600519.SH, 0700.HK" />
            </div>

            <div class="bt-form-row" style="gap:6px">
              <button type="button" class="bt-primary-btn" style="flex:1" :disabled="isSyncRunning" @click="$emit('run-sync')">
                {{ isSyncRunning ? L('Syncing...', '\u540C\u6B65\u4E2D...') : L('Full / Gap Sync', '\u5168\u91CF/\u8865\u7F3A\u540C\u6B65') }}
              </button>
              <button v-if="!isSyncRunning" type="button" class="bt-ghost-btn" @click="$emit('run-incremental')">{{ L('Incremental', '\u589E\u91CF\u66F4\u65B0') }}</button>
              <button v-else type="button" class="bt-ghost-btn" @click="$emit('stop-sync')">{{ L('Pause', '\u6682\u505C') }}</button>
            </div>

            <div v-if="!isSyncRunning && resumableSync" class="bt-form-row">
              <span class="ft-mono bt-muted" style="font-size:11.5px">
                {{ L('Checkpoint', '\u65AD\u70B9\u8FDB\u5EA6') }} {{ resumableSync.done_symbols }} / {{ resumableSync.total_symbols }}
              </span>
              <button type="button" class="bt-text-btn" @click="$emit('run-sync', resumableSync)">{{ L('Resume Sync', '\u7EE7\u7EED\u540C\u6B65') }}</button>
            </div>

            <div v-if="activeSyncJob && isSyncRunning" class="bt-form-row col" style="gap:4px">
              <div style="display:flex;justify-content:space-between;font-size:11.5px" class="bt-muted">
                <span>{{ activeSyncJob.stage }}</span>
                <span class="ft-mono">{{ activeSyncJob.progress }}%</span>
              </div>
              <div class="bt-prog-track" style="width:100%">
                <div class="bt-prog-fill" :style="{ width: (activeSyncJob.progress || 3) + '%' }"></div>
              </div>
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
                <input type="checkbox" class="bt-chk" v-model="autoSync.enabled" @change="$emit('save-auto-sync')" />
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
  `};var Ls={name:"BacktestLab",components:{WorkbenchView:fa,FactorLabView:ha,WarehouseView:ya},props:{dark:{type:Boolean,default:!1},watchlist:{type:Array,default:()=>[]}},emits:["ask-ai"],setup(e,{emit:u}){ta();let l=Me(),s=m(l.mode||"workbench"),i=_({get:()=>le.scheme,set:t=>le.setScheme(t)}),r=m(l.showRunsRail!==!1),f=m(l.showRightRail!==!1),R=m(l.showBottomDock!==!1),g=m(Number(l.leftWidth)||236),k=m(Number(l.rightWidth)||316),$=m(Number(l.dockHeight)||210),C=m(Number(l.factorLeftPct)||44),z=_(()=>!r.value&&!f.value&&!R.value),S=null;function p(){if(z.value){let t=S||{l:!0,r:!0,d:!0};r.value=t.l,f.value=t.r,R.value=t.d}else S={l:r.value,r:f.value,d:R.value},r.value=!1,f.value=!1,R.value=!1}let W=m(!1),q=m({ok:!1,python:"",isolated_venv:!1,tushare_ready:!1,packages:{},data_hub:{builtin_available:0,builtin_count:0,external_count:0,tushare_ready:!1},store:{exists:!1,total_rows:0,symbols:0,min_date:"",max_date:"",basic_rows:0,limit_rows:0,bars_5m_rows:0,bars_5m_symbols:0,qlib_bin_ready:!1,disk_mb:0,universes:{},last_sync_at:0},templates:[]}),Z=Lt([]),O=Lt([]),j=m([]),L=pt({}),y=m(Array.isArray(l.pinnedJobIds)?l.pinnedJobIds:[]),F=pt(l.customJobTitles&&typeof l.customJobTitles=="object"?{...l.customJobTitles}:{}),I=Lt(null),P=Lt(null),x=Lt(null),E=Lt(null),H=_(()=>Gt.job),K=_(()=>Gt.resumable||q.value.resumable_sync||null),c=pt(Be(l.btForm||{})),G=m([]),M=m(Array.isArray(l.customFactors)?l.customFactors:[]),ot=pt({}),J=m(Array.isArray(l.factorBasket)?l.factorBasket:[]),tt=m("wq_alpha006"),ft=m(""),yt=m(!1),et=pt({universe:"hs300",quantiles:5,standardize:!0,flip_sign:!1}),dt=new Map,Vt=m(!1),At=m(!1),Tt=m(null),Qt=_(()=>[...M.value.map(a=>({id:a.id,name:a.name,family:"Custom",category:d("Custom","\u81EA\u5B9A\u4E49"),formula:a.expr,isCustom:!0})),...G.value]),V=pt({cnEnabled:!0,cnTier:"hs300",cnEtf:!0,include_delisted:!1,cn1d:!0,cn5m:!1,cnFund:!0,cnMoneyflow:!1,hkEnabled:!0,hk1d:!0,hk5m:!1,usEnabled:!0,usStocks:!0,usEtf:!0,us1d:!0,us5m:!1,usFund:!0,globalEnabled:!0,rangeMode:"years",years:5,years_5m:3,start_date:Te(365*5),end_date:oe(),hs300_limit:300,zz500_limit:500,custom_symbols_text:""});function Bt(t=V){let a=[];return t.cnEnabled&&((t.cn1d||t.cn5m)&&(t.cnTier==="all"?a.push("cn_all"):t.cnTier==="hs300"?a.push("hs300"):t.cnTier==="zz500"&&a.push("zz500"),(t.cnTier==="etf"||t.cnEtf)&&a.push("etf_pool")),t.cn5m&&a.push("cn_5m"),t.cnFund&&t.cnTier!=="etf"&&a.push("cn_fundamentals"),t.cnMoneyflow&&t.cnTier!=="etf"&&a.push("cn_moneyflow")),t.hkEnabled&&(t.hk1d&&a.push("hk_stocks"),t.hk5m&&a.push("hk_5m")),t.usEnabled&&(t.us1d&&(t.usStocks&&a.push("us_stocks"),t.usEtf&&a.push("us_etf")),t.us5m&&a.push("us_5m"),t.usFund&&a.push("us_fundamentals")),t.globalEnabled&&a.push("global"),[...new Set(a)]}let it=pt({enabled:!0,cn_time:"16:30",us_time:"06:30",last_cn_date:"",last_us_date:""}),gt=null;lt(()=>[s.value,i.value,r.value,f.value,R.value,g.value,k.value,$.value,C.value,y.value,F,M.value,J.value,c],()=>{gt&&clearTimeout(gt),gt=setTimeout(()=>{Ae({mode:s.value,colorScheme:i.value,showRunsRail:r.value,showRightRail:f.value,showBottomDock:R.value,leftWidth:g.value,rightWidth:k.value,dockHeight:$.value,factorLeftPct:C.value,pinnedJobIds:[...y.value],customJobTitles:{...F},customFactors:[...M.value],factorBasket:[...J.value],btForm:JSON.parse(JSON.stringify(c))})},280)},{deep:!0});function It(t,a){return`${et.universe}|${et.quantiles}|${et.standardize?1:0}|${et.flip_sign?1:0}|${a?"expr:"+a.trim():t}`}async function Ot(t=!1){W.value=!0;try{let a=await ct("/api/quant/status"+(t?"?force=1":""));a&&a.ok&&(q.value={...q.value,...a},a.auto_sync&&(it.enabled=a.auto_sync.enabled!==!1,it.cn_time=a.auto_sync.cn_time||"16:30",it.us_time=a.auto_sync.us_time||"06:30",it.last_cn_date=a.auto_sync.last_cn_date||"",it.last_us_date=a.auto_sync.last_us_date||""),!c.start_date&&a.store&&a.store.min_date&&(c.start_date=a.store.min_date),!c.end_date&&a.store&&a.store.max_date&&(c.end_date=a.store.max_date))}finally{W.value=!1}}async function Dt(){let t=await ct("/api/quant/symbols");t&&t.ok&&Array.isArray(t.items)&&(Z.value=t.items)}async function Xt(){let t=await ct("/api/quant/factors");t&&t.ok&&Array.isArray(t.items)&&(G.value=t.items)}async function xt(){let t=await ct("/api/quant/leaderboard?universe="+encodeURIComponent(et.universe));if(t&&t.ok&&Array.isArray(t.items)){for(let a of Object.keys(ot))delete ot[a];for(let a of t.items)ot[a.factor_id]=a}}async function Ct(t,a=!1){let b=await ct("/api/quant/job/"+encodeURIComponent(t));if(!b||!b.ok||!b.job)return;let h=b.job;if(h.job_type==="backtest")I.value=h,L[h.id]=h,a&&(s.value="workbench");else if(h.job_type==="factor_eval"){if(x.value=h,h.result&&h.result.ok&&h.params){let v=`${h.params.universe||"hs300"}|${h.params.quantiles||5}|${h.params.standardize!==!1?1:0}|${h.params.flip_sign?1:0}|${h.params.custom_expr?"expr:"+h.params.custom_expr.trim():h.params.factor_id}`;dt.set(v,h)}a&&(s.value="factors")}else h.job_type==="param_sweep"&&(P.value=h,a&&(s.value="workbench"))}async function kt(){let t=await ct("/api/quant/jobs?limit=60");if(!t||!t.ok||!Array.isArray(t.items))return;O.value=t.items;let a=!1,b=t.items.find(D=>D.job_type==="backtest"&&(D.status==="pending"||D.status==="running"));if(b)I.value=b,a=!0;else if(!I.value){let D=t.items.find(N=>N.job_type==="backtest"&&N.status==="done");D&&await Ct(D.id,!1)}let h=t.items.find(D=>D.job_type==="factor_eval"&&(D.status==="pending"||D.status==="running"));if(h)x.value=h,a=!0;else if(!x.value){let D=t.items.find(N=>N.job_type==="factor_eval"&&N.status==="done");D&&(await Ct(D.id,!1),x.value&&x.value.result&&x.value.result.factor_id&&x.value.result.factor_id!=="custom"&&(tt.value=x.value.result.factor_id))}let v=t.items.find(D=>D.job_type==="param_sweep"&&(D.status==="pending"||D.status==="running"));v&&(P.value=v,a=!0);let T=t.items.find(D=>D.job_type==="factor_batch"&&(D.status==="pending"||D.status==="running"));T&&(E.value=T,a=!0),a&&ht()}let wt=null,vt=!0;function Nt(){wt&&(clearInterval(wt),wt=null)}let jt=!1;function ht(){wt||!vt||(wt=setInterval(async()=>{if(jt||typeof document<"u"&&document.hidden)return;let t=[I.value,P.value,x.value,E.value].filter(a=>a&&(a.status==="pending"||a.status==="running"));if(!t.length){Nt();return}jt=!0;try{let a=!1;for(let b of t){let h=await ct("/api/quant/job/"+encodeURIComponent(b.id));if(!h||!h.ok||!h.job)continue;let v=me(h.job);if(v.job_type==="backtest"?I.value=v:v.job_type==="param_sweep"?P.value=v:v.job_type==="factor_eval"?x.value=v:v.job_type==="factor_batch"&&(E.value=v),v.status==="done"||v.status==="failed")if(a=!0,v.status==="done"){if(v.job_type==="backtest"){L[v.id]=v;let T=Object.keys(L);T.length>16&&delete L[T[0]],U.success(d("Backtest complete","\u56DE\u6D4B\u5B8C\u6210"))}else if(v.job_type==="param_sweep")U.success(d("Parameter sweep complete","\u53C2\u6570\u626B\u63CF\u5B8C\u6210"));else if(v.job_type==="factor_batch")xt(),U.success(d("Batch evaluation complete","\u6279\u91CF\u68C0\u9A8C\u5B8C\u6210"));else if(v.job_type==="factor_eval"){if(v.params){let T=It(v.params.factor_id,v.params.custom_expr);dt.size>=24&&dt.delete(dt.keys().next().value),dt.set(T,v)}xt(),U.success(d("Factor evaluation complete","\u56E0\u5B50\u68C0\u9A8C\u5B8C\u6210"))}}else v.error&&U.error(String(v.error).slice(0,120))}a&&kt()}finally{jt=!1}},1050))}function Zt(t){let a=q.value.store&&q.value.store.max_date||oe(),b=q.value.store&&q.value.store.min_date||"";if(t==="ALL"){c.start_date=b,c.end_date=a;return}let v={"6M":183,"1Y":365,"2Y":730,"3Y":1095,"5Y":1826}[t]||365,T=new Date(a+"T00:00:00"),D=new Date(T.getTime()-v*864e5),N=St=>String(St).padStart(2,"0"),$t=`${D.getFullYear()}-${N(D.getMonth()+1)}-${N(D.getDate())}`;c.start_date=b&&$t<b?b:$t,c.end_date=a}function te(t){t.apply(c),U.info(d(`Loaded ${t.title_en||t.title}`,`\u5DF2\u8F7D\u5165 ${t.title}`))}function ee(t){De(c,t)&&(f.value=!0,U.success(d("Experiment parameters restored","\u5DF2\u56DE\u586B\u5B9E\u9A8C\u53C2\u6570")))}async function Wt(){if(!q.value.store||!q.value.store.exists){U.warning(d("Please sync local data first","\u8BF7\u5148\u540C\u6B65\u672C\u5730\u6570\u636E")),s.value="data";return}let t={...c.sp};if(c.strategy==="factor_timing"){let b=M.value.find(h=>h.id===c.sp.factor_id);t.custom_expr=b?b.expr:""}c.engine==="qlib"&&c.custom_factor_ids.length&&(t.factor_ids=[...c.custom_factor_ids],t.factor_set=`basket_${c.custom_factor_ids.length}`,t.custom_factors=M.value.filter(b=>c.custom_factor_ids.includes(b.id)));let a=await Rt("/api/quant/backtest",{engine:c.engine,strategy:c.strategy,interval:c.engine==="vectorbt"&&c.interval||"1d",symbol:c.symbol,universe:c.universe,benchmark:c.benchmark,start_date:c.start_date,end_date:c.end_date,init_cash:c.init_cash,fees_bps:c.fees_bps,stamp_duty_bps:c.stamp_duty_bps,slippage_bps:c.slippage_bps,stop_loss_pct:c.stop_loss_pct,take_profit_pct:c.take_profit_pct,strategy_params:t});if(!a||!a.ok)return U.error(a&&a.error||d("Backtest submission failed","\u56DE\u6D4B\u63D0\u4EA4\u5931\u8D25"));I.value={id:a.job_id,job_type:"backtest",title:a.title,engine:a.engine,status:"pending",progress:4,stage:d("Starting backtest engine","\u542F\u52A8\u56DE\u6D4B\u5F15\u64CE")},ht(),kt()}async function n(t={}){if(c.engine!=="vectorbt"||["factor_timing","custom_code"].includes(c.strategy))return;let a=await Rt("/api/quant/sweep",{strategy:c.strategy,symbol:c.symbol,universe:c.universe,start_date:c.start_date,end_date:c.end_date,fees_bps:c.fees_bps,slippage_bps:c.slippage_bps,strategy_params:{...c.sp},...t});if(!a||!a.ok)return U.error(a&&a.error||d("Parameter sweep submission failed","\u53C2\u6570\u626B\u63CF\u63D0\u4EA4\u5931\u8D25"));P.value={id:a.job_id,job_type:"param_sweep",title:a.title,status:"pending",progress:5,stage:d("Scanning parameter grid","\u626B\u63CF\u53C2\u6570\u7F51\u683C")},ht()}function o(t){let a=P.value&&P.value.result;if(!a||!t||!Array.isArray(t.value))return;let[b,h,v]=t.value;if(v==null)return;let T=a.x_vals[b],D=a.y_vals[h];c.sp[a.x_key]=T,c.sp[a.y_key]=D,f.value=!0,U.success(d(`Applied ${a.x_label}=${T} \xB7 ${a.y_label}=${D}`,`\u5DF2\u586B\u5165 ${a.x_label}=${T} \xB7 ${a.y_label}=${D}`))}async function w(t={}){let a=t.custom?!0:yt.value,b=tt.value,h=a?ft.value.trim():"";if(a)b="custom";else{let D=M.value.find(N=>N.id===b);D&&(h=D.expr,b="custom")}let v=It(b,h);if(!t.force&&dt.has(v)){x.value=dt.get(v);return}let T=await Rt("/api/quant/factor_eval",{factor_id:b,custom_expr:h,universe:et.universe,quantiles:et.quantiles,standardize:et.standardize,flip_sign:et.flip_sign});if(!T||!T.ok)return U.error(T&&T.error||d("Factor evaluation failed","\u56E0\u5B50\u68C0\u9A8C\u63D0\u4EA4\u5931\u8D25"));x.value={id:T.job_id,job_type:"factor_eval",title:T.title,status:"pending",progress:5,stage:d("Computing quantiles & IC","\u8BA1\u7B97\u5206\u5C42\u4E0E IC")},ht()}function A(t){tt.value=t.id,yt.value=!1;let a=t.isCustom?t.formula:"",b=It(t.isCustom?"custom":t.id,a);if(dt.has(b)){x.value=dt.get(b);return}let h=O.value.find(v=>v.job_type==="factor_eval"&&v.status==="done"&&v.params&&(v.params.universe||"hs300")===et.universe&&(t.isCustom?v.params.custom_expr===t.formula:v.params.factor_id===t.id));h?Ct(h.id,!1):w({force:!0})}async function B({family:t,horizon:a}){let b=await Rt("/api/quant/factor_batch",{family:t,universe:et.universe,horizon:a||5});if(!b||!b.ok)return U.error(b&&b.error||d("Batch evaluation failed","\u6279\u91CF\u68C0\u9A8C\u63D0\u4EA4\u5931\u8D25"));E.value={id:b.job_id,job_type:"factor_batch",title:b.title,status:"pending",progress:5,stage:d("Scanning factors","\u6279\u91CF\u626B\u63CF\u56E0\u5B50")},ht()}function Q({name:t,expr:a}){let b="cf_"+Date.now().toString(36);M.value.unshift({id:b,name:t,expr:a}),tt.value=b,yt.value=!1,U.success(d(`Saved factor ${t}`,`\u5DF2\u4FDD\u5B58\u56E0\u5B50 ${t}`))}function nt(t){let a=M.value.findIndex(T=>T.id===t);if(a<0)return;let b=M.value[a],h=J.value.indexOf(t);M.value=M.value.filter(T=>T.id!==t),J.value=J.value.filter(T=>T!==t);let v=se(b.name||b.id);ne({message:d(`Custom factor "${v}" deleted`,`\u81EA\u5B9A\u4E49\u56E0\u5B50\u300C${v}\u300D\u5DF2\u88AB\u5220\u9664`),onUndo(){if(!M.value.some(T=>T.id===b.id)){let T=M.value.slice();T.splice(Math.min(a,T.length),0,b),M.value=T}if(h>=0&&!J.value.includes(t)){let T=J.value.slice();T.splice(Math.min(h,T.length),0,t),J.value=T}}})}function X(t){let a=J.value.indexOf(t);a>=0?J.value.splice(a,1):J.value.push(t)}async function at(){if(!(J.value.length<2)){Vt.value=!0,At.value=!0,Tt.value=null;try{let t=await Rt("/api/quant/factor_corr",{factor_ids:J.value,universe:et.universe,custom_factors:M.value.filter(a=>J.value.includes(a.id))});t&&t.ok?Tt.value=t:U.error(t&&t.error||d("Correlation calculation failed","\u76F8\u5173\u6027\u8BA1\u7B97\u5931\u8D25"))}finally{At.value=!1}}}function Pt(){J.value.length&&(c.engine="qlib",c.strategy="qlib_multifactor",c.universe=et.universe,c.custom_factor_ids=[...J.value],f.value=!0,s.value="workbench",U.success(d(`Loaded ${J.value.length} factors`,`\u5DF2\u8F7D\u5165 ${J.value.length} \u9879\u56E0\u5B50`)))}function _t(t){t&&(c.engine="vectorbt",c.strategy="factor_timing",c.sp.factor_id=t.id,c.custom_factor_ids=[],f.value=!0,s.value="workbench",U.info(d(`Selected timing factor ${t.name}`,`\u5DF2\u9009\u5165\u62E9\u65F6\u56E0\u5B50 ${t.name}`)))}async function bt(t){let a=j.value.indexOf(t.id);if(a>=0){j.value.splice(a,1);return}if(j.value.length>=5)return U.warning(d("Compare up to 5 experiments","\u6700\u591A\u5BF9\u6BD4 5 \u9879\u5B9E\u9A8C"));if(j.value.push(t.id),!L[t.id]){let b=await ct("/api/quant/job/"+encodeURIComponent(t.id));b&&b.ok&&b.job&&(L[t.id]=b.job)}}function ut(t){let a=y.value.indexOf(t);a>=0?y.value.splice(a,1):y.value.push(t)}function Y({id:t,title:a}){a?F[t]=a:delete F[t]}async function Et(t){let a=O.value.findIndex(N=>N.id===t);if(a<0)return;let b=O.value[a],h=j.value.indexOf(t),v=y.value.indexOf(t),T=I.value&&I.value.id===t?I.value:null;O.value=O.value.filter(N=>N.id!==t),j.value=j.value.filter(N=>N!==t),y.value=y.value.filter(N=>N!==t),T&&(I.value=null);let D=se(F[t]||b.title||b.strategy||t);ne({message:d(`Backtest "${D}" deleted`,`\u56DE\u6D4B\u8BB0\u5F55\u300C${D}\u300D\u5DF2\u88AB\u5220\u9664`),onUndo(){if(!O.value.some(N=>N.id===b.id)){let N=O.value.slice();N.splice(Math.min(a,N.length),0,b),O.value=N}if(h>=0&&!j.value.includes(t)){let N=j.value.slice();N.splice(Math.min(h,N.length),0,t),j.value=N}if(v>=0&&!y.value.includes(t)){let N=y.value.slice();N.splice(Math.min(v,N.length),0,t),y.value=N}T&&(I.value=T)},async onCommit({flush:N}){let $t=await he("/api/quant/job/delete",{id:t},N);if(!N&&$t&&!$t.ok){if(!O.value.some(St=>St.id===b.id)){let St=O.value.slice();St.splice(Math.min(a,St.length),0,b),O.value=St}U.error($t.error||d("Failed to delete backtest","\u5220\u9664\u56DE\u6D4B\u8BB0\u5F55\u5931\u8D25"))}}})}function ga(t){}function xa(t){t&&typeof t.apply=="function"&&(t.apply(V),U.info(d(`Switched to "${t.label_en||t.label}" preset`,`\u5DF2\u5207\u6362\u5230\u300C${t.label}\u300D\u65B9\u6848`)))}function ka(){let t=e.watchlist||[];if(!t.length)return U.info(d("Watchlist is empty","\u81EA\u9009\u5217\u8868\u4E3A\u7A7A"));let a=t.map(h=>h.secid||h.symbol).filter(Boolean),b=V.custom_symbols_text.trim();V.custom_symbols_text=b?`${b}, ${a.join(", ")}`:a.join(", "),U.success(d(`Imported ${a.length} symbols`,`\u5DF2\u5BFC\u5165 ${a.length} \u53EA\u6807\u7684`))}async function wa(t=null){let a=t&&typeof t=="object"&&t.task_key,b=Bt(V),h;if(a){let v=t.params||{};h={scopes:Array.isArray(v.scopes)&&v.scopes.length?v.scopes:b,start_date:v.start_date||t.start_date||V.start_date,end_date:v.end_date||t.end_date||V.end_date,years_5m:v.years_5m||Number(V.years_5m)||3,hs300_limit:v.hs300_limit||V.hs300_limit,zz500_limit:v.zz500_limit||V.zz500_limit,custom_symbols:v.custom_symbols||"",resume_task_key:t.task_key}}else{let v=(V.custom_symbols_text||"").trim();if(!b.length&&!v)return U.warning(d("Select at least one market or enter custom symbols","\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u5E02\u573A\u6216\u8F93\u5165\u81EA\u5B9A\u4E49\u4EE3\u7801"));h={scopes:b,include_delisted:!!V.include_delisted,hs300_limit:V.hs300_limit,zz500_limit:V.zz500_limit,years_5m:Number(V.years_5m)||3,custom_symbols:v},V.rangeMode==="custom_dates"?(h.start_date=V.start_date,h.end_date=V.end_date):h.years=Number(V.years)||5}await qe(h,!!a)}async function _a(){let t={scopes:Bt(V),years:Number(V.years)||5,years_5m:Number(V.years_5m)||3,include_delisted:!!V.include_delisted,custom_symbols:(V.custom_symbols_text||"").trim()};await Je(t)}async function Sa(){let t=await Rt("/api/quant/auto_sync",{enabled:!!it.enabled,cn_time:it.cn_time||"16:30",us_time:it.us_time||"06:30",scopes:Bt(V),default_years:Number(V.years)||5});t&&t.ok?(it.enabled=t.enabled!==!1,it.cn_time=t.cn_time||"16:30",it.us_time=t.us_time||"06:30",U.success(it.enabled?d("Auto post-close sync enabled","\u5DF2\u5F00\u542F\u76D8\u540E\u81EA\u52A8\u589E\u91CF\u66F4\u65B0"):d("Auto post-close sync disabled","\u5DF2\u5173\u95ED\u76D8\u540E\u81EA\u52A8\u66F4\u65B0"))):U.error(t&&t.error||d("Failed to save auto-sync settings","\u81EA\u52A8\u66F4\u65B0\u8BBE\u7F6E\u4FDD\u5B58\u5931\u8D25"))}function La(t){!t||!t.symbol||(c.engine="vectorbt",(c.strategy==="qlib_multifactor"||c.strategy==="etf_momentum_rotation")&&(c.strategy="dual_ma"),c.symbol=t.symbol,t.market==="US_STOCK"||t.market==="US_ETF"?c.benchmark="^GSPC":t.market==="HK_STOCK"?c.benchmark="^HSI":c.benchmark="000300.SH",s.value="workbench",f.value=!0,U.info(d(`Selected symbol ${t.name||t.symbol}`,`\u5DF2\u9009\u5165\u6807\u7684 ${t.name||t.symbol}`)))}function Fa(){if(!I.value)return;let t={...I.value,title:F[I.value.id]||I.value.title};aa(t,i.value)}function Ra(){let t=I.value&&I.value.result;if(!t||!t.kpis)return;let a=t.kpis,b=t.meta||{};u("ask-ai",(st.value?["Diagnose this backtest report as a senior quantitative PM (evaluate overfitting, tail risk, cost sensitivity, and improvements):",`- Strategy: ${b.strategy_label||b.strategy} \xB7 Engine: ${t.engine}`,`- Window: ${t.series.dates[0]} ~ ${t.series.dates[t.series.dates.length-1]} (${t.series.dates.length} trading days)`,`- Returns: Total ${a.total_return}% | Annual ${a.annual_return}% | Benchmark(${b.benchmark}) ${a.benchmark_return}% | Excess Annual ${a.excess_annual}%`,`- Risk: Sharpe ${a.sharpe} | Sortino ${a.sortino} | Calmar ${a.calmar} | MaxDD ${a.max_drawdown}% (${a.max_dd_date}) | VaR95 ${a.var_95}%`,`- Trades: ${a.total_trades} | Win Rate ${a.win_rate}% | Profit Factor ${a.profit_factor} | Expectancy ${a.expectancy}%`]:["\u8BF7\u4EE5\u8D44\u6DF1\u91CF\u5316\u57FA\u91D1\u7ECF\u7406\u89C6\u89D2\u6DF1\u5EA6\u8BCA\u65AD\u8FD9\u4EFD\u56DE\u6D4B\u62A5\u544A\uFF08\u8BC4\u4F30\u8FC7\u62DF\u5408\u3001\u5C3E\u90E8\u98CE\u9669\u3001\u6210\u672C\u654F\u611F\u6027\u4E0E\u6539\u8FDB\u65B9\u6848\uFF09\uFF1A",`- \u7B56\u7565\uFF1A${b.strategy_label||b.strategy} \xB7 \u5F15\u64CE\uFF1A${t.engine}`,`- \u533A\u95F4\uFF1A${t.series.dates[0]} ~ ${t.series.dates[t.series.dates.length-1]} (${t.series.dates.length} \u4EA4\u6613\u65E5)`,`- \u6536\u76CA\uFF1A\u7D2F\u8BA1 ${a.total_return}% | \u5E74\u5316 ${a.annual_return}% | \u57FA\u51C6(${b.benchmark}) ${a.benchmark_return}% | \u8D85\u989D\u5E74\u5316 ${a.excess_annual}%`,`- \u98CE\u9669\uFF1A\u590F\u666E ${a.sharpe} | \u7D22\u63D0\u8BFA ${a.sortino} | \u5361\u739B ${a.calmar} | \u6700\u5927\u56DE\u64A4 ${a.max_drawdown}% (${a.max_dd_date}) | VaR95 ${a.var_95}%`,`- \u4EA4\u6613\uFF1A${a.total_trades}\u7B14 | \u80DC\u7387 ${a.win_rate}% | \u76C8\u4E8F\u6BD4 ${a.profit_factor} | \u671F\u671B\u6536\u76CA ${a.expectancy}%`]).join(`
`))}let Ca=_(()=>O.value.filter(t=>t.job_type==="backtest")),Ea=_(()=>x.value&&x.value.result&&x.value.result.ok?x.value.result:null),ue=_(()=>!!(I.value&&(I.value.status==="pending"||I.value.status==="running"))),$a=_(()=>!!(P.value&&(P.value.status==="pending"||P.value.status==="running"))),za=_(()=>!!(E.value&&(E.value.status==="pending"||E.value.status==="running"))),Ma=_(()=>!!(x.value&&(x.value.status==="pending"||x.value.status==="running"))),Aa=_(()=>Gt.isRunning),Ta=_(()=>(q.value.templates||[]).filter(t=>t.engine==="vectorbt")),Ba=_(()=>{let t=(b,h)=>b?String(b).replace(/\s*[\(（].*?[\)）]/g,"").trim():h,a=q.value.store&&q.value.store.universes||{};return[{value:"hs300",label:st.value?"CSI 300":t(a.hs300&&a.hs300.label,"\u6CAA\u6DF1300")},{value:"zz500",label:st.value?"CSI 500":t(a.zz500&&a.zz500.label,"\u4E2D\u8BC1500")},{value:"etf_pool",label:st.value?"CN ETF":t(a.etf_pool&&a.etf_pool.label,"A\u80A1 ETF")},{value:"us_stocks",label:st.value?"US Core":t(a.us_stocks&&a.us_stocks.label,"\u7F8E\u80A1\u6838\u5FC3")},{value:"us_etf",label:st.value?"US ETF":t(a.us_etf&&a.us_etf.label,"\u7F8E\u80A1 ETF")},{value:"hk_stocks",label:st.value?"HK Core":t(a.hk_stocks&&a.hk_stocks.label,"\u6E2F\u80A1\u6838\u5FC3")},{value:"global_core",label:st.value?"Global Macro":t(a.global_core&&a.global_core.label,"\u5168\u7403\u5B8F\u89C2")},{value:"all_cn_stocks",label:st.value?"All A-Shares":t(a.all_cn_stocks&&a.all_cn_stocks.label,"\u5168\u90E8 A \u80A1")}]}),Ia=_(()=>j.value.filter(t=>!I.value||t!==I.value.id).map(t=>{let a=L[t];return a?{...a,customTitle:F[t]||""}:null}).filter(t=>t&&t.result&&t.result.ok));lt(()=>et.universe,()=>xt()),lt(s,t=>{t==="data"&&!Z.value.length&&Dt(),t==="factors"&&xt()});function pe(t){vt&&(t.ctrlKey||t.metaKey)&&t.key==="Enter"&&s.value==="workbench"&&!ue.value&&(t.preventDefault(),Wt())}let ae=null;return qt(()=>{vt=!0,Pe(!0),Ot(),Xt(),xt(),kt(),window.addEventListener("keydown",pe),ae=je(()=>{Ot(!0),Dt(),kt()})}),ve(()=>{vt=!0,ht()}),fe(()=>{vt=!1,Nt()}),Jt(()=>{vt=!1,Nt(),gt&&clearTimeout(gt),window.removeEventListener("keydown",pe),ae&&ae()}),{ICONS:Ht,mode:s,colorScheme:i,showRunsRail:r,showRightRail:f,showBottomDock:R,leftWidth:g,rightWidth:k,dockHeight:$,factorLeftPct:C,isCanvasMaximized:z,toggleCanvasMaximize:p,envLoading:W,envStatus:q,storeSymbols:Z,btJobs:Ca,compareIds:j,compareRuns:Ia,pinnedJobIds:y,customJobTitles:F,activeBtJob:I,activeSweepJob:P,activeEvalJob:x,activeBatchJob:E,activeSyncJob:H,resumableSync:K,btForm:c,allFactors:Qt,leaderboardMap:ot,factorBasket:J,selectedFactorId:tt,customFactorExpr:ft,useCustomExpr:yt,evalForm:et,evalResult:Ea,corrModalOpen:Vt,corrLoading:At,corrResult:Tt,syncForm:V,autoSyncForm:it,isBtRunning:ue,isSweepRunning:$a,isBatchRunning:za,isEvalRunning:Ma,isSyncRunning:Aa,vectorbtTemplates:Ta,universeOptions:Ba,loadStatus:Ot,loadJobs:kt,loadStoreSymbols:Dt,openJobDetail:Ct,setQuickDateRange:Zt,applyPreset:te,handleRestoreJobParams:ee,runBacktest:Wt,runParamSweep:n,applySweepCell:o,runFactorEval:w,onSelectFactorRow:A,runFactorBatch:B,saveCustomFactor:Q,deleteCustomFactor:nt,toggleBasket:X,openFactorCorrModal:at,sendBasketToQlib:Pt,sendSingleFactorToTiming:_t,toggleCompare:bt,togglePinJob:ut,renameJob:Y,deleteJob:Et,toggleSyncScope:ga,applySyncPreset:xa,importWatchlistToSync:ka,runSync:wa,runIncrementalSync:_a,saveAutoSyncConfig:Sa,stopGlobalSync:Ve,pickBacktestSymbol:La,exportCurrentReport:Fa,askAiReviewBacktest:Ra,L:d}},template:`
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
  `};export{Ls as BacktestLab,Pe as hydrateActiveSync,le as marketColorStore,je as onQuantSyncEvent,Gt as quantSyncStore,qe as startGlobalSync,Je as startIncrementalSync,Ve as stopGlobalSync};
