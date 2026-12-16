import { ref, shallowRef, reactive, computed, watch, nextTick, onMounted, onBeforeUnmount, getCurrentInstance, defineAsyncComponent } from 'vue/dist/vue.esm-bundler.js'
import { auiMessage as message } from './aui_components.js'
import { pushUndoToast, clipUndoLabel } from './undo_toast.js'
import { L, isEn, translateTextToEn, newsTitle, geoTitle, geoOutcome, geoTopOutcome } from './i18n.js'
import { marketColorStore } from './quant/store.js'
import { getEchartsSync, loadEcharts } from './echarts_loader.js'
import { ensureDomainStyle } from './style_loader.js'

const SuperChart = defineAsyncComponent(() => import('./views/tradingview_workbench.js').then((m) => m.TradingViewWorkbench))
const LightweightLiveChart = defineAsyncComponent(() => import('./kline_drawing.js').then((m) => m.LightweightLiveChart))

const STAR_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>'
const STAR_FILL_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>'
const SEARCH_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>'
const COPY_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>'
const CHECK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>'
const BOARD_ADD_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1.2"/><rect x="14" y="3" width="7" height="5" rx="1.2"/><rect x="3" y="16" width="7" height="5" rx="1.2"/><path d="M17.5 13v8"/><path d="M13.5 17h8"/></svg>'
const DOWNLOAD_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>'
const REFRESH_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg>'
const SETTINGS_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>'
const PLAY_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M6 4.75a1.25 1.25 0 0 1 1.9-1.07l11.25 7.25a1.25 1.25 0 0 1 0 2.14L7.9 20.32A1.25 1.25 0 0 1 6 19.25V4.75z"/></svg>'
const FIT_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>'
const INSIGHT_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3z"/></svg>'
const SPARKLE_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3z"/></svg>'

const REFRESH_POLICY_OPTS = [
  { id: 'manual', label: '手动' },
  { id: '1m', label: '1 分钟' },
  { id: '5m', label: '5 分钟' },
  { id: '15m', label: '15 分钟' },
  { id: '1h', label: '1 小时' },
  { id: '4h', label: '4 小时' },
  { id: 'daily', label: '每日' },
]
const REFRESH_POLICY_LABELS = Object.fromEntries(REFRESH_POLICY_OPTS.map((x) => [x.id, x.label]))
const REFRESH_POLICY_SEC = { manual: 0, '1m': 60, '5m': 300, '15m': 900, '1h': 3600, '4h': 14400, daily: 79200 }

function fmtShortRunTime(ts) {
  const n = Number(ts) || 0
  if (!n) return ''
  const d = new Date(n * 1000)
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  const hh = String(d.getHours()).padStart(2, '0')
  const mi = String(d.getMinutes()).padStart(2, '0')
  return `${mm}-${dd} ${hh}:${mi}`
}

function isLiveStale(policy, lastRunAt) {
  const p = String(policy || 'manual')
  if (p === 'manual') return false
  const lr = Number(lastRunAt) || 0
  if (!lr) return true
  const nowSec = Math.floor(Date.now() / 1000)
  if (p === 'daily') {
    const d1 = new Date(lr * 1000)
    const d2 = new Date()
    if (d1.getFullYear() !== d2.getFullYear() || d1.getMonth() !== d2.getMonth() || d1.getDate() !== d2.getDate()) {
      return true
    }
    return (nowSec - lr) >= REFRESH_POLICY_SEC.daily
  }
  const ttl = REFRESH_POLICY_SEC[p] || 0
  return ttl > 0 && (nowSec - lr) >= ttl
}

function makeSvgThumb(kind) {
  const shapes = {
    pro_kline: `
      <path d="M28 56 Q84 28 144 38 T212 28" fill="none" stroke="#38bdf8" stroke-width="1.3" stroke-opacity="0.7" stroke-dasharray="3 2"/>
      <path d="M28 66 Q84 46 144 54 T212 46" fill="none" stroke="#38bdf8" stroke-width="1.3" stroke-opacity="0.7" stroke-dasharray="3 2"/>
      <line x1="48" y1="30" x2="48" y2="62" stroke="#ff453a" stroke-width="1.6"/><rect x="44.5" y="38" width="7" height="16" rx="1.5" fill="#ff453a"/>
      <line x1="82" y1="34" x2="82" y2="64" stroke="#30d158" stroke-width="1.6"/><rect x="78.5" y="42" width="7" height="14" rx="1.5" fill="#30d158"/>
      <line x1="118" y1="24" x2="118" y2="56" stroke="#ff453a" stroke-width="1.6"/><rect x="114.5" y="30" width="7" height="18" rx="1.5" fill="#ff453a"/>
      <line x1="154" y1="28" x2="154" y2="58" stroke="#ff453a" stroke-width="1.6"/><rect x="150.5" y="34" width="7" height="16" rx="1.5" fill="#ff453a"/>
      <line x1="190" y1="22" x2="190" y2="52" stroke="#30d158" stroke-width="1.6"/><rect x="186.5" y="28" width="7" height="15" rx="1.5" fill="#30d158"/>
      <rect x="40" y="78" width="9" height="14" rx="1.5" fill="#ff453a" opacity="0.55"/><rect x="58" y="82" width="9" height="10" rx="1.5" fill="#ff453a" opacity="0.55"/>
      <rect x="76" y="84" width="9" height="8" rx="1.5" fill="#30d158" opacity="0.55"/><rect x="94" y="76" width="9" height="16" rx="1.5" fill="#ff453a" opacity="0.55"/>
      <path d="M126 92 L152 80 L178 85 L208 74" fill="none" stroke="#0a84ff" stroke-width="2" stroke-linecap="round"/>`,
    rebased: `
      <line x1="22" y1="72" x2="218" y2="72" stroke="rgba(255,255,255,0.16)" stroke-dasharray="3 3"/>
      <path d="M22 72 L64 60 L108 64 L154 38 L216 24" fill="none" stroke="#0a84ff" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M22 72 L64 68 L108 58 L154 52 L216 44" fill="none" stroke="#30d158" stroke-width="2" stroke-linecap="round"/>
      <path d="M22 72 L64 78 L108 82 L154 74 L216 68" fill="none" stroke="#ff9f0a" stroke-width="1.8" stroke-linecap="round"/>`,
    formula: `
      <rect x="22" y="28" width="196" height="58" rx="4" fill="rgba(10,132,255,0.08)"/>
      <line x1="22" y1="28" x2="218" y2="28" stroke="#ff453a" stroke-opacity="0.65" stroke-dasharray="4 3"/>
      <line x1="22" y1="57" x2="218" y2="57" stroke="rgba(255,255,255,0.22)" stroke-dasharray="3 3"/>
      <line x1="22" y1="86" x2="218" y2="86" stroke="#30d158" stroke-opacity="0.65" stroke-dasharray="4 3"/>
      <path d="M24 76 L62 62 L98 68 L138 40 L178 46 L216 32" fill="none" stroke="#0a84ff" stroke-width="2.4" stroke-linecap="round"/>`,
    barcode: `
      <rect x="26" y="24" width="188" height="8" rx="4" fill="rgba(255,255,255,0.08)"/><rect x="26" y="24" width="172" height="8" rx="4" fill="#ff453a"/>
      <rect x="26" y="42" width="188" height="8" rx="4" fill="rgba(255,255,255,0.08)"/><rect x="26" y="42" width="136" height="8" rx="4" fill="#ff9f0a"/>
      <rect x="26" y="60" width="188" height="8" rx="4" fill="rgba(255,255,255,0.08)"/><rect x="26" y="60" width="94" height="8" rx="4" fill="#0a84ff"/>
      <rect x="26" y="78" width="188" height="8" rx="4" fill="rgba(255,255,255,0.08)"/><rect x="26" y="78" width="38" height="8" rx="4" fill="#30d158"/>`,
    flow: `
      <line x1="120" y1="20" x2="120" y2="94" stroke="rgba(255,255,255,0.18)"/>
      <rect x="120" y="24" width="76" height="10" rx="3" fill="#ff453a"/>
      <rect x="120" y="40" width="54" height="10" rx="3" fill="#ff453a" opacity="0.8"/>
      <rect x="120" y="56" width="36" height="10" rx="3" fill="#ff453a" opacity="0.6"/>
      <rect x="54" y="72" width="66" height="10" rx="3" fill="#30d158"/>
      <rect x="76" y="86" width="44" height="10" rx="3" fill="#30d158" opacity="0.75"/>`,
    quadrant: `
      <line x1="120" y1="18" x2="120" y2="96" stroke="rgba(255,255,255,0.16)" stroke-dasharray="3 3"/>
      <line x1="24" y1="57" x2="216" y2="57" stroke="rgba(255,255,255,0.16)" stroke-dasharray="3 3"/>
      <circle cx="170" cy="34" r="10" fill="#ff453a" opacity="0.85"/>
      <circle cx="146" cy="44" r="6.5" fill="#ff453a" opacity="0.65"/>
      <circle cx="76" cy="36" r="8.5" fill="#0a84ff" opacity="0.85"/>
      <circle cx="164" cy="78" r="7.5" fill="#ff9f0a" opacity="0.8"/>
      <circle cx="68" cy="80" r="9.5" fill="#30d158" opacity="0.8"/>`,
    shipping: `
      <rect x="36" y="42" width="13" height="50" rx="3" fill="#0a84ff"/><rect x="52" y="58" width="13" height="34" rx="3" fill="#ff9f0a"/>
      <rect x="88" y="28" width="13" height="64" rx="3" fill="#0a84ff"/><rect x="104" y="48" width="13" height="44" rx="3" fill="#ff9f0a"/>
      <rect x="140" y="36" width="13" height="56" rx="3" fill="#0a84ff"/><rect x="156" y="62" width="13" height="30" rx="3" fill="#ff9f0a"/>
      <rect x="188" y="52" width="13" height="40" rx="3" fill="#0a84ff"/>`,
    analog: `
      <line x1="138" y1="20" x2="138" y2="94" stroke="rgba(255,255,255,0.22)" stroke-dasharray="3 3"/>
      <path d="M24 80 L58 66 L94 72 L138 46" fill="none" stroke="#f8fafc" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M138 46 L168 34 L196 38 L216 24" fill="none" stroke="#0a84ff" stroke-width="2" stroke-dasharray="4 3"/>
      <path d="M138 46 L168 50 L196 42 L216 36" fill="none" stroke="#30d158" stroke-width="1.6" stroke-dasharray="3 3"/>
      <path d="M138 46 L168 58 L196 64 L216 54" fill="none" stroke="#ff9f0a" stroke-width="1.5" stroke-dasharray="3 3"/>`,
    factor: `
      <polygon points="72,66 116,52 164,36 214,24 214,72 164,76 116,74 72,66" fill="rgba(10,132,255,0.18)" />
      <line x1="72" y1="20" x2="72" y2="94" stroke="#ff9f0a" stroke-opacity="0.7" stroke-dasharray="3 3"/>
      <path d="M24 72 L48 69 L72 66 L116 58 L164 48 L214 38" fill="none" stroke="#0a84ff" stroke-width="2.4" stroke-linecap="round"/>`,
    radar_alert: `
      <rect x="28" y="24" width="184" height="18" rx="5" fill="rgba(255,69,58,0.14)" stroke="rgba(255,69,58,0.45)"/>
      <rect x="28" y="48" width="184" height="18" rx="5" fill="rgba(255,159,10,0.12)" stroke="rgba(255,159,10,0.4)"/>
      <rect x="28" y="72" width="184" height="18" rx="5" fill="rgba(10,132,255,0.12)" stroke="rgba(10,132,255,0.4)"/>`,
    heatmap: `
      <rect x="24" y="20" width="92" height="44" rx="4" fill="#ff453a" opacity="0.85"/>
      <rect x="120" y="20" width="96" height="26" rx="4" fill="#ff453a" opacity="0.58"/>
      <rect x="120" y="50" width="46" height="42" rx="4" fill="#30d158" opacity="0.8"/>
      <rect x="170" y="50" width="46" height="42" rx="4" fill="#0a84ff" opacity="0.72"/>
      <rect x="24" y="68" width="92" height="24" rx="4" fill="#30d158" opacity="0.58"/>`,
    list_panel: `
      <rect x="24" y="22" width="192" height="13" rx="3.5" fill="rgba(255,255,255,0.06)"/>
      <rect x="24" y="41" width="192" height="13" rx="3.5" fill="rgba(255,255,255,0.06)"/>
      <rect x="24" y="60" width="192" height="13" rx="3.5" fill="rgba(255,255,255,0.06)"/>
      <rect x="24" y="79" width="192" height="13" rx="3.5" fill="rgba(255,255,255,0.06)"/>
      <rect x="166" y="25.5" width="40" height="6" rx="3" fill="#ff453a"/>
      <rect x="166" y="44.5" width="40" height="6" rx="3" fill="#30d158"/>
      <rect x="166" y="63.5" width="40" height="6" rx="3" fill="#ff453a"/>
      <rect x="166" y="82.5" width="40" height="6" rx="3" fill="#0a84ff"/>`,
    macro_clock: `
      <rect x="26" y="20" width="90" height="34" rx="5" fill="rgba(48,209,88,0.16)" stroke="rgba(48,209,88,0.6)"/>
      <rect x="124" y="20" width="90" height="34" rx="5" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)"/>
      <rect x="26" y="60" width="90" height="34" rx="5" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)"/>
      <rect x="124" y="60" width="90" height="34" rx="5" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)"/>`,
    corr_matrix: `
      <rect x="44" y="18" width="34" height="17" rx="3" fill="#ff453a" opacity="0.85"/><rect x="82" y="18" width="34" height="17" rx="3" fill="#ff9f0a" opacity="0.7"/>
      <rect x="120" y="18" width="34" height="17" rx="3" fill="rgba(255,255,255,0.1)"/><rect x="158" y="18" width="34" height="17" rx="3" fill="#0a84ff" opacity="0.8"/>
      <rect x="44" y="39" width="34" height="17" rx="3" fill="#ff9f0a" opacity="0.7"/><rect x="82" y="39" width="34" height="17" rx="3" fill="#ff453a" opacity="0.85"/>
      <rect x="120" y="39" width="34" height="17" rx="3" fill="#30d158" opacity="0.7"/><rect x="158" y="39" width="34" height="17" rx="3" fill="#0a84ff" opacity="0.6"/>
      <rect x="44" y="60" width="34" height="17" rx="3" fill="rgba(255,255,255,0.1)"/><rect x="82" y="60" width="34" height="17" rx="3" fill="#30d158" opacity="0.7"/>
      <rect x="120" y="60" width="34" height="17" rx="3" fill="#ff453a" opacity="0.85"/><rect x="158" y="60" width="34" height="17" rx="3" fill="rgba(255,255,255,0.08)"/>
      <rect x="44" y="81" width="34" height="17" rx="3" fill="#0a84ff" opacity="0.8"/><rect x="82" y="81" width="34" height="17" rx="3" fill="#0a84ff" opacity="0.6"/>
      <rect x="120" y="81" width="34" height="17" rx="3" fill="rgba(255,255,255,0.08)"/><rect x="158" y="81" width="34" height="17" rx="3" fill="#ff453a" opacity="0.85"/>`,
    risk_drawdown: `
      <line x1="22" y1="24" x2="218" y2="24" stroke="rgba(255,255,255,0.18)" stroke-dasharray="3 3"/>
      <polygon points="22,24 54,32 88,68 122,48 164,86 196,60 218,42 218,24" fill="rgba(255,69,58,0.22)"/>
      <polyline points="22,24 54,32 88,68 122,48 164,86 196,60 218,42" fill="none" stroke="#ff453a" stroke-width="2" stroke-linecap="round"/>`,
    market_breadth: `
      <rect x="26" y="22" width="120" height="9" rx="4.5" fill="#ff453a"/>
      <rect x="150" y="22" width="64" height="9" rx="4.5" fill="#30d158"/>
      <rect x="32" y="68" width="22" height="24" rx="3" fill="#30d158" opacity="0.85"/>
      <rect x="64" y="56" width="22" height="36" rx="3" fill="#30d158" opacity="0.6"/>
      <rect x="96" y="48" width="22" height="44" rx="3" fill="rgba(255,255,255,0.22)"/>
      <rect x="128" y="40" width="22" height="52" rx="3" fill="#ff453a" opacity="0.7"/>
      <rect x="160" y="52" width="22" height="40" rx="3" fill="#ff453a" opacity="0.9"/>
      <rect x="192" y="70" width="22" height="22" rx="3" fill="#ff453a" opacity="0.55"/>`,
    style_factor: `
      <polygon points="120,18 170,38 170,76 120,96 70,76 70,38" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="1"/>
      <polygon points="120,32 154,46 154,70 120,82 86,70 86,46" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>
      <polygon points="120,22 164,46 148,74 120,86 78,66 94,38" fill="rgba(10,132,255,0.24)" stroke="#0a84ff" stroke-width="1.8"/>
      <polygon points="120,34 148,42 160,74 120,72 86,74 96,46" fill="rgba(48,209,88,0.18)" stroke="#30d158" stroke-width="1.5"/>`,
    commodity: `
      <rect x="22" y="20" width="60" height="34" rx="5" fill="rgba(255,159,10,0.16)" stroke="rgba(255,159,10,0.45)"/>
      <rect x="90" y="20" width="60" height="34" rx="5" fill="rgba(255,69,58,0.16)" stroke="rgba(255,69,58,0.45)"/>
      <rect x="158" y="20" width="60" height="34" rx="5" fill="rgba(48,209,88,0.16)" stroke="rgba(48,209,88,0.45)"/>
      <rect x="22" y="60" width="94" height="34" rx="5" fill="rgba(10,132,255,0.14)" stroke="rgba(10,132,255,0.4)"/>
      <rect x="124" y="60" width="94" height="34" rx="5" fill="rgba(191,90,242,0.14)" stroke="rgba(191,90,242,0.4)"/>`,
    rate_spread: `
      <path d="M24 70 Q76 42 132 48 T216 28" fill="none" stroke="#0a84ff" stroke-width="2.2" stroke-linecap="round"/>
      <rect x="26" y="78" width="56" height="16" rx="4" fill="rgba(255,255,255,0.06)"/>
      <rect x="92" y="78" width="56" height="16" rx="4" fill="rgba(255,255,255,0.06)"/>
      <rect x="158" y="78" width="56" height="16" rx="4" fill="rgba(255,255,255,0.06)"/>`,
    catalyst: `
      <rect x="24" y="20" width="132" height="8" rx="4" fill="#ff453a"/>
      <rect x="160" y="20" width="56" height="8" rx="4" fill="#30d158"/>
      <rect x="24" y="38" width="192" height="15" rx="4" fill="rgba(255,255,255,0.06)"/>
      <rect x="24" y="59" width="192" height="15" rx="4" fill="rgba(255,255,255,0.06)"/>
      <rect x="24" y="80" width="192" height="15" rx="4" fill="rgba(255,255,255,0.06)"/>`,
  }
  const body = shapes[kind] || shapes.rebased
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 112"><rect width="240" height="112" fill="#111827"/>${body}</svg>`
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg)
}

export const SYMBOL_PRESETS = [
  { secid: '0.399300', symbol: '399300.SZ', name: '沪深300', market: '指数' },
  { secid: '1.000001', symbol: '000001.SH', name: '上证指数', market: '指数' },
  { secid: '100.SPX', symbol: '^GSPC', name: '标普500', market: '美股' },
  { secid: '100.NDX', symbol: '^NDX', name: '纳斯达克100', market: '美股' },
  { secid: '124.HSTECH', symbol: 'HSTECH', name: '恒生科技', market: '港股' },
  { secid: '1.600519', symbol: '600519.SH', name: '贵州茅台', market: 'A股' },
  { secid: '0.300750', symbol: '300750.SZ', name: '宁德时代', market: 'A股' },
  { secid: '116.00700', symbol: '00700.HK', name: '腾讯控股', market: '港股' },
  { secid: '105.NVDA', symbol: 'NVDA', name: '英伟达', market: '美股' },
  { secid: '101.GC00Y', symbol: 'GC=F', name: 'COMEX黄金', market: '商品' },
  { secid: '112.B00Y', symbol: 'BZ=F', name: '布伦特原油', market: '能源' },
  { secid: 'CG.bitcoin', symbol: 'BTC', name: 'Bitcoin', market: '加密' },
]

export const REBASED_GROUPS = [
  { id: 'cn_bluechip', label: 'A股核心', secids: '0.399300,1.600519,0.300750,1.601318' },
  { id: 'global_idx', label: '全球指数', secids: '0.399300,100.HSI,100.SPX,100.NDX' },
  { id: 'macro_asset', label: '金·油·债·汇', secids: '101.GC00Y,112.B00Y,105.TLT,100.UDI' },
  { id: 'tech_leaders', label: '中美科技', secids: '105.NVDA,105.MSFT,116.00700,0.300750' },
]

export const FORMULA_PRESETS = [
  { id: 'gold_oil', label: '金油比' },
  { id: 'copper_gold', label: '铜金比' },
  { id: 'gold_silver', label: '金银比' },
  { id: 'csi_bond', label: '股债性价比' },
  { id: 'us_cn_tech', label: '纳指/恒科' },
  { id: 'ship_oil', label: '航运/布油' },
]

export const CORR_GROUPS = [
  { id: 'macro_core', label: '大类资产' },
  { id: 'global_eq', label: '全球股指' },
  { id: 'tech_leaders', label: '中美科技' },
  { id: 'watchlist', label: '我的自选' },
]

export const FACTOR_PACKS = [
  { id: 'oversold_reversal', label: '冰点反转' },
  { id: 'squeeze_breakout', label: '压缩突破' },
  { id: 'macd_golden_trend', label: '金叉共振' },
  { id: 'liquidity_impulse', label: '放量脉冲' },
]

export const DEFAULT_KLINE_OVERLAYS = {
  ma5: true,
  ma10: false,
  ma20: true,
  ma60: true,
  ema12: false,
  ema26: false,
  boll: true,
  vol: false,
  macd: true,
  rsi: true,
}

const LIVE_THUMB_KEY = 'o2_widget_thumbs_v2'
function _loadLiveThumbs() {
  try {
    const raw = localStorage.getItem(LIVE_THUMB_KEY)
    const obj = raw ? JSON.parse(raw) : {}
    return (obj && typeof obj === 'object') ? obj : {}
  } catch (_e) {
    return {}
  }
}
export const liveWidgetThumbStore = reactive(_loadLiveThumbs())

function _shrinkDataUrl(dataUrl, maxW = 420, maxH = 230) {
  return new Promise((resolve) => {
    if (!dataUrl || !String(dataUrl).startsWith('data:image/')) { resolve(''); return }
    const img = new Image()
    img.onload = () => {
      try {
        const ratio = Math.min(1, maxW / (img.width || maxW), maxH / (img.height || maxH))
        const w = Math.max(120, Math.round((img.width || maxW) * ratio))
        const h = Math.max(70, Math.round((img.height || maxH) * ratio))
        const cv = document.createElement('canvas')
        cv.width = w
        cv.height = h
        const ctx = cv.getContext('2d')
        ctx.drawImage(img, 0, 0, w, h)
        resolve(cv.toDataURL('image/webp', 0.82))
      } catch (_e) {
        resolve(dataUrl)
      }
    }
    img.onerror = () => resolve('')
    img.src = dataUrl
  })
}

export async function saveLiveWidgetThumb(type, dataUrl) {
  if (!type || !dataUrl || !String(dataUrl).startsWith('data:image/')) return
  const small = await _shrinkDataUrl(dataUrl)
  if (!small) return
  liveWidgetThumbStore[type] = small
  try {
    const keys = Object.keys(liveWidgetThumbStore)
    if (keys.length > 36) {
      for (const k of keys.slice(0, keys.length - 36)) delete liveWidgetThumbStore[k]
    }
    localStorage.setItem(LIVE_THUMB_KEY, JSON.stringify(liveWidgetThumbStore))
  } catch (_e) { /* storage full */ }
}

export function captureSvgElementToPng(svgEl, bg = '#ffffff') {
  return new Promise((resolve) => {
    if (!svgEl) { resolve(''); return }
    try {
      const rect = svgEl.getBoundingClientRect()
      const w = Math.max(240, Math.round(rect.width || 420))
      const h = Math.max(140, Math.round(rect.height || 230))
      const clone = svgEl.cloneNode(true)
      clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
      clone.setAttribute('width', String(w))
      clone.setAttribute('height', String(h))
      const xml = new XMLSerializer().serializeToString(clone)
      const src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml)
      const img = new Image()
      img.onload = () => {
        try {
          const cv = document.createElement('canvas')
          cv.width = 420
          cv.height = Math.max(140, Math.round((420 * h) / w))
          const ctx = cv.getContext('2d')
          ctx.fillStyle = bg
          ctx.fillRect(0, 0, cv.width, cv.height)
          ctx.drawImage(img, 0, 0, cv.width, cv.height)
          resolve(cv.toDataURL('image/webp', 0.82))
        } catch (_e) { resolve('') }
      }
      img.onerror = () => resolve('')
      img.src = src
    } catch (_e) { resolve('') }
  })
}

export const BUILTIN_GALLERY_CATALOG = [
  // ── 1. Global Markets (全球盘面 · 3) ─────────────────────────────────────
  {
    type: 'pro_kline',
    title: '超级图表 K 线',
    category: 'markets',
    categoryLabel: '全球盘面',
    scopes: ['dashboard', 'markets'],
    defaultW: 16, defaultH: 14, minW: 8, minH: 9,
    summary: '完整超级图表引擎：多周期/复权、指标与 Pine 策略、画线工具、事件标记，AI 可实时观察与操作',
    thumbnail: makeSvgThumb('pro_kline'),
  },
  {
    type: 'watchlist_slot',
    title: '自选与主图',
    category: 'markets',
    categoryLabel: '全球盘面',
    scopes: ['dashboard', 'markets'],
    defaultW: 16, defaultH: 12, minW: 8, minH: 8,
    summary: '自选列表 + 超级图表 K 线、自选联动、周期与画线同步',
    thumbnail: makeSvgThumb('pro_kline'),
  },
  {
    type: 'global_market_board',
    title: '全球多市场报价',
    category: 'markets',
    categoryLabel: '全球盘面',
    scopes: ['dashboard', 'markets'],
    defaultW: 8, defaultH: 12, minW: 6, minH: 6,
    summary: '一卡切换自选、全球股指、G10 外汇、大宗商品、债与 ETF、加密及市场异动',
    thumbnail: makeSvgThumb('list_panel'),
  },
  {
    type: 'sector_heatmap',
    title: '行业热力与广度',
    category: 'markets',
    categoryLabel: '全球盘面',
    scopes: ['dashboard', 'markets'],
    defaultW: 12, defaultH: 10, minW: 6, minH: 7,
    summary: '支持切换 A 股申万、美股 GICS 与全球 14 国热力矩阵与市场广度',
    thumbnail: makeSvgThumb('heatmap'),
  },
  // ── 2. Global Macro & Cross-Asset (宏观与跨资产 · 3) ─────────────────────
  {
    type: 'macro_curve',
    title: '主权收益率与外汇',
    category: 'macro',
    categoryLabel: '宏观跨资产',
    scopes: ['dashboard', 'markets'],
    defaultW: 12, defaultH: 10, minW: 6, minH: 7,
    summary: '美债收益率曲线、10Y−2Y 期限利差状态与全球核心汇率矩阵',
    thumbnail: makeSvgThumb('rate_spread'),
  },
  {
    type: 'rebased_compare',
    title: '跨资产收益对比',
    category: 'macro',
    categoryLabel: '宏观跨资产',
    scopes: ['dashboard', 'markets'],
    defaultW: 12, defaultH: 11, minW: 6, minH: 7,
    summary: '多资产同起点（Base=100）相对强弱对比，支持全球指数、宏观大类、科技龙头与自定义标的',
    thumbnail: makeSvgThumb('rebased'),
  },
  {
    type: 'formula_spread',
    title: '比价与价差',
    category: 'macro',
    categoryLabel: '宏观跨资产',
    scopes: ['dashboard', 'markets'],
    defaultW: 12, defaultH: 11, minW: 6, minH: 7,
    summary: '金油比、铜金比、股债性价比及双标的自定义比值/价差通道与历史分位',
    thumbnail: makeSvgThumb('formula'),
  },
  {
    type: 'style_factor',
    title: '风格轮动雷达',
    category: 'macro',
    categoryLabel: '宏观跨资产',
    scopes: ['dashboard', 'markets'],
    defaultW: 10, defaultH: 11, minW: 6, minH: 7,
    summary: '核心风格与大类资产 5D / 20D / 60D 动量雷达、水平动量条与轮动排行',
    thumbnail: makeSvgThumb('style_factor'),
  },
  {
    type: 'econ_calendar',
    title: '宏观与财报日历',
    category: 'macro',
    categoryLabel: '宏观跨资产',
    scopes: ['dashboard', 'markets'],
    defaultW: 10, defaultH: 11, minW: 6, minH: 6,
    summary: '焦点倒计时、全球宏观数据权重表、央行议息与重点财报日程',
    thumbnail: makeSvgThumb('factor'),
  },
  // ── 3. Risk, Fundamentals & Portfolio (风险、基本面与组合 · 3) ───────────
  {
    type: 'vol_credit_regime',
    title: '全球系统性风险',
    category: 'risk',
    categoryLabel: '风险与组合',
    scopes: ['dashboard', 'markets'],
    defaultW: 8, defaultH: 11, minW: 6, minH: 6,
    summary: '双视图：VIX/MOVE/信用利差/流动性实时盘面 + 马氏湍流度、PCA 吸收率与跨市场背离预警',
    thumbnail: makeSvgThumb('risk_drawdown'),
  },
  {
    type: 'security_fundamentals',
    title: '标的详情',
    category: 'risk',
    categoryLabel: '风险与组合',
    scopes: ['dashboard', 'markets'],
    defaultW: 8, defaultH: 11, minW: 6, minH: 6,
    summary: '标的 52 周区间、12 项核心估值盈利指标、PEG 与最新公告披露',
    thumbnail: makeSvgThumb('barcode'),
  },
  {
    type: 'portfolio_monitor',
    title: '持仓详情',
    category: 'risk',
    categoryLabel: '风险与组合',
    scopes: ['dashboard', 'markets'],
    defaultW: 10, defaultH: 11, minW: 6, minH: 6,
    summary: '多币种净值与盈亏、Top3 集中度、资产与币种敞口及持仓贡献明细',
    thumbnail: makeSvgThumb('flow'),
  },
  // ── 4. Global Intelligence & Synthesis (全球情报与决策 · 3) ──────────────
  {
    type: 'live_wire',
    title: '全球多语种快讯',
    category: 'intel',
    categoryLabel: '情报决策',
    scopes: ['dashboard', 'markets'],
    defaultW: 14, defaultH: 11, minW: 7, minH: 6,
    summary: 'EN / ZH / JA / RU 全球宏观、央行与公司突发快讯实时推送',
    thumbnail: makeSvgThumb('radar_alert'),
  },
  {
    type: 'geo_odds',
    title: '全球事件预测赔率',
    category: 'intel',
    categoryLabel: '情报决策',
    scopes: ['dashboard', 'markets'],
    defaultW: 8, defaultH: 10, minW: 5, minH: 6,
    summary: 'Polymarket 美联储路径、关税与重大地缘事件实时隐含概率',
    thumbnail: makeSvgThumb('quadrant'),
  },
  {
    type: 'desk_note',
    title: 'AI 每日交易台简报',
    category: 'intel',
    categoryLabel: '情报决策',
    scopes: ['dashboard', 'markets'],
    defaultW: 10, defaultH: 11, minW: 5, minH: 6,
    summary: '融合全球盘面、快讯与自选持仓的 24H 核心交易主线与尾部风控点',
    thumbnail: makeSvgThumb('list_panel'),
  },
]

export const GALLERY_MAP = Object.fromEntries(BUILTIN_GALLERY_CATALOG.map((x) => [x.type, x]))

/**
 * Extensible plugin hook to register custom widgets into the gallery catalog at runtime.
 */
export function registerWidget(spec) {
  if (!spec || !spec.type) return false
  const entry = {
    category: 'quant',
    categoryLabel: '扩展',
    scopes: ['dashboard', 'markets'],
    defaultW: 12,
    defaultH: 11,
    minW: 6,
    minH: 7,
    thumbnail: makeSvgThumb('quant'),
    ...spec,
  }
  const idx = BUILTIN_GALLERY_CATALOG.findIndex((x) => x.type === entry.type)
  if (idx >= 0) BUILTIN_GALLERY_CATALOG[idx] = entry
  else BUILTIN_GALLERY_CATALOG.push(entry)
  GALLERY_MAP[entry.type] = entry
  return true
}

