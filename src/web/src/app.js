import { createApp, provide, defineAsyncComponent } from 'vue/dist/vue.esm-bundler.js'
import {
  Alert, AutoComplete, Button, Checkbox, ConfigProvider, Dropdown, Form,
  Input, InputNumber, Modal, Progress, Radio, Select, Spin, Switch, Table, Tag, Upload,
} from 'ant-design-vue'
import {
  SymbolPicker, O2Echarts, QuantWidget, WidgetConfigDrawer, LazyChatVisual, WidgetGalleryModal,
} from './widgets_hub.js'
import { ensureTerminalStyles } from './terminal_styles.js'
import {
  AnimateUIProvider,
  ReducedMotionConfig,
  AuiMenuPop,
  AuiPopover,
  AuiSheet,
  AuiDisclosure,
  AuiBackdrop,
  AuiIconSwap,
  AuiStepSwap,
  AuiMetricNumber,
} from './motion_kit.js'
import {
  AuiMotionLoader,
  registerAuiComponents,
} from './aui_components.js'

import { O2_CTX_KEY } from './core/context.js'
import { O2Empty } from './components/o2_empty.js'
import { SparkLine } from './components/spark_line.js'
import { SplitResizer } from './components/split_resizer.js'
import { FreeGrid } from './components/free_grid.js'

import { AppShellNav } from './views/app_shell_nav.js'
import { ChatView } from './views/chat_view.js'
import { BrowserView } from './views/browser_view.js'
import { DocsModals } from './views/docs_modals.js'
import { DashboardModals } from './views/dashboard_modals.js'

import { useCoreShell } from './composables/use_core_shell.js'
import { useSettings } from './composables/use_settings.js'
import { useChat } from './composables/use_chat.js'
import { useDocs } from './composables/use_docs.js'
import { useBrowser } from './composables/use_browser.js'
import { useDashboard } from './composables/use_dashboard.js'
import { useNews } from './composables/use_news.js'
import { useMarket } from './composables/use_market.js'
import { useAppBoot } from './composables/use_app_boot.js'

// Lazy-loaded heavy domain views & visualization components (ESM code-split chunks)
const DashboardView = defineAsyncComponent(() => import('./views/dashboard_view.js').then((m) => m.DashboardView))
const TradingViewWorkbench = defineAsyncComponent(() => import('./views/tradingview_workbench.js').then((m) => m.TradingViewWorkbench))
const GlobalCardBody = defineAsyncComponent(() => import('./views/global_cards.js').then((m) => m.GlobalCardBody))
const NewsView = defineAsyncComponent(() => import('./views/news_view.js').then((m) => m.NewsView))
const DocsView = defineAsyncComponent(() => import('./views/docs_view.js').then((m) => m.DocsView))
const SettingsView = defineAsyncComponent(() => import('./views/settings_view.js').then((m) => m.SettingsView))

const SectorTreemap = defineAsyncComponent(() => import('./components/sector_treemap.js').then((m) => m.SectorTreemap))
const YieldChart = defineAsyncComponent(() => import('./components/yield_chart.js').then((m) => m.YieldChart))
const EntityNetworkGraph = defineAsyncComponent(() => import('./components/entity_network_graph.js').then((m) => m.EntityNetworkGraph))
const EntityGeoAtlas = defineAsyncComponent(() => import('./geo_atlas.js').then((m) => m.EntityGeoAtlas))
const BacktestLab = defineAsyncComponent(() => import('./quant/index.js').then((m) => m.BacktestLab))

ensureTerminalStyles()

