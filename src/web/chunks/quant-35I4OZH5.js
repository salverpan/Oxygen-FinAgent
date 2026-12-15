import{g as Xe,h as Qt}from"./chunk-2TJYDJHC.js";import{a as We,b as He}from"./chunk-RQAPBMUR.js";import{a as re,b as Ke,c as ce,d as de,e as Ue,f as be,g as Ge,i as Qe,j as Ye}from"./chunk-YTFSKBU5.js";import"./chunk-M5T7XRAB.js";import{A as ie,B as Kt,C as Ut,D as Ae,E as le,F as Be,G as Ie,H as Oe,I as je,J as De,K as Gt,L as Ne,M as Je,N as Pe,O as qe,P as Ve,a as he,b as se,c as ne,e as W,g as ct,h as Rt,i as ye,j as ge,k as xe,l as ke,m as we,n as _e,o as Se,p as Le,q as Fe,r as Re,s as Ce,t as Ee,u as oe,v as $e,w as ze,x as Ht,y as Te,z as Me}from"./chunk-BLVSDXNS.js";import{c as Ft,d as at,e as d}from"./chunk-Z2OEUEJN.js";import{B as lt,K as _,a as mt,c as me,e as m,f as Lt,k as zt,p as ve,q as fe,s as qt,v as Vt}from"./chunk-D4K3IWQY.js";import"./chunk-VC46IEJQ.js";var ja=`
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
`,Ze=!1;function ta(){if(Ze||typeof document>"u")return;let e=document.getElementById("o2-quant-styles");e||(e=document.createElement("style"),e.id="o2-quant-styles",document.head.appendChild(e)),e.textContent=ja,Ze=!0}function vt(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ea(e,u,i,s,o){let c=(e||[]).map(H=>Number(H)).filter(H=>Number.isFinite(H));if(c.length<2)return"";let g=Math.min(...c),f=Math.max(...c)-g||1,k=10,T=u-k*2,R=i-k*2,F=c.map((H,tt)=>{let P=(k+tt/(c.length-1)*T).toFixed(1),K=(k+(1-(H-g)/f)*R).toFixed(1);return`${P},${K}`}).join(" "),p=`${k},${i-k} ${F} ${u-k},${i-k}`;return`
    <svg viewBox="0 0 ${u} ${i}" style="width:100%;height:${i}px;display:block">
      ${o?`<polygon points="${p}" fill="${o}" />`:""}
      <polyline points="${F}" fill="none" stroke="${s}" stroke-width="1.8" stroke-linejoin="round" />
    </svg>
  `}function aa(e,u="cn"){if(!e||!e.result||!e.result.kpis)return;let i=e.result,s=i.kpis,o=i.meta||{},c=i.series&&i.series.dates||[],g=u==="cn"?"#d92d20":"#0f9d58",x=u==="cn"?"#0f9d58":"#d92d20",f=y=>Number(y)>0?g:Number(y)<0?x:"#1d1d1f",k=(y,S="%")=>y==null?"-":`${Number(y)>0?"+":""}${Number(y).toFixed(2)}${S}`,T=ea(i.series&&i.series.nav,880,210,"#007aff","rgba(0,122,255,0.10)"),R=ea(i.series&&i.series.drawdown,880,110,x,"rgba(217,45,32,0.08)"),$=(i.monthly_returns||[]).map(y=>`
    <tr>
      <td><b>${y.year}</b></td>
      ${(y.months||[]).map(S=>`<td style="color:${S==null?"#86868b":f(S)}">${S==null?"-":S.toFixed(1)}</td>`).join("")}
      <td style="color:${f(y.ytd)};font-weight:600">${k(y.ytd,"%")}</td>
    </tr>
  `).join(""),F=(i.trades||[]).slice(-80).reverse().map(y=>`
    <tr>
      <td>${vt(y.name)} <span style="color:#86868b">${vt(y.symbol)}</span></td>
      <td>${vt(y.entry_date)}</td>
      <td>${vt(y.exit_date)}</td>
      <td class="r">${y.entry_price}</td>
      <td class="r">${y.exit_price}</td>
      <td class="r" style="color:${f(y.pnl)}">${k(y.pnl,"")}</td>
      <td class="r" style="color:${f(y.return_pct)};font-weight:600">${k(y.return_pct,"%")}</td>
      <td class="r">${y.holding_days}d</td>
    </tr>
  `).join(""),p=Ft.lang!=="zh",H=p?["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"].map(y=>`<th>${y}</th>`).join(""):Array.from({length:12},(y,S)=>`<th>${S+1}\u6708</th>`).join(""),tt=`<!DOCTYPE html>
<html lang="${p?"en":"zh-CN"}">
<head>
<meta charset="utf-8" />
<title>${vt(o.strategy_label||e.title)}</title>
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
    <h1>${vt(o.strategy_label||e.title)}</h1>
    <div class="sub">${vt(c[0]||"")} ~ ${vt(c[c.length-1]||"")} \xB7 ${c.length} ${p?"Trading Days":"\u4EA4\u6613\u65E5"} \xB7 ${p?"Benchmark":"\u57FA\u51C6"} ${vt(o.benchmark||"-")} \xB7 ${vt(i.engine||"")}</div>
    <div class="kpis">
      <div class="kpi"><span>${p?"Total Return":"\u7D2F\u8BA1\u6536\u76CA"}</span><b style="color:${f(s.total_return)}">${k(s.total_return)}</b></div>
      <div class="kpi"><span>${p?"Annual Return":"\u5E74\u5316\u6536\u76CA"}</span><b style="color:${f(s.annual_return)}">${k(s.annual_return)}</b></div>
      <div class="kpi"><span>${p?"Excess Annual":"\u8D85\u989D\u5E74\u5316"}</span><b style="color:${f(s.excess_annual)}">${k(s.excess_annual)}</b></div>
      <div class="kpi"><span>${p?"Sharpe Ratio":"\u590F\u666E\u6BD4\u7387"}</span><b>${s.sharpe}</b></div>
      <div class="kpi"><span>${p?"Max Drawdown":"\u6700\u5927\u56DE\u64A4"}</span><b style="color:${x}">${s.max_drawdown}%</b></div>
      <div class="kpi"><span>${p?"Win Rate / PF":"\u80DC\u7387 / \u76C8\u4E8F\u6BD4"}</span><b>${s.win_rate}% / ${s.profit_factor}</b></div>
    </div>
  </div>
  <div class="card">
    <h2>${p?"Strategy Equity Curve":"\u7B56\u7565\u51C0\u503C"}</h2>
    ${T}
    <h2 style="margin-top:12px">${p?"Underwater Drawdown":"\u6C34\u4E0B\u56DE\u64A4"}</h2>
    ${R}
  </div>
  <div class="card">
    <h2>${p?"Monthly Returns %":"\u6708\u5EA6\u6536\u76CA %"}</h2>
    <table>
      <thead><tr><th>${p?"Year":"\u5E74\u4EFD"}</th>${H}<th>${p?"YTD":"\u5168\u5E74"}</th></tr></thead>
      <tbody>${$}</tbody>
    </table>
  </div>
  <div class="card">
    <h2>${p?"Recent Trades":"\u8FD1\u671F\u6210\u4EA4\u660E\u7EC6"}</h2>
    <table>
      <thead><tr><th>${p?"Symbol":"\u6807\u7684"}</th><th>${p?"Entry":"\u4E70\u5165\u65E5"}</th><th>${p?"Exit":"\u5356\u51FA\u65E5"}</th><th class="r">${p?"Entry Px":"\u4E70\u4EF7"}</th><th class="r">${p?"Exit Px":"\u5356\u4EF7"}</th><th class="r">${p?"PnL":"\u76C8\u4E8F"}</th><th class="r">${p?"Return":"\u6536\u76CA\u7387"}</th><th class="r">${p?"Hold":"\u6301\u4ED3"}</th></tr></thead>
      <tbody>${F}</tbody>
    </table>
  </div>
</div>
</body>
</html>`,P=new Blob([tt],{type:"text/html;charset=utf-8"}),K=URL.createObjectURL(P),N=document.createElement("a");N.href=K,N.download=`tearsheet-${(o.symbol||o.universe||"backtest").replace(/[^a-zA-Z0-9._-]/g,"_")}-${c[c.length-1]||"report"}.html`,document.body.appendChild(N),N.click(),document.body.removeChild(N),setTimeout(()=>URL.revokeObjectURL(K),1500)}function Tt(e){if(typeof e=="number")return e;let u=String(e||"").trim();if(u.length<=10)return u;let i=u.replace(" ","T")+(u.length===16?":00Z":"Z"),s=Date.parse(i);return Number.isFinite(s)?Math.floor(s/1e3):u.slice(0,10)}function rt(e,u="cn"){let i=u!=="intl";return{up:e?i?"#ff453a":"#30d158":i?"#d92d20":"#0f9d58",down:e?i?"#30d158":"#ff453a":i?"#0f9d58":"#d92d20",upAlpha:e?i?"rgba(255,69,58,0.68)":"rgba(48,209,88,0.68)":i?"rgba(217,45,32,0.68)":"rgba(15,157,88,0.68)",downAlpha:e?i?"rgba(48,209,88,0.68)":"rgba(255,69,58,0.68)":i?"rgba(15,157,88,0.68)":"rgba(217,45,32,0.68)",accent:e?"#0a84ff":"#007aff",fg:e?"#e5e5ea":"#1d1d1f",muted:e?"#98989d":"#6e6e73",grid:e?"rgba(255,255,255,0.065)":"rgba(15,23,42,0.06)",border:e?"rgba(255,255,255,0.12)":"rgba(15,23,42,0.10)",tooltipBg:e?"rgba(23,31,46,0.94)":"rgba(255,255,255,0.95)"}}var sa={name:"TradeKlineReplay",components:{KlineDrawBar:Ye},props:{replay:{type:Object,default:null},dark:{type:Boolean,default:!1},colorScheme:{type:String,default:"cn"},focusTrade:{type:Object,default:null}},setup(e){let u=m(null),i=m(null),s=null,o=null,c=null,g=0,x=!1,f=Qe({persist:!1});function k(){f.detach(),g&&(cancelAnimationFrame(g),g=0),c&&(c.disconnect(),c=null),s&&(s.remove(),s=null),o&&(o.remove(),o=null)}function T(){k();let $=u.value,F=e.replay;if(!$||!F||!Array.isArray(F.bars)||!F.bars.length)return;let p=rt(e.dark,e.colorScheme),H={attributionLogo:!1,background:{type:Ke.Solid,color:"transparent"},textColor:p.muted,fontSize:11,fontFamily:'"PingFang SC", "Microsoft YaHei UI", "Microsoft YaHei", -apple-system, sans-serif'},tt={vertLines:{visible:!1},horzLines:{color:p.grid}},P=F.bars.some(S=>String(S.time||"").length>10);s=ce($,{width:$.clientWidth||720,height:$.clientHeight||300,layout:H,grid:tt,crosshair:{mode:re.Normal},rightPriceScale:{borderColor:p.border},timeScale:{borderColor:p.border,timeVisible:P,secondsVisible:!1,visible:!F.subpane}});let K=s.addSeries(Ue,{upColor:p.up,downColor:p.down,borderUpColor:p.up,borderDownColor:p.down,wickUpColor:p.up,wickDownColor:p.down});K.setData(F.bars.map(S=>({time:Tt(S.time),open:S.open,high:S.high,low:S.low,close:S.close})));let N=s.addSeries(be,{priceFormat:{type:"volume"},priceScaleId:""});N.priceScale().applyOptions({scaleMargins:{top:.83,bottom:0}}),N.setData(F.bars.map(S=>({time:Tt(S.time),value:S.volume||0,color:S.close>=S.open?e.colorScheme==="intl"?"rgba(15,157,88,0.20)":"rgba(217,45,32,0.20)":e.colorScheme==="intl"?"rgba(217,45,32,0.20)":"rgba(15,157,88,0.20)"})));for(let S of F.overlays||[]){if(!S.data||!S.data.length)continue;s.addSeries(de,{color:S.color||p.accent,lineWidth:1.5,priceLineVisible:!1,lastValueVisible:!1}).setData(S.data.map(Z=>({...Z,time:Tt(Z.time)})))}if(Array.isArray(F.markers)&&F.markers.length){let S=F.markers.map(w=>({...w,time:Tt(w.time),color:w.shape==="arrowUp"?p.up:p.down}));Ge(K,S)}f.attach(s,K,()=>F.bars||[]),s.timeScale().fitContent();let y=i.value;if(F.subpane&&F.subpane.data&&F.subpane.data.length&&y){o=ce(y,{width:y.clientWidth||$.clientWidth||720,height:y.clientHeight||106,layout:H,grid:tt,crosshair:{mode:re.Normal},rightPriceScale:{borderColor:p.border},timeScale:{borderColor:p.border,timeVisible:P,secondsVisible:!1}});let S=null;F.subpane.kind==="bar"?(S=o.addSeries(be,{priceLineVisible:!1,lastValueVisible:!1}),S.setData(F.subpane.data.map(w=>({time:Tt(w.time),value:w.value,color:w.value>=0?p.upAlpha:p.downAlpha})))):(S=o.addSeries(de,{color:p.accent,lineWidth:1.5,priceLineVisible:!1,lastValueVisible:!0}),S.setData(F.subpane.data.map(w=>({...w,time:Tt(w.time)}))));for(let w of F.subpane.levels||[])S.createPriceLine({price:Number(w),color:p.border,lineWidth:1,lineStyle:2,axisLabelVisible:!0});o.timeScale().fitContent(),s.timeScale().subscribeVisibleLogicalRangeChange(w=>{if(!(x||!w||!o)){x=!0;try{o.timeScale().setVisibleLogicalRange(w)}catch{}x=!1}}),o.timeScale().subscribeVisibleLogicalRangeChange(w=>{if(!(x||!w||!s)){x=!0;try{s.timeScale().setVisibleLogicalRange(w)}catch{}x=!1}})}c=new ResizeObserver(()=>{g||(g=requestAnimationFrame(()=>{g=0,s&&$.clientWidth>0&&$.clientHeight>0&&s.applyOptions({width:$.clientWidth,height:$.clientHeight}),o&&i.value&&i.value.clientWidth>0&&i.value.clientHeight>0&&o.applyOptions({width:i.value.clientWidth,height:i.value.clientHeight})}))}),c.observe($),i.value&&c.observe(i.value)}function R($){if(!s||!e.replay||!e.replay.bars||!$||!$.entry_date)return;let F=e.replay.bars,p=F.findIndex(K=>K.time>=$.entry_date),H=$.exit_date?F.findIndex(K=>K.time>=$.exit_date):p;if(p<0)return;let tt=Math.max(0,p-22),P=Math.min(F.length-1,Math.max(p,H<0?p:H)+22);try{s.timeScale().setVisibleRange({from:F[tt].time,to:F[P].time})}catch{}}return qt(()=>zt(T)),Vt(k),lt(()=>[e.replay,e.dark,e.colorScheme,Ft.lang],()=>zt(T)),lt(()=>e.focusTrade,$=>{$&&zt(()=>R($))}),{mainHost:u,subHost:i,drawCtrl:f,L:d}},template:`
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
  `},na={name:"QuantStatsSyncedChart",props:{result:{type:Object,required:!0},compareRuns:{type:Array,default:()=>[]},dark:{type:Boolean,default:!1},colorScheme:{type:String,default:"cn"},logScale:{type:Boolean,default:!1},rangeKey:{type:String,default:"ALL"},focusRange:{type:Object,default:null}},setup(e){let u=m(null),i=null,s=null,o=!1,c=!1;function g(){let f=u.value,k=e.result;if(!f||!f.clientWidth||!f.clientHeight||!k||!k.series||!k.series.dates||!k.series.dates.length)return;let T=We();if(!T){o||(o=!0,He().then(()=>{o=!1,c||g()}).catch(()=>{o=!1}));return}i||(i=T.init(f));let R=rt(e.dark,e.colorScheme),$=k.series.dates,F=$.length,p=0,H=100;if(e.focusRange&&e.focusRange.start){let C=Math.max(0,$.findIndex(J=>J>=e.focusRange.start)-10),q=e.focusRange.end&&e.focusRange.end!=="\u672A\u4FEE\u590D"?$.findIndex(J=>J>=e.focusRange.end):F-1,E=Math.min(F-1,(q<0?F-1:q)+10);p=Math.round(C/Math.max(1,F-1)*100),H=Math.max(p+3,Math.round(E/Math.max(1,F-1)*100))}else if(e.rangeKey!=="ALL"){let C={"1M":22,"3M":65,"6M":130,"1Y":252}[e.rangeKey]||F;p=Math.max(0,Math.round((1-C/Math.max(1,F))*100))}let tt=e.logScale?(k.series.nav||[]).map(C=>C!=null&&Number(C)>0?Number(C):null):k.series.nav,P=e.logScale?(k.series.benchmark||[]).map(C=>C!=null&&Number(C)>0?Number(C):null):k.series.benchmark,K=e.logScale?(k.series.excess||[]).map(C=>C!=null&&Number(C)>0?Number(C):null):k.series.excess,N=k.meta&&Array.isArray(k.meta.test_range)?k.meta.test_range[0]:null,y=N&&$.includes(N)?{silent:!0,symbol:"none",lineStyle:{color:R.accent,type:"dashed",width:1},label:{formatter:d("OOS","\u6837\u672C\u5916"),color:R.muted,fontSize:10,position:"insideEndTop"},data:[{xAxis:N}]}:void 0,S=[{name:d("Strategy Equity","\u7B56\u7565\u51C0\u503C"),type:"line",xAxisIndex:0,yAxisIndex:0,data:tt,showSymbol:!1,lineStyle:{width:2,color:R.accent},markLine:y,areaStyle:e.logScale?void 0:{color:new T.graphic.LinearGradient(0,0,0,1,[{offset:0,color:e.dark?"rgba(10,132,255,0.22)":"rgba(0,122,255,0.15)"},{offset:1,color:"rgba(0,122,255,0.00)"}])}},{name:d("Benchmark","\u57FA\u51C6"),type:"line",xAxisIndex:0,yAxisIndex:0,data:P,showSymbol:!1,lineStyle:{width:1.3,type:"dashed",color:R.muted}},{name:d("Excess","\u8D85\u989D"),type:"line",xAxisIndex:0,yAxisIndex:0,data:K,showSymbol:!1,lineStyle:{width:1.4,color:"#f59e0b"}}],w=[{name:d("Drawdown","\u56DE\u64A4"),type:"line",xAxisIndex:1,yAxisIndex:1,data:k.series.drawdown,showSymbol:!1,lineStyle:{width:1.2,color:R.down},areaStyle:{color:e.colorScheme==="intl"?"rgba(217,45,32,0.16)":"rgba(15,157,88,0.16)"}}],Z=["#8b5cf6","#ec4899","#06b6d4","#f97316","#14b8a6"];(e.compareRuns||[]).forEach((C,q)=>{if(!C||!C.result||!C.result.series)return;let E=Z[q%Z.length],J=new Map,Q=new Map,r=C.result.series.dates||[],Y=C.result.series.nav||[],M=C.result.series.drawdown||[];for(let O=0;O<r.length;O++)J.set(r[O],Y[O]),Q.set(r[O],M[O]);let ot=(C.customTitle||C.title||"").slice(0,18);S.push({name:ot,type:"line",xAxisIndex:0,yAxisIndex:0,connectNulls:!0,showSymbol:!1,lineStyle:{width:1.6,color:E},data:$.map(O=>{let dt=J.has(O)?J.get(O):null;return e.logScale&&dt!=null&&dt<=0?null:dt})}),w.push({name:`${ot} ${d("DD","\u56DE\u64A4")}`,type:"line",xAxisIndex:1,yAxisIndex:1,connectNulls:!0,showSymbol:!1,lineStyle:{width:1.1,type:"dashed",color:E},data:$.map(O=>Q.has(O)?Q.get(O):null)})});let z=k.series.daily_returns||$.map(()=>0);i.setOption({backgroundColor:"transparent",animation:!1,tooltip:{trigger:"axis",axisPointer:{type:"cross",lineStyle:{color:R.border,width:1}},backgroundColor:R.tooltipBg,borderColor:R.border,textStyle:{color:R.fg,fontSize:11}},axisPointer:{link:[{xAxisIndex:"all"}]},legend:{top:0,left:48,right:12,type:"scroll",itemWidth:12,itemHeight:3,textStyle:{color:R.muted,fontSize:11}},grid:[{left:50,right:14,top:26,height:"48%"},{left:50,right:14,top:"58%",height:"16%"},{left:50,right:14,top:"77%",height:"13%"}],xAxis:[{type:"category",gridIndex:0,data:$,boundaryGap:!1,axisLine:{lineStyle:{color:R.border}},axisLabel:{show:!1},axisTick:{show:!1}},{type:"category",gridIndex:1,data:$,boundaryGap:!1,axisLine:{lineStyle:{color:R.border}},axisLabel:{show:!1},axisTick:{show:!1}},{type:"category",gridIndex:2,data:$,boundaryGap:!1,axisLine:{lineStyle:{color:R.border}},axisLabel:{color:R.muted,fontSize:10},axisTick:{show:!1}}],yAxis:[{type:e.logScale?"log":"value",gridIndex:0,scale:!0,splitLine:{lineStyle:{color:R.grid}},axisLabel:{color:R.muted,fontSize:10,formatter:C=>Number(C).toFixed(2)}},{type:"value",gridIndex:1,max:0,splitNumber:2,splitLine:{lineStyle:{color:R.grid}},axisLabel:{color:R.muted,fontSize:9.5,formatter:"{value}%"}},{type:"value",gridIndex:2,splitNumber:2,splitLine:{lineStyle:{color:R.grid}},axisLabel:{color:R.muted,fontSize:9.5,formatter:"{value}%"}}],dataZoom:[{type:"inside",xAxisIndex:[0,1,2],start:p,end:H},{type:"slider",xAxisIndex:[0,1,2],height:13,bottom:2,borderColor:"transparent",backgroundColor:R.grid,fillerColor:e.dark?"rgba(10,132,255,0.20)":"rgba(0,122,255,0.12)",handleSize:"90%",showDetail:!1,start:p,end:H}],series:[...S,...w,{name:d("Daily Return","\u65E5\u6536\u76CA"),type:"bar",xAxisIndex:2,yAxisIndex:2,data:z,itemStyle:{color:C=>Number(C.value)>=0?R.upAlpha:R.downAlpha}}]},!0)}let x=0;return qt(()=>{zt(()=>{g(),u.value&&(s=new ResizeObserver(f=>{let k=f[0]&&f[0].contentRect;!k||k.width<=0||k.height<=0||(x&&cancelAnimationFrame(x),x=requestAnimationFrame(()=>{x=0,i?i.resize():g()}))}),s.observe(u.value))})}),Vt(()=>{c=!0,x&&cancelAnimationFrame(x),s&&s.disconnect(),i&&(i.dispose(),i=null)}),lt(()=>[e.result,e.compareRuns,e.dark,e.colorScheme,e.logScale,e.rangeKey,e.focusRange,Ft.lang],()=>zt(g)),{elRef:u}},template:'<div ref="elRef" style="width:100%;height:100%"></div>'};function oa(e,u,i){if(!e||!e.series||!e.series.dates)return{};let s=rt(u,i);return{tooltip:{trigger:"axis",backgroundColor:s.tooltipBg,borderColor:s.border,textStyle:{color:s.fg,fontSize:11}},legend:{top:2,left:8,itemWidth:12,itemHeight:3,textStyle:{color:s.muted,fontSize:10.5}},grid:{left:42,right:42,top:28,bottom:22},xAxis:{type:"category",data:e.series.dates,boundaryGap:!1,axisLine:{lineStyle:{color:s.border}},axisLabel:{color:s.muted,fontSize:10}},yAxis:[{type:"value",splitNumber:3,splitLine:{lineStyle:{color:s.grid}},axisLabel:{color:s.muted,fontSize:10}},{type:"value",splitNumber:3,splitLine:{show:!1},axisLabel:{color:s.muted,fontSize:10}}],series:[{name:d("60D Sharpe","60\u65E5\u590F\u666E"),type:"line",data:e.series.rolling_sharpe||[],showSymbol:!1,lineStyle:{width:1.7,color:s.accent}},{name:d("60D Beta","60\u65E5Beta"),type:"line",yAxisIndex:1,data:e.series.rolling_beta||[],showSymbol:!1,lineStyle:{width:1.3,type:"dashed",color:"#f59e0b"}}]}}function ia(e,u,i){let s=e&&e.return_hist;if(!s||!s.bins||!s.bins.length)return{};let o=rt(u,i);return{tooltip:{trigger:"axis",backgroundColor:o.tooltipBg,borderColor:o.border,textStyle:{color:o.fg,fontSize:11}},grid:{left:38,right:14,top:18,bottom:24},xAxis:{type:"category",data:s.bins.map(c=>`${c}%`),axisLine:{lineStyle:{color:o.border}},axisLabel:{color:o.muted,fontSize:10}},yAxis:{type:"value",splitNumber:3,splitLine:{lineStyle:{color:o.grid}},axisLabel:{color:o.muted,fontSize:10}},series:[{name:d("Days","\u4EA4\u6613\u65E5"),type:"bar",data:s.counts,itemStyle:{color:c=>Number(s.bins[c.dataIndex])>=0?o.upAlpha:o.downAlpha,borderRadius:[2,2,0,0]}}]}}function la(e,u,i){let s=e&&e.latest_holdings||[];if(!s.length)return null;let o=new Map;for(let x of s){let f=(x.industry||"").trim()||d("Other","\u5176\u4ED6");o.set(f,(o.get(f)||0)+(Number(x.weight)||100/s.length))}if(o.size<1)return null;let c=rt(u,i),g=[...o.entries()].sort((x,f)=>x[1]-f[1]).slice(-10);return{tooltip:{trigger:"axis",axisPointer:{type:"shadow"},backgroundColor:c.tooltipBg,borderColor:c.border,textStyle:{color:c.fg,fontSize:11}},grid:{left:86,right:24,top:12,bottom:22},xAxis:{type:"value",splitLine:{lineStyle:{color:c.grid}},axisLabel:{color:c.muted,fontSize:10,formatter:"{value}%"}},yAxis:{type:"category",data:g.map(x=>x[0]),axisLine:{lineStyle:{color:c.border}},axisLabel:{color:c.fg,fontSize:10.5}},series:[{name:d("Weight","\u6743\u91CD"),type:"bar",barMaxWidth:14,data:g.map(x=>Number(x[1].toFixed(1))),itemStyle:{color:c.accent,borderRadius:[0,3,3,0]}}]}}function ra(e,u,i){let s=e&&e.feature_importance||[];if(!s.length)return{};let o=rt(u,i),c=[...s].reverse();return{tooltip:{trigger:"axis",axisPointer:{type:"shadow"},backgroundColor:o.tooltipBg,borderColor:o.border,textStyle:{color:o.fg,fontSize:11}},grid:{left:150,right:24,top:8,bottom:20},xAxis:{type:"value",splitLine:{lineStyle:{color:o.grid}},axisLabel:{color:o.muted,fontSize:10,formatter:"{value}%"}},yAxis:{type:"category",data:c.map(g=>g.name||g.factor_id),axisLine:{lineStyle:{color:o.border}},axisLabel:{color:o.fg,fontSize:10.5}},series:[{name:d("Share","\u5360\u6BD4"),type:"bar",data:c.map(g=>g.importance_pct),itemStyle:{color:o.accent,borderRadius:[0,3,3,0]},barMaxWidth:13}]}}function ca(e,u,i,s){if(!e)return{};let o=rt(i,s),c=u==="return"?e.return_grid:u==="maxdd"?e.maxdd_grid:e.sharpe_grid,g=c.map(T=>T[2]).filter(T=>T!=null),x=g.length?Math.min(...g):-1,f=g.length?Math.max(...g):1,k=s==="intl"?["#d92d20","#f59e0b","#94a3b8","#22c55e","#0f9d58"]:["#0f9d58","#64748b","#f59e0b","#ef4444","#d92d20"];return{tooltip:{position:"top",backgroundColor:o.tooltipBg,borderColor:o.border,textStyle:{color:o.fg,fontSize:11},formatter:T=>{let[R,$,F]=T.value;if(F==null)return"-";let p=u==="sharpe"?"":"%";return`${e.x_label} ${e.x_vals[R]} \xB7 ${e.y_label} ${e.y_vals[$]}: <b>${F}${p}</b>`}},grid:{left:62,right:56,top:16,bottom:38},xAxis:{type:"category",name:e.x_label,nameLocation:"middle",nameGap:22,data:e.x_vals.map(String),axisLabel:{color:o.muted,fontSize:10.5}},yAxis:{type:"category",name:e.y_label,data:e.y_vals.map(String),axisLabel:{color:o.muted,fontSize:10.5}},visualMap:{min:x,max:f===x?x+1:f,calculable:!0,orient:"vertical",right:4,top:"center",textStyle:{color:o.muted,fontSize:10},inRange:{color:k}},series:[{name:u,type:"heatmap",data:c,label:{show:!0,fontSize:10,color:"#fff",formatter:T=>T.value[2]==null?"":String(T.value[2])}}]}}function da(e,u,i){if(!e||!e.quantile_nav||!e.quantile_nav.dates||!e.quantile_nav.dates.length)return{};let s=rt(u,i),o=[s.down,"#f97316","#94a3b8","#38bdf8",s.accent,"#6366f1","#8b5cf6","#ec4899","#14b8a6",s.up],c=Object.keys(e.quantile_nav.curves||{}),g=c.map((x,f)=>({name:x,type:"line",data:e.quantile_nav.curves[x],showSymbol:!1,lineStyle:{width:f===0||f===c.length-1?2:1.15,color:f===0?s.down:f===c.length-1?s.up:o[(f+1)%o.length]}}));return e.quantile_nav.long_short&&e.quantile_nav.long_short.length&&g.push({name:d("Long-Short","\u591A\u7A7A"),type:"line",data:e.quantile_nav.long_short,showSymbol:!1,lineStyle:{width:1.8,type:"dashed",color:s.accent}}),{tooltip:{trigger:"axis",backgroundColor:s.tooltipBg,borderColor:s.border,textStyle:{color:s.fg,fontSize:11}},legend:{top:2,left:8,type:"scroll",itemWidth:11,itemHeight:3,textStyle:{color:s.muted,fontSize:10}},grid:{left:44,right:14,top:28,bottom:22},xAxis:{type:"category",data:e.quantile_nav.dates,boundaryGap:!1,axisLine:{lineStyle:{color:s.border}},axisLabel:{color:s.muted,fontSize:10}},yAxis:{type:"value",scale:!0,splitLine:{lineStyle:{color:s.grid}},axisLabel:{color:s.muted,fontSize:10}},series:g}}function ba(e,u,i){let s=e&&e.quantile_bars||[];if(!s.length)return{};let o=rt(u,i);return{tooltip:{trigger:"axis",backgroundColor:o.tooltipBg,borderColor:o.border,textStyle:{color:o.fg,fontSize:11}},grid:{left:46,right:14,top:18,bottom:24},xAxis:{type:"category",data:s.map(c=>c.quantile||c.label||`Q${c.q}`),axisLine:{lineStyle:{color:o.border}},axisLabel:{color:o.muted,fontSize:10.5}},yAxis:{type:"value",splitNumber:3,splitLine:{lineStyle:{color:o.grid}},axisLabel:{color:o.muted,fontSize:10,formatter:"{value} bps"}},series:[{name:d("Mean Ret","\u5747\u503C\u6536\u76CA"),type:"bar",barMaxWidth:28,data:s.map(c=>c.mean_bps!=null?c.mean_bps:c.value),itemStyle:{color:c=>Number(c.value)>=0?o.upAlpha:o.downAlpha,borderRadius:[3,3,0,0]}}]}}function ua(e,u,i){let s=e&&e.summary||[];if(!s.length)return{};let o=rt(u,i);return{tooltip:{trigger:"axis",backgroundColor:o.tooltipBg,borderColor:o.border,textStyle:{color:o.fg,fontSize:11}},legend:{top:2,left:8,itemWidth:12,itemHeight:3,textStyle:{color:o.muted,fontSize:10.5}},grid:{left:44,right:42,top:28,bottom:22},xAxis:{type:"category",data:s.map(c=>c.period),axisLine:{lineStyle:{color:o.border}},axisLabel:{color:o.muted,fontSize:10.5}},yAxis:[{type:"value",splitNumber:3,splitLine:{lineStyle:{color:o.grid}},axisLabel:{color:o.muted,fontSize:10}},{type:"value",splitNumber:3,splitLine:{show:!1},axisLabel:{color:o.muted,fontSize:10}}],series:[{name:"RankIC",type:"bar",barMaxWidth:24,data:s.map(c=>c.ic_mean),itemStyle:{color:c=>Number(c.value)>=0?o.upAlpha:o.downAlpha,borderRadius:[3,3,0,0]}},{name:"ICIR",type:"line",yAxisIndex:1,data:s.map(c=>c.icir),lineStyle:{width:1.8,color:o.accent}}]}}function pa(e,u,i){if(!e||!e.ic_series||!e.ic_series.dates)return{};let s=rt(u,i);return{tooltip:{trigger:"axis",backgroundColor:s.tooltipBg,borderColor:s.border,textStyle:{color:s.fg,fontSize:11}},legend:{top:2,left:8,itemWidth:12,itemHeight:3,textStyle:{color:s.muted,fontSize:10.5}},grid:{left:42,right:42,top:28,bottom:22},xAxis:{type:"category",data:e.ic_series.dates,axisLine:{lineStyle:{color:s.border}},axisLabel:{color:s.muted,fontSize:10}},yAxis:[{type:"value",splitNumber:3,splitLine:{lineStyle:{color:s.grid}},axisLabel:{color:s.muted,fontSize:10}},{type:"value",splitNumber:3,splitLine:{show:!1},axisLabel:{color:s.muted,fontSize:10}}],series:[{name:d("Daily IC","\u65E5IC"),type:"bar",data:e.ic_series.ic,itemStyle:{color:o=>Number(o.value)>=0?s.upAlpha:s.downAlpha}},{name:d("20D MA","20\u65E5\u5747\u503C"),type:"line",data:e.ic_series.ma20,showSymbol:!1,lineStyle:{width:1.4,color:s.accent}},{name:d("Cum IC","\u7D2F\u8BA1IC"),type:"line",yAxisIndex:1,data:e.ic_series.cum,showSymbol:!1,lineStyle:{width:1.7,color:"#f59e0b"}}]}}function ma(e,u,i){let s=e&&e.factor_hist;if(!s||!s.bins||!s.bins.length)return{};let o=rt(u,i);return{tooltip:{trigger:"axis",backgroundColor:o.tooltipBg,borderColor:o.border,textStyle:{color:o.fg,fontSize:11}},grid:{left:38,right:14,top:18,bottom:24},xAxis:{type:"category",data:s.bins,axisLine:{lineStyle:{color:o.border}},axisLabel:{color:o.muted,fontSize:10}},yAxis:{type:"value",splitNumber:3,splitLine:{lineStyle:{color:o.grid}},axisLabel:{color:o.muted,fontSize:10}},series:[{name:d("Symbols","\u6807\u7684\u6570"),type:"bar",data:s.counts,itemStyle:{color:o.accent,borderRadius:[2,2,0,0]}}]}}function va(e,u,i){if(!e||!e.names||!e.names.length)return{};let s=rt(u,i);return{tooltip:{backgroundColor:s.tooltipBg,borderColor:s.border,textStyle:{color:s.fg,fontSize:11},formatter:o=>`${e.names[o.value[0]]} \xD7 ${e.names[o.value[1]]}: <b>${o.value[2]}</b>`},grid:{left:96,right:44,top:14,bottom:68},xAxis:{type:"category",data:e.names,axisLabel:{rotate:32,fontSize:10,color:s.muted}},yAxis:{type:"category",data:e.names,axisLabel:{fontSize:10,color:s.muted}},visualMap:{min:-1,max:1,right:4,top:"center",textStyle:{color:s.muted,fontSize:10},inRange:{color:[s.down,u?"#1e293b":"#f8fafc",s.up]}},series:[{type:"heatmap",data:e.matrix,label:{show:!0,fontSize:10,color:s.fg}}]}}var Da='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="M8 1.8l1.35 3.65L13 6.8l-3.65 1.35L8 11.8l-1.35-3.65L3 6.8l3.65-1.35L8 1.8z"/><path d="M12.7 11.2l.55 1.5 1.5.55-1.5.55-.55 1.5-.55-1.5-1.5-.55 1.5-.55.55-1.5z"/></svg>',fa={name:"WorkbenchView",components:{O2Echarts:Qt,SymbolPicker:Xe,TradeKlineReplay:sa,QuantStatsSyncedChart:na},props:{dark:{type:Boolean,default:!1},colorScheme:{type:String,default:"cn"},watchlist:{type:Array,default:()=>[]},showRunsRail:{type:Boolean,default:!0},showRightRail:{type:Boolean,default:!0},showBottomDock:{type:Boolean,default:!0},leftWidth:{type:Number,default:236},rightWidth:{type:Number,default:316},dockHeight:{type:Number,default:210},btForm:{type:Object,required:!0},btJobs:{type:Array,default:()=>[]},activeBtJob:{type:Object,default:null},activeSweepJob:{type:Object,default:null},compareIds:{type:Array,default:()=>[]},compareRuns:{type:Array,default:()=>[]},pinnedJobIds:{type:Array,default:()=>[]},customJobTitles:{type:Object,default:()=>({})},allFactors:{type:Array,default:()=>[]},vectorbtTemplates:{type:Array,default:()=>[]},universeOptions:{type:Array,default:()=>[]},isBtRunning:{type:Boolean,default:!1},isSweepRunning:{type:Boolean,default:!1}},emits:["update:leftWidth","update:rightWidth","update:dockHeight","select-job","delete-job","toggle-compare","clear-compare","toggle-pin-job","rename-job","restore-job-params","set-quick-date","apply-preset","run-backtest","run-sweep","apply-sweep-cell","export-report","ask-ai","toggle-bottom-dock"],setup(e,{emit:u}){let i=m("all"),s=m("time"),o=m(""),c=m(""),g=m(""),x=m("config"),f=m("equity"),k=m("trades"),T=m("all"),R=m(!1),$=m("ALL"),F=m(null),p=m("sharpe"),H=m(!1),tt=m(null),P=m(null),K=m(null),N=m(""),y=m(null),S=m(!1),w=mt({xMin:4,xMax:28,xStep:4,yMin:20,yMax:120,yStep:20,xLabel:"\u5FEB\u7EBF",yLabel:"\u6162\u7EBF"});function Z(n){let l=oe[n]||oe.dual_ma;w.xLabel=at.value&&l.xLabel_en||l.xLabel,w.xMin=l.xMin,w.xMax=l.xMax,w.xStep=l.xStep,w.yLabel=at.value&&l.yLabel_en||l.yLabel,w.yMin=l.yMin,w.yMax=l.yMax,w.yStep=l.yStep}Z(e.btForm.strategy),lt(()=>Ft.lang,()=>Z(e.btForm.strategy)),lt(()=>e.btForm.strategy,n=>{Z(n),n==="custom_code"&&(H.value=!0)});let z=_(()=>e.activeBtJob&&e.activeBtJob.result&&e.activeBtJob.result.ok?e.activeBtJob.result:null),C=_(()=>e.activeSweepJob&&e.activeSweepJob.result&&e.activeSweepJob.result.ok?e.activeSweepJob.result:null),q=_(()=>e.btForm.engine==="vectorbt"&&e.btForm.strategy!=="etf_momentum_rotation"),E=_(()=>e.btForm.engine==="vectorbt"&&!["factor_timing","custom_code"].includes(e.btForm.strategy)),J=_(()=>Ie(e.activeBtJob)),Q=_(()=>Oe(e.btForm,e.activeBtJob)),r=_(()=>{let n=e.activeBtJob&&e.activeBtJob.params;return n?n.engine==="qlib"?d("Multi-Factor","\u591A\u56E0\u5B50"):n.strategy==="custom_python"?d("Custom","\u81EA\u5B9A\u4E49"):n.strategy==="etf_momentum_rotation"?d("Rotation","\u8F6E\u52A8"):d("Timing","\u62E9\u65F6"):""}),Y=_(()=>{let n=[],l=z.value,L=e.activeBtJob,A=String(L&&e.customJobTitles[L.id]||l&&l.meta&&l.meta.strategy_label||L&&L.title||"");l&&l.series&&l.series.dates&&l.series.dates.length>=2&&n.push({kind:"date",text:`${l.series.dates[0]} \u2192 ${l.series.dates[l.series.dates.length-1]}`});let I=J.value||"";if(I)for(let G of I.split(" \xB7 ")){let st=G.trim();if(!st||A.includes(st))continue;let X=/bps$/i.test(st),et=X?st.replace(/佣金\s*([0-9.]+)\s*\/\s*滑点\s*([0-9.]+)\s*bps/,(Pt,_t,ut)=>d(`Cost ${_t}/${ut} bps`,`\u4F63\u91D1 ${_t} / \u6ED1\u70B9 ${ut} bps`)):st;n.push({kind:X?"cost":"param",text:et})}return n}),M=_(()=>{let n=o.value.trim().toLowerCase(),l=new Set(e.pinnedJobIds||[]);return(e.btJobs||[]).filter(A=>i.value!=="all"&&!(A.engine||"").toLowerCase().includes(i.value)?!1:n?(e.customJobTitles[A.id]||A.title||"").toLowerCase().includes(n):!0).sort((A,I)=>{let G=l.has(A.id)?1:0,st=l.has(I.id)?1:0;if(G!==st)return st-G;if(s.value==="sharpe"){let X=A.summary&&A.summary.sharpe!=null?Number(A.summary.sharpe):-999;return(I.summary&&I.summary.sharpe!=null?Number(I.summary.sharpe):-999)-X}if(s.value==="return"){let X=A.summary&&A.summary.total_return!=null?Number(A.summary.total_return):-9999;return(I.summary&&I.summary.total_return!=null?Number(I.summary.total_return):-9999)-X}return(I.created_at||0)-(A.created_at||0)})}),ot=_(()=>{let n=z.value;if(!n)return[];if(n.kline_replay&&n.kline_replay.symbol)return[{symbol:n.kline_replay.symbol,name:n.kline_replay.name||n.kline_replay.symbol}];let l=new Map;for(let L of n.trades||[])L.symbol&&!l.has(L.symbol)&&l.set(L.symbol,L.name||L.symbol);for(let L of n.latest_holdings||[])L.symbol&&!l.has(L.symbol)&&l.set(L.symbol,L.name||L.symbol);return[...l.entries()].slice(0,40).map(([L,A])=>({symbol:L,name:A}))}),O=_(()=>{let n=z.value;return n?n.kline_replay&&(!N.value||N.value===n.kline_replay.symbol)?n.kline_replay:y.value:null});function dt(n){return n.endsWith(".SH")?"1."+n.slice(0,-3):n.endsWith(".SZ")?"0."+n.slice(0,-3):n.endsWith(".HK")?"116."+n.slice(0,-3).padStart(5,"0"):n}function Mt(n,l,L,A){if(!n.length)return null;let I=2/(l+1),G=n[0].close,st=n.map((X,et)=>(G=et===0?X.close:X.close*I+G*(1-I),{time:X.time,value:Number(G.toFixed(4))}));return{name:A,color:L,data:st}}async function ft(n,l=null){if(!n||!z.value)return;let L=z.value;if(N.value=n,L.kline_replay&&L.kline_replay.symbol===n){y.value=null,l&&(K.value={...l,_ts:Date.now()});return}S.value=!0;try{let A=L.series&&L.series.dates||[],I=A[0]||"",G=A[A.length-1]||"",st=L.meta&&L.meta.interval||"1d",X=await ct(`/api/quant/bars?symbol=${encodeURIComponent(n)}&start=${encodeURIComponent(I)}&end=${encodeURIComponent(G)}&interval=${encodeURIComponent(st)}`),et=X&&X.ok&&Array.isArray(X.bars)?X.bars:null,Pt=X&&X.name||n,_t=X&&X.overlays||[];if(!et){let ut=await ct(`/api/market/kline?secid=${encodeURIComponent(dt(n))}&interval=1d&limit=800`),pt=ut&&(ut.bars||ut.klines)||[];Array.isArray(pt)&&pt.length&&(Pt=ut.name||n,et=pt.map(U=>({time:String(U.time||U.date||"").slice(0,10),open:Number(U.open),high:Number(U.high),low:Number(U.low),close:Number(U.close),volume:Number(U.volume||0)})).filter(U=>U.time&&(!I||U.time>=I)&&(!G||U.time<=G)),_t=[Mt(et,20,"#3b82f6","EMA20"),Mt(et,60,"#f59e0b","EMA60")].filter(Boolean))}if(et&&et.length){let ut=(L.trades||[]).filter(U=>U.symbol===n),pt=[];for(let U of ut)if(U.entry_date&&pt.push({time:U.entry_date,position:"belowBar",shape:"arrowUp",text:`B ${U.entry_price}`}),U.exit_date&&U.status!=="Open"){let Et=Number(U.return_pct||0);pt.push({time:U.exit_date,position:"aboveBar",shape:"arrowDown",text:`S ${Et>=0?"+":""}${Et.toFixed(1)}%`})}pt.sort((U,Et)=>U.time.localeCompare(Et.time)),y.value={symbol:n,name:Pt,bars:et,overlays:_t,markers:pt,subpane:null},l&&(K.value={...l,_ts:Date.now()})}}finally{S.value=!1}}lt(z,n=>{if(F.value=null,y.value=null,N.value=n&&n.kline_replay?n.kline_replay.symbol:"",n&&n.feature_importance&&n.feature_importance.length&&k.value==="trades"&&!(n.trades&&n.trades.length)&&(k.value="importance"),f.value==="kline"&&n&&!n.kline_replay){let l=ot.value[0];l?ft(l.symbol):f.value="equity"}}),lt(()=>e.activeSweepJob,n=>{n&&(n.status==="running"||n.status==="done")&&(f.value="sweep")});function nt(n){if(f.value=n,n==="kline"&&z.value&&!z.value.kline_replay&&!y.value){let l=ot.value[0];l&&ft(l.symbol)}}function bt(n){!n||!n.symbol||(f.value="kline",ft(n.symbol,n))}function Wt(n){!n||!n.start||(f.value="equity",F.value={start:n.start,end:n.recovery,_ts:Date.now()})}function At(n){e.btForm.engine=n,n==="qlib"?(e.btForm.strategy="qlib_multifactor",["hs300","zz500","us_stocks","hk_stocks","all_cn_stocks"].includes(e.btForm.universe)||(e.btForm.universe="hs300"),H.value=!1):e.btForm.strategy==="qlib_multifactor"&&(e.btForm.strategy="dual_ma")}function Bt(n){e.btForm.strategy=n,e.btForm.engine=n==="qlib_multifactor"?"qlib":"vectorbt",n==="custom_code"&&(H.value=!0)}function Yt(n){if(!n)return;let l=String(n.secid||"");l.startsWith("1.")&&/^\d+$/.test(l.slice(2))?e.btForm.symbol=l.slice(2)+".SH":l.startsWith("0.")&&/^\d+$/.test(l.slice(2))?e.btForm.symbol=l.slice(2)+".SZ":l.startsWith("116.")&&/^\d+$/.test(l.slice(4))?e.btForm.symbol=String(parseInt(l.slice(4),10)).padStart(4,"0")+".HK":e.btForm.symbol=n.symbol||l}let V=_(()=>Math.max(1,String(e.btForm.sp.code||"").split(`
`).length));function It(n){if((n.ctrlKey||n.metaKey)&&n.key==="Enter"){n.preventDefault(),u("run-backtest");return}if(n.key==="Tab"){n.preventDefault();let l=n.target,L=l.selectionStart,A=l.selectionEnd,I=e.btForm.sp.code||"";e.btForm.sp.code=I.slice(0,L)+"    "+I.slice(A),requestAnimationFrame(()=>{l.selectionStart=l.selectionEnd=L+4})}}function it(n){P.value&&(P.value.scrollTop=n.target.scrollTop)}function xt(n){let l=tt.value,L=e.btForm.sp.code||"";if(!l){e.btForm.sp.code=L+`
`+n;return}let A=l.selectionStart??L.length,I=l.selectionEnd??L.length;e.btForm.sp.code=L.slice(0,A)+n+L.slice(I),requestAnimationFrame(()=>{l.focus(),l.selectionStart=l.selectionEnd=A+n.length})}function Ot(){let n=(l,L,A)=>{let I=[],G=Math.max(1,Number(A)||1),st=Number(l)||1,X=Math.max(st+G,Number(L)||st+G*4);for(let et=st;et<=X&&I.length<12;et+=G)I.push(Math.round(et));return I};u("run-sweep",{x_vals:n(w.xMin,w.xMax,w.xStep),y_vals:n(w.yMin,w.yMax,w.yStep)})}function jt(n){n.preventDefault();let l=n.clientX,L=e.leftWidth,A=G=>u("update:leftWidth",Math.max(190,Math.min(350,L+(G.clientX-l)))),I=()=>{window.removeEventListener("pointermove",A),window.removeEventListener("pointerup",I)};window.addEventListener("pointermove",A),window.addEventListener("pointerup",I)}function Dt(n){n.preventDefault();let l=n.clientX,L=e.rightWidth,A=G=>u("update:rightWidth",Math.max(276,Math.min(440,L+(l-G.clientX)))),I=()=>{window.removeEventListener("pointermove",A),window.removeEventListener("pointerup",I)};window.addEventListener("pointermove",A),window.addEventListener("pointerup",I)}function Xt(n){n.preventDefault();let l=n.clientY,L=e.dockHeight,A=G=>u("update:dockHeight",Math.max(130,Math.min(460,L+(l-G.clientY)))),I=()=>{window.removeEventListener("pointermove",A),window.removeEventListener("pointerup",I)};window.addEventListener("pointermove",A),window.addEventListener("pointerup",I)}function kt(n){c.value=n.id,g.value=e.customJobTitles[n.id]||n.title||""}function Ct(n){if(c.value!==n.id)return;let l=g.value.trim();u("rename-job",{id:n.id,title:l}),c.value=""}let wt=_(()=>{let n=[...z.value&&z.value.trades||[]].reverse();return T.value==="win"?n.filter(l=>Number(l.return_pct)>0):T.value==="loss"?n.filter(l=>Number(l.return_pct)<=0):n}),ht=_(()=>e.activeBtJob?[e.activeBtJob,...e.compareRuns||[]]:[]),yt=_(()=>De(ht.value)),Nt=_(()=>oa(z.value,e.dark,e.colorScheme)),Jt=_(()=>ia(z.value,e.dark,e.colorScheme)),gt=_(()=>la(z.value,e.dark,e.colorScheme)),Zt=_(()=>ra(z.value,e.dark,e.colorScheme)),te=_(()=>ca(C.value,p.value,e.dark,e.colorScheme));function ee(n){if(n==null)return{};let l=Math.min(.28,Math.abs(Number(n))/18+.04).toFixed(2),L=Number(n)>=0;return e.colorScheme==="intl"?{background:L?`rgba(15,157,88,${l})`:`rgba(217,45,32,${l})`}:{background:L?`rgba(217,45,32,${l})`:`rgba(15,157,88,${l})`}}return{ICONS:Ht,STRATEGY_PRESETS:ge,QUICK_SYMBOLS:xe,BENCHMARK_OPTIONS:ke,INTERVAL_OPTIONS:we,FACTOR_SETS:Le,CODE_SNIPPETS:ye,runsFilter:i,runsSort:s,runsQuery:o,editingJobId:c,editingTitle:g,displayJobs:M,rightRailMode:x,mainView:f,dockTab:k,tradeFilter:T,equityLogScale:R,equityRange:$,equityFocusRange:F,sweepMetric:p,sweepCfg:w,showCodePane:H,codeAreaRef:tt,codeGutterRef:P,codeLineCount:V,focusedTrade:K,selectedKlineSymbol:N,klineSymbolOptions:ot,activeReplay:O,klineLoading:S,btResult:z,sweepResult:C,isSingleAssetStrategy:q,canSweep:E,jobSnapshotText:J,jobEngineTag:r,jobMetaChips:Y,isFormDirty:Q,L:d,isEn:at,SPARKLE_ICO:Da,filteredTrades:wt,allComparedJobs:ht,compareDiffRows:yt,rollingChartOpt:Nt,retHistOpt:Jt,industryExposureOpt:gt,importanceChartOpt:Zt,sweepHeatmapOpt:te,onSwitchMainView:nt,loadSymbolReplay:ft,onClickTradeRow:bt,onClickDrawdownRow:Wt,selectEngine:At,onStrategyChange:Bt,onPickSymbol:Yt,onCodeKeydown:It,onCodeScroll:it,insertCodeSnippet:xt,triggerSweep:Ot,startResizeLeft:jt,startResizeRight:Dt,startResizeDock:Xt,startEditJobTitle:kt,commitEditJobTitle:Ct,monthlyCellStyle:ee,fmtSigned:Kt,clsVal:Ut}},template:`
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
  `};var ha={name:"FactorLabView",components:{O2Echarts:Qt},props:{dark:{type:Boolean,default:!1},colorScheme:{type:String,default:"cn"},leftWidthPct:{type:Number,default:44},allFactors:{type:Array,default:()=>[]},leaderboardMap:{type:Object,default:()=>({})},universeOptions:{type:Array,default:()=>[]},evalForm:{type:Object,required:!0},selectedFactorId:{type:String,default:""},useCustomExpr:{type:Boolean,default:!1},customFactorExpr:{type:String,default:""},factorBasket:{type:Array,default:()=>[]},evalResult:{type:Object,default:null},activeBatchJob:{type:Object,default:null},activeEvalJob:{type:Object,default:null},isBatchRunning:{type:Boolean,default:!1},isEvalRunning:{type:Boolean,default:!1},corrModalOpen:{type:Boolean,default:!1},corrLoading:{type:Boolean,default:!1},corrResult:{type:Object,default:null}},emits:["update:leftWidthPct","update:selectedFactorId","update:useCustomExpr","update:customFactorExpr","update:corrModalOpen","select-factor","run-eval","run-batch","save-custom-factor","delete-custom-factor","toggle-basket","clear-basket","open-corr","send-basket-qlib","send-factor-timing"],setup(e,{emit:u}){let i=m(null),s=m("ALL"),o=m(""),c=m("abs_icir"),g=m("desc"),x=m(5),f=m(""),k=m("series"),T=m("stocks"),R=m(null),$=m(!!e.useCustomExpr),F=_(()=>{let E=o.value.trim().toLowerCase(),J=(e.allFactors||[]).filter(Y=>s.value!=="ALL"&&Y.family!==s.value?!1:E?(Y.id||"").toLowerCase().includes(E)||(Y.name||"").toLowerCase().includes(E)||(Y.formula||"").toLowerCase().includes(E):!0).map(Y=>{let M=e.leaderboardMap[Y.id]||null;return{...Y,ic_1d:M?M.ic_1d:null,ic_mean:M?M.ic_mean:null,icir:M?M.icir:null,abs_icir:M?Math.abs(M.icir||0):-1,ic_win_rate:M?M.ic_win_rate:null,ls_spread_bps:M?M.ls_spread_bps:null,turnover_pct:M?M.turnover_pct:null}}),Q=c.value,r=g.value==="asc"?1:-1;return J.sort((Y,M)=>{let ot=Y[Q]==null?-999999:Number(Y[Q]),O=M[Q]==null?-999999:Number(M[Q]);return ot===O?String(Y.id).localeCompare(String(M.id)):(ot-O)*r}),J});function p(E){c.value===E?g.value=g.value==="desc"?"asc":"desc":(c.value=E,g.value="desc")}let H=_(()=>e.useCustomExpr?{id:"custom",name:f.value.trim()||d("Custom Expression","\u81EA\u5B9A\u4E49\u8868\u8FBE\u5F0F"),formula:e.customFactorExpr}:(e.allFactors||[]).find(E=>E.id===e.selectedFactorId)||null),tt=_(()=>{let E=e.evalResult&&e.evalResult.summary||[];if(!E.length)return null;let J=E.find(r=>r.period==="5D")||E[0];return{ic1d:(E.find(r=>r.period==="1D")||J).ic_mean,ic5d:J.ic_mean,icir:J.icir,winRate:J.ic_win_rate,spreadBps:J.ls_spread_bps,turnover:J.top_turnover_pct}});function P(E){let J=e.customFactorExpr||"",Q=R.value;if(u("update:useCustomExpr",!0),!Q){u("update:customFactorExpr",J?`${J} ${E}`:E);return}let r=Q.selectionStart??J.length,Y=Q.selectionEnd??J.length,M=J.slice(0,r)+E+J.slice(Y);u("update:customFactorExpr",M),requestAnimationFrame(()=>{Q.focus(),Q.selectionStart=Q.selectionEnd=r+E.length})}function K(E){f.value=E.name,u("update:useCustomExpr",!0),u("update:customFactorExpr",E.expr)}function N(){let E=(e.customFactorExpr||"").trim();E&&(u("save-custom-factor",{name:f.value.trim()||E.slice(0,20),expr:E}),f.value="")}function y(E){E.preventDefault();let J=i.value;if(!J)return;let Q=J.getBoundingClientRect(),r=M=>{let ot=(M.clientX-Q.left)/Math.max(1,Q.width)*100;u("update:leftWidthPct",Math.max(32,Math.min(62,Math.round(ot*10)/10)))},Y=()=>{window.removeEventListener("pointermove",r),window.removeEventListener("pointerup",Y)};window.addEventListener("pointermove",r),window.addEventListener("pointerup",Y)}let S=_(()=>da(e.evalResult,e.dark,e.colorScheme)),w=_(()=>ba(e.evalResult,e.dark,e.colorScheme)),Z=_(()=>ua(e.evalResult,e.dark,e.colorScheme)),z=_(()=>pa(e.evalResult,e.dark,e.colorScheme)),C=_(()=>ma(e.evalResult,e.dark,e.colorScheme)),q=_(()=>va(e.corrResult,e.dark,e.colorScheme));return{FACTOR_FAMILIES:Fe,FORMULA_OPS:Re,FORMULA_FIELDS:Ce,FORMULA_EXAMPLES:Ee,containerRef:i,formulaRef:R,factorFamily:s,factorSearch:o,factorSortKey:c,factorSortDir:g,batchHorizon:x,newCustomName:f,icPanelTab:k,crossPanelTab:T,formulaStudioOpen:$,sortedRows:F,activeFactorMeta:H,primarySummary:tt,quantileNavOpt:S,quantileBarOpt:w,icDecayOpt:Z,icSeriesOpt:z,factorHistOpt:C,corrHeatmapOpt:q,toggleSort:p,insertToken:P,applyExample:K,handleSaveCustom:N,startSplitResize:y,fmtSigned:Kt,clsVal:Ut,L:d,isEn:at}},template:`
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
  `};var ya={name:"WarehouseView",props:{envStatus:{type:Object,required:!0},storeSymbols:{type:Array,default:()=>[]},syncForm:{type:Object,required:!0},autoSync:{type:Object,default:()=>({enabled:!0,cn_time:"16:30",us_time:"06:30",last_cn_date:"",last_us_date:""})},isSyncRunning:{type:Boolean,default:!1},activeSyncJob:{type:Object,default:null},resumableSync:{type:Object,default:null}},emits:["toggle-scope","apply-sync-preset","import-watchlist","run-sync","run-incremental","save-auto-sync","stop-sync","refresh-symbols","pick-backtest-symbol"],setup(e){let u=m("ALL"),i=m(""),s=m(150);lt([u,i],()=>{s.value=150});let o=_(()=>{let T=1;for(let R of e.storeSymbols||[])(R.rows||0)>T&&(T=R.rows);return T}),c=_(()=>{let T=i.value.trim().toLowerCase();return(e.storeSymbols||[]).filter(R=>u.value!=="ALL"&&R.market!==u.value?!1:T?(R.symbol||"").toLowerCase().includes(T)||(R.name||"").toLowerCase().includes(T)||(R.industry||"").toLowerCase().includes(T):!0)}),g=_(()=>c.value.slice(0,s.value));function x(){s.value+=200}let f=_(()=>[{k:"ALL",l:d("All","\u5168\u90E8")},{k:"CN_STOCK",l:d("CN Stock","A\u80A1")},{k:"CN_ETF",l:d("CN ETF","A\u80A1ETF")},{k:"HK_STOCK",l:d("HK Stock","\u6E2F\u80A1")},{k:"US_STOCK",l:d("US Stock","\u7F8E\u80A1")},{k:"US_ETF",l:d("US ETF","\u7F8E\u80A1ETF")},{k:"GLOBAL",l:d("Global","\u5168\u7403")}]);function k(T){return(at.value?ze[T]:$e[T])||T||"-"}return{CN_TIER_OPTIONS:_e,SYNC_PRESETS:Se,marketTabs:f,marketFilter:u,symbolSearch:i,displayLimit:s,maxBarsCount:o,filteredSymbols:c,visibleSymbols:g,loadMoreSymbols:x,marketText:k,L:d,isEn:at}},template:`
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
  `};var Fs={name:"BacktestLab",components:{WorkbenchView:fa,FactorLabView:ha,WarehouseView:ya},props:{dark:{type:Boolean,default:!1},watchlist:{type:Array,default:()=>[]}},emits:["ask-ai"],setup(e,{emit:u}){ta();let i=Te(),s=m(i.mode||"workbench"),o=_({get:()=>ie.scheme,set:t=>ie.setScheme(t)}),c=Number(i.layoutVersion||0)>=2,g=m(c?i.showRunsRail===!0:!1),x=m(i.showRightRail!==!1),f=m(c?i.showBottomDock===!0:!1),k=m(Number(i.leftWidth)||236),T=m(Number(i.rightWidth)||316),R=m(Number(i.dockHeight)||210),$=m(Number(i.factorLeftPct)||44),F=_(()=>!g.value&&!x.value&&!f.value),p=null;function H(){if(F.value){let t=p||{l:!0,r:!0,d:!0};g.value=t.l,x.value=t.r,f.value=t.d}else p={l:g.value,r:x.value,d:f.value},g.value=!1,x.value=!1,f.value=!1}let tt=m(!1),P=m({ok:!1,python:"",isolated_venv:!1,tushare_ready:!1,packages:{},data_hub:{builtin_available:0,builtin_count:0,external_count:0,tushare_ready:!1},store:{exists:!1,total_rows:0,symbols:0,min_date:"",max_date:"",basic_rows:0,limit_rows:0,bars_5m_rows:0,bars_5m_symbols:0,qlib_bin_ready:!1,disk_mb:0,universes:{},last_sync_at:0},templates:[]}),K=Lt([]),N=Lt([]),y=m([]),S=mt({}),w=m(Array.isArray(i.pinnedJobIds)?i.pinnedJobIds:[]),Z=mt(i.customJobTitles&&typeof i.customJobTitles=="object"?{...i.customJobTitles}:{}),z=Lt(null),C=Lt(null),q=Lt(null),E=Lt(null),J=_(()=>Gt.job),Q=_(()=>Gt.resumable||P.value.resumable_sync||null),r=mt(Be(i.btForm||{})),Y=m([]),M=m(Array.isArray(i.customFactors)?i.customFactors:[]),ot=mt({}),O=m(Array.isArray(i.factorBasket)?i.factorBasket:[]),dt=m("wq_alpha006"),Mt=m(""),ft=m(!1),nt=mt({universe:"hs300",quantiles:5,standardize:!0,flip_sign:!1}),bt=new Map,Wt=m(!1),At=m(!1),Bt=m(null),Yt=_(()=>[...M.value.map(a=>({id:a.id,name:a.name,family:"Custom",category:d("Custom","\u81EA\u5B9A\u4E49"),formula:a.expr,isCustom:!0})),...Y.value]),V=mt({cnEnabled:!0,cnTier:"hs300",cnEtf:!0,include_delisted:!1,cn1d:!0,cn5m:!1,cnFund:!0,cnMoneyflow:!1,hkEnabled:!0,hk1d:!0,hk5m:!1,usEnabled:!0,usStocks:!0,usEtf:!0,us1d:!0,us5m:!1,usFund:!0,globalEnabled:!0,rangeMode:"years",years:5,years_5m:3,start_date:Ae(365*5),end_date:le(),hs300_limit:300,zz500_limit:500,custom_symbols_text:""});function It(t=V){let a=[];return t.cnEnabled&&((t.cn1d||t.cn5m)&&(t.cnTier==="all"?a.push("cn_all"):t.cnTier==="hs300"?a.push("hs300"):t.cnTier==="zz500"&&a.push("zz500"),(t.cnTier==="etf"||t.cnEtf)&&a.push("etf_pool")),t.cn5m&&a.push("cn_5m"),t.cnFund&&t.cnTier!=="etf"&&a.push("cn_fundamentals"),t.cnMoneyflow&&t.cnTier!=="etf"&&a.push("cn_moneyflow")),t.hkEnabled&&(t.hk1d&&a.push("hk_stocks"),t.hk5m&&a.push("hk_5m")),t.usEnabled&&(t.us1d&&(t.usStocks&&a.push("us_stocks"),t.usEtf&&a.push("us_etf")),t.us5m&&a.push("us_5m"),t.usFund&&a.push("us_fundamentals")),t.globalEnabled&&a.push("global"),[...new Set(a)]}let it=mt({enabled:!0,cn_time:"16:30",us_time:"06:30",last_cn_date:"",last_us_date:""}),xt=null;lt(()=>[s.value,o.value,g.value,x.value,f.value,k.value,T.value,R.value,$.value,w.value,Z,M.value,O.value,r],()=>{xt&&clearTimeout(xt),xt=setTimeout(()=>{Me({layoutVersion:2,mode:s.value,colorScheme:o.value,showRunsRail:g.value,showRightRail:x.value,showBottomDock:f.value,leftWidth:k.value,rightWidth:T.value,dockHeight:R.value,factorLeftPct:$.value,pinnedJobIds:[...w.value],customJobTitles:{...Z},customFactors:[...M.value],factorBasket:[...O.value],btForm:JSON.parse(JSON.stringify(r))})},280)},{deep:!0});function Ot(t,a){return`${nt.universe}|${nt.quantiles}|${nt.standardize?1:0}|${nt.flip_sign?1:0}|${a?"expr:"+a.trim():t}`}async function jt(t=!1){tt.value=!0;try{let a=await ct("/api/quant/status"+(t?"?force=1":""));a&&a.ok&&(P.value={...P.value,...a},a.auto_sync&&(it.enabled=a.auto_sync.enabled!==!1,it.cn_time=a.auto_sync.cn_time||"16:30",it.us_time=a.auto_sync.us_time||"06:30",it.last_cn_date=a.auto_sync.last_cn_date||"",it.last_us_date=a.auto_sync.last_us_date||""),!r.start_date&&a.store&&a.store.min_date&&(r.start_date=a.store.min_date),!r.end_date&&a.store&&a.store.max_date&&(r.end_date=a.store.max_date))}finally{tt.value=!1}}async function Dt(){let t=await ct("/api/quant/symbols");t&&t.ok&&Array.isArray(t.items)&&(K.value=t.items)}async function Xt(){let t=await ct("/api/quant/factors");t&&t.ok&&Array.isArray(t.items)&&(Y.value=t.items)}async function kt(){let t=await ct("/api/quant/leaderboard?universe="+encodeURIComponent(nt.universe));if(t&&t.ok&&Array.isArray(t.items)){for(let a of Object.keys(ot))delete ot[a];for(let a of t.items)ot[a.factor_id]=a}}async function Ct(t,a=!1){let b=await ct("/api/quant/job/"+encodeURIComponent(t));if(!b||!b.ok||!b.job)return;let h=b.job;if(h.job_type==="backtest")z.value=h,S[h.id]=h,a&&(s.value="workbench");else if(h.job_type==="factor_eval"){if(q.value=h,h.result&&h.result.ok&&h.params){let v=`${h.params.universe||"hs300"}|${h.params.quantiles||5}|${h.params.standardize!==!1?1:0}|${h.params.flip_sign?1:0}|${h.params.custom_expr?"expr:"+h.params.custom_expr.trim():h.params.factor_id}`;bt.set(v,h)}a&&(s.value="factors")}else h.job_type==="param_sweep"&&(C.value=h,a&&(s.value="workbench"))}async function wt(){let t=await ct("/api/quant/jobs?limit=60");if(!t||!t.ok||!Array.isArray(t.items))return;N.value=t.items;let a=!1,b=t.items.find(j=>j.job_type==="backtest"&&(j.status==="pending"||j.status==="running"));if(b)z.value=b,a=!0;else if(!z.value){let j=t.items.find(D=>D.job_type==="backtest"&&D.status==="done");j&&await Ct(j.id,!1)}let h=t.items.find(j=>j.job_type==="factor_eval"&&(j.status==="pending"||j.status==="running"));if(h)q.value=h,a=!0;else if(!q.value){let j=t.items.find(D=>D.job_type==="factor_eval"&&D.status==="done");j&&(await Ct(j.id,!1),q.value&&q.value.result&&q.value.result.factor_id&&q.value.result.factor_id!=="custom"&&(dt.value=q.value.result.factor_id))}let v=t.items.find(j=>j.job_type==="param_sweep"&&(j.status==="pending"||j.status==="running"));v&&(C.value=v,a=!0);let B=t.items.find(j=>j.job_type==="factor_batch"&&(j.status==="pending"||j.status==="running"));B&&(E.value=B,a=!0),a&&gt()}let ht=null,yt=!0;function Nt(){ht&&(clearInterval(ht),ht=null)}let Jt=!1;function gt(){ht||!yt||(ht=setInterval(async()=>{if(Jt||typeof document<"u"&&document.hidden)return;let t=[z.value,C.value,q.value,E.value].filter(a=>a&&(a.status==="pending"||a.status==="running"));if(!t.length){Nt();return}Jt=!0;try{let a=!1;for(let b of t){let h=await ct("/api/quant/job/"+encodeURIComponent(b.id));if(!h||!h.ok||!h.job)continue;let v=me(h.job);if(v.job_type==="backtest"?z.value=v:v.job_type==="param_sweep"?C.value=v:v.job_type==="factor_eval"?q.value=v:v.job_type==="factor_batch"&&(E.value=v),v.status==="done"||v.status==="failed")if(a=!0,v.status==="done"){if(v.job_type==="backtest"){S[v.id]=v;let B=Object.keys(S);B.length>16&&delete S[B[0]],W.success(d("Backtest complete","\u56DE\u6D4B\u5B8C\u6210"))}else if(v.job_type==="param_sweep")W.success(d("Parameter sweep complete","\u53C2\u6570\u626B\u63CF\u5B8C\u6210"));else if(v.job_type==="factor_batch")kt(),W.success(d("Batch evaluation complete","\u6279\u91CF\u68C0\u9A8C\u5B8C\u6210"));else if(v.job_type==="factor_eval"){if(v.params){let B=Ot(v.params.factor_id,v.params.custom_expr);bt.size>=24&&bt.delete(bt.keys().next().value),bt.set(B,v)}kt(),W.success(d("Factor evaluation complete","\u56E0\u5B50\u68C0\u9A8C\u5B8C\u6210"))}}else v.error&&W.error(String(v.error).slice(0,120))}a&&wt()}finally{Jt=!1}},1050))}function Zt(t){let a=P.value.store&&P.value.store.max_date||le(),b=P.value.store&&P.value.store.min_date||"";if(t==="ALL"){r.start_date=b,r.end_date=a;return}let v={"6M":183,"1Y":365,"2Y":730,"3Y":1095,"5Y":1826}[t]||365,B=new Date(a+"T00:00:00"),j=new Date(B.getTime()-v*864e5),D=St=>String(St).padStart(2,"0"),$t=`${j.getFullYear()}-${D(j.getMonth()+1)}-${D(j.getDate())}`;r.start_date=b&&$t<b?b:$t,r.end_date=a}function te(t){t.apply(r),W.info(d(`Loaded ${t.title_en||t.title}`,`\u5DF2\u8F7D\u5165 ${t.title}`))}function ee(t){je(r,t)&&(x.value=!0,W.success(d("Experiment parameters restored","\u5DF2\u56DE\u586B\u5B9E\u9A8C\u53C2\u6570")))}async function n(){if(!P.value.store||!P.value.store.exists){W.warning(d("Please sync local data first","\u8BF7\u5148\u540C\u6B65\u672C\u5730\u6570\u636E")),s.value="data";return}let t={...r.sp};if(r.strategy==="factor_timing"){let b=M.value.find(h=>h.id===r.sp.factor_id);t.custom_expr=b?b.expr:""}r.engine==="qlib"&&r.custom_factor_ids.length&&(t.factor_ids=[...r.custom_factor_ids],t.factor_set=`basket_${r.custom_factor_ids.length}`,t.custom_factors=M.value.filter(b=>r.custom_factor_ids.includes(b.id)));let a=await Rt("/api/quant/backtest",{engine:r.engine,strategy:r.strategy,interval:r.engine==="vectorbt"&&r.interval||"1d",symbol:r.symbol,universe:r.universe,benchmark:r.benchmark,start_date:r.start_date,end_date:r.end_date,init_cash:r.init_cash,fees_bps:r.fees_bps,stamp_duty_bps:r.stamp_duty_bps,slippage_bps:r.slippage_bps,stop_loss_pct:r.stop_loss_pct,take_profit_pct:r.take_profit_pct,strategy_params:t});if(!a||!a.ok)return W.error(a&&a.error||d("Backtest submission failed","\u56DE\u6D4B\u63D0\u4EA4\u5931\u8D25"));z.value={id:a.job_id,job_type:"backtest",title:a.title,engine:a.engine,status:"pending",progress:4,stage:d("Starting backtest engine","\u542F\u52A8\u56DE\u6D4B\u5F15\u64CE")},gt(),wt()}async function l(t={}){if(r.engine!=="vectorbt"||["factor_timing","custom_code"].includes(r.strategy))return;let a=await Rt("/api/quant/sweep",{strategy:r.strategy,symbol:r.symbol,universe:r.universe,start_date:r.start_date,end_date:r.end_date,fees_bps:r.fees_bps,slippage_bps:r.slippage_bps,strategy_params:{...r.sp},...t});if(!a||!a.ok)return W.error(a&&a.error||d("Parameter sweep submission failed","\u53C2\u6570\u626B\u63CF\u63D0\u4EA4\u5931\u8D25"));C.value={id:a.job_id,job_type:"param_sweep",title:a.title,status:"pending",progress:5,stage:d("Scanning parameter grid","\u626B\u63CF\u53C2\u6570\u7F51\u683C")},gt()}function L(t){let a=C.value&&C.value.result;if(!a||!t||!Array.isArray(t.value))return;let[b,h,v]=t.value;if(v==null)return;let B=a.x_vals[b],j=a.y_vals[h];r.sp[a.x_key]=B,r.sp[a.y_key]=j,x.value=!0,W.success(d(`Applied ${a.x_label}=${B} \xB7 ${a.y_label}=${j}`,`\u5DF2\u586B\u5165 ${a.x_label}=${B} \xB7 ${a.y_label}=${j}`))}async function A(t={}){let a=t.custom?!0:ft.value,b=dt.value,h=a?Mt.value.trim():"";if(a)b="custom";else{let j=M.value.find(D=>D.id===b);j&&(h=j.expr,b="custom")}let v=Ot(b,h);if(!t.force&&bt.has(v)){q.value=bt.get(v);return}let B=await Rt("/api/quant/factor_eval",{factor_id:b,custom_expr:h,universe:nt.universe,quantiles:nt.quantiles,standardize:nt.standardize,flip_sign:nt.flip_sign});if(!B||!B.ok)return W.error(B&&B.error||d("Factor evaluation failed","\u56E0\u5B50\u68C0\u9A8C\u63D0\u4EA4\u5931\u8D25"));q.value={id:B.job_id,job_type:"factor_eval",title:B.title,status:"pending",progress:5,stage:d("Computing quantiles & IC","\u8BA1\u7B97\u5206\u5C42\u4E0E IC")},gt()}function I(t){dt.value=t.id,ft.value=!1;let a=t.isCustom?t.formula:"",b=Ot(t.isCustom?"custom":t.id,a);if(bt.has(b)){q.value=bt.get(b);return}let h=N.value.find(v=>v.job_type==="factor_eval"&&v.status==="done"&&v.params&&(v.params.universe||"hs300")===nt.universe&&(t.isCustom?v.params.custom_expr===t.formula:v.params.factor_id===t.id));h?Ct(h.id,!1):A({force:!0})}async function G({family:t,horizon:a}){let b=await Rt("/api/quant/factor_batch",{family:t,universe:nt.universe,horizon:a||5});if(!b||!b.ok)return W.error(b&&b.error||d("Batch evaluation failed","\u6279\u91CF\u68C0\u9A8C\u63D0\u4EA4\u5931\u8D25"));E.value={id:b.job_id,job_type:"factor_batch",title:b.title,status:"pending",progress:5,stage:d("Scanning factors","\u6279\u91CF\u626B\u63CF\u56E0\u5B50")},gt()}function st({name:t,expr:a}){let b="cf_"+Date.now().toString(36);M.value.unshift({id:b,name:t,expr:a}),dt.value=b,ft.value=!1,W.success(d(`Saved factor ${t}`,`\u5DF2\u4FDD\u5B58\u56E0\u5B50 ${t}`))}function X(t){let a=M.value.findIndex(B=>B.id===t);if(a<0)return;let b=M.value[a],h=O.value.indexOf(t);M.value=M.value.filter(B=>B.id!==t),O.value=O.value.filter(B=>B!==t);let v=se(b.name||b.id);ne({message:d(`Custom factor "${v}" deleted`,`\u81EA\u5B9A\u4E49\u56E0\u5B50\u300C${v}\u300D\u5DF2\u88AB\u5220\u9664`),onUndo(){if(!M.value.some(B=>B.id===b.id)){let B=M.value.slice();B.splice(Math.min(a,B.length),0,b),M.value=B}if(h>=0&&!O.value.includes(t)){let B=O.value.slice();B.splice(Math.min(h,B.length),0,t),O.value=B}}})}function et(t){let a=O.value.indexOf(t);a>=0?O.value.splice(a,1):O.value.push(t)}async function Pt(){if(!(O.value.length<2)){Wt.value=!0,At.value=!0,Bt.value=null;try{let t=await Rt("/api/quant/factor_corr",{factor_ids:O.value,universe:nt.universe,custom_factors:M.value.filter(a=>O.value.includes(a.id))});t&&t.ok?Bt.value=t:W.error(t&&t.error||d("Correlation calculation failed","\u76F8\u5173\u6027\u8BA1\u7B97\u5931\u8D25"))}finally{At.value=!1}}}function _t(){O.value.length&&(r.engine="qlib",r.strategy="qlib_multifactor",r.universe=nt.universe,r.custom_factor_ids=[...O.value],x.value=!0,s.value="workbench",W.success(d(`Loaded ${O.value.length} factors`,`\u5DF2\u8F7D\u5165 ${O.value.length} \u9879\u56E0\u5B50`)))}function ut(t){t&&(r.engine="vectorbt",r.strategy="factor_timing",r.sp.factor_id=t.id,r.custom_factor_ids=[],x.value=!0,s.value="workbench",W.info(d(`Selected timing factor ${t.name}`,`\u5DF2\u9009\u5165\u62E9\u65F6\u56E0\u5B50 ${t.name}`)))}async function pt(t){let a=y.value.indexOf(t.id);if(a>=0){y.value.splice(a,1);return}if(y.value.length>=5)return W.warning(d("Compare up to 5 experiments","\u6700\u591A\u5BF9\u6BD4 5 \u9879\u5B9E\u9A8C"));if(y.value.push(t.id),!S[t.id]){let b=await ct("/api/quant/job/"+encodeURIComponent(t.id));b&&b.ok&&b.job&&(S[t.id]=b.job)}}function U(t){let a=w.value.indexOf(t);a>=0?w.value.splice(a,1):w.value.push(t)}function Et({id:t,title:a}){a?Z[t]=a:delete Z[t]}async function ga(t){let a=N.value.findIndex(D=>D.id===t);if(a<0)return;let b=N.value[a],h=y.value.indexOf(t),v=w.value.indexOf(t),B=z.value&&z.value.id===t?z.value:null;N.value=N.value.filter(D=>D.id!==t),y.value=y.value.filter(D=>D!==t),w.value=w.value.filter(D=>D!==t),B&&(z.value=null);let j=se(Z[t]||b.title||b.strategy||t);ne({message:d(`Backtest "${j}" deleted`,`\u56DE\u6D4B\u8BB0\u5F55\u300C${j}\u300D\u5DF2\u88AB\u5220\u9664`),onUndo(){if(!N.value.some(D=>D.id===b.id)){let D=N.value.slice();D.splice(Math.min(a,D.length),0,b),N.value=D}if(h>=0&&!y.value.includes(t)){let D=y.value.slice();D.splice(Math.min(h,D.length),0,t),y.value=D}if(v>=0&&!w.value.includes(t)){let D=w.value.slice();D.splice(Math.min(v,D.length),0,t),w.value=D}B&&(z.value=B)},async onCommit({flush:D}){let $t=await he("/api/quant/job/delete",{id:t},D);if(!D&&$t&&!$t.ok){if(!N.value.some(St=>St.id===b.id)){let St=N.value.slice();St.splice(Math.min(a,St.length),0,b),N.value=St}W.error($t.error||d("Failed to delete backtest","\u5220\u9664\u56DE\u6D4B\u8BB0\u5F55\u5931\u8D25"))}}})}function xa(t){}function ka(t){t&&typeof t.apply=="function"&&(t.apply(V),W.info(d(`Switched to "${t.label_en||t.label}" preset`,`\u5DF2\u5207\u6362\u5230\u300C${t.label}\u300D\u65B9\u6848`)))}function wa(){let t=e.watchlist||[];if(!t.length)return W.info(d("Watchlist is empty","\u81EA\u9009\u5217\u8868\u4E3A\u7A7A"));let a=t.map(h=>h.secid||h.symbol).filter(Boolean),b=V.custom_symbols_text.trim();V.custom_symbols_text=b?`${b}, ${a.join(", ")}`:a.join(", "),W.success(d(`Imported ${a.length} symbols`,`\u5DF2\u5BFC\u5165 ${a.length} \u53EA\u6807\u7684`))}async function _a(t=null){let a=t&&typeof t=="object"&&t.task_key,b=It(V),h;if(a){let v=t.params||{};h={scopes:Array.isArray(v.scopes)&&v.scopes.length?v.scopes:b,start_date:v.start_date||t.start_date||V.start_date,end_date:v.end_date||t.end_date||V.end_date,years_5m:v.years_5m||Number(V.years_5m)||3,hs300_limit:v.hs300_limit||V.hs300_limit,zz500_limit:v.zz500_limit||V.zz500_limit,custom_symbols:v.custom_symbols||"",resume_task_key:t.task_key}}else{let v=(V.custom_symbols_text||"").trim();if(!b.length&&!v)return W.warning(d("Select at least one market or enter custom symbols","\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u5E02\u573A\u6216\u8F93\u5165\u81EA\u5B9A\u4E49\u4EE3\u7801"));h={scopes:b,include_delisted:!!V.include_delisted,hs300_limit:V.hs300_limit,zz500_limit:V.zz500_limit,years_5m:Number(V.years_5m)||3,custom_symbols:v},V.rangeMode==="custom_dates"?(h.start_date=V.start_date,h.end_date=V.end_date):h.years=Number(V.years)||5}await Pe(h,!!a)}async function Sa(){let t={scopes:It(V),years:Number(V.years)||5,years_5m:Number(V.years_5m)||3,include_delisted:!!V.include_delisted,custom_symbols:(V.custom_symbols_text||"").trim()};await qe(t)}async function La(){let t=await Rt("/api/quant/auto_sync",{enabled:!!it.enabled,cn_time:it.cn_time||"16:30",us_time:it.us_time||"06:30",scopes:It(V),default_years:Number(V.years)||5});t&&t.ok?(it.enabled=t.enabled!==!1,it.cn_time=t.cn_time||"16:30",it.us_time=t.us_time||"06:30",W.success(it.enabled?d("Auto post-close sync enabled","\u5DF2\u5F00\u542F\u76D8\u540E\u81EA\u52A8\u589E\u91CF\u66F4\u65B0"):d("Auto post-close sync disabled","\u5DF2\u5173\u95ED\u76D8\u540E\u81EA\u52A8\u66F4\u65B0"))):W.error(t&&t.error||d("Failed to save auto-sync settings","\u81EA\u52A8\u66F4\u65B0\u8BBE\u7F6E\u4FDD\u5B58\u5931\u8D25"))}function Fa(t){!t||!t.symbol||(r.engine="vectorbt",(r.strategy==="qlib_multifactor"||r.strategy==="etf_momentum_rotation")&&(r.strategy="dual_ma"),r.symbol=t.symbol,t.market==="US_STOCK"||t.market==="US_ETF"?r.benchmark="^GSPC":t.market==="HK_STOCK"?r.benchmark="^HSI":r.benchmark="000300.SH",s.value="workbench",x.value=!0,W.info(d(`Selected symbol ${t.name||t.symbol}`,`\u5DF2\u9009\u5165\u6807\u7684 ${t.name||t.symbol}`)))}function Ra(){if(!z.value)return;let t={...z.value,title:Z[z.value.id]||z.value.title};aa(t,o.value)}function Ca(){let t=z.value&&z.value.result;if(!t||!t.kpis)return;let a=t.kpis,b=t.meta||{};u("ask-ai",(at.value?["Diagnose this backtest report as a senior quantitative PM (evaluate overfitting, tail risk, cost sensitivity, and improvements):",`- Strategy: ${b.strategy_label||b.strategy} \xB7 Engine: ${t.engine}`,`- Window: ${t.series.dates[0]} ~ ${t.series.dates[t.series.dates.length-1]} (${t.series.dates.length} trading days)`,`- Returns: Total ${a.total_return}% | Annual ${a.annual_return}% | Benchmark(${b.benchmark}) ${a.benchmark_return}% | Excess Annual ${a.excess_annual}%`,`- Risk: Sharpe ${a.sharpe} | Sortino ${a.sortino} | Calmar ${a.calmar} | MaxDD ${a.max_drawdown}% (${a.max_dd_date}) | VaR95 ${a.var_95}%`,`- Trades: ${a.total_trades} | Win Rate ${a.win_rate}% | Profit Factor ${a.profit_factor} | Expectancy ${a.expectancy}%`]:["\u8BF7\u4EE5\u8D44\u6DF1\u91CF\u5316\u57FA\u91D1\u7ECF\u7406\u89C6\u89D2\u6DF1\u5EA6\u8BCA\u65AD\u8FD9\u4EFD\u56DE\u6D4B\u62A5\u544A\uFF08\u8BC4\u4F30\u8FC7\u62DF\u5408\u3001\u5C3E\u90E8\u98CE\u9669\u3001\u6210\u672C\u654F\u611F\u6027\u4E0E\u6539\u8FDB\u65B9\u6848\uFF09\uFF1A",`- \u7B56\u7565\uFF1A${b.strategy_label||b.strategy} \xB7 \u5F15\u64CE\uFF1A${t.engine}`,`- \u533A\u95F4\uFF1A${t.series.dates[0]} ~ ${t.series.dates[t.series.dates.length-1]} (${t.series.dates.length} \u4EA4\u6613\u65E5)`,`- \u6536\u76CA\uFF1A\u7D2F\u8BA1 ${a.total_return}% | \u5E74\u5316 ${a.annual_return}% | \u57FA\u51C6(${b.benchmark}) ${a.benchmark_return}% | \u8D85\u989D\u5E74\u5316 ${a.excess_annual}%`,`- \u98CE\u9669\uFF1A\u590F\u666E ${a.sharpe} | \u7D22\u63D0\u8BFA ${a.sortino} | \u5361\u739B ${a.calmar} | \u6700\u5927\u56DE\u64A4 ${a.max_drawdown}% (${a.max_dd_date}) | VaR95 ${a.var_95}%`,`- \u4EA4\u6613\uFF1A${a.total_trades}\u7B14 | \u80DC\u7387 ${a.win_rate}% | \u76C8\u4E8F\u6BD4 ${a.profit_factor} | \u671F\u671B\u6536\u76CA ${a.expectancy}%`]).join(`
`))}let Ea=_(()=>N.value.filter(t=>t.job_type==="backtest")),$a=_(()=>q.value&&q.value.result&&q.value.result.ok?q.value.result:null),ue=_(()=>!!(z.value&&(z.value.status==="pending"||z.value.status==="running"))),za=_(()=>!!(C.value&&(C.value.status==="pending"||C.value.status==="running"))),Ta=_(()=>!!(E.value&&(E.value.status==="pending"||E.value.status==="running"))),Ma=_(()=>!!(q.value&&(q.value.status==="pending"||q.value.status==="running"))),Aa=_(()=>Gt.isRunning),Ba=_(()=>(P.value.templates||[]).filter(t=>t.engine==="vectorbt")),Ia=_(()=>{let t=(b,h)=>b?String(b).replace(/\s*[\(（].*?[\)）]/g,"").trim():h,a=P.value.store&&P.value.store.universes||{};return[{value:"hs300",label:at.value?"CSI 300":t(a.hs300&&a.hs300.label,"\u6CAA\u6DF1300")},{value:"zz500",label:at.value?"CSI 500":t(a.zz500&&a.zz500.label,"\u4E2D\u8BC1500")},{value:"etf_pool",label:at.value?"CN ETF":t(a.etf_pool&&a.etf_pool.label,"A\u80A1 ETF")},{value:"us_stocks",label:at.value?"US Core":t(a.us_stocks&&a.us_stocks.label,"\u7F8E\u80A1\u6838\u5FC3")},{value:"us_etf",label:at.value?"US ETF":t(a.us_etf&&a.us_etf.label,"\u7F8E\u80A1 ETF")},{value:"hk_stocks",label:at.value?"HK Core":t(a.hk_stocks&&a.hk_stocks.label,"\u6E2F\u80A1\u6838\u5FC3")},{value:"global_core",label:at.value?"Global Macro":t(a.global_core&&a.global_core.label,"\u5168\u7403\u5B8F\u89C2")},{value:"all_cn_stocks",label:at.value?"All A-Shares":t(a.all_cn_stocks&&a.all_cn_stocks.label,"\u5168\u90E8 A \u80A1")}]}),Oa=_(()=>y.value.filter(t=>!z.value||t!==z.value.id).map(t=>{let a=S[t];return a?{...a,customTitle:Z[t]||""}:null}).filter(t=>t&&t.result&&t.result.ok));lt(()=>nt.universe,()=>kt()),lt(s,t=>{t==="data"&&!K.value.length&&Dt(),t==="factors"&&kt()});function pe(t){yt&&(t.ctrlKey||t.metaKey)&&t.key==="Enter"&&s.value==="workbench"&&!ue.value&&(t.preventDefault(),n())}let ae=null;return qt(()=>{yt=!0,Je(!0),jt(),Xt(),kt(),wt(),window.addEventListener("keydown",pe),ae=Ne(()=>{jt(!0),Dt(),wt()})}),ve(()=>{yt=!0,gt()}),fe(()=>{yt=!1,Nt()}),Vt(()=>{yt=!1,Nt(),xt&&clearTimeout(xt),window.removeEventListener("keydown",pe),ae&&ae()}),{ICONS:Ht,mode:s,colorScheme:o,showRunsRail:g,showRightRail:x,showBottomDock:f,leftWidth:k,rightWidth:T,dockHeight:R,factorLeftPct:$,isCanvasMaximized:F,toggleCanvasMaximize:H,envLoading:tt,envStatus:P,storeSymbols:K,btJobs:Ea,compareIds:y,compareRuns:Oa,pinnedJobIds:w,customJobTitles:Z,activeBtJob:z,activeSweepJob:C,activeEvalJob:q,activeBatchJob:E,activeSyncJob:J,resumableSync:Q,btForm:r,allFactors:Yt,leaderboardMap:ot,factorBasket:O,selectedFactorId:dt,customFactorExpr:Mt,useCustomExpr:ft,evalForm:nt,evalResult:$a,corrModalOpen:Wt,corrLoading:At,corrResult:Bt,syncForm:V,autoSyncForm:it,isBtRunning:ue,isSweepRunning:za,isBatchRunning:Ta,isEvalRunning:Ma,isSyncRunning:Aa,vectorbtTemplates:Ba,universeOptions:Ia,loadStatus:jt,loadJobs:wt,loadStoreSymbols:Dt,openJobDetail:Ct,setQuickDateRange:Zt,applyPreset:te,handleRestoreJobParams:ee,runBacktest:n,runParamSweep:l,applySweepCell:L,runFactorEval:A,onSelectFactorRow:I,runFactorBatch:G,saveCustomFactor:st,deleteCustomFactor:X,toggleBasket:et,openFactorCorrModal:Pt,sendBasketToQlib:_t,sendSingleFactorToTiming:ut,toggleCompare:pt,togglePinJob:U,renameJob:Et,deleteJob:ga,toggleSyncScope:xa,applySyncPreset:ka,importWatchlistToSync:wa,runSync:_a,runIncrementalSync:Sa,saveAutoSyncConfig:La,stopGlobalSync:Ve,pickBacktestSymbol:Fa,exportCurrentReport:Ra,askAiReviewBacktest:Ca,L:d}},template:`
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
  `};export{Fs as BacktestLab,Je as hydrateActiveSync,ie as marketColorStore,Ne as onQuantSyncEvent,Gt as quantSyncStore,Pe as startGlobalSync,qe as startIncrementalSync,Ve as stopGlobalSync};