// ============== 通用全市场搜股 + 一键自选组件（支持键盘上下选择 + Enter + 批量点星自选） ==============
export const SymbolPicker = {
  props: {
    modelValue: { type: String, default: '' },
    label: { type: String, default: '' },
    watchlist: { type: Array, default: () => [] },
    placeholder: { type: String, default: '搜股票/代码/指数…' },
    mode: { type: String, default: 'select' }, // 'select' | 'add'
    compact: { type: Boolean, default: false },
    showWatchlistStar: { type: Boolean, default: true },
    width: { type: String, default: '' },
  },
  emits: ['update:modelValue', 'pick', 'toggle-watchlist'],
  setup(props, { emit }) {
    const rootRef = ref(null)
    const inputRef = ref(null)
    const popRef = ref(null)
    const open = ref(false)
    const query = ref('')
    const hits = ref([])
    const searching = ref(false)
    const activeIdx = ref(0)
    const popStyle = ref({})
    const popOrigin = ref('top left')
    let timer = 0
    let reqSeq = 0

    const watchlistSet = computed(() => new Set((props.watchlist || []).map((w) => w.secid)))

    const displayLabel = computed(() => {
      if (props.label) return props.label
      const sid = props.modelValue
      if (!sid) return ''
      const inWl = (props.watchlist || []).find((x) => x.secid === sid)
      if (inWl) return inWl.name || inWl.symbol || sid
      const inPre = SYMBOL_PRESETS.find((x) => x.secid === sid)
      if (inPre) return inPre.name
      return sid
    })

    const presetFallback = computed(() => {
      const seen = watchlistSet.value
      return SYMBOL_PRESETS.filter((p) => !seen.has(p.secid))
    })

    const flatVisibleList = computed(() => {
      if (query.value.trim()) return hits.value || []
      return [...(props.watchlist || []), ...presetFallback.value]
    })

    function positionPopover() {
      const el = rootRef.value
      if (!el) return
      const rect = el.getBoundingClientRect()
      const popW = Math.min(312, Math.max(264, Math.round(rect.width)))
      const popH = 316
      let left = rect.left
      let originX = 'left'
      if (left + popW > window.innerWidth - 10) {
        left = Math.max(10, rect.right - popW)
        originX = 'right'
      }
      let top = rect.bottom + 5
      let originY = 'top'
      if (top + popH > window.innerHeight - 10 && rect.top > popH + 12) {
        top = Math.max(10, rect.top - popH - 5)
        originY = 'bottom'
      }
      popOrigin.value = `${originY} ${originX}`
      popStyle.value = {
        position: 'fixed',
        left: `${Math.round(left)}px`,
        top: `${Math.round(top)}px`,
        width: `${Math.round(popW)}px`,
        zIndex: 1400,
      }
    }

    function openPopover() {
      open.value = true
      activeIdx.value = 0
      nextTick(() => {
        positionPopover()
        if (inputRef.value && document.activeElement !== inputRef.value) {
          inputRef.value.focus()
        }
      })
    }

    function closePopover() {
      open.value = false
      query.value = ''
      hits.value = []
      activeIdx.value = 0
    }

    function onInput() {
      clearTimeout(timer)
      activeIdx.value = 0
      const q = (query.value || '').trim()
      if (!q) {
        hits.value = []
        searching.value = false
        return
      }
      searching.value = true
      const seq = ++reqSeq
      timer = setTimeout(async () => {
        try {
          const r = await fetch('/api/market/search?q=' + encodeURIComponent(q))
          const data = await r.json()
          if (seq !== reqSeq) return
          hits.value = (data && data.ok && Array.isArray(data.items)) ? data.items : []
          activeIdx.value = 0
        } catch (e) {
          if (seq === reqSeq) hits.value = []
        } finally {
          if (seq === reqSeq) searching.value = false
        }
      }, 160)
    }

    function onKeydown(e) {
      const list = flatVisibleList.value
      if (e.key === 'Escape') {
        e.stopPropagation()
        e.preventDefault()
        closePopover()
        return
      }
      if (!list.length) return
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        activeIdx.value = (activeIdx.value + 1) % list.length
        nextTick(() => {
          const cur = popRef.value && popRef.value.querySelector('.sp-pop-item.is-active')
          if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: 'nearest' })
        })
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        activeIdx.value = (activeIdx.value - 1 + list.length) % list.length
        nextTick(() => {
          const cur = popRef.value && popRef.value.querySelector('.sp-pop-item.is-active')
          if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: 'nearest' })
        })
      } else if (e.key === 'Enter') {
        e.preventDefault()
        const target = list[activeIdx.value] || list[0]
        if (target) onPick(target)
      }
    }

    function onPick(item) {
      if (!item || !item.secid) return
      if (props.mode === 'select') {
        emit('update:modelValue', item.secid)
      }
      emit('pick', item)
      closePopover()
    }

    function onToggleStar(item) {
      if (!item || !item.secid) return
      emit('toggle-watchlist', {
        secid: item.secid,
        symbol: item.symbol || item.secid,
        name: item.name || item.symbol || item.secid,
      })
    }

    function onDocPointerDown(e) {
      if (!open.value) return
      if (rootRef.value && rootRef.value.contains(e.target)) return
      if (popRef.value && popRef.value.contains(e.target)) return
      closePopover()
    }

    function onWinResizeOrScroll() {
      if (open.value) positionPopover()
    }

    function bindOpenListeners(on) {
      if (on) {
        document.addEventListener('pointerdown', onDocPointerDown, true)
        window.addEventListener('resize', onWinResizeOrScroll)
      } else {
        document.removeEventListener('pointerdown', onDocPointerDown, true)
        window.removeEventListener('resize', onWinResizeOrScroll)
      }
    }
    watch(open, (val) => bindOpenListeners(!!val))
    onBeforeUnmount(() => {
      clearTimeout(timer)
      bindOpenListeners(false)
    })

    return {
      rootRef, inputRef, popRef, open, query, hits, searching, activeIdx, popStyle, popOrigin,
      watchlistSet, displayLabel, presetFallback,
      STAR_SVG, STAR_FILL_SVG, REFRESH_SVG, FIT_SVG, DOWNLOAD_SVG, INSIGHT_SVG, SPARKLE_SVG, SEARCH_SVG,
      openPopover, closePopover, onInput, onKeydown, onPick, onToggleStar,
    }
  },
  template: `
    <div ref="rootRef" class="sp-picker" :class="{ compact: compact, open: open }" :style="width ? { width } : undefined">
      <div class="sp-trigger" @click="openPopover">
        <span class="sp-ico" v-html="SEARCH_SVG"></span>
        <input
          v-if="open || mode === 'add'"
          ref="inputRef"
          v-model="query"
          type="text"
          class="sp-input"
          :placeholder="mode === 'select' && displayLabel ? displayLabel : placeholder"
          @focus="openPopover"
          @input="onInput"
          @keydown="onKeydown"
        />
        <span v-else class="sp-val" :title="displayLabel || placeholder">{{ displayLabel || placeholder }}</span>
        <span v-if="!open && mode === 'select'" class="sp-caret">▾</span>
      </div>

      <teleport to="body">
        <aui-menu-pop :open="open" :origin="popOrigin" panel-class="sp-popover" :panel-style="popStyle" :stop-pointerdown="true">
          <div ref="popRef" class="sp-pop-inner">
          <div v-if="query.trim()" class="sp-pop-body">
            <div class="sp-pop-sec">
              <span>搜索结果</span>
              <span class="ft-mono">{{ searching ? '搜索中…' : hits.length }}</span>
            </div>
            <div v-if="!searching && !hits.length" class="sp-pop-empty">未找到匹配标的</div>
            <div v-for="(it, idx) in hits" :key="'h-' + it.secid"
                 class="sp-pop-item" :class="{ on: modelValue === it.secid, 'is-active': activeIdx === idx }"
                 @mouseenter="activeIdx = idx" @click="onPick(it)">
              <div class="sp-id">
                <span class="sp-name">{{ it.name || it.symbol }}</span>
                <span class="ft-mono sp-code">{{ it.symbol || it.secid }}</span>
              </div>
              <span class="sp-mkt">{{ it.market || '' }}</span>
              <aui-star-button v-if="showWatchlistStar" btn-class="sp-wl-pill" :active="watchlistSet.has(it.secid)"
                               :title="watchlistSet.has(it.secid) ? '移出自选' : '加入自选'"
                               @click="onToggleStar(it)">
                <span class="sp-wl-ico" v-html="watchlistSet.has(it.secid) ? STAR_FILL_SVG : STAR_SVG"></span>
              </aui-star-button>
            </div>
          </div>

          <div v-else class="sp-pop-body">
            <template v-if="watchlist && watchlist.length">
              <div class="sp-pop-sec">
                <span>自选标的</span>
                <span class="ft-mono">{{ watchlist.length }}</span>
              </div>
              <div v-for="(w, idx) in watchlist" :key="'w-' + w.secid"
                   class="sp-pop-item" :class="{ on: modelValue === w.secid, 'is-active': activeIdx === idx }"
                   @mouseenter="activeIdx = idx" @click="onPick(w)">
                <div class="sp-id">
                  <span class="sp-name">{{ w.name || w.symbol }}</span>
                  <span class="ft-mono sp-code">{{ w.symbol || w.secid }}</span>
                </div>
                <span v-if="w.pct != null" class="ft-mono sp-pct" :style="{ color: w.pct > 0 ? 'var(--up)' : (w.pct < 0 ? 'var(--down)' : 'var(--muted-foreground)') }">
                  {{ w.pct > 0 ? '+' : '' }}{{ Number(w.pct).toFixed(2) }}%
                </span>
                <span v-else class="sp-mkt"></span>
                <aui-star-button v-if="showWatchlistStar" btn-class="sp-wl-pill" :active="true" title="移出自选"
                                 @click="onToggleStar(w)">
                  <span class="sp-wl-ico" v-html="STAR_FILL_SVG"></span>
                </aui-star-button>
              </div>
            </template>

            <div class="sp-pop-sec">
              <span>常用标的</span>
            </div>
            <div v-for="(p, pidx) in presetFallback" :key="'p-' + p.secid"
                 class="sp-pop-item" :class="{ on: modelValue === p.secid, 'is-active': activeIdx === ((watchlist ? watchlist.length : 0) + pidx) }"
                 @mouseenter="activeIdx = (watchlist ? watchlist.length : 0) + pidx" @click="onPick(p)">
              <div class="sp-id">
                <span class="sp-name">{{ p.name }}</span>
                <span class="ft-mono sp-code">{{ p.symbol }}</span>
              </div>
              <span class="sp-mkt">{{ p.market }}</span>
              <aui-star-button v-if="showWatchlistStar" btn-class="sp-wl-pill" :active="watchlistSet.has(p.secid)"
                               :title="watchlistSet.has(p.secid) ? '移出自选' : '加入自选'"
                               @click="onToggleStar(p)">
                <span class="sp-wl-ico" v-html="watchlistSet.has(p.secid) ? STAR_FILL_SVG : STAR_SVG"></span>
              </aui-star-button>
            </div>
          </div>
          </div>
        </aui-menu-pop>
      </teleport>
    </div>
  `,
}

function deepClonePreserveFns(val, seen = new WeakMap()) {
  if (val === null || typeof val !== 'object') return val
  if (seen.has(val)) return seen.get(val)
  if (Array.isArray(val)) {
    const arr = []
    seen.set(val, arr)
    for (let i = 0; i < val.length; i++) arr.push(deepClonePreserveFns(val[i], seen))
    return arr
  }
  const out = {}
  seen.set(val, out)
  for (const k of Object.keys(val)) {
    out[k] = deepClonePreserveFns(val[k], seen)
  }
  return out
}

function isNeutralHardcodedColor(col) {
  if (typeof col !== 'string') return false
  const c = col.trim().toLowerCase()
  return [
    '#000', '#000000', '#111', '#111111', '#222', '#222222', '#333', '#333333',
    '#444', '#555', '#666', '#666666', '#777', '#888', '#999', '#aaa', '#bbb',
    '#ccc', '#cccccc', '#ddd', '#dddddd', '#e5e5e5', '#e6e6e6', '#eee', '#eeeeee',
    '#f0f0f0', '#f5f5f5', '#fff', '#ffffff', 'black', 'white', 'gray', 'grey',
  ].includes(c)
}

function harmonizeEchartsOption(rawOpt, dark, env = {}) {
  if (!rawOpt || typeof rawOpt !== 'object') return {}
  const opt = deepClonePreserveFns(rawOpt)
  if ('_card' in opt) delete opt._card
  const fg = dark ? '#ededed' : '#171717'
  const muted = dark ? '#8f8f96' : '#66666d'
  const split = dark ? 'rgba(237,237,237,0.06)' : 'rgba(23,23,23,0.06)'
  const border = dark ? 'rgba(237,237,237,0.12)' : 'rgba(23,23,23,0.12)'
  const palette = dark
    ? ['#60a5fa', '#4cc38a', '#f59e0b', '#a78bfa', '#f472b6', '#38bdf8', '#94a3b8']
    : ['#1d4ed8', '#16a34a', '#d97706', '#6d28d9', '#db2777', '#0284c7', '#64748b']

  const w = Number(env.width) || 0
  const h = Number(env.height) || 0
  const responsive = env.responsive !== false && w > 0 && h > 0
  const inCard = !!env.inCard
  const isTiny = responsive && (w < 300 || h < 190)
  const isNarrow = responsive && w < 420
  const isShort = responsive && h < 245
  const isCompact = isNarrow || isShort

  opt.backgroundColor = 'transparent'
  if (!Array.isArray(opt.color) || !opt.color.length) {
    opt.color = palette
  }
  if (typeof opt.animation === 'undefined') opt.animation = true
  opt.animationDuration = 320
  opt.animationDurationUpdate = 180
  opt.textStyle = {
    fontFamily: '"Microsoft YaHei UI", "Microsoft YaHei", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif',
    ...(opt.textStyle || {}),
    color: fg,
  }

  const seriesList = Array.isArray(opt.series) ? opt.series : (opt.series ? [opt.series] : [])
  const firstType = seriesList[0]?.type
  const isNonCartesian = ['pie', 'radar', 'gauge', 'treemap', 'sankey', 'funnel', 'graph'].includes(firstType)

  if (opt.title) {
    const patchTitle = (t) => {
      if (!t || typeof t !== 'object') return t
      // 卡片外壳已展示标题，嵌入卡片时强制隐藏重复内嵌 title
      if (inCard) {
        return { ...t, show: false }
      }
      return {
        ...t,
        textStyle: { fontSize: isCompact ? 12 : 13, fontWeight: 500, color: fg, ...(t.textStyle || {}) },
        subtextStyle: { fontSize: 11, color: muted, ...(t.subtextStyle || {}) },
      }
    }
    opt.title = Array.isArray(opt.title) ? opt.title.map(patchTitle) : patchTitle(opt.title)
  }

  let hasVisibleLegend = false
  if (opt.legend) {
    const patchLeg = (l) => {
      if (!l || typeof l !== 'object') return l
      if (l.show === false) return l
      // 单序列笛卡尔图表自动隐藏冗余图例
      if (inCard && !isNonCartesian && seriesList.length <= 1) {
        return { ...l, show: false }
      }
      hasVisibleLegend = true
      const next = {
        type: 'scroll',
        icon: 'circle',
        pageIconSize: 10,
        pageIconColor: fg,
        pageIconInactiveColor: border,
        pageTextStyle: { color: muted, fontSize: 11 },
        itemWidth: 6,
        itemHeight: 6,
        itemGap: 12,
        ...l,
        textStyle: { fontSize: isCompact ? 11 : 11.5, color: muted, ...(l.textStyle || {}) },
      }
      if (inCard && isNarrow && (next.orient === 'vertical' || (next.right !== undefined && next.top === undefined))) {
        next.orient = 'horizontal'
        next.top = 2
        next.left = 6
        next.right = 6
        delete next.bottom
      }
      return next
    }
    opt.legend = Array.isArray(opt.legend) ? opt.legend.map(patchLeg) : patchLeg(opt.legend)
  }

  const rawTooltip = (opt.tooltip && typeof opt.tooltip === 'object') ? { ...opt.tooltip } : {}
  if (typeof rawTooltip.valueFormatter === 'string') {
    const tpl = rawTooltip.valueFormatter
    rawTooltip.valueFormatter = (v) => (v == null ? '-' : tpl.replace(/\{c\}|\{value\}/g, String(v)))
  }
  opt.tooltip = {
    trigger: isNonCartesian ? 'item' : 'axis',
    confine: true,
    backgroundColor: dark ? 'rgba(25,25,27,0.96)' : 'rgba(255,255,255,0.98)',
    borderColor: border,
    borderWidth: 1,
    padding: [8, 12],
    extraCssText: dark
      ? 'border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,0.42);font-variant-numeric:tabular-nums;'
      : 'border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,0.08);font-variant-numeric:tabular-nums;',
    textStyle: { color: fg, fontSize: isTiny ? 11 : 12 },
    ...rawTooltip,
  }

  const patchAxis = (ax, isY = false) => {
    if (!ax) return ax
    const one = (a) => {
      if (!a || typeof a !== 'object') return a
      const rawLineStyle = (a.axisLine && a.axisLine.lineStyle) || {}
      const rawSplitStyle = (a.splitLine && a.splitLine.lineStyle) || {}
      const nextLineCol = (!rawLineStyle.color || isNeutralHardcodedColor(rawLineStyle.color)) ? border : rawLineStyle.color
      const nextSplitCol = (!rawSplitStyle.color || isNeutralHardcodedColor(rawSplitStyle.color)) ? split : rawSplitStyle.color
      const rawLbl = (a.axisLabel && typeof a.axisLabel === 'object') ? { ...a.axisLabel } : {}
      if (rawLbl.color && isNeutralHardcodedColor(rawLbl.color)) rawLbl.color = muted
      const next = {
        ...a,
        axisTick: { show: false, ...(a.axisTick || {}) },
        axisLabel: {
          fontSize: isTiny ? 10 : (isCompact ? 10.5 : 11),
          color: muted,
          ...(isY ? {} : { hideOverlap: true }),
          ...rawLbl,
          ...(isTiny && typeof rawLbl.fontSize === 'number' ? { fontSize: Math.min(rawLbl.fontSize, 10) } : {}),
        },
        axisLine: {
          show: !isY,
          ...(a.axisLine || {}),
          lineStyle: { width: 1, ...rawLineStyle, color: nextLineCol },
        },
        splitLine: {
          show: isY,
          ...(a.splitLine || {}),
          lineStyle: { type: 'dashed', width: 1, ...rawSplitStyle, color: nextSplitCol },
        },
        nameTextStyle: { color: muted, fontSize: 11, ...(a.nameTextStyle || {}) },
      }
      if (inCard && isTiny && next.name) {
        next.name = ''
      }
      return next
    }
    return Array.isArray(ax) ? ax.map(one) : one(ax)
  }
  if (opt.xAxis) opt.xAxis = patchAxis(opt.xAxis, false)
  if (opt.yAxis) opt.yAxis = patchAxis(opt.yAxis, true)

  const y0Axis = Array.isArray(opt.yAxis) ? opt.yAxis[0] : opt.yAxis
  const isHorizontalBar = !!(y0Axis && y0Axis.type === 'category')

  // 统一曲线质感、柱图圆角，并修复 markLine/label 对比度
  for (let si = 0; si < seriesList.length; si++) {
    const s = seriesList[si]
    if (!s || typeof s !== 'object') continue
    if (s.type === 'line') {
      if (typeof s.showSymbol === 'undefined') s.showSymbol = false
      if (typeof s.symbolSize === 'undefined') s.symbolSize = 5
      if (typeof s.smooth === 'undefined') s.smooth = 0.22
      s.lineStyle = { width: 2, ...(s.lineStyle || {}) }
      if (inCard && seriesList.length === 1 && !s.areaStyle) {
        const cHex = (s.lineStyle && s.lineStyle.color) || (s.itemStyle && s.itemStyle.color) || opt.color[0]
        if (typeof cHex === 'string' && cHex.startsWith('#') && cHex.length === 7) {
          const r = parseInt(cHex.slice(1, 3), 16)
          const g = parseInt(cHex.slice(3, 5), 16)
          const b = parseInt(cHex.slice(5, 7), 16)
          s.areaStyle = {
            color: {
              type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
              colorStops: [
                { offset: 0, color: `rgba(${r},${g},${b},${dark ? 0.18 : 0.13})` },
                { offset: 1, color: `rgba(${r},${g},${b},0)` },
              ],
            },
          }
        }
      }
    } else if (s.type === 'bar') {
      if (typeof s.barMaxWidth === 'undefined') s.barMaxWidth = 28
      const rawIs = (s.itemStyle && typeof s.itemStyle === 'object') ? { ...s.itemStyle } : {}
      if (typeof rawIs.borderRadius === 'undefined') {
        rawIs.borderRadius = isHorizontalBar ? [0, 4, 4, 0] : [4, 4, 0, 0]
      }
      s.itemStyle = rawIs
    }
    if (s.markLine) {
      if (s.markLine.lineStyle && isNeutralHardcodedColor(s.markLine.lineStyle.color)) {
        s.markLine.lineStyle = { ...s.markLine.lineStyle, color: dark ? '#8f8f96' : '#66666d' }
      }
      if (s.markLine.label && (!s.markLine.label.color || isNeutralHardcodedColor(s.markLine.label.color))) {
        s.markLine.label = {
          ...s.markLine.label,
          color: fg,
          fontSize: isCompact ? 10 : (s.markLine.label.fontSize || 11),
        }
      }
      if (Array.isArray(s.markLine.data)) {
        s.markLine.data = s.markLine.data.map((d) => {
          if (!d || typeof d !== 'object') return d
          const nd = { ...d }
          if (nd.lineStyle && isNeutralHardcodedColor(nd.lineStyle.color)) {
            nd.lineStyle = { ...nd.lineStyle, color: dark ? '#8f8f96' : '#66666d' }
          }
          return nd
        })
      }
    }
    if (s.label && isNeutralHardcodedColor(s.label.color)) {
      s.label = { ...s.label, color: fg }
    }
  }

  if (!opt.grid) {
    if (!isNonCartesian) {
      opt.grid = {
        left: isNarrow ? 8 : 12,
        right: isNarrow ? 12 : 16,
        top: hasVisibleLegend ? (isShort ? 26 : 32) : (isShort ? 12 : 18),
        bottom: isShort ? 12 : 20,
        containLabel: true,
      }
    }
  } else if (!Array.isArray(opt.grid)) {
    opt.grid.containLabel = true
    if (inCard && responsive) {
      // 限制对话生成图表硬编码的大像素边距，释放绘图区空间
      if (typeof opt.grid.left === 'number' && opt.grid.left > 24) {
        opt.grid.left = isNarrow ? 6 : 12
      }
      if (typeof opt.grid.right === 'number' && opt.grid.right > 32) {
        opt.grid.right = isNarrow ? 14 : 26
      }
      if (typeof opt.grid.top === 'number') {
        const minTop = hasVisibleLegend ? (isShort ? 26 : 32) : (isShort ? 12 : 18)
        opt.grid.top = Math.min(opt.grid.top, minTop + 8)
        if (hasVisibleLegend && opt.grid.top < minTop) opt.grid.top = minTop
      }
      if (typeof opt.grid.bottom === 'number' && opt.grid.bottom > 26) {
        opt.grid.bottom = isShort ? 10 : 18
      }
    }
  }

  // 对话自定义图表在看板内缩放时的智能密度与非笛卡尔自适应
  if (inCard && responsive) {
    const y0 = Array.isArray(opt.yAxis) ? opt.yAxis[0] : opt.yAxis
    const x0 = Array.isArray(opt.xAxis) ? opt.xAxis[0] : opt.xAxis
    const hasYZoom = Array.isArray(opt.dataZoom) && opt.dataZoom.some((z) => z && z.yAxisIndex !== undefined)
    const hasXZoom = Array.isArray(opt.dataZoom) && opt.dataZoom.some((z) => z && (z.xAxisIndex !== undefined || z.yAxisIndex === undefined))

    // 1) 横向类目条形图（如 30 个行业排名）：高度不足时自动注入滚轮+超细滑块，拉高自动展开全部
    if (y0 && y0.type === 'category' && Array.isArray(y0.data) && y0.data.length >= 7 && !Array.isArray(opt.grid)) {
      const n = y0.data.length
      const gTop = typeof opt.grid?.top === 'number' ? opt.grid.top : 20
      const gBot = typeof opt.grid?.bottom === 'number' ? opt.grid.bottom : 18
      const plotH = Math.max(72, h - gTop - gBot - 16)
      const minRowPx = isTiny ? 15 : 17.5
      const maxVis = Math.max(4, Math.floor(plotH / minRowPx))
      const maxChars = w < 290 ? 4 : (w < 390 ? 6 : (w < 520 ? 8 : 14))
      if (!y0.axisLabel.formatter) {
        y0.axisLabel.formatter = (v) => {
          const s = String(v ?? '')
          return s.length > maxChars ? s.slice(0, maxChars) + '…' : s
        }
      }
      if (n > maxVis && !hasYZoom) {
        y0.axisLabel.interval = 0
        const dz = Array.isArray(opt.dataZoom) ? opt.dataZoom.slice() : []
        dz.push(
          {
            type: 'inside',
            yAxisIndex: 0,
            startValue: 0,
            endValue: maxVis - 1,
            zoomOnMouseWheel: false,
            moveOnMouseWheel: true,
            moveOnMouseMove: false,
          },
          {
            type: 'slider',
            yAxisIndex: 0,
            width: 8,
            right: 2,
            top: gTop,
            bottom: gBot + 8,
            startValue: 0,
            endValue: maxVis - 1,
            showDetail: false,
            brushSelect: false,
            borderColor: 'transparent',
            backgroundColor: dark ? 'rgba(148,163,184,0.12)' : 'rgba(15,23,42,0.06)',
            fillerColor: dark ? 'rgba(59,130,246,0.45)' : 'rgba(59,130,246,0.38)',
            handleSize: 0,
          },
        )
        opt.dataZoom = dz
        if (opt.grid && !Array.isArray(opt.grid)) {
          opt.grid.right = Math.max(Number(opt.grid.right) || 0, isNarrow ? 22 : 34)
        }
      } else {
        y0.axisLabel.interval = 0
      }
      // 窄卡片隐藏易溢出的柱外数值标签，靠 hover tooltip 精确读取
      for (const s of seriesList) {
        if (s && s.type === 'bar' && s.label && s.label.show) {
          if (w < 300) {
            s.label = { ...s.label, show: false }
          } else {
            s.label = { ...s.label, fontSize: isCompact ? 9 : Math.min(10.5, Number(s.label.fontSize) || 10) }
          }
        }
      }
    }

    // 2) 纵向类目图（柱图/折线）：超窄自动倾斜标签或启用滚轮缩放
    if (x0 && x0.type === 'category' && Array.isArray(x0.data) && x0.data.length >= 6 && !Array.isArray(opt.grid)) {
      const n = x0.data.length
      const pxPerCat = (w - 40) / n
      if (pxPerCat < 38 && typeof x0.axisLabel.rotate === 'undefined') {
        x0.axisLabel.rotate = pxPerCat < 24 ? 32 : 20
      }
      if (n > 18 && w < 380 && !hasXZoom) {
        const dz = Array.isArray(opt.dataZoom) ? opt.dataZoom.slice() : []
        dz.push({ type: 'inside', xAxisIndex: 0, start: 0, end: Math.max(40, Math.round((14 / n) * 100)) })
        opt.dataZoom = dz
      }
    }

    // 3) 饼图 / 雷达 / 仪表盘随容器比例自动缩放半径与居中
    for (const s of seriesList) {
      if (!s || typeof s !== 'object') continue
      if (s.type === 'pie') {
        s.center = ['50%', hasVisibleLegend ? '56%' : '50%']
        if (isTiny) {
          s.radius = Array.isArray(s.radius) ? ['34%', '66%'] : '66%'
          s.label = { ...(s.label || {}), show: false }
          s.labelLine = { ...(s.labelLine || {}), show: false }
        } else if (isCompact) {
          s.radius = Array.isArray(s.radius) ? ['34%', '62%'] : '62%'
          if (s.label) s.label = { ...s.label, fontSize: 9.5 }
        }
      } else if (s.type === 'gauge') {
        s.radius = isTiny ? '92%' : '86%'
        s.detail = { ...(s.detail || {}), fontSize: isTiny ? 14 : (isCompact ? 16 : 20) }
        s.title = { ...(s.title || {}), fontSize: isTiny ? 10 : 11.5 }
      }
    }
    if (opt.radar) {
      const patchRadar = (rd) => ({
        ...rd,
        center: ['50%', hasVisibleLegend ? '56%' : '52%'],
        radius: isTiny ? '52%' : (isCompact ? '58%' : (rd.radius || '66%')),
        axisName: { fontSize: isTiny ? 9 : (isCompact ? 10 : 11), color: muted, ...(rd.axisName || {}) },
      })
      opt.radar = Array.isArray(opt.radar) ? opt.radar.map(patchRadar) : patchRadar(opt.radar)
    }
  }

  return opt
}

function fmtCompactAxis(v) {
  const n = Number(v)
  if (!Number.isFinite(n)) return String(v)
  const abs = Math.abs(n)
  if (abs >= 1e5) return (n / 1e3).toFixed(0) + 'k'
  if (abs >= 1e4) return (n / 1e3).toFixed(1) + 'k'
  if (abs >= 100) return n.toFixed(0)
  if (abs >= 1) return n.toFixed(2).replace(/\.?0+$/, '')
  return n.toFixed(3).replace(/\.?0+$/, '')
}

function calcSma(closes, period) {
  const out = []
  let sum = 0
  for (let i = 0; i < closes.length; i++) {
    sum += closes[i]
    if (i >= period) sum -= closes[i - period]
    out.push(i >= period - 1 ? Number((sum / period).toFixed(4)) : null)
  }
  return out
}

function calcEma(closes, period) {
  const out = []
  const k = 2 / (period + 1)
  let ema = null
  for (let i = 0; i < closes.length; i++) {
    const v = closes[i]
    ema = ema === null ? v : (v * k + ema * (1 - k))
    out.push(i >= period - 1 ? Number(ema.toFixed(4)) : null)
  }
  return out
}

export const O2Echarts = {
  props: {
    option: { type: Object, default: null },
    theme: { type: String, default: 'light' },
    height: { type: String, default: '100%' },
    wantSnapshot: { type: Boolean, default: false },
    responsive: { type: Boolean, default: true },
    inCard: { type: Boolean, default: false },
  },
  emits: ['snapshot', 'chart-click'],
  setup(props, { emit, expose }) {
    const elRef = ref(null)
    let inst = null
    let ro = null
    let rafId = 0
    let relayoutTimer = 0
    let snapTimer = 0
    let lastW = 0
    let lastH = 0

    function capturePng(pixelRatio = 1.5) {
      if (!inst) return ''
      try {
        return inst.getDataURL({ type: 'png', pixelRatio, backgroundColor: props.theme === 'dark' ? '#0f172a' : '#ffffff' })
      } catch (e) {
        return ''
      }
    }

    let echartsLoading = false
    let unmounted = false

    function draw() {
      const el = elRef.value
      if (!el || !el.clientWidth || !el.clientHeight || !props.option) return
      const ec = getEchartsSync()
      if (!ec) {
        if (!echartsLoading) {
          echartsLoading = true
          loadEcharts().then(() => {
            echartsLoading = false
            if (!unmounted) scheduleDraw()
          }).catch(() => { echartsLoading = false })
        }
        return
      }
      lastW = el.clientWidth
      lastH = el.clientHeight
      if (!inst) {
        inst = ec.init(el)
        inst.on('click', (p) => emit('chart-click', p))
      }
      const dark = props.theme === 'dark'
      const harmonized = harmonizeEchartsOption(props.option, dark, {
        width: lastW,
        height: lastH,
        responsive: props.responsive,
        inCard: props.inCard,
      })
      inst.setOption(harmonized, { notMerge: true })
      if (props.wantSnapshot) {
        clearTimeout(snapTimer)
        snapTimer = setTimeout(() => {
          const url = capturePng()
          if (url) emit('snapshot', url)
        }, 280)
      }
    }

    let dirtyOnHidden = false
    let drawRaf = 0
    function scheduleDraw() {
      if (drawRaf) cancelAnimationFrame(drawRaf)
      drawRaf = requestAnimationFrame(() => {
        drawRaf = 0
        const el = elRef.value
        if (!el || !el.clientWidth || !el.clientHeight) {
          dirtyOnHidden = true
          return
        }
        dirtyOnHidden = false
        draw()
      })
    }

    onMounted(() => {
      nextTick(() => {
        draw()
        if (elRef.value && typeof ResizeObserver !== 'undefined') {
          ro = new ResizeObserver((entries) => {
            const cr = entries[0] && entries[0].contentRect
            if (!cr || cr.width <= 0 || cr.height <= 0) return
            const nw = Math.round(cr.width)
            const nh = Math.round(cr.height)
            if (rafId) cancelAnimationFrame(rafId)
            rafId = requestAnimationFrame(() => {
              rafId = 0
              if (!elRef.value) return
              if (!inst || dirtyOnHidden) {
                dirtyOnHidden = false
                draw()
                return
              }
              inst.resize()
              if (props.responsive && props.inCard && (Math.abs(nw - lastW) >= 24 || Math.abs(nh - lastH) >= 24)) {
                clearTimeout(relayoutTimer)
                relayoutTimer = setTimeout(() => {
                  if (elRef.value && inst) draw()
                }, 140)
              }
            })
          })
          ro.observe(elRef.value)
        }
      })
    })

    watch(() => [props.option, props.theme, props.responsive, props.inCard], scheduleDraw)

    onBeforeUnmount(() => {
      unmounted = true
      clearTimeout(snapTimer)
      clearTimeout(relayoutTimer)
      if (rafId) cancelAnimationFrame(rafId)
      if (drawRaf) cancelAnimationFrame(drawRaf)
      if (ro) ro.disconnect()
      if (inst) { inst.dispose(); inst = null }
    })

    expose({ capturePng })
    return { elRef }
  },
  template: `<div ref="elRef" :style="{ width: '100%', height: height, minHeight: 0, flex: height === '100%' ? '1 1 auto' : undefined }"></div>`,
}

function parseCustomSecidList(raw) {
  if (!raw) return []
  if (Array.isArray(raw)) {
    return raw.map((x) => (typeof x === 'string' ? { secid: x, name: x } : x)).filter((x) => x && x.secid)
  }
  return String(raw).split(',').map((s) => s.trim()).filter(Boolean).map((sid) => {
    const pre = SYMBOL_PRESETS.find((p) => p.secid === sid)
    return { secid: sid, name: (pre && pre.name) || sid }
  })
}

function normalizeRedlines(cfg) {
  const out = []
  if (cfg && Array.isArray(cfg.redlines)) {
    for (const r of cfg.redlines) {
      if (r && Number.isFinite(Number(r.price)) && String(r.price).trim() !== '') {
        out.push({ price: Number(r.price), label: r.label || '预警线', color: r.color || '#f43f5e' })
      }
    }
  }
  if (!out.length && cfg && Number.isFinite(Number(cfg.redline)) && String(cfg.redline).trim() !== '') {
    out.push({ price: Number(cfg.redline), label: cfg.redlineLabel || '预警线', color: '#f43f5e' })
  }
  return out
}

const QUANT_FETCH_CACHE = new Map()
const QUANT_INFLIGHT = new Map()

