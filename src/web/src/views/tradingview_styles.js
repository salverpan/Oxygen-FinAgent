// Scoped CSS for the embedded TradingView SuperChart Workbench (.tvw-root)

const STYLE_ID = 'o2-tradingview-workbench-css'

export function ensureTradingViewStyles() {
  if (typeof document === 'undefined' || document.getElementById(STYLE_ID)) return
  const style = document.createElement('style')
  style.id = STYLE_ID
  style.textContent = `
.tvw-root {
  --tv-frame: #e2e5ed;
  --tv-bg: #ffffff;
  --tv-panel: #ffffff;
  --tv-panel-subtle: #f7f8fc;
  --tv-hover: #eff2f9;
  --tv-active-bg: #e6efff;
  --tv-border: #e0e3eb;
  --tv-border-soft: #eef0f6;
  --tv-text: #131722;
  --tv-text-2: #434651;
  --tv-text-3: #787b86;
  --tv-blue: #2962ff;
  --tv-blue-hover: #1e53e5;
  --tv-blue-soft: rgba(41, 98, 255, 0.10);
  --tv-ai: #6d28d9;
  --tv-ai-soft: rgba(109, 40, 217, 0.10);
  --tv-grid: rgba(19, 23, 34, 0.06);
  --tv-crosshair: #787b86;
  --tv-pill-bg: #131722;
  --tv-pill-text: #ffffff;
  --tv-shadow: 0 8px 24px rgba(19, 23, 34, 0.12);
  --tv-up: #089981;
  --tv-dn: #f23645;
  --tv-danger: #dc2626;
  --tv-warning: #b45309;
  --tv-ok: #16a34a;
  --tv-code-bg: #f8f9fc;
  --tv-code-gutter: #f0f2f8;
  --tv-font-sans: "Microsoft YaHei UI", "Microsoft YaHei", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", sans-serif;
  --tv-font-mono: "JetBrains Mono", "Cascadia Mono", "SF Mono", Consolas, "Microsoft YaHei UI", "Microsoft YaHei", "PingFang SC", "Noto Sans SC", sans-serif;

  position: relative;
  flex: 1;
  min-height: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: var(--tv-frame);
  color: var(--tv-text);
  font-family: var(--tv-font-sans);
  font-size: 12px;
  line-height: 1.5;
  line-break: strict;
  user-select: none;
  display: flex;
}

.tvw-root[data-theme="dark"] {
  --tv-frame: #262a35;
  --tv-bg: #131722;
  --tv-panel: #131722;
  --tv-panel-subtle: #181c27;
  --tv-hover: #242936;
  --tv-active-bg: rgba(41, 98, 255, 0.18);
  --tv-border: #2a2e39;
  --tv-border-soft: #1f232e;
  --tv-text: #d8dbe3;
  --tv-text-2: #a3a6b1;
  --tv-text-3: #787b86;
  --tv-blue: #3b71ff;
  --tv-blue-hover: #5282ff;
  --tv-blue-soft: rgba(59, 113, 255, 0.18);
  --tv-ai: #a78bfa;
  --tv-ai-soft: rgba(167, 139, 250, 0.16);
  --tv-grid: rgba(255, 255, 255, 0.045);
  --tv-crosshair: #9598a1;
  --tv-pill-bg: #363a45;
  --tv-pill-text: #ffffff;
  --tv-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
  --tv-danger: #f87171;
  --tv-warning: #fbbf24;
  --tv-ok: #4cc38a;
  --tv-code-bg: #10141e;
  --tv-code-gutter: #161b27;
}

.tvw-root[data-scheme="cn"] {
  --tv-up: #e11d48;
  --tv-dn: #089981;
}

.tvw-root * { box-sizing: border-box; }
.tvw-root button { font-family: inherit; white-space: nowrap; }
.tvw-root .tv-num { font-family: var(--tv-font-mono); font-variant-numeric: tabular-nums; }
.tvw-root .tv-up { color: var(--tv-up) !important; }
.tvw-root .tv-dn { color: var(--tv-dn) !important; }

.tvw-shell {
  display: grid;
  grid-template-rows: 40px 1fr;
  grid-template-columns: 44px 1fr auto 40px;
  gap: 2px;
  width: 100%;
  height: 100%;
  min-height: 0;
  background: var(--tv-frame);
}
.tvw-root.tvw-embedded {
  border-radius: 8px;
  overflow: hidden;
}
.tv-portal,
.tvw-root.tvw-portal {
  position: fixed !important;
  left: 0; top: 0;
  width: 0 !important; height: 0 !important;
  max-width: none; max-height: none;
  min-width: 0; min-height: 0;
  background: transparent !important;
  overflow: visible !important;
  display: block !important;
  pointer-events: none;
  z-index: 1900;
}
.tvw-root.tvw-portal > * { pointer-events: auto; }
.tvw-root.tvw-portal > .tvw-tooltip { pointer-events: none; }
.tvw-root.tvw-embedded .tvw-shell {
  grid-template-columns: 44px 1fr;
}

.tvw-topbar {
  grid-column: 1 / -1;
  grid-row: 1;
  background: var(--tv-panel);
  display: flex; align-items: center;
  padding: 0 8px; gap: 2px; min-width: 0;
  overflow-x: auto; scrollbar-width: none;
}
.tvw-topbar::-webkit-scrollbar { display: none; }
.tvw-sep { width: 1px; height: 20px; background: var(--tv-border); margin: 0 4px; flex-shrink: 0; }

.tvw-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  height: 28px; padding: 0 8px; border: none; border-radius: 4px;
  background: transparent; color: var(--tv-text);
  font-size: 12px; font-weight: 500; cursor: pointer; flex-shrink: 0;
  transition: background-color 0.12s ease, color 0.12s ease;
}
.tvw-btn:hover { background: var(--tv-hover); }
.tvw-btn.active { color: var(--tv-blue); background: var(--tv-active-bg); font-weight: 600; }
.tvw-btn.icon-only { width: 28px; padding: 0; }
.tvw-btn svg { flex-shrink: 0; }
@keyframes tvwSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
.tvw-btn.refreshing svg { animation: tvwSpin 0.8s linear infinite; color: var(--tv-blue); }

.tvw-sym-btn { padding: 0 8px; font-weight: 600; font-size: 13px; }
.tvw-sym-btn .sym-tag { font-weight: 400; font-size: 11px; color: var(--tv-text-3); max-width: 120px; overflow: hidden; text-overflow: ellipsis; }
.tvw-count-meta { font-family: var(--tv-font-mono); font-variant-numeric: tabular-nums; font-size: 11px; color: var(--tv-blue); font-weight: 600; }

.tvw-tf-group { display: inline-flex; align-items: center; gap: 2px; flex-shrink: 0; }
.tvw-tf-btn {
  height: 28px; min-width: 28px; padding: 0 6px; border: none; border-radius: 4px;
  background: transparent; color: var(--tv-text-2);
  font-size: 12px; font-weight: 500; cursor: pointer; flex-shrink: 0;
  transition: background-color 0.12s ease, color 0.12s ease;
}
.tvw-tf-btn:hover { background: var(--tv-hover); color: var(--tv-text); }
.tvw-tf-btn.active { color: var(--tv-blue); background: var(--tv-active-bg); font-weight: 600; }

.tvw-spacer { flex: 1; min-width: 8px; }

.tvw-pill-toggle {
  display: inline-flex; align-items: center; gap: 4px;
  height: 28px; padding: 0 8px; border: 1px solid var(--tv-border); border-radius: 4px;
  background: transparent; color: var(--tv-text-2);
  font-size: 11px; font-weight: 500; cursor: pointer; flex-shrink: 0;
  transition: background-color 0.12s ease, color 0.12s ease;
}
.tvw-pill-toggle:hover { background: var(--tv-hover); color: var(--tv-text); }
.tvw-dot-pair { display: inline-flex; gap: 2px; align-items: center; }
.tvw-dot-pair i { width: 6px; height: 6px; border-radius: 1.5px; display: block; }

.tvw-left-rail {
  grid-column: 1; grid-row: 2;
  background: var(--tv-panel); display: flex; flex-direction: column; align-items: center;
  padding: 6px 0; gap: 2px; overflow-y: auto; scrollbar-width: none;
}
.tvw-center { grid-column: 2; grid-row: 2; }
.tvw-right-panel { grid-column: 3; grid-row: 2; }
.tvw-right-rail { grid-column: 4; grid-row: 2; }
.tvw-left-rail::-webkit-scrollbar { display: none; }
.tvw-tool-btn {
  width: 32px; height: 32px; border: none; border-radius: 4px;
  background: transparent; color: var(--tv-text-2);
  display: inline-flex; align-items: center; justify-content: center; cursor: pointer; flex-shrink: 0;
  transition: background-color 0.12s ease, color 0.12s ease;
}
.tvw-tool-btn:hover { background: var(--tv-hover); color: var(--tv-text); }
.tvw-tool-btn.active { background: var(--tv-active-bg); color: var(--tv-blue); }
.tvw-tool-btn.magnet-on { background: var(--tv-blue-soft); color: var(--tv-blue); }
.tvw-tool-btn.ai-clear:hover { color: var(--tv-ai); }
.tvw-tool-btn.danger:hover { color: var(--tv-dn); }
.tvw-rail-sep { width: 20px; height: 1px; background: var(--tv-border); margin: 4px 0; flex-shrink: 0; }

.tvw-tooltip {
  position: fixed; z-index: 2000; pointer-events: none;
  background: var(--tv-pill-bg); color: var(--tv-pill-text);
  font-size: 11px; font-weight: 500; padding: 4px 8px; border-radius: 4px;
  white-space: nowrap; opacity: 0; transform: translateY(-50%) translateX(-2px);
  transition: opacity 0.1s ease, transform 0.1s ease;
}
.tvw-tooltip.show { opacity: 1; transform: translateY(-50%) translateX(0); }

.tvw-center {
  container-type: inline-size; container-name: tvwcenter;
  background: var(--tv-bg); display: flex; flex-direction: column;
  min-width: 0; min-height: 0; position: relative;
}
.tvw-canvas-wrap { position: relative; flex: 1; min-height: 160px; overflow: hidden; cursor: crosshair; }
.tvw-canvas-wrap.panning { cursor: grabbing; }
.tvw-canvas-wrap.reordering { cursor: grabbing; user-select: none; }
.tvw-canvas-wrap.pointer { cursor: pointer; }
.tvw-canvas-wrap.ns-resize { cursor: ns-resize; }
.tvw-canvas-wrap.move { cursor: move; }
.tvw-canvas-wrap.grab { cursor: grab; }
.tvw-canvas { display: block; width: 100%; height: 100%; }

.tvw-loading-badge {
  position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
  z-index: 15; padding: 6px 14px; border-radius: 6px;
  background: var(--tv-panel); border: 1px solid var(--tv-border);
  box-shadow: var(--tv-shadow); color: var(--tv-text-2); font-size: 12px;
  pointer-events: none;
}

.tvw-legend {
  position: absolute; top: 8px; left: 12px; z-index: 10; pointer-events: none;
  display: flex; flex-direction: column; gap: 2px; max-width: calc(100% - 100px);
}
.tvw-legend.has-left-axis { left: 72px; max-width: calc(100% - 150px); }
.tvw-legend-main { display: flex; align-items: baseline; flex-wrap: wrap; gap: 4px 10px; line-height: 1.35; }
.tvw-legend-title { font-size: 14px; font-weight: 600; color: var(--tv-text); }
.tvw-legend-meta { font-size: 12px; font-weight: 400; color: var(--tv-text-3); }
.tvw-ohlc-row { display: inline-flex; align-items: baseline; gap: 8px; font-size: 12px; flex-wrap: wrap; }
.tvw-ohlc-item { display: inline-flex; align-items: baseline; gap: 3px; }
.tvw-ohlc-item .k { color: var(--tv-text-3); font-size: 11px; }
.tvw-ohlc-item .v { font-family: var(--tv-font-mono); font-variant-numeric: tabular-nums; font-weight: 500; }

.tvw-legend-inds { display: flex; flex-direction: column; gap: 1px; pointer-events: auto; }
.tvw-ind-row {
  display: inline-flex; align-items: center; gap: 6px; font-size: 11px; line-height: 1.4;
  width: fit-content; padding: 1px 4px; border-radius: 4px; transition: background-color 0.1s ease;
}
.tvw-ind-row:hover { background: var(--tv-hover); }
.tvw-ind-row.hidden-ind { opacity: 0.5; }
.tvw-ind-row.hidden-ind:hover { opacity: 0.95; }
.tvw-ind-row.hidden-ind .tvw-ind-act { opacity: 0.85; }
.tvw-ind-dot { width: 8px; height: 2px; border-radius: 1px; flex-shrink: 0; }
.tvw-ind-name { color: var(--tv-text-2); font-weight: 500; white-space: nowrap; }
.tvw-ind-scale-tag {
  font-size: 10px; color: var(--tv-text-3); border: 1px solid var(--tv-border);
  border-radius: 3px; padding: 0 4px; line-height: 1.4; cursor: pointer; white-space: nowrap;
}
.tvw-ind-scale-tag:hover { border-color: var(--tv-blue); color: var(--tv-blue); }
.tvw-ind-pane-tag {
  font-size: 10px; color: var(--tv-text-3); border: 1px solid var(--tv-border);
  border-radius: 3px; padding: 0 4px; line-height: 1.4; white-space: nowrap;
}
.tvw-ind-vals { display: inline-flex; align-items: center; gap: 6px; font-family: var(--tv-font-mono); font-variant-numeric: tabular-nums; }
.tvw-ind-act { display: inline-flex; align-items: center; gap: 2px; opacity: 0; margin-left: 2px; transition: opacity 0.1s ease; }
.tvw-ind-row:hover .tvw-ind-act, .tvw-sub-legend:hover .tvw-ind-act { opacity: 1; }
.tvw-ind-act button {
  width: 18px; height: 18px; border: none; border-radius: 3px; background: transparent;
  color: var(--tv-text-3); cursor: pointer; display: inline-flex; align-items: center; justify-content: center;
}
.tvw-ind-act button:hover { background: var(--tv-border); color: var(--tv-text); }

.tvw-sub-legend {
  position: absolute; left: 12px; z-index: 10; display: inline-flex; align-items: center;
  gap: 6px; font-size: 11px; padding: 1px 4px; border-radius: 4px; transition: background-color 0.1s ease, opacity 0.12s ease;
  user-select: none;
}
.tvw-sub-legend.has-left-axis { left: 72px; }
.tvw-sub-legend:hover { background: var(--tv-hover); }
.tvw-sub-legend.is-draggable { cursor: grab; }
.tvw-sub-legend.is-dragging {
  cursor: grabbing; background: var(--tv-blue-soft); box-shadow: 0 2px 8px rgba(41, 98, 255, 0.14);
}
.tvw-sub-legend.is-collapsed { opacity: 0.58; }
.tvw-sub-legend.is-collapsed:hover { opacity: 0.96; }
.tvw-sub-legend.is-collapsed .tvw-ind-act { opacity: 0.9; }
.tvw-sub-grip {
  display: inline-flex; align-items: center; justify-content: center;
  color: var(--tv-text-3); opacity: 0.35; cursor: grab; flex-shrink: 0; margin-right: -2px;
  transition: opacity 0.12s ease, color 0.12s ease;
}
.tvw-sub-legend:hover .tvw-sub-grip, .tvw-sub-legend.is-dragging .tvw-sub-grip {
  opacity: 0.95; color: var(--tv-text-2);
}

.tvw-draw-hud {
  position: absolute; top: 8px; left: 50%; transform: translateX(-50%);
  z-index: 20; display: none; align-items: center; gap: 6px; height: 32px; padding: 0 8px;
  max-width: calc(100% - 24px); background: var(--tv-panel); border: 1px solid var(--tv-border);
  border-radius: 6px; box-shadow: var(--tv-shadow); font-size: 11.5px; color: var(--tv-text); white-space: nowrap;
}
.tvw-draw-hud.show { display: inline-flex; }
.tvw-hud-label { color: var(--tv-text-2); font-weight: 500; max-width: 140px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tvw-hud-sep { width: 1px; height: 14px; background: var(--tv-border); flex-shrink: 0; }
.tvw-hud-swatches { display: inline-flex; align-items: center; gap: 4px; flex-shrink: 0; }
.tvw-hud-dot { width: 12px; height: 12px; border-radius: 50%; border: 1.5px solid transparent; cursor: pointer; padding: 0; flex-shrink: 0; }
.tvw-hud-dot.active { border-color: var(--tv-text); transform: scale(1.1); }
.tvw-hud-icon-btn {
  width: 24px; height: 24px; border: none; border-radius: 4px; background: transparent;
  color: var(--tv-text-2); cursor: pointer; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
}
.tvw-hud-icon-btn:hover { background: var(--tv-hover); color: var(--tv-text); }
.tvw-hud-icon-btn.del:hover { color: var(--tv-dn); background: rgba(242, 54, 69, 0.10); }

@keyframes tvwEventPopIn {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
}
.tvw-event-pop {
  position: absolute; z-index: 30; display: none; width: 320px;
  background: var(--tv-panel); border: 1px solid var(--tv-border); border-radius: 12px;
  box-shadow: 0 8px 24px rgba(19, 23, 34, 0.08), 0 1px 2px rgba(19, 23, 34, 0.04);
  padding: 0; pointer-events: auto; overflow: hidden;
}
.tvw-root[data-theme="dark"] .tvw-event-pop {
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.36);
}
.tvw-event-pop.show {
  display: block;
  animation: tvwEventPopIn 160ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
.tvw-event-pop-head {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  padding: 12px 12px 8px; border-bottom: 1px solid var(--tv-border-soft);
}
.tvw-event-head-l { display: inline-flex; align-items: center; gap: 8px; min-width: 0; }
.tvw-event-kind {
  font-size: 12px; font-weight: 500; color: var(--tv-text-2); line-height: 16px; white-space: nowrap;
}
.tvw-event-count {
  font-family: var(--tv-font-mono); font-variant-numeric: tabular-nums;
  font-size: 11px; font-weight: 500; color: var(--tv-text-3);
}
.tvw-event-verdict {
  display: inline-flex; align-items: center; padding: 2px 8px; border-radius: 6px;
  font-size: 11px; font-weight: 500; line-height: 16px; white-space: nowrap; flex-shrink: 0;
}
.tvw-event-verdict.is-bull { color: #057a67; background: rgba(8, 153, 129, 0.12); }
.tvw-event-verdict.is-bear { color: #c81e2d; background: rgba(242, 54, 69, 0.11); }
.tvw-event-verdict.is-split { color: #9a5700; background: rgba(217, 119, 6, 0.12); }
.tvw-event-verdict.is-neutral { color: var(--tv-text-2); background: var(--tv-hover); }
.tvw-root[data-theme="dark"] .tvw-event-verdict.is-bull { color: #4cc38a; background: rgba(76, 195, 138, 0.14); }
.tvw-root[data-theme="dark"] .tvw-event-verdict.is-bear { color: #f87171; background: rgba(242, 54, 69, 0.16); }
.tvw-root[data-theme="dark"] .tvw-event-verdict.is-split { color: #fbbf24; background: rgba(245, 158, 11, 0.16); }
.tvw-event-tag { font-size: 11px; font-weight: 500; padding: 2px 6px; border-radius: 4px; }
.tvw-event-tag.earn { background: rgba(41, 98, 255, 0.10); color: var(--tv-blue); }
.tvw-event-tag.news { background: rgba(217, 119, 6, 0.10); color: #9a5700; }
.tvw-event-tag.rep { background: var(--tv-ai-soft); color: var(--tv-ai); }
.tvw-event-date {
  font-family: var(--tv-font-mono); font-variant-numeric: tabular-nums;
  font-size: 11px; line-height: 16px; color: var(--tv-text-3); white-space: nowrap; flex-shrink: 0;
}
.tvw-event-title { font-size: 12px; font-weight: 600; color: var(--tv-text); line-height: 1.5; margin-bottom: 4px; }
.tvw-event-meta { font-size: 11px; color: var(--tv-text-2); line-height: 1.45; }

.tvw-text-input-pop {
  position: absolute; z-index: 40; display: none; background: var(--tv-panel);
  border: 1px solid var(--tv-blue); border-radius: 4px; box-shadow: var(--tv-shadow); padding: 4px; gap: 4px;
}
.tvw-text-input-pop.show { display: flex; align-items: center; }
.tvw-text-input-pop input { width: 172px; height: 24px; border: none; outline: none; background: transparent; color: var(--tv-text); font-family: inherit; font-size: 12px; padding: 0 4px; }
.tvw-text-input-pop button { height: 24px; padding: 0 8px; border: none; border-radius: 3px; background: var(--tv-blue); color: #fff; font-size: 11px; cursor: pointer; }

.tvw-bottombar {
  height: 32px; border-top: 1px solid var(--tv-border); background: var(--tv-panel);
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 8px; gap: 6px; flex-shrink: 0; min-width: 0; overflow: hidden;
}
.tvw-bottom-left { display: flex; align-items: center; gap: 4px; min-width: 0; flex: 1 1 auto; overflow: hidden; }
.tvw-range-group { display: inline-flex; align-items: center; gap: 2px; overflow-x: auto; scrollbar-width: none; min-width: 0; }
.tvw-range-group::-webkit-scrollbar { display: none; }
.tvw-range-btn {
  height: 24px; padding: 0 7px; border: none; border-radius: 4px; background: transparent;
  color: var(--tv-text-2); font-size: 11.5px; font-weight: 500; cursor: pointer; flex-shrink: 0;
}
.tvw-range-btn:hover { background: var(--tv-hover); color: var(--tv-text); }
.tvw-range-btn.active { color: var(--tv-blue); font-weight: 600; }

.tvw-pine-toggle-btn {
  display: inline-flex; align-items: center; gap: 5px; height: 24px; padding: 0 8px;
  border: none; border-radius: 4px; background: transparent; color: var(--tv-text-2);
  font-size: 11.5px; font-weight: 500; cursor: pointer; flex-shrink: 0;
}
.tvw-pine-toggle-btn:hover { background: var(--tv-hover); color: var(--tv-text); }
.tvw-pine-toggle-btn.active { color: var(--tv-blue); background: var(--tv-active-bg); font-weight: 600; }

.tvw-scale-group { display: inline-flex; align-items: center; gap: 2px; flex-shrink: 0; }
.tvw-clock { font-size: 11px; color: var(--tv-text-3); padding-right: 4px; white-space: nowrap; flex-shrink: 0; }
.tvw-scale-btn {
  height: 24px; padding: 0 6px; border: none; border-radius: 4px; background: transparent;
  color: var(--tv-text-2); font-size: 11px; font-weight: 500; cursor: pointer; flex-shrink: 0;
}
.tvw-scale-btn:hover { background: var(--tv-hover); color: var(--tv-text); }
.tvw-scale-btn.active { color: var(--tv-blue); background: var(--tv-active-bg); font-weight: 600; }

@container tvwcenter (max-width: 720px) { .tvw-clock, .tvw-clock-sep { display: none; } }
@container tvwcenter (max-width: 560px) { .tvw-range-secondary { display: none; } .tvw-pine-toggle-btn span { display: none; } }
@container tvwcenter (max-width: 420px) { .tvw-range-group, .tvw-range-sep { display: none; } }

.tvw-pine-drawer {
  display: none; flex-direction: column; height: 280px; min-height: 184px; max-height: 480px;
  border-top: 2px solid var(--tv-frame); background: var(--tv-panel); flex-shrink: 0;
}
.tvw-pine-drawer.open { display: flex; }
.tvw-pine-resizer { height: 4px; cursor: ns-resize; background: transparent; flex-shrink: 0; }
.tvw-pine-resizer:hover { background: var(--tv-border); }
.tvw-pine-head {
  min-height: 44px; padding: 8px 12px; border-bottom: 1px solid var(--tv-border);
  display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px; flex-shrink: 0;
  background: var(--tv-panel);
}
.tvw-pine-head-l { display: flex; align-items: center; gap: 8px; min-width: 0; flex: 1 1 220px; }
.tvw-pine-tabs {
  display: inline-flex; align-items: center; gap: 2px; flex-shrink: 0;
  padding: 2px; border-radius: 6px; background: var(--tv-panel-subtle); border: 1px solid var(--tv-border-soft);
}
.tvw-pine-tab {
  height: 24px; padding: 0 10px; border: none; border-radius: 4px; background: transparent;
  color: var(--tv-text-2); font-size: 12px; font-weight: 500; cursor: pointer; flex-shrink: 0;
  transition: background-color 160ms cubic-bezier(0.22, 1, 0.36, 1), color 160ms cubic-bezier(0.22, 1, 0.36, 1);
}
.tvw-pine-tab:hover { background: var(--tv-hover); color: var(--tv-text); }
.tvw-pine-tab.active { color: var(--tv-text); background: var(--tv-panel); font-weight: 500; box-shadow: 0 1px 2px rgba(19, 23, 34, 0.08); }
.tvw-root[data-theme="dark"] .tvw-pine-tab.active { background: var(--tv-hover); box-shadow: inset 0 0 0 1px var(--tv-border-soft); }

.tvw-tpl-trigger {
  display: inline-flex; align-items: center; justify-content: space-between; gap: 8px;
  height: 28px; padding: 0 10px; max-width: 220px; min-width: 0; flex: 1 1 120px;
  border: 1px solid var(--tv-border); border-radius: 4px; background: var(--tv-panel);
  color: var(--tv-text); font-size: 12px; font-weight: 500; cursor: pointer;
  transition: border-color 160ms cubic-bezier(0.22, 1, 0.36, 1), background-color 160ms cubic-bezier(0.22, 1, 0.36, 1);
}
.tvw-tpl-trigger:hover { border-color: var(--tv-border); background: var(--tv-hover); }
.tvw-tpl-trigger-txt { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-align: left; min-width: 0; }

.tvw-pine-head-r { display: inline-flex; align-items: center; gap: 4px; flex-shrink: 0; margin-left: auto; }
.tvw-btn-primary:focus-visible, .tvw-btn-ghost:focus-visible, .tvw-tpl-trigger:focus-visible, .tvw-pine-tab:focus-visible {
  outline: 2px solid var(--tv-blue); outline-offset: 1px;
}
.tvw-btn-primary {
  display: inline-flex; align-items: center; justify-content: center; gap: 5px; height: 28px; padding: 0 12px;
  border: none; border-radius: 4px; background: var(--tv-blue); color: #ffffff;
  font-size: 12px; font-weight: 500; cursor: pointer; flex-shrink: 0;
}
.tvw-btn-primary:hover { background: var(--tv-blue-hover); }
.tvw-btn-ghost {
  display: inline-flex; align-items: center; justify-content: center; gap: 4px; height: 28px; padding: 0 10px;
  border: 1px solid var(--tv-border); border-radius: 4px; background: transparent; color: var(--tv-text-2);
  font-size: 12px; font-weight: 500; cursor: pointer; flex-shrink: 0;
}
.tvw-btn-ghost:hover { background: var(--tv-hover); color: var(--tv-text); }

@container tvwcenter (max-width: 560px) {
  .tvw-pine-head {
    padding: 8px; gap: 8px 4px; align-items: center;
    display: grid; grid-template-columns: minmax(0, 1fr) auto;
    grid-template-areas: "tabs actions" "tpl tpl";
  }
  .tvw-pine-head-l { display: contents; }
  .tvw-pine-tabs { grid-area: tabs; justify-self: start; }
  .tvw-pine-head-l .tvw-tpl-trigger { grid-area: tpl; width: 100%; max-width: none; }
  .tvw-pine-head-r { grid-area: actions; margin-left: 0; justify-self: end; gap: 4px; }
  .tvw-pine-head-r .tvw-btn-ghost,
  .tvw-pine-head-r .tvw-btn-primary { height: 28px; padding: 0 6px; font-size: 12px; gap: 4px; }
  .tvw-pine-head-r .tvw-btn.icon-only { width: 28px; height: 28px; padding: 0; }
  .tvw-pine-tab { padding: 0 7px; font-size: 12px; }
}
@container tvwcenter (max-width: 360px) {
  .tvw-pine-head {
    grid-template-columns: minmax(0, 1fr) auto auto auto;
    grid-template-areas: "tabs save remove close" "tpl tpl tpl run";
  }
  .tvw-pine-head-l, .tvw-pine-head-r { display: contents; }
  .tvw-pine-tabs { grid-area: tabs; justify-self: start; }
  .tvw-pine-tpl-trigger, .tvw-pine-head-l .tvw-tpl-trigger { grid-area: tpl; width: 100%; max-width: none; }
  .tvw-pine-save-btn { grid-area: save; }
  .tvw-pine-remove-btn { grid-area: remove; }
  .tvw-pine-head [data-el="btn-pine-run"] { grid-area: run; justify-self: end; }
  .tvw-pine-head [data-el="btn-pine-close"] { grid-area: close; }
}

.tvw-tpl-menu { padding: 4px; }
.tvw-tpl-section { display: flex; flex-direction: column; gap: 2px; }
.tvw-tpl-section-label {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  padding: 8px 8px 4px; font-size: 11px; line-height: 16px; font-weight: 500; letter-spacing: 0;
  color: var(--tv-text-3); user-select: none;
}
.tvw-tpl-section-label span { font-family: var(--tv-font-mono); font-weight: 500; font-variant-numeric: tabular-nums; }
.tvw-tpl-sep { height: 1px; background: var(--tv-border-soft); margin: 4px; }
.tvw-tpl-item { padding: 8px 10px; gap: 8px; }
.tvw-tpl-item .tvw-menu-left { gap: 0; }
.tvw-menu-item.tvw-tpl-item-active { color: var(--tv-text); background: var(--tv-hover); font-weight: 500; }
.tvw-tpl-item-active .tvw-tpl-check { color: var(--tv-blue); }
.tvw-tpl-check { width: 16px; flex: none; font-size: 12px; color: var(--tv-blue); text-align: center; }
.tvw-tpl-del {
  width: 20px; height: 20px; flex: none; display: inline-grid; place-items: center;
  border-radius: 4px; color: var(--tv-text-3); font-size: 14px; line-height: 1;
  transition: background-color 160ms cubic-bezier(0.22, 1, 0.36, 1), color 160ms cubic-bezier(0.22, 1, 0.36, 1);
}
.tvw-tpl-del:hover { background: rgba(220, 38, 38, 0.12); color: var(--tv-danger); }
.tvw-pine-save-btn, .tvw-pine-remove-btn { width: 28px; padding: 0; justify-content: center; }
.tvw-pine-save-btn span, .tvw-pine-remove-btn span { display: none; }
.tvw-pine-save-btn svg, .tvw-pine-remove-btn svg { width: 14px; height: 14px; flex: none; }
.tvw-kbd {
  display: inline-flex; align-items: center; justify-content: center; min-width: 20px; height: 20px; padding: 0 5px;
  border: 1px solid var(--tv-border); border-radius: 4px; background: var(--tv-panel-subtle);
  color: var(--tv-text-2); font-family: var(--tv-font-mono); font-size: 11px; line-height: 1;
}
.tvw-kbd-hint { display: inline-flex; align-items: center; gap: 6px; font-size: 11px; color: var(--tv-text-3); }
.tvw-kbd-hint .sep { opacity: .5; }
.tvw-pine-body { flex: 1; min-height: 0; display: flex; flex-direction: column; }
.tvw-form-row { grid-template-columns: 84px minmax(0, 1fr); }
.tvw-form-row input[type="text"] {
  height: 32px; padding: 0 8px; border: 1px solid var(--tv-border); border-radius: 4px;
  background: var(--tv-panel); color: var(--tv-text); font-family: inherit; font-size: 12px;
  width: 100%; outline: none; transition: border-color 160ms cubic-bezier(0.22, 1, 0.36, 1), background-color 160ms cubic-bezier(0.22, 1, 0.36, 1);
}
.tvw-form-row input[type="text"]:focus { border-color: var(--tv-blue); box-shadow: 0 0 0 2px var(--tv-blue-soft); }
.tvw-form-row input.tvw-input-err { border-color: var(--tv-danger); box-shadow: 0 0 0 2px rgba(220, 38, 38, 0.16); }
.tvw-pine-editor-wrap { flex: 1; min-height: 0; display: flex; background: var(--tv-code-bg); overflow: hidden; }
.tvw-pine-gutter {
  width: 40px; padding: 8px 8px 8px 0; background: var(--tv-code-gutter); border-right: 1px solid var(--tv-border-soft);
  color: var(--tv-text-3); font-family: var(--tv-font-mono); font-size: 12px; line-height: 1.55; text-align: right; overflow: hidden; flex-shrink: 0;
}
.tvw-pine-textarea {
  flex: 1; border: none; outline: none; resize: none; padding: 8px 12px; background: transparent;
  color: var(--tv-text); font-family: var(--tv-font-mono); font-size: 12px; line-height: 1.55;
  tab-size: 4; white-space: pre; overflow: auto; user-select: text;
}
.tvw-pine-textarea::placeholder { color: var(--tv-text-3); opacity: 0.55; }
.tvw-btn-primary.tvw-pine-err { background: var(--tv-danger); }

.tvw-strategy-panel { flex: 1; overflow-y: auto; padding: 12px 16px; display: none; flex-direction: column; gap: 12px; }
.tvw-strategy-panel.show { display: flex; }
.tvw-strat-meta { display: flex; align-items: center; gap: 8px; min-width: 0; font-size: 11px; line-height: 16px; color: var(--tv-text-3); }
.tvw-strat-meta.is-warn { color: var(--tv-warning); }
.tvw-strat-meta.is-error { color: var(--tv-danger); }
.tvw-strat-meta .name { font-family: var(--tv-font-mono); font-variant-numeric: tabular-nums; color: var(--tv-text-2); font-weight: 500; white-space: nowrap; }
.tvw-strat-meta .mode, .tvw-strat-meta .msg { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tvw-strat-meta.is-warn .name, .tvw-strat-meta.is-error .name { color: inherit; }
.tvw-strat-kpis {
  display: grid; grid-template-columns: repeat(5, minmax(0, 1fr));
  border-top: 1px solid var(--tv-border-soft); border-bottom: 1px solid var(--tv-border-soft);
}
.tvw-strat-kpi { padding: 10px 12px; min-width: 0; }
.tvw-strat-kpi + .tvw-strat-kpi { border-left: 1px solid var(--tv-border-soft); }
.tvw-strat-kpi .k { font-size: 11px; line-height: 16px; color: var(--tv-text-3); margin-bottom: 4px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.tvw-strat-kpi .v { font-size: 16px; line-height: 20px; font-weight: 500; color: var(--tv-text); }
.tvw-strat-section-title { font-size: 11px; line-height: 16px; font-weight: 500; color: var(--tv-text-3); }
.tvw-strat-table-wrap { overflow-x: auto; scrollbar-width: thin; }
.tvw-strat-table { display: grid; min-width: 360px; grid-template-columns: 40px minmax(0, 1fr) 72px 72px 68px; gap: 4px 8px; font-size: 11.5px; line-height: 18px; align-items: center; }
.tvw-strat-table .th { color: var(--tv-text-3); font-weight: 400; }
.tvw-strat-table .r { text-align: right; }
.tvw-strat-table .time { color: var(--tv-text-2); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.tvw-strat-empty { font-size: 12px; line-height: 18px; color: var(--tv-text-3); }
@container tvwcenter (max-width: 480px) {
  .tvw-strat-kpis { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .tvw-strat-kpi { padding: 8px; }
  .tvw-strat-kpi:nth-child(3n+1) { border-left: none; }
  .tvw-strat-kpi:nth-child(n+4) { border-top: 1px solid var(--tv-border-soft); }
  .tvw-strat-table { min-width: 0; grid-template-columns: 32px minmax(0, 1fr) 64px; }
  .tvw-strat-table .c-entry, .tvw-strat-table .c-exit { display: none; }
}
@container tvwcenter (max-width: 300px) {
  .tvw-strat-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .tvw-strat-kpi:nth-child(odd) { border-left: none; }
  .tvw-strat-kpi:nth-child(even) { border-left: 1px solid var(--tv-border-soft); }
  .tvw-strat-kpi:nth-child(n+3) { border-top: 1px solid var(--tv-border-soft); }
}

.tvw-right-panel { width: 268px; background: var(--tv-panel); display: flex; flex-direction: column; min-height: 0; overflow: hidden; }
.tvw-right-panel.collapsed { display: none; }
.tvw-right-panel.ai-mode { width: clamp(280px, 40vw, 360px); background: var(--background); }
.tvw-ai-wrap { flex: 1; min-height: 0; min-width: 0; display: none; flex-direction: column; overflow: hidden; }
.tvw-ai-wrap > .chatwrap { flex: 1; height: 100%; min-height: 0; }
.tvw-root .chatwrap {
  user-select: text;
  -webkit-user-select: text;
  font-family: var(--font);
  font-size: 14px;
  line-height: 1.85;
  color: var(--foreground);
}
.tvw-root .chatwrap button { white-space: normal; }
.tvw-rp-head { height: 36px; padding: 0 12px; border-bottom: 1px solid var(--tv-border-soft); display: flex; align-items: center; justify-content: space-between; flex-shrink: 0; }
.tvw-rp-title { font-size: 12.5px; font-weight: 600; color: var(--tv-text); }

.tvw-wl-wrap, .tvw-detail-wrap, .tvw-obj-wrap, .tvw-modal-scroll, .tvw-pine-textarea, .tvw-tpl-menu {
  scrollbar-width: thin; scrollbar-color: var(--tv-border) transparent;
}
.tvw-wl-wrap::-webkit-scrollbar, .tvw-detail-wrap::-webkit-scrollbar, .tvw-obj-wrap::-webkit-scrollbar,
.tvw-modal-scroll::-webkit-scrollbar, .tvw-pine-textarea::-webkit-scrollbar, .tvw-tpl-menu::-webkit-scrollbar { width: 5px; height: 5px; }
.tvw-wl-wrap::-webkit-scrollbar-thumb, .tvw-detail-wrap::-webkit-scrollbar-thumb, .tvw-obj-wrap::-webkit-scrollbar-thumb,
.tvw-modal-scroll::-webkit-scrollbar-thumb, .tvw-pine-textarea::-webkit-scrollbar-thumb, .tvw-tpl-menu::-webkit-scrollbar-thumb { background: var(--tv-border); border-radius: 99px; }

.tvw-wl-wrap { flex: 0 0 auto; max-height: 44%; overflow-y: auto; border-bottom: 2px solid var(--tv-frame); }
.tvw-wl-cols { display: grid; grid-template-columns: 1fr 72px 64px; padding: 6px 12px; font-size: 11px; color: var(--tv-text-3); border-bottom: 1px solid var(--tv-border-soft); }
.tvw-wl-cols span:not(:first-child) { text-align: right; }
.tvw-wl-row { display: grid; grid-template-columns: 1fr 72px 64px; align-items: center; padding: 6px 12px; cursor: pointer; border-left: 2px solid transparent; transition: background-color 0.1s ease; }
.tvw-wl-row:hover { background: var(--tv-hover); }
.tvw-wl-row.active { background: var(--tv-active-bg); border-left-color: var(--tv-blue); }
.tvw-wl-sym { font-size: 12px; font-weight: 600; color: var(--tv-text); line-height: 1.3; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tvw-wl-name { font-size: 11px; color: var(--tv-text-3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.tvw-wl-px { text-align: right; font-size: 12px; font-weight: 500; }
.tvw-wl-chg { text-align: right; font-size: 11.5px; font-weight: 600; }

.tvw-detail-wrap { flex: 1; overflow-y: auto; padding: 12px; display: flex; flex-direction: column; gap: 12px; }
.tvw-det-top { display: flex; flex-direction: column; gap: 4px; }
.tvw-det-name-row { display: flex; align-items: baseline; justify-content: space-between; gap: 6px; }
.tvw-det-name { font-size: 14px; font-weight: 600; color: var(--tv-text); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tvw-det-exch { font-size: 11px; color: var(--tv-text-3); flex-shrink: 0; }
.tvw-det-price-row { display: flex; align-items: baseline; gap: 8px; }
.tvw-det-price { font-size: 20px; font-weight: 600; letter-spacing: -0.02em; }
.tvw-det-chg { font-size: 12px; font-weight: 600; }
.tvw-range-bar-box { display: flex; flex-direction: column; gap: 4px; }
.tvw-rb-labels { display: flex; justify-content: space-between; font-size: 11px; color: var(--tv-text-3); }
.tvw-rb-track { position: relative; height: 4px; border-radius: 2px; background: var(--tv-border); }
.tvw-rb-fill { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 2px; background: var(--tv-blue); }
.tvw-rb-dot { position: absolute; top: 50%; width: 8px; height: 8px; border-radius: 50%; background: var(--tv-blue); border: 1.5px solid var(--tv-panel); transform: translate(-50%, -50%); }
.tvw-kv-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px 12px; padding-top: 8px; border-top: 1px solid var(--tv-border-soft); }
.tvw-kv { display: flex; flex-direction: column; gap: 2px; }
.tvw-kv .k { font-size: 11px; color: var(--tv-text-3); }
.tvw-kv .v { font-size: 12px; font-weight: 600; color: var(--tv-text); }
.tvw-det-events { padding-top: 8px; border-top: 1px solid var(--tv-border-soft); display: flex; flex-direction: column; gap: 6px; }
.tvw-det-sec-title { font-size: 11px; font-weight: 600; color: var(--tv-text-3); }
.tvw-det-ev-item { padding: 8px; border-radius: 4px; background: var(--tv-panel-subtle); cursor: pointer; transition: background-color 0.1s ease; }
.tvw-det-ev-item:hover { background: var(--tv-hover); }
.tvw-det-ev-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 4px; }
.tvw-det-ev-txt { font-size: 11.5px; color: var(--tv-text); line-height: 1.45; }

.tvw-obj-wrap { flex: 1; overflow-y: auto; padding: 8px; display: flex; flex-direction: column; gap: 4px; }
.tvw-obj-filter { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px; padding: 2px; background: var(--tv-panel-subtle); border: 1px solid var(--tv-border); border-radius: 4px; margin-bottom: 4px; }
.tvw-obj-filter button { height: 24px; border: none; border-radius: 3px; background: transparent; color: var(--tv-text-3); font-size: 11px; font-weight: 500; cursor: pointer; }
.tvw-obj-filter button.active { background: var(--tv-panel); color: var(--tv-text); font-weight: 600; box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06); }
.tvw-obj-group-title { font-size: 11px; font-weight: 600; color: var(--tv-text-3); padding: 8px 8px 4px; display: flex; align-items: center; justify-content: space-between; }
.tvw-obj-item { display: flex; align-items: center; gap: 8px; padding: 6px 8px; border-radius: 4px; cursor: pointer; transition: background-color 0.1s ease; }
.tvw-obj-item:hover { background: var(--tv-hover); }
.tvw-obj-item.selected { background: var(--tv-active-bg); }
.tvw-obj-dot { width: 8px; height: 8px; border-radius: 2px; flex-shrink: 0; }
.tvw-obj-info { flex: 1; min-width: 0; }
.tvw-obj-name { font-size: 12px; font-weight: 500; color: var(--tv-text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.tvw-obj-sub { font-size: 11px; color: var(--tv-text-3); }
.tvw-obj-del { border: none; background: transparent; color: var(--tv-text-3); width: 22px; height: 22px; border-radius: 4px; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; opacity: 0; }
.tvw-obj-item:hover .tvw-obj-del { opacity: 1; }
.tvw-obj-del:hover { background: var(--tv-border); color: var(--tv-dn); }

.tvw-right-rail { width: 40px; background: var(--tv-panel); display: flex; flex-direction: column; align-items: center; padding: 6px 0; gap: 4px; }
.tvw-rr-btn {
  width: 32px; height: 32px; border: none; border-radius: 4px; background: transparent; color: var(--tv-text-2);
  display: inline-flex; align-items: center; justify-content: center; cursor: pointer; position: relative;
}
.tvw-rr-btn:hover { background: var(--tv-hover); color: var(--tv-text); }
.tvw-rr-btn.active { background: var(--tv-active-bg); color: var(--tv-blue); }
.tvw-rr-btn.ai:hover { color: var(--tv-ai); }
.tvw-rr-btn.ai.active { background: var(--tv-ai-soft); color: var(--tv-ai); }
.tvw-rr-count { position: absolute; bottom: 2px; right: 2px; font-family: var(--tv-font-mono); font-size: 9px; font-weight: 600; color: var(--tv-blue); line-height: 1; }

.tvw-popover {
  position: fixed; z-index: 1650; background: var(--tv-panel); border: 1px solid var(--tv-border);
  border-radius: 8px; box-shadow: var(--tv-shadow); display: none; overflow: hidden;
}
.tvw-popover.open { display: block; }
.tvw-menu-list { padding: 4px; min-width: 156px; }
.tvw-tpl-menu { padding: 4px; width: 324px; max-height: 360px; overflow-y: auto; }
.tvw-menu-item {
  width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 8px;
  padding: 8px 10px; border: none; border-radius: 4px; background: transparent; color: var(--tv-text); font-size: 12px; cursor: pointer; text-align: left;
}
.tvw-menu-item:hover { background: var(--tv-hover); }
.tvw-menu-item.active { color: var(--tv-blue); background: var(--tv-active-bg); font-weight: 600; }
.tvw-menu-left { display: inline-flex; align-items: center; gap: 8px; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.tvw-menu-badge { font-size: 11px; color: var(--tv-text-3); padding: 0; flex-shrink: 0; }
.tvw-tpl-item .tvw-menu-badge { margin-left: auto; }

.tvw-modal-mask {
  position: fixed; inset: 0; z-index: 1800; background: rgba(15, 23, 42, 0.38);
  display: none; align-items: flex-start; justify-content: center; padding-top: 56px;
}
.tvw-modal-mask.open { display: flex; }
.tvw-modal {
  width: 580px; max-width: calc(100vw - 24px); max-height: calc(100vh - 96px);
  background: var(--tv-panel); border: 1px solid var(--tv-border); border-radius: 10px;
  box-shadow: var(--tv-shadow); display: flex; flex-direction: column; overflow: hidden;
}
.tvw-modal.narrow { width: 420px; }
.tvw-modal-head { height: 44px; padding: 0 16px; border-bottom: 1px solid var(--tv-border); display: flex; align-items: center; justify-content: space-between; flex-shrink: 0; }
.tvw-modal-title { font-size: 14px; font-weight: 600; color: var(--tv-text); }
.tvw-modal-search { display: flex; align-items: center; gap: 8px; padding: 10px 16px; border-bottom: 1px solid var(--tv-border-soft); flex-shrink: 0; }
.tvw-modal-search input { flex: 1; border: none; outline: none; background: transparent; color: var(--tv-text); font-family: inherit; font-size: 13px; }
.tvw-modal-tabs { display: flex; gap: 4px; padding: 8px 16px; border-bottom: 1px solid var(--tv-border-soft); flex-shrink: 0; overflow-x: auto; scrollbar-width: none; }
.tvw-modal-tabs::-webkit-scrollbar { display: none; }
.tvw-tab-chip { height: 26px; padding: 0 10px; border: none; border-radius: 4px; background: transparent; color: var(--tv-text-2); font-size: 12px; font-weight: 500; cursor: pointer; flex-shrink: 0; }
.tvw-tab-chip:hover { background: var(--tv-hover); color: var(--tv-text); }
.tvw-tab-chip.active { background: var(--tv-active-bg); color: var(--tv-blue); font-weight: 600; }
.tvw-modal-scroll { flex: 1; overflow-y: auto; min-height: 200px; }

.tvw-cmp-mode-bar { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 8px 16px; border-bottom: 1px solid var(--tv-border-soft); background: var(--tv-panel-subtle); flex-shrink: 0; flex-wrap: wrap; }
.tvw-cmp-mode-label { font-size: 11.5px; color: var(--tv-text-2); font-weight: 500; }
.tvw-cmp-seg { display: inline-flex; padding: 2px; border: 1px solid var(--tv-border); border-radius: 6px; background: var(--tv-panel); gap: 2px; }
.tvw-cmp-seg button { height: 24px; padding: 0 10px; border: none; border-radius: 4px; background: transparent; color: var(--tv-text-2); font-size: 11.5px; font-weight: 500; cursor: pointer; }
.tvw-cmp-seg button.active { background: var(--tv-active-bg); color: var(--tv-blue); font-weight: 600; }
.tvw-cmp-active-bar { display: flex; flex-wrap: wrap; gap: 6px; padding: 8px 16px; border-bottom: 1px solid var(--tv-border-soft); }
.tvw-cmp-chip { display: inline-flex; align-items: center; gap: 6px; height: 24px; padding: 0 8px; border: 1px solid var(--tv-border); border-radius: 4px; background: var(--tv-panel); font-size: 11px; }
.tvw-cmp-chip button { border: none; background: transparent; color: var(--tv-text-3); cursor: pointer; font-size: 13px; line-height: 1; }
.tvw-cmp-chip button:hover { color: var(--tv-dn); }

.tvw-sym-row { display: grid; grid-template-columns: 108px 1fr 76px 72px; align-items: center; padding: 9px 16px; cursor: pointer; border-bottom: 1px solid var(--tv-border-soft); transition: background-color 0.1s ease; }
.tvw-sym-row.with-wl { grid-template-columns: 108px 1fr 76px 28px 72px; }
.tvw-sym-row:hover { background: var(--tv-hover); }
.tvw-sym-row.active { background: var(--tv-active-bg); }
.tvw-sym-wl-btn { width: 24px; height: 24px; border: none; border-radius: 4px; background: transparent; color: var(--tv-text-3); font-size: 14px; line-height: 1; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; padding: 0; }
.tvw-sym-wl-btn:hover { background: var(--tv-hover); color: var(--tv-blue); }
.tvw-sym-wl-btn.on { color: #f59e0b; }
.tvw-sym-code { font-weight: 600; font-size: 12.5px; color: var(--tv-text); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tvw-sym-cname { font-size: 12px; color: var(--tv-text-2); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding-right: 8px; }
.tvw-sym-mkt { font-size: 11px; color: var(--tv-text-3); text-align: right; }
.tvw-sym-rchg { font-size: 12px; font-weight: 600; text-align: right; }

.tvw-ind-cat-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 9px 16px; border-bottom: 1px solid var(--tv-border-soft); cursor: pointer; transition: background-color 0.1s ease; }
.tvw-ind-cat-row:hover { background: var(--tv-hover); }
.tvw-ind-cat-title { font-size: 12.5px; font-weight: 600; color: var(--tv-text); }
.tvw-ind-cat-sub { font-size: 11px; color: var(--tv-text-3); }
.tvw-ind-cat-tag { font-size: 10.5px; color: var(--tv-text-3); padding: 2px 7px; border-radius: 4px; border: 1px solid var(--tv-border); flex-shrink: 0; }

.tvw-form-body { padding: 16px; display: flex; flex-direction: column; gap: 12px; }
.tvw-form-row { display: grid; grid-template-columns: 140px 1fr; align-items: center; gap: 12px; }
.tvw-form-row label { font-size: 12px; color: var(--tv-text-2); }
.tvw-form-row input[type="number"], .tvw-form-row select { height: 32px; padding: 0 8px; border: 1px solid var(--tv-border); border-radius: 6px; background: var(--tv-panel); color: var(--tv-text); font-family: var(--tv-font-mono); font-size: 12px; width: 100%; color-scheme: light dark; }
.tvw-form-row select option { background: var(--tv-panel); color: var(--tv-text); }
.tvw-color-swatches { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.tvw-swatch-btn { width: 22px; height: 22px; border-radius: 4px; border: 2px solid transparent; cursor: pointer; }
.tvw-swatch-btn.active { border-color: var(--tv-text); }
.tvw-modal-foot { padding: 12px 16px; border-top: 1px solid var(--tv-border); display: flex; align-items: center; justify-content: space-between; flex-shrink: 0; }
.tvw-modal-foot-r { display: inline-flex; gap: 8px; }

/* ---- fluid candlestick shimmer skeleton (symbol / timeframe / adjustment switches) ---- */
.tvw-root {
  --tv-skel: rgba(120, 128, 146, 0.14);
  --tv-skel-hi: rgba(120, 128, 146, 0.28);
  --tv-skel-wick: rgba(120, 128, 146, 0.22);
  --tv-skel-sheen: rgba(255, 255, 255, 0.62);
}
.tvw-root[data-theme="dark"] {
  --tv-skel: rgba(148, 158, 184, 0.13);
  --tv-skel-hi: rgba(168, 180, 210, 0.26);
  --tv-skel-wick: rgba(148, 158, 184, 0.20);
  --tv-skel-sheen: rgba(180, 198, 240, 0.11);
}
.tvw-skel {
  position: absolute; inset: 0; z-index: 14; pointer-events: none;
  opacity: 0; overflow: hidden;
  background: color-mix(in srgb, var(--tv-bg) 92%, transparent);
  backdrop-filter: blur(2px);
  transition: opacity 0.18s cubic-bezier(0.22, 1, 0.36, 1);
  transition-delay: 0s;
}
.tvw-skel.show { opacity: 1; transition-delay: 0.08s; }

.tvw-skel-grid {
  position: absolute; left: 0; right: 68px; top: 12%; bottom: 26%;
  display: flex; flex-direction: column; justify-content: space-between;
}
.tvw-skel-grid i {
  display: block; height: 1px; width: 100%;
  background: var(--tv-border-soft); opacity: 0.7;
}

.tvw-skel-head {
  position: absolute; left: 14px; top: 12px;
  display: flex; flex-direction: column; gap: 7px;
}
.tvw-skel-head i {
  display: block; height: 10px; border-radius: 3px;
  background: var(--tv-skel);
  animation: tvw-skel-breathe 1.3s ease-in-out infinite;
}
.tvw-skel-head i:nth-child(1) { width: 176px; height: 12px; }
.tvw-skel-head i:nth-child(2) { width: 256px; animation-delay: 90ms; }
.tvw-skel-head i:nth-child(3) { width: 118px; animation-delay: 180ms; }

.tvw-skel-candles {
  position: absolute; left: 16px; right: 82px; top: 13%; bottom: 27%;
  display: flex; align-items: stretch; justify-content: space-between; gap: 4px;
}
.tvw-skel-c {
  position: relative; flex: 1 1 0; max-width: 12px; height: 100%;
  animation: tvw-skel-wave 1.25s cubic-bezier(0.4, 0, 0.2, 1) infinite;
  animation-delay: var(--d, 0ms);
}
.tvw-skel-wick {
  position: absolute; left: 50%; width: 1.5px; transform: translateX(-50%);
  border-radius: 1px; background: var(--tv-skel-wick);
}
.tvw-skel-body {
  position: absolute; left: 10%; right: 10%; min-height: 6px;
  border-radius: 2px; background: var(--tv-skel-hi);
}

.tvw-skel-vol {
  position: absolute; left: 16px; right: 82px; bottom: 28px; height: 16%;
  padding-top: 8px; border-top: 1px solid var(--tv-border-soft);
  display: flex; align-items: flex-end; justify-content: space-between; gap: 4px;
}
.tvw-skel-vol i {
  display: block; flex: 1 1 0; max-width: 12px; border-radius: 2px 2px 0 0;
  background: var(--tv-skel);
  transform-origin: bottom center;
  animation: tvw-skel-vol-wave 1.25s cubic-bezier(0.4, 0, 0.2, 1) infinite;
  animation-delay: var(--d, 0ms);
}

.tvw-skel-axis {
  position: absolute; right: 0; top: 12%; bottom: 26%; width: 68px;
  border-left: 1px solid var(--tv-border-soft);
  padding: 0 10px;
  display: flex; flex-direction: column; justify-content: space-between; align-items: flex-end;
}
.tvw-skel-axis i {
  display: block; width: 42px; height: 9px; border-radius: 2px;
  background: var(--tv-skel);
  animation: tvw-skel-breathe 1.3s ease-in-out infinite;
}
.tvw-skel-axis i:nth-child(even) { width: 34px; animation-delay: 150ms; }

.tvw-skel-sheen {
  position: absolute; inset: 0;
  background: linear-gradient(
    108deg,
    transparent 26%,
    var(--tv-skel-sheen) 48%,
    transparent 70%
  );
  transform: translateX(-110%);
  animation: tvw-skel-sheen 1.15s cubic-bezier(0.4, 0, 0.2, 1) infinite;
  will-change: transform;
}

@keyframes tvw-skel-sheen {
  0% { transform: translateX(-110%); }
  100% { transform: translateX(110%); }
}
@keyframes tvw-skel-wave {
  0%, 100% { opacity: 0.48; transform: translateY(0); }
  50% { opacity: 1; transform: translateY(-2px); }
}
@keyframes tvw-skel-vol-wave {
  0%, 100% { opacity: 0.42; transform: scaleY(0.86); }
  50% { opacity: 0.95; transform: scaleY(1); }
}
@keyframes tvw-skel-breathe {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) {
  .tvw-skel-sheen, .tvw-skel-c, .tvw-skel-vol i, .tvw-skel-head i, .tvw-skel-axis i { animation: none; }
}

/* ---- legend actions: comfortable hit area, readable glyphs ---- */
.tvw-ind-row { font-size: 12px; gap: 8px; padding: 2px 6px; }
.tvw-ind-act { gap: 2px; }
.tvw-ind-act button { width: 24px; height: 24px; border-radius: 4px; }
.tvw-ind-act button svg { width: 16px; height: 16px; flex-shrink: 0; }

/* ---- news events ---- */
.tvw-event-list { display: flex; flex-direction: column; gap: 2px; padding: 4px; }
.tvw-event-row {
  display: flex; align-items: flex-start; gap: 8px; padding: 8px; margin: 0;
  border: none; border-radius: 8px; cursor: pointer; background: transparent;
  font-size: 12.5px; font-weight: 400; line-height: 1.55; letter-spacing: 0; color: var(--tv-text);
  text-align: left; width: 100%;
  transition: background-color 140ms cubic-bezier(0.22, 1, 0.36, 1);
}
.tvw-event-row:hover { background: var(--tv-hover); }
.tvw-event-row:focus-visible { outline: 2px solid var(--tv-blue); outline-offset: -2px; }
.tvw-event-dot {
  width: 6px; height: 6px; border-radius: 3px; margin-top: 7px; flex-shrink: 0;
}
.tvw-event-body { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.tvw-event-headline {
  min-width: 0; line-break: strict;
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
}
.tvw-event-sub {
  font-size: 11px; line-height: 1.45; color: var(--tv-text-3);
  font-variant-numeric: tabular-nums;
}
.tvw-event-sub .tv-num { font-family: var(--tv-font-mono); }
.tvw-event-cat {
  flex-shrink: 0; white-space: nowrap; font-size: 11px; font-weight: 400; line-height: 1.55;
  color: var(--tv-text-3); padding-top: 1px; text-align: right;
}
.tvw-event-row-mute {
  flex-shrink: 0; border: 1px solid transparent; background: transparent; color: var(--tv-text-3);
  font-family: inherit; font-size: 11px; font-weight: 500; line-height: 16px;
  padding: 2px 6px; border-radius: 6px; cursor: pointer; white-space: nowrap; opacity: 0;
  transition: opacity 140ms cubic-bezier(0.22, 1, 0.36, 1), color 140ms cubic-bezier(0.22, 1, 0.36, 1), background-color 140ms cubic-bezier(0.22, 1, 0.36, 1), border-color 140ms cubic-bezier(0.22, 1, 0.36, 1);
}
.tvw-event-row:hover .tvw-event-row-mute,
.tvw-event-row:focus-within .tvw-event-row-mute { opacity: 1; }
.tvw-event-row-mute:hover { color: var(--tv-text); background: var(--tv-panel); border-color: var(--tv-border); }
.tvw-event-pop-foot {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  padding: 8px 12px; border-top: 1px solid var(--tv-border-soft);
}
.tvw-event-hint { font-size: 11px; line-height: 16px; color: var(--tv-text-3); font-variant-numeric: tabular-nums; }
.tvw-event-hint .tv-num { font-family: var(--tv-font-mono); }
.tvw-event-dismiss {
  border: none; background: transparent; color: var(--tv-text-3); font-family: inherit;
  font-size: 11px; font-weight: 500; line-height: 16px; padding: 4px 8px; border-radius: 6px;
  cursor: pointer; transition: color 140ms cubic-bezier(0.22, 1, 0.36, 1), background-color 140ms cubic-bezier(0.22, 1, 0.36, 1);
}
.tvw-event-dismiss:hover { color: var(--tv-text); background: var(--tv-hover); }
.tvw-event-dismiss:focus-visible { outline: 2px solid var(--tv-blue); outline-offset: 1px; }
.tvw-news-cfg-sec { display: flex; flex-direction: column; gap: 6px; padding: 6px 0; border-bottom: 1px solid var(--tv-border-soft); }
.tvw-news-cfg-sec:last-child { border-bottom: none; }
.tvw-news-cfg-lbl { font-size: 11px; font-weight: 500; color: var(--tv-text-3); }
.tvw-news-cfg-chips { display: flex; flex-wrap: wrap; gap: 6px; }
.tvw-news-chip {
  display: inline-flex; align-items: center; gap: 6px; height: 28px; padding: 0 10px;
  border-radius: 6px; border: 1px solid var(--tv-border); background: transparent;
  color: var(--tv-text-3); font-family: inherit; font-size: 12px; font-weight: 500; cursor: pointer;
  transition: background-color 140ms cubic-bezier(0.22, 1, 0.36, 1), color 140ms cubic-bezier(0.22, 1, 0.36, 1), border-color 140ms cubic-bezier(0.22, 1, 0.36, 1);
}
.tvw-news-chip .dot { width: 6px; height: 6px; border-radius: 3px; background: var(--tv-text-3); opacity: 0.35; }
.tvw-news-chip.on { background: var(--tv-hover); color: var(--tv-text); border-color: var(--tv-border); }
.tvw-news-chip.on .dot { background: var(--tv-up); opacity: 1; }
.tvw-ev-open { margin-top: 6px; border: none; background: transparent; color: var(--tv-blue, #2962ff); font-size: 11px; padding: 0; cursor: pointer; }
.tvw-ev-open:hover { text-decoration: underline; }

/* ---- adjustment button states ---- */
.tvw-btn.tvw-adj-warn { color: #f59e0b; }
.tvw-btn:disabled { opacity: 0.5; cursor: not-allowed; }
`
  document.head.appendChild(style)
}
