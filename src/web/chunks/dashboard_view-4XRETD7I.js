import{b as t}from"./chunk-5DD6MXUE.js";import"./chunk-D4K3IWQY.js";import"./chunk-VC46IEJQ.js";var a={name:"DashboardView",setup(){return t()},template:`
      <div class="dash-shell">
          <div class="ft-cmdbar">
            <symbol-picker
              mode="add"
              :watchlist="marketOverview.watchlist"
              compact
              width="148px"
              :placeholder="L('Search ticker or name\u2026', '\u641C\u7D22\u4EE3\u7801\u6216\u540D\u79F0\u2026')"
              @pick="(it) => dashMarketsMode ? selectMarketSymbol(it) : onDashboardQuickPickSymbol(it)"
              @toggle-watchlist="toggleWatchlistSymbol"
            />
            <span class="ft-sep"></span>
            <div class="ws-tab-strip" role="tablist" :aria-label="L('Dashboard Pages', '\u770B\u677F\u5DE5\u4F5C\u533A')" @wheel.prevent="$event.currentTarget.scrollLeft += $event.deltaY">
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
                       aria-label="\u91CD\u547D\u540D\u5DE5\u4F5C\u533A"
                       @click.stop
                       @keydown.enter.prevent="commitWsRename('dash', ws)"
                       @keydown.esc.prevent="cancelWsRename()"
                       @blur="commitWsRename('dash', ws)" />
                <span v-else class="ws-tab-lbl" @dblclick.stop="startWsRename('dash', ws)">{{ ws.name }}</span>
                <button v-if="(dashboardLayout.workspaces || []).length > 1 && editingWsKey !== 'dash:' + ws.id"
                        type="button" class="ws-tab-del" title="\u5220\u9664\u5DE5\u4F5C\u533A" aria-label="\u5220\u9664\u5DE5\u4F5C\u533A"
                        @click.stop="deleteDashboardWorkspaceById(ws.id)">\xD7</button>
              </div>
              <!-- \u5185\u7F6E\u72EC\u7ACB\u884C\u60C5\u9875 -->
              <div role="tab" tabindex="0" :aria-selected="dashMarketsMode"
                   :title="L('Markets', '\u884C\u60C5')"
                   :class="['ws-tab', 'ws-tab-markets', dashMarketsMode ? 'on' : '']"
                   @click="openDashboardMarketsPage()"
                   @keydown.enter.prevent="openDashboardMarketsPage()">
                <span class="ws-tab-ico" v-html="ICO.chart"></span>
                <span class="ws-tab-lbl">{{ L('Markets', '\u884C\u60C5') }}</span>
              </div>
            </div>
            <div class="ws-strip-actions">
              <a-dropdown :trigger="['hover', 'click']" placement="bottomRight">
                <button type="button" class="ft-icon-btn ws-picker-btn"
                        :title="L('All Pages (' + ((dashboardLayout.workspaces || []).length + 1) + ')', '\u5168\u90E8\u5DE5\u4F5C\u533A (' + ((dashboardLayout.workspaces || []).length + 1) + ')')"
                        aria-label="\u5207\u6362\u5DE5\u4F5C\u533A">
                  <span v-html="ICO.caret" style="display:inline-flex"></span>
                  <span v-if="(dashboardLayout.workspaces || []).length > 1" class="ws-count ft-mono">{{ (dashboardLayout.workspaces || []).length + 1 }}</span>
                </button>
                <template #overlay>
                  <div class="ws-drop-menu">
                    <div class="ws-drop-head">{{ L('Dashboard Pages', '\u770B\u677F\u5DE5\u4F5C\u533A') }} ({{ (dashboardLayout.workspaces || []).length + 1 }})</div>
                    <div class="ws-drop-list">
                      <div v-for="ws in (dashboardLayout.workspaces || [])" :key="'dwm-' + ws.id"
                           :class="['ws-drop-item', !dashMarketsMode && dashboardLayout.activeWorkspace === ws.id ? 'on' : '']"
                           @click="switchDashboardWorkspace(ws.id)">
                        <span class="ws-drop-check" v-html="!dashMarketsMode && dashboardLayout.activeWorkspace === ws.id ? ICO.check : ''"></span>
                        <span class="ws-drop-name">{{ ws.name }}</span>
                        <button v-if="(dashboardLayout.workspaces || []).length > 1" type="button"
                                class="ws-drop-del" title="\u5220\u9664" @click.stop="deleteDashboardWorkspaceById(ws.id)">\xD7</button>
                      </div>
                      <div :class="['ws-drop-item', dashMarketsMode ? 'on' : '']"
                           @click="openDashboardMarketsPage()">
                        <span class="ws-drop-check" v-html="dashMarketsMode ? ICO.check : ''"></span>
                        <span class="ws-drop-name">{{ L('Markets', '\u884C\u60C5') }}</span>
                      </div>
                    </div>
                    <button type="button" class="ws-drop-add" @click="dashMarketsMode ? createMarketWorkspace() : createDashboardWorkspace()">
                      <span v-html="ICO.plus" style="display:inline-flex;width:12px;height:12px"></span>
                      <span>{{ dashMarketsMode ? L('New Market View', '\u65B0\u5EFA\u884C\u60C5\u89C6\u56FE') : L('New Page', '\u65B0\u5EFA\u5DE5\u4F5C\u533A') }}</span>
                    </button>
                  </div>
                </template>
              </a-dropdown>
              <button type="button" class="ft-icon-btn" style="width:24px;height:24px"
                      :title="dashMarketsMode ? L('New Market View', '\u65B0\u5EFA\u884C\u60C5\u89C6\u56FE') : L('New Page', '\u65B0\u5EFA\u5DE5\u4F5C\u533A')"
                      :aria-label="dashMarketsMode ? L('New Market View', '\u65B0\u5EFA\u884C\u60C5\u89C6\u56FE') : L('New Page', '\u65B0\u5EFA\u5DE5\u4F5C\u533A')"
                      @click="dashMarketsMode ? createMarketWorkspace() : createDashboardWorkspace()" v-html="ICO.plus"></button>
            </div>

            <div class="ft-tools-group">
              <button type="button" class="ft-icon-btn"
                      :title="L('Add Widget', '\u6DFB\u52A0\u6A21\u5757')" :aria-label="L('Add Widget', '\u6DFB\u52A0\u6A21\u5757')"
                      @click="openWidgetGallery(dashMarketsMode ? 'markets' : 'dashboard')"
                      v-html="ICO.widgetAdd"></button>
              <button v-if="!dashMarketsMode" type="button"
                      :class="['ft-icon-btn', !dashboardLayout.locked ? 'warn-on' : '']"
                      :aria-pressed="!dashboardLayout.locked"
                      :title="dashboardLayout.locked ? L('Layout locked \u2014 click to unlock', '\u5DF2\u9501\u5B9A\u5E03\u5C40\uFF0C\u70B9\u51FB\u89E3\u9501\u7F16\u8F91') : L('Editing \u2014 click to lock layout', '\u7F16\u8F91\u4E2D\uFF0C\u70B9\u51FB\u9501\u5B9A\u5E03\u5C40')"
                      :aria-label="dashboardLayout.locked ? L('Unlock Layout', '\u89E3\u9501\u5E03\u5C40') : L('Lock Layout', '\u9501\u5B9A\u5E03\u5C40')"
                      @click="toggleDashboardLock()"
                      v-html="dashboardLayout.locked ? ICO.lock : ICO.unlock"></button>
              <button v-else type="button"
                      :class="['ft-icon-btn', !marketLayout.locked ? 'warn-on' : '']"
                      :aria-pressed="!marketLayout.locked"
                      :title="marketLayout.locked ? L('Layout locked \u2014 click to unlock', '\u5DF2\u9501\u5B9A\u5E03\u5C40\uFF0C\u70B9\u51FB\u89E3\u9501\u7F16\u8F91') : L('Editing \u2014 click to lock layout', '\u7F16\u8F91\u4E2D\uFF0C\u70B9\u51FB\u9501\u5B9A\u5E03\u5C40')"
                      :aria-label="marketLayout.locked ? L('Unlock Layout', '\u89E3\u9501\u5E03\u5C40') : L('Lock Layout', '\u9501\u5B9A\u5E03\u5C40')"
                      @click="toggleMarketLock()"
                      v-html="marketLayout.locked ? ICO.lock : ICO.unlock"></button>
              <button v-if="!dashMarketsMode" type="button" :class="['ft-icon-btn', dashCompact ? 'on' : '']"
                      :aria-pressed="dashCompact" :title="L('Compact Layout', '\u7D27\u51D1\u5E03\u5C40')" :aria-label="L('Compact Layout', '\u7D27\u51D1\u5E03\u5C40')"
                      @click="dashCompact = !dashCompact" v-html="ICO.compact"></button>
              <button v-else type="button" :class="['ft-icon-btn', mktCompact ? 'on' : '']"
                      :aria-pressed="mktCompact" :title="L('Compact Layout', '\u7D27\u51D1\u5E03\u5C40')" :aria-label="L('Compact Layout', '\u7D27\u51D1\u5E03\u5C40')"
                      @click="mktCompact = !mktCompact" v-html="ICO.compact"></button>
              <button v-if="!dashMarketsMode" type="button" :class="['ft-icon-btn', dashPulseOpen ? 'on' : '']"
                      :aria-pressed="dashPulseOpen" :title="L('Inspector', '\u68C0\u67E5\u5668')" :aria-label="L('Toggle Inspector', '\u5207\u6362\u68C0\u67E5\u5668')"
                      @click="dashPulseOpen = !dashPulseOpen" v-html="ICO.panelRight"></button>
              <button v-else type="button" :class="['ft-icon-btn', mktDetailOpen ? 'on' : '']"
                      :aria-pressed="mktDetailOpen" :title="L('Symbol Inspector', '\u68C0\u67E5\u5668')" :aria-label="L('Toggle Symbol Inspector', '\u5207\u6362\u8BE6\u60C5\u68C0\u67E5\u5668')"
                      @click="mktDetailOpen = !mktDetailOpen" v-html="ICO.panelRight"></button>
              <span class="ft-sep"></span>
              <button type="button" :class="['ft-icon-btn', (newsFetching || marketLoading) ? 'on' : '']"
                      :title="L('Refresh', '\u5237\u65B0')" :aria-label="L('Refresh', '\u5237\u65B0')"
                      @click="dashMarketsMode ? refreshMarketAll() : refreshDashboardAll()" v-html="ICO.reload"></button>
              <button type="button" class="ft-icon-btn"
                      :title="cfg.ui_theme === 'dark' ? L('Light Theme', '\u6D45\u8272\u5916\u89C2') : L('Dark Theme', '\u6DF1\u8272\u5916\u89C2')" :aria-label="L('Toggle Theme', '\u5207\u6362\u5916\u89C2')"
                      @click="toggleTheme()"
                      v-html="cfg.ui_theme === 'dark' ? ICO.sun : ICO.moon"></button>
            </div>
          </div>

          <template v-if="!dashMarketsMode">

          <!-- \u884C\u60C5\u4E0E\u5FEB\u8BAF\u8054\u5408\u6EDA\u52A8\u5E26 -->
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
                  <div class="ft-panel-head" :data-wtype="w.type"
                       @pointerdown="startDrag($event)"
                       @dblclick="toggleMaximize()">
                    <div class="ft-panel-title">
                      <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">{{ displayWidgetTitle(w) }}</span>
                    </div>
                    <div style="display:flex;align-items:center;gap:3px;flex:none" @dblclick.stop>
                      <template v-if="w.type === 'watchlist_slot'">
                        <div class="wl-head-extra o2-text-tabs" style="margin-right:4px">
                          <button v-for="iv in ['5m','15m','60m','1d','1w','1M']" :key="'wiv-' + w.id + '-' + iv" type="button"
                                  :class="['o2-text-tab', getDashWlInterval(w) === iv ? 'on' : '']"
                                  @click.stop="setDashWlInterval(w, iv)">{{ iv === '1M' ? '1M' : iv.toUpperCase() }}</button>
                        </div>
                        <button type="button" class="ft-ico-btn" title="AI \u7814\u5224" aria-label="AI \u7814\u5224" @click.stop="askAiAboutSymbol(getDashKlineData(w) || getDashWlSelected(w))" v-html="ICO.sparkle"></button>
                        <button type="button" class="ft-ico-btn wl-head-extra" :title="L('Open Markets', '\u6253\u5F00\u884C\u60C5')" :aria-label="L('Open Markets', '\u6253\u5F00\u884C\u60C5')" @click.stop="openDashboardMarketsPage()" v-html="ICO.chart"></button>
                        <button type="button"
                                :class="['ft-ico-btn', panelRefreshing['wl_' + w.id] ? 'is-spinning' : (panelJustRefreshed['wl_' + w.id] ? 'is-done' : '')]"
                                :disabled="!!panelRefreshing['wl_' + w.id]"
                                title="\u5237\u65B0" aria-label="\u5237\u65B0"
                                @click.stop="refreshPanel('wl_' + w.id, () => refreshDashWatchlistPanel(w), { successText: '\u5DF2\u5237\u65B0' })"
                                v-html="panelJustRefreshed['wl_' + w.id] ? ICO.check : ICO.reload"></button>
                      </template>
                      <template v-else-if="w.type === 'sector_heatmap'">
                        <button type="button"
                                :class="['ft-ico-btn', panelRefreshing.sector_heatmap ? 'is-spinning' : (panelJustRefreshed.sector_heatmap ? 'is-done' : '')]"
                                :disabled="!!panelRefreshing.sector_heatmap"
                                title="\u5237\u65B0" aria-label="\u5237\u65B0"
                                @click.stop="refreshPanel('sector_heatmap', () => loadMarketSectors(true), { successText: '\u5DF2\u5237\u65B0' })"
                                v-html="panelJustRefreshed.sector_heatmap ? ICO.check : ICO.reload"></button>
                      </template>
                      <template v-else-if="w.type === 'macro_curve'">
                        <button type="button" class="ft-ico-btn" title="AI \u7814\u5224" aria-label="AI \u7814\u5224" @click.stop="askAiMacro()" v-html="ICO.sparkle"></button>
                        <button type="button"
                                :class="['ft-ico-btn', panelRefreshing.macro_curve ? 'is-spinning' : (panelJustRefreshed.macro_curve ? 'is-done' : '')]"
                                :disabled="!!panelRefreshing.macro_curve"
                                title="\u5237\u65B0" aria-label="\u5237\u65B0"
                                @click.stop="refreshPanel('macro_curve', () => loadMacroData(true), { successText: '\u5DF2\u5237\u65B0' })"
                                v-html="panelJustRefreshed.macro_curve ? ICO.check : ICO.reload"></button>
                      </template>
                      <template v-else-if="w.type === 'geo_odds'">
                        <button type="button" class="ft-ico-btn" title="AI \u7814\u5224" aria-label="AI \u7814\u5224" @click.stop="askAiGeo()" v-html="ICO.sparkle"></button>
                        <button type="button"
                                :class="['ft-ico-btn', panelRefreshing.geo_odds ? 'is-spinning' : (panelJustRefreshed.geo_odds ? 'is-done' : '')]"
                                :disabled="!!panelRefreshing.geo_odds"
                                title="\u5237\u65B0" aria-label="\u5237\u65B0"
                                @click.stop="refreshPanel('geo_odds', () => loadGeoData(true), { successText: '\u5DF2\u5237\u65B0' })"
                                v-html="panelJustRefreshed.geo_odds ? ICO.check : ICO.reload"></button>
                      </template>
                      <template v-else-if="w.type === 'desk_note'">
                        <button type="button" class="ft-ico-btn" title="AI \u7814\u5224" aria-label="AI \u7814\u5224"
                                @click.stop="onAskAiFromWidget('\u8BF7\u57FA\u4E8E\u6700\u65B0 24 \u5C0F\u65F6\u5168\u7403\u60C5\u62A5\u7B80\u62A5\uFF0C\u63D0\u70BC\u4ECA\u65E5\u6700\u6838\u5FC3\u7684 3 \u6761\u4EA4\u6613\u4E3B\u7EBF\u4E0E\u6F5C\u5728\u9ED1\u5929\u9E45\u98CE\u63A7\u70B9')" v-html="ICO.sparkle"></button>
                        <button type="button"
                                :class="['ft-ico-btn', newsBriefLoading ? 'is-spinning' : '']"
                                :disabled="newsBriefLoading"
                                title="\u5237\u65B0\u7B80\u62A5" aria-label="\u5237\u65B0\u7B80\u62A5"
                                @click.stop="loadNewsBrief(true)" v-html="ICO.reload"></button>
                      </template>
                      <template v-else-if="w.type === 'entity_pulse'">
                        <button type="button"
                                :class="['ft-ico-btn', panelRefreshing.entity_pulse ? 'is-spinning' : (panelJustRefreshed.entity_pulse ? 'is-done' : '')]"
                                :disabled="!!panelRefreshing.entity_pulse"
                                title="\u5237\u65B0" aria-label="\u5237\u65B0"
                                @click.stop="refreshEntityPulse()"
                                v-html="panelJustRefreshed.entity_pulse ? ICO.check : ICO.reload"></button>
                      </template>
                      <button v-else-if="w.type === 'style_factor'" type="button" class="ft-ico-btn" title="AI \u7814\u5224" aria-label="AI \u7814\u5224"
                              @click.stop="onAskAiFromWidget('\u8BF7\u7ED3\u5408\u5F53\u524D\u5E02\u573A\u98CE\u683C\u8F6E\u52A8\uFF085\u65E5/20\u65E5/60\u65E5\u9886\u8DD1\u4E0E\u843D\u540E\u98CE\u683C\uFF09\u5206\u6790\u98CE\u683C\u5207\u6362\u8D8B\u52BF\u4E0E\u914D\u7F6E\u5EFA\u8BAE')" v-html="ICO.sparkle"></button>
                      <button v-else-if="w.type === 'live_wire'" type="button" class="ft-ico-btn" title="\u6253\u5F00\u65B0\u95FB\u6D41" aria-label="\u6253\u5F00\u65B0\u95FB\u6D41" @click.stop="tab = 'news'" v-html="ICO.external"></button>
                      <button v-else-if="w.type === 'connector_hub'" type="button" class="ft-ico-btn" title="\u8FDE\u63A5\u5668\u8BBE\u7F6E" aria-label="\u8FDE\u63A5\u5668\u8BBE\u7F6E" @click.stop="jumpToConnectorSettings('')" v-html="ICO.settings"></button>
                      <button v-if="w.type !== 'connector_hub'" type="button" class="ft-ico-btn" title="\u6A21\u5757\u8BBE\u7F6E" aria-label="\u6A21\u5757\u8BBE\u7F6E"
                              @click.stop="openWidgetConfig('dashboard', w)" v-html="ICO.settings"></button>
                      <button type="button" class="ft-ico-btn" :title="isMaximized ? '\u8FD8\u539F' : '\u653E\u5927'" :aria-label="isMaximized ? '\u8FD8\u539F' : '\u653E\u5927'"
                              @click.stop="toggleMaximize()" v-html="isMaximized ? ICO.minimize : ICO.maximize"></button>
                      <button v-if="!dashboardLayout.locked" type="button" class="ft-ico-btn danger" title="\u79FB\u9664" aria-label="\u79FB\u9664"
                              @click.stop="removeDashboardWidget(w.id)" v-html="ICO.close"></button>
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
                            placeholder="\u6DFB\u52A0\u81EA\u9009\u2026"
                            @pick="(it) => addSymbolToWatchlistAndPick(it, w)"
                            @toggle-watchlist="toggleWatchlistSymbol"
                          />
                        </div>
                        <div v-for="item in (marketOverview.watchlist || [])" :key="'dwl-' + w.id + '-' + item.secid"
                             :class="['wl-row', getDashWlSelected(w) && getDashWlSelected(w).secid === item.secid ? 'on' : '']"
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
                            <button type="button" class="wl-pin-btn" title="\u7F6E\u9876" aria-label="\u7F6E\u9876"
                                    @click.stop="pinWatchlistSymbol(item)">\u2191</button>
                            <button type="button" class="wl-del-btn" title="\u79FB\u9664" aria-label="\u79FB\u9664"
                                    @click.stop="toggleWatchlistSymbol(item)">\xD7</button>
                          </span>
                        </div>
                      </div>
                      <split-resizer direction="v" v-model="dashWatchlistWidth" :min="145" :max="380" @commit="saveDashboardLayoutDebounced" />
                      <div class="wl-chart-col">
                        <div class="wl-chart-head">
                          <b style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">{{ (getDashKlineData(w) && getDashKlineData(w).name) || (getDashWlSelected(w) && getDashWlSelected(w).name) || '-' }}</b>
                          <span class="ft-mono hint">{{ (getDashWlSelected(w) && getDashWlSelected(w).symbol) || '' }}</span>
                          <span v-if="getDashKlineData(w) && getDashKlineData(w).price != null" class="ft-mono" style="font-weight:700">
                            {{ fmtPrice(getDashKlineData(w).price) }}
                            <span :style="{ color: (getDashKlineData(w).pct || 0) >= 0 ? 'var(--up)' : 'var(--down)' }">{{ fmtPct(getDashKlineData(w).pct) }}</span>
                          </span>
                          <span class="spacer"></span>
                          <div style="display:inline-flex;align-items:center;gap:3px">
                            <button type="button" :class="['ft-chip', (w.config && w.config.showMa !== false) ? 'on' : '']" @click="onUpdateWidgetConfig('dashboard', w.id, { showMa: w.config && w.config.showMa === false })">\u5747\u7EBF</button>
                            <button type="button" :class="['ft-chip', (w.config && w.config.showBoll) ? 'on' : '']" @click="onUpdateWidgetConfig('dashboard', w.id, { showBoll: !(w.config && w.config.showBoll) })">BOLL</button>
                            <button type="button" :class="['ft-chip', (w.config && w.config.showVol !== false) ? 'on' : '']" @click="onUpdateWidgetConfig('dashboard', w.id, { showVol: w.config && w.config.showVol === false })">\u91CF\u80FD</button>
                            <button type="button" :class="['ft-chip', (w.config && w.config.showMarkers !== false) ? 'on' : '']" @click="onUpdateWidgetConfig('dashboard', w.id, { showMarkers: w.config && w.config.showMarkers === false })">\u4E8B\u4EF6</button>
                          </div>
                        </div>
                        <div style="flex:1;min-height:0;position:relative">
                          <kline-chart :data="getDashKlineData(w)" :theme="cfg.ui_theme"
                                       :show-ma="!(w.config && w.config.showMa === false)"
                                       :show-boll="!!(w.config && w.config.showBoll)"
                                       :show-vol="!(w.config && w.config.showVol === false)"
                                       :show-markers="!(w.config && w.config.showMarkers === false)"
                                       :redlines="(w.config && w.config.redlines) || []"
                                       @pick-marker="onPickKlineNewsMarker" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Sector Heatmap -->
                  <div v-else-if="w.type === 'sector_heatmap'" class="ft-panel-body" style="padding:6px 8px;gap:6px;overflow:hidden">
                    <div v-if="marketSectors.length && (!w.config || w.config.showSummary !== false)" class="sh-meta-bar">
                      <div class="sh-breadth-grp">
                        <span class="ft-mono sh-up">\u2191 {{ marketSectors.filter(s => (s.pct || 0) > 0).length }}</span>
                        <span class="sh-mini-bar">
                          <span :style="{ width: Math.round((marketSectors.filter(s => (s.pct || 0) > 0).length / Math.max(1, marketSectors.length)) * 100) + '%', background: 'var(--up)' }"></span>
                          <span :style="{ width: Math.round((marketSectors.filter(s => (s.pct || 0) < 0).length / Math.max(1, marketSectors.length)) * 100) + '%', background: 'var(--down)' }"></span>
                        </span>
                        <span class="ft-mono sh-dn">\u2193 {{ marketSectors.filter(s => (s.pct || 0) < 0).length }}</span>
                      </div>
                      <span v-if="marketSectorsMeta.source" class="sh-src ft-mono">
                        {{ marketSectorsMeta.source }}<template v-if="marketSectorsMeta.is_live && marketSectorsMeta.quote_time"> \xB7 {{ marketSectorsMeta.quote_time }}</template>
                      </span>
                      <span class="sh-avg ft-mono">
                        <span class="hint">\u5747\u5E45</span>
                        <b :style="{ color: (marketSectors.reduce((a, b) => a + (Number(b.pct) || 0), 0) / marketSectors.length) >= 0 ? 'var(--up)' : 'var(--down)' }">
                          {{ (marketSectors.reduce((a, b) => a + (Number(b.pct) || 0), 0) / marketSectors.length) >= 0 ? '+' : '' }}{{ (marketSectors.reduce((a, b) => a + (Number(b.pct) || 0), 0) / marketSectors.length).toFixed(2) }}%
                        </b>
                      </span>
                    </div>
                    <div v-if="marketSectors.length" style="flex:1;min-height:0;display:flex;position:relative">
                      <sector-treemap :items="marketSectors" :config="w.config || {}" :theme="cfg.ui_theme" height="100%" @pick="onPickSector" />
                    </div>
                    <div v-else class="hint" style="padding:18px;text-align:center">\u52A0\u8F7D\u4E2D\u2026</div>
                  </div>

                  <!-- Macro Yields & FX Matrix -->
                  <div v-else-if="w.type === 'macro_curve'" class="ft-panel-body" style="padding:6px 8px;gap:6px;overflow-y:auto">
                    <div v-if="macroSpreadSummary" class="mc-spread-bar">
                      <div class="mc-spread-kpi">
                        <span class="mc-spread-lbl">10Y\u22122Y</span>
                        <b class="ft-mono mc-spread-val" :style="{ color: macroSpreadSummary.s10_2 < 0 ? 'var(--down)' : 'var(--up)' }">
                          {{ macroSpreadSummary.s10_2 >= 0 ? '+' : '' }}{{ macroSpreadSummary.s10_2 }}<span class="mc-spread-unit">bp</span>
                        </b>
                      </div>
                      <span :class="['mc-spread-state', macroSpreadSummary.s10_2 < 0 ? 'high' : (macroSpreadSummary.s10_2 < 25 ? 'warn' : 'ok')]">
                        {{ macroSpreadSummary.s10_2 < 0 ? '\u66F2\u7EBF\u5012\u6302' : (macroSpreadSummary.s10_2 < 25 ? '\u66F2\u7EBF\u5E73\u5766' : '\u6B63\u5E38\u9661\u5CED') }}
                      </span>
                    </div>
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

                  <!-- Geopolitics Polymarket -->
                  <div v-else-if="w.type === 'geo_odds'" class="ft-panel-body pm-body">
                    <div class="pm-bar">
                      <div class="o2-text-tabs">
                        <button v-for="tg in [{id:'all',l:'\u5168\u90E8'},{id:'geopolitics',l:'\u5730\u7F18'},{id:'economy',l:'\u5B8F\u89C2'}]" :key="tg.id"
                                type="button" :class="['o2-text-tab', ((w.config && w.config.tag) || 'all') === tg.id ? 'on' : '']"
                                @click="onUpdateWidgetConfig('dashboard', w.id, { tag: tg.id })">{{ tg.l }}</button>
                      </div>
                      <span class="pm-src">Polymarket</span>
                    </div>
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
                            {{ geoExpandedIds[ev.id] ? '\u6536\u8D77\u9009\u9879' : ('\u5C55\u5F00\u66F4\u591A \xB7 \u5171 ' + (ev.total_outcomes || ev.outcomes.length) + ' \u9879') }}
                          </button>
                        </div>
                        <!-- Binary Yes/No event or legacy fallback -->
                        <div v-else class="pm-opts">
                          <div class="pm-opt-row" @click="openNewsInBrowser(ev.url)">
                            <div class="pm-opt-top">
                              <span class="pm-opt-lbl pm-bin-tag"
                                    :title="ev.is_binary === true ? L('Binary: Yes', '\u4E8C\u5143\u9884\u6D4B\uFF1A\u662F') : L('Restart backend to load options', '\u9700\u91CD\u542F\u540E\u7AEF\u670D\u52A1\u4EE5\u52A0\u8F7D\u591A\u9009\u9879\u8BE6\u60C5')">
                                {{ ev.is_binary === true ? L('Yes', '\u662F (Yes)') : (geoTopOutcome(ev) || L('Leading Prob', '\u9886\u5148\u6982\u7387')) }}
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

                  <!-- Connector Hub -->
                  <div v-else-if="w.type === 'connector_hub'" class="ft-panel-body ch-body">
                    <div class="ch-summary">
                      <span class="ch-summary-lbl">\u6570\u636E\u8FDE\u63A5\u5668</span>
                      <span class="ch-summary-val ft-mono">{{ readyConnectorCount }} / {{ (cfg.api_connectors || []).length }} \u5C31\u7EEA</span>
                    </div>
                    <div class="ch-list">
                      <div v-for="c in (cfg.api_connectors || []).slice(0, 24)" :key="'dc-' + c.id"
                           class="ch-row"
                           @click="jumpToConnectorSettings(c.id)">
                        <div class="ch-main">
                          <span class="ch-name" :title="c.name">{{ c.name }}</span>
                          <span class="ch-cat">{{ c.category || 'other' }}</span>
                        </div>
                        <span v-if="c.auth_type === 'none'" class="ch-status ok">\u76F4\u8FDE</span>
                        <span v-else-if="c.api_key_set || c.api_secret_set" class="ch-status blue">\u5DF2\u914D\u7F6E</span>
                        <span v-else class="ch-status muted">\u5F85\u914D\u7F6E</span>
                      </div>
                    </div>
                  </div>

                  <!-- Entity Pulse -->
                  <div v-else-if="w.type === 'entity_pulse'" class="ft-panel-body ep-body">
                    <div class="ep-toolbar">
                      <div class="ep-pills" role="group" aria-label="\u7EDF\u8BA1\u65F6\u95F4\u7A97">
                        <button v-for="opt in [{ h: 24, l: '24H' }, { h: 168, l: '7D' }, { h: 720, l: '30D' }]"
                                :key="'eph-' + opt.h" type="button"
                                :class="['ep-pill', entityPulseHours === opt.h ? 'on' : '']"
                                @click="setEntityPulseHours(opt.h)">{{ opt.l }}</button>
                      </div>
                      <span class="hint ft-mono" style="font-size:10.5px">{{ newsEntities.length }} \u5B9E\u4F53</span>
                    </div>

                    <div v-if="!newsEntities.length && !(entityGraph.nodes && entityGraph.nodes.length)"
                         class="hint" style="flex:1;display:flex;align-items:center;justify-content:center;padding:18px 8px;text-align:center">
                      {{ panelRefreshing.entity_pulse ? '\u52A0\u8F7D\u4E2D\u2026' : '\u6682\u65E0\u5B9E\u4F53\u6570\u636E' }}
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
                              <th>\u5B9E\u4F53</th>
                              <th style="text-align:center">\u7C7B\u522B</th>
                              <th style="text-align:right">\u63D0\u53CA</th>
                              <th style="text-align:right">\u60C5\u7EEA</th>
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

                  <!-- Live Wire -->
                  <div v-else-if="w.type === 'live_wire'" class="ft-panel-body" style="padding:5px 8px;gap:4px">
                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding-bottom:5px;border-bottom:1px solid var(--fin-hairline);flex:none">
                      <div class="news-lang-pills">
                        <button v-for="lg in [{id:'all',l:L('All','\u5168\u90E8')},{id:'zh',l:L('ZH','\u4E2D')},{id:'en',l:L('EN','\u82F1')},{id:'ru',l:L('RU','\u4FC4')},{id:'ja',l:L('JA','\u65E5')}]" :key="lg.id"
                                type="button" :class="['news-pill-btn', liveWireLang(w) === lg.id ? 'on' : '']"
                                @click="setLiveWireLang('dashboard', w, lg.id)">{{ lg.l }}</button>
                      </div>
                      <div class="news-lang-pills">
                        <button v-for="st in [{id:'all',l:'\u5168\u90E8'},{id:'bullish',l:'\u5229\u591A'},{id:'bearish',l:'\u5229\u7A7A'}]" :key="st.id"
                                type="button" :class="['news-pill-btn', ((w.config && w.config.sentiment) || 'all') === st.id ? 'on' : '']"
                                @click="onUpdateWidgetConfig('dashboard', w.id, { sentiment: st.id })">{{ st.l }}</button>
                      </div>
                      <span class="spacer"></span>
                      <span class="hint ft-mono">{{ liveWireItemsFor(w).length }} / {{ newsStatus.items_total || 0 }}</span>
                    </div>
                    <div style="flex:1;min-height:0;overflow-y:auto">
                      <o2-empty v-if="!liveWireItemsFor(w).length" description="\u6682\u65E0\u5FEB\u8BAF" />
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
                      <div class="dn-skel-head">\u6B63\u5728\u63D0\u70BC 24H \u5168\u7403\u60C5\u62A5\u4E3B\u7EBF\u2026</div>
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
                           :title="'\u5DF2\u878D\u5408\u770B\u677F\u6A21\u5757\uFF1A' + newsBriefMeta.included_modules.join(' \xB7 ') + ' + \u57FA\u7840\u76D8\u9762/\u81EA\u9009/24H\u5FEB\u8BAF'">
                        <span>\u5DF2\u540C\u6B65\u300C{{ newsBriefMeta.workspace_name || '\u5F53\u524D\u770B\u677F' }}\u300D{{ newsBriefMeta.included_modules.length }} \u4E2A\u6A21\u5757 + \u57FA\u7840\u76D8\u9762</span>
                      </div>
                    </div>
                    <div v-else class="dn-empty">
                      <div class="hint" style="font-size:12px">\u6682\u65E0 24H \u5168\u7403\u4EA4\u6613\u7B80\u62A5</div>
                      <button type="button" class="ft-btn on" style="height:28px;padding:0 14px" @click="loadNewsBrief(true)">
                        <span>\u7ACB\u5373\u751F\u6210</span>
                      </button>
                    </div>
                  </div>

                  <div v-else-if="isQuantWidgetType(w.type)" class="ft-panel-body" style="padding:0;gap:0;overflow:hidden">
                    <quant-widget :type="w.type" :config="w.config || {}" :theme="cfg.ui_theme"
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
              </free-grid>
            </div>

            <split-resizer v-if="dashPulseOpen" direction="v" :reverse="true"
                           v-model="dashPulseWidth" :min="196" :max="480"
                           @commit="saveDashboardLayoutDebounced" />
            <aside v-if="dashPulseOpen" class="ft-pulse-rail" :style="{ width: dashPulseWidth + 'px' }">
              <div class="ft-pulse-sec" :title="'\u8FD1 ' + (newsStatus.net_tone_window || '24h').toUpperCase() + ' \u6309\u4E8B\u4EF6\u91CD\u8981\u6027\u52A0\u6743\u7EDF\u8BA1\uFF08\u6709\u6548\u6837\u672C ' + (newsStatus.net_tone_samples || 0) + ' \u6761\uFF09'">
                <div class="ft-pulse-lbl">
                  <span>\u60C5\u7EEA\u6307\u6570 <span class="ft-mono" style="font-size:10px;opacity:.65;margin-left:3px">{{ (newsStatus.net_tone_window || '24h').toUpperCase() }}</span></span>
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
                <div class="ft-pulse-lbl"><span>\u70ED\u95E8\u5B9E\u4F53</span><span class="ft-mono">{{ newsStatus.entities_total || 0 }}</span></div>
                <div v-for="ent in newsEntities.slice(0, 6)" :key="'pe-' + ent.id"
                     class="ft-mkt-row" style="cursor:pointer" @click="openEntityDossier(ent.canonical_name)">
                  <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--foreground)">{{ entityName(ent) }}</span>
                  <span class="ft-mono" :style="{ color: ent.net_sentiment > 0 ? 'var(--up)' : (ent.net_sentiment < 0 ? 'var(--down)' : 'var(--muted-foreground)') }">
                    {{ ent.mentions }}
                  </span>
                </div>
              </div>

              <div class="ft-pulse-sec">
                <div class="ft-pulse-lbl"><span>\u4EA4\u6613\u65F6\u6BB5</span><span class="hint ft-mono" style="font-size:10px">{{ localTzLabel }}</span></div>
                <div v-for="mk in marketHours" :key="mk.code" class="ft-mkt-row ft-mono">
                  <span style="font-weight:600;color:var(--foreground)">{{ mk.code }}</span>
                  <span :style="{ color: mk.open ? 'var(--up)' : 'var(--muted-foreground)' }">
                    {{ mk.detail }}
                  </span>
                </div>
              </div>
            </aside>
          </div>

          <div class="ft-statusbar ft-mono">
            <span>{{ L('Quotes ', '\u884C\u60C5 ') + ((marketOverview.stats && marketOverview.stats.total) || 0) + L(' \xB7 Feeds ', ' \xB7 \u8BA2\u9605\u6E90 ') + (newsStatus.feeds_enabled || 0) + '/' + (newsStatus.feeds_total || 0) + L(' \xB7 Unread ', ' \xB7 \u672A\u8BFB ') + (newsStatus.unread || 0) }}</span>
            <span>{{ dashboardLayout.locked ? L('Locked', '\u9501\u5B9A') : L('Editing', '\u7F16\u8F91\u4E2D') }}</span>
          </div>
          </template>

          <!-- \u5185\u5D4C\u884C\u60C5\u9875\uFF08\u4F5C\u4E3A\u770B\u677F\u72EC\u7ACB\u4E00\u9875\uFF0C\u5B8C\u6574\u4FDD\u7559\u591A\u5E02\u573A\u89C6\u56FE\u4E0E\u8BE6\u60C5\u68C0\u67E5\u5668\uFF09 -->
          <div v-else-if="marketsAlive" class="mk-embedded">
          <div class="mk-subbar">
            <div class="mk-subtabs" role="tablist" :aria-label="L('Market Views', '\u884C\u60C5\u5DE5\u4F5C\u533A')">
              <div v-for="ws in (marketLayout.workspaces || [])" :key="ws.id"
                   role="tab" tabindex="0" :aria-selected="marketLayout.activeWorkspace === ws.id"
                   :title="ws.name"
                   :class="['mk-subtab', marketLayout.activeWorkspace === ws.id ? 'on' : '']"
                   @click="switchMarketWorkspace(ws.id)"
                   @keydown.enter.prevent="switchMarketWorkspace(ws.id)">
                <input v-if="editingWsKey === 'mkt:' + ws.id"
                       v-model="editingWsName"
                       class="ws-tab-input"
                       aria-label="\u91CD\u547D\u540D\u5DE5\u4F5C\u533A"
                       @click.stop
                       @keydown.enter.prevent="commitWsRename('mkt', ws)"
                       @keydown.esc.prevent="cancelWsRename()"
                       @blur="commitWsRename('mkt', ws)" />
                <span v-else class="ws-tab-lbl" @dblclick.stop="startWsRename('mkt', ws)">{{ ws.name }}</span>
                <button v-if="(marketLayout.workspaces || []).length > 1 && editingWsKey !== 'mkt:' + ws.id"
                        type="button" class="ws-tab-del" title="\u5220\u9664\u5DE5\u4F5C\u533A" aria-label="\u5220\u9664\u5DE5\u4F5C\u533A"
                        @click.stop="deleteMarketWorkspaceById(ws.id)">\xD7</button>
              </div>
              <button type="button" class="mk-subtab-add" :title="L('New Market View', '\u65B0\u5EFA\u884C\u60C5\u89C6\u56FE')" @click="createMarketWorkspace()">
                <span v-html="ICO.plus"></span>
              </button>
            </div>
            <div class="mk-subbar-stats ft-mono">
              <span>{{ L('Total', '\u5171') }} {{ (marketOverview.stats && marketOverview.stats.total) || 0 }}</span>
              <span style="color:var(--up)">\u25B2 {{ (marketOverview.stats && marketOverview.stats.up) || 0 }}</span>
              <span style="color:var(--down)">\u25BC {{ (marketOverview.stats && marketOverview.stats.down) || 0 }}</span>
            </div>
          </div>

          <!-- KPI Cards (Apple Stocks Ribbon) -->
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
                <span class="ft-mono hint" style="font-size:10px">{{ (card.chg || 0) >= 0 ? '+' : '' }}{{ fmtPrice(card.chg) }}</span>
                <spark-line :values="card.spark" :up="(card.pct || 0) >= 0" />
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
                  <div class="ft-panel-head" :data-wtype="w.type"
                       @pointerdown="startDrag($event)"
                       @dblclick="toggleMaximize()">
                    <div class="ft-panel-title">
                      <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">{{ displayWidgetTitle(w) }}</span>
                    </div>
                    <div style="display:flex;align-items:center;gap:3px;flex:none" @dblclick.stop>
                      <template v-if="w.type === 'kline_main'">
                        <div class="wl-head-extra o2-text-tabs" style="margin-right:4px">
                          <button v-for="iv in ['5m','15m','60m','1d','1w','1M']" :key="'mkwiv-' + w.id + '-' + iv" type="button"
                                  :class="['o2-text-tab', getMktWidgetInterval(w) === iv ? 'on' : '']"
                                  @click.stop="setMktWidgetInterval(w, iv)">{{ iv === '1M' ? '1M' : iv.toUpperCase() }}</button>
                        </div>
                        <button type="button" class="ft-ico-btn" title="AI \u7814\u5224" aria-label="AI \u7814\u5224"
                                @click.stop="askAiAboutSymbol(getMktKlineData(w) || { secid: (w.config && w.config.secid) || mktSelectedSecid, name: (w.config && w.config.secidName) || mktSelectedName })"
                                v-html="ICO.sparkle"></button>
                      </template>
                      <template v-else-if="w.type === 'sector_heatmap'">
                        <button type="button"
                                :class="['ft-ico-btn', panelRefreshing.mkt_sector_heatmap ? 'is-spinning' : (panelJustRefreshed.mkt_sector_heatmap ? 'is-done' : '')]"
                                :disabled="!!panelRefreshing.mkt_sector_heatmap"
                                title="\u5237\u65B0" aria-label="\u5237\u65B0"
                                @click.stop="refreshPanel('mkt_sector_heatmap', () => loadMarketSectors(true), { successText: '\u5DF2\u5237\u65B0' })"
                                v-html="panelJustRefreshed.mkt_sector_heatmap ? ICO.check : ICO.reload"></button>
                      </template>
                      <template v-else-if="w.type === 'macro_curve'">
                        <button type="button"
                                :class="['ft-ico-btn', panelRefreshing.mkt_macro_curve ? 'is-spinning' : (panelJustRefreshed.mkt_macro_curve ? 'is-done' : '')]"
                                :disabled="!!panelRefreshing.mkt_macro_curve"
                                title="\u5237\u65B0" aria-label="\u5237\u65B0"
                                @click.stop="refreshPanel('mkt_macro_curve', () => loadMacroData(true), { successText: '\u5DF2\u5237\u65B0' })"
                                v-html="panelJustRefreshed.mkt_macro_curve ? ICO.check : ICO.reload"></button>
                      </template>
                      <template v-else-if="w.type === 'geo_odds'">
                        <button type="button"
                                :class="['ft-ico-btn', panelRefreshing.mkt_geo_odds ? 'is-spinning' : (panelJustRefreshed.mkt_geo_odds ? 'is-done' : '')]"
                                :disabled="!!panelRefreshing.mkt_geo_odds"
                                title="\u5237\u65B0" aria-label="\u5237\u65B0"
                                @click.stop="refreshPanel('mkt_geo_odds', () => loadGeoData(true), { successText: '\u5DF2\u5237\u65B0' })"
                                v-html="panelJustRefreshed.mkt_geo_odds ? ICO.check : ICO.reload"></button>
                      </template>
                      <template v-else-if="w.type === 'live_wire'">
                        <button type="button" class="ft-ico-btn" title="\u6253\u5F00\u65B0\u95FB\u6D41" aria-label="\u6253\u5F00\u65B0\u95FB\u6D41" @click.stop="tab = 'news'" v-html="ICO.external"></button>
                      </template>
                      <template v-else-if="w.type.startsWith('movers_')">
                        <button type="button"
                                :class="['ft-ico-btn', panelRefreshing[w.type] ? 'is-spinning' : (panelJustRefreshed[w.type] ? 'is-done' : '')]"
                                :disabled="!!panelRefreshing[w.type]"
                                title="\u5237\u65B0" aria-label="\u5237\u65B0"
                                @click.stop="refreshPanel(w.type, () => loadMarketMovers(true), { successText: '\u5DF2\u5237\u65B0' })"
                                v-html="panelJustRefreshed[w.type] ? ICO.check : ICO.reload"></button>
                      </template>
                      <span v-else-if="w.type === 'watchlist'" class="ft-mono hint" style="font-size:10.5px;margin-right:2px">{{ (marketOverview.watchlist || []).length }}</span>
                      <span v-else-if="w.type.startsWith('panel_')" class="ft-mono hint" style="font-size:10.5px;margin-right:2px">{{ (marketPanelItems(w) || []).length }}</span>
                      <button type="button" class="ft-ico-btn" title="\u6A21\u5757\u8BBE\u7F6E" aria-label="\u6A21\u5757\u8BBE\u7F6E"
                              @click.stop="openWidgetConfig('markets', w)" v-html="ICO.settings"></button>
                      <button type="button" class="ft-ico-btn" :title="isMaximized ? '\u8FD8\u539F' : '\u653E\u5927'" :aria-label="isMaximized ? '\u8FD8\u539F' : '\u653E\u5927'"
                              @click.stop="toggleMaximize()" v-html="isMaximized ? ICO.minimize : ICO.maximize"></button>
                      <button v-if="!marketLayout.locked" type="button" class="ft-ico-btn danger" title="\u79FB\u9664" aria-label="\u79FB\u9664"
                              @click.stop="removeMarketWidget(w.id)" v-html="ICO.close"></button>
                    </div>
                  </div>

                  <!-- K-Line Main -->
                  <div v-if="w.type === 'kline_main'" class="ft-panel-body" style="padding:4px 8px;overflow:hidden">
                    <div class="wl-chart-head">
                      <symbol-picker
                        :model-value="(w.config && w.config.secid) || mktSelectedSecid"
                        :label="(getMktKlineData(w) && getMktKlineData(w).name) || (w.config && w.config.secidName) || mktSelectedName || mktSelectedSymbol"
                        :watchlist="marketOverview.watchlist"
                        compact
                        width="132px"
                        @pick="(it) => setMktWidgetSymbol(w, it)"
                        @toggle-watchlist="toggleWatchlistSymbol"
                      />
                      <button v-if="w.config && w.config.secid" type="button" class="ft-chip"
                              @click="clearMktWidgetSymbol(w)">\u8DDF\u968F</button>
                      <span v-if="getMktKlineData(w) && getMktKlineData(w).price != null" class="ft-mono" style="font-weight:700">
                        {{ fmtPrice(getMktKlineData(w).price) }}
                        <span :style="{ color: (getMktKlineData(w).pct || 0) >= 0 ? 'var(--up)' : 'var(--down)' }">{{ fmtPct(getMktKlineData(w).pct) }}</span>
                      </span>
                      <span class="spacer"></span>
                      <div style="display:inline-flex;align-items:center;gap:3px">
                        <button type="button" :class="['ft-chip', !(w.config && w.config.showMa === false) ? 'on' : '']" @click="onUpdateWidgetConfig('markets', w.id, { showMa: w.config && w.config.showMa === false })">\u5747\u7EBF</button>
                        <button type="button" :class="['ft-chip', !!(w.config && w.config.showBoll) ? 'on' : '']" @click="onUpdateWidgetConfig('markets', w.id, { showBoll: !(w.config && w.config.showBoll) })">BOLL</button>
                        <button type="button" :class="['ft-chip', !(w.config && w.config.showVol === false) ? 'on' : '']" @click="onUpdateWidgetConfig('markets', w.id, { showVol: w.config && w.config.showVol === false })">\u91CF\u80FD</button>
                        <button type="button" :class="['ft-chip', !(w.config && w.config.showMarkers === false) ? 'on' : '']" @click="onUpdateWidgetConfig('markets', w.id, { showMarkers: w.config && w.config.showMarkers === false })">\u4E8B\u4EF6</button>
                      </div>
                    </div>
                    <div style="flex:1;min-height:0;position:relative">
                      <kline-chart :data="getMktKlineData(w)" :theme="cfg.ui_theme"
                                   :show-ma="!(w.config && w.config.showMa === false)"
                                   :show-boll="!!(w.config && w.config.showBoll)"
                                   :show-vol="!(w.config && w.config.showVol === false)"
                                   :show-markers="!(w.config && w.config.showMarkers === false)"
                                   :redlines="(w.config && w.config.redlines) || []"
                                   @pick-marker="onPickKlineNewsMarker" />
                    </div>
                  </div>

                  <!-- Sector Heatmap -->
                  <div v-else-if="w.type === 'sector_heatmap'" class="ft-panel-body" style="padding:6px 8px;gap:6px;overflow:hidden">
                    <div v-if="marketSectors.length && (!w.config || w.config.showSummary !== false)" class="sh-meta-bar">
                      <div class="sh-breadth-grp">
                        <span class="ft-mono sh-up">\u2191 {{ marketSectors.filter(s => (s.pct || 0) > 0).length }}</span>
                        <span class="sh-mini-bar">
                          <span :style="{ width: Math.round((marketSectors.filter(s => (s.pct || 0) > 0).length / Math.max(1, marketSectors.length)) * 100) + '%', background: 'var(--up)' }"></span>
                          <span :style="{ width: Math.round((marketSectors.filter(s => (s.pct || 0) < 0).length / Math.max(1, marketSectors.length)) * 100) + '%', background: 'var(--down)' }"></span>
                        </span>
                        <span class="ft-mono sh-dn">\u2193 {{ marketSectors.filter(s => (s.pct || 0) < 0).length }}</span>
                      </div>
                      <span v-if="marketSectorsMeta.source" class="sh-src ft-mono">
                        {{ marketSectorsMeta.source }}<template v-if="marketSectorsMeta.is_live && marketSectorsMeta.quote_time"> \xB7 {{ marketSectorsMeta.quote_time }}</template>
                      </span>
                      <span class="sh-avg ft-mono">
                        <span class="hint">\u5747\u5E45</span>
                        <b :style="{ color: (marketSectors.reduce((a, b) => a + (Number(b.pct) || 0), 0) / marketSectors.length) >= 0 ? 'var(--up)' : 'var(--down)' }">
                          {{ (marketSectors.reduce((a, b) => a + (Number(b.pct) || 0), 0) / marketSectors.length) >= 0 ? '+' : '' }}{{ (marketSectors.reduce((a, b) => a + (Number(b.pct) || 0), 0) / marketSectors.length).toFixed(2) }}%
                        </b>
                      </span>
                    </div>
                    <div v-if="marketSectors.length" style="flex:1;min-height:0;display:flex;position:relative">
                      <sector-treemap :items="marketSectors" :config="w.config || {}" :theme="cfg.ui_theme" height="100%" @pick="onPickSector" />
                    </div>
                    <div v-else class="hint" style="padding:18px;text-align:center">\u52A0\u8F7D\u4E2D\u2026</div>
                  </div>

                  <!-- Macro Curve -->
                  <div v-else-if="w.type === 'macro_curve'" class="ft-panel-body" style="padding:6px 8px;gap:6px;overflow-y:auto">
                    <div v-if="macroSpreadSummary" class="mc-spread-bar">
                      <div class="mc-spread-kpi">
                        <span class="mc-spread-lbl">10Y\u22122Y</span>
                        <b class="ft-mono mc-spread-val" :style="{ color: macroSpreadSummary.s10_2 < 0 ? 'var(--down)' : 'var(--up)' }">
                          {{ macroSpreadSummary.s10_2 >= 0 ? '+' : '' }}{{ macroSpreadSummary.s10_2 }}<span class="mc-spread-unit">bp</span>
                        </b>
                      </div>
                      <span :class="['mc-spread-state', macroSpreadSummary.s10_2 < 0 ? 'high' : (macroSpreadSummary.s10_2 < 25 ? 'warn' : 'ok')]">
                        {{ macroSpreadSummary.s10_2 < 0 ? '\u66F2\u7EBF\u5012\u6302' : (macroSpreadSummary.s10_2 < 25 ? '\u66F2\u7EBF\u5E73\u5766' : '\u6B63\u5E38\u9661\u5CED') }}
                      </span>
                    </div>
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

                  <!-- Geo Odds -->
                  <div v-else-if="w.type === 'geo_odds'" class="ft-panel-body pm-body">
                    <div class="pm-bar">
                      <div class="o2-text-tabs">
                        <button v-for="tg in [{id:'all',l:'\u5168\u90E8'},{id:'geopolitics',l:'\u5730\u7F18'},{id:'economy',l:'\u5B8F\u89C2'}]" :key="tg.id"
                                type="button" :class="['o2-text-tab', ((w.config && w.config.tag) || 'all') === tg.id ? 'on' : '']"
                                @click="onUpdateWidgetConfig('markets', w.id, { tag: tg.id })">{{ tg.l }}</button>
                      </div>
                      <span class="pm-src">Polymarket</span>
                    </div>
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
                            {{ geoExpandedIds[ev.id] ? '\u6536\u8D77\u9009\u9879' : ('\u5C55\u5F00\u66F4\u591A \xB7 \u5171 ' + (ev.total_outcomes || ev.outcomes.length) + ' \u9879') }}
                          </button>
                        </div>
                        <div v-else class="pm-opts">
                          <div class="pm-opt-row" @click="openNewsInBrowser(ev.url)">
                            <div class="pm-opt-top">
                              <span class="pm-opt-lbl pm-bin-tag"
                                    :title="ev.is_binary === true ? L('Binary: Yes', '\u4E8C\u5143\u9884\u6D4B\uFF1A\u662F') : L('Restart backend to load options', '\u9700\u91CD\u542F\u540E\u7AEF\u670D\u52A1\u4EE5\u52A0\u8F7D\u591A\u9009\u9879\u8BE6\u60C5')">
                                {{ ev.is_binary === true ? L('Yes', '\u662F (Yes)') : (geoTopOutcome(ev) || L('Leading Prob', '\u9886\u5148\u6982\u7387')) }}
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

                  <!-- Live Wire -->
                  <div v-else-if="w.type === 'live_wire'" class="ft-panel-body" style="padding:5px 8px;gap:4px">
                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding-bottom:5px;border-bottom:1px solid var(--fin-hairline);flex:none">
                      <div class="news-lang-pills">
                        <button v-for="lg in [{id:'all',l:L('All','\u5168\u90E8')},{id:'zh',l:L('ZH','\u4E2D')},{id:'en',l:L('EN','\u82F1')},{id:'ru',l:L('RU','\u4FC4')},{id:'ja',l:L('JA','\u65E5')}]" :key="lg.id"
                                type="button" :class="['news-pill-btn', liveWireLang(w) === lg.id ? 'on' : '']"
                                @click="setLiveWireLang('markets', w, lg.id)">{{ lg.l }}</button>
                      </div>
                      <div class="news-lang-pills">
                        <button v-for="st in [{id:'all',l:'\u5168\u90E8'},{id:'bullish',l:'\u5229\u591A'},{id:'bearish',l:'\u5229\u7A7A'}]" :key="st.id"
                                type="button" :class="['news-pill-btn', ((w.config && w.config.sentiment) || 'all') === st.id ? 'on' : '']"
                                @click="onUpdateWidgetConfig('markets', w.id, { sentiment: st.id })">{{ st.l }}</button>
                      </div>
                      <span class="spacer"></span>
                      <span class="hint ft-mono">{{ liveWireItemsFor(w).length }}</span>
                    </div>
                    <div style="flex:1;min-height:0;overflow-y:auto">
                      <o2-empty v-if="!liveWireItemsFor(w).length" description="\u6682\u65E0\u5FEB\u8BAF" />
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
                        placeholder="\u6DFB\u52A0\u81EA\u9009\u2026"
                        @pick="(it) => addSymbolToWatchlistAndPick(it, null)"
                        @toggle-watchlist="toggleWatchlistSymbol"
                      />
                    </div>
                    <div style="flex:1;min-height:0;overflow-y:auto">
                      <div v-for="row in (marketOverview.watchlist || [])" :key="w.id + '-' + row.secid"
                           :class="['mk-row', 'mk-row-wl', mktSelectedSecid === row.secid ? 'on' : '', (w.config && w.config.hideChg) ? 'no-chg' : '', (w.config && w.config.hideSpark) ? 'no-spark' : '']"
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
                          <button type="button" class="wl-pin-btn" title="\u7F6E\u9876" aria-label="\u7F6E\u9876"
                                  @click.stop="pinWatchlistSymbol(row)">\u2191</button>
                          <button type="button" class="wl-del-btn" title="\u79FB\u9664" aria-label="\u79FB\u9664"
                                  @click.stop="toggleWatchlistSymbol(row)">\xD7</button>
                        </span>
                      </div>
                    </div>
                  </div>

                  <!-- Quant & Custom ECharts -->
                  <div v-else-if="isQuantWidgetType(w.type)" class="ft-panel-body" style="padding:0;gap:0;overflow:hidden">
                    <quant-widget :type="w.type" :config="w.config || {}" :theme="cfg.ui_theme"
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
                            :title="isInWatchlist(mktSelectedSecid) ? '\u79FB\u51FA\u81EA\u9009' : '\u52A0\u5165\u81EA\u9009'"
                            :aria-label="isInWatchlist(mktSelectedSecid) ? '\u79FB\u51FA\u81EA\u9009' : '\u52A0\u5165\u81EA\u9009'"
                            @click="toggleWatchlistSymbol({ secid: mktSelectedSecid, symbol: mktSelectedSymbol || mktSelectedSecid, name: (mktKlineData && mktKlineData.name) || mktSelectedName })"
                            v-html="isInWatchlist(mktSelectedSecid) ? ICO.starFill : ICO.star"></button>
                    <button type="button" class="ft-icon-btn" style="width:24px;height:24px" title="AI \u7814\u5224" aria-label="AI \u7814\u5224"
                            @click="askAiAboutSymbol(mktKlineData || { secid: mktSelectedSecid, name: mktSelectedName })"
                            v-html="ICO.sparkle"></button>
                    <button type="button" class="ft-icon-btn" style="width:24px;height:24px" title="\u6536\u8D77" aria-label="\u6536\u8D77" @click="closeMktDetail" v-html="ICO.close"></button>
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
                          @click="mktInterval = iv; loadMarketKline(mktSelectedSecid, true)">{{ iv === '1M' ? '1M' : iv.toUpperCase() }}</button>
                </div>
                <div class="o2-text-tabs" style="margin-left:auto">
                  <button type="button" :class="['o2-text-tab', chartOpts.ma ? 'on' : '']" :aria-pressed="chartOpts.ma" @click="chartOpts.ma = !chartOpts.ma">\u5747\u7EBF</button>
                  <button type="button" :class="['o2-text-tab', chartOpts.vol ? 'on' : '']" :aria-pressed="chartOpts.vol" @click="chartOpts.vol = !chartOpts.vol">\u91CF\u80FD</button>
                  <button type="button" :class="['o2-text-tab', chartOpts.markers ? 'on' : '']" :aria-pressed="chartOpts.markers" @click="chartOpts.markers = !chartOpts.markers">\u4E8B\u4EF6</button>
                </div>
              </div>

              <div class="mk-chart-box" :style="{ height: mktDetailChartHeight + 'px' }">
                <kline-chart :data="mktKlineData" :theme="cfg.ui_theme"
                             :show-ma="chartOpts.ma" :show-vol="chartOpts.vol" :show-markers="chartOpts.markers"
                             @pick-marker="onPickKlineNewsMarker" />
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
                  <span class="mkd-tech-lbl">\u6570\u636E\u6E90</span>
                  <span class="mkd-tech-src">{{ mktKlineData.source }}</span>
                </div>
              </div>

              <div style="flex:1;min-height:0;overflow-y:auto;padding:8px 12px;display:flex;flex-direction:column;gap:4px">
                <div class="ft-pulse-lbl" style="margin-bottom:2px">
                  <span>\u5173\u8054\u5FEB\u8BAF</span>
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

          <div class="ft-statusbar ft-mono">
            <span>{{ L('Total ', '\u5171 ') + ((marketOverview.stats && marketOverview.stats.total) || 0) + L(' \xB7 Up ', ' \xB7 \u6DA8 ') + ((marketOverview.stats && marketOverview.stats.up) || 0) + L(' \xB7 Down ', ' \xB7 \u8DCC ') + ((marketOverview.stats && marketOverview.stats.down) || 0) }}</span>
            <span>{{ marketLayout.locked ? L('Locked', '\u9501\u5B9A') : L('Editing', '\u7F16\u8F91\u4E2D') }}</span>
          </div>
          </div>
      </div>
`};export{a as DashboardView};