export const QuantWidget = {
  components: { 'o2-echarts': O2Echarts, 'symbol-picker': SymbolPicker, 'super-chart': SuperChart, 'lightweight-live-chart': LightweightLiveChart },
  props: {
    type: { type: String, required: true },
    widgetId: { type: String, default: '' },
    config: { type: Object, default: () => ({}) },
    theme: { type: String, default: 'light' },
    sectors: { type: Array, default: () => [] },
    chokepoints: { type: Array, default: () => [] },
    customWidgets: { type: Array, default: () => [] },
    watchlist: { type: Array, default: () => [] },
    overview: { type: Object, default: () => ({}) },
    macro: { type: Object, default: () => ({}) },
    geo: { type: Object, default: () => ({}) },
    movers: { type: Object, default: () => ({}) },
    newsStatus: { type: Object, default: () => ({}) },
    newsItems: { type: Array, default: () => [] },
    headerLifted: { type: Boolean, default: false },
  },
  emits: ['pick-symbol', 'pick-marker', 'ask-ai', 'update-thumb', 'update-config', 'toggle-watchlist'],
  setup(props, { emit, expose }) {
    const wrapRef = ref(null)
    const chartRef = ref(null)
    const boxW = ref(560)
    const boxH = ref(320)
    let boxRo = null

    const loading = ref(false)
    const secid = ref((props.config && props.config.secid) || '0.399300')
    const secidName = ref((props.config && props.config.secidName) || '')
    const interval = ref((props.config && props.config.interval) || '1d')
    const barLimit = ref(Number(props.config?.limit) || 140)
    const showBoll = ref(props.config?.overlays ? !!props.config.overlays.boll : !!props.config?.showBoll)
    const redlineVal = ref(props.config?.redline ?? '')
    const redlineLabel = ref(props.config?.redlineLabel || '预警线')
    const rebasedGroup = ref((props.config && props.config.group) || (props.config && props.config.secids ? 'custom' : 'global_idx'))
    const rebasedLimit = ref(Number(props.config?.rebasedLimit) || 90)
    const customCompareList = ref(parseCustomSecidList(props.config && (props.config.customSymbols || props.config.secids)))
    const formulaPreset = ref((props.config && props.config.preset) || 'gold_oil')
    const formulaSecidA = ref((props.config && props.config.secid_a) || '101.GC00Y')
    const formulaNameA = ref((props.config && props.config.name_a) || '')
    const formulaSecidB = ref((props.config && props.config.secid_b) || '112.B00Y')
    const formulaNameB = ref((props.config && props.config.name_b) || '')
    const formulaOp = ref((props.config && props.config.op) || 'ratio')
    const factorPack = ref((props.config && props.config.factor_pack) || 'oversold_reversal')
    const corrGroup = ref((props.config && props.config.corrGroup) || 'macro_core')
    const corrLimit = ref(Number(props.config?.corrLimit) || 60)
    const riskLimit = ref(Number(props.config?.riskLimit) || 240)
    const styleView = ref((props.config && props.config.styleView) || 'radar')
    const barcodeZoneFilter = ref('all')
    const divFilter = ref((props.config && props.config.defaultFilter) || 'all')
    const divSensitivity = ref((props.config && props.config.sensitivity) || 'standard')
    const expandedDivId = ref('')
    function toggleDivExpand(key) {
      const k = String(key || '')
      expandedDivId.value = expandedDivId.value === k ? '' : k
    }
    const chokeMode = ref((props.config && props.config.chokeMode) || 'split')
    const catalystFilter = ref((props.config && props.config.catalystFilter) || 'all')
    const ustRange = ref((props.config && props.config.range) || '2y')

    const rawData = shallowRef(null)
    let redlineTimer = 0

    const watchlistSet = computed(() => new Set((props.watchlist || []).map((w) => w.secid)))

    const proKlineInitialIndicators = computed(() => {
      const cfg = props.config || {}
      if (Array.isArray(cfg.indicators) && cfg.indicators.length) return cfg.indicators
      const hasExplicit = !!(cfg.overlays || cfg.showMa != null || cfg.showBoll != null || cfg.showVol != null || cfg.showMarkers != null)
      if (!hasExplicit) return null
      const ov = cfg.overlays || {}
      const out = []
      const showMa = cfg.showMa !== false && ov.ma5 !== false && ov.ma !== false
      if (showMa) out.push({ type: 'ma', params: { length: 5 } }, { type: 'ma', params: { length: 20 } }, { type: 'ma', params: { length: 60 } })
      if (ov.boll || cfg.showBoll) out.push({ type: 'boll' })
      if (cfg.showVol !== false && ov.vol !== false) out.push({ type: 'vol' })
      if (ov.macd) out.push({ type: 'macd' })
      if (ov.rsi) out.push({ type: 'rsi' })
      return out.length ? out : [{ type: 'vol' }]
    })

    const klineOverlays = computed(() => {
      const ov = (props.config && props.config.overlays) || {}
      return {
        ma5: ov.ma5 !== false,
        ma10: !!ov.ma10,
        ma20: ov.ma20 !== false,
        ma60: !!ov.ma60,
        ema12: !!ov.ema12,
        ema26: !!ov.ema26,
        boll: ov.boll !== undefined ? !!ov.boll : showBoll.value,
        vol: ov.vol !== false,
        macd: !!ov.macd,
        rsi: !!ov.rsi,
      }
    })

    const barcodeSecidsParam = computed(() => {
      const mode = (props.config && props.config.poolMode) || 'default'
      if (mode === 'watchlist') {
        return (props.watchlist || []).map((w) => w.secid).filter(Boolean).join(',')
      }
      if (mode === 'custom') {
        return parseCustomSecidList(props.config && (props.config.barcodeSymbols || props.config.secids)).map((x) => x.secid).join(',')
      }
      return ''
    })

    function emitConfig(patch) {
      emit('update-config', patch)
    }

    function onPickMainSymbol(item) {
      if (!item || !item.secid) return
      secid.value = item.secid
      secidName.value = item.name || item.symbol || item.secid
      emitConfig({ secid: secid.value, secidName: secidName.value })
    }

    function onSetInterval(iv) {
      interval.value = iv
      emitConfig({ interval: iv })
    }

    function onToggleBoll() {
      showBoll.value = !showBoll.value
      emitConfig({
        showBoll: showBoll.value,
        overlays: { ...klineOverlays.value, boll: showBoll.value },
      })
    }

    function onToggleKlineOverlay(key) {
      const cur = !!klineOverlays.value[key]
      emitConfig({
        overlays: { ...klineOverlays.value, [key]: !cur },
      })
    }

    function onRedlineInput() {
      clearTimeout(redlineTimer)
      redlineTimer = setTimeout(() => {
        emitConfig({ redline: redlineVal.value, redlineLabel: redlineLabel.value })
      }, 360)
    }

    function onSelectRebasedGroup(gid) {
      rebasedGroup.value = gid
      if (gid === 'custom') {
        if (!customCompareList.value.length) {
          customCompareList.value = parseCustomSecidList(REBASED_GROUPS[0].secids)
        }
        emitConfig({
          group: 'custom',
          secids: customCompareList.value.map((x) => x.secid).join(','),
          customSymbols: customCompareList.value.slice(),
        })
      } else {
        emitConfig({ group: gid, secids: '' })
      }
    }

    function onAddCompareSymbol(item) {
      if (!item || !item.secid) return
      if (customCompareList.value.some((x) => x.secid === item.secid)) return
      if (customCompareList.value.length >= 6) {
        message.info('最多同时对比 6 只标的')
        return
      }
      customCompareList.value = [...customCompareList.value, { secid: item.secid, name: item.name || item.symbol || item.secid }]
      rebasedGroup.value = 'custom'
      emitConfig({
        group: 'custom',
        secids: customCompareList.value.map((x) => x.secid).join(','),
        customSymbols: customCompareList.value.slice(),
      })
    }

    function onRemoveCompareSymbol(sid) {
      if (customCompareList.value.length <= 2) {
        message.info('至少保留 2 只对比标的')
        return
      }
      const idx = customCompareList.value.findIndex((x) => x.secid === sid)
      if (idx < 0) return
      const removed = customCompareList.value[idx]
      customCompareList.value = customCompareList.value.filter((x) => x.secid !== sid)
      emitConfig({
        group: 'custom',
        secids: customCompareList.value.map((x) => x.secid).join(','),
        customSymbols: customCompareList.value.slice(),
      })
      pushUndoToast({
        message: `对比标的「${clipUndoLabel(removed.name || sid)}」已被移除`,
        onUndo() {
          if (customCompareList.value.some((x) => x.secid === removed.secid)) return
          const next = customCompareList.value.slice()
          next.splice(Math.min(idx, next.length), 0, removed)
          customCompareList.value = next
          emitConfig({
            group: 'custom',
            secids: next.map((x) => x.secid).join(','),
            customSymbols: next.slice(),
          })
        },
      })
    }

    function onSelectFormulaPreset(pid) {
      formulaPreset.value = pid
      emitConfig({
        preset: pid,
        secid_a: formulaSecidA.value,
        name_a: formulaNameA.value,
        secid_b: formulaSecidB.value,
        name_b: formulaNameB.value,
        op: formulaOp.value,
      })
    }

    function onPickFormulaA(item) {
      if (!item || !item.secid) return
      formulaSecidA.value = item.secid
      formulaNameA.value = item.name || item.symbol || item.secid
      formulaPreset.value = 'custom'
      emitConfig({ preset: 'custom', secid_a: formulaSecidA.value, name_a: formulaNameA.value, secid_b: formulaSecidB.value, name_b: formulaNameB.value, op: formulaOp.value })
    }

    function onPickFormulaB(item) {
      if (!item || !item.secid) return
      formulaSecidB.value = item.secid
      formulaNameB.value = item.name || item.symbol || item.secid
      formulaPreset.value = 'custom'
      emitConfig({ preset: 'custom', secid_a: formulaSecidA.value, name_a: formulaNameA.value, secid_b: formulaSecidB.value, name_b: formulaNameB.value, op: formulaOp.value })
    }

    function onToggleFormulaOp() {
      formulaOp.value = formulaOp.value === 'ratio' ? 'spread' : 'ratio'
      formulaPreset.value = 'custom'
      emitConfig({ preset: 'custom', secid_a: formulaSecidA.value, name_a: formulaNameA.value, secid_b: formulaSecidB.value, name_b: formulaNameB.value, op: formulaOp.value })
    }

    function onSetUstRange(r) {
      ustRange.value = r
      emitConfig({ range: r })
    }

    function onSelectFactorPack(pk) {
      factorPack.value = pk
      emitConfig({ factor_pack: pk })
    }

    function onSetRebasedLimit(lim) {
      rebasedLimit.value = lim
      emitConfig({ rebasedLimit: lim })
    }

    function onSelectCorrGroup(gid) {
      corrGroup.value = gid
      emitConfig({ corrGroup: gid })
    }

    function onSetCorrLimit(lim) {
      corrLimit.value = lim
      emitConfig({ corrLimit: lim })
    }

    function onSetRiskLimit(lim) {
      riskLimit.value = lim
      emitConfig({ riskLimit: lim })
    }

    function onToggleCustomFitMode() {
      const next = (props.config && props.config.fitMode) === 'raw' ? 'auto' : 'raw'
      emitConfig({ fitMode: next })
    }

    function onExportCustomPng() {
      const url = capturePng()
      if (!url) {
        message.info('当前图表尚在渲染中')
        return
      }
      const a = document.createElement('a')
      a.href = url
      a.download = ((customRecord.value && customRecord.value.title) || 'o2-chart') + '.png'
      a.click()
    }

    const QUANT_TTL_BY_TYPE = {
      divergence_radar: 600000,   // 10 min scheduled cadence
      macro_clock: 300000,        // 5 min
      style_factor: 300000,
      corr_matrix: 300000,
      percentile_barcode: 300000,
      risk_drawdown: 300000,
      formula_spread: 300000,
      ust_spread_dual: 1800000,
      analog_finder: 300000,
      event_study: 300000,
      rebased_compare: 180000,
      pro_kline: 60000,
    }
    let _forceNextFetch = false
    function resolveWidgetUrl(force = false) {
      const t = props.type
      if (t === 'pro_kline') {
        const qs = new URLSearchParams({ secid: secid.value, interval: interval.value, limit: String(barLimit.value || 140), name: secidName.value || '' })
        return '/api/market/kline?' + qs.toString()
      }
      if (t === 'rebased_compare') {
        let sids = ''
        if (rebasedGroup.value === 'custom' && customCompareList.value.length) {
          sids = customCompareList.value.map((x) => x.secid).join(',')
        } else {
          sids = (REBASED_GROUPS.find((g) => g.id === rebasedGroup.value) || REBASED_GROUPS[0]).secids
        }
        const lim = Number(rebasedLimit.value) || 90
        return `/api/market/quant?action=rebased&limit=${lim}&secids=` + encodeURIComponent(sids)
      }
      if (t === 'ust_spread_dual') {
        if (!d || !d.ok || !Array.isArray(d.dates) || !d.dates.length) return null
        const showY10 = cfg.showY10 !== false && !!d.has_y10
        const showZero = cfg.zeroLine !== false
        const showArea = cfg.areaFill !== false
        const y10Name = L('10Y Yield', '10Y收益率')
        const legendData = ['10Y-2Y']
        const series = [{
          name: '10Y-2Y',
          type: 'line',
          data: d.s10_2y || [],
          showSymbol: false,
          connectNulls: true,
          lineStyle: { width: 2, color: '#ef4444' },
          areaStyle: showArea ? { color: 'rgba(239,68,68,0.08)' } : undefined,
          markLine: showZero ? {
            silent: true,
            symbol: 'none',
            lineStyle: { color: '#94a3b8', type: 'dashed', width: 1 },
            label: { formatter: '0', fontSize: 10 },
            data: [{ yAxis: 0 }],
          } : undefined,
        }]
        if (d.has_3m) {
          legendData.push('10Y-3M')
          series.push({
            name: '10Y-3M',
            type: 'line',
            data: d.s10_3m || [],
            showSymbol: false,
            connectNulls: true,
            lineStyle: { width: 2, color: '#3b82f6' },
          })
        }
        if (showY10) {
          legendData.push(y10Name)
          series.push({
            name: y10Name,
            type: 'line',
            yAxisIndex: 1,
            data: d.y10 || [],
            showSymbol: false,
            connectNulls: true,
            lineStyle: { width: 1.4, color: '#94a3b8', type: 'dotted' },
          })
        }
        return {
          tooltip: { trigger: 'axis' },
          legend: { data: legendData, right: 12, top: 2, itemWidth: 14, itemHeight: 8, textStyle: { fontSize: 10.5 } },
          grid: { containLabel: true, left: 12, right: showY10 ? 12 : 16, top: 28, bottom: 20 },
          xAxis: { type: 'category', data: d.dates, axisLabel: { fontSize: 10, hideOverlap: true } },
          yAxis: showY10 ? [
            { type: 'value', scale: true, axisLabel: { fontSize: 10, formatter: (v) => (v > 0 ? '+' : '') + Number(v).toFixed(1) } },
            { type: 'value', scale: true, splitLine: { show: false }, axisLabel: { fontSize: 10, formatter: (v) => Number(v).toFixed(1) + '%' } },
          ] : { type: 'value', scale: true, axisLabel: { fontSize: 10, formatter: (v) => (v > 0 ? '+' : '') + Number(v).toFixed(1) } },
          series,
        }
      }

      if (t === 'formula_spread') {
        if (formulaPreset.value === 'custom') {
          const qs = new URLSearchParams({
            action: 'formula',
            preset: 'custom',
            secid_a: formulaSecidA.value,
            secid_b: formulaSecidB.value,
            op: formulaOp.value,
          })
          return '/api/market/quant?' + qs.toString()
        }
        return '/api/market/quant?action=formula&preset=' + encodeURIComponent(formulaPreset.value)
      }
      if (t === 'percentile_barcode') {
        const sp = barcodeSecidsParam.value
        return sp ? ('/api/market/quant?action=barcode&secids=' + encodeURIComponent(sp)) : '/api/market/quant?action=barcode'
      }
      if (t === 'analog_finder') {
        return '/api/market/quant?action=analog&secid=' + encodeURIComponent(secid.value)
      }
      if (t === 'event_study') {
        return `/api/market/quant?action=factors&secid=${encodeURIComponent(secid.value)}&factor_pack=${encodeURIComponent(factorPack.value)}`
      }
      if (t === 'divergence_radar') {
        const qs = new URLSearchParams({ action: 'divergence', sensitivity: divSensitivity.value || 'standard' })
        if (force === true) qs.set('force', '1')
        return '/api/market/quant?' + qs.toString()
      }
      if (t === 'macro_clock') return '/api/market/quant?action=macro_regime'
      if (t === 'corr_matrix') {
        const qs = new URLSearchParams({ action: 'correlation', group: corrGroup.value, limit: String(corrLimit.value || 60) })
        if (corrGroup.value === 'watchlist') {
          const wlSids = (props.watchlist || []).map((w) => w.secid).filter(Boolean).slice(0, 7).join(',')
          if (wlSids) qs.set('secids', wlSids)
        }
        return '/api/market/quant?' + qs.toString()
      }
      if (t === 'risk_drawdown') {
        return `/api/market/quant?action=risk_metrics&secid=${encodeURIComponent(secid.value)}&limit=${riskLimit.value || 240}`
      }
      if (t === 'style_factor') return '/api/market/quant?action=style_rotation'
      if (t === 'ust_spread_dual') {
        const qs = new URLSearchParams({ action: 'ust_spreads', range: ustRange.value || '2y' })
        if (force === true) qs.set('force', '1')
        return '/api/market/quant?' + qs.toString()
      }
      return ''
    }

    async function fetchJson(url, cacheKey, ttlMs = 180000) {
      const now = Date.now()
      const bypass = _forceNextFetch
      const ck = cacheKey || url
      if (!bypass) {
        const hit = QUANT_FETCH_CACHE.get(ck)
        if (hit && (now - hit.ts) < ttlMs) return hit.data
        if (QUANT_INFLIGHT.has(ck)) return QUANT_INFLIGHT.get(ck)
      }
      const p = fetch(url).then((r) => r.json()).then((data) => {
        if (data && data.ok !== false) {
          if (QUANT_FETCH_CACHE.size >= 80) {
            const oldestKey = QUANT_FETCH_CACHE.keys().next().value
            if (oldestKey !== undefined) QUANT_FETCH_CACHE.delete(oldestKey)
          }
          QUANT_FETCH_CACHE.set(ck, { ts: Date.now(), data })
        }
        return data
      }).finally(() => {
        QUANT_INFLIGHT.delete(ck)
      })
      if (!bypass) QUANT_INFLIGHT.set(ck, p)
      return p
    }

    const LOCAL_ONLY_TYPES = new Set([
      'capital_flow', 'rotation_quadrant', 'chokepoint_watch', 'custom_echarts',
      'market_breadth', 'commodity_dashboard', 'rate_spread_watch', 'intel_catalyst',
    ])

    // Synchronous cache hydration before first paint (zero loading flash when switching tabs!)
    const _initCacheKey = resolveWidgetUrl(false)
    if (_initCacheKey && QUANT_FETCH_CACHE.has(_initCacheKey)) {
      rawData.value = QUANT_FETCH_CACHE.get(_initCacheKey).data
    }

    async function load(force = false) {
      const t = props.type
      if (LOCAL_ONLY_TYPES.has(t)) return
      const isForce = force === true
      const baseKey = resolveWidgetUrl(false)
      const reqUrl = resolveWidgetUrl(isForce)
      if (!reqUrl) return
      const ttl = QUANT_TTL_BY_TYPE[t] || 180000
      const cached = QUANT_FETCH_CACHE.get(baseKey)
      if (cached && cached.data) {
        // Hydrate immediately so switching pages never shows blank loading text
        rawData.value = cached.data
        if (!isForce && (Date.now() - cached.ts) < ttl) {
          loading.value = false
          return
        }
      }
      loading.value = true
      _forceNextFetch = isForce
      try {
        const res = await fetchJson(reqUrl, baseKey, ttl)
        if (res) rawData.value = res
      } catch (e) { /* ignore */ } finally {
        _forceNextFetch = false
        loading.value = false
      }
    }

    let boxRaf = 0
    let autoRefreshTimer = 0
    onMounted(() => {
      load(false)
      // Scheduled silent background refresh for structural macro/risk widgets (no tab-switch recompute)
      if (props.type === 'divergence_radar' || props.type === 'macro_clock') {
        const periodMs = QUANT_TTL_BY_TYPE[props.type] || 300000
        autoRefreshTimer = setInterval(() => {
          if (typeof document !== 'undefined' && document.hidden) return
          if (wrapRef.value && wrapRef.value.offsetParent === null) return
          load(false)
        }, periodMs)
      }
      if (wrapRef.value && typeof ResizeObserver !== 'undefined') {
        boxRo = new ResizeObserver((entries) => {
          const cr = entries[0] && entries[0].contentRect
          if (!cr || cr.width <= 0 || cr.height <= 0) return
          const nw = Math.round(cr.width)
          const nh = Math.round(cr.height)
          if (nw === boxW.value && nh === boxH.value) return
          if (boxRaf) cancelAnimationFrame(boxRaf)
          boxRaf = requestAnimationFrame(() => {
            boxRaf = 0
            boxW.value = nw
            boxH.value = nh
          })
        })
        boxRo.observe(wrapRef.value)
      }
    })
    onBeforeUnmount(() => {
      clearTimeout(redlineTimer)
      if (autoRefreshTimer) clearInterval(autoRefreshTimer)
      if (boxRaf) cancelAnimationFrame(boxRaf)
      if (boxRo) boxRo.disconnect()
    })

    const rebasedKey = computed(() => (
      (rebasedGroup.value === 'custom' ? customCompareList.value.map((x) => x.secid).join(',') : rebasedGroup.value) + ':' + rebasedLimit.value
    ))
    const corrKey = computed(() => (
      corrGroup.value + ':' + corrLimit.value + ':' + (corrGroup.value === 'watchlist' ? (props.watchlist || []).map((w) => w.secid).join(',') : '')
    ))

    watch(() => [props.type, secid.value, interval.value, barLimit.value, rebasedKey.value, formulaPreset.value, formulaSecidA.value, formulaSecidB.value, formulaOp.value, factorPack.value, barcodeSecidsParam.value, corrKey.value, riskLimit.value, divSensitivity.value, ustRange.value], load)
    watch(() => {
      const nc = props.config
      if (!nc) return ''
      return [
        nc.secid, nc.secidName, nc.interval, nc.limit, nc.rebasedLimit,
        nc.overlays && nc.overlays.boll, nc.showBoll, nc.preset,
        nc.secid_a, nc.name_a, nc.secid_b, nc.name_b, nc.op,
        nc.factor_pack, nc.corrGroup, nc.corrLimit, nc.riskLimit,
        nc.styleView, nc.sensitivity, nc.defaultFilter, nc.chokeMode,
        nc.catalystFilter, nc.range, nc.redline, nc.redlineLabel,
        nc.group, nc.customSymbols, nc.secids,
      ].join('|')
    }, () => {
      const nc = props.config
      if (!nc) return
      if (nc.secid && nc.secid !== secid.value) secid.value = nc.secid
      if (nc.secidName !== undefined && nc.secidName !== secidName.value) secidName.value = nc.secidName
      if (nc.interval && nc.interval !== interval.value) interval.value = nc.interval
      if (nc.limit && Number(nc.limit) !== barLimit.value) barLimit.value = Number(nc.limit)
      if (nc.rebasedLimit && Number(nc.rebasedLimit) !== rebasedLimit.value) rebasedLimit.value = Number(nc.rebasedLimit)
      if (nc.overlays && nc.overlays.boll !== undefined && nc.overlays.boll !== showBoll.value) showBoll.value = !!nc.overlays.boll
      else if (nc.showBoll !== undefined && nc.showBoll !== showBoll.value) showBoll.value = nc.showBoll
      if (nc.preset && nc.preset !== formulaPreset.value) formulaPreset.value = nc.preset
      if (nc.secid_a && nc.secid_a !== formulaSecidA.value) formulaSecidA.value = nc.secid_a
      if (nc.name_a !== undefined && nc.name_a !== formulaNameA.value) formulaNameA.value = nc.name_a
      if (nc.secid_b && nc.secid_b !== formulaSecidB.value) formulaSecidB.value = nc.secid_b
      if (nc.name_b !== undefined && nc.name_b !== formulaNameB.value) formulaNameB.value = nc.name_b
      if (nc.op && nc.op !== formulaOp.value) formulaOp.value = nc.op
      if (nc.factor_pack && nc.factor_pack !== factorPack.value) factorPack.value = nc.factor_pack
      if (nc.corrGroup && nc.corrGroup !== corrGroup.value) corrGroup.value = nc.corrGroup
      if (nc.corrLimit && Number(nc.corrLimit) !== corrLimit.value) corrLimit.value = Number(nc.corrLimit)
      if (nc.riskLimit && Number(nc.riskLimit) !== riskLimit.value) riskLimit.value = Number(nc.riskLimit)
      if (nc.styleView && nc.styleView !== styleView.value) styleView.value = nc.styleView
      if (nc.sensitivity && nc.sensitivity !== divSensitivity.value) divSensitivity.value = nc.sensitivity
      if (nc.defaultFilter && nc.defaultFilter !== divFilter.value) divFilter.value = nc.defaultFilter
      if (nc.chokeMode && nc.chokeMode !== chokeMode.value) chokeMode.value = nc.chokeMode
      if (nc.catalystFilter && nc.catalystFilter !== catalystFilter.value) catalystFilter.value = nc.catalystFilter
      if (nc.range && nc.range !== ustRange.value) ustRange.value = nc.range
      if (nc.redline !== undefined && nc.redline !== redlineVal.value) redlineVal.value = nc.redline
      if (nc.redlineLabel && nc.redlineLabel !== redlineLabel.value) redlineLabel.value = nc.redlineLabel
      if (nc.group && nc.group !== rebasedGroup.value) {
        rebasedGroup.value = nc.group
        if (nc.group === 'custom' && !customCompareList.value.length) {
          const defGrp = REBASED_GROUPS.find((g) => g.id === 'global_idx') || REBASED_GROUPS[0]
          customCompareList.value = parseCustomSecidList(defGrp.secids)
        }
      }
      if (nc.customSymbols || nc.secids) {
        const parsed = parseCustomSecidList(nc.customSymbols || nc.secids)
        if (parsed.length && parsed.map((x) => x.secid).join(',') !== customCompareList.value.map((x) => x.secid).join(',')) {
          customCompareList.value = parsed
        }
      }
    })

    const customRecord = computed(() => {
      const cid = props.config && props.config.customWidgetId
      if (!cid) return null
      return (props.customWidgets || []).find((x) => x.id === cid) || null
    })

    const liveOption = shallowRef(null)
    const liveRunAt = ref(0)
    const liveError = ref('')
    const liveRefreshing = ref(false)
    let liveAutoTimer = 0

    const customLiveCode = computed(() => (
      (props.config && props.config.code)
      || (customRecord.value && customRecord.value.spec && customRecord.value.spec.code)
      || ''
    ))
    const customLiveParams = computed(() => (
      (props.config && props.config.params)
      || (customRecord.value && customRecord.value.spec && customRecord.value.spec.params)
      || {}
    ))
    const customRefreshPolicy = computed(() => (
      (props.config && props.config.refreshPolicy)
      || (customRecord.value && customRecord.value.spec && customRecord.value.spec.refreshPolicy)
      || (customLiveCode.value ? 'daily' : 'manual')
    ))
    const customLastRunAt = computed(() => {
      const cfgRun = Number((props.config && props.config.lastRunAt) || 0)
      const recRun = Number((customRecord.value && customRecord.value.spec && customRecord.value.spec.lastRunAt) || 0)
      return Math.max(liveRunAt.value || 0, cfgRun, recRun)
    })
    const customLastError = computed(() => (
      liveError.value
      || (props.config && props.config.lastError)
      || (customRecord.value && customRecord.value.spec && customRecord.value.spec.lastError)
      || ''
    ))
    const customLiveStatusText = computed(() => {
      if (!customLiveCode.value) return ''
      return fmtShortRunTime(customLastRunAt.value)
    })

    async function refreshLiveCustom(manual = false) {
      if (props.type !== 'custom_echarts' || !customLiveCode.value || liveRefreshing.value) return
      liveRefreshing.value = true
      liveError.value = ''
      try {
        const res = await fetch('/api/widgets/run', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id: (props.config && props.config.customWidgetId) || '',
            code: customLiveCode.value,
            params: customLiveParams.value || {},
            refreshPolicy: customRefreshPolicy.value,
          }),
        }).then((r) => r.json())
        if (res && res.ok && res.option) {
          liveOption.value = res.option
          liveRunAt.value = Number(res.lastRunAt) || Math.floor(Date.now() / 1000)
          liveError.value = ''
          emitConfig({ option: res.option, lastRunAt: liveRunAt.value, lastError: '' })
          if (manual) message.success(`数据已刷新（${res.elapsedMs || 0}ms）`)
        } else {
          const err = (res && res.error) || '数据刷新失败'
          liveError.value = err
          if (manual) message.error(err)
        }
      } catch (e) {
        liveError.value = String(e)
        if (manual) message.error('数据刷新失败：' + String(e))
      } finally {
        liveRefreshing.value = false
      }
    }

    const _selfInst = getCurrentInstance()
    function maybeAutoRefreshLive() {
      if (props.type !== 'custom_echarts' || !customLiveCode.value) return
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return
      const hostEl = _selfInst && _selfInst.proxy && _selfInst.proxy.$el
      if (hostEl && hostEl.nodeType === 1 && hostEl.offsetParent === null) return
      if (isLiveStale(customRefreshPolicy.value, customLastRunAt.value)) {
        refreshLiveCustom(false)
      }
    }

    function restartLiveAutoTimer() {
      if (liveAutoTimer) {
        clearInterval(liveAutoTimer)
        liveAutoTimer = 0
      }
      if (props.type !== 'custom_echarts' || !customLiveCode.value) return
      const pol = customRefreshPolicy.value
      if (!pol || pol === 'manual') return
      const tickMs = pol === '1m' ? 15000 : (pol === '5m' ? 30000 : 60000)
      liveAutoTimer = setInterval(maybeAutoRefreshLive, tickMs)
    }

    function onVisibilityChangeLive() {
      if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
        maybeAutoRefreshLive()
      }
    }

    watch([customLiveCode, customRefreshPolicy], () => {
      restartLiveAutoTimer()
    })

    onMounted(() => {
      if (props.type === 'custom_echarts' && customLiveCode.value) {
        maybeAutoRefreshLive()
        restartLiveAutoTimer()
      }
      if (typeof document !== 'undefined') {
        document.addEventListener('visibilitychange', onVisibilityChangeLive)
      }
    })
    onBeforeUnmount(() => {
      if (liveAutoTimer) clearInterval(liveAutoTimer)
      if (typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', onVisibilityChangeLive)
      }
    })

    const customDescription = computed(() => (
      (props.config && props.config.description) || (customRecord.value && customRecord.value.description) || ''
    ))

    const barcodeRows = computed(() => {
      let items = ((rawData.value && rawData.value.items) || []).slice()
      if (barcodeZoneFilter.value === 'hot') items = items.filter((x) => x.percentile >= 75)
      else if (barcodeZoneFilter.value === 'ice') items = items.filter((x) => x.percentile <= 25)
      const order = (props.config && props.config.sortOrder) || 'desc'
      items.sort((a, b) => order === 'asc' ? (a.percentile - b.percentile) : (b.percentile - a.percentile))
      return items
    })

    const proKlineSummary = computed(() => {
      const d = rawData.value
      if (props.type !== 'pro_kline' || !d || !Array.isArray(d.bars) || !d.bars.length) return null
      const rsiArr = (d.indicators && d.indicators.rsi14) || []
      const lastRsi = rsiArr.length ? Number(rsiArr[rsiArr.length - 1].value) : null
      let state = '中性', stateCls = 'info'
      if (lastRsi != null) {
        if (lastRsi >= 70) { state = `RSI ${lastRsi.toFixed(0)} 超买`; stateCls = 'high' }
        else if (lastRsi <= 30) { state = `RSI ${lastRsi.toFixed(0)} 超卖`; stateCls = 'ok' }
        else { state = `RSI ${lastRsi.toFixed(0)}`; stateCls = 'info' }
      }
      return { price: d.price, pct: d.pct, state, stateCls }
    })

    const proKlineRedlines = computed(() => normalizeRedlines({
      ...(props.config || {}),
      redline: redlineVal.value,
      redlineLabel: redlineLabel.value,
    }))

    const rebasedSummary = computed(() => {
      const d = rawData.value
      if (props.type !== 'rebased_compare' || !d || !Array.isArray(d.series) || !d.series.length) return null
      const sorted = d.series.slice().sort((a, b) => (b.latest_pct || 0) - (a.latest_pct || 0))
      const top = sorted[0]
      const bot = sorted[sorted.length - 1]
      return {
        leader: top,
        laggard: bot,
        spread: Number(((top.latest_pct || 0) - (bot.latest_pct || 0)).toFixed(1)),
      }
    })

    const analogSummary = computed(() => {
      const d = rawData.value
      if (props.type !== 'analog_finder' || !d || !Array.isArray(d.analogs) || !d.analogs.length) return null
      const fwds = d.analogs.map((a) => Number(a.forward_20d_pct) || 0)
      const avg = fwds.reduce((s, v) => s + v, 0) / fwds.length
      const upCnt = fwds.filter((v) => v > 0).length
      return { avg: Number(avg.toFixed(2)), upCnt, total: fwds.length, top: d.analogs[0] }
    })

    const capitalFlowSummary = computed(() => {
      const list = props.sectors || []
      if (!list.length) return null
      let pos = 0, neg = 0
      for (const s of list) {
        const v = (Number(s.net_inflow) || 0) / 1e8
        if (v >= 0) pos += v
        else neg += v
      }
      return { net: Number((pos + neg).toFixed(1)), pos: Number(pos.toFixed(1)), neg: Number(neg.toFixed(1)) }
    })

    const quadrantCounts = computed(() => {
      const list = props.sectors || []
      const c = { lead: 0, lurk: 0, trap: 0, weak: 0 }
      for (const s of list) {
        const x = Number(s.pct) || 0
        const y = Number(s.net_inflow) || 0
        if (x >= 0 && y >= 0) c.lead++
        else if (x < 0 && y >= 0) c.lurk++
        else if (x >= 0 && y < 0) c.trap++
        else c.weak++
      }
      return c
    })

    const divRiskMeta = computed(() => {
      const d = rawData.value
      if (!d || !d.ok || d.risk_score === undefined || d.risk_score === null) return null
      const turb = d.turbulence || {}
      const ar = d.absorption || {}
      return {
        score: Number(d.risk_score),
        regime: d.regime || '平静常态',
        regimeLevel: d.regime_level || 'ok',
        turbPct: turb.ok ? Math.round(Number(turb.pct || 0)) : null,
        turbVal: turb.ok ? Number(turb.value_5d || 0).toFixed(2) : '',
        arPct: ar.ok ? Math.round(Number(ar.ar_pct || 0)) : null,
        arShift: ar.ok ? Number(ar.shift_z || 0) : 0,
        asOf: d.as_of || '',
        sectorStale: !!d.sector_stale,
        showMeter: !(props.config && props.config.showMeter === false),
      }
    })

    const filteredDivergences = computed(() => {
      const list = (rawData.value && rawData.value.alerts) || []
      if (divFilter.value === 'all') return list
      if (divFilter.value === 'struct') return list.filter((x) => x.layer === 'struct' || /宏观|跨资产|结构/.test(x.tag || ''))
      if (divFilter.value === 'intraday') return list.filter((x) => x.layer === 'intraday')
      if (divFilter.value === 'warn') return list.filter((x) => x.level === 'high' || x.level === 'warn' || /诱多|背离/.test(x.tag || ''))
      return list
    })

    const divWarnCount = computed(() => {
      const list = (rawData.value && rawData.value.alerts) || []
      return list.filter((x) => x.level === 'high' || x.level === 'warn').length
    })

    const breadthStats = computed(() => {
      const isCn = marketColorStore.isCn
      const list = props.sectors || []
      const up = list.filter((s) => (Number(s.pct) || 0) > 0).length
      const down = list.filter((s) => (Number(s.pct) || 0) < 0).length
      const flat = list.length - up - down
      const total = Math.max(1, list.length)
      const upPct = Math.round((up / total) * 100)
      const inflowUp = list.filter((s) => (Number(s.net_inflow) || 0) > 0).length
      const avgPct = list.length ? Number((list.reduce((a, b) => a + (Number(b.pct) || 0), 0) / list.length).toFixed(2)) : 0
      const pcts = list.map((s) => Number(s.pct) || 0)
      const maxPct = pcts.length ? Math.max(...pcts) : 0
      const minPct = pcts.length ? Math.min(...pcts) : 0
      const negStrong = isCn ? '#047857' : '#b91c1c'
      const negMid = isCn ? '#10b981' : '#ef4444'
      const negSoft = isCn ? '#34d399' : '#f87171'
      const posSoft = isCn ? '#fb7185' : '#34d399'
      const posMid = isCn ? '#e11d48' : '#10b981'
      const posStrong = isCn ? '#be123c' : '#059669'
      const buckets = [
        { lbl: '<-2%', cnt: 0, col: negStrong },
        { lbl: '-2~-1', cnt: 0, col: negMid },
        { lbl: '-1~0', cnt: 0, col: negSoft },
        { lbl: '0~1', cnt: 0, col: posSoft },
        { lbl: '1~2', cnt: 0, col: posMid },
        { lbl: '>2%', cnt: 0, col: posStrong },
      ]
      for (const p of pcts) {
        if (p < -2) buckets[0].cnt++
        else if (p < -1) buckets[1].cnt++
        else if (p < 0) buckets[2].cnt++
        else if (p < 1) buckets[3].cnt++
        else if (p < 2) buckets[4].cnt++
        else buckets[5].cnt++
      }
      let temp = L('Balanced', '均衡震荡'), tempColor = '#007aff'
      if (upPct >= 75) { temp = L('Broad Rally', '普涨过热'); tempColor = marketColorStore.upHex }
      else if (upPct >= 58) { temp = L('Bull-Led', '多头主导'); tempColor = marketColorStore.upHex }
      else if (upPct <= 20) { temp = L('Oversold', '情绪冰点'); tempColor = marketColorStore.downHex }
      else if (upPct <= 40) { temp = L('Defensive', '弱势防御'); tempColor = '#f59e0b' }
      return { total: list.length, up, down, flat, upPct, inflowUp, avgPct, dispersion: Number((maxPct - minPct).toFixed(2)), buckets, temp, tempColor }
    })

    const commodityTiles = computed(() => {
      const panels = (props.overview && props.overview.panels) || []
      const pickPanel = (id) => (panels.find((p) => p.id === id)?.items || [])
      const comms = pickPanel('commodities').map((x) => ({ ...x, grp: /金|银/.test(x.name || '') ? L('Precious', '贵金属') : (/油|气/.test(x.name || '') ? L('Energy', '能源') : L('Metals', '工业')) }))
      const fx = pickPanel('forex').filter((x) => /美元|人民币|日元/.test(x.name || '') || /UDI|USDCNH/.test(x.secid || '')).slice(0, 2).map((x) => ({ ...x, grp: L('FX', '汇率') }))
      const ship = pickPanel('cn_logistics').filter((x) => /海控|顺丰|招轮|港/.test(x.name || '')).slice(0, 2).map((x) => ({ ...x, grp: L('Shipping', '航运物流') }))
      return [...comms, ...ship, ...fx]
    })

    const rateSpreadMetrics = computed(() => {
      const rates = (props.macro && props.macro.treasury && props.macro.treasury.rates) || []
      const findRate = (re) => {
        const hit = rates.find((r) => re.test(String(r.label || '') + ' ' + String(r.tenor || '')))
        return hit && hit.rate != null ? Number(hit.rate) : null
      }
      const r10 = findRate(/10[\s-]?Year|10Y/i)
      const r2 = findRate(/2[\s-]?Year|2Y/i)
      const r3m = findRate(/3[\s-]?Month|3M|1[\s-]?Month/i)
      const r30 = findRate(/30[\s-]?Year|30Y/i)
      const s10_2 = (r10 != null && r2 != null) ? Math.round((r10 - r2) * 100) : null
      const s10_3m = (r10 != null && r3m != null) ? Math.round((r10 - r3m) * 100) : null
      let curveState = L('No Spread', '暂无利差'), curveCls = 'info'
      if (s10_2 != null) {
        if (s10_2 < 0) { curveState = L('Inverted', '曲线倒挂'); curveCls = 'high' }
        else if (s10_2 < 25) { curveState = L('Flat', '曲线平坦'); curveCls = 'warn' }
        else { curveState = L('Steep', '正常陡峭'); curveCls = 'ok' }
      }
      const panels = (props.overview && props.overview.panels) || []
      const fxItems = (panels.find((p) => p.id === 'forex')?.items || []).slice(0, 4)
      const bondItems = (panels.find((p) => p.id === 'etf_bonds')?.items || []).filter((x) => /债|TLT|国债/.test((x.name || '') + (x.symbol || ''))).slice(0, 3)
      return { r10, r2, r3m, r30, s10_2, s10_3m, curveState, curveCls, fxItems, bondItems }
    })

    const catalystData = computed(() => {
      const items = (props.newsItems || []).slice()
      let filtered = items
      if (catalystFilter.value === 'bullish') filtered = items.filter((x) => x.sentiment === 'bullish')
      else if (catalystFilter.value === 'bearish') filtered = items.filter((x) => x.sentiment === 'bearish')
      else if (catalystFilter.value === 'high') filtered = items.filter((x) => (Number(x.impact_score) || 0) >= 65 || x.sentiment !== 'neutral')
      filtered.sort((a, b) => ((Number(b.impact_score) || 0) - (Number(a.impact_score) || 0)) || ((Number(b.published_at) || 0) - (Number(a.published_at) || 0)))
      const bull = items.filter((x) => x.sentiment === 'bullish').length
      const bear = items.filter((x) => x.sentiment === 'bearish').length
      const tot = Math.max(1, bull + bear)
      return {
        rows: filtered.slice(0, Number(props.config?.limit) || 14),
        bull,
        bear,
        bullPct: Math.round((bull / tot) * 100),
      }
    })

    const computedOption = computed(() => {
      const t = props.type
      const d = rawData.value
      const cfg = props.config || {}
      const upHex = marketColorStore.upHex
      const dnHex = marketColorStore.downHex

      if (t === 'custom_echarts') {
        const rec = customRecord.value
        const recOpt = rec && rec.spec && rec.spec.option
        const cfgOpt = cfg && cfg.option
        const recRun = Number((rec && rec.spec && rec.spec.lastRunAt) || 0)
        const cfgRun = Number((cfg && cfg.lastRunAt) || 0)
        const locRun = Number(liveRunAt.value || 0)
        if (liveOption.value && locRun >= recRun && locRun >= cfgRun) return liveOption.value
        if (recOpt && recRun >= cfgRun) return recOpt
        return cfgOpt || recOpt || liveOption.value || null
      }

      if (t === 'pro_kline') {
        // Rendered natively by the unified SuperChart engine (TradingViewWorkbench)
        return null
      }

      if (t === 'rebased_compare') {
        if (!d || !Array.isArray(d.series) || !d.series.length) return null
        const isDark = props.theme === 'dark'
        const palette = isDark
          ? ['#5a89d1', '#30d158', '#f59e0b', '#f87171', '#38bdf8', '#94a3b8']
          : ['#4273bd', '#16a34a', '#d97706', '#dc2626', '#0891b2', '#64748b']
        const smooth = cfg.smooth !== false
        const showZero = cfg.zeroLine !== false
        const areaFill = !!cfg.areaFill
        return {
          legend: { type: 'scroll', top: 4, left: 8, right: 8, itemWidth: 12, itemHeight: 3, textStyle: { fontSize: 10.5 } },
          grid: { left: 10, right: 14, top: 30, bottom: 18, containLabel: true },
          xAxis: { type: 'category', data: d.dates || [], axisLabel: { hideOverlap: true, fontSize: 10 } },
          yAxis: { type: 'value', axisLabel: { formatter: '{value}%', fontSize: 10 } },
          series: d.series.map((s, idx) => ({
            name: `${s.name} ${s.latest_pct >= 0 ? '+' : ''}${s.latest_pct}%`,
            type: 'line',
            smooth,
            showSymbol: false,
            connectNulls: true,
            lineStyle: { width: idx === 0 ? 2.1 : 1.7, color: palette[idx % palette.length] },
            itemStyle: { color: palette[idx % palette.length] },
            areaStyle: areaFill ? { opacity: 0.06 } : undefined,
            markLine: idx === 0 && showZero ? {
              symbol: 'none', silent: true,
              lineStyle: { color: isDark ? 'rgba(255,255,255,0.18)' : 'rgba(15,23,42,0.18)', type: 'dashed', width: 1 },
              label: { show: false },
              data: [{ yAxis: 0 }],
            } : undefined,
            data: s.values,
          })),
        }
      }

      if (t === 'ust_spread_dual') {
        if (!d || !d.ok || !Array.isArray(d.dates) || !d.dates.length) return null
        const showY10 = cfg.showY10 !== false && !!d.has_y10
        const showZero = cfg.zeroLine !== false
        const showArea = cfg.areaFill !== false
        const y10Name = L('10Y Yield', '10Y收益率')
        const legendData = ['10Y-2Y']
        const series = [{
          name: '10Y-2Y',
          type: 'line',
          data: d.s10_2y || [],
          showSymbol: false,
          connectNulls: true,
          lineStyle: { width: 2, color: '#ef4444' },
          areaStyle: showArea ? { color: 'rgba(239,68,68,0.08)' } : undefined,
          markLine: showZero ? {
            silent: true,
            symbol: 'none',
            lineStyle: { color: '#94a3b8', type: 'dashed', width: 1 },
            label: { formatter: '0', fontSize: 10 },
            data: [{ yAxis: 0 }],
          } : undefined,
        }]
        if (d.has_3m) {
          legendData.push('10Y-3M')
          series.push({
            name: '10Y-3M',
            type: 'line',
            data: d.s10_3m || [],
            showSymbol: false,
            connectNulls: true,
            lineStyle: { width: 2, color: '#3b82f6' },
          })
        }
        if (showY10) {
          legendData.push(y10Name)
          series.push({
            name: y10Name,
            type: 'line',
            yAxisIndex: 1,
            data: d.y10 || [],
            showSymbol: false,
            connectNulls: true,
            lineStyle: { width: 1.4, color: '#94a3b8', type: 'dotted' },
          })
        }
        return {
          tooltip: { trigger: 'axis' },
          legend: { data: legendData, right: 12, top: 2, itemWidth: 14, itemHeight: 8, textStyle: { fontSize: 10.5 } },
          grid: { containLabel: true, left: 12, right: showY10 ? 12 : 16, top: 28, bottom: 20 },
          xAxis: { type: 'category', data: d.dates, axisLabel: { fontSize: 10, hideOverlap: true } },
          yAxis: showY10 ? [
            { type: 'value', scale: true, axisLabel: { fontSize: 10, formatter: (v) => (v > 0 ? '+' : '') + Number(v).toFixed(1) } },
            { type: 'value', scale: true, splitLine: { show: false }, axisLabel: { fontSize: 10, formatter: (v) => Number(v).toFixed(1) + '%' } },
          ] : { type: 'value', scale: true, axisLabel: { fontSize: 10, formatter: (v) => (v > 0 ? '+' : '') + Number(v).toFixed(1) } },
          series,
        }
      }

      if (t === 'formula_spread') {
        if (!d || !d.ok || !Array.isArray(d.values) || !d.values.length) return null
        const isDark = props.theme === 'dark'
        const accentBlue = isDark ? '#5a89d1' : '#4273bd'
        const titleLabel = formulaPreset.value === 'custom'
          ? `${formulaNameA.value || formulaSecidA.value} ${formulaOp.value === 'ratio' ? '/' : '-'} ${formulaNameB.value || formulaSecidB.value}`
          : d.title
        const lines = []
        if (cfg.showSigma2 !== false) {
          lines.push(
            { yAxis: d.up2, lineStyle: { color: 'rgba(220,38,38,0.55)', type: 'dashed', width: 1 }, label: { formatter: '+2σ', color: isDark ? '#f87171' : '#dc2626', fontSize: 9.5, distance: 3 } },
            { yAxis: d.dn2, lineStyle: { color: 'rgba(22,163,74,0.55)', type: 'dashed', width: 1 }, label: { formatter: '-2σ', color: isDark ? '#4ade80' : '#16a34a', fontSize: 9.5, distance: 3 } },
          )
        }
        if (cfg.showSigma1 !== false) {
          lines.push(
            { yAxis: d.up1, lineStyle: { color: 'rgba(217,119,6,0.45)', type: 'dotted', width: 1 }, label: { formatter: '+1σ', color: isDark ? '#fbbf24' : '#d97706', fontSize: 9.5, distance: 3 } },
            { yAxis: d.dn1, lineStyle: { color: isDark ? 'rgba(90,137,209,0.45)' : 'rgba(66,115,189,0.45)', type: 'dotted', width: 1 }, label: { formatter: '-1σ', color: accentBlue, fontSize: 9.5, distance: 3 } },
          )
        }
        if (cfg.showMean !== false) {
          lines.push({ yAxis: d.mean, lineStyle: { color: isDark ? 'rgba(255,255,255,0.22)' : 'rgba(15,23,42,0.22)', type: 'dashed', width: 1 }, label: { formatter: L('Mean', '均值'), color: '#8e8e93', fontSize: 9.5, distance: 3 } })
        }
        return {
          grid: { left: 10, right: 44, top: 16, bottom: 18, containLabel: true },
          xAxis: { type: 'category', data: d.dates, axisLabel: { hideOverlap: true, fontSize: 10 } },
          yAxis: { type: 'value', scale: true, axisLabel: { formatter: fmtCompactAxis, fontSize: 10 } },
          series: [{
            name: titleLabel,
            type: 'line',
            smooth: true,
            showSymbol: false,
            data: d.values,
            lineStyle: { width: 2.1, color: accentBlue },
            itemStyle: { color: accentBlue },
            areaStyle: cfg.areaFill !== false ? {
              color: {
                type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
                colorStops: [
                  { offset: 0, color: isDark ? 'rgba(90,137,209,0.18)' : 'rgba(66,115,189,0.14)' },
                  { offset: 1, color: isDark ? 'rgba(90,137,209,0.00)' : 'rgba(66,115,189,0.00)' },
                ],
              },
            } : undefined,
            markLine: lines.length ? { symbol: 'none', silent: true, data: lines } : undefined,
          }],
        }
      }

      if (t === 'capital_flow') {
        const list = (props.sectors || []).slice()
        if (!list.length) return null
        list.sort((a, b) => (Number(b.net_inflow) || 0) - (Number(a.net_inflow) || 0))
        const cfgTopN = Number(cfg.topN) || 0
        const eachSide = cfgTopN || (boxH.value < 210 ? 4 : (boxH.value < 265 ? 5 : 7))
        const fmode = cfg.flowMode || 'both'
        const merged = fmode === 'in'
          ? list.slice(0, eachSide).reverse()
          : (fmode === 'out' ? list.slice(-eachSide) : [...list.slice(-eachSide), ...list.slice(0, eachSide)])
        return {
          tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
          grid: { left: 8, right: 18, top: 10, bottom: 20, containLabel: true },
          xAxis: { type: 'value', axisLabel: { formatter: isEn.value ? '{value}B' : '{value}亿', hideOverlap: true } },
          yAxis: {
            type: 'category',
            data: merged.map((x) => (isEn.value ? translateTextToEn(x.name) : x.name)),
            axisLabel: {
              interval: 0,
              fontSize: 10,
              formatter: (v) => (String(v).length > (isEn.value ? 12 : 6) ? String(v).slice(0, isEn.value ? 12 : 6) + '…' : v),
            },
          },
          series: [{
            name: L('Net Flow', '主力净流入'),
            type: 'bar',
            barMaxWidth: 14,
            data: merged.map((x) => {
              const v = Number(((Number(x.net_inflow) || 0) / 1e8).toFixed(2))
              return { value: v, itemStyle: { color: v >= 0 ? upHex : dnHex, borderRadius: v >= 0 ? [0, 3, 3, 0] : [3, 0, 0, 3] } }
            }),
          }],
        }
      }

      if (t === 'rotation_quadrant') {
        const list = props.sectors || []
        if (!list.length) return null
        const pts = list.map((s) => {
          const x = Number(s.pct) || 0
          const y = Number(((Number(s.net_inflow) || 0) / 1e8).toFixed(2))
          const cap = Math.max(1, Number(s.mkt_cap) || 1)
          return {
            name: isEn.value ? translateTextToEn(s.name) : s.name,
            value: [x, y, cap],
            itemStyle: {
              color: x >= 0 && y >= 0 ? upHex : (x < 0 && y >= 0 ? '#007aff' : (x >= 0 && y < 0 ? '#f59e0b' : dnHex)),
              opacity: 0.85,
            },
          }
        })
        const caps = pts.map((p) => p.value[2])
        const maxCap = Math.max(...caps, 1)
        const wmColor = props.theme === 'dark' ? 'rgba(148,163,184,0.34)' : 'rgba(71,85,105,0.38)'
        return {
          tooltip: {
            trigger: 'item',
            formatter: (p) => isEn.value
              ? `<b>${p.data.name}</b><br/>Chg: ${p.data.value[0] >= 0 ? '+' : ''}${p.data.value[0]}%<br/>Net Flow: ${p.data.value[1] >= 0 ? '+' : ''}${p.data.value[1]}00M`
              : `<b>${p.data.name}</b><br/>涨跌幅: ${p.data.value[0] >= 0 ? '+' : ''}${p.data.value[0]}%<br/>主力净流: ${p.data.value[1] >= 0 ? '+' : ''}${p.data.value[1]}亿`,
          },
          graphic: boxW.value >= 280 ? [
            { type: 'text', right: 20, top: 24, silent: true, style: { text: L('Leaders', '领涨主线'), fill: upHex, opacity: 0.55, font: '600 10px sans-serif' } },
            { type: 'text', left: 54, top: 24, silent: true, style: { text: L('Accumulating', '左侧潜伏'), fill: '#007aff', opacity: 0.55, font: '600 10px sans-serif' } },
            { type: 'text', right: 20, bottom: 34, silent: true, style: { text: L('Divergence', '量价背离'), fill: '#f59e0b', opacity: 0.55, font: '600 10px sans-serif' } },
            { type: 'text', left: 54, bottom: 34, silent: true, style: { text: L('Laggards', '弱势出清'), fill: wmColor, font: '600 10px sans-serif' } },
          ] : undefined,
          grid: { left: 10, right: 16, top: 22, bottom: 28, containLabel: true },
          xAxis: {
            type: 'value',
            name: boxW.value >= 300 ? L('Chg%', '涨跌%') : '',
            nameLocation: 'middle',
            nameGap: 18,
            splitLine: { show: true },
            axisLabel: { formatter: '{value}%', hideOverlap: true },
          },
          yAxis: { type: 'value', name: boxW.value >= 300 ? L('Flow (100M)', '净流 亿') : '', nameGap: 6, splitLine: { show: true } },
          series: [{
            type: 'scatter',
            data: pts,
            symbolSize: (val) => Math.max(8, Math.min(24, Math.sqrt(val[2] / maxCap) * 22)),
            label: { show: cfg.showLabels !== false && boxW.value >= 260, formatter: (p) => p.data.name, position: 'top', fontSize: 9.5, color: props.theme === 'dark' ? '#cbd5e1' : '#334155' },
            labelLayout: cfg.hideOverlap !== false ? { hideOverlap: true } : undefined,
            markLine: cfg.showAxes !== false ? {
              silent: true, symbol: 'none',
              lineStyle: { color: '#64748b', type: 'dashed' },
              data: [{ xAxis: 0 }, { yAxis: 0 }],
            } : undefined,
          }],
        }
      }

      if (t === 'chokepoint_watch') {
        const cps = (props.chokepoints || []).slice()
        if (!cps.length) return null
        if (chokeMode.value === 'total') {
          cps.sort((a, b) => (Number(a.n_total) || 0) - (Number(b.n_total) || 0))
        }
        const names = cps.map((c) => String(c.portname || '').replace(' Strait', '').replace(' Canal', ''))
        const isHorizontal = boxW.value < 380 || chokeMode.value === 'total'
        if (isHorizontal) {
          return {
            legend: { show: chokeMode.value !== 'total', type: 'scroll', top: 2, left: 6, right: 6 },
            tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
            grid: { left: 8, right: 16, top: chokeMode.value !== 'total' ? 26 : 10, bottom: 16, containLabel: true },
            xAxis: { type: 'value', axisLabel: { hideOverlap: true } },
            yAxis: {
              type: 'category',
              data: names,
              axisLabel: { interval: 0, fontSize: 9.5, formatter: (v) => (String(v).length > 9 ? String(v).slice(0, 9) + '…' : v) },
            },
            series: chokeMode.value === 'total'
              ? [{ name: L('Daily Vessels', '日通行总艘次'), type: 'bar', barMaxWidth: 14, data: cps.map((c) => Number(c.n_total) || 0), itemStyle: { color: '#007aff', borderRadius: [0, 3, 3, 0] } }]
              : [
                { name: L('Container', '集装箱船'), type: 'bar', stack: 'ship', barMaxWidth: 14, data: cps.map((c) => Number(c.n_container) || 0), itemStyle: { color: '#007aff' } },
                { name: L('Tanker', '油轮'), type: 'bar', stack: 'ship', barMaxWidth: 14, data: cps.map((c) => Number(c.n_tanker) || 0), itemStyle: { color: '#f59e0b', borderRadius: [0, 3, 3, 0] } },
              ],
          }
        }
        return {
          legend: { type: 'scroll', top: 2, left: 6, right: 6 },
          tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
          grid: { left: 10, right: 14, top: 28, bottom: 8, containLabel: true },
          xAxis: {
            type: 'category',
            data: names,
            axisLabel: { rotate: 20, interval: 0, fontSize: 9.5 },
          },
          yAxis: { type: 'value', name: L('Vessels', '艘次'), nameGap: 6 },
          series: [
            { name: L('Container', '集装箱船'), type: 'bar', data: cps.map((c) => Number(c.n_container) || 0), itemStyle: { color: '#007aff', borderRadius: [3, 3, 0, 0] } },
            { name: L('Tanker', '油轮'), type: 'bar', data: cps.map((c) => Number(c.n_tanker) || 0), itemStyle: { color: '#f59e0b', borderRadius: [3, 3, 0, 0] } },
          ],
        }
      }

      if (t === 'analog_finder') {
        if (!d || !d.ok || !Array.isArray(d.labels)) return null
        const colors = ['#60a5fa', '#34d399', '#fbbf24']
        const topN = Math.max(1, Math.min(3, Number(cfg.topN) || 3))
        const series = [
          {
            name: `${isEn.value ? translateTextToEn(d.name) : d.name} ${L('Current', '当前走势')}`,
            type: 'line',
            data: d.current,
            showSymbol: false,
            lineStyle: { width: 2.6, color: props.theme === 'dark' ? '#f8fafc' : '#0f172a' },
            markLine: cfg.showDivider !== false ? {
              symbol: 'none', silent: true,
              data: [{
                xAxis: d.labels[d.window - 1],
                lineStyle: { color: '#94a3b8', type: 'dashed' },
                label: { formatter: L('Now', '当前'), fontSize: 9.5, position: 'insideEndTop' },
              }],
            } : undefined,
          },
        ]
        if (cfg.showAvg !== false) {
          series.push({
            name: L('Mean Projection', '均值推演'),
            type: 'line',
            data: d.avg_projection,
            showSymbol: false,
            lineStyle: { width: 2.2, type: 'dashed', color: '#007aff' },
          })
        }
        if (cfg.showSamples !== false) {
          for (const [i, a] of (d.analogs || []).slice(0, topN).entries()) {
            series.push({
              name: `${a.period.slice(0, 7)} · ${a.similarity}%`,
              type: 'line',
              data: a.path,
              showSymbol: false,
              lineStyle: { width: 1.2, type: 'dotted', color: colors[i % colors.length], opacity: 0.72 },
            })
          }
        }
        return {
          legend: { type: 'scroll', top: 2, left: 6, right: 6, textStyle: { fontSize: 9.5 } },
          grid: { left: 10, right: 14, top: 30, bottom: 20, containLabel: true },
          xAxis: { type: 'category', data: d.labels, axisLabel: { hideOverlap: true } },
          yAxis: { type: 'value', axisLabel: { formatter: '{value}%' } },
          series,
        }
      }

      if (t === 'event_study') {
        if (!d || !d.ok || !Array.isArray(d.labels)) return null
        const cleanLabels = d.labels.map((l) => String(l).replace(/[\(（].*?[\)）]/g, ''))
        const ml = []
        if (cfg.showTriggerLine !== false) {
          ml.push({ xAxis: 'T0', lineStyle: { color: '#f59e0b', type: 'dashed' }, label: { formatter: L('Trigger', '触发'), fontSize: 9.5, position: 'insideEndTop' } })
        }
        if (cfg.showZeroLine !== false) {
          ml.push({ yAxis: 0, lineStyle: { color: '#64748b', type: 'dotted' } })
        }
        const series = [
          {
            name: L('Avg Cum Return', '平均累计收益'),
            type: 'line',
            data: d.mean_curve,
            showSymbol: false,
            lineStyle: { width: 2.4, color: '#007aff' },
            areaStyle: { color: 'rgba(0,122,255,0.11)' },
            markLine: ml.length ? { symbol: 'none', silent: true, data: ml } : undefined,
          },
        ]
        if (cfg.showBand !== false) {
          series.unshift({
            name: L('75th Pct', '75%分位'),
            type: 'line',
            data: d.p75_curve,
            showSymbol: false,
            lineStyle: { width: 1, type: 'dashed', color: upHex },
          })
          series.push({
            name: L('25th Pct', '25%分位'),
            type: 'line',
            data: d.p25_curve,
            showSymbol: false,
            lineStyle: { width: 1, type: 'dashed', color: dnHex },
          })
        }
        return {
          legend: { type: 'scroll', top: 2, left: 6, right: 6, textStyle: { fontSize: 10 } },
          grid: { left: 10, right: 14, top: 30, bottom: 20, containLabel: true },
          xAxis: { type: 'category', data: cleanLabels, axisLabel: { hideOverlap: true } },
          yAxis: { type: 'value', axisLabel: { formatter: '{value}%' } },
          series,
        }
      }

      if (t === 'corr_matrix') {
        if (!d || !d.ok || !Array.isArray(d.names) || !Array.isArray(d.matrix)) return null
        const dispNames = d.names.map((n) => (isEn.value ? translateTextToEn(n) : n))
        const shortNames = dispNames.map((n) => String(n).replace('COMEX ', '').replace('COMEX', '').replace('布伦特', '').slice(0, boxW.value < 340 ? (isEn.value ? 6 : 4) : (isEn.value ? 8 : 6)))
        const dark = props.theme === 'dark'
        return {
          tooltip: {
            trigger: 'item',
            formatter: (p) => {
              const v = p.data
              return `<b>${dispNames[v[0]]} × ${dispNames[v[1]]}</b><br/>${L('Corr r', '相关系数 r')} = <b>${v[2]}</b>`
            },
          },
          grid: { left: 6, right: 10, top: 8, bottom: 8, containLabel: true },
          xAxis: { type: 'category', data: shortNames, splitArea: { show: false }, axisLabel: { interval: 0, rotate: boxW.value < 380 ? 28 : 0, fontSize: 9.5 } },
          yAxis: { type: 'category', data: shortNames, splitArea: { show: false }, axisLabel: { interval: 0, fontSize: 9.5 } },
          visualMap: {
            show: false,
            min: -1,
            max: 1,
            inRange: {
              color: dark
                ? ['#1d4ed8', '#2563eb', '#1e293b', '#b45309', '#dc2626']
                : ['#2563eb', '#60a5fa', '#f1f5f9', '#f59e0b', '#dc2626'],
            },
          },
          series: [{
            type: 'heatmap',
            data: d.matrix,
            label: {
              show: boxW.value >= 250 && boxH.value >= 165,
              fontSize: boxW.value < 340 ? 8.5 : 10,
              color: dark ? '#f8fafc' : '#0f172a',
              formatter: (p) => Number(p.data[2]).toFixed(2),
            },
            itemStyle: {
              borderColor: dark ? '#0b0f17' : '#ffffff',
              borderWidth: 1.5,
              borderRadius: 3,
            },
          }],
        }
      }

      if (t === 'risk_drawdown') {
        if (!d || !d.ok || !Array.isArray(d.drawdown_curve) || !d.drawdown_curve.length) return null
        return {
          tooltip: { trigger: 'axis', valueFormatter: (v) => (v == null ? '-' : `${v}%`) },
          grid: { left: 8, right: 14, top: 14, bottom: 18, containLabel: true },
          xAxis: { type: 'category', data: d.dates, axisLabel: { hideOverlap: true } },
          yAxis: { type: 'value', max: 0, axisLabel: { formatter: '{value}%' } },
          series: [{
            name: L('Drawdown', '水下回撤'),
            type: 'line',
            smooth: true,
            showSymbol: false,
            data: d.drawdown_curve,
            lineStyle: { width: 1.8, color: dnHex },
            areaStyle: { color: dnHex + '26' },
            markLine: {
              symbol: 'none', silent: true,
              data: [{ yAxis: d.max_drawdown, lineStyle: { color: dnHex, type: 'dashed' }, label: { formatter: `${L('Max DD', '最大回撤')} ${d.max_drawdown}%`, position: 'insideEndBottom', fontSize: 9.5, color: dnHex } }],
            },
          }],
        }
      }

      if (t === 'market_breadth') {
        const bs = breadthStats.value
        if (!bs.total) return null
        return {
          tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
          grid: { left: 8, right: 10, top: 14, bottom: 18, containLabel: true },
          xAxis: { type: 'category', data: bs.buckets.map((b) => b.lbl), axisLabel: { interval: 0, fontSize: 9.5 } },
          yAxis: { type: 'value', minInterval: 1, splitNumber: 3 },
          series: [{
            name: L('Sectors', '行业数'),
            type: 'bar',
            barMaxWidth: 26,
            data: bs.buckets.map((b) => ({ value: b.cnt, itemStyle: { color: b.col, borderRadius: [3, 3, 0, 0] } })),
            label: { show: true, position: 'top', fontSize: 9.5, formatter: (p) => (p.value > 0 ? p.value : '') },
          }],
        }
      }

      if (t === 'style_factor') {
        if (!d || !d.ok || !Array.isArray(d.items) || !d.items.length) return null
        if (styleView.value === 'rank') return null
        const isDark = props.theme === 'dark'
        const inkSub = isDark ? '#8f8f96' : '#66666d'
        const inkMain = isDark ? '#ededed' : '#171717'
        const ringCol = isDark ? 'rgba(237,237,237,0.08)' : 'rgba(23,23,23,0.08)'
        const zeroCol = isDark ? 'rgba(237,237,237,0.22)' : 'rgba(23,23,23,0.20)'
        const accentBlue = isDark ? '#5a89d1' : '#4273bd'
        const accentTeal = isDark ? '#4cc38a' : '#0f9d58'
        const accentSlate = isDark ? 'rgba(161,161,170,0.55)' : 'rgba(113,113,122,0.50)'
        const items = d.items
        if (styleView.value === 'radar') {
          const allVals = items.flatMap((x) => [x.r5, x.r20, x.r60])
          const bound = Math.max(6, Math.ceil(Math.max(...allVals.map((v) => Math.abs(Number(v) || 0))) / 4) * 4)
          return {
            legend: {
              bottom: 4,
              left: 'center',
              itemWidth: 12,
              itemHeight: 3,
              itemGap: 16,
              icon: 'roundRect',
              textStyle: { fontSize: 11, color: inkSub },
              data: [L('20D Trend', '20D 主趋势'), L('5D Impulse', '5D 短期动能'), L('60D Base', '60D 中期基准')],
            },
            tooltip: {
              trigger: 'item',
              backgroundColor: isDark ? 'rgba(25,25,27,0.96)' : 'rgba(255,255,255,0.96)',
              borderColor: isDark ? 'rgba(237,237,237,0.12)' : 'rgba(23,23,23,0.10)',
              borderWidth: 1,
              textStyle: { fontSize: 11.5, color: inkMain, fontFamily: '"SF Mono", "JetBrains Mono", Consolas, "Microsoft YaHei", "PingFang SC", "Noto Sans SC", sans-serif' },
            },
            radar: {
              shape: 'circle',
              center: ['50%', '47%'],
              radius: boxH.value < 220 ? '54%' : '65%',
              splitNumber: 4,
              indicator: items.map((x) => ({
                name: isEn.value ? translateTextToEn(x.style) : x.style,
                min: -bound,
                max: bound,
              })),
              axisName: {
                color: inkMain,
                fontSize: 11,
                fontWeight: 500,
                padding: [2, 4],
              },
              axisNameGap: 10,
              splitLine: { lineStyle: { color: [ringCol, zeroCol, ringCol, ringCol], width: [1, 1.1, 1, 1] } },
              axisLine: { lineStyle: { color: ringCol, width: 1 } },
              splitArea: { show: false },
            },
            series: [{
              type: 'radar',
              symbol: 'circle',
              symbolSize: 4,
              data: [
                {
                  name: L('20D Trend', '20D 主趋势'),
                  value: items.map((x) => x.r20),
                  lineStyle: { color: accentBlue, width: 2.2 },
                  itemStyle: { color: accentBlue, borderColor: isDark ? '#19191b' : '#ffffff', borderWidth: 1.2 },
                  areaStyle: { color: isDark ? 'rgba(90,137,209,0.20)' : 'rgba(66,115,189,0.16)' },
                },
                {
                  name: L('5D Impulse', '5D 短期动能'),
                  value: items.map((x) => x.r5),
                  lineStyle: { color: accentTeal, width: 1.5 },
                  itemStyle: { color: accentTeal },
                  areaStyle: { color: isDark ? 'rgba(76,195,138,0.08)' : 'rgba(15,157,88,0.06)' },
                },
                {
                  name: L('60D Base', '60D 中期基准'),
                  value: items.map((x) => x.r60),
                  symbol: 'none',
                  lineStyle: { color: accentSlate, width: 1.2, type: 'dashed' },
                  itemStyle: { color: accentSlate },
                  areaStyle: { color: 'transparent' },
                },
              ],
            }],
          }
        }
        // Horizontal sorted diverging momentum chart (20D bar + 5D dot impulse)
        const sorted = items.slice().sort((a, b) => (Number(a.r20) || 0) - (Number(b.r20) || 0))
        const names = sorted.map((x) => (isEn.value ? translateTextToEn(x.style) : x.style))
        return {
          legend: {
            bottom: 2,
            left: 'center',
            itemWidth: 10,
            itemHeight: 6,
            itemGap: 16,
            textStyle: { fontSize: 11, color: inkSub },
          },
          tooltip: {
            trigger: 'axis',
            axisPointer: { type: 'shadow', shadowStyle: { color: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.025)' } },
            backgroundColor: isDark ? 'rgba(25,25,27,0.96)' : 'rgba(255,255,255,0.96)',
            borderColor: isDark ? 'rgba(237,237,237,0.12)' : 'rgba(23,23,23,0.10)',
            borderWidth: 1,
            textStyle: { fontSize: 11.5, color: inkMain },
          },
          grid: { left: 10, right: 20, top: 10, bottom: 28, containLabel: true },
          xAxis: {
            type: 'value',
            axisLabel: { formatter: '{value}%', color: inkSub, fontSize: 10.5 },
            splitLine: { lineStyle: { color: ringCol } },
            axisLine: { show: false },
          },
          yAxis: {
            type: 'category',
            data: names,
            axisLine: { lineStyle: { color: zeroCol } },
            axisTick: { show: false },
            axisLabel: { color: inkMain, fontSize: 11.5, fontWeight: 500 },
          },
          series: [
            {
              name: L('20D', '20D 动量'),
              type: 'bar',
              barMaxWidth: 12,
              data: sorted.map((x) => ({
                value: x.r20,
                itemStyle: {
                  color: (Number(x.r20) || 0) >= 0 ? accentBlue : (isDark ? '#e5484d' : '#d92d20'),
                  borderRadius: (Number(x.r20) || 0) >= 0 ? [0, 3, 3, 0] : [3, 0, 0, 3],
                  opacity: 0.88,
                },
              })),
            },
            {
              name: L('5D', '5D 动能'),
              type: 'scatter',
              symbolSize: 7,
              z: 5,
              data: sorted.map((x) => x.r5),
              itemStyle: {
                color: accentTeal,
                borderColor: isDark ? '#19191b' : '#ffffff',
                borderWidth: 1.5,
              },
            },
          ],
        }
      }

      return null
    })

    const styleRankBoard = computed(() => {
      if (props.type !== 'style_factor') return { rows: [], leader: null, laggard: null, spread: null, maxAbs20: 5 }
      const d = rawData.value
      const items = (d && d.ok && Array.isArray(d.items)) ? d.items.slice() : []
      if (!items.length) return { rows: [], leader: null, laggard: null, spread: null, maxAbs20: 5 }
      items.sort((a, b) => (Number(b.r20) || 0) - (Number(a.r20) || 0))
      const maxAbs20 = Math.max(2, ...items.map((x) => Math.abs(Number(x.r20) || 0)))
      const rows = items.map((x, idx) => {
        const r5 = Number(x.r5) || 0
        const r20 = Number(x.r20) || 0
        const r60 = Number(x.r60) || 0
        let cue = '震荡'
        let cueCls = 'flat'
        if (r20 > 1.5 && r5 > 0) { cue = '领涨'; cueCls = 'up' }
        else if (r20 < -1.5 && r5 < 0) { cue = '承压'; cueCls = 'down' }
        else if (r20 < 0 && r5 > 0.8) { cue = '回暖'; cueCls = 'up' }
        else if (r20 > 0 && r5 < -0.8) { cue = '回吐'; cueCls = 'down' }
        return {
          ...x,
          rank: idx + 1,
          r5, r20, r60,
          barPct: Math.min(100, Math.round((Math.abs(r20) / maxAbs20) * 100)),
          cue, cueCls,
        }
      })
      const leader = rows[0]
      const laggard = rows[rows.length - 1]
      const spread = Number((leader.r20 - laggard.r20).toFixed(2))
      return { rows, leader, laggard, spread, maxAbs20 }
    })

    const isCustomLightweight = computed(() => (
      props.type === 'custom_echarts' && Boolean(computedOption.value && computedOption.value.__engine === 'lightweight')
    ))

    function onAutoSnapshot(pngUrl) {
      if (!pngUrl) return
      if (props.type === 'custom_echarts') {
        const rec = customRecord.value
        if (rec && (!rec.thumbnail || String(rec.thumbnail).startsWith('data:image/svg+xml'))) {
          emit('update-thumb', { id: rec.id, thumbnail: pngUrl })
        }
      } else {
        saveLiveWidgetThumb(props.type, pngUrl)
      }
    }

    function capturePng() {
      return chartRef.value && chartRef.value.capturePng ? chartRef.value.capturePng() : ''
    }

    function barZoneColor(pr) {
      if (pr >= 85) return '#ef4444'
      if (pr >= 68) return '#f59e0b'
      if (pr <= 15) return '#38bdf8'
      if (pr <= 32) return '#60a5fa'
      return '#10b981'
    }

    function fmtSmallPrice(v) {
      const n = Number(v)
      if (!Number.isFinite(n)) return '-'
      if (Math.abs(n) >= 1000) return n.toFixed(1)
      if (Math.abs(n) >= 10) return n.toFixed(2)
      return n.toFixed(3)
    }

    function fmtPctTxt(v) {
      const n = Number(v)
      if (!Number.isFinite(n)) return '-'
      return (n >= 0 ? '+' : '') + n.toFixed(2) + '%'
    }

    function onChartClick(p) {
      if (props.type === 'style_factor' && rawData.value && Array.isArray(rawData.value.items)) {
        const hit = rawData.value.items.find((x) => x.style === p.name || translateTextToEn(x.style) === p.name)
        if (hit) emit('pick-symbol', hit)
      } else if (props.type === 'capital_flow' && p && p.name) {
        emit('ask-ai', L(`Analyze the catalysts and sustainability behind today's net institutional flow of ${p.value}00M in the "${p.name}" sector.`, `请分析今日「${p.name}」行业板块主力资金净流向 ${p.value} 亿背后的催化因素与持续性`))
      } else if (props.type === 'rotation_quadrant' && p && p.data && p.data.name) {
        emit('ask-ai', L(`Analyze "${p.data.name}" sector's rotation quadrant and outlook given ${p.data.value[0]}% return and ${p.data.value[1]}00M net flow.`, `请分析「${p.data.name}」板块当前涨跌幅 ${p.data.value[0]}%、主力净流 ${p.data.value[1]}亿所处的轮动象限与后续机会`))
      }
    }

    expose({ capturePng, reload: () => (props.type === 'custom_echarts' && customLiveCode.value ? refreshLiveCustom(true) : load(true)) })

    return {
      wrapRef, chartRef, boxW, boxH, loading,
      secid, secidName, interval, showBoll, redlineVal, redlineLabel,
      rebasedGroup, rebasedLimit, customCompareList, formulaPreset, formulaSecidA, formulaNameA, formulaSecidB, formulaNameB, formulaOp, factorPack,
      corrGroup, corrLimit, riskLimit, styleView, barcodeZoneFilter, divFilter, chokeMode, catalystFilter, ustRange,
      rawData, customRecord, customDescription, customLiveCode, customLiveStatusText, customLastError, liveRefreshing, refreshLiveCustom,
      computedOption, isCustomLightweight, watchlistSet, barcodeRows,
      proKlineSummary, proKlineRedlines, klineOverlays, proKlineInitialIndicators, rebasedSummary, analogSummary, capitalFlowSummary, quadrantCounts, divRiskMeta, filteredDivergences, divWarnCount, expandedDivId, toggleDivExpand,
      breadthStats, commodityTiles, rateSpreadMetrics, catalystData, styleRankBoard, liveWidgetThumbStore,
      SYMBOL_PRESETS, REBASED_GROUPS, FORMULA_PRESETS, FACTOR_PACKS, CORR_GROUPS,
      STAR_SVG, STAR_FILL_SVG, REFRESH_SVG, FIT_SVG, DOWNLOAD_SVG, INSIGHT_SVG, SPARKLE_SVG,
      onPickMainSymbol, onSetInterval, onToggleBoll, onToggleKlineOverlay, onRedlineInput,
      onSelectRebasedGroup, onSetRebasedLimit, onAddCompareSymbol, onRemoveCompareSymbol,
      onSelectFormulaPreset, onPickFormulaA, onPickFormulaB, onToggleFormulaOp, onSetUstRange, onSelectFactorPack,
      onSelectCorrGroup, onSetCorrLimit, onSetRiskLimit, onToggleCustomFitMode, onExportCustomPng,
      onAutoSnapshot, onChartClick, barZoneColor, fmtSmallPrice, fmtPctTxt, load, emitConfig,
      L, isEn, newsTitle, translateTextToEn,
    }
  },
  template: `
    <div ref="wrapRef" class="qw-wrap">
      <template v-if="type === 'rebased_compare'">
        <div v-if="!headerLifted" class="qw-ctrl">
          <select class="qw-inline-sel" :value="rebasedGroup" @change="onSelectRebasedGroup($event.target.value)">
            <option v-for="g in REBASED_GROUPS" :key="g.id" :value="g.id">{{ g.label }}</option>
            <option value="custom">自定义</option>
          </select>
          <div class="o2-text-tabs">
            <button v-for="lim in [30, 60, 90, 180]" :key="lim" type="button" :class="['o2-text-tab', rebasedLimit === lim ? 'on' : '']" @click="onSetRebasedLimit(lim)">{{ lim }}D</button>
          </div>
          <span v-if="rebasedSummary && boxW >= 320" class="qw-inline-meta ft-mono">
            <span>领跑 <b style="color:var(--up)">{{ rebasedSummary.leader.name }} {{ fmtPctTxt(rebasedSummary.leader.latest_pct) }}</b></span>
            <span v-if="boxW >= 430" class="hint">· 差 {{ rebasedSummary.spread }}%</span>
          </span>
        </div>
        <div v-else-if="rebasedSummary" class="sf-summary-strip ft-mono">
          <span>领跑 <b style="color:var(--foreground)">{{ rebasedSummary.leader.name }}</b> <span :style="{ color: (rebasedSummary.leader.latest_pct || 0) >= 0 ? 'var(--up)' : 'var(--down)' }">{{ fmtPctTxt(rebasedSummary.leader.latest_pct) }}</span></span>
          <span v-if="rebasedSummary.laggard && rebasedSummary.laggard.name !== rebasedSummary.leader.name && boxW >= 320" class="hint">·</span>
          <span v-if="rebasedSummary.laggard && rebasedSummary.laggard.name !== rebasedSummary.leader.name && boxW >= 320">落后 <b style="color:var(--foreground)">{{ rebasedSummary.laggard.name }}</b> <span :style="{ color: (rebasedSummary.laggard.latest_pct || 0) >= 0 ? 'var(--up)' : 'var(--down)' }">{{ fmtPctTxt(rebasedSummary.laggard.latest_pct) }}</span></span>
          <span v-if="boxW >= 260" class="hint" style="margin-left:auto">剪刀差 {{ rebasedSummary.spread }}%</span>
        </div>
        <div v-if="rebasedGroup === 'custom'" class="qw-ctrl qw-ctrl-custom-row">
          <symbol-picker
            mode="add"
            :watchlist="watchlist"
            compact
            width="116px"
            placeholder="添加标的"
            @pick="onAddCompareSymbol"
            @toggle-watchlist="(s) => $emit('toggle-watchlist', s)"
          />
          <div v-if="customCompareList.length" class="sp-tags">
            <span v-for="it in customCompareList" :key="it.secid" class="sp-tag">
              <span>{{ it.name }}</span>
              <button type="button" @click="onRemoveCompareSymbol(it.secid)" aria-label="移除">×</button>
            </span>
          </div>
        </div>
      </template>

      <div v-else-if="type === 'ust_spread_dual'" class="qw-ctrl">
        <div class="o2-text-tabs">
          <button v-for="rg in ['6m','1y','2y','5y']" :key="rg" type="button"
                  :class="['o2-text-tab', ustRange === rg ? 'on' : '']"
                  @click="onSetUstRange(rg)">{{ rg.toUpperCase() }}</button>
        </div>
        <div v-if="rawData && rawData.ok && rawData.latest" class="qw-inline-meta ft-mono">
          <span v-if="rawData.latest.s10_2y != null" style="font-weight:600"
                :style="{ color: rawData.latest.s10_2y < 0 ? 'var(--down)' : 'var(--up)' }">
            10Y−2Y {{ rawData.latest.s10_2y >= 0 ? '+' : '' }}{{ Number(rawData.latest.s10_2y).toFixed(2) }}
          </span>
          <span v-if="rawData.latest.s10_3m != null" style="font-weight:600"
                :style="{ color: rawData.latest.s10_3m < 0 ? 'var(--down)' : 'var(--fin-tint)' }">
            10Y−3M {{ rawData.latest.s10_3m >= 0 ? '+' : '' }}{{ Number(rawData.latest.s10_3m).toFixed(2) }}
          </span>
          <span v-if="rawData.latest.y10 != null && boxW >= 380" class="hint">
            10Y {{ Number(rawData.latest.y10).toFixed(2) }}%
          </span>
        </div>
      </div>

      <template v-else-if="type === 'formula_spread'">
        <div v-if="!headerLifted" class="qw-ctrl">
          <select class="qw-inline-sel" :value="formulaPreset" @change="onSelectFormulaPreset($event.target.value)">
            <option v-for="fp in FORMULA_PRESETS" :key="fp.id" :value="fp.id">{{ fp.label }}</option>
            <option value="custom">自定义</option>
          </select>
          <div v-if="rawData && rawData.ok" class="qw-inline-meta ft-mono">
            <span v-if="boxW >= 360" class="hint">现值 <b style="color:var(--foreground)">{{ rawData.latest }}</b></span>
            <span v-if="rawData.zscore != null && boxW >= 300" class="hint">Z {{ rawData.zscore >= 0 ? '+' : '' }}{{ rawData.zscore }}σ</span>
            <span style="font-weight:600" :style="{ color: barZoneColor(rawData.percentile) }">{{ rawData.percentile }}%分位</span>
          </div>
        </div>
        <div v-else-if="rawData && rawData.ok" class="sf-summary-strip ft-mono">
          <span>现值 <b style="color:var(--foreground)">{{ rawData.latest }}</b></span>
          <span v-if="rawData.mean != null && boxW >= 340" class="hint">· 均值 {{ Number(rawData.mean).toFixed(2) }}</span>
          <span v-if="rawData.zscore != null && boxW >= 260" class="hint">· Z {{ rawData.zscore >= 0 ? '+' : '' }}{{ rawData.zscore }}σ</span>
          <span style="margin-left:auto;font-weight:600" :style="{ color: barZoneColor(rawData.percentile) }">{{ rawData.percentile }}% 分位</span>
        </div>
        <div v-if="formulaPreset === 'custom'" class="qw-ctrl qw-ctrl-custom-row">
          <symbol-picker v-model="formulaSecidA" :label="formulaNameA" :watchlist="watchlist" compact width="118px"
                         @pick="onPickFormulaA" @toggle-watchlist="(s) => $emit('toggle-watchlist', s)" />
          <button type="button" class="o2-text-tab on" @click="onToggleFormulaOp">{{ formulaOp === 'ratio' ? '÷ 比值' : '− 价差' }}</button>
          <symbol-picker v-model="formulaSecidB" :label="formulaNameB" :watchlist="watchlist" compact width="118px"
                         @pick="onPickFormulaB" @toggle-watchlist="(s) => $emit('toggle-watchlist', s)" />
        </div>
      </template>

      <div v-else-if="type === 'analog_finder'" class="qw-ctrl">
        <symbol-picker
          v-model="secid"
          :label="(rawData && rawData.name) || secidName"
          :watchlist="watchlist"
          compact
          width="124px"
          @pick="onPickMainSymbol"
          @toggle-watchlist="(s) => $emit('toggle-watchlist', s)"
        />
        <span v-if="analogSummary" class="qw-inline-meta ft-mono">
          <span v-if="boxW >= 400" class="hint">最似 {{ analogSummary.top.period }} ({{ analogSummary.top.similarity }}%) ·</span>
          <b :style="{ color: analogSummary.avg >= 0 ? 'var(--up)' : 'var(--down)' }">
            T+20 {{ fmtPctTxt(analogSummary.avg) }} ({{ analogSummary.upCnt }}/{{ analogSummary.total }})
          </b>
        </span>
      </div>

      <div v-else-if="type === 'event_study'" class="qw-ctrl">
        <symbol-picker
          v-model="secid"
          :label="(rawData && rawData.name) || secidName"
          :watchlist="watchlist"
          compact
          width="112px"
          @pick="onPickMainSymbol"
          @toggle-watchlist="(s) => $emit('toggle-watchlist', s)"
        />
        <select class="qw-inline-sel" :value="factorPack" @change="onSelectFactorPack($event.target.value)">
          <option v-for="pk in FACTOR_PACKS" :key="pk.id" :value="pk.id">{{ pk.label }}</option>
        </select>
        <div v-if="rawData && rawData.stats" class="qw-inline-meta ft-mono">
          <span class="hint">n={{ rawData.sample_count || 0 }}</span>
          <span v-if="boxW >= 360">T+5 <b :style="{ color: rawData.stats.t5.avg >= 0 ? 'var(--up)' : 'var(--down)' }">{{ rawData.stats.t5.win_rate }}%</b></span>
          <span>T+10 <b :style="{ color: rawData.stats.t10.avg >= 0 ? 'var(--up)' : 'var(--down)' }">{{ rawData.stats.t10.win_rate }}%</b></span>
        </div>
      </div>

      <div v-else-if="type === 'percentile_barcode'" class="qw-ctrl">
        <div class="o2-text-tabs">
          <button v-for="pm in [{id:'default',l:'全景'},{id:'watchlist',l:'自选'}]" :key="pm.id" type="button"
                  :class="['o2-text-tab', ((config && config.poolMode) || 'default') === pm.id ? 'on' : '']"
                  @click="emitConfig({ poolMode: pm.id })">{{ pm.l }}</button>
        </div>
        <span class="o2-vsep"></span>
        <div class="o2-text-tabs">
          <button v-for="zf in [{id:'all',l:'全部'},{id:'hot',l:'高位'},{id:'ice',l:'低位'}]" :key="zf.id" type="button"
                  :class="['o2-text-tab', barcodeZoneFilter === zf.id ? 'on' : '']"
                  @click="barcodeZoneFilter = zf.id">{{ zf.l }}</button>
        </div>
        <button type="button" class="o2-text-tab" style="margin-left:auto"
                @click="emitConfig({ sortOrder: (config && config.sortOrder) === 'asc' ? 'desc' : 'asc' })">
          {{ (config && config.sortOrder) === 'asc' ? '升序 ↑' : '降序 ↓' }}
        </button>
      </div>

      <div v-else-if="type === 'capital_flow'" class="qw-ctrl">
        <div class="o2-text-tabs">
          <button v-for="m in [{id:'both',l:'双向'},{id:'in',l:'净流入'},{id:'out',l:'净流出'}]" :key="m.id" type="button"
                  :class="['o2-text-tab', ((config && config.flowMode) || 'both') === m.id ? 'on' : '']"
                  @click="emitConfig({ flowMode: m.id })">{{ m.l }}</button>
        </div>
        <span v-if="capitalFlowSummary" class="qw-inline-meta ft-mono"
              :style="{ color: capitalFlowSummary.net >= 0 ? 'var(--up)' : 'var(--down)', fontWeight: 600 }">
          合计 {{ capitalFlowSummary.net >= 0 ? '+' : '' }}{{ capitalFlowSummary.net }}亿
        </span>
      </div>

      <div v-else-if="type === 'rotation_quadrant'" class="qw-ctrl qw-ctrl-micro">
        <span class="ft-mono" style="color:var(--up)">主线 {{ quadrantCounts.lead }}</span>
        <span class="ft-mono" style="color:var(--fin-tint)">潜伏 {{ quadrantCounts.lurk }}</span>
        <span class="ft-mono" style="color:#d97706">背离 {{ quadrantCounts.trap }}</span>
        <span class="ft-mono" style="color:var(--down)">出清 {{ quadrantCounts.weak }}</span>
      </div>

      <div v-else-if="type === 'chokepoint_watch'" class="qw-ctrl">
        <div class="o2-text-tabs">
          <button type="button" :class="['o2-text-tab', chokeMode === 'split' ? 'on' : '']" @click="chokeMode = 'split'; emitConfig({ chokeMode: 'split' })">船型</button>
          <button type="button" :class="['o2-text-tab', chokeMode === 'total' ? 'on' : '']" @click="chokeMode = 'total'; emitConfig({ chokeMode: 'total' })">总量</button>
        </div>
        <span v-if="chokepoints && chokepoints.length" class="qw-inline-meta hint ft-mono">
          {{ chokepoints.length }} 要道 · {{ chokepoints.reduce((s, c) => s + (Number(c.n_total) || 0), 0) }} 艘/日
        </span>
      </div>

      <!-- Divergence Radar: flat telemetry header + quiet filter strip rendered cleanly inside body -->
      <div v-else-if="type === 'divergence_radar'" class="div-filter-bar">
        <div class="o2-text-tabs">
          <button v-for="df in [{id:'struct',l:'全球结构'},{id:'warn',l:'高危'},{id:'all',l:'全部'},{id:'intraday',l:'A股'}]" :key="df.id" type="button"
                  :class="['o2-text-tab', divFilter === df.id ? 'on' : '']" @click="divFilter = df.id">
            {{ df.l }}<span v-if="df.id === 'warn' && divWarnCount > 0" class="div-tab-cnt ft-mono">{{ divWarnCount }}</span>
          </button>
        </div>
        <div class="div-filter-r">
          <span v-if="divRiskMeta && divRiskMeta.asOf" class="hint ft-mono" style="font-size:10.5px"
                :title="'数据对齐至最近开盘交易日 ' + divRiskMeta.asOf">
            {{ divRiskMeta.asOf.slice(5) }}
          </span>
          <aui-tooltip title="重算跨市场风险">
            <button type="button" class="ft-ico-btn div-ref-btn"
                    :disabled="loading" aria-label="刷新信号" @click="load(true)">
              <span style="display:inline-flex;width:12px;height:12px" :style="loading ? 'animation:spin 1s linear infinite' : ''" v-html="REFRESH_SVG"></span>
            </button>
          </aui-tooltip>
        </div>
      </div>

      <div v-else-if="type === 'corr_matrix'" class="qw-ctrl">
        <select class="qw-inline-sel" :value="corrGroup" @change="onSelectCorrGroup($event.target.value)">
          <option v-for="cg in CORR_GROUPS" :key="cg.id" :value="cg.id">{{ cg.label }}</option>
        </select>
        <div class="o2-text-tabs">
          <button v-for="lim in [30, 60, 120]" :key="lim" type="button" :class="['o2-text-tab', corrLimit === lim ? 'on' : '']" @click="onSetCorrLimit(lim)">{{ lim }}D</button>
        </div>
        <div v-if="rawData && rawData.ok && boxW >= 300" class="qw-inline-meta ft-mono hint">
          <span>|r|={{ rawData.avg_abs_corr }}</span>
          <span v-if="rawData.best_hedge && boxW >= 400" style="color:var(--fin-tint)">· {{ rawData.best_hedge.a }}/{{ rawData.best_hedge.b }} {{ rawData.best_hedge.corr }}</span>
        </div>
      </div>

      <div v-else-if="type === 'risk_drawdown'" class="qw-ctrl">
        <symbol-picker
          v-model="secid"
          :label="(rawData && rawData.name) || secidName"
          :watchlist="watchlist"
          compact
          width="116px"
          @pick="onPickMainSymbol"
          @toggle-watchlist="(s) => $emit('toggle-watchlist', s)"
        />
        <div class="o2-text-tabs">
          <button v-for="lim in [120, 240]" :key="lim" type="button" :class="['o2-text-tab', riskLimit === lim ? 'on' : '']" @click="onSetRiskLimit(lim)">{{ lim }}D</button>
        </div>
        <div v-if="rawData && rawData.ok" class="qw-inline-meta ft-mono">
          <span v-if="boxW >= 340" class="hint">波动 <b style="color:var(--foreground)">{{ rawData.vol_ann }}%</b></span>
          <span>回撤 <b style="color:var(--down)">{{ rawData.max_drawdown }}%</b></span>
          <span v-if="boxW >= 430" class="hint">夏普 <b style="color:var(--foreground)">{{ rawData.sharpe }}</b></span>
        </div>
      </div>

      <!-- Style Rotation Radar: controls lifted into card .ft-panel-head; only render quiet 24px summary line inside body -->
      <div v-else-if="type === 'style_factor' && styleRankBoard.leader" class="sf-summary-strip ft-mono">
        <span>领跑 <b style="color:var(--foreground)">{{ styleRankBoard.leader.style }}</b> <span :style="{ color: styleRankBoard.leader.r20 >= 0 ? 'var(--up)' : 'var(--down)' }">{{ fmtPctTxt(styleRankBoard.leader.r20) }}</span></span>
        <span class="hint">·</span>
        <span v-if="styleRankBoard.laggard">落后 <b style="color:var(--foreground)">{{ styleRankBoard.laggard.style }}</b> <span :style="{ color: styleRankBoard.laggard.r20 >= 0 ? 'var(--up)' : 'var(--down)' }">{{ fmtPctTxt(styleRankBoard.laggard.r20) }}</span></span>
        <span v-if="boxW >= 340 && styleRankBoard.spread != null" class="hint" style="margin-left:auto">剪刀差 {{ styleRankBoard.spread.toFixed(1) }}%</span>
      </div>

      <!-- Custom ECharts: ZERO extra header bar at rest; hover-only subtle corner controls -->
      <div v-if="type === 'custom_echarts'" :class="['qw-custom-float', (liveRefreshing || customLastError) ? 'is-visible' : '']">
        <span v-if="customLiveCode && (liveRefreshing || customLiveStatusText)"
              class="ft-mono"
              :title="customLastError ? ('上次刷新异常: ' + customLastError) : customLiveStatusText"
              :style="{ fontSize: '10.5px', color: customLastError ? 'var(--down)' : 'var(--up)', whiteSpace: 'nowrap', marginRight: '2px' }">
          {{ liveRefreshing ? '更新中…' : customLiveStatusText }}
        </span>
        <aui-tooltip v-if="customLiveCode" title="刷新数据">
          <button type="button" class="ft-ico-btn" style="width:20px;height:20px"
                  :disabled="liveRefreshing" aria-label="刷新数据" @click="refreshLiveCustom(true)">
            <span style="display:inline-flex;width:12px;height:12px"
                  :style="liveRefreshing ? 'animation:spin 1s linear infinite' : ''"
                  v-html="REFRESH_SVG"></span>
          </button>
        </aui-tooltip>
        <aui-tooltip v-if="!isCustomLightweight" :title="(config && config.fitMode) === 'raw' ? '切换自适应' : '切换原始尺寸'">
          <button type="button" :class="['ft-ico-btn', (config && config.fitMode) !== 'raw' ? 'on' : '']"
                  style="width:20px;height:20px"
                  aria-label="切换自适应排版" @click="onToggleCustomFitMode">
            <span style="display:inline-flex;width:12px;height:12px" v-html="FIT_SVG"></span>
          </button>
        </aui-tooltip>
        <aui-tooltip title="下载 PNG">
          <button type="button" class="ft-ico-btn" style="width:20px;height:20px"
                  aria-label="下载 PNG" @click="onExportCustomPng">
            <span style="display:inline-flex;width:12px;height:12px" v-html="DOWNLOAD_SVG"></span>
          </button>
        </aui-tooltip>
        <aui-tooltip :title="L('AI Insight', 'AI 解读')">
          <button type="button" class="ft-ico-btn" style="width:20px;height:20px"
                  :aria-label="L('AI Insight', 'AI 解读')"
                  @click="$emit('ask-ai', L('Provide a deep breakdown and strategy takeaway for chart: ', '请基于图表「') + ((customRecord && customRecord.title) || L('Custom Chart', '自定义图表')) + L('', '」做深度拆解与后续策略推演'))">
            <span style="display:inline-flex;width:12px;height:12px" v-html="INSIGHT_SVG"></span>
          </button>
        </aui-tooltip>
      </div>

      <!-- 主体渲染区 -->
      <div v-if="type === 'percentile_barcode'" class="qw-scroll">
        <div v-if="loading && !barcodeRows.length" class="hint" style="padding:18px;text-align:center">计算中…</div>
        <div v-for="row in barcodeRows" :key="row.secid" class="pbc-row" :class="{ wide: boxW >= 390 }"
             @click="row.secid.includes('.') || row.secid.startsWith('CG.') ? $emit('pick-symbol', row) : null">
          <div style="min-width:0">
            <div style="font-weight:600;color:var(--foreground);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">{{ row.name }}</div>
            <div class="hint" style="font-size:9.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">{{ row.category }}</div>
          </div>
          <div class="pbc-track">
            <div class="pbc-mid"></div>
            <div class="pbc-fill" :style="{ transform: 'translateX(' + (Math.max(3, row.percentile) - 100) + '%)', background: barZoneColor(row.percentile) }"></div>
          </div>
          <span class="ft-mono" :style="{ fontWeight: 700, textAlign: 'right', color: barZoneColor(row.percentile) }">{{ row.percentile }}%</span>
          <span v-if="boxW >= 390" class="ft-mono" style="text-align:right;font-size:10px" :style="{ color: (row.pct || 0) >= 0 ? 'var(--up)' : 'var(--down)' }">
            {{ row.pct ? fmtPctTxt(row.pct) : ('R' + Math.round(row.rsi14 || 50)) }}
          </span>
          <aui-star-button v-if="row.secid.includes('.') || row.secid.startsWith('CG.')"
                           btn-class="sp-star-btn" :active="watchlistSet.has(row.secid)"
                           :title="watchlistSet.has(row.secid) ? '移出自选' : '加入自选'"
                           @click="$emit('toggle-watchlist', { secid: row.secid, symbol: row.secid, name: row.name })">
            <span v-html="watchlistSet.has(row.secid) ? STAR_FILL_SVG : STAR_SVG"></span>
          </aui-star-button>
          <span v-else></span>
        </div>
      </div>

      <div v-else-if="type === 'divergence_radar'" class="div-body">
        <div v-if="divRiskMeta && divRiskMeta.showMeter" :class="['div-telemetry', 'lvl-' + divRiskMeta.regimeLevel]">
          <div class="div-tel-top">
            <div class="div-tel-score-wrap">
              <span class="div-tel-score ft-mono">{{ divRiskMeta.score }}</span>
              <span class="div-tel-denom ft-mono">/100</span>
              <span :class="['div-tel-regime', divRiskMeta.regimeLevel]">{{ divRiskMeta.regime }}</span>
            </div>
            <div class="div-tel-metrics ft-mono">
              <span v-if="divRiskMeta.turbPct !== null" :title="'5D马氏湍流度 ' + divRiskMeta.turbVal + '（历史分位）'">
                湍流 <b>{{ divRiskMeta.turbPct }}%</b>
              </span>
              <span v-if="divRiskMeta.turbPct !== null && divRiskMeta.arPct !== null" class="div-tel-sep">·</span>
              <span v-if="divRiskMeta.arPct !== null" :title="'PCA前2宏观因子方差占比（跃升 ' + (divRiskMeta.arShift >= 0 ? '+' : '') + divRiskMeta.arShift.toFixed(2) + 'σ）'">
                耦合 <b>{{ divRiskMeta.arPct }}%</b>
              </span>
            </div>
          </div>
          <div class="div-tel-track">
            <div class="div-tel-fill" :style="{ width: Math.max(3, Math.min(100, divRiskMeta.score)) + '%' }"></div>
          </div>
        </div>
        <div class="div-list">
          <div v-if="loading && !filteredDivergences.length" class="o2-skel-list">
            <div v-for="i in 5" :key="'divsk-' + i" class="o2-skel-row">
              <div style="display:flex;flex-direction:column;gap:6px;flex:1">
                <span class="o2-skel" :style="{ width: (40 + (i % 3) * 14) + '%', height: '11px' }"></span>
                <span class="o2-skel" :style="{ width: (66 + (i % 2) * 18) + '%', height: '9px' }"></span>
              </div>
              <span class="o2-skel" style="width:48px;height:11px;flex:none"></span>
            </div>
          </div>
          <div v-else-if="!filteredDivergences.length" class="hint" style="padding:24px 12px;text-align:center;font-size:11.5px">
            当前筛选下暂无预警信号
          </div>
          <div v-for="(al, idx) in filteredDivergences"
               :key="al.id || idx"
               :class="['div-row', 'lvl-' + (al.level || 'info'), expandedDivId === String(al.id || idx) ? 'is-open' : '']"
               @click="toggleDivExpand(al.id || idx)">
            <div class="div-row-top">
              <div class="div-row-id">
                <span :class="['div-dot', al.level || 'info']"></span>
                <span class="div-row-cat">{{ al.category || String(al.tag || '信号').split('·')[0] }}</span>
                <span v-if="al.subtag || String(al.tag || '').includes('·')"
                      :class="['div-row-subtag', al.level || 'info']">
                  {{ al.subtag || String(al.tag || '').split('·')[1] }}
                </span>
              </div>
              <div class="div-row-right">
                <span v-if="al.metric_badge" :class="['div-row-metric', 'ft-mono', al.level || 'info']">{{ al.metric_badge }}</span>
                <aui-tooltip title="AI 研判">
                  <button type="button" class="ft-ico-btn div-row-ai" aria-label="AI 研判"
                          @click.stop="$emit('ask-ai', (al.category || '') + '·' + (al.subtag || '') + '（' + (al.metric_badge || '') + ' ' + (al.horizon || '') + '）' + al.title + '：' + al.detail)">
                    <span style="display:inline-flex;width:12px;height:12px" v-html="SPARKLE_SVG"></span>
                  </button>
                </aui-tooltip>
              </div>
            </div>
            <div class="div-row-sub">
              <span class="div-row-title">{{ al.title }}</span>
              <span v-if="al.horizon || al.duration_label" class="div-row-meta ft-mono">
                {{ [al.horizon, al.duration_label].filter(Boolean).join(' · ') }}
              </span>
            </div>
            <div v-if="expandedDivId === String(al.id || idx) && al.detail" class="div-row-detail">
              <p>{{ al.detail }}</p>
            </div>
          </div>
        </div>
      </div>

      <div v-else-if="type === 'macro_clock'" class="qw-scroll mc2-wrap">
        <div v-if="loading && !rawData" class="hint" style="padding:18px;text-align:center">计算中…</div>
        <template v-else-if="rawData && rawData.ok">
          <div class="mc2-head">
            <div class="mc2-head-l">
              <span class="mc2-regime">{{ isEn ? ({ recovery: 'Recovery', overheat: 'Overheat', recession: 'Recession', stagflation: 'Stagflation' }[rawData.regime] || rawData.regime_label || '-') : (rawData.regime_label || ({ recovery: '复苏期', overheat: '过热期', recession: '衰退期', stagflation: '滞胀期' }[rawData.regime] || '-')) }}</span>
              <span class="mc2-regime-sub">{{ isEn ? ({ recovery: 'Growth Up · Inflation Down', overheat: 'Growth Up · Inflation Up', recession: 'Growth Down · Inflation Down', stagflation: 'Growth Down · Inflation Up' }[rawData.regime] || '') : ({ recovery: '增长上行 · 通胀回落', overheat: '增长上行 · 通胀抬升', recession: '增长回落 · 通胀回落', stagflation: '增长回落 · 通胀抬升' }[rawData.regime] || '') }}</span>
            </div>
            <aui-tooltip :title="L('AI Cycle Analysis', 'AI 周期推演')">
              <button type="button" class="ft-icon-btn mc2-ai-btn" :aria-label="L('AI Analysis', 'AI 研判')"
                      @click="$emit('ask-ai', L('Merrill Clock is currently in ' + (rawData.regime || '-') + ' (Growth ' + rawData.growth_score + ', Inflation ' + rawData.inflation_score + ', USD Liquidity ' + rawData.liquidity_score + '). Provide cross-asset allocation and risk advice.', '当前美林时钟处于' + (rawData.regime_label || rawData.regime) + '，增长动能' + rawData.growth_score + '、通胀压力' + rawData.inflation_score + '、美元流动性' + rawData.liquidity_score + '，请给出大类资产配置与风控建议'))">
                <span style="display:inline-flex;width:12px;height:12px" v-html="SPARKLE_SVG"></span>
              </button>
            </aui-tooltip>
          </div>

          <div class="mc2-quads">
            <div v-for="q in [
              { id: 'recovery', name: '复苏期', sub: '增长↑ 通胀↓', asset: '股票 · 成长' },
              { id: 'overheat', name: '过热期', sub: '增长↑ 通胀↑', asset: '大宗 · 周期' },
              { id: 'recession', name: '衰退期', sub: '增长↓ 通胀↓', asset: '国债 · 红利' },
              { id: 'stagflation', name: '滞胀期', sub: '增长↓ 通胀↑', asset: '黄金 · 现金' },
            ]" :key="q.id" :class="['mc2-quad', rawData.regime === q.id ? 'on' : '']">
              <div class="mc2-quad-top">
                <span class="mc2-quad-name">{{ q.name }}</span>
                <span class="mc2-quad-sub">{{ q.sub }}</span>
              </div>
              <div class="mc2-quad-asset">{{ q.asset }}</div>
            </div>
          </div>

          <div class="mc2-factors">
            <div v-for="m in [
              { lbl: '增长动能', val: Number(rawData.growth_score) || 0 },
              { lbl: '通胀压力', val: Number(rawData.inflation_score) || 0 },
              { lbl: '美元流动性', val: Number(rawData.liquidity_score) || 0 },
            ]" :key="m.lbl" class="mc2-factor-row">
              <span class="mc2-factor-lbl">{{ m.lbl }}</span>
              <div class="mc2-bar-track">
                <div class="mc2-bar-zero"></div>
                <div :class="['mc2-bar-fill', m.val >= 0 ? 'pos' : 'neg']"
                     :style="m.val >= 0
                       ? { left: '50%', width: Math.min(50, Math.abs(m.val) / 2) + '%' }
                       : { right: '50%', width: Math.min(50, Math.abs(m.val) / 2) + '%' }"></div>
              </div>
              <span :class="['mc2-factor-val', 'ft-mono', m.val > 0 ? 'pos' : (m.val < 0 ? 'neg' : '')]">
                {{ m.val > 0 ? '+' : '' }}{{ m.val }}
              </span>
            </div>
          </div>

          <div class="mc2-alloc">
            <span class="mc2-alloc-k">主线配置</span>
            <span class="mc2-alloc-v">{{ rawData.playbook }}</span>
          </div>

          <div v-if="rawData.signals && rawData.signals.length && boxH >= 245" class="mc2-probes">
            <div v-for="sg in rawData.signals" :key="sg.secid" class="mc2-probe" @click="$emit('pick-symbol', sg)">
              <span class="mc2-probe-nm">{{ sg.name.replace('COMEX', '').replace('布伦特', '布油') }}</span>
              <span class="mc2-probe-v ft-mono" :style="{ color: sg.r20 >= 0 ? 'var(--up)' : 'var(--down)' }">
                {{ sg.r20 >= 0 ? '+' : '' }}{{ sg.r20 }}%
              </span>
            </div>
          </div>
        </template>
      </div>

      <div v-else-if="type === 'market_breadth'" class="qw-wrap" style="padding:6px 8px;gap:6px">
        <div class="mb-top">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
            <span class="fin-stat-txt" :style="{ color: breadthStats.tempColor }">{{ breadthStats.temp }}</span>
            <span class="ft-mono" style="font-size:11px;font-weight:700">
              <span style="color:var(--up)">涨 {{ breadthStats.up }}</span>
              <span class="hint"> / </span>
              <span style="color:var(--down)">跌 {{ breadthStats.down }}</span>
              <span class="hint"> · 均幅 </span>
              <span :style="{ color: breadthStats.avgPct >= 0 ? 'var(--up)' : 'var(--down)' }">{{ fmtPctTxt(breadthStats.avgPct) }}</span>
            </span>
          </div>
          <div class="ft-breadth-bar" style="height:6px;margin-top:5px">
            <div :style="{ width: breadthStats.upPct + '%', background: 'var(--up)' }"></div>
            <div :style="{ width: (100 - breadthStats.upPct) + '%', background: 'var(--down)' }"></div>
          </div>
          <div class="qw-kpi-strip" style="margin-top:4px;padding:0;border:0">
            <div class="qw-kpi-mini"><span class="hint">上涨占比</span><b class="ft-mono">{{ breadthStats.upPct }}%</b></div>
            <div class="qw-kpi-mini"><span class="hint">净流入板块</span><b class="ft-mono">{{ breadthStats.inflowUp }}/{{ breadthStats.total }}</b></div>
            <div class="qw-kpi-mini"><span class="hint">首尾离散</span><b class="ft-mono">{{ breadthStats.dispersion }}%</b></div>
          </div>
        </div>
        <div class="qw-chart-stage" style="padding:0">
          <o2-echarts v-if="computedOption" ref="chartRef" :option="computedOption" :theme="theme" height="100%" />
          <div v-else class="hint" style="display:grid;place-items:center;flex:1;font-size:11.5px">等待板块数据…</div>
        </div>
      </div>

      <div v-else-if="type === 'commodity_dashboard'" class="qw-scroll" style="gap:6px;padding:6px 8px">
        <div v-if="!commodityTiles.length" class="hint" style="padding:18px;text-align:center">加载中…</div>
        <div v-else class="cd-grid">
          <div v-for="it in commodityTiles" :key="it.secid" class="cd-tile"
               :class="(it.pct || 0) >= 1.5 ? 'hot' : ((it.pct || 0) <= -1.5 ? 'cold' : '')"
               @click="$emit('pick-symbol', it)">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:4px">
              <span style="font-size:11px;font-weight:600;color:var(--foreground);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">{{ it.name }}</span>
              <span class="hint" style="font-size:9.5px;flex:none">{{ it.grp }}</span>
            </div>
            <div style="display:flex;align-items:baseline;justify-content:space-between;gap:4px;margin-top:2px">
              <b class="ft-mono" style="font-size:12.5px;color:var(--foreground)">{{ fmtSmallPrice(it.price) }}</b>
              <span class="ft-mono" style="font-size:11px;font-weight:700" :style="{ color: (it.pct || 0) >= 0 ? 'var(--up)' : 'var(--down)' }">
                {{ fmtPctTxt(it.pct) }}
              </span>
            </div>
          </div>
        </div>
        <div v-if="chokepoints && chokepoints.length" class="mc-playbook" style="margin-top:auto">
          <span class="hint" style="font-size:10px">航道</span>
          <span class="ft-mono" style="font-size:10.5px;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
            {{ chokepoints.slice(0, 3).map(c => String(c.portname || '').replace(' Strait','').replace(' Canal','') + ' ' + (c.n_total || 0)).join(' · ') }}
          </span>
        </div>
      </div>

      <div v-else-if="type === 'rate_spread_watch'" class="qw-scroll" style="gap:7px;padding:7px 8px">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
          <span :class="['fin-stat-txt', rateSpreadMetrics.curveCls]">{{ rateSpreadMetrics.curveState }}</span>
          <button type="button" class="ft-chip" @click="$emit('ask-ai', L('Analyze equity/bond transmission given UST 10Y-2Y spread ' + (rateSpreadMetrics.s10_2 ?? '-') + 'bp, 10Y ' + (rateSpreadMetrics.r10 ?? '-') + '%, CNH and DXY.', '请结合当前美债10Y-2Y利差 ' + (rateSpreadMetrics.s10_2 ?? '-') + 'bp、10Y ' + (rateSpreadMetrics.r10 ?? '-') + '% 及离岸人民币与美元指数走势，分析利率与汇率对股债资产的传导影响'))">{{ L('Analyze', '研判') }}</button>
        </div>
        <div class="rs-grid">
          <div class="rs-card">
            <span class="hint">美债 10Y-2Y</span>
            <b class="ft-mono" :style="{ color: rateSpreadMetrics.s10_2 != null && rateSpreadMetrics.s10_2 < 0 ? 'var(--down)' : 'var(--up)' }">
              {{ rateSpreadMetrics.s10_2 != null ? ((rateSpreadMetrics.s10_2 >= 0 ? '+' : '') + rateSpreadMetrics.s10_2 + ' bp') : '-' }}
            </b>
          </div>
          <div class="rs-card">
            <span class="hint">美债 10Y-3M</span>
            <b class="ft-mono" :style="{ color: rateSpreadMetrics.s10_3m != null && rateSpreadMetrics.s10_3m < 0 ? 'var(--down)' : 'var(--up)' }">
              {{ rateSpreadMetrics.s10_3m != null ? ((rateSpreadMetrics.s10_3m >= 0 ? '+' : '') + rateSpreadMetrics.s10_3m + ' bp') : '-' }}
            </b>
          </div>
          <div class="rs-card">
            <span class="hint">US 10Y</span>
            <b class="ft-mono">{{ rateSpreadMetrics.r10 != null ? (rateSpreadMetrics.r10.toFixed(2) + '%') : '-' }}</b>
          </div>
          <div class="rs-card">
            <span class="hint">US 2Y</span>
            <b class="ft-mono">{{ rateSpreadMetrics.r2 != null ? (rateSpreadMetrics.r2.toFixed(2) + '%') : '-' }}</b>
          </div>
        </div>
        <div v-if="rateSpreadMetrics.fxItems.length || rateSpreadMetrics.bondItems.length" style="display:flex;flex-direction:column;gap:3px">
          <div v-for="it in [...rateSpreadMetrics.fxItems, ...rateSpreadMetrics.bondItems]" :key="it.secid"
               class="rs-row" @click="$emit('pick-symbol', it)">
            <span style="font-weight:600;color:var(--foreground);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">{{ it.name }}</span>
            <span class="ft-mono">{{ fmtSmallPrice(it.price) }}</span>
            <span class="ft-mono" style="font-weight:700;text-align:right" :style="{ color: (it.pct || 0) >= 0 ? 'var(--up)' : 'var(--down)' }">{{ fmtPctTxt(it.pct) }}</span>
          </div>
        </div>
      </div>

      <div v-else-if="type === 'intel_catalyst'" class="qw-wrap">
        <div class="qw-ctrl">
          <div class="qw-pills">
            <button v-for="cf in [{id:'all',l:'全部'},{id:'high',l:'高冲击'},{id:'bullish',l:'利多'},{id:'bearish',l:'利空'}]" :key="cf.id" type="button"
                    :class="['ft-chip', catalystFilter === cf.id ? 'on' : '']"
                    @click="catalystFilter = cf.id; emitConfig({ catalystFilter: cf.id })">{{ cf.l }}</button>
          </div>
          <span class="ft-mono" style="margin-left:auto;font-size:10.5px">
            <b style="color:var(--up)">多 {{ catalystData.bull }}</b> · <b style="color:var(--down)">空 {{ catalystData.bear }}</b>
          </span>
          <div class="ft-breadth-bar" style="width:100%;height:4px">
            <div :style="{ width: catalystData.bullPct + '%', background: 'var(--up)' }"></div>
            <div :style="{ width: (100 - catalystData.bullPct) + '%', background: 'var(--down)' }"></div>
          </div>
        </div>
        <div class="qw-scroll" style="gap:4px;padding:5px 7px">
          <div v-if="!catalystData.rows.length" class="hint" style="padding:18px;text-align:center">{{ L('No catalyst wires yet', '暂无催化快讯') }}</div>
          <div v-for="it in catalystData.rows" :key="it.id" class="ic-row">
            <span style="width:3px;height:14px;border-radius:1.5px;flex:none"
                  :style="{ background: it.sentiment === 'bullish' ? 'var(--up)' : (it.sentiment === 'bearish' ? 'var(--down)' : 'var(--border)') }"></span>
            <span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--foreground)" :title="newsTitle(it)">
              {{ newsTitle(it) }}
            </span>
            <button type="button" class="ft-chip" style="flex:none"
                    @click.stop="$emit('ask-ai', L('As an event-driven analyst, analyze the supply-chain and asset impact of this catalyst: ', '请作为事件驱动分析师，推演该催化事件对相关产业链与资产的影响：') + newsTitle(it))">{{ L('Analyze', '推演') }}</button>
          </div>
        </div>
      </div>

      <div v-else-if="type === 'style_factor' && styleView === 'rank'" class="sf-board">
        <div v-if="!styleRankBoard.rows.length" class="hint" style="display:flex;align-items:center;justify-content:center;flex:1;font-size:12px">
          {{ loading ? L('Loading…', '加载中…') : L('No style rotation data', '暂无风格轮动数据') }}
        </div>
        <template v-else>
          <div class="sf-table-head">
            <span class="sf-col-name">风格</span>
            <span v-if="boxW >= 340" class="sf-col-bar">20D 相对动量</span>
            <span class="sf-col-num">5D</span>
            <span class="sf-col-num">20D</span>
            <span v-if="boxW >= 290" class="sf-col-num">60D</span>
          </div>
          <div class="sf-rows">
            <div v-for="row in styleRankBoard.rows" :key="row.style" class="sf-row" @click="$emit('pick-symbol', row)">
              <div class="sf-col-name">
                <span :class="['sf-dot', row.cueCls]"></span>
                <span class="sf-style-name" :title="row.name || row.style">{{ row.style }}</span>
              </div>
              <div v-if="boxW >= 340" class="sf-col-bar">
                <div class="sf-div-track">
                  <span class="sf-div-zero"></span>
                  <span v-if="row.r20 >= 0" class="sf-div-fill pos" :style="{ width: (row.barPct / 2) + '%' }"></span>
                  <span v-else class="sf-div-fill neg" :style="{ width: (row.barPct / 2) + '%' }"></span>
                </div>
              </div>
              <span class="sf-col-num ft-mono" :style="{ color: row.r5 >= 0 ? 'var(--up)' : 'var(--down)' }">{{ fmtPctTxt(row.r5) }}</span>
              <span class="sf-col-num ft-mono strong" :style="{ color: row.r20 >= 0 ? 'var(--up)' : 'var(--down)' }">{{ fmtPctTxt(row.r20) }}</span>
              <span v-if="boxW >= 290" class="sf-col-num ft-mono muted-val" :style="{ color: row.r60 >= 0 ? 'var(--up)' : 'var(--down)' }">{{ fmtPctTxt(row.r60) }}</span>
            </div>
          </div>
        </template>
      </div>

      <div v-else-if="type === 'pro_kline'" class="qw-chart-stage qw-superchart-stage" style="padding:0;height:100%;min-height:0">
        <super-chart
          :instance-id="'widget_' + (widgetId || (config && config.customWidgetId) || 'prokline')"
          embedded
          :initial-secid="(config && config.secid) || secid"
          :initial-symbol="(rawData && rawData.symbol) || (config && config.symbol) || secid"
          :initial-name="(rawData && rawData.name) || secidName || (config && config.secidName) || ''"
          :initial-interval="(config && config.interval) || interval"
          :initial-adj="(config && config.adj) || 'qfq'"
          :initial-indicators="proKlineInitialIndicators"
          @snapshot="onAutoSnapshot" />
      </div>

      <div v-else class="qw-chart-stage" :style="isCustomLightweight ? { padding: 0 } : undefined">
        <lightweight-live-chart v-if="isCustomLightweight" ref="chartRef"
                                :spec="computedOption"
                                :theme="theme"
                                :widget-id="(config && config.customWidgetId) || ''"
                                :want-snapshot="type === 'custom_echarts' && !!(customRecord && (!customRecord.thumbnail || String(customRecord.thumbnail).startsWith('data:image/svg+xml')))"
                                @snapshot="onAutoSnapshot" />
        <o2-echarts v-else-if="computedOption" ref="chartRef"
                    :option="computedOption" :theme="theme" height="100%"
                    :in-card="type === 'custom_echarts'"
                    :responsive="type !== 'custom_echarts' || (config && config.fitMode) !== 'raw'"
                    :want-snapshot="type === 'custom_echarts' ? !!(customRecord && (!customRecord.thumbnail || String(customRecord.thumbnail).startsWith('data:image/svg+xml'))) : !liveWidgetThumbStore[type]"
                    @snapshot="onAutoSnapshot"
                    @chart-click="onChartClick" />
        <div v-else-if="loading" class="o2-skel-chart-inline" aria-hidden="true">
          <div class="o2-skel-bars">
            <span v-for="(h, bi) in [30,46,38,58,52,70,62,80,66,54,74,84]" :key="'qws-' + bi"
                  class="o2-skel" :style="{ height: h + '%' }"></span>
          </div>
          <span class="o2-skel" style="width:100%;height:8px"></span>
        </div>
        <div v-else class="hint" style="display:flex;align-items:center;justify-content:center;flex:1;font-size:12px">
          {{ rawData && rawData.error ? rawData.error : '暂无数据' }}
        </div>
      </div>
    </div>
  `,
}