const App = {
  template: `
<animate-ui-provider :tempo="uiTempo">
<reduced-motion-config>
<aui-tooltip-provider :open-delay="220" :close-delay="260">
<a-config-provider :theme="theme" :locale="antdLocale">
<div class="shell" :class="cfg.ui_density ? ('density-' + cfg.ui_density) : 'density-default'">
  <app-shell-nav />
  <div class="main">
    <div class="content" :class="['pane-' + tab, paneOn ? 'switching' : '']">
      <div class="pane-stage">
        <chat-view v-show="tab === 'ask'" />
        <browser-view v-if="tab === 'browser'" />
        <tradingview-workbench v-if="tradingViewAlive" v-show="tab === 'tradingview'" />
        <dashboard-view v-if="dashboardAlive" v-show="tab === 'dashboard'" />
        <backtest-lab
          v-if="backtestAlive"
          v-show="tab === 'backtest'"
          :dark="cfg.ui_theme === 'dark'"
          :watchlist="(marketOverview && marketOverview.watchlist) || []"
          @ask-ai="onAskAiFromWidget"
        />
        <news-view v-if="newsAlive" v-show="tab === 'news'" />
        <docs-view v-if="catalogAlive" v-show="tab === 'catalog'" />
        <settings-view v-if="tab === 'settings'" />
      </div>
    </div>
  </div>
  <docs-modals />
  <dashboard-modals />
</div>
</a-config-provider>
<aui-toaster />
<aui-undo-toaster />
</aui-tooltip-provider>
</reduced-motion-config>
</animate-ui-provider>
`,
  setup() {
    const ctx = {}
    useCoreShell(ctx)
    useSettings(ctx)
    useChat(ctx)
    useDocs(ctx)
    useBrowser(ctx)
    useDashboard(ctx)
    useNews(ctx)
    useMarket(ctx)
    useAppBoot(ctx)
    provide(O2_CTX_KEY, ctx)
    return ctx
  },
}

const app = createApp(App)
app.config.errorHandler = (err, _instance, info) => {
  console.error('[O2 UI Error]', info, err)
}
if (typeof window !== 'undefined') {
  window.addEventListener('unhandledrejection', (ev) => {
    console.warn('[O2 Unhandled Rejection]', ev && ev.reason)
  })
}

// Tree-shaken Ant Design Vue registration (only the 18 component modules actually used)
;[
  Alert, AutoComplete, Button, Checkbox, ConfigProvider, Dropdown, Form,
  Input, InputNumber, Modal, Progress, Radio, Select, Spin, Switch, Table, Tag, Upload,
].forEach((comp) => app.use(comp))

// Animate UI primitives & native components
app.component('animate-ui-provider', AnimateUIProvider)
app.component('reduced-motion-config', ReducedMotionConfig)
app.component('aui-menu-pop', AuiMenuPop)
app.component('aui-popover', AuiPopover)
app.component('aui-sheet', AuiSheet)
app.component('aui-disclosure', AuiDisclosure)
app.component('aui-backdrop', AuiBackdrop)
app.component('aui-icon-swap', AuiIconSwap)
app.component('aui-step-swap', AuiStepSwap)
app.component('aui-metric-number', AuiMetricNumber)
app.component('matrix-loader', AuiMotionLoader)
registerAuiComponents(app)

// Domain views & overlays
app.component('app-shell-nav', AppShellNav)
app.component('chat-view', ChatView)
app.component('browser-view', BrowserView)
app.component('dashboard-view', DashboardView)
app.component('tradingview-workbench', TradingViewWorkbench)
app.component('global-card-body', GlobalCardBody)
app.component('news-view', NewsView)
app.component('docs-view', DocsView)
app.component('settings-view', SettingsView)
app.component('docs-modals', DocsModals)
app.component('dashboard-modals', DashboardModals)

// Shared widgets & visualizations
app.component('o2-empty', O2Empty)
app.component('spark-line', SparkLine)
app.component('sector-treemap', SectorTreemap)
app.component('yield-chart', YieldChart)
app.component('entity-network-graph', EntityNetworkGraph)
app.component('entity-geo-atlas', EntityGeoAtlas)
app.component('backtest-lab', BacktestLab)
app.component('split-resizer', SplitResizer)
app.component('free-grid', FreeGrid)
app.component('symbol-picker', SymbolPicker)
app.component('o2-echarts', O2Echarts)
app.component('quant-widget', QuantWidget)
app.component('widget-config-drawer', WidgetConfigDrawer)
app.component('lazy-chat-visual', LazyChatVisual)
app.component('widget-gallery-modal', WidgetGalleryModal)

app.mount('#app')
