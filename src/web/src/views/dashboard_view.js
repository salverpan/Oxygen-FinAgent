import { useO2Context } from '../core/context.js'

export const DashboardView = {
  name: 'DashboardView',
  setup() {
    return useO2Context()
  },
  template: `
      <div class="dash-shell">
          <div class="ft-cmdbar">
            <symbol-picker
              mode="add"
              :watchlist="marketOverview.watchlist"
              compact
              width="148px"
              :placeholder="L('Search ticker or name…', '搜索代码或名称…')"
              @pick="(it) => dashMarketsMode ? selectMarketSymbol(it) : onDashboardQuickPickSymbol(it)"
              @toggle-watchlist="toggleWatchlistSymbol"
            />
            <span class="ft-sep"></span>
            <div class="ws-tab-strip" role="tablist" :aria-label="L('Dashboard Pages', '看板工作区')" @wheel.prevent="$event.currentTarget.scrollLeft += $event.deltaY">
              <div v-for="ws in (dashboardLayout.workspaces || [])" :key="ws.id"
                   role="tab" tabindex="0" :aria-selected="!dashMarketsMode && dashboardLayout.activeWorkspace === ws.id"
                   :title="ws.name"
                   :class="['ws-tab', 'ws-tab-with-ico', !dashMarketsMode && dashboardLayout.activeWorkspace === ws.id ? 'on' : '']"
                   @click="switchDashboardWorkspace(ws.id)"
                   @keydown.enter.prevent="switchDashboardWorkspace(ws.id)">
                <span class="ws-tab-ico" v-html="ICO.dashboard"></span>
                <input v-if="editingWsKey === 'dash:' + ws.id"
                       v-model="editingWsName"
                       class="ws-tab-input"
                       aria-label="重命名工作区"
                       @click.stop
                       @keydown.enter.prevent="commitWsRename('dash', ws)"
                       @keydown.esc.prevent="cancelWsRename()"
                       @blur="commitWsRename('dash', ws)" />
                <span v-else class="ws-tab-lbl" @dblclick.stop="startWsRename('dash', ws)">{{ ws.name }}</span>
                <button v-if="(dashboardLayout.workspaces || []).length > 1 && editingWsKey !== 'dash:' + ws.id"
                        type="button" class="ws-tab-del" title="删除工作区" aria-label="删除工作区"
                        @click.stop="deleteDashboardWorkspaceById(ws.id)">×</button>
              </div>
              <!-- 行情工作区直接拍平并入同一行页签（消除 mk-subbar 嵌套双层 Tab） -->
              <span v-if="(marketLayout.workspaces || []).length" class="ft-sep" style="margin:0 2px"></span>
              <div v-for="ws in (marketLayout.workspaces || [])" :key="'mkt-' + ws.id"
                   role="tab" tabindex="0" :aria-selected="dashMarketsMode && marketLayout.activeWorkspace === ws.id"
                   :title="ws.name"
                   :class="['ws-tab', 'ws-tab-with-ico', 'ws-tab-markets', dashMarketsMode && marketLayout.activeWorkspace === ws.id ? 'on' : '']"
                   @click="switchMarketWorkspace(ws.id)"
                   @keydown.enter.prevent="switchMarketWorkspace(ws.id)">
                <span class="ws-tab-ico" v-html="ICO.chart"></span>
                <input v-if="editingWsKey === 'mkt:' + ws.id"
                       v-model="editingWsName"
                       class="ws-tab-input"
                       aria-label="重命名工作区"
                       @click.stop
                       @keydown.enter.prevent="commitWsRename('mkt', ws)"
                       @keydown.esc.prevent="cancelWsRename()"
                       @blur="commitWsRename('mkt', ws)" />
                <span v-else class="ws-tab-lbl" @dblclick.stop="startWsRename('mkt', ws)">{{ ws.name }}</span>
                <button v-if="(marketLayout.workspaces || []).length > 1 && editingWsKey !== 'mkt:' + ws.id"
                        type="button" class="ws-tab-del" title="删除工作区" aria-label="删除工作区"
                        @click.stop="deleteMarketWorkspaceById(ws.id)">×</button>
              </div>
            </div>
            <div class="ws-strip-actions">
              <ui-dropdown :trigger="['hover', 'click']" placement="bottomRight">
                <button type="button" class="ft-icon-btn ws-picker-btn"
                        :title="L('All Pages (' + ((dashboardLayout.workspaces || []).length + (marketLayout.workspaces || []).length) + ')', '全部工作区 (' + ((dashboardLayout.workspaces || []).length + (marketLayout.workspaces || []).length) + ')')"
                        aria-label="切换工作区">
                  <span v-html="ICO.caret" style="display:inline-flex"></span>
                  <span class="ws-count ft-mono">{{ (dashboardLayout.workspaces || []).length + (marketLayout.workspaces || []).length }}</span>
                </button>
                <template #overlay>
                  <div class="ws-drop-menu">
                    <div class="ws-drop-head">{{ L('Dashboard Pages', '综合看板') }}</div>
                    <div class="ws-drop-list">
                      <div v-for="ws in (dashboardLayout.workspaces || [])" :key="'dwm-' + ws.id"
                           :class="['ws-drop-item', !dashMarketsMode && dashboardLayout.activeWorkspace === ws.id ? 'on' : '']"
                           @click="switchDashboardWorkspace(ws.id)">
                        <span class="ws-drop-check" v-html="!dashMarketsMode && dashboardLayout.activeWorkspace === ws.id ? ICO.check : ''"></span>
                        <span class="ws-drop-name">{{ ws.name }}</span>
                        <button v-if="(dashboardLayout.workspaces || []).length > 1" type="button"
                                class="ws-drop-del" title="删除" @click.stop="deleteDashboardWorkspaceById(ws.id)">×</button>
                      </div>
                    </div>
                    <div class="ws-drop-head" style="border-top:1px solid var(--border);margin-top:4px;padding-top:6px">{{ L('Market Views', '行情视图') }}</div>
                    <div class="ws-drop-list">
                      <div v-for="ws in (marketLayout.workspaces || [])" :key="'mwm-' + ws.id"
                           :class="['ws-drop-item', dashMarketsMode && marketLayout.activeWorkspace === ws.id ? 'on' : '']"
                           @click="switchMarketWorkspace(ws.id)">
                        <span class="ws-drop-check" v-html="dashMarketsMode && marketLayout.activeWorkspace === ws.id ? ICO.check : ''"></span>
                        <span class="ws-drop-name">{{ ws.name }}</span>
                        <button v-if="(marketLayout.workspaces || []).length > 1" type="button"
                                class="ws-drop-del" title="删除" @click.stop="deleteMarketWorkspaceById(ws.id)">×</button>
                      </div>
                    </div><div style="border-top:1px solid var(--border);margin-top:4px;padding-top:4px;display:flex;flex-direction:column;gap:2px">
                      <button type="button" class="ws-drop-add" @click="dashMarketsMode ? createMarketWorkspace() : createDashboardWorkspace()">
                        <span v-html="ICO.plus" style="display:inline-flex;width:12px;height:12px"></span>
                        <span>{{ dashMarketsMode ? L('New Market View', '新建行情视图') : L('New Page', '新建看板工作区') }}</span>
                      </button>
                      <button type="button" class="ws-drop-add" @click="dashMarketsMode ? (compactWorkspaceWidgets(activeMarketWorkspaceObj), saveMarketLayout()) : (compactWorkspaceWidgets(activeWorkspaceObj), saveDashboardLayout())">
                        <span>{{ L('Auto Align Widgets', '自动对齐模块') }}</span>
                      </button>
                      <button type="button" class="ws-drop-add" @click="dashMarketsMode ? resetMarketLayout() : resetDashboardLayout()">
                        <span>{{ L('Reset Default Layout', '恢复默认布局') }}</span>
                      </button>
                    </div>
                  </div>
                </template>
              </ui-dropdown>
              <button type="button" class="ft-icon-btn" style="width:24px;height:24px"
                      :title="dashMarketsMode ? L('New Market View', '新建行情视图') : L('New Page', '新建工作区')"
                      :aria-label="dashMarketsMode ? L('New Market View', '新建行情视图') : L('New Page', '新建工作区')"
                      @click="dashMarketsMode ? createMarketWorkspace() : createDashboardWorkspace()" v-html="ICO.plus"></button>
            </div>

            <div class="ft-tools-group">
                              <button type="button" class="ft-icon-btn"
                        :title="L('Add Widget', '添加模块')" :aria-label="L('Add Widget', '添加模块')"
                        @click="openWidgetGallery(dashMarketsMode ? 'markets' : 'dashboard')"
                        v-html="ICO.widgetAdd"></button>
                <button v-if="!dashMarketsMode" type="button"
                        :class="['ft-icon-btn', !dashboardLayout.locked ? 'warn-on' : '']"
                        :aria-pressed="!dashboardLayout.locked"
                        :title="dashboardLayout.locked ? L('Layout locked — click to unlock', '已锁定布局，点击解锁编辑') : L('Editing — click to lock layout', '编辑中，点击锁定布局')"
                        :aria-label="dashboardLayout.locked ? L('Unlock Layout', '解锁布局') : L('Lock Layout', '锁定布局')"
                        @click="toggleDashboardLock()"
                        v-html="dashboardLayout.locked ? ICO.lock : ICO.unlock"></button>
                <button v-else type="button"
                        :class="['ft-icon-btn', !marketLayout.locked ? 'warn-on' : '']"
                        :aria-pressed="!marketLayout.locked"
                        :title="marketLayout.locked ? L('Layout locked — click to unlock', '已锁定布局，点击解锁编辑') : L('Editing — click to lock layout', '编辑中，点击锁定布局')"
                        :aria-label="marketLayout.locked ? L('Unlock Layout', '解锁布局') : L('Lock Layout', '锁定布局')"
                        @click="toggleMarketLock()"
                        v-html="marketLayout.locked ? ICO.lock : ICO.unlock"></button>
                <button v-if="!dashMarketsMode" type="button" :class="['ft-icon-btn', dashCompact ? 'on' : '']"
                        :aria-pressed="dashCompact" :title="L('Compact Layout', '紧凑布局')" :aria-label="L('Compact Layout', '紧凑布局')"
                        @click="dashCompact = !dashCompact" v-html="ICO.compact"></button>
                <button v-else type="button" :class="['ft-icon-btn', mktCompact ? 'on' : '']"
                        :aria-pressed="mktCompact" :title="L('Compact Layout', '紧凑布局')" :aria-label="L('Compact Layout', '紧凑布局')"
                        @click="mktCompact = !mktCompact" v-html="ICO.compact"></button>
                <button v-if="!dashMarketsMode" type="button" :class="['ft-icon-btn', dashPulseOpen ? 'on' : '']"
                        :aria-pressed="dashPulseOpen" :title="L('Inspector', '检查器')" :aria-label="L('Toggle Inspector', '切换检查器')"
                        @click="dashPulseOpen = !dashPulseOpen" v-html="ICO.panelRight"></button>
                <button v-else type="button" :class="['ft-icon-btn', mktDetailOpen ? 'on' : '']"
                        :aria-pressed="mktDetailOpen" :title="L('Symbol Inspector', '检查器')" :aria-label="L('Toggle Symbol Inspector', '切换详情检查器')"
                        @click="mktDetailOpen = !mktDetailOpen" v-html="ICO.panelRight"></button>
                <span class="ft-sep"></span>
              
              <button type="button" :class="['ft-icon-btn', (newsFetching || marketLoading) ? 'on' : '']"
                      :title="L('Refresh', '刷新')" :aria-label="L('Refresh', '刷新')"
                      @click="dashMarketsMode ? refreshMarketAll() : refreshDashboardAll()" v-html="ICO.reload"></button>
            </div>
          </div>

          <template v-if="!dashMarketsMode">

          <!-- 行情与快讯联合滚动带 -->
          <div class="ft-ticker">
            <div class="dash-ticker-track">
              <div v-if="(marketOverview.ribbon || []).length || newsItems.length" class="dash-ticker-marquee slow">
                <div v-for="dup in 2" :key="'mix-g-' + dup" class="dash-ticker-group" :aria-hidden="dup === 2 ? 'true' : undefined">
                  <span v-for="tk in (marketOverview.ribbon || [])" :key="'mtk-' + dup + '-' + tk.secid"
                        class="dash-ticker-item ft-mono" @click="openMarketDetail(tk)">
                    <span style="font-weight:600">{{ tk.symbol }}</span>
                    <span>{{ fmtPrice(tk.price) }}</span>
                    <span :style="{ color: (tk.pct || 0) > 0 ? 'var(--up)' : ((tk.pct || 0) < 0 ? 'var(--down)' : 'var(--muted-foreground)') }">
                      {{ fmtPct(tk.pct) }}
                    </span>
                  </span>
                  <span v-for="tk in newsItems.slice(0, 10)" :key="'tk-' + dup + '-' + tk.id"
                        class="dash-ticker-item" @click="tab = 'news'; selectNewsItem(tk)">
                    <span class="ft-mono hint">{{ formatNewsTime(tk.published_at) }}</span>
                    <span data-i18n-skip>{{ newsTitle(tk).slice(0, isEn ? 68 : 44) }}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div class="ft-dash-body">
            <div class="ft-dash-main" :class="{ compact: dashCompact }">
              <free-grid
                :items="activeDashboardWidgets"
                :cols="24"
                :row-height="dashCompact ? 22 : 26"
                :gap="dashCompact ? 4 : 8"
                :locked="!!dashboardLayout.locked"
                v-model:maximized-id="dashMaximizedId"
                @layout-commit="saveDashboardLayoutDebounced"
              >
                <template #item="{ widget: w, isMaximized, toggleMaximize, startDrag }">
                  <!-- Self-hosted built-in cards (zero generic host shell; native prototype header + hover grid controls) -->
                  <div v-if="isSelfHostedWidget(w)" class="o2c-card">
                    <div class="o2c-hd" @pointerdown="startDrag($event)" @dblclick="toggleMaximize()">
                      <div class="o2c-hd-l">
                        <h3 class="o2c-title">{{ displayWidgetTitle(w) }}</h3>
                        <div class="o2c-hover-acts" @pointerdown.stop @dblclick.stop>
                          <button type="button" class="o2c-ico-btn" :title="isMaximized ? '还原' : '放大'" :aria-label="isMaximized ? '还原' : '放大'"
                                  @click.stop="toggleMaximize()" v-html="isMaximized ? ICO.minimize : ICO.maximize"></button>
                          <aui-dropdown :items="widgetHeadMenuItems('dashboard', w)" align="start" @select="(ev) => onWidgetHeadMenu(ev, 'dashboard', w)">
                            <button type="button" class="o2c-ico-btn" title="更多操作" aria-label="更多操作" v-html="ICO.more"></button>
                          </aui-dropdown>
                        </div>
                      </div>
                      <div class="o2c-hd-r" @pointerdown.stop @dblclick.stop>
                        <template v-if="w.type === 'sector_heatmap'">
                          <div class="o2c-tabs">
                            <button v-for="rg in [{id:'cn',l:'A股申万'},{id:'us',l:'美股 GICS'},{id:'global',l:'全球 14 国'}]" :key="'dsr-' + rg.id"
                                    type="button" :class="['o2c-tab', sectorRegion === rg.id ? 'on' : '']"
                                    @click="loadMarketSectors(false, rg.id)">{{ rg.l }}</button>
                          </div>
                        </template>
                        <template v-else-if="w.type === 'security_fundamentals'">
                          <symbol-picker
                            :model-value="secFundamentalsSecid"
                            :label="(secFundamentals && secFundamentals.symbol) || '切换标的'"
                            :watchlist="marketOverview.watchlist"
                            compact
                            width="92px"
                            @pick="(it) => loadSecFundamentals(it.secid, true)"
                            @toggle-watchlist="toggleWatchlistSymbol"
                          />
                          <div class="o2c-tabs">
                            <button type="button" :class="['o2c-tab', (w.config && w.config.secTab) !== 'filings' ? 'on' : '']"
                                    @click="onUpdateWidgetConfig('dashboard', w.id, { secTab: 'val' })">核心指标</button>
                            <button type="button" :class="['o2c-tab', (w.config && w.config.secTab) === 'filings' ? 'on' : '']"
                                    @click="onUpdateWidgetConfig('dashboard', w.id, { secTab: 'filings' })">公告披露</button>
                          </div>
                        </template>
                        <template v-else-if="w.type === 'econ_calendar'">
                          <div class="o2c-tabs">
                            <button type="button" :class="['o2c-tab', (w.config && w.config.calFilter) !== 'earnings' ? 'on' : '']"
                                    @click="onUpdateWidgetConfig('dashboard', w.id, { calFilter: 'macro' })">宏观</button>
                            <button type="button" :class="['o2c-tab', (w.config && w.config.calFilter) === 'earnings' ? 'on' : '']"
                                    @click="onUpdateWidgetConfig('dashboard', w.id, { calFilter: 'earnings' })">财报</button>
                          </div>
                        </template>
                        <template v-else-if="w.type === 'portfolio_monitor'">
                          <div class="o2c-tabs">
                            <button v-for="cc in ['CNY', 'USD']" :key="'dpccy-' + cc" type="button"
                                    :class="['o2c-tab ft-mono', portfolioBaseCcy === cc ? 'on' : '']"
                                    @click="loadPortfolio(cc)">{{ cc }}</button>
                          </div>
                          <button type="button" class="o2c-add-btn" title="添加持仓" aria-label="添加持仓" @click.stop="openPortfolioAdd(null)" v-html="ICO.plus"></button>
                        </template>
                      </div>
                    </div>

                    <div v-if="w.type === 'sector_heatmap'" class="o2c-bd">
                      <div v-if="marketSectors.length && !sectorsLoading" style="flex:1;min-height:0;display:flex;position:relative">
                        <sector-treemap :items="marketSectors" :config="w.config || {}" :theme="cfg.ui_theme" :region="sectorRegion" height="100%" @pick="onPickSector" />
                      </div>
                      <div v-else class="o2-skel-heat" aria-hidden="true">
                        <span v-for="i in 6" :key="'dsh-' + i" class="o2-skel"></span>
                      </div>
                    </div>
                    <global-card-body v-else :widget="w" scope="dashboard" />
                  </div>

                  <!-- Host shell for AI-generated & non-migrated widgets -->
                  <template v-else>
                  <div class="ft-panel-head" :data-wtype="w.type"
                       @pointerdown="startDrag($event)"
                       @dblclick="toggleMaximize()">
                    <div class="ft-panel-title">
                      <span class="ft-panel-title-txt">{{ displayWidgetTitle(w) }}</span>
                      <!-- Inline compact KPI / meta lifted from old 2nd header bars -->
                      <template v-if="w.type === 'macro_curve' && macroSpreadSummary">
                        <span class="ft-panel-head-meta ft-mono">
                          <span>10Y−2Y</span>
                          <b :style="{ color: macroSpreadSummary.s10_2 < 0 ? 'var(--down)' : 'var(--up)' }">{{ macroSpreadSummary.s10_2 >= 0 ? '+' : '' }}{{ macroSpreadSummary.s10_2 }}bp</b>
                          <span class="hint">{{ macroSpreadSummary.s10_2 < 0 ? '倒挂' : (macroSpreadSummary.s10_2 < 25 ? '平坦' : '陡峭') }}</span>
                        </span>
                      </template>
                      <template v-else-if="w.type === 'entity_pulse'">
                        <span class="ft-panel-head-meta ft-mono hint">{{ newsEntities.length }} 实体</span>
                      </template>
                      <template v-else-if="w.type === 'connector_hub'">
                        <span class="ft-panel-head-meta ft-mono hint">{{ readyConnectorCount }}/{{ (cfg.api_connectors || []).length }} 就绪</span>
                      </template>
                      <template v-else-if="w.type === 'live_wire'">
                        <span class="ft-panel-head-meta ft-mono hint">{{ liveWireItemsFor(w).length }}/{{ newsStatus.items_total || 0 }}</span>
                      </template>
                      <template v-else-if="w.type === 'global_market_board'">
                        <span class="ft-panel-head-meta ft-mono hint">{{ globalBoardItems(w).length }}</span>
                      </template>
                      <template v-else-if="w.type === 'vol_credit_regime' && ((w.config && w.config.mode) || 'regime') === 'regime'">
                        <span class="ft-panel-head-meta ft-mono"
                              :style="{ color: volRegime.regime_tone === 'up' ? 'var(--up)' : (volRegime.regime_tone === 'down' ? 'var(--down)' : 'var(--muted-foreground)') }">
                          {{ volRegime.regime_score }} · {{ volRegime.regime_label_en }}
                        </span>
                      </template>
                      <template v-else-if="w.type === 'custom_echarts' && getCustomCardMeta(w)">
                        <span class="ft-panel-head-meta ft-mono">
                          <b v-if="getCustomCardMeta(w).kpi" style="color:var(--foreground)">{{ getCustomCardMeta(w).kpi }}</b>
                          <span v-if="getCustomCardMeta(w).delta"
                                :style="{ color: getCustomCardMeta(w).isUp ? 'var(--up)' : (getCustomCardMeta(w).isDown ? 'var(--down)' : 'var(--muted-foreground)') }">{{ getCustomCardMeta(w).delta }}</span>
                        </span>
                      </template>
                    </div>
                    <div class="ft-panel-acts" @pointerdown.stop @dblclick.stop>
                      <!-- At most 1 quiet inline control lifted from deleted sub-bars -->
                      <template v-if="w.type === 'watchlist_slot'">
                        <aui-dropdown :items="klineIntervalMenuItems(getDashWlInterval(w))" align="end" @select="(ev) => setDashWlInterval(w, ev.key)">
                          <button type="button" class="ft-head-trigger ft-mono">{{ getDashWlInterval(w) === '1M' ? '1M' : getDashWlInterval(w).toUpperCase() }} ▾</button>
                        </aui-dropdown>
                        <aui-dropdown :items="klineIndicatorMenuItems(w)" align="end" @select="(ev) => onToggleKlineIndicator('dashboard', w, ev.key)">
                          <button type="button" class="ft-head-trigger">指标 ▾</button>
                        </aui-dropdown>
                      </template>
                      <template v-else-if="w.type === 'global_market_board'">
                        <aui-dropdown :items="globalBoardMenuItems(w)" align="end" @select="(ev) => onUpdateWidgetConfig('dashboard', w.id, { board: ev.key })">
                          <button type="button" class="ft-head-trigger">{{ globalBoardTabLabel(w) }} ▾</button>
                        </aui-dropdown>
                      </template>
                      <template v-else-if="w.type === 'sector_heatmap'">
                        <div class="o2-text-tabs">
                          <button v-for="rg in [{id:'cn',l:'A股申万'},{id:'us',l:'美股 GICS'},{id:'global',l:'全球 14 国'}]" :key="'dsr-' + rg.id"
                                  type="button" :class="['o2-text-tab', sectorRegion === rg.id ? 'on' : '']"
                                  @click="loadMarketSectors(false, rg.id)">{{ rg.l }}</button>
                        </div>
                      </template>
                      <template v-else-if="w.type === 'rebased_compare'">
                        <aui-dropdown :items="rebasedGroupMenuItems(w)" align="end" @select="(ev) => onUpdateWidgetConfig('dashboard', w.id, { group: ev.key })">
                          <button type="button" class="ft-head-trigger">{{ rebasedGroupLabel(w) }} ▾</button>
                        </aui-dropdown>
                        <div class="o2-text-tabs">
                          <button v-for="lim in [30, 60, 90, 180]" :key="'drl-' + lim" type="button"
                                  :class="['o2-text-tab', Number((w.config && w.config.rebasedLimit) || 90) === lim ? 'on' : '']"
                                  @click="onUpdateWidgetConfig('dashboard', w.id, { rebasedLimit: lim })">{{ lim }}D</button>
                        </div>
                      </template>
                      <template v-else-if="w.type === 'formula_spread'">
                        <aui-dropdown :items="formulaPresetMenuItems(w)" align="end" @select="(ev) => onUpdateWidgetConfig('dashboard', w.id, { preset: ev.key })">
                          <button type="button" class="ft-head-trigger">{{ formulaPresetLabel(w) }} ▾</button>
                        </aui-dropdown>
                      </template>
                      <template v-else-if="w.type === 'cross_asset_compare'">
                        <div class="o2-text-tabs">
                          <button type="button" :class="['o2-text-tab', ((w.config && w.config.mode) || 'rebased') === 'rebased' ? 'on' : '']"
                                  @click="onUpdateWidgetConfig('dashboard', w.id, { mode: 'rebased' })">归一化</button>
                          <button type="button" :class="['o2-text-tab', (w.config && w.config.mode) === 'spread' ? 'on' : '']"
                                  @click="onUpdateWidgetConfig('dashboard', w.id, { mode: 'spread' })">比价</button>
                        </div>
                      </template>
                      <template v-else-if="w.type === 'style_factor'">
                        <div class="o2-text-tabs">
                          <button type="button" :class="['o2-text-tab', ((w.config && w.config.styleView) || 'radar') === 'radar' ? 'on' : '']"
                                  @click="onUpdateWidgetConfig('dashboard', w.id, { styleView: 'radar' })">雷达</button>
                          <button type="button" :class="['o2-text-tab', (w.config && w.config.styleView) === 'rank' ? 'on' : '']"
                                  @click="onUpdateWidgetConfig('dashboard', w.id, { styleView: 'rank' })">排行</button>
                          <button type="button" :class="['o2-text-tab', (w.config && w.config.styleView) === 'bar' ? 'on' : '']"
                                  @click="onUpdateWidgetConfig('dashboard', w.id, { styleView: 'bar' })">动量</button>
                        </div>
                      </template>
                      <template v-else-if="w.type === 'econ_calendar'">
                        <div class="o2-text-tabs">
                          <button type="button" :class="['o2-text-tab', (w.config && w.config.calFilter) !== 'earnings' ? 'on' : '']"
                                  @click="onUpdateWidgetConfig('dashboard', w.id, { calFilter: 'macro' })">宏观</button>
                          <button type="button" :class="['o2-text-tab', (w.config && w.config.calFilter) === 'earnings' ? 'on' : '']"
                                  @click="onUpdateWidgetConfig('dashboard', w.id, { calFilter: 'earnings' })">财报</button>
                        </div>
                      </template>
                      <template v-else-if="w.type === 'vol_credit_regime'">
                        <div class="o2-text-tabs">
                          <button type="button" :class="['o2-text-tab', ((w.config && w.config.mode) || 'regime') === 'regime' ? 'on' : '']"
                                  @click="onUpdateWidgetConfig('dashboard', w.id, { mode: 'regime' })">波动信用</button>
                          <button type="button" :class="['o2-text-tab', (w.config && w.config.mode) === 'radar' ? 'on' : '']"
                                  @click="onUpdateWidgetConfig('dashboard', w.id, { mode: 'radar' })">跨市场预警</button>
                        </div>
                      </template>
                      <template v-else-if="w.type === 'security_fundamentals'">
                        <symbol-picker
                          :model-value="secFundamentalsSecid"
                          :label="(secFundamentals && secFundamentals.symbol) || '切换标的'"
                          :watchlist="marketOverview.watchlist"
                          compact
                          width="92px"
                          @pick="(it) => loadSecFundamentals(it.secid, true)"
                          @toggle-watchlist="toggleWatchlistSymbol"
                        />
                        <div class="o2-text-tabs">
                          <button type="button" :class="['o2-text-tab', (w.config && w.config.secTab) !== 'filings' ? 'on' : '']"
                                  @click="onUpdateWidgetConfig('dashboard', w.id, { secTab: 'val' })">核心指标</button>
                          <button type="button" :class="['o2-text-tab', (w.config && w.config.secTab) === 'filings' ? 'on' : '']"
                                  @click="onUpdateWidgetConfig('dashboard', w.id, { secTab: 'filings' })">公告披露</button>
                        </div>
                      </template>
                      <template v-else-if="w.type === 'portfolio_monitor'">
                        <div class="o2-text-tabs">
                          <button v-for="cc in ['CNY', 'USD']" :key="'dpccy-' + cc" type="button"
                                  :class="['o2-text-tab ft-mono', portfolioBaseCcy === cc ? 'on' : '']"
                                  @click="loadPortfolio(cc)">{{ cc }}</button>
                        </div>
                        <button type="button" class="ft-ico-btn" title="添加持仓" aria-label="添加持仓" @click.stop="openPortfolioAdd(null)" v-html="ICO.plus"></button>
                      </template>
                      <template v-else-if="w.type === 'geo_odds'">
                        <div class="o2-text-tabs">
                          <button v-for="tg in [{id:'all',l:'全部'},{id:'geopolitics',l:'地缘'},{id:'economy',l:'宏观'}]" :key="tg.id"
                                  type="button" :class="['o2-text-tab', ((w.config && w.config.tag) || 'all') === tg.id ? 'on' : '']"
                                  @click="onUpdateWidgetConfig('dashboard', w.id, { tag: tg.id })">{{ tg.l }}</button>
                        </div>
                      </template>
                      <template v-else-if="w.type === 'entity_pulse'">
                        <div class="o2-text-tabs">
                          <button v-for="opt in [{ h: 24, l: '24H' }, { h: 168, l: '7D' }, { h: 720, l: '30D' }]"
                                  :key="'eph-' + opt.h" type="button"
                                  :class="['o2-text-tab', entityPulseHours === opt.h ? 'on' : '']"
                                  @click="setEntityPulseHours(opt.h)">{{ opt.l }}</button>
                        </div>
                      </template>
                      <template v-else-if="w.type === 'live_wire'">
                        <aui-dropdown :items="liveWireFilterItems(w)" align="end" @select="(ev) => onLiveWireFilter('dashboard', w, ev.key)">
                          <button type="button" :class="['ft-head-trigger', liveWireFilterLabel(w) !== '筛选' ? 'on' : '']">{{ liveWireFilterLabel(w) }} ▾</button>
                        </aui-dropdown>
                      </template>
                      <button type="button" class="ft-ico-btn" :title="isMaximized ? '还原' : '放大'" :aria-label="isMaximized ? '还原' : '放大'"
                              @click.stop="toggleMaximize()" v-html="isMaximized ? ICO.minimize : ICO.maximize"></button>
                      <aui-dropdown :items="widgetHeadMenuItems('dashboard', w)" align="end" @select="(ev) => onWidgetHeadMenu(ev, 'dashboard', w)">
                        <button type="button" class="ft-ico-btn" title="更多操作" aria-label="更多操作" v-html="ICO.more"></button>
                      </aui-dropdown>
                    </div>
                  </div>

                  <!-- Watchlist + Live K-Line -->
                  <div v-if="w.type === 'watchlist_slot'" class="ft-panel-body" style="padding:6px 8px;overflow:hidden">
                    <div class="wl-split">
                      <div class="wl-list" :style="{ width: dashWatchlistWidth + 'px' }">
                        <div class="wl-search-bar">
                          <symbol-picker
                            mode="add"
                            :watchlist="marketOverview.watchlist"
                            compact
                            placeholder="添加自选…"
                            @pick="(it) => addSymbolToWatchlistAndPick(it, w)"
                            @toggle-watchlist="toggleWatchlistSymbol"
                          />
                        </div>
                        <div v-for="item in (marketOverview.watchlist || [])" :key="'dwl-' + w.id + '-' + item.secid"
                             :class="['wl-row', getDashWlSelected(w) && getDashWlSelected(w).secid === item.secid ? 'on' : '']"
                             @mouseenter="prefetchKlineSymbol(item, getDashWlInterval(w))"
                             @click="selectDashWatchItemFor(w, item)">
                          <div style="min-width:0;overflow:hidden">
                            <div style="font-weight:600;color:var(--foreground);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">{{ item.name }}</div>
                            <div class="ft-mono hint" style="font-size:10px">{{ item.symbol }}</div>
                          </div>
                          <span class="ft-mono" style="font-weight:600;white-space:nowrap">{{ fmtPrice(item.price) }}</span>
                          <span class="ft-mono" style="white-space:nowrap" :style="{ fontWeight: 600, color: (item.pct || 0) > 0 ? 'var(--up)' : ((item.pct || 0) < 0 ? 'var(--down)' : 'var(--muted-foreground)') }">
                            {{ fmtPct(item.pct) }}
                          </span>
                          <span class="wl-row-acts">
                            <button type="button" class="wl-pin-btn" title="置顶" aria-label="置顶"
                                    @click.stop="pinWatchlistSymbol(item)">↑</button>
                            <button type="button" class="wl-del-btn" title="移除" aria-label="移除"
                                    @click.stop="toggleWatchlistSymbol(item)">×</button>
                          </span>
                        </div>
                      </div>
                      <split-resizer direction="v" v-model="dashWatchlistWidth" :min="145" :max="380" @commit="saveDashboardLayoutDebounced" />
                      <div class="wl-chart-col">
                        <div class="wl-chart-head wl-chart-readout">
                          <b style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">{{ (getDashKlineData(w) && getDashKlineData(w).name) || (getDashWlSelected(w) && getDashWlSelected(w).name) || '-' }}</b>
                          <span class="ft-mono hint">{{ (getDashWlSelected(w) && getDashWlSelected(w).symbol) || '' }}</span>
                          <span v-if="getDashKlineData(w) && getDashKlineData(w).price != null" class="ft-mono" style="margin-left:auto;font-weight:600">
                            {{ fmtPrice(getDashKlineData(w).price) }}
                            <span :style="{ color: (getDashKlineData(w).pct || 0) >= 0 ? 'var(--up)' : 'var(--down)', marginLeft: '4px' }">{{ fmtPct(getDashKlineData(w).pct) }}</span>
                          </span>
                        </div>
                        <div style="flex:1;min-height:0;position:relative">
                          <tradingview-workbench
                            embedded
                            :instance-id="'dash_wl_' + w.id"
                            :initial-secid="(getDashWlSelected(w) && getDashWlSelected(w).secid) || ''"
                            :initial-symbol="(getDashWlSelected(w) && getDashWlSelected(w).symbol) || ''"
                            :initial-name="(getDashWlSelected(w) && getDashWlSelected(w).name) || ''"
                            :initial-interval="getDashWlInterval(w)" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Sector Heatmap (Treemap + Breadth Bar) -->
                  <div v-else-if="w.type === 'sector_heatmap'" class="ft-panel-body" style="padding:10px 12px;gap:0;overflow:hidden">
                    <div v-if="marketSectors.length && !sectorsLoading" style="flex:1;min-height:0;display:flex;position:relative">
                      <sector-treemap :items="marketSectors" :config="w.config || {}" :theme="cfg.ui_theme" :region="sectorRegion" height="100%" @pick="onPickSector" />
                    </div>
                    <div v-else class="o2-skel-heat" aria-hidden="true">
                      <span v-for="i in 6" :key="'dsh-' + i" class="o2-skel"></span>
                    </div>
                  </div>

                  <!-- Macro Yields & FX Matrix (Single-header card: .mc-spread-bar lifted to header) -->
                  <div v-else-if="w.type === 'macro_curve'" class="ft-panel-body" style="padding:6px 8px;gap:6px;overflow-y:auto">
                    <div v-if="macroData.treasury && macroData.treasury.rates && macroData.treasury.rates.length"
                         style="flex:1 1 110px;min-height:96px;display:flex;position:relative">
                      <yield-chart :rates="macroData.treasury.rates" :theme="cfg.ui_theme" height="100%" />
                    </div>
                    <div v-else class="o2-skel-chart-inline" aria-hidden="true">
                      <div class="o2-skel-bars">
                        <span v-for="(h, bi) in [38,52,64,74,80,72,66,70]" :key="'dmc-' + bi"
                              class="o2-skel" :style="{ height: h + '%' }"></span>
                      </div>
                      <span class="o2-skel" style="width:100%;height:7px"></span>
                    </div>
                    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(84px,1fr));gap:5px;flex:none">
                      <div v-for="fx in macroFxGrid" :key="fx.pair"
                           style="padding:5px 7px;border:1px solid var(--fin-border);border-radius:6px;background:var(--fin-card-subtle);min-width:0">
                        <div class="ft-mono hint" style="font-size:10px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">{{ fx.pair }}</div>
                        <div class="ft-mono" style="font-size:12px;font-weight:700;color:var(--foreground);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">{{ fx.val }}</div>
                      </div>
                    </div>
                  </div>

                  <!-- Geopolitics Polymarket (Single-header card: .pm-bar lifted to header) -->
                  <div v-else-if="w.type === 'geo_odds'" class="ft-panel-body pm-body">
                    <div class="pm-list">
                      <div v-for="ev in (geoData.events || []).filter(e => !w.config || !w.config.tag || w.config.tag === 'all' || e.tag === w.config.tag).slice(0, (w.config && Number(w.config.limit)) || 12)"
                           :key="ev.id" class="pm-item">
                        <div class="pm-head" @click="openNewsInBrowser(ev.url)" :title="geoTitle(ev)">
                          <span class="pm-title">{{ geoTitle(ev) }}</span>
                          <span class="pm-vol ft-mono">\${{ fmtCompact(ev.volume24h) }}</span>
                        </div>
                        <!-- Multi-outcome event: show explicit option labels + probability bars -->
                        <div v-if="!ev.is_binary && ev.outcomes && ev.outcomes.length" class="pm-opts">
                          <div v-for="(opt, oIdx) in ev.outcomes.slice(0, geoExpandedIds[ev.id] ? 5 : (isMaximized ? 3 : 2))"
                               :key="ev.id + '-o-' + oIdx" class="pm-opt-row" @click="openNewsInBrowser(ev.url)">
                            <div class="pm-opt-top">
                              <span class="pm-opt-lbl" :title="opt.label_orig || opt.label">{{ geoOutcome(opt) }}</span>
                              <span class="pm-opt-pct ft-mono"
                                    :style="{ color: oIdx === 0 ? (opt.pct >= 65 ? 'var(--up)' : 'var(--fin-tint)') : 'var(--muted-foreground)' }">
                                {{ opt.pct }}%
                              </span>
                            </div>
                            <div class="pm-bar-track">
                              <div class="pm-bar-fill"
                                   :style="{ width: Math.max(1.5, Math.min(100, opt.pct || 0)) + '%', background: oIdx === 0 ? (opt.pct >= 65 ? 'var(--up)' : 'var(--fin-tint)') : 'var(--muted-foreground)', opacity: oIdx === 0 ? 0.85 : 0.35 }"></div>
                            </div>
                          </div>
                          <button v-if="(ev.outcomes.length > (isMaximized ? 3 : 2)) || (ev.total_outcomes > ev.outcomes.length)"
                                  type="button" class="pm-more-btn"
                                  @click.stop="toggleGeoExpand(ev.id)">
                            {{ geoExpandedIds[ev.id] ? '收起选项' : ('展开更多 · 共 ' + (ev.total_outcomes || ev.outcomes.length) + ' 项') }}
                          </button>
                        </div>
                        <!-- Binary Yes/No event or legacy fallback -->
                        <div v-else class="pm-opts">
                          <div class="pm-opt-row" @click="openNewsInBrowser(ev.url)">
                            <div class="pm-opt-top">
                              <span class="pm-opt-lbl pm-bin-tag"
                                    :title="ev.is_binary === true ? L('Binary: Yes', '二元预测：是') : L('Restart backend to load options', '需重启后端服务以加载多选项详情')">
                                {{ ev.is_binary === true ? L('Yes', '是 (Yes)') : (geoTopOutcome(ev) || L('Leading Prob', '领先概率')) }}
                              </span>
                              <span class="pm-opt-pct ft-mono"
                                    :style="{ color: (ev.yes_pct || 0) >= 65 ? 'var(--up)' : ((ev.yes_pct || 0) >= 35 ? '#d97706' : 'var(--fin-tint)') }">
                                {{ ev.yes_pct != null ? (ev.yes_pct + '%') : '-' }}
                              </span>
                            </div>
                            <div class="pm-bar-track">
                              <div class="pm-bar-fill"
                                   :style="{ width: Math.max(1.5, Math.min(100, ev.yes_pct || 0)) + '%', background: (ev.yes_pct || 0) >= 65 ? 'var(--up)' : ((ev.yes_pct || 0) >= 35 ? '#f59e0b' : 'var(--fin-tint)') }"></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Connector Hub (Single-header card: .ch-summary lifted to header) -->
                  <div v-else-if="w.type === 'connector_hub'" class="ft-panel-body ch-body">
                    <div class="ch-list">
                      <div v-for="c in (cfg.api_connectors || []).slice(0, 24)" :key="'dc-' + c.id"
                           class="ch-row"
                           @click="jumpToConnectorSettings(c.id)">
                        <div class="ch-main">
                          <span class="ch-name" :title="c.name">{{ c.name }}</span>
                          <span class="ch-cat">{{ c.category || 'other' }}</span>
                        </div>
                        <span v-if="c.auth_type === 'none'" class="ch-status ok">直连</span>
                        <span v-else-if="c.api_key_set || c.api_secret_set" class="ch-status blue">已配置</span>
                        <span v-else class="ch-status muted">待配置</span>
                      </div>
                    </div>
                  </div>

                  <!-- Entity Pulse (Single-header card: .ep-toolbar lifted to header) -->
                  <div v-else-if="w.type === 'entity_pulse'" class="ft-panel-body ep-body">
                    <div v-if="!newsEntities.length && !(entityGraph.nodes && entityGraph.nodes.length)"
                         class="hint" style="flex:1;display:flex;align-items:center;justify-content:center;padding:18px 8px;text-align:center">
                      {{ panelRefreshing.entity_pulse ? '加载中…' : '暂无实体数据' }}
                    </div>
                    <div v-else :class="['ep-main', { 'is-max': isMaximized }]">
                      <div class="ep-graph-wrap">
                        <div v-if="panelRefreshing.entity_pulse" class="ep-loading-bar"></div>
                        <entity-geo-atlas
                          :nodes="entityGraph.nodes || []"
                          :edges="entityGraph.edges || []"
                          :countries="entityGraph.countries || []"
                          :events="entityGraph.events || []"
                          :assets="entityGraph.assets || []"
                          :theme="cfg.ui_theme"
                          :highlight-id="entityHoverId"
                          :refresh-tick="entityGraphRefreshTick"
                          :is-maximized="isMaximized"
                          @pick="openEntityDossier"
                          @hover="entityHoverId = $event"
                        />
                      </div>
                      <div class="ep-table-wrap">
                        <table class="ep-table">
                          <colgroup>
                            <col />
                            <col style="width:42px" />
                            <col style="width:56px" />
                            <col style="width:54px" />
                          </colgroup>
                          <thead>
                            <tr>
                              <th>实体</th>
                              <th style="text-align:center">类别</th>
                              <th style="text-align:right">提及</th>
                              <th style="text-align:right">情绪</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr v-for="ent in newsEntities.slice(0, isMaximized ? 24 : 10)" :key="'et-' + ent.id"
                                :class="{ 'is-hl': entityHoverId === ent.id }"
                                @mouseenter="entityHoverId = ent.id"
                                @mouseleave="entityHoverId === ent.id && (entityHoverId = null)"
                                @click="openEntityDossier(ent.canonical_name)">
                              <td>
                                <span class="ep-name-txt" :title="entityName(ent)">{{ entityName(ent) }}</span>
                              </td>
                              <td style="text-align:center">
                                <span class="ep-type-ico" :class="entityTypeMeta(ent.entity_type).cls" :title="entityTypeMeta(ent.entity_type).title" v-html="entityTypeMeta(ent.entity_type).icon"></span>
                              </td>
                              <td class="ft-mono" style="text-align:right">{{ ent.mentions }}</td>
                              <td class="ft-mono" style="text-align:right;font-weight:600"
                                  :style="{ color: ent.net_sentiment > 0.08 ? 'var(--up)' : (ent.net_sentiment < -0.08 ? 'var(--down)' : 'var(--muted-foreground)') }">
                                {{ ent.net_sentiment > 0 ? '+' : '' }}{{ Number(ent.net_sentiment || 0).toFixed(2) }}
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>

                  <!-- Sentiment Gauge -->
                  <div v-else-if="w.type === 'sentiment_gauge'" class="ft-panel-body sg-layout">
                    <div class="sg-dial">
                      <svg viewBox="0 0 220 118" preserveAspectRatio="xMidYMid meet" style="width:min(100%, 210px);height:auto;max-height:122px">
                        <path d="M 20 100 A 90 90 0 0 1 200 100" fill="none" stroke="var(--fin-seg-bg)" stroke-width="13" stroke-linecap="round" />
                        <path d="M 20 100 A 90 90 0 0 1 200 100" fill="none" :stroke="sentimentGauge.color" stroke-width="13" stroke-linecap="round"
                              :stroke-dasharray="sentimentGauge.dash" />
                        <text x="110" y="78" text-anchor="middle" font-size="24" font-weight="700" fill="var(--foreground)">{{ sentimentGauge.score }}</text>
                        <text x="110" y="96" text-anchor="middle" font-size="11" font-weight="600" :fill="sentimentGauge.color">{{ sentimentGauge.label }}</text>
                      </svg>
                    </div>
                    <div class="sg-bars">
                      <div v-for="row in sentimentSignals" :key="row.label" style="display:flex;align-items:center;gap:6px">
                        <span style="width:68px;flex:none;color:var(--muted-foreground);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">{{ row.label }}</span>
                        <div style="flex:1;min-width:0;height:5px;background:var(--fin-seg-bg);border-radius:2.5px;overflow:hidden">
                          <div :style="{ width: row.pct + '%', height: '100%', background: row.color }"></div>
                        </div>
                        <span class="ft-mono" style="width:38px;flex:none;text-align:right">{{ row.val }}</span>
                      </div>
                    </div>
                  </div>

                  <!-- Live Wire (Single-header card: filters lifted to header dropdown) -->
                  <div v-else-if="w.type === 'live_wire'" class="ft-panel-body" style="padding:4px 10px;gap:0">
                    <div style="flex:1;min-height:0;overflow-y:auto">
                      <o2-empty v-if="!liveWireItemsFor(w).length" description="暂无快讯" />
                      <div v-for="it in liveWireItemsFor(w)" :key="'dw-' + w.id + '-' + it.id"
                           style="display:grid;grid-template-columns:76px minmax(0,1fr) auto;align-items:center;gap:8px;padding:5px 2px;border-bottom:1px solid var(--fin-hairline);font-size:12px;cursor:pointer"
                           @click="tab = 'news'; selectNewsItem(it)">
                        <span class="ft-mono hint">{{ formatNewsTime(it.published_at) }}</span>
                        <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--foreground)"
                              :style="{ fontWeight: !it.read ? 600 : 400 }">
                          {{ newsTitle(it) }}
                        </span>
                        <span class="hint lw-row-src" style="font-size:10.5px;max-width:96px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">{{ it.feed_name }}</span>
                      </div>
                    </div>
                  </div>

                  <!-- 24h Desk Note -->
                  <div v-else-if="w.type === 'desk_note'" class="ft-panel-body dn-body">
                    <div v-if="newsBriefLoading" class="dn-skel">
                      <div class="dn-skel-head">正在提炼 24H 全球情报主线…</div>
                      <div class="dn-skel-line w-85"></div>
                      <div class="dn-skel-line w-100"></div>
                      <div class="dn-skel-line w-70"></div>
                      <div class="dn-skel-sep"></div>
                      <div class="dn-skel-line w-92"></div>
                      <div class="dn-skel-line w-60"></div>
                    </div>
                    <div v-else-if="newsBriefText" class="dn-content-wrap">
                      <div class="answer-text dn-prose"
                           v-html="newsBriefHtml"></div>
                      <div v-if="newsBriefMeta && (newsBriefMeta.included_modules || []).length"
                           class="dn-ctx-foot"
                           :title="'已融合看板模块：' + newsBriefMeta.included_modules.join(' · ') + ' + 基础盘面/自选/24H快讯'">
                        <span>已同步「{{ newsBriefMeta.workspace_name || '当前看板' }}」{{ newsBriefMeta.included_modules.length }} 个模块 + 基础盘面</span>
                      </div>
                    </div>
                    <div v-else class="dn-empty">
                      <div class="hint" style="font-size:12px">暂无 24H 全球交易简报</div>
                      <button type="button" class="ft-btn on" style="height:28px;padding:0 14px" @click="loadNewsBrief(true)">
                        <span>立即生成</span>
                      </button>
                    </div>
                  </div>

                  <!-- Global Core Unified & New Modules -->
                  <global-card-body
                    v-else-if="['global_market_board','cross_asset_compare','econ_calendar','vol_credit_regime','security_fundamentals','portfolio_monitor'].includes(w.type)"
                    :widget="w"
                    scope="dashboard"
                  />

                  <div v-else-if="isQuantWidgetType(w.type)" class="ft-panel-body" style="padding:0;gap:0;overflow:hidden">
                    <quant-widget :type="w.type" :widget-id="w.id" :config="w.config || {}" :theme="cfg.ui_theme"
                                  :header-lifted="w.type === 'rebased_compare' || w.type === 'formula_spread'"
                                  :sectors="marketSectors" :chokepoints="geoData.chokepoints"
                                  :custom-widgets="customWidgets" :watchlist="marketOverview.watchlist"
                                  :overview="marketOverview" :macro="macroData" :geo="geoData"
                                  :movers="marketMovers" :news-status="newsStatus" :news-items="newsItems"
                                  @pick-symbol="openMarketDetail"
                                  @pick-marker="onPickKlineNewsMarker"
                                  @ask-ai="onAskAiFromWidget"
                                  @update-thumb="onUpdateCustomThumb"
                                  @update-config="(patch) => onUpdateWidgetConfig('dashboard', w.id, patch)"
                                  @toggle-watchlist="toggleWatchlistSymbol" />
                  </div>

                  <div v-else class="ft-panel-body" style="justify-content:center;align-items:center">
                    <span class="hint">{{ w.type }}</span>
                  </div>
                  </template>
                </template>
              </free-grid>
            </div>

            <split-resizer v-if="dashPulseOpen" direction="v" :reverse="true"
                           v-model="dashPulseWidth" :min="196" :max="480"
                           @commit="saveDashboardLayoutDebounced" />
            <aside v-if="dashPulseOpen" class="ft-pulse-rail" :style="{ width: dashPulseWidth + 'px' }">
              <div class="ft-pulse-sec" :title="'近 ' + (newsStatus.net_tone_window || '24h').toUpperCase() + ' 按事件重要性加权统计（有效样本 ' + (newsStatus.net_tone_samples || 0) + ' 条）'">
                <div class="ft-pulse-lbl">
                  <span>情绪指数 <span class="ft-mono" style="font-size:10px;opacity:.65;margin-left:3px">{{ (newsStatus.net_tone_window || '24h').toUpperCase() }}</span></span>
                  <span :style="{ color: sentimentGauge.color }">{{ sentimentGauge.label }}</span>
                </div>
                <div style="display:flex;align-items:baseline;justify-content:space-between">
                  <span class="ft-mono" style="font-size:20px;font-weight:700;color:var(--foreground)">
                    {{ sentimentGauge.score }}<span style="font-size:12px;font-weight:400;color:var(--muted-foreground)"> / 100</span>
                  </span>
                  <span class="ft-mono hint">{{ newsStatus.net_tone >= 0 ? '+' : '' }}{{ newsStatus.net_tone || 0 }}</span>
                </div>
                <div class="ft-breadth-bar">
                  <div :style="{ width: sentimentGauge.score + '%', background: sentimentGauge.color }"></div>
                </div>
              </div>

              <div class="ft-pulse-sec">
                <div class="ft-pulse-lbl"><span>热门实体</span><span class="ft-mono">{{ newsStatus.entities_total || 0 }}</span></div>
                <div v-for="ent in newsEntities.slice(0, 6)" :key="'pe-' + ent.id"
                     class="ft-mkt-row" style="cursor:pointer" @click="openEntityDossier(ent.canonical_name)">
                  <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--foreground)">{{ entityName(ent) }}</span>
                  <span class="ft-mono" :style="{ color: ent.net_sentiment > 0 ? 'var(--up)' : (ent.net_sentiment < 0 ? 'var(--down)' : 'var(--muted-foreground)') }">
                    {{ ent.mentions }}
                  </span>
                </div>
              </div>

              <div class="ft-pulse-sec">
                <div class="ft-pulse-lbl"><span>交易时段</span><span class="hint ft-mono" style="font-size:10px">{{ localTzLabel }}</span></div>
                <div v-for="mk in marketHours" :key="mk.code" class="ft-mkt-row ft-mono">
                  <span style="font-weight:600;color:var(--foreground)">{{ mk.code }}</span>
                  <span :style="{ color: mk.open ? 'var(--up)' : 'var(--muted-foreground)' }">
                    {{ mk.detail }}
                  </span>
                </div>
              </div>
            </aside>
          </div>

          </template>

          <!-- 行情工作区画布（已移除 mk-subbar 二级页签条，直接复用顶部统一工作区栏） -->
          <div v-else-if="marketsAlive" class="mk-embedded">
          <!-- KPI Cards (Clean Metric Ribbon) -->
          <div class="mk-ribbon">
            <div v-for="card in (marketOverview.ribbon || [])" :key="'rk-' + card.secid"
                 :class="['mk-kpi', mktSelectedSecid === card.secid ? 'on' : '']"
                 @click="selectMarketSymbol(card)">
              <div class="mk-kpi-top">
                <span>{{ card.symbol }}</span>
                <span class="ft-mono" :style="{ color: (card.pct || 0) >= 0 ? 'var(--up)' : 'var(--down)' }">
                  {{ fmtPct(card.pct) }}
                </span>
              </div>
              <div class="mk-kpi-price ft-mono">
                <aui-metric-number :value="card.price" :decimals="Math.abs(Number(card.price) || 0) >= 100 ? 2 : (Math.abs(Number(card.price) || 0) >= 1 ? 2 : 4)" :fallback="fmtPrice(card.price)" />
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:4px">
                <span class="ft-mono hint" style="font-size:11px">{{ (card.chg || 0) >= 0 ? '+' : '' }}{{ fmtPrice(card.chg) }}</span>
              </div>
            </div>
          </div>

          <div class="mk-body">
            <div class="mk-main" :class="{ compact: mktCompact }">
              <free-grid
                :items="activeMarketWidgets"
                :cols="24"
                :row-height="mktCompact ? 22 : 26"
                :gap="mktCompact ? 4 : 8"
                :locked="!!marketLayout.locked"
                v-model:maximized-id="mktMaximizedId"
                @layout-commit="saveMarketLayoutDebounced"
              >
                <template #item="{ widget: w, isMaximized, toggleMaximize, startDrag }">
                  <!-- Self-hosted built-in cards in Markets -->
                  <div v-if="isSelfHostedWidget(w)" class="o2c-card">
                    <div class="o2c-hd" @pointerdown="startDrag($event)" @dblclick="toggleMaximize()">
                      <div class="o2c-hd-l">
                        <h3 class="o2c-title">{{ displayWidgetTitle(w) }}</h3>
                        <div class="o2c-hover-acts" @pointerdown.stop @dblclick.stop>
                          <button type="button" class="o2c-ico-btn" :title="isMaximized ? '还原' : '放大'" :aria-label="isMaximized ? '还原' : '放大'"
                                  @click.stop="toggleMaximize()" v-html="isMaximized ? ICO.minimize : ICO.maximize"></button>
                          <aui-dropdown :items="widgetHeadMenuItems('markets', w)" align="start" @select="(ev) => onWidgetHeadMenu(ev, 'markets', w)">
                            <button type="button" class="o2c-ico-btn" title="更多操作" aria-label="更多操作" v-html="ICO.more"></button>
                          </aui-dropdown>
                        </div>
                      </div>
                      <div class="o2c-hd-r" @pointerdown.stop @dblclick.stop>
                        <template v-if="w.type === 'sector_heatmap'">
                          <div class="o2c-tabs">
                            <button v-for="rg in [{id:'cn',l:'A股申万'},{id:'us',l:'美股 GICS'},{id:'global',l:'全球 14 国'}]" :key="'msr-' + rg.id"
                                    type="button" :class="['o2c-tab', sectorRegion === rg.id ? 'on' : '']"
                                    @click="loadMarketSectors(false, rg.id)">{{ rg.l }}</button>
                          </div>
                        </template>
                        <template v-else-if="w.type === 'security_fundamentals'">
                          <symbol-picker
                            :model-value="secFundamentalsSecid"
                            :label="(secFundamentals && secFundamentals.symbol) || '切换标的'"
                            :watchlist="marketOverview.watchlist"
                            compact
                            width="92px"
                            @pick="(it) => loadSecFundamentals(it.secid, true)"
                            @toggle-watchlist="toggleWatchlistSymbol"
                          />
                          <div class="o2c-tabs">
                            <button type="button" :class="['o2c-tab', (w.config && w.config.secTab) !== 'filings' ? 'on' : '']"
                                    @click="onUpdateWidgetConfig('markets', w.id, { secTab: 'val' })">核心指标</button>
                            <button type="button" :class="['o2c-tab', (w.config && w.config.secTab) === 'filings' ? 'on' : '']"
                                    @click="onUpdateWidgetConfig('markets', w.id, { secTab: 'filings' })">公告披露</button>
                          </div>
                        </template>
                        <template v-else-if="w.type === 'econ_calendar'">
                          <div class="o2c-tabs">
                            <button type="button" :class="['o2c-tab', (w.config && w.config.calFilter) !== 'earnings' ? 'on' : '']"
                                    @click="onUpdateWidgetConfig('markets', w.id, { calFilter: 'macro' })">宏观</button>
                            <button type="button" :class="['o2c-tab', (w.config && w.config.calFilter) === 'earnings' ? 'on' : '']"
                                    @click="onUpdateWidgetConfig('markets', w.id, { calFilter: 'earnings' })">财报</button>
                          </div>
                        </template>
                        <template v-else-if="w.type === 'portfolio_monitor'">
                          <div class="o2c-tabs">
                            <button v-for="cc in ['CNY', 'USD']" :key="'mpccy-' + cc" type="button"
                                    :class="['o2c-tab ft-mono', portfolioBaseCcy === cc ? 'on' : '']"
                                    @click="loadPortfolio(cc)">{{ cc }}</button>
                          </div>
                          <button type="button" class="o2c-add-btn" title="添加持仓" aria-label="添加持仓" @click.stop="openPortfolioAdd(null)" v-html="ICO.plus"></button>
                        </template>
                      </div>
                    </div>

                    <div v-if="w.type === 'sector_heatmap'" class="o2c-bd">
                      <div v-if="marketSectors.length && !sectorsLoading" style="flex:1;min-height:0;display:flex;position:relative">
                        <sector-treemap :items="marketSectors" :config="w.config || {}" :theme="cfg.ui_theme" :region="sectorRegion" height="100%" @pick="onPickSector" />
                      </div>
                      <div v-else class="o2-skel-heat" aria-hidden="true">
                        <span v-for="i in 6" :key="'msh-' + i" class="o2-skel"></span>
                      </div>
                    </div>
                    <global-card-body v-else :widget="w" scope="markets" />
                  </div>

                  <!-- Host shell for AI-generated & non-migrated widgets -->
                  <template v-else>
                  <div class="ft-panel-head" :data-wtype="w.type"
                       @pointerdown="startDrag($event)"
                       @dblclick="toggleMaximize()">
                    <div class="ft-panel-title">
                      <template v-if="w.type === 'kline_main'">
                        <div style="display:inline-flex;align-items:center;gap:6px;min-width:0" @pointerdown.stop @dblclick.stop>
                          <symbol-picker
                            :model-value="(w.config && w.config.secid) || mktSelectedSecid"
                            :label="(getMktKlineData(w) && getMktKlineData(w).name) || (w.config && w.config.secidName) || mktSelectedName || mktSelectedSymbol"
                            :watchlist="marketOverview.watchlist"
                            compact
                            width="124px"
                            @pick="(it) => setMktWidgetSymbol(w, it)"
                            @toggle-watchlist="toggleWatchlistSymbol"
                          />
                          <button v-if="w.config && w.config.secid" type="button" class="ft-head-trigger"
                                  @click="clearMktWidgetSymbol(w)">跟随</button>
                          <span v-if="getMktKlineData(w) && getMktKlineData(w).price != null" class="ft-panel-head-meta ft-mono">
                            <b style="color:var(--foreground)">{{ fmtPrice(getMktKlineData(w).price) }}</b>
                            <span :style="{ color: (getMktKlineData(w).pct || 0) >= 0 ? 'var(--up)' : 'var(--down)' }">{{ fmtPct(getMktKlineData(w).pct) }}</span>
                          </span>
                        </div>
                      </template>
                      <template v-else>
                        <span class="ft-panel-title-txt">{{ displayWidgetTitle(w) }}</span>
                        <template v-if="w.type === 'macro_curve' && macroSpreadSummary">
                          <span class="ft-panel-head-meta ft-mono">
                            <span>10Y−2Y</span>
                            <b :style="{ color: macroSpreadSummary.s10_2 < 0 ? 'var(--down)' : 'var(--up)' }">{{ macroSpreadSummary.s10_2 >= 0 ? '+' : '' }}{{ macroSpreadSummary.s10_2 }}bp</b>
                            <span class="hint">{{ macroSpreadSummary.s10_2 < 0 ? '倒挂' : (macroSpreadSummary.s10_2 < 25 ? '平坦' : '陡峭') }}</span>
                          </span>
                        </template>
                        <template v-else-if="w.type === 'live_wire'">
                          <span class="ft-panel-head-meta ft-mono hint">{{ liveWireItemsFor(w).length }}</span>
                        </template>
                        <template v-else-if="w.type === 'watchlist'">
                          <span class="ft-panel-head-meta ft-mono hint">{{ (marketOverview.watchlist || []).length }}</span>
                        </template>
                        <template v-else-if="w.type.startsWith('panel_')">
                          <span class="ft-panel-head-meta ft-mono hint">{{ (marketPanelItems(w) || []).length }}</span>
                        </template>
                        <template v-else-if="w.type === 'global_market_board'">
                          <span class="ft-panel-head-meta ft-mono hint">{{ globalBoardItems(w).length }}</span>
                        </template>
                        <template v-else-if="w.type === 'vol_credit_regime' && ((w.config && w.config.mode) || 'regime') === 'regime'">
                          <span class="ft-panel-head-meta ft-mono"
                                :style="{ color: volRegime.regime_tone === 'up' ? 'var(--up)' : (volRegime.regime_tone === 'down' ? 'var(--down)' : 'var(--muted-foreground)') }">
                            {{ volRegime.regime_score }} · {{ volRegime.regime_label_en }}
                          </span>
                        </template>
                        <template v-else-if="w.type === 'custom_echarts' && getCustomCardMeta(w)">
                          <span class="ft-panel-head-meta ft-mono">
                            <b v-if="getCustomCardMeta(w).kpi" style="color:var(--foreground)">{{ getCustomCardMeta(w).kpi }}</b>
                            <span v-if="getCustomCardMeta(w).delta"
                                  :style="{ color: getCustomCardMeta(w).isUp ? 'var(--up)' : (getCustomCardMeta(w).isDown ? 'var(--down)' : 'var(--muted-foreground)') }">{{ getCustomCardMeta(w).delta }}</span>
                          </span>
                        </template>
                      </template>
                    </div>
                    <div class="ft-panel-acts" @pointerdown.stop @dblclick.stop>
                      <template v-if="w.type === 'kline_main'">
                        <aui-dropdown :items="klineIntervalMenuItems(getMktWidgetInterval(w))" align="end" @select="(ev) => setMktWidgetInterval(w, ev.key)">
                          <button type="button" class="ft-head-trigger ft-mono">{{ getMktWidgetInterval(w) === '1M' ? '1M' : getMktWidgetInterval(w).toUpperCase() }} ▾</button>
                        </aui-dropdown>
                        <aui-dropdown :items="klineIndicatorMenuItems(w)" align="end" @select="(ev) => onToggleKlineIndicator('markets', w, ev.key)">
                          <button type="button" class="ft-head-trigger">指标 ▾</button>
                        </aui-dropdown>
                      </template>
                      <template v-else-if="w.type === 'global_market_board'">
                        <aui-dropdown :items="globalBoardMenuItems(w)" align="end" @select="(ev) => onUpdateWidgetConfig('markets', w.id, { board: ev.key })">
                          <button type="button" class="ft-head-trigger">{{ globalBoardTabLabel(w) }} ▾</button>
                        </aui-dropdown>
                      </template>
                      <template v-else-if="w.type === 'sector_heatmap'">
                        <div class="o2-text-tabs">
                          <button v-for="rg in [{id:'cn',l:'A股申万'},{id:'us',l:'美股 GICS'},{id:'global',l:'全球 14 国'}]" :key="'msr-' + rg.id"
                                  type="button" :class="['o2-text-tab', sectorRegion === rg.id ? 'on' : '']"
                                  @click="loadMarketSectors(false, rg.id)">{{ rg.l }}</button>
                        </div>
                      </template>
                      <template v-else-if="w.type === 'rebased_compare'">
                        <aui-dropdown :items="rebasedGroupMenuItems(w)" align="end" @select="(ev) => onUpdateWidgetConfig('markets', w.id, { group: ev.key })">
                          <button type="button" class="ft-head-trigger">{{ rebasedGroupLabel(w) }} ▾</button>
                        </aui-dropdown>
                        <div class="o2-text-tabs">
                          <button v-for="lim in [30, 60, 90, 180]" :key="'mrl-' + lim" type="button"
                                  :class="['o2-text-tab', Number((w.config && w.config.rebasedLimit) || 90) === lim ? 'on' : '']"
                                  @click="onUpdateWidgetConfig('markets', w.id, { rebasedLimit: lim })">{{ lim }}D</button>
                        </div>
                      </template>
                      <template v-else-if="w.type === 'formula_spread'">
                        <aui-dropdown :items="formulaPresetMenuItems(w)" align="end" @select="(ev) => onUpdateWidgetConfig('markets', w.id, { preset: ev.key })">
                          <button type="button" class="ft-head-trigger">{{ formulaPresetLabel(w) }} ▾</button>
                        </aui-dropdown>
                      </template>
                      <template v-else-if="w.type === 'cross_asset_compare'">
                        <div class="o2-text-tabs">
                          <button type="button" :class="['o2-text-tab', ((w.config && w.config.mode) || 'rebased') === 'rebased' ? 'on' : '']"
                                  @click="onUpdateWidgetConfig('markets', w.id, { mode: 'rebased' })">归一化</button>
                          <button type="button" :class="['o2-text-tab', (w.config && w.config.mode) === 'spread' ? 'on' : '']"
                                  @click="onUpdateWidgetConfig('markets', w.id, { mode: 'spread' })">比价</button>
                        </div>
                      </template>
                      <template v-else-if="w.type === 'style_factor'">
                        <div class="o2-text-tabs">
                          <button type="button" :class="['o2-text-tab', ((w.config && w.config.styleView) || 'radar') === 'radar' ? 'on' : '']"
                                  @click="onUpdateWidgetConfig('markets', w.id, { styleView: 'radar' })">雷达</button>
                          <button type="button" :class="['o2-text-tab', (w.config && w.config.styleView) === 'rank' ? 'on' : '']"
                                  @click="onUpdateWidgetConfig('markets', w.id, { styleView: 'rank' })">排行</button>
                          <button type="button" :class="['o2-text-tab', (w.config && w.config.styleView) === 'bar' ? 'on' : '']"
                                  @click="onUpdateWidgetConfig('markets', w.id, { styleView: 'bar' })">动量</button>
                        </div>
                      </template>
                      <template v-else-if="w.type === 'econ_calendar'">
                        <div class="o2-text-tabs">
                          <button type="button" :class="['o2-text-tab', (w.config && w.config.calFilter) !== 'earnings' ? 'on' : '']"
                                  @click="onUpdateWidgetConfig('markets', w.id, { calFilter: 'macro' })">宏观</button>
                          <button type="button" :class="['o2-text-tab', (w.config && w.config.calFilter) === 'earnings' ? 'on' : '']"
                                  @click="onUpdateWidgetConfig('markets', w.id, { calFilter: 'earnings' })">财报</button>
                        </div>
                      </template>
                      <template v-else-if="w.type === 'vol_credit_regime'">
                        <div class="o2-text-tabs">
                          <button type="button" :class="['o2-text-tab', ((w.config && w.config.mode) || 'regime') === 'regime' ? 'on' : '']"
                                  @click="onUpdateWidgetConfig('markets', w.id, { mode: 'regime' })">波动信用</button>
                          <button type="button" :class="['o2-text-tab', (w.config && w.config.mode) === 'radar' ? 'on' : '']"
                                  @click="onUpdateWidgetConfig('markets', w.id, { mode: 'radar' })">跨市场预警</button>
                        </div>
                      </template>
                      <template v-else-if="w.type === 'security_fundamentals'">
                        <symbol-picker
                          :model-value="secFundamentalsSecid"
                          :label="(secFundamentals && secFundamentals.symbol) || '切换标的'"
                          :watchlist="marketOverview.watchlist"
                          compact
                          width="92px"
                          @pick="(it) => loadSecFundamentals(it.secid, true)"
                          @toggle-watchlist="toggleWatchlistSymbol"
                        />
                        <div class="o2-text-tabs">
                          <button type="button" :class="['o2-text-tab', (w.config && w.config.secTab) !== 'filings' ? 'on' : '']"
                                  @click="onUpdateWidgetConfig('markets', w.id, { secTab: 'val' })">核心指标</button>
                          <button type="button" :class="['o2-text-tab', (w.config && w.config.secTab) === 'filings' ? 'on' : '']"
                                  @click="onUpdateWidgetConfig('markets', w.id, { secTab: 'filings' })">公告披露</button>
                        </div>
                      </template>
                      <template v-else-if="w.type === 'portfolio_monitor'">
                        <div class="o2-text-tabs">
                          <button v-for="cc in ['CNY', 'USD']" :key="'mpccy-' + cc" type="button"
                                  :class="['o2-text-tab ft-mono', portfolioBaseCcy === cc ? 'on' : '']"
                                  @click="loadPortfolio(cc)">{{ cc }}</button>
                        </div>
                        <button type="button" class="ft-ico-btn" title="添加持仓" aria-label="添加持仓" @click.stop="openPortfolioAdd(null)" v-html="ICO.plus"></button>
                      </template>
                      <template v-else-if="w.type === 'geo_odds'">
                        <div class="o2-text-tabs">
                          <button v-for="tg in [{id:'all',l:'全部'},{id:'geopolitics',l:'地缘'},{id:'economy',l:'宏观'}]" :key="tg.id"
                                  type="button" :class="['o2-text-tab', ((w.config && w.config.tag) || 'all') === tg.id ? 'on' : '']"
                                  @click="onUpdateWidgetConfig('markets', w.id, { tag: tg.id })">{{ tg.l }}</button>
                        </div>
                      </template>
                      <template v-else-if="w.type === 'live_wire'">
                        <aui-dropdown :items="liveWireFilterItems(w)" align="end" @select="(ev) => onLiveWireFilter('markets', w, ev.key)">
                          <button type="button" :class="['ft-head-trigger', liveWireFilterLabel(w) !== '筛选' ? 'on' : '']">{{ liveWireFilterLabel(w) }} ▾</button>
                        </aui-dropdown>
                      </template>
                      <button type="button" class="ft-ico-btn" :title="isMaximized ? '还原' : '放大'" :aria-label="isMaximized ? '还原' : '放大'"
                              @click.stop="toggleMaximize()" v-html="isMaximized ? ICO.minimize : ICO.maximize"></button>
                      <aui-dropdown :items="widgetHeadMenuItems('markets', w)" align="end" @select="(ev) => onWidgetHeadMenu(ev, 'markets', w)">
                        <button type="button" class="ft-ico-btn" title="更多操作" aria-label="更多操作" v-html="ICO.more"></button>
                      </aui-dropdown>
                    </div>
                  </div>

                  <!-- K-Line Main (Single-header card: picker/price/interval/indicators all in .ft-panel-head) -->
                  <div v-if="w.type === 'kline_main'" class="ft-panel-body" style="padding:4px 8px;overflow:hidden">
                    <div style="flex:1;min-height:0;position:relative">
                      <tradingview-workbench
                        embedded
                        :instance-id="'dash_mkt_' + w.id"
                        :initial-secid="(w.config && w.config.secid) || mktSelectedSecid"
                        :initial-symbol="(w.config && w.config.symbol) || mktSelectedSymbol"
                        :initial-name="(w.config && w.config.secidName) || mktSelectedName"
                        :initial-interval="getMktWidgetInterval(w)" />
                    </div>
                  </div>

                  <!-- Sector Heatmap (Treemap + Breadth Bar) -->
                  <div v-else-if="w.type === 'sector_heatmap'" class="ft-panel-body" style="padding:10px 12px;gap:0;overflow:hidden">
                    <div v-if="marketSectors.length && !sectorsLoading" style="flex:1;min-height:0;display:flex;position:relative">
                      <sector-treemap :items="marketSectors" :config="w.config || {}" :theme="cfg.ui_theme" :region="sectorRegion" height="100%" @pick="onPickSector" />
                    </div>
                    <div v-else class="o2-skel-heat" aria-hidden="true">
                      <span v-for="i in 6" :key="'msh-' + i" class="o2-skel"></span>
                    </div>
                  </div>

                  <!-- Macro Curve (Single-header card) -->
                  <div v-else-if="w.type === 'macro_curve'" class="ft-panel-body" style="padding:6px 8px;gap:6px;overflow-y:auto">
                    <div v-if="macroData.treasury && macroData.treasury.rates && macroData.treasury.rates.length"
                         style="flex:1 1 110px;min-height:96px;display:flex;position:relative">
                      <yield-chart :rates="macroData.treasury.rates" :theme="cfg.ui_theme" height="100%" />
                    </div>
                    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(84px,1fr));gap:5px;flex:none">
                      <div v-for="fx in macroFxGrid" :key="fx.pair"
                           style="padding:5px 7px;border:1px solid var(--fin-border);border-radius:6px;background:var(--fin-card-subtle);min-width:0">
                        <div class="ft-mono hint" style="font-size:10px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">{{ fx.pair }}</div>
                        <div class="ft-mono" style="font-size:12px;font-weight:700;color:var(--foreground);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">{{ fx.val }}</div>
                      </div>
                    </div>
                  </div>

                  <!-- Geo Odds (Single-header card) -->
                  <div v-else-if="w.type === 'geo_odds'" class="ft-panel-body pm-body">
                    <div class="pm-list">
                      <div v-for="ev in (geoData.events || []).filter(e => !w.config || !w.config.tag || w.config.tag === 'all' || e.tag === w.config.tag).slice(0, (w.config && Number(w.config.limit)) || 12)"
                           :key="ev.id" class="pm-item">
                        <div class="pm-head" @click="openNewsInBrowser(ev.url)" :title="geoTitle(ev)">
                          <span class="pm-title">{{ geoTitle(ev) }}</span>
                          <span class="pm-vol ft-mono">\${{ fmtCompact(ev.volume24h) }}</span>
                        </div>
                        <div v-if="!ev.is_binary && ev.outcomes && ev.outcomes.length" class="pm-opts">
                          <div v-for="(opt, oIdx) in ev.outcomes.slice(0, geoExpandedIds[ev.id] ? 5 : (isMaximized ? 3 : 2))"
                               :key="ev.id + '-mo-' + oIdx" class="pm-opt-row" @click="openNewsInBrowser(ev.url)">
                            <div class="pm-opt-top">
                              <span class="pm-opt-lbl" :title="opt.label_orig || opt.label">{{ geoOutcome(opt) }}</span>
                              <span class="pm-opt-pct ft-mono"
                                    :style="{ color: oIdx === 0 ? (opt.pct >= 65 ? 'var(--up)' : 'var(--fin-tint)') : 'var(--muted-foreground)' }">
                                {{ opt.pct }}%
                              </span>
                            </div>
                            <div class="pm-bar-track">
                              <div class="pm-bar-fill"
                                   :style="{ width: Math.max(1.5, Math.min(100, opt.pct || 0)) + '%', background: oIdx === 0 ? (opt.pct >= 65 ? 'var(--up)' : 'var(--fin-tint)') : 'var(--muted-foreground)', opacity: oIdx === 0 ? 0.85 : 0.35 }"></div>
                            </div>
                          </div>
                          <button v-if="(ev.outcomes.length > (isMaximized ? 3 : 2)) || (ev.total_outcomes > ev.outcomes.length)"
                                  type="button" class="pm-more-btn"
                                  @click.stop="toggleGeoExpand(ev.id)">
                            {{ geoExpandedIds[ev.id] ? '收起选项' : ('展开更多 · 共 ' + (ev.total_outcomes || ev.outcomes.length) + ' 项') }}
                          </button>
                        </div>
                        <div v-else class="pm-opts">
                          <div class="pm-opt-row" @click="openNewsInBrowser(ev.url)">
                            <div class="pm-opt-top">
                              <span class="pm-opt-lbl pm-bin-tag"
                                    :title="ev.is_binary === true ? L('Binary: Yes', '二元预测：是') : L('Restart backend to load options', '需重启后端服务以加载多选项详情')">
                                {{ ev.is_binary === true ? L('Yes', '是 (Yes)') : (geoTopOutcome(ev) || L('Leading Prob', '领先概率')) }}
                              </span>
                              <span class="pm-opt-pct ft-mono"
                                    :style="{ color: (ev.yes_pct || 0) >= 65 ? 'var(--up)' : ((ev.yes_pct || 0) >= 35 ? '#d97706' : 'var(--fin-tint)') }">
                                {{ ev.yes_pct != null ? (ev.yes_pct + '%') : '-' }}
                              </span>
                            </div>
                            <div class="pm-bar-track">
                              <div class="pm-bar-fill"
                                   :style="{ width: Math.max(1.5, Math.min(100, ev.yes_pct || 0)) + '%', background: (ev.yes_pct || 0) >= 65 ? 'var(--up)' : ((ev.yes_pct || 0) >= 35 ? '#f59e0b' : 'var(--fin-tint)') }"></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Live Wire (Single-header card) -->
                  <div v-else-if="w.type === 'live_wire'" class="ft-panel-body" style="padding:4px 10px;gap:0">
                    <div style="flex:1;min-height:0;overflow-y:auto">
                      <o2-empty v-if="!liveWireItemsFor(w).length" description="暂无快讯" />
                      <div v-for="it in liveWireItemsFor(w)" :key="'mlw-' + w.id + '-' + it.id"
                           style="display:grid;grid-template-columns:76px minmax(0,1fr) auto;align-items:center;gap:8px;padding:5px 2px;border-bottom:1px solid var(--fin-hairline);font-size:12px;cursor:pointer"
                           @click="tab = 'news'; selectNewsItem(it)">
                        <span class="ft-mono hint">{{ formatNewsTime(it.published_at) }}</span>
                        <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--foreground)"
                              :style="{ fontWeight: !it.read ? 600 : 400 }">
                          {{ newsTitle(it) }}
                        </span>
                        <span class="hint lw-row-src" style="font-size:10.5px;max-width:96px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">{{ it.feed_name }}</span>
                      </div>
                    </div>
                  </div>

                  <!-- Movers -->
                  <div v-else-if="w.type === 'movers_gainers' || w.type === 'movers_losers' || w.type === 'movers_active'"
                       class="ft-panel-body" style="padding:0;gap:0">
                    <div v-for="it in marketMoverItems(w.type)" :key="w.id + '-' + it.secid"
                         :class="['mk-row', 'mk-row-mover', mktSelectedSecid === it.secid ? 'on' : '']"
                         @mouseenter="prefetchKlineSymbol(it)"
                         @click="selectMarketSymbol(it)">
                      <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500">
                        {{ it.name }} <span class="hint ft-mono" style="font-size:10.5px">{{ it.symbol }}</span>
                      </span>
                      <span class="ft-mono" style="text-align:right;font-weight:600">{{ fmtPrice(it.price) }}</span>
                      <span class="ft-mono" style="text-align:right;font-weight:600" :style="{ color: (it.pct || 0) >= 0 ? 'var(--up)' : 'var(--down)' }">{{ fmtPct(it.pct) }}</span>
                      <span class="ft-mono hint mk-col-chg" style="text-align:right">{{ fmtCompact(it.amount) }}</span>
                    </div>
                  </div>

                  <!-- Watchlist -->
                  <div v-else-if="w.type === 'watchlist'" class="ft-panel-body" style="padding:0;gap:0">
                    <div style="padding:6px 8px;border-bottom:1px solid var(--fin-hairline);background:var(--fin-card-subtle);flex:none">
                      <symbol-picker
                        mode="add"
                        :watchlist="marketOverview.watchlist"
                        compact
                        placeholder="添加自选…"
                        @pick="(it) => addSymbolToWatchlistAndPick(it, null)"
                        @toggle-watchlist="toggleWatchlistSymbol"
                      />
                    </div>
                    <div style="flex:1;min-height:0;overflow-y:auto">
                      <div v-for="row in (marketOverview.watchlist || [])" :key="w.id + '-' + row.secid"
                           :class="['mk-row', 'mk-row-wl', mktSelectedSecid === row.secid ? 'on' : '', (w.config && w.config.hideChg) ? 'no-chg' : '', (w.config && w.config.hideSpark) ? 'no-spark' : '']"
                           @mouseenter="prefetchKlineSymbol(row)"
                           @click="selectMarketSymbol(row)">
                        <span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500" :title="row.symbol">
                          {{ row.name }}
                        </span>
                        <span class="ft-mono" style="text-align:right;font-weight:600">{{ fmtPrice(row.price) }}</span>
                        <span v-if="!(w.config && w.config.hideChg)" class="ft-mono mk-col-chg" style="text-align:right" :style="{ color: (row.pct || 0) >= 0 ? 'var(--up)' : 'var(--down)' }">
                          {{ (row.chg || 0) >= 0 ? '+' : '' }}{{ fmtPrice(row.chg) }}
                        </span>
                        <span class="ft-mono" style="text-align:right;font-weight:600" :style="{ color: (row.pct || 0) >= 0 ? 'var(--up)' : 'var(--down)' }">
                          {{ fmtPct(row.pct) }}
                        </span>
                        <span v-if="!(w.config && w.config.hideSpark)" class="mk-col-spark"><spark-line :values="row.spark" :up="(row.pct || 0) >= 0" /></span>
                        <span class="wl-row-acts">
                          <button type="button" class="wl-pin-btn" title="置顶" aria-label="置顶"
                                  @click.stop="pinWatchlistSymbol(row)">↑</button>
                          <button type="button" class="wl-del-btn" title="移除" aria-label="移除"
                                  @click.stop="toggleWatchlistSymbol(row)">×</button>
                        </span>
                      </div>
                    </div>
                  </div>

                  <!-- Global Core Unified & New Modules -->
                  <global-card-body
                    v-else-if="['global_market_board','cross_asset_compare','econ_calendar','vol_credit_regime','security_fundamentals','portfolio_monitor'].includes(w.type)"
                    :widget="w"
                    scope="markets"
                  />

                  <!-- Desk Note (when added in Markets) -->
                  <div v-else-if="w.type === 'desk_note'" class="ft-panel-body dn-body">
                    <div v-if="newsBriefText" class="dn-content-wrap">
                      <div class="answer-text dn-prose" v-html="newsBriefHtml"></div>
                    </div>
                    <div v-else class="dn-empty">
                      <div class="hint" style="font-size:12px">暂无 24H 全球交易简报</div>
                      <button type="button" class="ft-btn on" style="height:28px;padding:0 14px" @click="loadNewsBrief(true)"><span>立即生成</span></button>
                    </div>
                  </div>

                  <!-- Quant & Custom ECharts -->
                  <div v-else-if="isQuantWidgetType(w.type)" class="ft-panel-body" style="padding:0;gap:0;overflow:hidden">
                    <quant-widget :type="w.type" :widget-id="w.id" :config="w.config || {}" :theme="cfg.ui_theme"
                                  :header-lifted="w.type === 'rebased_compare' || w.type === 'formula_spread'"
                                  :sectors="marketSectors" :chokepoints="geoData.chokepoints"
                                  :custom-widgets="customWidgets" :watchlist="marketOverview.watchlist"
                                  :overview="marketOverview" :macro="macroData" :geo="geoData"
                                  :movers="marketMovers" :news-status="newsStatus" :news-items="newsItems"
                                  @pick-symbol="selectMarketSymbol"
                                  @pick-marker="onPickKlineNewsMarker"
                                  @ask-ai="onAskAiFromWidget"
                                  @update-thumb="onUpdateCustomThumb"
                                  @update-config="(patch) => onUpdateWidgetConfig('markets', w.id, patch)"
                                  @toggle-watchlist="toggleWatchlistSymbol" />
                  </div>

                  <!-- Multi-market Quote Panels -->
                  <div v-else class="ft-panel-body" style="padding:0;gap:0">
                    <div v-for="row in marketPanelItems(w)" :key="w.id + '-' + row.secid"
                         :class="['mk-row', mktSelectedSecid === row.secid ? 'on' : '', (w.config && w.config.hideChg) ? 'no-chg' : '', (w.config && w.config.hideSpark) ? 'no-spark' : '']"
                         @mouseenter="prefetchKlineSymbol(row)"
                         @click="selectMarketSymbol(row)">
                      <span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500" :title="row.symbol">
                        {{ row.name }}
                      </span>
                      <span class="ft-mono" style="text-align:right;font-weight:600">{{ fmtPrice(row.price) }}</span>
                      <span v-if="!(w.config && w.config.hideChg)" class="ft-mono mk-col-chg" style="text-align:right" :style="{ color: (row.pct || 0) >= 0 ? 'var(--up)' : 'var(--down)' }">
                        {{ (row.chg || 0) >= 0 ? '+' : '' }}{{ fmtPrice(row.chg) }}
                      </span>
                      <span class="ft-mono" style="text-align:right;font-weight:600" :style="{ color: (row.pct || 0) >= 0 ? 'var(--up)' : 'var(--down)' }">
                        {{ fmtPct(row.pct) }}
                      </span>
                      <span v-if="!(w.config && w.config.hideSpark)" class="mk-col-spark"><spark-line :values="row.spark" :up="(row.pct || 0) >= 0" /></span>
                    </div>
                  </div>
                  </template>
                </template>
              </free-grid>
            </div>

            <split-resizer v-if="mktDetailOpen" direction="v" :reverse="true"
                           v-model="mktDetailWidth" :min="280" :max="680"
                           @commit="saveMarketLayoutDebounced" />
            <aside v-if="mktDetailOpen" class="mk-detail" :style="{ width: mktDetailWidth + 'px' }">
              <div class="mkd-head">
                <div class="mkd-top-row">
                  <div class="mkd-title-grp">
                    <span class="mkd-name">{{ (mktKlineData && mktKlineData.name) || mktSelectedName || mktSelectedSymbol }}</span>
                    <span class="mkd-sym ft-mono">{{ mktSelectedSymbol }}</span>
                  </div>
                  <div class="mkd-acts">
                    <button type="button" :class="['ft-icon-btn', isInWatchlist(mktSelectedSecid) ? 'on' : '']"
                            style="width:24px;height:24px"
                            :title="isInWatchlist(mktSelectedSecid) ? '移出自选' : '加入自选'"
                            :aria-label="isInWatchlist(mktSelectedSecid) ? '移出自选' : '加入自选'"
                            @click="toggleWatchlistSymbol({ secid: mktSelectedSecid, symbol: mktSelectedSymbol || mktSelectedSecid, name: (mktKlineData && mktKlineData.name) || mktSelectedName })"
                            v-html="isInWatchlist(mktSelectedSecid) ? ICO.starFill : ICO.star"></button>
                    <button type="button" class="ft-icon-btn" style="width:24px;height:24px" title="AI 研判" aria-label="AI 研判"
                            @click="askAiAboutSymbol(mktKlineData || { secid: mktSelectedSecid, name: mktSelectedName })"
                            v-html="ICO.sparkle"></button>
                    <button type="button" class="ft-icon-btn" style="width:24px;height:24px" title="收起" aria-label="收起" @click="closeMktDetail" v-html="ICO.close"></button>
                  </div>
                </div>
                <div v-if="mktKlineData && mktKlineData.price != null" class="mkd-quote-row ft-mono">
                  <span class="mkd-price">{{ fmtPrice(mktKlineData.price) }}</span>
                  <span class="mkd-chg" :style="{ color: (mktKlineData.pct || 0) >= 0 ? 'var(--up)' : 'var(--down)' }">
                    {{ (mktKlineData.chg || 0) >= 0 ? '+' : '' }}{{ fmtPrice(mktKlineData.chg) }}
                  </span>
                  <span class="mkd-pct" :style="{ color: (mktKlineData.pct || 0) >= 0 ? 'var(--up)' : 'var(--down)' }">
                    {{ fmtPct(mktKlineData.pct) }}
                  </span>
                </div>
              </div>

              <div class="mkd-ctrl">
                <div class="o2-text-tabs">
                  <button v-for="iv in ['5m','15m','60m','1d','1w','1M']" :key="'dk-' + iv" type="button"
                          :class="['o2-text-tab', mktInterval === iv ? 'on' : '']"
                          @click="mktInterval = iv; loadMarketKline(mktSelectedSecid, false)">{{ iv === '1M' ? '1M' : iv.toUpperCase() }}</button>
                </div>
                <div class="o2-text-tabs" style="margin-left:auto">
                  <button type="button" :class="['o2-text-tab', chartOpts.ma ? 'on' : '']" :aria-pressed="chartOpts.ma" @click="chartOpts.ma = !chartOpts.ma">均线</button>
                  <button type="button" :class="['o2-text-tab', chartOpts.vol ? 'on' : '']" :aria-pressed="chartOpts.vol" @click="chartOpts.vol = !chartOpts.vol">量能</button>
                  <button type="button" :class="['o2-text-tab', chartOpts.markers ? 'on' : '']" :aria-pressed="chartOpts.markers" @click="chartOpts.markers = !chartOpts.markers">事件</button>
                </div>
              </div>

              <div class="mk-chart-box" style="position:relative" :style="{ height: mktDetailChartHeight + 'px' }">
                <tradingview-workbench
                  embedded
                  instance-id="mkt_detail"
                  :initial-secid="mktSelectedSecid"
                  :initial-symbol="mktSelectedSymbol"
                  :initial-name="mktSelectedName"
                  :initial-interval="mktInterval" />
              </div>

              <split-resizer direction="h" v-model="mktDetailChartHeight" :min="150" :max="540"
                             @commit="saveMarketLayoutDebounced" />

              <div v-if="mktTechSummary" class="mkd-tech-strip">
                <div class="mkd-tech-cell">
                  <span class="mkd-tech-lbl">RSI14</span>
                  <span class="mkd-tech-val ft-mono"
                        :style="{ color: mktTechSummary.rsiNum != null ? (mktTechSummary.rsiNum >= 70 ? 'var(--up)' : (mktTechSummary.rsiNum <= 30 ? 'var(--down)' : 'var(--foreground)')) : 'var(--foreground)' }">
                    {{ mktTechSummary.rsi }}
                  </span>
                </div>
                <div class="mkd-tech-cell grow">
                  <span class="mkd-tech-lbl">MACD</span>
                  <span class="mkd-tech-val ft-mono">
                    <span>{{ mktTechSummary.dif }}</span>
                    <span class="hint"> / </span>
                    <span>{{ mktTechSummary.dea }}</span>
                    <span v-if="mktTechSummary.hist !== '-'" class="mkd-tech-hist"
                          :style="{ color: mktTechSummary.histNum >= 0 ? 'var(--up)' : 'var(--down)' }">
                      {{ mktTechSummary.hist }}
                    </span>
                  </span>
                </div>
                <div v-if="mktKlineData && mktKlineData.source" class="mkd-tech-cell right">
                  <span class="mkd-tech-lbl">数据源</span>
                  <span class="mkd-tech-src">{{ mktKlineData.source }}</span>
                </div>
              </div>

              <div style="flex:1;min-height:0;overflow-y:auto;padding:8px 12px;display:flex;flex-direction:column;gap:4px">
                <div class="ft-pulse-lbl" style="margin-bottom:2px">
                  <span>关联快讯</span>
                  <span class="ft-mono">{{ ((mktKlineData && mktKlineData.news_events) || []).length }}</span>
                </div>
                <div v-for="ev in ((mktKlineData && mktKlineData.news_events) || [])" :key="'ke-' + ev.id"
                     style="display:grid;grid-template-columns:68px minmax(0,1fr);align-items:center;gap:8px;padding:5px 0;border-bottom:1px solid var(--fin-hairline);font-size:12px;cursor:pointer"
                     @click="onPickKlineNewsMarker(ev)">
                  <span class="ft-mono hint">{{ ev.time }}</span>
                  <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--foreground)">{{ ev.title }}</span>
                </div>
              </div>
            </aside>
          </div>

          </div>
      </div>
`,
}