// ============== 通用卡片配置与叠层自定义抽屉（任意已添加卡片随时点 ⚙ 实时修改） ==============
export const WidgetConfigDrawer = {
  components: { 'symbol-picker': SymbolPicker },
  props: {
    open: { type: Boolean, default: false },
    widget: { type: Object, default: null },
    scope: { type: String, default: 'dashboard' },
    watchlist: { type: Array, default: () => [] },
  },
  emits: ['update:open', 'patch-widget', 'save-as-custom', 'toggle-watchlist', 'refresh-custom-widgets', 'ask-ai-build'],
  setup(props, { emit }) {
    const newRedPrice = ref('')
    const newRedLabel = ref('预警线')
    const newRedColor = ref('#f43f5e')
    const jsonDraft = ref('')
    const jsonErr = ref('')
    const codeDraft = ref('')
    const paramsDraft = ref('{}')
    const refreshPolicyDraft = ref('daily')
    const liveErr = ref('')
    const liveRunning = ref(false)
    const liveTemplates = ref([])
    let sdkLoaded = false

    const w = computed(() => props.widget || null)
    const cfg = computed(() => (w.value && w.value.config) || {})

    async function ensureLiveSdk() {
      if (sdkLoaded) return
      sdkLoaded = true
      try {
        const res = await fetch('/api/widgets/sdk').then((r) => r.json())
        if (res && res.ok && Array.isArray(res.templates)) {
          liveTemplates.value = res.templates
        }
      } catch (e) { /* ignore */ }
    }

    watch(() => [props.open, w.value && w.value.id], () => {
      jsonErr.value = ''
      liveErr.value = ''
      if (w.value && w.value.type === 'custom_echarts') {
        ensureLiveSdk()
        try {
          jsonDraft.value = JSON.stringify((cfg.value && cfg.value.option) || {}, null, 2)
        } catch (e) {
          jsonDraft.value = '{}'
        }
        codeDraft.value = String((cfg.value && cfg.value.code) || '')
        refreshPolicyDraft.value = String((cfg.value && cfg.value.refreshPolicy) || (codeDraft.value ? 'daily' : 'manual'))
        try {
          paramsDraft.value = JSON.stringify((cfg.value && cfg.value.params) || {}, null, 2)
        } catch (e) {
          paramsDraft.value = '{}'
        }
      }
    })

    function patchTitle(val) {
      if (!w.value) return
      emit('patch-widget', { title: val })
    }

    function patchCfg(p) {
      if (!w.value) return
      emit('patch-widget', { config: { ...cfg.value, ...p } })
    }

    const overlays = computed(() => ({
      ...DEFAULT_KLINE_OVERLAYS,
      ...(cfg.value.overlays || {}),
      boll: cfg.value.overlays && cfg.value.overlays.boll !== undefined
        ? !!cfg.value.overlays.boll
        : cfg.value.showBoll !== false,
    }))

    function toggleOverlay(key) {
      const next = { ...overlays.value, [key]: !overlays.value[key] }
      patchCfg({ overlays: next, showBoll: next.boll })
    }

    const redlines = computed(() => normalizeRedlines(cfg.value))

    function addRedline() {
      const p = Number(newRedPrice.value)
      if (!Number.isFinite(p) || String(newRedPrice.value).trim() === '') {
        message.warning('请输入有效价格数值')
        return
      }
      const next = [...redlines.value, { price: p, label: (newRedLabel.value || '预警线').trim(), color: newRedColor.value || '#f43f5e' }]
      patchCfg({ redlines: next, redline: '', redlineLabel: '' })
      newRedPrice.value = ''
    }

    function removeRedline(idx) {
      const prev = redlines.value.slice()
      if (idx < 0 || idx >= prev.length) return
      const removed = prev[idx]
      const next = prev.filter((_, i) => i !== idx)
      patchCfg({ redlines: next, redline: '', redlineLabel: '' })
      const label = clipUndoLabel((removed && (removed.label || removed.price)) || '红线')
      pushUndoToast({
        message: `红线「${label}」已被移除`,
        onUndo() {
          const cur = redlines.value.slice()
          cur.splice(Math.min(idx, cur.length), 0, removed)
          patchCfg({ redlines: cur, redline: '', redlineLabel: '' })
        },
      })
    }

    const customSymbols = computed(() => parseCustomSecidList(cfg.value.customSymbols || cfg.value.secids))
    function addCompareSym(it) {
      if (!it || !it.secid) return
      if (customSymbols.value.some((x) => x.secid === it.secid)) return
      if (customSymbols.value.length >= 6) {
        message.info('最多选择 6 只标的')
        return
      }
      const next = [...customSymbols.value, { secid: it.secid, name: it.name || it.symbol || it.secid }]
      patchCfg({ group: 'custom', customSymbols: next, secids: next.map((x) => x.secid).join(',') })
    }
    function removeCompareSym(sid) {
      if (customSymbols.value.length <= 2) {
        message.info('至少保留 2 只对比标的')
        return
      }
      const idx = customSymbols.value.findIndex((x) => x.secid === sid)
      if (idx < 0) return
      const removed = customSymbols.value[idx]
      const next = customSymbols.value.filter((x) => x.secid !== sid)
      patchCfg({ group: 'custom', customSymbols: next, secids: next.map((x) => x.secid).join(',') })
      pushUndoToast({
        message: `对比标的「${clipUndoLabel(removed.name || sid)}」已被移除`,
        onUndo() {
          const cur = customSymbols.value.slice()
          if (cur.some((x) => x.secid === removed.secid)) return
          cur.splice(Math.min(idx, cur.length), 0, removed)
          patchCfg({ group: 'custom', customSymbols: cur, secids: cur.map((x) => x.secid).join(',') })
        },
      })
    }

    const barcodeSymbols = computed(() => parseCustomSecidList(cfg.value.barcodeSymbols))
    function addBarcodeSym(it) {
      if (!it || !it.secid) return
      if (barcodeSymbols.value.some((x) => x.secid === it.secid)) return
      const next = [...barcodeSymbols.value, { secid: it.secid, name: it.name || it.symbol || it.secid }]
      patchCfg({ poolMode: 'custom', barcodeSymbols: next })
    }
    function removeBarcodeSym(sid) {
      const idx = barcodeSymbols.value.findIndex((x) => x.secid === sid)
      if (idx < 0) return
      const removed = barcodeSymbols.value[idx]
      const next = barcodeSymbols.value.filter((x) => x.secid !== sid)
      patchCfg({ poolMode: 'custom', barcodeSymbols: next })
      pushUndoToast({
        message: `标的「${clipUndoLabel(removed.name || sid)}」已被移除`,
        onUndo() {
          const cur = barcodeSymbols.value.slice()
          if (cur.some((x) => x.secid === removed.secid)) return
          cur.splice(Math.min(idx, cur.length), 0, removed)
          patchCfg({ poolMode: 'custom', barcodeSymbols: cur })
        },
      })
    }

    const extraPanelSymbols = computed(() => Array.isArray(cfg.value.extraSymbols) ? cfg.value.extraSymbols : [])
    function addPanelSym(it) {
      if (!it || !it.secid) return
      if (extraPanelSymbols.value.some((x) => x.secid === it.secid)) return
      const next = [...extraPanelSymbols.value, { secid: it.secid, symbol: it.symbol || it.secid, name: it.name || it.symbol || it.secid }]
      patchCfg({ extraSymbols: next })
    }
    function removePanelSym(sid) {
      const idx = extraPanelSymbols.value.findIndex((x) => x.secid === sid)
      if (idx < 0) return
      const removed = extraPanelSymbols.value[idx]
      patchCfg({ extraSymbols: extraPanelSymbols.value.filter((x) => x.secid !== sid) })
      pushUndoToast({
        message: `面板标的「${clipUndoLabel(removed.name || removed.symbol || sid)}」已被移除`,
        onUndo() {
          const cur = extraPanelSymbols.value.slice()
          if (cur.some((x) => x.secid === removed.secid)) return
          cur.splice(Math.min(idx, cur.length), 0, removed)
          patchCfg({ extraSymbols: cur })
        },
      })
    }

    function applyJsonOption() {
      try {
        const parsed = JSON.parse(jsonDraft.value || '{}')
        if (!parsed || typeof parsed !== 'object') throw new Error('必须为 JSON 对象')
        jsonErr.value = ''
        patchCfg({ option: parsed })
        message.success('已应用图表配置')
      } catch (e) {
        jsonErr.value = 'JSON 语法错误：' + e.message
      }
    }

    function pickLiveTemplate(tplId) {
      const tpl = (liveTemplates.value || []).find((x) => x.id === tplId)
      if (!tpl) return
      codeDraft.value = tpl.code || ''
      refreshPolicyDraft.value = tpl.refreshPolicy || 'daily'
      try {
        paramsDraft.value = JSON.stringify(tpl.params || {}, null, 2)
      } catch (e) {
        paramsDraft.value = '{}'
      }
      liveErr.value = ''
    }

    async function runAndSaveLiveCode() {
      const code = String(codeDraft.value || '').trim()
      if (!code) {
        liveErr.value = '请先输入 def build(ctx, params): 计算代码，或从上方选择一个模板'
        return
      }
      let parsedParams = {}
      try {
        parsedParams = JSON.parse(paramsDraft.value || '{}')
        if (!parsedParams || typeof parsedParams !== 'object' || Array.isArray(parsedParams)) {
          throw new Error('参数必须是 JSON 对象')
        }
      } catch (e) {
        liveErr.value = '参数 JSON 错误：' + e.message
        return
      }
      liveRunning.value = true
      liveErr.value = ''
      try {
        const res = await fetch('/api/widgets/run', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id: (cfg.value && cfg.value.customWidgetId) || '',
            code,
            params: parsedParams,
            refreshPolicy: refreshPolicyDraft.value,
            persistSpec: true,
          }),
        }).then((r) => r.json())
        if (res && res.ok && res.option) {
          patchCfg({
            code,
            params: parsedParams,
            refreshPolicy: refreshPolicyDraft.value,
            option: res.option,
            lastRunAt: res.lastRunAt || Math.floor(Date.now() / 1000),
            lastError: '',
          })
          try { jsonDraft.value = JSON.stringify(res.option, null, 2) } catch (e) { /* ignore */ }
          emit('refresh-custom-widgets')
          message.success(`活数据计算成功并已更新图表（${res.elapsedMs || 0}ms）`)
        } else {
          liveErr.value = (res && res.error) || '脚本执行失败'
        }
      } catch (e) {
        liveErr.value = '请求失败：' + String(e)
      } finally {
        liveRunning.value = false
      }
    }

    const showStaticJson = ref(false)
    const lastActivePolicy = ref('15m')
    const AUTO_POLICY_OPTS = REFRESH_POLICY_OPTS.filter((x) => x.id !== 'manual')

    watch(refreshPolicyDraft, (v) => {
      if (v && v !== 'manual') lastActivePolicy.value = v
    }, { immediate: true })

    function onToggleAutoRefresh(checked) {
      const next = checked ? (lastActivePolicy.value || '15m') : 'manual'
      refreshPolicyDraft.value = next
      patchCfg({ refreshPolicy: next })
    }

    function onPolicySelectChange(ev) {
      const val = String((ev && ev.target && ev.target.value) || 'manual')
      refreshPolicyDraft.value = val
      patchCfg({ refreshPolicy: val })
    }

    function askAiModifyCustom() {
      if (!w.value) return
      const cid = (cfg.value && cfg.value.customWidgetId) || ''
      const title = w.value.title || L('this widget', '该图表模块')
      const refTag = cid ? `(widget_id: ${cid})` : ''
      emit('update:open', false)
      emit('ask-ai-build', L(`Modify widget "${title}" in-place ${refTag}: `, `请原地改造模块「${title}」${refTag}：`))
    }

    return {
      w, cfg, overlays, redlines, newRedPrice, newRedLabel, newRedColor,
      customSymbols, barcodeSymbols, extraPanelSymbols, jsonDraft, jsonErr,
      codeDraft, paramsDraft, refreshPolicyDraft, liveErr, liveRunning, liveTemplates,
      showStaticJson, AUTO_POLICY_OPTS,
      REFRESH_POLICY_OPTS, L,
      REBASED_GROUPS, FORMULA_PRESETS, FACTOR_PACKS, CORR_GROUPS,
      patchTitle, patchCfg, toggleOverlay, addRedline, removeRedline,
      addCompareSym, removeCompareSym, addBarcodeSym, removeBarcodeSym,
      addPanelSym, removePanelSym, applyJsonOption, pickLiveTemplate, runAndSaveLiveCode,
      onToggleAutoRefresh, onPolicySelectChange, askAiModifyCustom,
      PLAY_SVG, SPARKLE_SVG, REFRESH_SVG,
    }
  },
  template: `
    <aui-drawer :open="open" :width="380" placement="right"
              :title="w ? (w.title || w.type) : '模块设置'"
              @close="$emit('update:open', false)">
      <div v-if="w" class="wcd-body">
        <div class="wcd-sec">
          <div class="wcd-sec-title">基础</div>
          <div class="wcd-row">
            <span class="hint">标题</span>
            <a-input :value="w.title" size="small" @update:value="patchTitle" placeholder="模块标题" />
          </div>
        </div>

        <template v-if="w.type === 'pro_kline'">
          <div class="wcd-sec">
            <div class="wcd-sec-title">标的与周期</div>
            <div class="wcd-row">
              <span class="hint">标的</span>
              <symbol-picker :model-value="cfg.secid || '0.399300'" :label="cfg.secidName || ''" :watchlist="watchlist"
                             @pick="(it) => patchCfg({ secid: it.secid, secidName: it.name || it.symbol || it.secid })"
                             @toggle-watchlist="(s) => $emit('toggle-watchlist', s)" />
            </div>
            <div class="wcd-row">
              <span class="hint">周期</span>
              <div class="o2-text-tabs">
                <button v-for="iv in ['1d','1w','1M']" :key="iv" type="button"
                        :class="['o2-text-tab', (cfg.interval || '1d') === iv ? 'on' : '']"
                        @click="patchCfg({ interval: iv })">{{ iv.toUpperCase() }}</button>
              </div>
            </div>
            <div class="wcd-row">
              <span class="hint">K线数</span>
              <div class="o2-text-tabs">
                <button v-for="n in [60, 120, 180, 240]" :key="n" type="button"
                        :class="['o2-text-tab', (Number(cfg.limit) || 120) === n ? 'on' : '']"
                        @click="patchCfg({ limit: n })">{{ n }}</button>
              </div>
            </div>
          </div>

          <div class="wcd-sec">
            <div class="wcd-sec-title">主图叠加</div>
            <div class="wcd-ind-grid">
              <button v-for="it in [{k:'ma5',l:'MA5'},{k:'ma10',l:'MA10'},{k:'ma20',l:'MA20'},{k:'ma60',l:'MA60'},{k:'ema12',l:'EMA12'},{k:'ema26',l:'EMA26'},{k:'boll',l:'BOLL'}]"
                      :key="it.k" type="button" :class="['wcd-ind-btn', overlays[it.k] ? 'on' : '']"
                      @click="toggleOverlay(it.k)">{{ it.l }}</button>
            </div>
          </div>

          <div class="wcd-sec">
            <div class="wcd-sec-title">副图窗格</div>
            <div class="wcd-ind-grid cols-3">
              <button v-for="it in [{k:'vol',l:'VOL'},{k:'macd',l:'MACD'},{k:'rsi',l:'RSI14'}]"
                      :key="it.k" type="button" :class="['wcd-ind-btn', overlays[it.k] ? 'on' : '']"
                      @click="toggleOverlay(it.k)">{{ it.l }}</button>
            </div>
          </div>

          <div class="wcd-sec">
            <div class="wcd-sec-title">价格参考线</div>
            <div class="wcd-rl-form">
              <a-input v-model:value="newRedPrice" size="small" type="number" placeholder="价位" style="width:82px" />
              <a-input v-model:value="newRedLabel" size="small" placeholder="标签" style="flex:1" />
              <label class="wcd-color-dot" :style="{ background: newRedColor }" title="线条颜色">
                <input v-model="newRedColor" type="color" />
              </label>
              <button type="button" class="wcd-add-btn" title="添加水平线" @click="addRedline">+</button>
            </div>
            <div v-if="redlines.length" class="wcd-rl-list">
              <div v-for="(rl, idx) in redlines" :key="idx" class="wcd-rl-item">
                <span class="wcd-rl-swatch" :style="{ background: rl.color }"></span>
                <span class="ft-mono" style="font-weight:600;font-size:12px">{{ rl.price }}</span>
                <span class="hint" style="flex:1;font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">{{ rl.label }}</span>
                <button type="button" class="ft-ico-btn danger" @click="removeRedline(idx)">×</button>
              </div>
            </div>
          </div>
        </template>

        <template v-else-if="w.type === 'watchlist_slot' || w.type === 'kline_main'">
          <div class="wcd-sec">
            <div class="wcd-sec-title">标的与周期</div>
            <div class="wcd-row">
              <span class="hint">锁定标的</span>
              <symbol-picker :model-value="cfg.secid || ''" :label="cfg.secidName || ''" :watchlist="watchlist"
                             placeholder="跟随当前选中标的"
                             @pick="(it) => patchCfg({ secid: it.secid, symbol: it.symbol || it.secid, secidName: it.name || it.symbol || it.secid })"
                             @toggle-watchlist="(s) => $emit('toggle-watchlist', s)" />
            </div>
            <div class="wcd-row">
              <span class="hint">周期</span>
              <div class="o2-text-tabs">
                <button v-for="iv in ['1d','1w','1M']" :key="iv" type="button"
                        :class="['o2-text-tab', (cfg.interval || '1d') === iv ? 'on' : '']"
                        @click="patchCfg({ interval: iv })">{{ iv.toUpperCase() }}</button>
              </div>
            </div>
          </div>
          <div class="wcd-sec">
            <div class="wcd-sec-title">叠加与事件</div>
            <div class="wcd-ind-grid">
              <button type="button" :class="['wcd-ind-btn', cfg.showMa !== false ? 'on' : '']" @click="patchCfg({ showMa: cfg.showMa === false })">MA5/20</button>
              <button type="button" :class="['wcd-ind-btn', !!cfg.showBoll ? 'on' : '']" @click="patchCfg({ showBoll: !cfg.showBoll })">BOLL</button>
              <button type="button" :class="['wcd-ind-btn', cfg.showVol !== false ? 'on' : '']" @click="patchCfg({ showVol: cfg.showVol === false })">量能</button>
              <button type="button" :class="['wcd-ind-btn', cfg.showMarkers !== false ? 'on' : '']" @click="patchCfg({ showMarkers: cfg.showMarkers === false })">事件</button>
            </div>
          </div>
          <div class="wcd-sec">
            <div class="wcd-sec-title">价格参考线</div>
            <div class="wcd-rl-form">
              <a-input v-model:value="newRedPrice" size="small" type="number" placeholder="价位" style="width:82px" />
              <a-input v-model:value="newRedLabel" size="small" placeholder="标签" style="flex:1" />
              <label class="wcd-color-dot" :style="{ background: newRedColor }" title="线条颜色">
                <input v-model="newRedColor" type="color" />
              </label>
              <button type="button" class="wcd-add-btn" title="添加水平线" @click="addRedline">+</button>
            </div>
            <div v-if="redlines.length" class="wcd-rl-list">
              <div v-for="(rl, idx) in redlines" :key="idx" class="wcd-rl-item">
                <span class="wcd-rl-swatch" :style="{ background: rl.color }"></span>
                <span class="ft-mono" style="font-weight:600;font-size:12px">{{ rl.price }}</span>
                <span class="hint" style="flex:1;font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">{{ rl.label }}</span>
                <button type="button" class="ft-ico-btn danger" @click="removeRedline(idx)">×</button>
              </div>
            </div>
          </div>
        </template>

        <template v-else-if="w.type === 'rebased_compare'">
          <div class="wcd-sec">
            <div class="wcd-sec-title">对比标的与窗口</div>
            <div class="wcd-row">
              <span class="hint">预设组</span>
              <select :value="cfg.group || 'cn_bluechip'" class="wcd-sel"
                      @change="(e) => patchCfg({ group: e.target.value, secids: e.target.value === 'custom' ? customSymbols.map(x => x.secid).join(',') : '' })">
                <option v-for="g in REBASED_GROUPS" :key="g.id" :value="g.id">{{ g.label }}</option>
                <option value="custom">自定义组合</option>
              </select>
            </div>
            <div class="wcd-row">
              <span class="hint">添加标的</span>
              <symbol-picker mode="add" :watchlist="watchlist" placeholder="搜索标的…"
                             @pick="addCompareSym" @toggle-watchlist="(s) => $emit('toggle-watchlist', s)" />
            </div>
            <div v-if="customSymbols.length" class="sp-tags">
              <span v-for="it in customSymbols" :key="it.secid" class="sp-tag">
                <span>{{ it.name }}</span>
                <button type="button" @click="removeCompareSym(it.secid)">×</button>
              </span>
            </div>
            <div class="wcd-row">
              <span class="hint">窗口</span>
              <div class="o2-text-tabs">
                <button v-for="d in [30, 60, 90, 180, 250]" :key="d" type="button"
                        :class="['o2-text-tab', (Number(cfg.rebasedLimit) || 90) === d ? 'on' : '']"
                        @click="patchCfg({ rebasedLimit: d })">{{ d }}D</button>
              </div>
            </div>
          </div>
          <div class="wcd-sec">
            <div class="wcd-sec-title">样式选项</div>
            <div class="wcd-ind-grid cols-3">
              <button type="button" :class="['wcd-ind-btn', cfg.smooth !== false ? 'on' : '']" @click="patchCfg({ smooth: cfg.smooth === false })">平滑曲线</button>
              <button type="button" :class="['wcd-ind-btn', cfg.zeroLine !== false ? 'on' : '']" @click="patchCfg({ zeroLine: cfg.zeroLine === false })">零轴</button>
              <button type="button" :class="['wcd-ind-btn', !!cfg.areaFill ? 'on' : '']" @click="patchCfg({ areaFill: !cfg.areaFill })">面积填充</button>
            </div>
          </div>
        </template>

        <template v-else-if="w.type === 'ust_spread_dual'">
          <div class="wcd-sec">
            <div class="wcd-sec-title">{{ L('Range', '时间区间') }}</div>
            <div class="wcd-row">
              <span class="hint">{{ L('Window', '窗口') }}</span>
              <div class="o2-text-tabs">
                <button v-for="rg in ['6m','1y','2y','5y']" :key="rg" type="button"
                        :class="['o2-text-tab', (cfg.range || '2y') === rg ? 'on' : '']"
                        @click="patchCfg({ range: rg })">{{ rg.toUpperCase() }}</button>
              </div>
            </div>
          </div>
          <div class="wcd-sec">
            <div class="wcd-sec-title">{{ L('Display', '显示项') }}</div>
            <div class="wcd-ind-grid">
              <button type="button" :class="['wcd-ind-btn', cfg.showY10 !== false ? 'on' : '']" @click="patchCfg({ showY10: cfg.showY10 === false })">{{ L('10Y Yield', '10Y收益率') }}</button>
              <button type="button" :class="['wcd-ind-btn', cfg.zeroLine !== false ? 'on' : '']" @click="patchCfg({ zeroLine: cfg.zeroLine === false })">{{ L('Zero Line', '零轴') }}</button>
              <button type="button" :class="['wcd-ind-btn', cfg.areaFill !== false ? 'on' : '']" @click="patchCfg({ areaFill: cfg.areaFill === false })">{{ L('Area Fill', '面积填充') }}</button>
            </div>
          </div>
        </template>

        <template v-else-if="w.type === 'formula_spread'">
          <div class="wcd-sec">
            <div class="wcd-sec-title">合成公式</div>
            <div class="wcd-row">
              <span class="hint">模式</span>
              <select :value="cfg.preset || 'gold_oil'" class="wcd-sel"
                      @change="(e) => patchCfg({ preset: e.target.value })">
                <option v-for="fp in FORMULA_PRESETS" :key="fp.id" :value="fp.id">{{ fp.label }}</option>
                <option value="custom">自定义双标的</option>
              </select>
            </div>
            <template v-if="cfg.preset === 'custom'">
              <div class="wcd-row">
                <span class="hint">标的 A</span>
                <symbol-picker :model-value="cfg.secid_a || '101.GC00Y'" :label="cfg.name_a || ''" :watchlist="watchlist"
                               @pick="(it) => patchCfg({ preset: 'custom', secid_a: it.secid, name_a: it.name || it.symbol })"
                               @toggle-watchlist="(s) => $emit('toggle-watchlist', s)" />
              </div>
              <div class="wcd-row">
                <span class="hint">运算</span>
                <div class="o2-text-tabs">
                  <button type="button" :class="['o2-text-tab', (cfg.op || 'ratio') === 'ratio' ? 'on' : '']" @click="patchCfg({ preset: 'custom', op: 'ratio' })">比值</button>
                  <button type="button" :class="['o2-text-tab', cfg.op === 'spread' ? 'on' : '']" @click="patchCfg({ preset: 'custom', op: 'spread' })">价差</button>
                </div>
              </div>
              <div class="wcd-row">
                <span class="hint">标的 B</span>
                <symbol-picker :model-value="cfg.secid_b || '112.B00Y'" :label="cfg.name_b || ''" :watchlist="watchlist"
                               @pick="(it) => patchCfg({ preset: 'custom', secid_b: it.secid, name_b: it.name || it.symbol })"
                               @toggle-watchlist="(s) => $emit('toggle-watchlist', s)" />
              </div>
            </template>
          </div>
          <div class="wcd-sec">
            <div class="wcd-sec-title">通道参考线</div>
            <div class="wcd-ind-grid">
              <button type="button" :class="['wcd-ind-btn', cfg.showMean !== false ? 'on' : '']" @click="patchCfg({ showMean: cfg.showMean === false })">均值</button>
              <button type="button" :class="['wcd-ind-btn', cfg.showSigma1 !== false ? 'on' : '']" @click="patchCfg({ showSigma1: cfg.showSigma1 === false })">±1σ</button>
              <button type="button" :class="['wcd-ind-btn', cfg.showSigma2 !== false ? 'on' : '']" @click="patchCfg({ showSigma2: cfg.showSigma2 === false })">±2σ</button>
              <button type="button" :class="['wcd-ind-btn', cfg.areaFill !== false ? 'on' : '']" @click="patchCfg({ areaFill: cfg.areaFill === false })">填充</button>
            </div>
          </div>
        </template>

        <template v-else-if="w.type === 'percentile_barcode'">
          <div class="wcd-sec">
            <div class="wcd-sec-title">标的池与排序</div>
            <div class="wcd-ind-grid cols-3">
              <button v-for="pm in [{id:'default',l:'全景资产'},{id:'watchlist',l:'自选标的'},{id:'custom',l:'自定义'}]" :key="pm.id"
                      type="button" :class="['wcd-ind-btn', (cfg.poolMode || 'default') === pm.id ? 'on' : '']"
                      @click="patchCfg({ poolMode: pm.id })">{{ pm.l }}</button>
            </div>
            <template v-if="cfg.poolMode === 'custom'">
              <div class="wcd-row">
                <span class="hint">添加标的</span>
                <symbol-picker mode="add" :watchlist="watchlist" placeholder="搜索标的…"
                               @pick="addBarcodeSym" @toggle-watchlist="(s) => $emit('toggle-watchlist', s)" />
              </div>
              <div v-if="barcodeSymbols.length" class="sp-tags">
                <span v-for="it in barcodeSymbols" :key="it.secid" class="sp-tag">
                  <span>{{ it.name }}</span>
                  <button type="button" @click="removeBarcodeSym(it.secid)">×</button>
                </span>
              </div>
            </template>
            <div class="wcd-row">
              <span class="hint">排序</span>
              <div class="o2-text-tabs">
                <button type="button" :class="['o2-text-tab', (cfg.sortOrder || 'desc') === 'desc' ? 'on' : '']" @click="patchCfg({ sortOrder: 'desc' })">分位降序</button>
                <button type="button" :class="['o2-text-tab', cfg.sortOrder === 'asc' ? 'on' : '']" @click="patchCfg({ sortOrder: 'asc' })">分位升序</button>
              </div>
            </div>
          </div>
        </template>

        <template v-else-if="w.type === 'event_study'">
          <div class="wcd-sec">
            <div class="wcd-sec-title">标的与因子</div>
            <div class="wcd-row">
              <span class="hint">标的</span>
              <symbol-picker :model-value="cfg.secid || '0.399300'" :label="cfg.secidName || ''" :watchlist="watchlist"
                             @pick="(it) => patchCfg({ secid: it.secid, secidName: it.name || it.symbol })"
                             @toggle-watchlist="(s) => $emit('toggle-watchlist', s)" />
            </div>
            <div class="wcd-ind-grid cols-2">
              <button v-for="pk in FACTOR_PACKS" :key="pk.id" type="button"
                      :class="['wcd-ind-btn', (cfg.factor_pack || 'oversold_reversal') === pk.id ? 'on' : '']"
                      @click="patchCfg({ factor_pack: pk.id })">{{ pk.label }}</button>
            </div>
          </div>
          <div class="wcd-sec">
            <div class="wcd-sec-title">辅助元素</div>
            <div class="wcd-ind-grid cols-3">
              <button type="button" :class="['wcd-ind-btn', cfg.showBand !== false ? 'on' : '']" @click="patchCfg({ showBand: cfg.showBand === false })">分位区间</button>
              <button type="button" :class="['wcd-ind-btn', cfg.showTriggerLine !== false ? 'on' : '']" @click="patchCfg({ showTriggerLine: cfg.showTriggerLine === false })">触发线</button>
              <button type="button" :class="['wcd-ind-btn', cfg.showZeroLine !== false ? 'on' : '']" @click="patchCfg({ showZeroLine: cfg.showZeroLine === false })">零轴</button>
            </div>
          </div>
        </template>

        <template v-else-if="w.type === 'analog_finder'">
          <div class="wcd-sec">
            <div class="wcd-sec-title">标的与样本</div>
            <div class="wcd-row">
              <span class="hint">标的</span>
              <symbol-picker :model-value="cfg.secid || '0.399300'" :label="cfg.secidName || ''" :watchlist="watchlist"
                             @pick="(it) => patchCfg({ secid: it.secid, secidName: it.name || it.symbol })"
                             @toggle-watchlist="(s) => $emit('toggle-watchlist', s)" />
            </div>
            <div class="wcd-row">
              <span class="hint">样本数</span>
              <div class="o2-text-tabs">
                <button v-for="n in [1, 2, 3]" :key="n" type="button" :class="['o2-text-tab', (Number(cfg.topN) || 3) === n ? 'on' : '']" @click="patchCfg({ topN: n })">Top {{ n }}</button>
              </div>
            </div>
            <div class="wcd-ind-grid cols-3">
              <button type="button" :class="['wcd-ind-btn', cfg.showAvg !== false ? 'on' : '']" @click="patchCfg({ showAvg: cfg.showAvg === false })">均值推演</button>
              <button type="button" :class="['wcd-ind-btn', cfg.showSamples !== false ? 'on' : '']" @click="patchCfg({ showSamples: cfg.showSamples === false })">单条样本</button>
              <button type="button" :class="['wcd-ind-btn', cfg.showDivider !== false ? 'on' : '']" @click="patchCfg({ showDivider: cfg.showDivider === false })">当前分界</button>
            </div>
          </div>
        </template>

        <template v-else-if="w.type === 'capital_flow'">
          <div class="wcd-sec">
            <div class="wcd-sec-title">筛选与条数</div>
            <div class="wcd-row">
              <span class="hint">数量</span>
              <div class="o2-text-tabs">
                <button v-for="n in [5, 7, 10]" :key="n" type="button" :class="['o2-text-tab', (Number(cfg.topN) || 7) === n ? 'on' : '']" @click="patchCfg({ topN: n })">Top {{ n }}</button>
              </div>
            </div>
            <div class="wcd-row">
              <span class="hint">方向</span>
              <div class="o2-text-tabs">
                <button v-for="m in [{id:'both',l:'双向'},{id:'in',l:'净流入'},{id:'out',l:'净流出'}]" :key="m.id"
                        type="button" :class="['o2-text-tab', (cfg.flowMode || 'both') === m.id ? 'on' : '']"
                        @click="patchCfg({ flowMode: m.id })">{{ m.l }}</button>
              </div>
            </div>
          </div>
        </template>

        <template v-else-if="w.type === 'divergence_radar'">
          <div class="wcd-sec">
            <div class="wcd-sec-title">预警灵敏度</div>
            <div class="wcd-ind-grid cols-3">
              <button v-for="sn in [{id:'conservative',l:'稳健 2.0σ'},{id:'standard',l:'标准 1.65σ'},{id:'sensitive',l:'敏感 1.35σ'}]" :key="sn.id"
                      type="button" :class="['wcd-ind-btn', (cfg.sensitivity || 'standard') === sn.id ? 'on' : '']"
                      @click="patchCfg({ sensitivity: sn.id })">{{ sn.l }}</button>
            </div>
          </div>
          <div class="wcd-sec">
            <div class="wcd-sec-title">默认筛选与显示</div>
            <div class="wcd-row">
              <span class="hint">默认视角</span>
              <div class="o2-text-tabs">
                <button v-for="df in [{id:'all',l:'全部'},{id:'struct',l:'结构'},{id:'intraday',l:'板块'},{id:'warn',l:'高危'}]" :key="df.id"
                        type="button" :class="['o2-text-tab', (cfg.defaultFilter || 'all') === df.id ? 'on' : '']"
                        @click="patchCfg({ defaultFilter: df.id })">{{ df.l }}</button>
              </div>
            </div>
            <div class="wcd-ind-grid cols-2">
              <button type="button" :class="['wcd-ind-btn', cfg.showMeter !== false ? 'on' : '']" @click="patchCfg({ showMeter: cfg.showMeter === false })">顶部风险温度计</button>
            </div>
          </div>
        </template>

        <template v-else-if="w.type === 'rotation_quadrant'">
          <div class="wcd-sec">
            <div class="wcd-sec-title">显示项</div>
            <div class="wcd-ind-grid cols-3">
              <button type="button" :class="['wcd-ind-btn', cfg.showLabels !== false ? 'on' : '']" @click="patchCfg({ showLabels: cfg.showLabels === false })">板块标签</button>
              <button type="button" :class="['wcd-ind-btn', cfg.hideOverlap !== false ? 'on' : '']" @click="patchCfg({ hideOverlap: cfg.hideOverlap === false })">防重叠</button>
              <button type="button" :class="['wcd-ind-btn', cfg.showAxes !== false ? 'on' : '']" @click="patchCfg({ showAxes: cfg.showAxes === false })">象限线</button>
            </div>
          </div>
        </template>

        <template v-else-if="w.type === 'live_wire'">
          <div class="wcd-sec">
            <div class="wcd-sec-title">快讯过滤</div>
            <div class="wcd-row">
              <span class="hint">语种</span>
              <div class="o2-text-tabs">
                <button v-for="lg in [{id:'all',l:L('All','全部')},{id:'zh',l:L('ZH','中')},{id:'en',l:L('EN','英')},{id:'ru',l:L('RU','俄')},{id:'ja',l:L('JA','日')}]" :key="lg.id"
                        type="button" :class="['o2-text-tab', (cfg.lang || 'all') === lg.id ? 'on' : '']"
                        @click="patchCfg({ lang: lg.id })">{{ lg.l }}</button>
              </div>
            </div>
            <div class="wcd-row">
              <span class="hint">情绪</span>
              <div class="o2-text-tabs">
                <button v-for="s in [{id:'all',l:'全部'},{id:'bullish',l:'利多'},{id:'bearish',l:'利空'}]" :key="s.id"
                        type="button" :class="['o2-text-tab', (cfg.sentiment || 'all') === s.id ? 'on' : '']"
                        @click="patchCfg({ sentiment: s.id })">{{ s.l }}</button>
              </div>
            </div>
            <div class="wcd-row">
              <span class="hint">条数</span>
              <div class="o2-text-tabs">
                <button v-for="n in [15, 24, 40, 60]" :key="n" type="button" :class="['o2-text-tab', (Number(cfg.limit) || 24) === n ? 'on' : '']" @click="patchCfg({ limit: n })">{{ n }}</button>
              </div>
            </div>
          </div>
        </template>

        <template v-else-if="w.type === 'watchlist' || w.type.startsWith('panel_') || w.type.startsWith('movers_')">
          <div class="wcd-sec">
            <div class="wcd-sec-title">列表列项</div>
            <div class="wcd-ind-grid cols-2">
              <button type="button" :class="['wcd-ind-btn', cfg.hideChg !== true ? 'on' : '']" @click="patchCfg({ hideChg: !cfg.hideChg })">涨跌额 / 成交额</button>
              <button v-if="!w.type.startsWith('movers_')" type="button" :class="['wcd-ind-btn', cfg.hideSpark !== true ? 'on' : '']" @click="patchCfg({ hideSpark: !cfg.hideSpark })">5日微图</button>
            </div>
          </div>
          <div v-if="w.type.startsWith('panel_')" class="wcd-sec">
            <div class="wcd-sec-title">追加标的</div>
            <symbol-picker mode="add" :watchlist="watchlist" placeholder="搜索标的…"
                           @pick="addPanelSym" @toggle-watchlist="(s) => $emit('toggle-watchlist', s)" />
            <div v-if="extraPanelSymbols.length" class="sp-tags" style="margin-top:6px">
              <span v-for="it in extraPanelSymbols" :key="it.secid" class="sp-tag">
                <span>{{ it.name }}</span>
                <button type="button" @click="removePanelSym(it.secid)">×</button>
              </span>
            </div>
          </div>
        </template>

        <template v-else-if="w.type === 'custom_echarts'">
          <div class="wcd-sec">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
              <span class="wcd-sec-title">活数据脚本</span>
              <div style="display:flex;align-items:center;gap:4px">
                <aui-tooltip title="用 AI 原地改造">
                  <button type="button" class="ft-icon-btn" style="width:24px;height:24px"
                          aria-label="用 AI 原地改造" @click="askAiModifyCustom">
                    <span style="display:inline-flex;width:13px;height:13px" v-html="SPARKLE_SVG"></span>
                  </button>
                </aui-tooltip>
                <aui-tooltip title="运行并更新">
                  <button type="button" class="ft-icon-btn on" style="width:24px;height:24px"
                          :disabled="liveRunning" aria-label="运行并更新" @click="runAndSaveLiveCode">
                    <span style="display:inline-flex;width:12px;height:12px"
                          :style="liveRunning ? 'animation:spin 1s linear infinite' : ''"
                          v-html="liveRunning ? REFRESH_SVG : PLAY_SVG"></span>
                  </button>
                </aui-tooltip>
              </div>
            </div>
            <div class="wcd-row">
              <span class="hint">自动更新</span>
              <div style="display:flex;align-items:center;justify-content:flex-start">
                <a-switch size="small" :checked="refreshPolicyDraft !== 'manual'" @change="onToggleAutoRefresh" />
              </div>
            </div>
            <div v-if="refreshPolicyDraft !== 'manual'" class="wcd-row">
              <span class="hint">刷新周期</span>
              <select class="wcd-sel" aria-label="刷新周期" :value="refreshPolicyDraft" @change="onPolicySelectChange">
                <option v-for="rp in AUTO_POLICY_OPTS" :key="rp.id" :value="rp.id">{{ rp.label }}</option>
              </select>
            </div>
            <div style="display:flex;flex-direction:column;gap:4px">
              <span class="hint" style="font-size:11px">计算脚本</span>
              <a-textarea v-model:value="codeDraft" :rows="8" class="ft-mono" style="font-size:11px;line-height:1.45"
                          placeholder="def build(ctx, params):&#10;    bars = ctx.market.kline('0.399300', limit=90)&#10;    return {'xAxis': ..., 'yAxis': ..., 'series': [...]}" />
            </div>
            <div style="display:flex;flex-direction:column;gap:4px">
              <span class="hint" style="font-size:11px">参数 (JSON)</span>
              <a-textarea v-model:value="paramsDraft" :rows="3" class="ft-mono" style="font-size:11px;line-height:1.45" />
            </div>
            <div v-if="liveErr" style="color:var(--down);font-size:11px;white-space:pre-wrap">{{ liveErr }}</div>
          </div>

          <div class="wcd-sec">
            <div class="wcd-row">
              <span class="hint">排版模式</span>
              <div class="o2-text-tabs">
                <button type="button" :class="['o2-text-tab', (cfg.fitMode || 'auto') !== 'raw' ? 'on' : '']" @click="patchCfg({ fitMode: 'auto' })">自适应</button>
                <button type="button" :class="['o2-text-tab', cfg.fitMode === 'raw' ? 'on' : '']" @click="patchCfg({ fitMode: 'raw' })">原始尺寸</button>
              </div>
            </div>
          </div>
          <div class="wcd-sec">
            <div style="display:flex;align-items:center;justify-content:space-between;cursor:pointer" @click="showStaticJson = !showStaticJson">
              <span class="wcd-sec-title">静态配置 JSON</span>
              <span class="hint" style="font-size:11px">{{ showStaticJson ? '收起' : '展开' }}</span>
            </div>
            <template v-if="showStaticJson">
              <a-textarea v-model:value="jsonDraft" :rows="6" class="ft-mono" style="font-size:11px" />
              <div v-if="jsonErr" style="color:var(--down);font-size:11px">{{ jsonErr }}</div>
              <div style="display:flex;justify-content:flex-end">
                <button type="button" class="wcd-ind-btn on" style="padding:0 12px" @click="applyJsonOption">应用</button>
              </div>
            </template>
          </div>
        </template>

        <template v-else-if="w.type === 'corr_matrix'">
          <div class="wcd-sec">
            <div class="wcd-sec-title">资产池与窗口</div>
            <div class="wcd-ind-grid cols-2">
              <button v-for="cg in CORR_GROUPS" :key="cg.id" type="button"
                      :class="['wcd-ind-btn', (cfg.corrGroup || 'macro_core') === cg.id ? 'on' : '']"
                      @click="patchCfg({ corrGroup: cg.id })">{{ cg.label }}</button>
            </div>
            <div class="wcd-row">
              <span class="hint">窗口</span>
              <div class="o2-text-tabs">
                <button v-for="d in [30, 60, 120]" :key="d" type="button"
                        :class="['o2-text-tab', (Number(cfg.corrLimit) || 60) === d ? 'on' : '']"
                        @click="patchCfg({ corrLimit: d })">{{ d }}D</button>
              </div>
            </div>
          </div>
        </template>

        <template v-else-if="w.type === 'risk_drawdown'">
          <div class="wcd-sec">
            <div class="wcd-sec-title">标的与窗口</div>
            <div class="wcd-row">
              <span class="hint">标的</span>
              <symbol-picker :model-value="cfg.secid || '0.399300'" :label="cfg.secidName || ''" :watchlist="watchlist"
                             @pick="(it) => patchCfg({ secid: it.secid, secidName: it.name || it.symbol })"
                             @toggle-watchlist="(s) => $emit('toggle-watchlist', s)" />
            </div>
            <div class="wcd-row">
              <span class="hint">窗口</span>
              <div class="o2-text-tabs">
                <button v-for="d in [120, 240, 360]" :key="d" type="button"
                        :class="['o2-text-tab', (Number(cfg.riskLimit) || 240) === d ? 'on' : '']"
                        @click="patchCfg({ riskLimit: d })">{{ d }}D</button>
              </div>
            </div>
          </div>
        </template>

        <template v-else-if="w.type === 'style_factor'">
          <div class="wcd-sec">
            <div class="wcd-sec-title">视图形态</div>
            <div class="wcd-ind-grid cols-3">
              <button type="button" :class="['wcd-ind-btn', (cfg.styleView || 'rank') === 'rank' ? 'on' : '']" @click="patchCfg({ styleView: 'rank' })">排行</button>
              <button type="button" :class="['wcd-ind-btn', cfg.styleView === 'bar' ? 'on' : '']" @click="patchCfg({ styleView: 'bar' })">柱图</button>
              <button type="button" :class="['wcd-ind-btn', cfg.styleView === 'radar' ? 'on' : '']" @click="patchCfg({ styleView: 'radar' })">雷达</button>
            </div>
          </div>
        </template>

        <template v-else-if="w.type === 'chokepoint_watch'">
          <div class="wcd-sec">
            <div class="wcd-sec-title">展示口径</div>
            <div class="wcd-ind-grid cols-2">
              <button type="button" :class="['wcd-ind-btn', (cfg.chokeMode || 'split') === 'split' ? 'on' : '']" @click="patchCfg({ chokeMode: 'split' })">油轮 / 集装箱拆分</button>
              <button type="button" :class="['wcd-ind-btn', cfg.chokeMode === 'total' ? 'on' : '']" @click="patchCfg({ chokeMode: 'total' })">总通行船次</button>
            </div>
          </div>
        </template>

        <template v-else-if="w.type === 'intel_catalyst'">
          <div class="wcd-sec">
            <div class="wcd-sec-title">筛选与条数</div>
            <div class="wcd-ind-grid">
              <button v-for="cf in [{id:'all',l:'全部'},{id:'high',l:'高冲击'},{id:'bullish',l:'利多'},{id:'bearish',l:'利空'}]" :key="cf.id" type="button"
                      :class="['wcd-ind-btn', (cfg.catalystFilter || 'all') === cf.id ? 'on' : '']"
                      @click="patchCfg({ catalystFilter: cf.id })">{{ cf.l }}</button>
            </div>
            <div class="wcd-row">
              <span class="hint">条数</span>
              <div class="o2-text-tabs">
                <button v-for="n in [8, 14, 24]" :key="n" type="button"
                        :class="['o2-text-tab', (Number(cfg.limit) || 14) === n ? 'on' : '']"
                        @click="patchCfg({ limit: n })">{{ n }}</button>
              </div>
            </div>
          </div>
        </template>

        <template v-else-if="w.type === 'sector_heatmap'">
          <div class="wcd-sec">
            <div class="wcd-sec-title">面积与着色</div>
            <div class="wcd-row">
              <span class="hint">面积权重</span>
              <div class="o2-text-tabs">
                <button v-for="s in [{id:'mkt_cap',l:'市值'},{id:'amount',l:'成交额'},{id:'net_inflow',l:'净流'},{id:'equal',l:'等宽'}]"
                        :key="s.id" type="button"
                        :class="['o2-text-tab', (cfg.sizeBy || 'mkt_cap') === s.id ? 'on' : '']"
                        @click="patchCfg({ sizeBy: s.id })">{{ s.l }}</button>
              </div>
            </div>
            <div class="wcd-row">
              <span class="hint">着色依据</span>
              <div class="o2-text-tabs">
                <button v-for="c in [{id:'pct',l:'涨跌幅'},{id:'net_inflow',l:'主力净流'}]"
                        :key="c.id" type="button"
                        :class="['o2-text-tab', (cfg.colorBy || 'pct') === c.id ? 'on' : '']"
                        @click="patchCfg({ colorBy: c.id })">{{ c.l }}</button>
              </div>
            </div>
          </div>
          <div class="wcd-sec">
            <div class="wcd-sec-title">筛选与展示</div>
            <div class="wcd-row">
              <span class="hint">方向</span>
              <div class="o2-text-tabs">
                <button v-for="f in [{id:'all',l:'全部'},{id:'up',l:'仅上涨'},{id:'down',l:'仅下跌'}]"
                        :key="f.id" type="button"
                        :class="['o2-text-tab', (cfg.filterMode || 'all') === f.id ? 'on' : '']"
                        @click="patchCfg({ filterMode: f.id })">{{ f.l }}</button>
              </div>
            </div>
            <div class="wcd-row">
              <span class="hint">数量</span>
              <div class="o2-text-tabs">
                <button v-for="n in [{v:12,l:'Top 12'},{v:20,l:'Top 20'},{v:36,l:'全部'}]"
                        :key="n.v" type="button"
                        :class="['o2-text-tab', (Number(cfg.limit) || 12) === n.v ? 'on' : '']"
                        @click="patchCfg({ limit: n.v })">{{ n.l }}</button>
              </div>
            </div>
            <div class="wcd-row">
              <span class="hint">块内标签</span>
              <div class="o2-text-tabs">
                <button v-for="lb in [{id:'pct',l:'涨跌幅'},{id:'inflow',l:'净流'},{id:'lead',l:'领涨股'}]"
                        :key="lb.id" type="button"
                        :class="['o2-text-tab', (cfg.labelMode || 'pct') === lb.id ? 'on' : '']"
                        @click="patchCfg({ labelMode: lb.id })">{{ lb.l }}</button>
              </div>
            </div>
            <div class="wcd-ind-grid cols-2">
              <button type="button" :class="['wcd-ind-btn', cfg.showSummary !== false ? 'on' : '']"
                      @click="patchCfg({ showSummary: cfg.showSummary === false })">底部广度条</button>
            </div>
          </div>
        </template>

        <template v-else-if="w.type === 'geo_odds'">
          <div class="wcd-sec">
            <div class="wcd-sec-title">事件筛选与条数</div>
            <div class="wcd-row">
              <span class="hint">分类</span>
              <div class="o2-text-tabs">
                <button v-for="tg in [{id:'all',l:'全部'},{id:'geopolitics',l:'地缘'},{id:'economy',l:'宏观'}]" :key="tg.id"
                        type="button" :class="['o2-text-tab', (cfg.tag || 'all') === tg.id ? 'on' : '']"
                        @click="patchCfg({ tag: tg.id })">{{ tg.l }}</button>
              </div>
            </div>
            <div class="wcd-row">
              <span class="hint">条数</span>
              <div class="o2-text-tabs">
                <button v-for="n in [6, 12, 20]" :key="n" type="button" :class="['o2-text-tab', (Number(cfg.limit) || 12) === n ? 'on' : '']" @click="patchCfg({ limit: n })">{{ n }}</button>
              </div>
            </div>
          </div>
        </template>

        <div class="wcd-foot">
          <button type="button" class="wcd-foot-btn" @click="$emit('save-as-custom', w)">另存至模块库</button>
          <button type="button" class="wcd-foot-btn primary" @click="$emit('update:open', false)">完成</button>
        </div>
      </div>
    </aui-drawer>
  `,
}

export const LazyChatVisual = {
  components: { 'o2-echarts': O2Echarts, 'quant-widget': QuantWidget, 'lightweight-live-chart': LightweightLiveChart },
  props: {
    visual: { type: Object, required: true },
    theme: { type: String, default: 'light' },
    sectors: { type: Array, default: () => [] },
    chokepoints: { type: Array, default: () => [] },
    customWidgets: { type: Array, default: () => [] },
    watchlist: { type: Array, default: () => [] },
    overview: { type: Object, default: () => ({}) },
    macro: { type: Object, default: () => ({}) },
    geo: { type: Object, default: () => ({}) },
    movers: { type: Object, default: () => ({}) },
    newsStatus: { type: Object, default: () => ({}) },
    newsItems: { type: Array, default: () => [] },
    headerLifted: { type: Boolean, default: false },
  },
  emits: ['save-library', 'unsave-library', 'pin-dashboard', 'unpin-dashboard', 'open-settings', 'create-topic-board', 'pick-symbol', 'toggle-watchlist', 'edit-with-ai', 'visual-updated'],
  setup(props, { emit }) {
    ensureDomainStyle('dashboard')
    const wrapRef = ref(null)
    const innerRef = ref(null)
    const inView = ref(true)
    const snapshotUrl = ref('')
    const copied = ref(false)
    const saved = ref(Boolean(
      props.visual && props.visual.savedWidgetId
      && (!(props.customWidgets && props.customWidgets.length)
          || props.customWidgets.some((x) => x.id === props.visual.savedWidgetId)),
    ))
    const pinned = ref(Boolean(props.visual && props.visual.pinned))
    const refreshing = ref(false)
    let io = null
    let copyTimer = 0
    let chatAutoTimer = 0

    watch(
      () => [props.visual && props.visual.savedWidgetId, (props.customWidgets || []).length],
      () => {
        const sid = props.visual && props.visual.savedWidgetId
        if (!sid) {
          saved.value = false
          return
        }
        const list = props.customWidgets || []
        saved.value = list.length ? list.some((x) => x.id === sid) : true
      },
    )
    watch(() => Boolean(props.visual && props.visual.pinned), (v) => { pinned.value = v })

    const isLive = computed(() => Boolean(props.visual && props.visual.mode === 'echarts' && props.visual.code))
    const isLightweight = computed(() => Boolean(props.visual && props.visual.mode === 'echarts' && props.visual.option && props.visual.option.__engine === 'lightweight'))
    const curPolicy = computed(() => String((props.visual && (props.visual.refreshPolicy || props.visual.refresh_policy)) || (isLive.value ? 'daily' : 'manual')))
    const canAutoRefresh = computed(() => isLive.value && curPolicy.value !== 'manual')

    const displayTitle = computed(() => {
      const raw = String((props.visual && props.visual.title) || '').trim()
      if (!raw) return '图表'
      let t = raw.replace(/\s+/g, ' ')
      if (t.length > 14) {
        const stripped = t.replace(/\s*[（(][^()（）]{2,}[)）]\s*$/, '').trim()
        if (stripped.length >= 4) t = stripped
      }
      return t
    })

    const bodyHeight = computed(() => (
      props.visual && props.visual.mode === 'cite_widget' && props.visual.widget_type === 'pro_kline'
        ? '440px'
        : (isLightweight.value
          || (props.visual && props.visual.mode === 'cite_widget' && props.visual.widget_type === 'event_study')
            ? '340px'
            : '296px')
    ))

    function captureCurrent(pixelRatio = 1.5) {
      if (innerRef.value && innerRef.value.capturePng) {
        const png = innerRef.value.capturePng(pixelRatio)
        if (png) {
          if (pixelRatio <= 1.5 || !snapshotUrl.value) snapshotUrl.value = png
          return png
        }
      }
      if (wrapRef.value) {
        const canvas = wrapRef.value.querySelector('.chat-vis-body canvas')
        if (canvas && canvas.width > 0 && canvas.height > 0) {
          try {
            const png = canvas.toDataURL('image/png')
            if (png && !snapshotUrl.value) snapshotUrl.value = png
            return png
          } catch (e) {
            /* ignore tainted canvas */
          }
        }
      }
      return snapshotUrl.value
    }

    function dataUrlToBlob(dataUrl) {
      const parts = String(dataUrl || '').split(',')
      if (parts.length < 2) return null
      const mimeMatch = parts[0].match(/:(.*?);/)
      const mime = (mimeMatch && mimeMatch[1]) || 'image/png'
      const bin = atob(parts[1])
      const bytes = new Uint8Array(bin.length)
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i)
      return new Blob([bytes], { type: mime })
    }

    async function refreshInChat(manual = true, overrideSpec = null) {
      if (!props.visual || props.visual.mode !== 'echarts' || refreshing.value) return
      const code = String((overrideSpec ? overrideSpec.code : props.visual.code) || '').trim()
      if (!code) {
        if (manual) message.info('当前图表未配置活数据脚本，可在菜单中打开「模块设置」或「用 AI 改造」升级为实时图')
        return
      }
      const params = overrideSpec ? (overrideSpec.params || {}) : (props.visual.params || {})
      const policy = String((overrideSpec ? overrideSpec.refreshPolicy : curPolicy.value) || 'daily')
      refreshing.value = true
      try {
        const res = await fetch('/api/widgets/run', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id: props.visual.savedWidgetId || '',
            code,
            params,
            refreshPolicy: policy,
            persistSpec: Boolean(overrideSpec && props.visual.savedWidgetId),
          }),
        }).then((r) => r.json())
        if (res && res.ok && res.option) {
          props.visual.option = res.option
          props.visual.lastRunAt = Number(res.lastRunAt) || Math.floor(Date.now() / 1000)
          props.visual.code = code
          props.visual.params = params
          props.visual.refreshPolicy = policy
          snapshotUrl.value = ''
          emit('visual-updated', { visual: props.visual, item: res.item || null })
          if (manual) message.success(`图表已更新（${res.elapsedMs || 0}ms）`)
        } else {
          const err = (res && res.error) || '数据刷新失败'
          if (manual) message.error(err)
        }
      } catch (e) {
        if (manual) message.error('数据刷新失败：' + String(e))
      } finally {
        refreshing.value = false
      }
    }

    function maybeAutoRefreshInChat() {
      if (!canAutoRefresh.value || !inView.value || !isLive.value) return
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return
      if (isLiveStale(curPolicy.value, props.visual && props.visual.lastRunAt)) {
        refreshInChat(false)
      }
    }

    function syncChatAutoTimer() {
      if (chatAutoTimer) {
        clearInterval(chatAutoTimer)
        chatAutoTimer = 0
      }
      if (!canAutoRefresh.value || !inView.value) return
      const pol = curPolicy.value
      const tickMs = pol === '1m' ? 15000 : (pol === '5m' ? 30000 : 60000)
      chatAutoTimer = setInterval(maybeAutoRefreshInChat, tickMs)
    }

    watch([isLive, curPolicy], () => {
      syncChatAutoTimer()
      if (canAutoRefresh.value && inView.value) maybeAutoRefreshInChat()
    })

    function onOpenSettings() {
      const thumb = captureCurrent()
      emit('open-settings', { visual: props.visual, thumbnail: thumb })
    }

    function onEditWithAi() {
      const thumb = captureCurrent()
      emit('edit-with-ai', { visual: props.visual, thumbnail: thumb })
    }

    function onChatVisibilityChange() {
      if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
        maybeAutoRefreshInChat()
      }
    }

    onMounted(() => {
      if (typeof IntersectionObserver !== 'undefined' && wrapRef.value) {
        io = new IntersectionObserver((entries) => {
          const vis = entries[0] && entries[0].isIntersecting
          if (!vis && inView.value) {
            captureCurrent()
            inView.value = false
            syncChatAutoTimer()
          } else if (vis && !inView.value) {
            inView.value = true
            syncChatAutoTimer()
            maybeAutoRefreshInChat()
          }
        }, { rootMargin: '220px 0px' })
        io.observe(wrapRef.value)
      }
      if (typeof document !== 'undefined') {
        document.addEventListener('visibilitychange', onChatVisibilityChange)
      }
      if (canAutoRefresh.value) {
        syncChatAutoTimer()
        maybeAutoRefreshInChat()
      }
    })

    onBeforeUnmount(() => {
      if (io) io.disconnect()
      if (copyTimer) clearTimeout(copyTimer)
      if (chatAutoTimer) clearInterval(chatAutoTimer)
      if (typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', onChatVisibilityChange)
      }
    })

    function onSaveLib() {
      if (saved.value) {
        const sid = (props.visual && props.visual.savedWidgetId) || ''
        saved.value = false
        emit('unsave-library', { visual: props.visual, id: sid })
        return
      }
      const thumb = captureCurrent()
      saved.value = true
      emit('save-library', { visual: props.visual, thumbnail: thumb })
    }

    function onPinBoard() {
      if (pinned.value) {
        pinned.value = false
        emit('unpin-dashboard', { visual: props.visual })
        return
      }
      const thumb = captureCurrent()
      pinned.value = true
      emit('pin-dashboard', { visual: props.visual, thumbnail: thumb })
    }

    async function onCopyPng() {
      const url = captureCurrent(2)
      if (!url) {
        message.info('当前模块不支持直接复制图片')
        return
      }
      try {
        const blob = dataUrlToBlob(url)
        if (!blob || !navigator.clipboard || typeof window.ClipboardItem === 'undefined') {
          throw new Error('clipboard-image-unsupported')
        }
        await navigator.clipboard.write([new window.ClipboardItem({ [blob.type || 'image/png']: blob })])
        copied.value = true
        if (copyTimer) clearTimeout(copyTimer)
        copyTimer = setTimeout(() => { copied.value = false }, 1600)
        message.success('图表已复制到剪贴板')
      } catch (e) {
        message.error('复制图片失败，可尝试点击下载 PNG')
      }
    }

    function onExportPng() {
      const url = captureCurrent(2)
      if (!url) {
        message.info('当前模块不支持直接导出静态 PNG')
        return
      }
      const a = document.createElement('a')
      a.href = url
      a.download = (displayTitle.value || 'o2-chart') + '.png'
      a.click()
    }

    const liveTimeText = computed(() => {
      if (!isLive.value) return ''
      return fmtShortRunTime(props.visual && props.visual.lastRunAt)
    })

    const cardMeta = computed(() => {
      const m = props.visual && props.visual.option && props.visual.option._card
      return (m && typeof m === 'object') ? m : null
    })

    const MORE_SVG = '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="19" cy="12" r="1.7"/></svg>'

    const chatCardMenuItems = computed(() => {
      const items = []
      if (props.visual && props.visual.mode === 'echarts' && isLive.value) {
        items.push({ key: 'refresh', label: refreshing.value ? '刷新中…' : '立即刷新' })
      }
      if (props.visual && props.visual.mode === 'echarts') {
        items.push({ key: 'edit_ai', label: 'AI 原地改造' })
      }
      items.push({ key: 'settings', label: '模块设置' })
      if (props.visual && props.visual.mode === 'echarts') {
        items.push({ key: 'export', label: '下载 PNG' })
      }
      return items
    })

    function onChatCardMenu(ev) {
      const k = ev && ev.key
      if (k === 'refresh') refreshInChat(true)
      else if (k === 'edit_ai') onEditWithAi()
      else if (k === 'settings') onOpenSettings()
      else if (k === 'save') onSaveLib()
      else if (k === 'copy') onCopyPng()
      else if (k === 'export') onExportPng()
    }

    return {
      wrapRef, innerRef, inView, snapshotUrl, bodyHeight, displayTitle, liveTimeText, cardMeta,
      copied, saved, pinned, isLive, isLightweight, refreshing,
      onSaveLib, onPinBoard, onCopyPng, onExportPng,
      refreshInChat, onOpenSettings, onEditWithAi,
      chatCardMenuItems, onChatCardMenu,
      STAR_SVG, STAR_FILL_SVG, COPY_SVG, CHECK_SVG, BOARD_ADD_SVG, DOWNLOAD_SVG,
      REFRESH_SVG, SETTINGS_SVG, SPARKLE_SVG, MORE_SVG,
    }
  },
  template: `
    <div ref="wrapRef" class="chat-vis-card">
      <div class="chat-vis-head">
        <div class="chat-vis-head-left">
          <b class="chat-vis-title" :title="visual.title">{{ displayTitle }}</b>
          <span v-if="cardMeta && cardMeta.kpi" class="chat-vis-kpi ft-mono">{{ cardMeta.kpi }}</span>
          <span v-if="cardMeta && cardMeta.delta" class="chat-vis-delta ft-mono"
                :style="{ color: String(cardMeta.delta).startsWith('-') ? 'var(--down)' : 'var(--up)' }">{{ cardMeta.delta }}</span>
          <span v-if="cardMeta && cardMeta.note" class="chat-vis-note">{{ cardMeta.note }}</span>
          <span v-else-if="liveTimeText" class="chat-vis-note ft-mono">{{ liveTimeText }}</span>
        </div>
        <div v-if="visual.mode !== 'topic_board'" class="chat-vis-actions">
          <aui-tooltip v-if="visual.mode === 'echarts'" :title="copied ? '已复制图片' : '复制图片'">
            <button type="button"
                    :class="['chat-vis-ico-btn', copied ? 'is-done' : '']"
                    :aria-label="copied ? '已复制图片' : '复制图片'"
                    @click="onCopyPng">
              <span class="chat-vis-btn-ico" v-html="copied ? CHECK_SVG : COPY_SVG" aria-hidden="true"></span>
            </button>
          </aui-tooltip>
          <aui-tooltip v-if="visual.mode === 'echarts'" :title="saved ? '取消收藏' : '收藏至模块库'">
            <button type="button"
                    :class="['chat-vis-ico-btn', saved ? 'is-active' : '']"
                    :aria-label="saved ? '取消收藏' : '收藏至模块库'"
                    :aria-pressed="saved"
                    @click="onSaveLib">
              <span class="chat-vis-btn-ico" v-html="saved ? STAR_FILL_SVG : STAR_SVG" aria-hidden="true"></span>
            </button>
          </aui-tooltip>
          <aui-tooltip :title="pinned ? '取消添加到看板' : '添加至看板'">
            <button type="button"
                    :class="['chat-vis-ico-btn', pinned ? 'is-done' : '']"
                    :aria-label="pinned ? '取消添加到看板' : '添加至看板'"
                    :aria-pressed="pinned"
                    @click="onPinBoard">
              <span class="chat-vis-btn-ico" v-html="pinned ? CHECK_SVG : BOARD_ADD_SVG" aria-hidden="true"></span>
            </button>
          </aui-tooltip>
          <aui-dropdown :items="chatCardMenuItems" @select="onChatCardMenu">
            <button type="button" class="chat-vis-ico-btn" aria-label="更多操作" title="更多操作">
              <span class="chat-vis-btn-ico" v-html="MORE_SVG" aria-hidden="true"></span>
            </button>
          </aui-dropdown>
        </div>
      </div>

      <div v-if="visual.mode === 'topic_board'" class="chat-vis-topic">
        <div style="display:flex;flex-wrap:wrap;gap:6px">
          <span v-for="(bw, bi) in (visual.board_widgets || [])" :key="bi" class="fin-ent-link" style="height:22px;line-height:22px;padding:0 8px">
            {{ bw.title || bw.type }}
          </span>
        </div>
        <div style="display:flex;justify-content:flex-end;margin-top:8px">
          <button type="button" class="ft-btn on" style="height:28px;padding:0 12px;font-size:12px"
                  @click="$emit('create-topic-board', visual)">
            创建看板
          </button>
        </div>
      </div>

      <div v-else class="chat-vis-body" :style="{ minHeight: bodyHeight }">
        <template v-if="inView">
          <lightweight-live-chart v-if="isLightweight" ref="innerRef"
                                  :spec="visual.option" :theme="theme"
                                  :widget-id="visual.savedWidgetId || visual.id || ''"
                                  :height="bodyHeight" />
          <o2-echarts v-else-if="visual.mode === 'echarts'" ref="innerRef"
                      :option="visual.option" :theme="theme" :height="bodyHeight"
                      :in-card="true"
                      :want-snapshot="!snapshotUrl" @snapshot="(u) => snapshotUrl = u" />
          <div v-else :style="{ height: bodyHeight, display: 'flex', flexDirection: 'column' }">
            <quant-widget ref="innerRef"
                          :type="visual.widget_type"
                          :widget-id="visual.savedWidgetId || visual.id || ''"
                          :config="visual.config || {}"
                          :theme="theme"
                          :sectors="sectors"
                          :chokepoints="chokepoints"
                          :custom-widgets="customWidgets"
                          :watchlist="watchlist"
                          :overview="overview"
                          :macro="macro"
                          :geo="geo"
                          :movers="movers"
                          :news-status="newsStatus"
                          :news-items="newsItems"
                          @pick-symbol="(s) => $emit('pick-symbol', s)"
                          @toggle-watchlist="(s) => $emit('toggle-watchlist', s)" />
          </div>
        </template>
        <div v-else class="chat-vis-hibernated" @click="inView = true">
          <img v-if="snapshotUrl" :src="snapshotUrl" alt="" :style="{ width: '100%', height: bodyHeight, objectFit: 'contain', display: 'block' }" />
          <div v-else class="hint" :style="{ height: bodyHeight, display: 'grid', placeItems: 'center' }">点击展开图表</div>
        </div>
      </div>
    </div>
  `,
}

export const WidgetGalleryModal = {
  components: { 'quant-widget': QuantWidget, 'symbol-picker': SymbolPicker },
  props: {
    open: { type: Boolean, default: false },
    targetScope: { type: String, default: 'dashboard' },
    theme: { type: String, default: 'light' },
    customWidgets: { type: Array, default: () => [] },
    sectors: { type: Array, default: () => [] },
    chokepoints: { type: Array, default: () => [] },
    watchlist: { type: Array, default: () => [] },
  },
  emits: ['update:open', 'add-builtin', 'add-custom', 'save-custom', 'delete-custom', 'ask-ai-build', 'toggle-watchlist'],
  setup(props, { emit }) {
    const activeCat = ref('all')
    const searchQ = ref('')
    const previewRef = ref(null)

    const studio = reactive({
      editingId: '',
      baseType: 'pro_kline',
      title: '沪深300 · 多指标共振 K 线',
      description: '自由组合均线、布林通道、成交量、MACD/RSI 副图与价格预警线。',
      secid: '0.399300',
      secidName: '沪深300',
      overlays: { ...DEFAULT_KLINE_OVERLAYS },
      group: 'cn_bluechip',
      rebasedLimit: 90,
      customSymbols: [
        { secid: '0.399300', name: '沪深300' },
        { secid: '100.SPX', name: '标普500' },
        { secid: '101.GC00Y', name: 'COMEX黄金' },
      ],
      preset: 'gold_oil',
      secid_a: '101.GC00Y',
      name_a: 'COMEX黄金',
      secid_b: '112.B00Y',
      name_b: '布伦特原油',
      op: 'ratio',
      factor_pack: 'oversold_reversal',
      redline: '',
      redlineLabel: '预警线',
      echartsJson: '',
      aiPrompt: '',
    })

    const CATEGORIES = [
      { id: 'all', label: '全部底座' },
      { id: 'markets', label: '全球盘面' },
      { id: 'macro', label: '宏观跨资产' },
      { id: 'risk', label: '风险与组合' },
      { id: 'intel', label: '情报决策' },
      { id: 'custom', label: '我的模块' },
      { id: 'studio', label: '新建 / 编辑' },
    ]

    const filteredBuiltin = computed(() => {
      if (activeCat.value === 'custom' || activeCat.value === 'studio') return []
      const kw = searchQ.value.trim().toLowerCase()
      const scope = props.targetScope || 'dashboard'
      return BUILTIN_GALLERY_CATALOG.filter((it) => {
        if (Array.isArray(it.scopes) && !it.scopes.includes(scope)) return false
        if (activeCat.value !== 'all' && it.category !== activeCat.value) return false
        if (!kw) return true
        return it.title.toLowerCase().includes(kw) || (it.summary || '').toLowerCase().includes(kw) || (it.analyst || '').toLowerCase().includes(kw)
      })
    })

    const filteredCustom = computed(() => {
      if (activeCat.value !== 'all' && activeCat.value !== 'custom') return []
      const kw = searchQ.value.trim().toLowerCase()
      return (props.customWidgets || []).filter((it) => {
        if (!kw) return true
        return (it.title || '').toLowerCase().includes(kw) || (it.description || '').toLowerCase().includes(kw)
      })
    })

    const parsedCustomOption = computed(() => {
      if (studio.baseType !== 'custom_echarts') return null
      try {
        const obj = JSON.parse(studio.echartsJson || '{}')
        return obj && typeof obj === 'object' ? obj : null
      } catch (e) {
        return null
      }
    })

    const studioConfig = computed(() => {
      if (studio.baseType === 'custom_echarts') {
        return { option: parsedCustomOption.value }
      }
      if (studio.baseType === 'rebased_compare') {
        return {
          group: studio.group,
          rebasedLimit: studio.rebasedLimit,
          secids: studio.group === 'custom' ? studio.customSymbols.map((x) => x.secid).join(',') : '',
          customSymbols: studio.group === 'custom' ? studio.customSymbols.slice() : [],
        }
      }
      if (studio.baseType === 'formula_spread') {
        return {
          preset: studio.preset,
          secid_a: studio.secid_a,
          name_a: studio.name_a,
          secid_b: studio.secid_b,
          name_b: studio.name_b,
          op: studio.op,
        }
      }
      if (studio.baseType === 'risk_drawdown') {
        return {
          secid: studio.secid,
          secidName: studio.secidName,
          riskLimit: 240,
        }
      }
      if (studio.baseType === 'corr_matrix') {
        return {
          corrGroup: 'macro_core',
          corrLimit: 60,
        }
      }
      return {
        secid: studio.secid,
        secidName: studio.secidName,
        overlays: { ...studio.overlays },
        showBoll: !!studio.overlays.boll,
        preset: studio.preset,
        factor_pack: studio.factor_pack,
        redline: studio.redline,
        redlineLabel: studio.redlineLabel,
      }
    })

    function resetStudio() {
      studio.editingId = ''
      studio.baseType = 'pro_kline'
      studio.title = '沪深300 · 多指标共振 K 线'
      studio.description = '自由组合均线、布林通道、成交量、MACD/RSI 副图与价格预警线。'
      studio.secid = '0.399300'
      studio.secidName = '沪深300'
      studio.overlays = { ...DEFAULT_KLINE_OVERLAYS }
      studio.redline = ''
      studio.redlineLabel = '预警线'
      studio.echartsJson = ''
    }

    function onEditCustom(cw) {
      if (!cw) return
      studio.editingId = cw.id || ''
      studio.title = cw.title || '自定义模块'
      studio.description = cw.description || ''
      if (cw.renderer === 'echarts' || cw.renderer === 'lightweight') {
        studio.baseType = 'custom_echarts'
        try {
          studio.echartsJson = JSON.stringify((cw.spec && cw.spec.option) || {}, null, 2)
        } catch (e) {
          studio.echartsJson = '{}'
        }
      } else {
        const cfg = (cw.spec && cw.spec.config) || {}
        studio.baseType = (cw.spec && cw.spec.widgetType) || cw.renderer || 'pro_kline'
        if (cfg.secid) studio.secid = cfg.secid
        if (cfg.secidName) studio.secidName = cfg.secidName
        studio.overlays = { ...DEFAULT_KLINE_OVERLAYS, ...(cfg.overlays || {}) }
        if (cfg.group) studio.group = cfg.group
        if (cfg.rebasedLimit) studio.rebasedLimit = Number(cfg.rebasedLimit) || 90
        if (cfg.customSymbols || cfg.secids) studio.customSymbols = parseCustomSecidList(cfg.customSymbols || cfg.secids)
        if (cfg.preset) studio.preset = cfg.preset
        if (cfg.secid_a) studio.secid_a = cfg.secid_a
        if (cfg.name_a) studio.name_a = cfg.name_a
        if (cfg.secid_b) studio.secid_b = cfg.secid_b
        if (cfg.name_b) studio.name_b = cfg.name_b
        if (cfg.op) studio.op = cfg.op
        if (cfg.factor_pack) studio.factor_pack = cfg.factor_pack
        studio.redline = cfg.redline ?? ''
        studio.redlineLabel = cfg.redlineLabel || '预警线'
      }
      activeCat.value = 'studio'
    }

    function onStudioPickMain(item) {
      if (!item || !item.secid) return
      studio.secid = item.secid
      studio.secidName = item.name || item.symbol || item.secid
      if (!studio.editingId) {
        const suffix = studio.baseType === 'pro_kline' ? '共振 K 线' : (studio.baseType === 'event_study' ? '因子回测' : '历史推演')
        studio.title = `${studio.secidName} · ${suffix}`
      }
    }

    function onStudioAddCompare(item) {
      if (!item || !item.secid) return
      if (studio.customSymbols.some((x) => x.secid === item.secid)) return
      if (studio.customSymbols.length >= 6) {
        message.info('最多选择 6 只标的')
        return
      }
      studio.customSymbols = [...studio.customSymbols, { secid: item.secid, name: item.name || item.symbol || item.secid }]
      studio.group = 'custom'
    }

    function onStudioRemoveCompare(sid) {
      if (studio.customSymbols.length <= 2) {
        message.info('至少保留 2 只对比标的')
        return
      }
      const idx = studio.customSymbols.findIndex((x) => x.secid === sid)
      if (idx < 0) return
      const removed = studio.customSymbols[idx]
      studio.customSymbols = studio.customSymbols.filter((x) => x.secid !== sid)
      pushUndoToast({
        message: `对比标的「${clipUndoLabel(removed.name || sid)}」已被移除`,
        onUndo() {
          if (studio.customSymbols.some((x) => x.secid === removed.secid)) return
          const next = studio.customSymbols.slice()
          next.splice(Math.min(idx, next.length), 0, removed)
          studio.customSymbols = next
        },
      })
    }

    function onStudioPickFormulaA(item) {
      if (!item || !item.secid) return
      studio.secid_a = item.secid
      studio.name_a = item.name || item.symbol || item.secid
      studio.preset = 'custom'
    }

    function onStudioPickFormulaB(item) {
      if (!item || !item.secid) return
      studio.secid_b = item.secid
      studio.name_b = item.name || item.symbol || item.secid
      studio.preset = 'custom'
    }

    function onQuickWatchlistPick(item) {
      if (!item || !item.secid) return
      emit('toggle-watchlist', item)
    }

    function onSaveStudio(alsoAdd) {
      const png = previewRef.value && previewRef.value.capturePng ? previewRef.value.capturePng() : ''
      if (studio.baseType === 'custom_echarts') {
        if (!parsedCustomOption.value) {
          message.error('ECharts JSON 格式无效，请检查语法')
          return
        }
        emit('save-custom', {
          payload: {
            id: studio.editingId || '',
            title: studio.title.trim() || '自定义图表',
            description: studio.description.trim() || '用户自定义 ECharts 模块',
            category: 'custom',
            renderer: 'echarts',
            spec: { option: parsedCustomOption.value },
            thumbnail: png,
            defaultW: 12,
            defaultH: 10,
          },
          alsoAdd,
        })
        studio.editingId = ''
        return
      }
      emit('save-custom', {
        payload: {
          id: studio.editingId || '',
          title: studio.title.trim() || '自定义量化模块',
          description: studio.description.trim() || '用户自定义参数模块',
          category: 'custom',
          renderer: studio.baseType,
          spec: { widgetType: studio.baseType, config: { ...studioConfig.value } },
          thumbnail: png,
          defaultW: studio.baseType === 'pro_kline' ? 16 : 12,
          defaultH: studio.baseType === 'pro_kline' ? 14 : 11,
        },
        alsoAdd,
      })
      studio.editingId = ''
    }

    function onAskAiBuild() {
      const p = studio.aiPrompt.trim() || '请调用行情与宏观工具获取沪深300、标普500与黄金近期数据，用 render_visual 绘制一张交互式对比分析图并保存到模块库和看板'
      emit('ask-ai-build', p)
      emit('update:open', false)
    }

    return {
      activeCat, searchQ, previewRef, studio, CATEGORIES, liveWidgetThumbStore,
      SYMBOL_PRESETS, REBASED_GROUPS, FORMULA_PRESETS, FACTOR_PACKS,
      filteredBuiltin, filteredCustom, studioConfig,
      resetStudio, onEditCustom,
      onStudioPickMain, onStudioAddCompare, onStudioRemoveCompare,
      onStudioPickFormulaA, onStudioPickFormulaB, onQuickWatchlistPick,
      onSaveStudio, onAskAiBuild,
    }
  },
  template: `
    <aui-dialog :open="open" :width="'min(960px, 94vw)'" :footer="null"
             :title="targetScope === 'markets' ? '添加行情模块' : '添加看板模块'"
             @cancel="$emit('update:open', false)">
      <div style="display:flex;flex-direction:column;gap:12px">
        <div class="wg-topbar">
          <div role="tablist" aria-label="模块分类" class="o2-text-tabs" style="flex-wrap:wrap">
            <button v-for="c in CATEGORIES" :key="c.id" type="button" role="tab"
                    :aria-selected="activeCat === c.id"
                    :class="['o2-text-tab', activeCat === c.id ? 'on' : '']"
                    @click="activeCat = c.id">
              <span>{{ c.label }}</span>
              <span v-if="c.id === 'custom' && customWidgets.length" class="ft-mono" style="margin-left:3px;opacity:0.72">{{ customWidgets.length }}</span>
            </button>
          </div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
            <symbol-picker
              mode="add"
              :watchlist="watchlist"
              width="166px"
              placeholder="搜索标的加入自选…"
              @pick="onQuickWatchlistPick"
              @toggle-watchlist="(s) => $emit('toggle-watchlist', s)"
            />
            <a-input v-if="activeCat !== 'studio'" v-model:value="searchQ" size="small" allow-clear
                     placeholder="筛选模块…" style="width:146px" />
          </div>
        </div>

        <div v-if="activeCat === 'studio'" class="wg-studio">
          <div class="wg-studio-form">
            <div class="wcd-sec" style="gap:8px">
              <div class="wcd-sec-title">AI 图表生成</div>
              <a-textarea v-model:value="studio.aiPrompt" :rows="2"
                          placeholder="输入需要对比的资产或指标逻辑…" />
              <div style="display:flex;justify-content:flex-end">
                <a-button type="primary" size="small" @click="onAskAiBuild">生成模块</a-button>
              </div>
            </div>

            <div class="wcd-sec" style="gap:8px">
              <div style="display:flex;align-items:center;justify-content:space-between">
                <span class="wcd-sec-title">
                  {{ studio.editingId ? '编辑模块' : '参数配置' }}
                </span>
                <button v-if="studio.editingId" type="button" class="ft-chip" @click="resetStudio">新建</button>
              </div>
              <div style="display:grid;grid-template-columns:60px minmax(0,1fr);align-items:center;gap:6px;font-size:12px">
                <span class="hint">模板</span>
                <select v-model="studio.baseType" aria-label="选择基底模板" class="wcd-sel" :disabled="!!studio.editingId && studio.baseType === 'custom_echarts'">
                  <option value="pro_kline">专业 K 线</option>
                  <option value="rebased_compare">收益对比</option>
                  <option value="formula_spread">价差比值</option>
                  <option value="risk_drawdown">风险回撤</option>
                  <option value="corr_matrix">相关性矩阵</option>
                  <option value="event_study">事件回测</option>
                  <option value="analog_finder">走势类比</option>
                  <option v-if="studio.baseType === 'custom_echarts'" value="custom_echarts">自定义图表</option>
                </select>
                <span class="hint">标题</span>
                <a-input v-model:value="studio.title" size="small" />
                <span class="hint">简介</span>
                <a-input v-model:value="studio.description" size="small" placeholder="模块简介" />

                <template v-if="['pro_kline','event_study','analog_finder','risk_drawdown'].includes(studio.baseType)">
                  <span class="hint">标的</span>
                  <symbol-picker
                    v-model="studio.secid"
                    :label="studio.secidName"
                    :watchlist="watchlist"
                    placeholder="搜索股票、指数、商品…"
                    @pick="onStudioPickMain"
                    @toggle-watchlist="(s) => $emit('toggle-watchlist', s)"
                  />
                </template>

                <template v-if="studio.baseType === 'pro_kline'">
                  <span class="hint">指标</span>
                  <div class="wcd-checks">
                    <button v-for="it in [{k:'ma5',l:'MA5'},{k:'ma10',l:'MA10'},{k:'ma20',l:'MA20'},{k:'ma60',l:'MA60'},{k:'ema12',l:'EMA12'},{k:'boll',l:'BOLL'},{k:'vol',l:'VOL'},{k:'macd',l:'MACD'},{k:'rsi',l:'RSI'}]"
                            :key="it.k" type="button" :class="['ft-chip', studio.overlays[it.k] ? 'on' : '']"
                            @click="studio.overlays[it.k] = !studio.overlays[it.k]">{{ it.l }}</button>
                  </div>
                  <span class="hint">水平线</span>
                  <div style="display:flex;gap:4px">
                    <a-input v-model:value="studio.redline" size="small" placeholder="价格" style="width:96px" />
                    <a-input v-model:value="studio.redlineLabel" size="small" placeholder="名称" />
                  </div>
                </template>

                <template v-if="studio.baseType === 'rebased_compare'">
                  <span class="hint">标的组</span>
                  <select v-model="studio.group" aria-label="选择对比组" class="qw-sel" style="width:100%;height:28px">
                    <option v-for="g in REBASED_GROUPS" :key="g.id" :value="g.id">{{ g.label }}</option>
                    <option value="custom">自定义组合</option>
                  </select>
                  <span class="hint">窗口</span>
                  <div class="qw-pills" style="justify-self:start">
                    <button v-for="d in [30, 60, 90, 180]" :key="d" type="button" :class="['ft-chip', studio.rebasedLimit === d ? 'on' : '']" @click="studio.rebasedLimit = d">{{ d }}D</button>
                  </div>
                  <template v-if="studio.group === 'custom'">
                    <span class="hint">添加</span>
                    <div style="display:flex;flex-direction:column;gap:5px;min-width:0">
                      <symbol-picker
                        mode="add"
                        :watchlist="watchlist"
                        placeholder="搜索标的加入对比…"
                        @pick="onStudioAddCompare"
                        @toggle-watchlist="(s) => $emit('toggle-watchlist', s)"
                      />
                      <div class="sp-tags">
                        <span v-for="it in studio.customSymbols" :key="it.secid" class="sp-tag">
                          <span>{{ it.name }}</span>
                          <button type="button" @click="onStudioRemoveCompare(it.secid)">×</button>
                        </span>
                      </div>
                    </div>
                  </template>
                </template>

                <template v-if="studio.baseType === 'formula_spread'">
                  <span class="hint">公式</span>
                  <select v-model="studio.preset" aria-label="选择合成公式" class="qw-sel" style="width:100%;height:28px">
                    <option v-for="fp in FORMULA_PRESETS" :key="fp.id" :value="fp.id">{{ fp.label }}</option>
                    <option value="custom">自定义双标的</option>
                  </select>
                  <template v-if="studio.preset === 'custom'">
                    <span class="hint">标的 A</span>
                    <symbol-picker v-model="studio.secid_a" :label="studio.name_a" :watchlist="watchlist"
                                   @pick="onStudioPickFormulaA" @toggle-watchlist="(s) => $emit('toggle-watchlist', s)" />
                    <span class="hint">运算</span>
                    <div class="qw-pills" style="justify-self:start">
                      <button type="button" :class="['ft-chip', studio.op === 'ratio' ? 'on' : '']" @click="studio.op = 'ratio'">比值</button>
                      <button type="button" :class="['ft-chip', studio.op === 'spread' ? 'on' : '']" @click="studio.op = 'spread'">价差</button>
                    </div>
                    <span class="hint">标的 B</span>
                    <symbol-picker v-model="studio.secid_b" :label="studio.name_b" :watchlist="watchlist"
                                   @pick="onStudioPickFormulaB" @toggle-watchlist="(s) => $emit('toggle-watchlist', s)" />
                  </template>
                </template>

                <template v-if="studio.baseType === 'event_study'">
                  <span class="hint">因子</span>
                  <select v-model="studio.factor_pack" aria-label="选择事件因子" class="qw-sel" style="width:100%;height:28px">
                    <option v-for="pk in FACTOR_PACKS" :key="pk.id" :value="pk.id">{{ pk.label }}</option>
                  </select>
                </template>

                <template v-if="studio.baseType === 'custom_echarts'">
                  <span class="hint">配置</span>
                  <a-textarea v-model:value="studio.echartsJson" :rows="6" class="ft-mono" style="font-size:11px" />
                </template>
              </div>
              <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:4px">
                <a-button size="small" @click="onSaveStudio(false)">{{ studio.editingId ? '更新' : '保存' }}</a-button>
                <a-button type="primary" size="small" @click="onSaveStudio(true)">{{ studio.editingId ? '更新并添加' : '保存并添加' }}</a-button>
              </div>
            </div>
          </div>

          <div class="wg-studio-preview">
            <div class="hint" style="font-size:11.5px;margin-bottom:6px">预览</div>
            <div style="flex:1;min-height:330px;border:1px solid var(--fin-border);border-radius:10px;overflow:hidden;display:flex;background:var(--fin-card)">
              <quant-widget ref="previewRef" :type="studio.baseType" :config="studioConfig" :theme="theme"
                            :sectors="sectors" :chokepoints="chokepoints" :watchlist="watchlist"
                            @toggle-watchlist="(s) => $emit('toggle-watchlist', s)" />
            </div>
          </div>
        </div>

        <div v-else class="wg-grid">
          <div v-for="cw in filteredCustom" :key="cw.id" class="wg-card">
            <div class="wg-thumb">
              <img :src="cw.thumbnail" :alt="cw.title" loading="lazy" />
            </div>
            <div class="wg-info">
              <div class="wg-title">{{ cw.title }}</div>
              <div class="wg-desc">{{ cw.description }}</div>
              <div class="wg-actions">
                <button type="button" class="ft-btn on" style="height:24px;padding:0 12px" @click="$emit('add-custom', cw)">添加</button>
                <div style="display:flex;gap:4px">
                  <button type="button" class="ft-btn" style="height:24px;padding:0 8px" @click="onEditCustom(cw)">编辑</button>
                  <button type="button" class="ft-btn" style="height:24px;color:var(--down)" @click="$emit('delete-custom', cw.id)">删除</button>
                </div>
              </div>
            </div>
          </div>

          <div v-for="m in filteredBuiltin" :key="m.type" class="wg-card">
            <div class="wg-thumb">
              <img :src="liveWidgetThumbStore[m.type] || m.thumbnail" :alt="m.title" loading="lazy" />
            </div>
            <div class="wg-info">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                <div class="wg-title">{{ m.title }}</div>
                <span class="hint" style="font-size:10.5px;flex:none">{{ m.categoryLabel }}</span>
              </div>
              <div class="wg-desc">{{ m.summary }}</div>
              <div class="wg-actions">
                <button type="button" class="ft-btn on" style="height:24px;padding:0 12px" @click="$emit('add-builtin', m)">添加</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aui-dialog>
  `,
}
