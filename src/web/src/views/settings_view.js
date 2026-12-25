import { useO2Context } from '../core/context.js'

export const SettingsView = {
  name: 'SettingsView',
  setup() {
    return useO2Context()
  },
  template: `
        <div class="settings">
          <div class="oc-settings-wrap">
            <div class="oc-settings-inner">
              <aside class="oc-sider">
                <button type="button" class="oc-back-btn" @click="exitSettings">
                  <span v-html="ICO.left"></span>
                  <span>返回应用</span>
                </button>
                <div class="oc-search-box">
                  <span class="oc-search-ico" v-html="ICO.search"></span>
                  <input v-model="settingsSearch" type="text" class="oc-search-input" placeholder="搜索设置项…" />
                  <button v-if="settingsSearch" type="button" class="oc-search-clear" @click="settingsSearch = ''">
                    <span v-html="ICO.close"></span>
                  </button>
                </div>
                <nav class="oc-nav">
                  <div v-for="(grp, gi) in ocSettingsGroups" :key="gi" class="oc-nav-group">
                    <div v-if="grp.label" class="oc-nav-group-label">{{ grp.label }}</div>
                    <button v-for="item in grp.items" :key="item.key" type="button"
                            :class="[
                              'oc-nav-item',
                              !settingsSearch.trim() && settingsSection === item.key ? 'on' : '',
                              settingsSearch.trim() && isNavMatched(item.key) ? 'on' : '',
                              settingsSearch.trim() && !isNavMatched(item.key) ? 'dim' : '',
                            ]"
                            @click="selectSettingsNav(item.key)">
                      <span class="oc-nav-ico" v-html="item.icon"></span>
                      <span>{{ item.label }}</span>
                      <span v-if="item.badge && item.badge()" class="oc-nav-badge">{{ item.badge() }}</span>
                    </button>
                  </div>
                </nav>
              </aside>

              <main class="oc-main" :class="{ switching: settingsOn }">
                <div class="oc-main-container">
                  <div v-if="!settingsSearch.trim()" class="oc-page-head">
                    <div>
                      <h2>{{ ocActiveMeta.title }}</h2>
                      <p>{{ ocActiveMeta.desc }}</p>
                    </div>
                    <div class="oc-head-right">
                      <span v-if="cfgSaveHint" class="oc-save-pill" data-i18n-skip><aui-morphing-text :text="cfgSaveHint" /></span>
                    </div>
                  </div>
                  <div v-else class="oc-page-head">
                    <div>
                      <h2>搜索结果：“{{ settingsSearch.trim() }}”</h2>
                      <p>点击左侧任一分类可退出搜索并查看完整分组</p>
                    </div>
                    <div class="oc-head-right">
                      <ui-button size="small" @click="settingsSearch = ''">清除搜索</ui-button>
                    </div>
                  </div>

                  <!-- 1. 常规与外观 (general -> appearance) -->
                  <template v-if="showSettingsSec('appearance')">
                    <div class="oc-group">
                      <h4 class="oc-group-title">{{ L('Language & Region', '语言与地区') }}</h4>
                      <div class="oc-card">
                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">{{ L('Interface Language', '界面语言') }}</div>
                            <div class="oc-row-desc">{{ L('App display language', '应用界面显示语言') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <ui-select :value="i18nStore.lang" style="width: 190px" @change="onLanguageSelect">
                              <ui-select-option value="en">English</ui-select-option>
                              <ui-select-option value="zh">简体中文</ui-select-option>
                            </ui-select>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">{{ L('Market Color Convention', '行情涨跌配色') }}</div>
                            <div class="oc-row-desc">{{ L('Up/down color direction', '涨跌颜色方向') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <ui-select :value="marketColorStore.scheme" style="width: 190px" @change="(v) => marketColorStore.setScheme(v)">
                              <ui-select-option value="intl">{{ L('Green Up / Red Down', '绿涨红跌') }}</ui-select-option>
                              <ui-select-option value="cn">{{ L('Red Up / Green Down', '红涨绿跌') }}</ui-select-option>
                            </ui-select>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="oc-group">
                      <h4 class="oc-group-title">{{ L('Appearance & Layout', '外观与布局') }}</h4>
                      <div class="oc-card">
                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">{{ L('Theme Mode', '外观模式') }}</div>
                            <div class="oc-row-desc">{{ L('Light or dark appearance', '浅色或深色主题') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <ui-select :value="cfg.ui_theme" style="width: 190px" @change="onThemeSelect">
                              <ui-select-option value="light">{{ L('Light', '浅色') }}</ui-select-option>
                              <ui-select-option value="dark">{{ L('Dark', '深色') }}</ui-select-option>
                            </ui-select>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">{{ L('Interface Layout', '界面布局') }}</div>
                            <div class="oc-row-desc">{{ L('Navigation and session layout', '导航与会话布局方式') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <div class="oc-layout-cards">
                              <!-- 侧边标签页 (default / sidebar) -->
                              <button type="button" :class="['oc-layout-card', (!cfg.ui_density || cfg.ui_density === 'default' || cfg.ui_density === 'comfortable') ? 'on' : '']"
                                      @click="cfg.ui_density = 'default'">
                                <div class="oc-layout-preview oc-prev-sidebar">
                                  <div class="oc-prev-sidecol">
                                    <span class="oc-wire-pill on"></span>
                                    <span class="oc-wire-pill"></span>
                                    <span class="oc-wire-pill"></span>
                                  </div>
                                  <div class="oc-prev-body">
                                    <span class="oc-wire-line"></span>
                                    <span class="oc-wire-line short"></span>
                                  </div>
                                </div>
                                <span class="oc-layout-label">{{ L('Sidebar', '侧边标签页') }}</span>
                              </button>

                              <!-- Card 3: 收件箱 / 紧凑 (compact) -->
                              <button type="button" :class="['oc-layout-card', cfg.ui_density === 'compact' ? 'on' : '']"
                                      @click="cfg.ui_density = 'compact'">
                                <div class="oc-layout-preview oc-prev-inbox">
                                  <div class="oc-prev-inboxcol">
                                    <span class="oc-prev-dotrow"><i class="dot-b"></i><b></b></span>
                                    <span class="oc-prev-dotrow"><i class="dot-g"></i><b></b></span>
                                    <span class="oc-prev-dotrow"><i class="dot-o"></i><b></b></span>
                                    <span class="oc-prev-dotrow"><i class="dot-b"></i><b></b></span>
                                  </div>
                                  <div class="oc-prev-body">
                                    <span class="oc-wire-line"></span>
                                    <span class="oc-wire-line short"></span>
                                  </div>
                                </div>
                                <span class="oc-layout-label">{{ L('Inbox', '收件箱') }}</span>
                              </button>
                            </div>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">{{ L('Default Landing View', '默认启动页面') }}</div>
                            <div class="oc-row-desc">{{ L('Initial view on launch', '启动时默认进入的页面') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <ui-select v-model:value="cfg.default_tab" style="width: 190px">
                              <ui-select-option value="ask">{{ L('AI Chat', '智能问答') }}</ui-select-option>
                              <ui-select-option v-if="cfg.news_enabled" value="dashboard">{{ L('Dashboard', '终端看板') }}</ui-select-option>
                              <ui-select-option v-if="cfg.news_enabled" value="news">{{ L('News', '新闻流') }}</ui-select-option>
                              <ui-select-option value="backtest">{{ L('Backtest', '回测') }}</ui-select-option>
                              <ui-select-option value="catalog">{{ L('Library & Search', '知识库与检索') }}</ui-select-option>
                              <ui-select-option value="browser">{{ L('Built-in Browser', '内置浏览器') }}</ui-select-option>
                            </ui-select>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">{{ L('Motion Tempo', '动效节奏 (Animate UI Tempo)') }}</div>
                            <div class="oc-row-desc">{{ L('Global animation speed', '全局动效快慢') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <ui-select v-model:value="uiTempo" style="width: 190px">
                              <ui-select-option :value="0.7">{{ L('Snappy (0.7×)', '极速 (0.7×)') }}</ui-select-option>
                              <ui-select-option :value="0.85">{{ L('Fast (0.85×)', '偏快 (0.85×)') }}</ui-select-option>
                              <ui-select-option :value="1">{{ L('Standard (1.0×)', '标准 (1.0×)') }}</ui-select-option>
                              <ui-select-option :value="1.15">{{ L('Relaxed (1.15×)', '舒缓 (1.15×)') }}</ui-select-option>
                              <ui-select-option :value="1.3">{{ L('Calm (1.3×)', '沉稳 (1.3×)') }}</ui-select-option>
                            </ui-select>
                          </div>
                        </div>
                      </div>
                    </div>
                  </template>

                  <!-- 3. 快捷键 (shortcuts) -->
                  <template v-if="showSettingsSec('shortcuts')">
                    <div id="oc-sec-shortcuts" class="oc-group">
                      <div class="oc-group-head">
                        <div>
                          <h4 class="oc-group-title" style="margin-bottom:2px">快捷键</h4>
                          <span class="hint" style="font-size:12px">右键点击任意可编辑项即可录制新快捷键</span>
                        </div>
                        <ui-button size="small" :disabled="!hasCustomShortcuts" @click="resetAllShortcuts">恢复默认</ui-button>
                      </div>
                    </div>

                    <div v-for="grp in shortcutGroups" :key="grp.key" class="oc-group">
                      <h4 class="oc-group-title">{{ grp.title }}</h4>
                      <div class="oc-card">
                        <div v-for="s in grp.items" :key="s.id"
                             :class="['oc-row', s.editable ? 'oc-kbd-editable' : '']"
                             :title="s.editable ? '右键录制新快捷键' : '固定手势'"
                             @contextmenu="s.editable && onShortcutContext($event, s)">
                          <div class="oc-row-info">
                            <div class="oc-row-title">{{ s.title }}</div>
                            <div class="oc-row-desc">{{ s.desc }}</div>
                          </div>
                          <div class="oc-row-ctrl" style="display:flex;align-items:center;gap:8px">
                            <button v-if="s.editable && isShortcutModified(s.id) && recordingShortcutId !== s.id"
                                    type="button" class="oc-kbd-reset-btn" @click.stop="resetShortcut(s.id)">重置</button>
                            <span v-if="recordingShortcutId === s.id" class="oc-kbd-recording">
                              <span>按下新快捷键，Esc 取消</span>
                            </span>
                            <span v-else class="oc-kbd-group">
                              <template v-for="(tok, idx) in shortcutTokens(getShortcutCombo(s.id))" :key="idx">
                                <span v-if="idx > 0">+</span>
                                <kbd class="oc-kbd">{{ tok }}</kbd>
                              </template>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </template>

                  <!-- 4. 提供商 (llm) -->
                  <template v-if="showSettingsSec('llm')">
                    <div id="oc-sec-llm" class="oc-group">
                      <div class="oc-group-head">
                        <h4 class="oc-group-title">对话模型渠道</h4>
                        <ui-button size="small" type="primary" @click="openAddProvider">添加渠道</ui-button>
                      </div>
                      <div class="oc-chip-bar" style="padding:2px 0 4px">
                        <button type="button" v-for="p in cfg.providers" :key="p.id"
                                :class="['oc-chip', settingsPid === p.id ? 'on' : '']"
                                @click="settingsPid = p.id">
                          <span :class="['oc-chip-dot', p.api_key_set ? 'ok' : '']"></span>
                          <span>{{ p.name }}</span>
                        </button>
                      </div>

                      <div class="oc-card" v-if="currentProvider">
                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">
                              <span>{{ currentProvider.name }}</span>
                              <span :class="['oc-stat-badge', currentProvider.api_key_set ? 'ok' : '']">
                                {{ currentProvider.api_key_set ? '已配置密钥' : '未配置密钥' }}
                              </span>
                            </div>
                            <div class="oc-row-desc">{{ L('Endpoint, protocol, and API key', '接口地址、协议与访问密钥') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <ui-button size="small" danger @click="removeProvider(currentProvider)">删除渠道</ui-button>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">API Key</div>
                            <div class="oc-row-desc">{{ L('Press Enter or blur to save', '回车或失焦自动保存') }}</div>
                          </div>
                          <div class="oc-row-ctrl oc-ctrl-wide">
                            <div class="field-with-action" style="width:100%">
                              <ui-input-password v-model:value="currentProvider.api_key"
                                :placeholder="currentProvider.api_key_set ? '已保存，留空则不修改' : '输入 API Key'"
                                @blur="saveProviderKey(currentProvider)" @pressEnter="saveProviderKey(currentProvider)" />
                              <ui-button v-if="currentProvider.api_key_set" danger @click="clearProviderKey(currentProvider)">清除</ui-button>
                            </div>
                          </div>
                        </div>

                        <div class="oc-fold-bar">
                          <button type="button" class="oc-fold-toggle" @click="settingsFold.llmConn = !settingsFold.llmConn">
                            <span :class="['oc-fold-chevron', settingsFold.llmConn ? 'open' : '']" v-html="ICO.chevron"></span>
                            <span>{{ L('Advanced connection options (Base URL / Protocol)', '高级连接选项（Base URL / 协议）') }}</span>
                          </button>
                          <span class="hint" style="font-size:12px">{{ currentProvider.protocol }}</span>
                        </div>

                        <template v-if="settingsFold.llmConn">
                          <div class="oc-row">
                            <div class="oc-row-info">
                              <div class="oc-row-title">Base URL</div>
                              <div class="oc-row-desc">{{ L('API endpoint (blank for official default)', '接口根地址，留空用官方默认') }}</div>
                            </div>
                            <div class="oc-row-ctrl oc-ctrl-wide">
                              <ui-input v-model:value="currentProvider.base_url"
                                       :placeholder="urlPlaceholder(currentProvider)" />
                            </div>
                          </div>

                          <div class="oc-row">
                            <div class="oc-row-info">
                              <div class="oc-row-title">API 协议格式</div>
                              <div class="oc-row-desc">{{ L('Request and streaming protocol', '请求与流式通信协议') }}</div>
                            </div>
                            <div class="oc-row-ctrl oc-ctrl-wide">
                              <ui-select v-model:value="currentProvider.protocol" style="width: 100%">
                                <ui-select-option v-for="o in protocols" :key="o.id" :value="o.id">{{ o.label }}</ui-select-option>
                              </ui-select>
                            </div>
                          </div>
                        </template>

                        <div class="oc-row oc-row-stack">
                          <div class="model-list-head" style="margin-bottom:4px">
                            <div>
                              <div class="oc-row-title">渠道可用模型列表 · {{ (currentProvider.models || []).length }}</div>
                              <div class="oc-row-desc">{{ L('Sync or add models available for chat', '同步或添加可用对话模型') }}</div>
                            </div>
                            <div class="model-list-actions">
                              <ui-button size="small" v-if="currentProvider.api_key_set" @click="syncProviderModels(currentProvider)">同步列表</ui-button>
                              <ui-button size="small" type="primary" @click="openAddModel">添加模型</ui-button>
                            </div>
                          </div>
                          <ui-input v-if="(currentProvider.models || []).length > 8"
                                   v-model:value="providerModelFilter"
                                   size="small" allow-clear
                                   :placeholder="L('Filter models by name or ID...', '按名称或 ID 筛选当前渠道模型…')" />
                          <div v-if="!(currentProvider.models && currentProvider.models.length)" class="model-empty">
                            <span class="model-empty-ico" v-html="ICO.info"></span>
                            <span>当前渠道还没有模型，点击「同步列表」或「添加模型」后即可选用。</span>
                          </div>
                          <div v-else-if="!filteredCurrentProviderModels.length" class="model-empty">
                            <span>未找到匹配的模型。</span>
                          </div>
                          <div v-else class="model-rows" style="max-height:240px;overflow-y:auto">
                            <div v-for="m in filteredCurrentProviderModels" :key="m.id" class="model-row">
                              <div class="model-row-main">
                                <b>{{ m.label || m.id }}</b>
                                <span v-if="m.label && m.label !== m.id" class="hint">{{ m.id }}</span>
                              </div>
                              <div style="display:flex;align-items:center;gap:10px">
                                <span v-if="cfg.model === m.id && cfg.provider_id === currentProvider.id" class="oc-stat-badge ok">当前默认</span>
                                <button v-else-if="currentProvider.api_key_set" type="button" class="op-link" style="border:0;background:none"
                                        @click="cfg.provider_id = currentProvider.id; cfg.model = m.id; loadModels()">设为默认</button>
                                <button type="button" class="model-row-del" @click="removeProviderModel(currentProvider, m.id)">删除</button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </template>

                  <!-- 4b. 搜索服务商渠道 (providers -> search_ch) -->
                  <template v-if="showSettingsSec('search_ch')">
                    <div id="oc-sec-search_ch" class="oc-group">
                      <div class="oc-group-head">
                        <h4 class="oc-group-title">搜索引擎渠道</h4>
                        <ui-button size="small" type="primary" @click="openAddSearchProvider">添加渠道</ui-button>
                      </div>
                      <div class="oc-chip-bar" style="padding:2px 0 4px">
                        <button type="button" v-for="p in cfg.search_providers" :key="p.id"
                                :class="['oc-chip', settingsSearchPid === p.id ? 'on' : '']"
                                @click="selectSearchChannel(p)">
                          <span :class="['oc-chip-dot', isSearchChannelReady(p) ? 'ok' : '']"></span>
                          <span>{{ p.name }}</span>
                          <span v-if="cfg.search_provider_id === p.id" class="oc-stat-badge ok" style="margin-left:4px;font-size:10px;padding:0 5px">默认</span>
                        </button>
                      </div>

                      <div class="oc-card" v-if="currentSearchProvider">
                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">
                              <span>{{ currentSearchProvider.name }}</span>
                              <span :class="['oc-stat-badge', isSearchChannelReady(currentSearchProvider) ? 'ok' : '']">
                                {{ isSearchChannelReady(currentSearchProvider) ? (cfg.search_provider_id === currentSearchProvider.id ? '正在使用' : '已就绪') : '未配置' }}
                              </span>
                            </div>
                            <div class="oc-row-desc">{{ searchChannelDesc(currentSearchProvider) }}</div>
                          </div>
                          <div class="oc-row-ctrl" style="display:flex;gap:6px">
                            <ui-button v-if="cfg.search_provider_id !== currentSearchProvider.id" size="small"
                                      @click="cfg.search_provider_id = currentSearchProvider.id">设为默认</ui-button>
                            <ui-button size="small" :loading="webSearchTesting"
                                      @click="testWebSearch(currentSearchProvider)">测试</ui-button>
                            <ui-button v-if="(cfg.search_providers || []).length > 1" size="small" danger
                                      @click="removeSearchProvider(currentSearchProvider)">删除</ui-button>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">
                              <span>API Key</span>
                              <span v-if="!searchProtocolRequiresKey(currentSearchProvider.protocol)" class="oc-stat-badge">可选</span>
                            </div>
                            <div class="oc-row-desc">
                              {{ currentSearchProvider.protocol === 'deepseek'
                                 ? (cfg.web_search_deepseek_ready ? '已检测到 DeepSeek 对话密钥，留空自动复用' : '留空自动复用 DeepSeek 渠道密钥')
                                 : (searchProtocolRequiresKey(currentSearchProvider.protocol)
                                    ? '渠道访问密钥'
                                    : '免 Key 可留空') }}
                            </div>
                          </div>
                          <div class="oc-row-ctrl oc-ctrl-wide">
                            <div class="field-with-action" style="width:100%">
                              <ui-input-password v-model:value="currentSearchProvider.api_key"
                                :placeholder="currentSearchProvider.api_key_set
                                  ? '已保存密钥，留空不修改'
                                  : (currentSearchProvider.protocol === 'deepseek' && cfg.web_search_deepseek_ready
                                      ? '留空复用 DeepSeek 密钥'
                                      : (searchProtocolRequiresKey(currentSearchProvider.protocol) ? '输入 API Key' : '可选，留空直接访问'))"
                                @blur="saveSearchKey(currentSearchProvider)" @pressEnter="saveSearchKey(currentSearchProvider)" />
                              <ui-button v-if="currentSearchProvider.api_key_set" danger @click="clearSearchKey(currentSearchProvider)">清除</ui-button>
                            </div>
                          </div>
                        </div>

                        <div class="oc-fold-bar">
                          <button type="button" class="oc-fold-toggle" @click="settingsFold.searchConn = !settingsFold.searchConn">
                            <span :class="['oc-fold-chevron', settingsFold.searchConn ? 'open' : '']" v-html="ICO.chevron"></span>
                            <span>{{ L('Advanced connection options (Name / Protocol / Base URL)', '高级连接选项（名称 / 协议 / Base URL）') }}</span>
                          </button>
                          <span class="hint" style="font-size:12px">{{ currentSearchProvider.protocol }}</span>
                        </div>

                        <template v-if="settingsFold.searchConn">
                          <div class="oc-row">
                            <div class="oc-row-info">
                              <div class="oc-row-title">渠道名称</div>
                              <div class="oc-row-desc">显示名称</div>
                            </div>
                            <div class="oc-row-ctrl oc-ctrl-wide">
                              <ui-input v-model:value="currentSearchProvider.name" placeholder="输入渠道名称" />
                            </div>
                          </div>

                          <div class="oc-row">
                            <div class="oc-row-info">
                              <div class="oc-row-title">搜索协议</div>
                              <div class="oc-row-desc">选择提供商接口协议</div>
                            </div>
                            <div class="oc-row-ctrl oc-ctrl-wide">
                              <ui-select v-model:value="currentSearchProvider.protocol" style="width: 100%"
                                        @change="(val) => onSearchProtocolChange(currentSearchProvider, val)">
                                <ui-select-option v-for="o in searchProtocols" :key="o.id" :value="o.id">{{ o.label }}</ui-select-option>
                              </ui-select>
                            </div>
                          </div>

                          <div class="oc-row">
                            <div class="oc-row-info">
                              <div class="oc-row-title">Base URL</div>
                              <div class="oc-row-desc">接口根地址，支持反代或自建</div>
                            </div>
                            <div class="oc-row-ctrl oc-ctrl-wide">
                              <ui-input v-model:value="currentSearchProvider.base_url"
                                       :placeholder="searchUrlPlaceholder(currentSearchProvider)" />
                            </div>
                          </div>
                        </template>
                      </div>
                    </div>
                  </template>

                  <!-- 5. 默认模型 (models) -->
                  <template v-if="showSettingsSec('models')">
                    <div class="oc-group">
                      <h4 class="oc-group-title">模型分工与默认引擎</h4>
                      <div class="oc-card">
                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">主力对话模型</div>
                            <div class="oc-row-desc">{{ L('Primary model for chat, tools, and extraction', '用于日常问答、工具调用与文档抽取') }}</div>
                          </div>
                          <div class="oc-row-ctrl oc-ctrl-wide">
                            <ui-select v-if="modelList.length" :value="cfg.provider_id + '::' + cfg.model"
                                      style="width: 100%" show-search @change="onSettingsModelPick">
                              <ui-select-opt-group v-for="g in groupedModels" :key="'dm-' + g.id" :label="g.name">
                                <ui-select-option v-for="m in g.models" :key="g.id + '::' + m.id" :value="g.id + '::' + m.id">
                                  {{ m.label || m.id }}
                                </ui-select-option>
                              </ui-select-opt-group>
                            </ui-select>
                            <ui-button v-else size="small" type="primary" @click="selectSettingsNav('llm')">前往服务商配置密钥</ui-button>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">默认思考深度</div>
                            <div class="oc-row-desc">{{ L('Default reasoning depth for new chats', '新对话默认推理强度') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <ui-select v-model:value="cfg.effort" style="width: 170px">
                              <ui-select-option v-for="e in EFFORTS" :key="e.id" :value="e.id">{{ formatEffortLabel(e.id, e.label) }}</ui-select-option>
                            </ui-select>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">后台翻译与实体抽取模型</div>
                            <div class="oc-row-desc">{{ L('Lightweight model for news batch processing (blank = primary)', '情报后台批量处理用（建议轻快低成本模型，留空跟随主模型）') }}</div>
                          </div>
                          <div class="oc-row-ctrl oc-ctrl-wide">
                            <ui-select :value="newsModelSelectVal" style="width:100%" show-search @change="onNewsModelPick">
                              <ui-select-option value="">跟随主力对话模型</ui-select-option>
                              <ui-select-opt-group v-for="g in groupedModels" :key="'nm-' + g.id" :label="g.name">
                                <ui-select-option v-for="m in g.models" :key="g.id + '::' + m.id" :value="g.id + '::' + m.id">
                                  {{ m.label || m.id }}
                                </ui-select-option>
                              </ui-select-opt-group>
                            </ui-select>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">
                              <span>默认搜索引擎</span>
                              <span :class="['oc-stat-badge', webSearchActiveReady ? 'ok' : '']">{{ webSearchActiveReady ? '已就绪' : '待配置' }}</span>
                            </div>
                            <div class="oc-row-desc">
                              {{ L('Default web search provider', '联网检索默认使用的渠道') }}
                              · <button type="button" class="oc-fold-link" @click="selectSettingsNav('search_ch')">管理搜索渠道与密钥</button>
                            </div>
                          </div>
                          <div class="oc-row-ctrl oc-ctrl-wide">
                            <ui-select v-model:value="cfg.search_provider_id" style="width: 100%"
                                      @change="(val) => { settingsSearchPid = val }">
                              <ui-select-option v-for="p in cfg.search_providers" :key="p.id" :value="p.id">
                                {{ p.name }}
                              </ui-select-option>
                            </ui-select>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">
                              <span>语义向量检索</span>
                              <span :class="['oc-stat-badge', cfg.embed_use ? 'ok' : '']">{{ embedStatusText }}</span>
                            </div>
                            <div class="oc-row-desc">
                              {{ cfg.embed_model ? ('当前模型：' + cfg.embed_model) : L('Auto-index semantic vectors for hybrid search', '提升知识库与情报混合检索准确度') }}
                              · <button type="button" class="oc-fold-link" @click="selectSettingsNav('embed_ch')">管理向量渠道与密钥</button>
                            </div>
                          </div>
                          <div class="oc-row-ctrl">
                            <ui-switch v-model:checked="cfg.embed_use" />
                          </div>
                        </div>

                        <div class="oc-fold-bar">
                          <button type="button" class="oc-fold-toggle" @click="settingsFold.modelAdv = !settingsFold.modelAdv">
                            <span :class="['oc-fold-chevron', settingsFold.modelAdv ? 'open' : '']" v-html="ICO.chevron"></span>
                            <span>{{ L('Advanced generation & retrieval parameters', '高级参数（温度 / 检索切片数）') }}</span>
                          </button>
                          <span class="hint" style="font-size:12px">T={{ cfg.temperature }} · Top {{ cfg.top_k }}</span>
                        </div>

                        <template v-if="settingsFold.modelAdv">
                          <div class="oc-row">
                            <div class="oc-row-info">
                              <div class="oc-row-title">生成温度</div>
                              <div class="oc-row-desc">{{ L('Lower is stricter (0.0–0.1 for data)', '越低越严谨（数据核对建议 0.0–0.1）') }}</div>
                            </div>
                            <div class="oc-row-ctrl">
                              <ui-select v-model:value="cfg.temperature" style="width: 170px">
                                <ui-select-option :value="0">0.0 严谨</ui-select-option>
                                <ui-select-option :value="0.1">0.1 精准</ui-select-option>
                                <ui-select-option :value="0.3">0.3 均衡</ui-select-option>
                                <ui-select-option :value="0.7">0.7 发散</ui-select-option>
                              </ui-select>
                            </div>
                          </div>

                          <div class="oc-row">
                            <div class="oc-row-info">
                              <div class="oc-row-title">单次检索片段数</div>
                              <div class="oc-row-desc">{{ L('Document chunks injected per search', '单次检索注入的文档切片数') }}</div>
                            </div>
                            <div class="oc-row-ctrl">
                              <ui-select v-model:value="cfg.top_k" style="width: 170px">
                                <ui-select-option :value="6">6 条</ui-select-option>
                                <ui-select-option :value="8">8 条</ui-select-option>
                                <ui-select-option :value="12">12 条</ui-select-option>
                                <ui-select-option :value="16">16 条</ui-select-option>
                              </ui-select>
                            </div>
                          </div>
                        </template>
                      </div>
                    </div>
                  </template>

                  <!-- 6. 向量渠道 (providers -> embed_ch) -->
                  <template v-if="showSettingsSec('embed_ch')">
                    <div id="oc-sec-embed_ch" class="oc-group">
                      <div class="oc-group-head">
                        <div style="display:flex;align-items:center;gap:8px">
                          <h4 class="oc-group-title">向量模型渠道</h4>
                          <span :class="['oc-stat-badge', cfg.embed_use ? 'ok' : '']">{{ embedStatusText }}</span>
                        </div>
                        <div style="display:flex;align-items:center;gap:10px">
                          <ui-switch size="small" v-model:checked="cfg.embed_use" />
                          <ui-button size="small" type="primary" @click="openAddEmbedProvider">添加渠道</ui-button>
                        </div>
                      </div>
                      <div class="oc-chip-bar" style="padding:2px 0 4px">
                        <button type="button" v-for="p in cfg.embed_providers" :key="p.id"
                                :class="['oc-chip', settingsEmbedPid === p.id ? 'on' : '']"
                                @click="selectEmbedChannel(p)">
                          <span>{{ p.name }}</span>
                        </button>
                      </div>

                      <div class="oc-card" v-if="currentEmbedProvider">
                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">
                              <span>{{ currentEmbedProvider.name }}</span>
                              <span :class="['oc-stat-badge', currentEmbedProvider.api_key_set ? 'ok' : '']">
                                {{ currentEmbedProvider.api_key_set ? '已启用' : '未配置' }}
                              </span>
                            </div>
                            <div class="oc-row-desc">{{ L('Encode library chunks into vectors', '用于知识库切片向量化编码') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <ui-button size="small" danger @click="removeEmbedProvider(currentEmbedProvider)">删除渠道</ui-button>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">API Key</div>
                            <div class="oc-row-desc">{{ L('Provider API key', '渠道访问密钥') }}</div>
                          </div>
                          <div class="oc-row-ctrl oc-ctrl-wide">
                            <div class="field-with-action" style="width:100%">
                              <ui-input-password v-model:value="currentEmbedProvider.api_key"
                                :placeholder="currentEmbedProvider.api_key_set ? '已保存，留空则不修改' : '输入 API Key'"
                                @blur="saveEmbedKey(currentEmbedProvider)" @pressEnter="saveEmbedKey(currentEmbedProvider)" />
                              <ui-button v-if="currentEmbedProvider.api_key_set" danger @click="clearEmbedKey(currentEmbedProvider)">清除</ui-button>
                            </div>
                          </div>
                        </div>

                        <div class="oc-fold-bar">
                          <button type="button" class="oc-fold-toggle" @click="settingsFold.embedConn = !settingsFold.embedConn">
                            <span :class="['oc-fold-chevron', settingsFold.embedConn ? 'open' : '']" v-html="ICO.chevron"></span>
                            <span>{{ L('Advanced connection options (Base URL / Protocol)', '高级连接选项（Base URL / 协议）') }}</span>
                          </button>
                          <span class="hint" style="font-size:12px">{{ currentEmbedProvider.protocol }}</span>
                        </div>

                        <template v-if="settingsFold.embedConn">
                          <div class="oc-row">
                            <div class="oc-row-info">
                              <div class="oc-row-title">Base URL</div>
                              <div class="oc-row-desc">{{ L('Embedding API base URL', '向量接口根地址') }}</div>
                            </div>
                            <div class="oc-row-ctrl oc-ctrl-wide">
                              <ui-input v-model:value="currentEmbedProvider.base_url"
                                       :placeholder="embedUrlPlaceholder(currentEmbedProvider)" />
                            </div>
                          </div>

                          <div class="oc-row">
                            <div class="oc-row-info">
                              <div class="oc-row-title">API 格式</div>
                              <div class="oc-row-desc">{{ L('OpenAI-compatible or DashScope native', 'OpenAI 兼容或 DashScope 原生') }}</div>
                            </div>
                            <div class="oc-row-ctrl oc-ctrl-wide">
                              <ui-select v-model:value="currentEmbedProvider.protocol" style="width: 100%">
                                <ui-select-option v-for="o in embedProtocols" :key="o.id" :value="o.id">{{ o.label }}</ui-select-option>
                              </ui-select>
                            </div>
                          </div>
                        </template>

                        <div class="oc-row" v-if="currentEmbedProvider.models && currentEmbedProvider.models.length">
                          <div class="oc-row-info">
                            <div class="oc-row-title">当前向量模型</div>
                            <div class="oc-row-desc">{{ L('Auto-resyncs vector index on change', '切换后自动重同步向量索引') }}</div>
                          </div>
                          <div class="oc-row-ctrl oc-ctrl-wide">
                            <ui-select v-model:value="cfg.embed_model" style="width: 100%"
                                      @change="cfg.embed_provider_id = currentEmbedProvider.id">
                              <ui-select-option v-for="m in currentEmbedProvider.models" :key="m.id" :value="m.id">
                                {{ m.label || m.id }}
                              </ui-select-option>
                            </ui-select>
                          </div>
                        </div>

                        <div class="oc-row oc-row-stack">
                          <div class="model-list-head" style="margin-bottom:4px">
                            <div>
                              <div class="oc-row-title">向量模型列表</div>
                              <div class="oc-row-desc">{{ L('Click a model to activate', '点击即可设为当前模型') }}</div>
                            </div>
                            <div class="model-list-actions">
                              <ui-button size="small" v-if="currentEmbedProvider.api_key_set" @click="syncEmbedModels(currentEmbedProvider)">同步列表</ui-button>
                              <ui-button size="small" type="primary" @click="openAddEmbedModel">添加模型</ui-button>
                            </div>
                          </div>
                          <div v-if="!(currentEmbedProvider.models && currentEmbedProvider.models.length)" class="model-empty">
                            <span class="model-empty-ico" v-html="ICO.info"></span>
                            <span>当前没有配置模型，添加后可用于向量化。</span>
                          </div>
                          <div v-else class="model-rows">
                            <div v-for="m in currentEmbedProvider.models" :key="m.id"
                                 :class="['model-row', 'is-pick', cfg.embed_model === m.id ? 'on' : '']"
                                 @click="cfg.embed_model = m.id; cfg.embed_provider_id = currentEmbedProvider.id">
                              <div class="model-row-main">
                                <b>{{ m.label || m.id }}</b>
                                <span v-if="m.label && m.label !== m.id" class="hint">{{ m.id }}</span>
                              </div>
                              <div style="display:flex;align-items:center;gap:10px">
                                <span v-if="cfg.embed_model === m.id" class="oc-stat-badge ok">当前选用</span>
                                <button type="button" class="model-row-del" @click.stop="removeEmbedModel(currentEmbedProvider, m.id)">删除</button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </template>

                  <!-- 6b. 工具权限与联网搜索开关 (tools -> perms) -->
                  <template v-if="showSettingsSec('perms')">
                    <div class="oc-group">
                      <h4 class="oc-group-title">{{ L('Conversation & Tool Permissions', '对话与工具权限') }}</h4>
                      <div class="oc-card">
                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">{{ L('Follow-up Behavior', '后续消息行为') }}</div>
                            <div class="oc-row-desc">{{ L('Behavior when sending during generation', '生成中发消息的处理方式') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <ui-select v-model:value="cfg.followup_mode" style="width: 190px">
                              <ui-select-option value="steer">{{ L('Steer Current Turn', '引导当前轮次') }}</ui-select-option>
                              <ui-select-option value="queue">{{ L('Queue for Next Turn', '加入等待队列') }}</ui-select-option>
                            </ui-select>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">{{ L('Built-in Browser', '内置浏览器') }}</div>
                            <div class="oc-row-desc">{{ L('Let AI browse live web pages', '允许 AI 操控共享浏览器') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <ui-switch v-model:checked="cfg.browser" />
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">{{ L('Shell Terminal', '命令行终端') }}</div>
                            <div class="oc-row-desc">{{ L('Let AI run local shell commands', '允许 AI 执行本地终端命令') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <ui-switch v-model:checked="cfg.shell" />
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">{{ L('External API Calls', '外部接口调用') }}</div>
                            <div class="oc-row-desc">{{ L('Let AI invoke registered API connectors', '允许 AI 调用已配置的外部接口') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <ui-switch v-model:checked="cfg.api_call" />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="oc-group">
                      <h4 class="oc-group-title">联网搜索</h4>
                      <div class="oc-card">
                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">
                              <span>启用联网搜索</span>
                              <span :class="['oc-stat-badge', webSearchActiveReady && cfg.web_search ? 'ok' : '']">{{ webSearchModeBadge }}</span>
                            </div>
                            <div class="oc-row-desc">{{ L('Live web search during chat', '问答时实时联网检索') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <ui-switch v-model:checked="cfg.web_search" />
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">默认搜索引擎</div>
                            <div class="oc-row-desc">
                              {{ L('Default web search provider', '默认联网检索渠道') }}
                              · <button type="button" class="oc-fold-link" @click="selectSettingsNav('search_ch')">去「服务商与密钥」配置搜索渠道</button>
                            </div>
                          </div>
                          <div class="oc-row-ctrl oc-ctrl-wide">
                            <ui-select v-model:value="cfg.search_provider_id" style="width: 100%"
                                      @change="(val) => { settingsSearchPid = val }">
                              <ui-select-option v-for="p in cfg.search_providers" :key="p.id" :value="p.id">
                                {{ p.name }}
                              </ui-select-option>
                            </ui-select>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">单次搜索条数</div>
                            <div class="oc-row-desc">{{ L('Max web results per query', '每次返回结果条数') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <ui-select v-model:value="cfg.web_search_count" style="width: 170px">
                              <ui-select-option :value="5">5 条</ui-select-option>
                              <ui-select-option :value="8">8 条（推荐）</ui-select-option>
                              <ui-select-option :value="12">12 条</ui-select-option>
                              <ui-select-option :value="20">20 条</ui-select-option>
                            </ui-select>
                          </div>
                        </div>

                        <template v-if="activeSearchProvider && activeSearchProvider.protocol === 'deepseek'">
                          <div class="oc-fold-bar">
                            <button type="button" class="oc-fold-toggle" @click="settingsFold.searchAdv = !settingsFold.searchAdv">
                              <span :class="['oc-fold-chevron', settingsFold.searchAdv ? 'open' : '']" v-html="ICO.chevron"></span>
                              <span>{{ L('Advanced search options (DeepSeek mode / URL reader)', '高级搜索选项（DeepSeek 接入模式 / 自动读链）') }}</span>
                            </button>
                          </div>

                          <template v-if="settingsFold.searchAdv">
                            <div class="oc-row">
                              <div class="oc-row-info">
                                <div class="oc-row-title">DeepSeek 接入模式</div>
                                <div class="oc-row-desc">{{ L('Native search or unified Search API', '自动匹配原生搜索或 Search API') }}</div>
                              </div>
                              <div class="oc-row-ctrl oc-ctrl-wide">
                                <ui-select v-model:value="cfg.web_search_mode" style="width: 100%">
                                  <ui-select-option value="auto">智能自动（推荐）</ui-select-option>
                                  <ui-select-option value="native">仅原生服务端搜索</ui-select-option>
                                  <ui-select-option value="api">统一 Search API</ui-select-option>
                                </ui-select>
                              </div>
                            </div>

                            <div class="oc-row">
                              <div class="oc-row-info">
                                <div class="oc-row-title">自动读取链接</div>
                                <div class="oc-row-desc">{{ L('Fetch URLs mentioned in prompts', '自动读取提问中的网页链接') }}</div>
                              </div>
                              <div class="oc-row-ctrl">
                                <ui-switch v-model:checked="cfg.web_search_read_url" />
                              </div>
                            </div>
                          </template>
                        </template>
                      </div>
                    </div>
                  </template>

                  <!-- 7. 外部 API (api) -->
                  <template v-if="showSettingsSec('api')">
                    <div id="oc-sec-api" class="oc-group">
                      <div class="oc-group-head">
                        <h4 class="oc-group-title">外部 API 连接器 · {{ (cfg.api_connectors || []).length }}</h4>
                        <ui-button size="small" type="primary" @click="openAddApiConnector">添加连接</ui-button>
                      </div>
                      <div class="oc-card oc-card-pad settings-llm" style="padding:0;overflow:hidden">
                        <div class="provider-layout" style="border:0;border-radius:0">
                          <div class="provider-nav" style="background:#f4f4f3">
                            <div class="provider-list api-provider-list">
                              <span class="slide-pill" :style="apiPillStyle"></span>
                              <section v-for="g in apiConnectorGroups" :key="g.id" class="provider-group">
                                <div class="provider-group-label">{{ g.label }}</div>
                                <div class="provider-group-items">
                                  <button type="button" v-for="c in g.items" :key="c.id"
                                          :ref="(el) => bindApiConnector(c.id, el)"
                                          :class="['provider-item', settingsApiId === c.id ? 'on' : '']"
                                          @click="settingsApiId = c.id">
                                    <span class="provider-item-name">{{ c.name }}</span>
                                    <span class="provider-item-state">{{ apiConnectorStateText(c) }}</span>
                                  </button>
                                </div>
                              </section>
                            </div>
                          </div>
                          <div class="provider-form" v-if="currentApiConnector">
                            <ui-form layout="vertical">
                              <div class="form-grid-2">
                                <ui-form-item label="连接名称">
                                  <ui-input v-model:value="currentApiConnector.name" placeholder="如 FRED、高德天气、企业ERP" />
                                </ui-form-item>
                                <ui-form-item label="API 协议">
                                  <ui-select v-model:value="currentApiConnector.protocol">
                                    <ui-select-option v-for="o in apiProtocols" :key="o.id" :value="o.id">{{ o.label }}</ui-select-option>
                                  </ui-select>
                                </ui-form-item>
                              </div>
                              <ui-form-item label="Base URL">
                                <div class="field-with-action">
                                  <ui-input v-model:value="currentApiConnector.base_url" placeholder="https://api.example.com" />
                                  <ui-button :loading="apiDiscovering" @click="discoverIntoConnector(currentApiConnector)">解析 OpenAPI</ui-button>
                                </div>
                              </ui-form-item>
                              <div class="form-grid-2">
                                <ui-form-item label="鉴权方式">
                                  <ui-select v-model:value="currentApiConnector.auth_type">
                                    <ui-select-option v-for="o in apiAuthTypes" :key="o.id" :value="o.id">{{ o.label }}</ui-select-option>
                                  </ui-select>
                                </ui-form-item>
                                <ui-form-item v-if="currentApiConnector.auth_type === 'bearer'" label="Authorization 前缀">
                                  <ui-input v-model:value="currentApiConnector.auth_prefix" placeholder="Bearer" />
                                </ui-form-item>
                                <ui-form-item v-else-if="currentApiConnector.auth_type === 'header' || currentApiConnector.auth_type === 'hmac_sha256'" label="密钥 Header 名">
                                  <ui-input v-model:value="currentApiConnector.header_name" placeholder="X-Api-Key" />
                                </ui-form-item>
                                <ui-form-item v-else-if="currentApiConnector.auth_type === 'query'" label="密钥 Query 参数名">
                                  <ui-input v-model:value="currentApiConnector.query_name" placeholder="api_key" />
                                </ui-form-item>
                                <ui-form-item v-else-if="currentApiConnector.auth_type === 'oauth2_client_credentials'" label="OAuth2 Token URL">
                                  <ui-input v-model:value="currentApiConnector.token_url" placeholder="https://example.com/oauth/token" />
                                </ui-form-item>
                              </div>
                              <ui-form-item v-if="currentApiConnector.auth_type !== 'none'" :label="apiKeyLabel(currentApiConnector.auth_type)">
                                <div class="field-with-action">
                                  <ui-input-password v-model:value="currentApiConnector.api_key"
                                    :placeholder="currentApiConnector.api_key_set ? '已保存，留空保持不变' : '填入密钥，运行时自动注入'"
                                    @blur="saveApiConnectorKey(currentApiConnector)" @pressEnter="saveApiConnectorKey(currentApiConnector)" />
                                  <ui-button v-if="currentApiConnector.api_key_set" danger @click="clearApiConnectorKey(currentApiConnector)">清除</ui-button>
                                </div>
                              </ui-form-item>
                              <ui-form-item v-if="needsApiSecret(currentApiConnector.auth_type)" :label="apiSecretLabel(currentApiConnector.auth_type)">
                                <div class="field-with-action">
                                  <ui-input-password v-model:value="currentApiConnector.api_secret"
                                    :placeholder="currentApiConnector.api_secret_set ? '已保存，留空保持不变' : '填入 Secret / 密码'"
                                    @blur="saveApiConnectorSecret(currentApiConnector)" @pressEnter="saveApiConnectorSecret(currentApiConnector)" />
                                  <ui-button v-if="currentApiConnector.api_secret_set" danger @click="clearApiConnectorSecret(currentApiConnector)">清除</ui-button>
                                </div>
                              </ui-form-item>
                              <div v-if="currentApiConnector.auth_type === 'hmac_sha256'" class="form-grid-2">
                                <ui-form-item label="签名参数 / 头名称">
                                  <ui-input v-model:value="currentApiConnector.signature_param" placeholder="signature" />
                                </ui-form-item>
                                <ui-form-item label="签名位置与编码">
                                  <ui-input-group compact>
                                    <ui-select v-model:value="currentApiConnector.signature_in" style="width: 50%">
                                      <ui-select-option value="query">Query 参数</ui-select-option>
                                      <ui-select-option value="header">HTTP Header</ui-select-option>
                                    </ui-select>
                                    <ui-select v-model:value="currentApiConnector.signature_encoding" style="width: 50%">
                                      <ui-select-option value="hex">Hex</ui-select-option>
                                      <ui-select-option value="base64">Base64</ui-select-option>
                                    </ui-select>
                                  </ui-input-group>
                                </ui-form-item>
                              </div>
                              <div class="form-grid-2">
                                <ui-form-item label="数据分类">
                                  <ui-select v-model:value="currentApiConnector.category">
                                    <ui-select-option v-for="o in apiCategories" :key="o.id" :value="o.id">{{ o.label }}</ui-select-option>
                                  </ui-select>
                                </ui-form-item>
                                <ui-form-item label="连接策略">
                                  <div style="display:flex;gap:16px;padding-top:5px">
                                    <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;font-size:13px">
                                      <ui-switch size="small" v-model:checked="currentApiConnector.preferred" />
                                      <span>优先使用</span>
                                    </label>
                                    <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;font-size:13px">
                                      <ui-switch size="small" v-model:checked="currentApiConnector.allow_write" />
                                      <span>允许写入</span>
                                    </label>
                                  </div>
                                </ui-form-item>
                              </div>
                              <ui-form-item label="给 AI 的使用说明">
                                <ui-textarea v-model:value="currentApiConnector.notes" :auto-size="{ minRows: 3, maxRows: 8 }"
                                  placeholder="写明接口用途、路径、必填/选填参数及示例。" />
                              </ui-form-item>
                              <ui-form-item v-if="currentApiConnector.endpoints && currentApiConnector.endpoints.length" label="已登记端点">
                                <div class="model-rows">
                                  <div v-for="(ep, ei) in currentApiConnector.endpoints" :key="ei" class="model-row">
                                    <div class="model-row-main">
                                      <b>{{ ep.method }} {{ ep.path }}</b>
                                      <span v-if="ep.summary || ep.params" class="hint">{{ [ep.summary, ep.params ? ('参数: ' + ep.params) : ''].filter(Boolean).join(' · ') }}</span>
                                    </div>
                                    <button type="button" class="model-row-del" @click="removeApiEndpoint(currentApiConnector, ei)">移除</button>
                                  </div>
                                </div>
                              </ui-form-item>
                            </ui-form>
                            <div class="provider-form-foot">
                              <div class="model-list-actions">
                                <ui-button :loading="apiTesting" @click="testApiConnector(currentApiConnector)">测试连接</ui-button>
                                <span v-if="apiTestHint" class="hint">{{ apiTestHint }}</span>
                              </div>
                              <ui-button danger @click="removeApiConnector(currentApiConnector)">删除连接</ui-button>
                            </div>
                          </div>
                          <div class="provider-form" v-else>
                            <div class="model-empty">
                              <span class="model-empty-ico" v-html="ICO.info"></span>
                              <span>暂无连接，点击右上角「+ 添加连接」开始。</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </template>

                  <!-- 7.5 情报与行情 (news -> 4 sub-tabs) -->
                  <template v-if="showSettingsSec('news_ingest')">
                    <div class="oc-group">
                      <h4 class="oc-group-title">情报终端与抓取策略</h4>
                      <div class="oc-card">
                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">
                              <span>启用情报与行情终端</span>
                              <span :class="['oc-stat-badge', cfg.news_enabled ? 'ok' : '']">
                                {{ cfg.news_enabled ? '已启用' : '已关闭' }}
                              </span>
                            </div>
                            <div class="oc-row-desc">{{ L('Show Dashboard and News in sidebar', '显示看板与新闻流（关闭零消耗）') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <ui-switch v-model:checked="cfg.news_enabled" />
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">自动翻译与实体抽取</div>
                            <div class="oc-row-desc">
                              {{ L('Auto-translate, extract entities, and score sentiment', '自动翻译、抽取实体与评估情绪') }}
                              · <button type="button" class="oc-fold-link" @click="selectSettingsNav('models')">去「默认模型」指定后台模型</button>
                            </div>
                          </div>
                          <div class="oc-row-ctrl">
                            <ui-switch v-model:checked="cfg.news_auto_translate" />
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">定时抓取频率</div>
                            <div class="oc-row-desc">{{ L('Background RSS sync interval', '后台定时增量同步间隔') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <ui-select v-model:value="cfg.news_refresh_minutes" style="width: 170px">
                              <ui-select-option :value="5">每 5 分钟</ui-select-option>
                              <ui-select-option :value="15">每 15 分钟</ui-select-option>
                              <ui-select-option :value="30">每 30 分钟</ui-select-option>
                              <ui-select-option :value="60">每 60 分钟</ui-select-option>
                              <ui-select-option :value="0">仅手动刷新</ui-select-option>
                            </ui-select>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">索引维护（云端向量 + 本地混合检索）</div>
                            <div class="oc-row-desc">代表稿 {{ newsStatus.items_total || 0 }} 条 · 已去重折叠 {{ newsStatus.dedup_saved || 0 }} 条 · 向量索引 {{ (newsStatus.engine && newsStatus.engine.vec_docs) || 0 }} 条</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <ui-button size="small" :loading="newsReindexing" @click="reindexNewsAll">重建索引</ui-button>
                          </div>
                        </div>

                        <div class="oc-fold-bar">
                          <button type="button" class="oc-fold-toggle" @click="settingsFold.newsAdv = !settingsFold.newsAdv">
                            <span :class="['oc-fold-chevron', settingsFold.newsAdv ? 'open' : '']" v-html="ICO.chevron"></span>
                            <span>{{ L('Advanced options (RSSHub Gateway)', '高级选项（RSSHub 网关）') }}</span>
                          </button>
                        </div>

                        <div v-if="settingsFold.newsAdv" class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">RSSHub 网关地址</div>
                            <div class="oc-row-desc">{{ L('Gateway for rsshub:// feeds', '解析 rsshub:// 路由的网关地址') }}</div>
                          </div>
                          <div class="oc-row-ctrl oc-ctrl-wide">
                            <ui-input v-model:value="cfg.news_rsshub_base" placeholder="https://rsshub.app" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </template>

                  <template v-if="showSettingsSec('news_market')">
                    <div class="oc-group">
                      <h4 class="oc-group-title">行情数据源与代理</h4>
                      <div class="oc-card">
                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">行情主源</div>
                          </div>
                          <div class="oc-row-ctrl oc-ctrl-wide">
                            <ui-select v-model:value="cfg.market_source_mode" style="width: 100%">
                              <ui-select-option value="auto">全球 Yahoo + A 股 Tushare</ui-select-option>
                              <ui-select-option value="yfinance">Yahoo 优先</ui-select-option>
                              <ui-select-option value="tushare">Tushare 优先</ui-select-option>
                            </ui-select>
                          </div>
                        </div>
                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">
                              <span>行情代理地址</span>
                              <span v-if="cfg.detected_system_proxy" class="oc-stat-badge ok">{{ cfg.detected_system_proxy }}</span>
                            </div>
                          </div>
                          <div class="oc-row-ctrl oc-ctrl-wide">
                            <div class="field-with-action" style="width:100%">
                              <ui-input v-model:value="cfg.market_proxy"
                                       :placeholder="cfg.detected_system_proxy ? ('自动: ' + cfg.detected_system_proxy) : '留空自动使用系统代理'" />
                              <button type="button" :class="['ft-icon-btn', mktProxyTesting ? 'on' : '']"
                                      style="width:32px;height:32px" title="测试连通性" aria-label="测试行情代理连通性"
                                      @click="testMarketProxy()" v-html="ICO.shortcut"></button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </template>

                  <template v-if="showSettingsSec('news_feeds')">
                    <div class="oc-group">
                      <div class="oc-group-head">
                        <h4 class="oc-group-title">RSS 订阅源 · {{ newsFeeds.length }}</h4>
                        <div style="display:flex;gap:6px;flex-wrap:wrap">
                          <ui-button size="small" @click="importPresetFeeds()">导入预设源</ui-button>
                          <ui-button size="small" @click="triggerOpmlImport">导入 OPML</ui-button>
                          <ui-button size="small" @click="exportOpml">导出 OPML</ui-button>
                          <ui-button size="small" type="primary" :loading="newsFetching" @click="fetchNewsNow()">立即抓取</ui-button>
                          <input ref="opmlInput" type="file" accept=".opml,.xml" style="display:none" @change="onOpmlFilePicked" />
                        </div>
                      </div>
                      <div class="oc-card oc-card-pad" style="display:flex;flex-direction:column;gap:12px">
                        <div style="display:grid;grid-template-columns:1.1fr 1.8fr 110px 95px auto;gap:8px;align-items:center">
                          <ui-input v-model:value="newFeedForm.name" placeholder="源名称" />
                          <ui-input v-model:value="newFeedForm.url" placeholder="RSS / Atom URL 或 rsshub://..." @pressEnter="saveNewFeed" />
                          <ui-input v-model:value="newFeedForm.category" placeholder="分类" />
                          <ui-select v-model:value="newFeedForm.lang">
                            <ui-select-option value="auto">自动</ui-select-option>
                            <ui-select-option value="zh">中文</ui-select-option>
                            <ui-select-option value="en">英文</ui-select-option>
                            <ui-select-option value="ru">俄文</ui-select-option>
                            <ui-select-option value="ja">日文</ui-select-option>
                          </ui-select>
                          <ui-button type="primary" @click="saveNewFeed">添加</ui-button>
                        </div>

                        <o2-empty v-if="!newsFeeds.length" description="暂无订阅源" />
                        <div v-else style="display:flex;flex-direction:column;gap:6px;max-height:360px;overflow-y:auto">
                          <div v-for="fd in newsFeeds" :key="fd.id" class="news-feed-row">
                            <div style="min-width:0;flex:1">
                              <div style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:500">
                                <span>{{ fd.name }}</span>
                                <span class="hint">{{ fd.category }}</span>
                                <span class="hint ft-mono">{{ fd.item_count || 0 }}</span>
                              </div>
                              <div class="hint" style="font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
                                {{ fd.url }}
                                <span v-if="fd.last_error" style="color:var(--down)"> · {{ fd.last_error }}</span>
                              </div>
                            </div>
                            <div style="display:flex;align-items:center;gap:8px;flex:none">
                              <ui-switch size="small" :checked="!!fd.enabled" @change="(v) => toggleFeedEnabled(fd, v)" />
                              <ui-button size="small" @click="fetchNewsNow(fd.id)">抓取</ui-button>
                              <ui-button size="small" danger @click="deleteNewsFeed(fd)">删除</ui-button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </template>

                  <template v-if="showSettingsSec('news_glossary')">
                    <div class="oc-group">
                      <div class="oc-group-head">
                        <h4 class="oc-group-title">专有术语表</h4>
                        <ui-button size="small" @click="loadDefaultGlossary">加载预设术语</ui-button>
                      </div>
                      <div class="oc-card oc-card-pad" style="display:flex;flex-direction:column;gap:10px">
                        <div style="display:grid;grid-template-columns:1fr 1fr 1fr auto;gap:8px">
                          <ui-input v-model:value="newGlossaryForm.term" placeholder="外文原文" />
                          <ui-input v-model:value="newGlossaryForm.zh" placeholder="标准中文译名" />
                          <ui-input v-model:value="newGlossaryForm.note" placeholder="备注" @pressEnter="addGlossaryTerm" />
                          <ui-button type="primary" @click="addGlossaryTerm">添加</ui-button>
                        </div>
                        <div v-if="(cfg.news_glossary || []).length" style="display:flex;flex-wrap:wrap;gap:6px">
                          <ui-badge v-for="(g, gi) in cfg.news_glossary" :key="gi" closable @close="removeGlossaryTerm(gi)">
                            {{ g.term }} → {{ g.zh }}
                          </ui-badge>
                        </div>
                        <div v-else class="hint">未设置自定义术语时将自动采用内置财经与航运术语表。</div>
                      </div>
                    </div>
                  </template>

                  <!-- 8. 文档与识别 (ocr / index) -->
                  <template v-if="showSettingsSec('ocr')">
                    <div class="oc-group">
                      <h4 class="oc-group-title">版面与文字识别</h4>
                      <div class="oc-card">
                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">
                              <span>PaddleOCR-VL Token</span>
                              <span :class="['oc-stat-badge', cfg.paddle_token_set ? 'ok' : '']">
                                {{ cfg.paddle_token_set ? '已配置' : '未配置' }}
                              </span>
                            </div>
                            <div class="oc-row-desc">
                              {{ L('OCR for scanned PDFs and tables', '识别扫描件 PDF 与图片表格') }}
                            </div>
                          </div>
                          <div class="oc-row-ctrl oc-ctrl-wide">
                            <div class="field-with-action" style="width:100%">
                              <ui-input-password v-model:value="cfg.paddle_token"
                                :placeholder="cfg.paddle_token_set ? '已保存，留空则不修改' : '填入 Token 后按回车保存'"
                                @blur="savePaddle" @pressEnter="savePaddle" />
                              <ui-button v-if="cfg.paddle_token_set" danger @click="clearPaddle">清除</ui-button>
                            </div>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">PDF 解析策略</div>
                            <div class="oc-row-desc">{{ L('Parse text PDFs locally; OCR scans in cloud', '文本 PDF 本地解析，扫描件走云端') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <ui-select v-model:value="cfg.pdf_ocr_mode" style="width: 190px">
                              <ui-select-option value="smart">智能加速</ui-select-option>
                              <ui-select-option value="always">全量云端识别</ui-select-option>
                            </ui-select>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="oc-group">
                      <h4 class="oc-group-title">{{ L('Batch Import', '批量导入') }}</h4>
                      <div class="oc-card">
                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">{{ L('Concurrency', '并发通道数') }}</div>
                            <div class="oc-row-desc">{{ L('Parallel workers for bulk import', '批量导入并行任务数') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <ui-select v-model:value="cfg.batch_concurrency" style="width: 170px">
                              <ui-select-option :value="1">{{ L('1 Worker', '1 路') }}</ui-select-option>
                              <ui-select-option :value="2">{{ L('2 Workers', '2 路') }}</ui-select-option>
                              <ui-select-option :value="3">{{ L('3 Workers', '3 路') }}</ui-select-option>
                              <ui-select-option :value="4">{{ L('4 Workers', '4 路') }}</ui-select-option>
                              <ui-select-option :value="6">{{ L('6 Workers', '6 路') }}</ui-select-option>
                            </ui-select>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">{{ L('Fast Metadata Extraction', '快速元数据识别') }}</div>
                            <div class="oc-row-desc">{{ L('Local rule-based extraction without LLM calls', '本地规则提取元数据，跳过模型调用') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <ui-switch v-model:checked="cfg.batch_fast_meta" />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="oc-group">
                      <h4 class="oc-group-title">文件源目录与索引</h4>
                      <div class="oc-card">
                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">文件源文件夹</div>
                            <div class="oc-row-desc">{{ L('Root directory for library documents', '本地文档库存储根目录') }}</div>
                          </div>
                          <div class="oc-row-ctrl oc-ctrl-wide">
                            <div class="field-with-action" style="width:100%">
                              <ui-input v-model:value="cfg.src_root" />
                              <ui-button @click="openCacheDir('src_root')">打开目录</ui-button>
                            </div>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">全库索引状态</div>
                            <div class="oc-row-desc">已索引 {{ stats.docs }} 份文件 · {{ stats.chunks }} 个切片{{ stats.built_at ? (' · 上次构建: ' + stats.built_at) : '' }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <ui-button :loading="stats.rebuilding" @click="rebuild">重建索引</ui-button>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">清空知识库记录</div>
                            <div class="oc-row-desc">仅清空本软件内的项目与切片索引，不删除磁盘中的原始文件</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <ui-button danger :disabled="!stats.docs && !(facets.projects || []).length" @click="confirmClearKnowledgeBase">清空知识库</ui-button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </template>

                  <!-- 9. 浏览器与存储 (storage) -->
                  <template v-if="showSettingsSec('storage')">
                    <div id="oc-sec-storage" class="oc-group">
                      <h4 class="oc-group-title">浏览器下载</h4>
                      <div class="oc-card">
                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">下载存放位置</div>
                            <div class="oc-row-desc">{{ L('Where browser downloads are saved', '内置浏览器下载存放位置') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <ui-select v-model:value="cfg.browser_download_mode" style="width: 190px">
                              <ui-select-option value="sandbox">独立沙箱目录</ui-select-option>
                              <ui-select-option value="system">系统下载文件夹</ui-select-option>
                            </ui-select>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">当前下载路径</div>
                            <div class="oc-row-desc">{{ cacheReport.active_download_dir || '加载中…' }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <ui-button size="small" @click="openCacheDir('downloads')">打开目录</ui-button>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">自动清理过期临时文件</div>
                            <div class="oc-row-desc">{{ L('Remove stale temp files (>12h) on launch', '启动时自动清理超 12h 临时文件') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <ui-switch v-model:checked="cfg.auto_clean_temp" />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="oc-group">
                      <div class="oc-group-head">
                        <h4 class="oc-group-title">缓存与空间</h4>
                        <ui-button size="small" @click="loadCacheStatus">刷新</ui-button>
                      </div>
                      <div class="oc-card">
                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">
                              <span>上传暂存与临时文件</span>
                              <span class="oc-stat-badge">{{ formatBytes(cacheReport.temp_logs.bytes) }} · {{ cacheReport.temp_logs.files }} 项</span>
                            </div>
                            <div class="oc-row-desc">{{ L('Staged uploads, screenshots, and logs', '未入库暂存、临时截图与日志') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <ui-button size="small" :loading="cacheClearing === 'temp'"
                                      :disabled="!cacheReport.temp_logs.files"
                                      @click="clearCacheTarget('temp', '上传暂存与临时文件')">清理</ui-button>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">
                              <span>沙箱下载文件</span>
                              <span class="oc-stat-badge">{{ formatBytes(cacheReport.downloads.bytes) }} · {{ cacheReport.downloads.files }} 项</span>
                            </div>
                            <div class="oc-row-desc">{{ L('Files in isolated download sandbox', '沙箱目录中的浏览器下载文件') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <ui-button size="small" :loading="cacheClearing === 'downloads'"
                                      :disabled="!cacheReport.downloads.files"
                                      @click="clearCacheTarget('downloads', '沙箱下载文件')">清空</ui-button>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">
                              <span>浏览器网页缓存</span>
                              <span class="oc-stat-badge">{{ formatBytes(cacheReport.browser_cache.bytes) }}</span>
                            </div>
                            <div class="oc-row-desc">{{ L('Static web cache (keeps logins intact)', '网页静态缓存（不影响登录态）') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <ui-button size="small" :loading="cacheClearing === 'browser_cache'"
                                      @click="clearCacheTarget('browser_cache', '浏览器网页缓存')">清理</ui-button>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">
                              <span>OCR 版面识别缓存</span>
                              <span class="oc-stat-badge">{{ formatBytes(cacheReport.ocr_cache.bytes) }} · {{ cacheReport.ocr_cache.files }} 项</span>
                            </div>
                            <div class="oc-row-desc">{{ L('Cached OCR layouts for faster re-indexing', '扫描件识别缓存（重索引可复用）') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <ui-button size="small" :loading="cacheClearing === 'ocr_cache'"
                                      :disabled="!cacheReport.ocr_cache.files"
                                      @click="clearCacheTarget('ocr_cache', 'OCR 缓存')">清空</ui-button>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">重置浏览器登录状态</div>
                            <div class="oc-row-desc">{{ L('Clear all browser cookies and sessions', '清除所有网站 Cookie 与登录态') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <ui-button size="small" danger :loading="cacheClearing === 'browser_cookies'"
                                      @click="clearCacheTarget('browser_cookies', '所有网站登录状态', true)">重置</ui-button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="oc-group">
                      <h4 class="oc-group-title">系统与数据库</h4>
                      <div class="oc-card">
                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">O2 智能分析与知识工作台</div>
                            <div class="oc-row-desc">{{ L('Local AI research terminal, markets, news & library', '本地多模态文档库、行情看板、快讯与协同浏览器') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <span class="oc-stat-badge ok">v{{ updateState.current_version || cfg.app_version || '0.1.0' }}</span>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">
                              <span>本地知识库数据库</span>
                              <span class="oc-stat-badge">{{ formatBytes(cacheReport.database.bytes) }}</span>
                            </div>
                            <div class="oc-row-desc">{{ cfg.db_path || cacheReport.database.path || 'data/o2.sqlite' }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <ui-button size="small" @click="openCacheDir('data')">打开目录</ui-button>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">浏览器数据目录</div>
                            <div class="oc-row-desc">{{ cacheReport.browser_cache.path || '%LOCALAPPDATA%\\O2\\browser-profile' }} · {{ formatBytes(cacheReport.browser_cache.profile_bytes) }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <span class="oc-stat-badge">持久化</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </template>

                  <!-- 10. 关于 (about) -->
                  <template v-if="showSettingsSec('about')">
                    <div id="oc-sec-about" class="oc-group">
                      <h4 class="oc-group-title">{{ L('Software Update', '版本与在线更新') }}</h4>
                      <div class="oc-card">
                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">
                              <span>{{ L('O2 Current Version', 'O2 当前版本') }}</span>
                              <span class="oc-stat-badge ok">v{{ updateState.current_version || cfg.app_version || '0.1.0' }}</span>
                              <span v-if="updateModeLabel" class="oc-stat-badge">{{ updateModeLabel }}</span>
                              <span v-if="updateState.stage === 'up_to_date'" class="oc-stat-badge ok">{{ L('Up to date', '已是最新') }}</span>
                              <span v-else-if="updateState.has_update && updateState.stage === 'available'" class="oc-stat-badge warn">{{ L('Update available', '有可用更新') }}</span>
                            </div>
                            <div class="oc-row-desc">
                              <span>{{ L('O2 Financial Research & Workspace Terminal', 'O2 金融研报与智能工作台') }}</span>
                              <span v-if="updateCheckedTimeText"> · {{ L('Last checked', '上次检查') }}: {{ updateCheckedTimeText }}</span>
                            </div>
                          </div>
                          <div class="oc-row-ctrl">
                            <ui-button v-if="updateState.has_update && updateState.can_direct_update && updateState.stage === 'available'"
                                      type="primary" size="small" :disabled="updateBusy" @click="applyAppUpdate">
                              {{ L('Update & Restart', '立即更新') }}
                            </ui-button>
                            <ui-button size="small" :loading="updateChecking" :disabled="updateBusy && !updateChecking"
                                      @click="checkForUpdates(false)">
                              {{ L('Check for Updates', '检查更新') }}
                            </ui-button>
                          </div>
                        </div>

                        <!-- Update Progress / Available / Error Panel -->
                        <div v-if="updateState.has_update || ['downloading','verifying','installing','restarting','error'].includes(updateState.stage)"
                             class="oc-row oc-row-stack">
                          <!-- Active downloading / installing / restarting progress -->
                          <div v-if="['downloading','verifying','installing','restarting'].includes(updateState.stage)" class="oc-update-panel is-active">
                            <div class="oc-update-head">
                              <div class="oc-update-title">{{ updateState.stage_message || L('Updating…', '正在更新…') }}</div>
                              <div class="oc-update-meta">
                                <span v-if="updateState.stage === 'downloading' && updateState.total_bytes > 0">
                                  {{ formatBytes(updateState.downloaded_bytes) }} / {{ formatBytes(updateState.total_bytes) }}
                                  ({{ Math.round(updateState.percent || 0) }}%)
                                  <template v-if="updateState.speed_bps > 0"> · {{ formatBytes(updateState.speed_bps) }}/s</template>
                                </span>
                                <ui-button v-if="updateState.can_cancel" size="small" @click="cancelAppUpdate">
                                  {{ L('Cancel', '取消') }}
                                </ui-button>
                              </div>
                            </div>
                            <div class="oc-update-track">
                              <div :class="['oc-update-bar', (updateState.stage !== 'downloading' || !updateState.total_bytes) ? 'is-indeterminate' : '']"
                                   :style="updateState.stage === 'downloading' && updateState.total_bytes > 0 ? { width: Math.max(2, Math.min(100, updateState.percent || 0)) + '%' } : {}"></div>
                            </div>
                            <div v-if="updateState.stage === 'restarting'" class="oc-row-desc" style="margin-top:6px">
                              {{ L('O2 will close and relaunch automatically once the update finishes.', '更新完成后 O2 将自动关闭并重新启动，请稍候…') }}
                            </div>
                          </div>

                          <!-- Update available summary -->
                          <div v-else-if="updateState.has_update" class="oc-update-panel">
                            <div class="oc-update-head">
                              <div class="oc-update-title">
                                <template v-if="updateState.commits_behind > 0">
                                  {{ L('New commits available', '发现新版本提交') }}
                                  <span class="oc-stat-badge warn">+{{ updateState.commits_behind }}</span>
                                  <span v-if="updateState.git_remote_commit" class="oc-stat-badge ft-mono">{{ updateState.git_remote_commit }}</span>
                                </template>
                                <template v-else>
                                  {{ updateState.release_name || ('v' + updateState.latest_version) }}
                                  <span v-if="updateState.asset_size > 0" class="oc-stat-badge">{{ formatBytes(updateState.asset_size) }}</span>
                                </template>
                              </div>
                              <div class="oc-update-meta">
                                <ui-button v-if="updateState.can_direct_update" type="primary" size="small" @click="applyAppUpdate">
                                  {{ L('Update & Restart Now', '立即更新并重启') }}
                                </ui-button>
                                <ui-button size="small" @click="openExternalUrl(updateState.release_url || updateState.repo_url)">
                                  {{ L('View on GitHub', '查看发布页') }}
                                </ui-button>
                              </div>
                            </div>

                            <div v-if="updateState.incoming_commits && updateState.incoming_commits.length" class="oc-update-commits">
                              <div v-for="c in updateState.incoming_commits" :key="c.hash" class="oc-update-commit">
                                <code class="oc-update-hash">{{ c.hash }}</code>
                                <span class="oc-update-subj">{{ c.subject }}</span>
                                <span v-if="c.date" class="oc-update-date">{{ c.date.slice(0, 10) }}</span>
                              </div>
                            </div>
                            <pre v-else-if="updateState.release_notes" class="oc-update-notes">{{ updateState.release_notes }}</pre>

                            <div v-if="updateState.dirty_files && updateState.dirty_files.length" class="oc-update-warn">
                              {{ L('Local tracked changes detected; they will be auto-stashed and restored during update:', '检测到本地已修改文件，更新时将自动 git stash 暂存并恢复：') }}
                              <span class="ft-mono">{{ updateState.dirty_files.slice(0, 5).join(', ') }}<template v-if="updateState.dirty_files.length > 5"> …</template></span>
                            </div>
                          </div>

                          <!-- Error box -->
                          <div v-else-if="updateState.stage === 'error'" class="oc-update-panel is-error">
                            <div class="oc-update-head">
                              <div class="oc-update-title">{{ L('Update check failed', '更新检查失败') }}</div>
                              <div class="oc-update-meta">
                                <ui-button size="small" @click="checkForUpdates(false)">{{ L('Retry', '重试') }}</ui-button>
                              </div>
                            </div>
                            <div class="oc-row-desc" style="word-break:break-word">{{ updateState.error }}</div>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">{{ L('Auto-Check on Launch', '启动时自动检查更新') }}</div>
                            <div class="oc-row-desc">{{ L('Silently check for new releases in the background after startup', '应用启动后在后台静默检查是否有新版本') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <ui-switch v-model:checked="cfg.auto_check_updates" />
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">{{ L('GitHub Repository', '开源仓库') }}</div>
                            <div class="oc-row-desc ft-mono">{{ updateState.repo_url }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <ui-button size="small" @click="openExternalUrl(updateState.repo_url)">{{ L('Open', '打开') }}</ui-button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="oc-group">
                      <h4 class="oc-group-title">{{ L('Local Paths', '本地运行路径') }}</h4>
                      <div class="oc-card">
                        <div class="oc-row" v-if="cacheReport.database && cacheReport.database.path">
                          <div class="oc-row-info">
                            <div class="oc-row-title">{{ L('Local Database', '本地数据库') }}</div>
                            <div class="oc-row-desc ft-mono" style="word-break:break-all">{{ cacheReport.database.path }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <span class="oc-stat-badge">{{ formatBytes(cacheReport.database.bytes) }}</span>
                            <ui-button size="small" @click="openCacheDir('data')">{{ L('Open Folder', '打开目录') }}</ui-button>
                          </div>
                        </div>
                        <div class="oc-row" v-if="cacheReport.browser_cache && cacheReport.browser_cache.path">
                          <div class="oc-row-info">
                            <div class="oc-row-title">{{ L('Browser Profile', '浏览器配置目录') }}</div>
                            <div class="oc-row-desc ft-mono" style="word-break:break-all">{{ cacheReport.browser_cache.path }}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </template>
                </div>
              </main>
            </div>
          </div>
        </div>

  <aui-dialog v-model:open="addProvider.open" title="添加渠道" ok-text="添加"
           wrapClassName="provider-modal"
           :ok-button-props="{ disabled: addProvider.kind === 'custom' && !(addProvider.name || '').trim() }"
           @ok="confirmAddProvider">
    <ui-form layout="vertical">
      <ui-form-item label="类型">
        <ui-radio-group v-model:value="addProvider.kind">
          <ui-radio-button value="deepseek">DeepSeek</ui-radio-button>
          <ui-radio-button value="opencode-go">OpenCode Go</ui-radio-button>
          <ui-radio-button value="custom">自定义</ui-radio-button>
        </ui-radio-group>
      </ui-form-item>
      <template v-if="addProvider.kind === 'custom'">
        <ui-form-item label="名称">
          <ui-input v-model:value="addProvider.name" size="large" placeholder="公司中转" />
        </ui-form-item>
        <ui-form-item label="API 格式">
          <ui-select v-model:value="addProvider.protocol" size="large">
            <ui-select-option v-for="o in protocols" :key="o.id" :value="o.id">{{ o.label }}</ui-select-option>
          </ui-select>
        </ui-form-item>
        <ui-form-item label="Base URL">
          <ui-input v-model:value="addProvider.base_url" size="large"
                   :placeholder="urlPlaceholder({ protocol: addProvider.protocol })" />
        </ui-form-item>
      </template>
      <ui-form-item label="API Key">
        <ui-input-password v-model:value="addProvider.api_key" size="large" placeholder="输入 API Key" />
      </ui-form-item>
    </ui-form>
  </aui-dialog>

  <aui-dialog v-model:open="addEmbedProvider.open" title="添加 Embedding 渠道" ok-text="添加"
           wrapClassName="provider-modal"
           :ok-button-props="{ disabled: addEmbedProvider.kind === 'custom' && !(addEmbedProvider.name || '').trim() }"
           @ok="confirmAddEmbedProvider">
    <ui-form layout="vertical">
      <ui-form-item label="类型">
        <ui-radio-group v-model:value="addEmbedProvider.kind">
          <ui-radio-button value="qwen">千问 AI</ui-radio-button>
          <ui-radio-button value="siliconflow">硅基流动</ui-radio-button>
          <ui-radio-button value="openrouter">OpenRouter</ui-radio-button>
          <ui-radio-button value="custom">自定义</ui-radio-button>
        </ui-radio-group>
      </ui-form-item>
      <template v-if="addEmbedProvider.kind === 'custom'">
        <ui-form-item label="名称">
          <ui-input v-model:value="addEmbedProvider.name" size="large" placeholder="公司中转" />
        </ui-form-item>
        <ui-form-item label="API 格式">
          <ui-select v-model:value="addEmbedProvider.protocol" size="large">
            <ui-select-option v-for="o in embedProtocols" :key="o.id" :value="o.id">{{ o.label }}</ui-select-option>
          </ui-select>
        </ui-form-item>
        <ui-form-item label="Base URL">
          <ui-input v-model:value="addEmbedProvider.base_url" size="large"
                   :placeholder="embedUrlPlaceholder({ protocol: addEmbedProvider.protocol })" />
        </ui-form-item>
      </template>
      <ui-form-item label="API Key">
        <ui-input-password v-model:value="addEmbedProvider.api_key" size="large" placeholder="输入 API Key" />
      </ui-form-item>
    </ui-form>
  </aui-dialog>

  <aui-dialog v-model:open="addSearchProvider.open" title="添加搜索引擎渠道" ok-text="添加"
           wrapClassName="provider-modal"
           :ok-button-props="{ disabled: addSearchProvider.kind === 'custom' && !(addSearchProvider.name || '').trim() }"
           @ok="confirmAddSearchProvider">
    <ui-form layout="vertical">
      <ui-form-item label="预设服务商">
        <ui-select v-model:value="addSearchProvider.kind" size="large" @change="onAddSearchKindChange">
          <ui-select-option v-for="p in searchPresets" :key="p.id" :value="p.id">
            {{ p.name }}
          </ui-select-option>
          <ui-select-option value="custom">自定义渠道</ui-select-option>
        </ui-select>
      </ui-form-item>
      <template v-if="addSearchProvider.kind === 'custom'">
        <ui-form-item label="名称">
          <ui-input v-model:value="addSearchProvider.name" size="large" placeholder="如：内网 SearXNG / 博查中转" />
        </ui-form-item>
        <ui-form-item label="搜索协议">
          <ui-select v-model:value="addSearchProvider.protocol" size="large">
            <ui-select-option v-for="o in searchProtocols" :key="o.id" :value="o.id">{{ o.label }}</ui-select-option>
          </ui-select>
        </ui-form-item>
        <ui-form-item label="Base URL">
          <ui-input v-model:value="addSearchProvider.base_url" size="large"
                   :placeholder="searchUrlPlaceholder({ protocol: addSearchProvider.protocol })" />
        </ui-form-item>
      </template>
      <ui-form-item v-else label="Base URL（可选自定义）">
        <ui-input v-model:value="addSearchProvider.base_url" size="large"
                 :placeholder="searchUrlPlaceholder({ protocol: addSearchProvider.protocol })" />
      </ui-form-item>
      <ui-form-item :label="searchProtocolRequiresKey(addSearchProvider.protocol) ? 'API Key' : 'API Key（可选）'">
        <ui-input-password v-model:value="addSearchProvider.api_key" size="large"
                          :placeholder="searchProtocolRequiresKey(addSearchProvider.protocol) ? '输入 API Key' : '可选，免 Key 协议可留空'" />
      </ui-form-item>
    </ui-form>
  </aui-dialog>

  <aui-dialog v-model:open="addModel.open" title="添加模型" ok-text="添加"
           :ok-button-props="{ disabled: !(addModel.id || '').trim() }"
           @ok="confirmAddModel">
    <ui-form layout="vertical">
      <ui-form-item label="模型 ID">
        <ui-input v-model:value="addModel.id" size="large" placeholder="deepseek-flash" />
      </ui-form-item>
      <ui-form-item label="显示名">
        <ui-input v-model:value="addModel.label" size="large" placeholder="可留空" />
      </ui-form-item>
    </ui-form>
  </aui-dialog>

  <aui-dialog v-model:open="addApiConnector.open" title="添加外部 API 连接" ok-text="添加"
           wrapClassName="provider-modal"
           :ok-button-props="{ disabled: !(addApiConnector.name || '').trim() || !(addApiConnector.base_url || '').trim() }"
           @ok="confirmAddApiConnector">
    <ui-form layout="vertical">
      <ui-form-item label="快速预设">
        <div class="api-preset-chips">
          <button type="button" v-for="p in apiPresets" :key="p.id" class="chip" @click="applyApiPreset(p)">{{ p.name }}</button>
        </div>
      </ui-form-item>
      <div class="form-grid-2">
        <ui-form-item label="连接名称">
          <ui-input v-model:value="addApiConnector.name" size="large" placeholder="如 CoinGecko、FRED、高德天气" />
        </ui-form-item>
        <ui-form-item label="API 协议">
          <ui-select v-model:value="addApiConnector.protocol" size="large">
            <ui-select-option v-for="o in apiProtocols" :key="o.id" :value="o.id">{{ o.label }}</ui-select-option>
          </ui-select>
        </ui-form-item>
      </div>
      <ui-form-item label="Base URL">
        <div class="field-with-action">
          <ui-input v-model:value="addApiConnector.base_url" size="large" placeholder="https://api.example.com 或 OpenAPI 地址" />
          <ui-button :loading="apiDiscovering" @click="discoverIntoModal">解析 OpenAPI</ui-button>
        </div>
      </ui-form-item>
      <ui-form-item label="鉴权方式">
        <ui-select v-model:value="addApiConnector.auth_type" size="large">
          <ui-select-option v-for="o in apiAuthTypes" :key="o.id" :value="o.id">{{ o.label }}</ui-select-option>
        </ui-select>
      </ui-form-item>
      <ui-form-item v-if="addApiConnector.auth_type !== 'none'" :label="apiKeyLabel(addApiConnector.auth_type)">
        <ui-input-password v-model:value="addApiConnector.api_key" size="large" placeholder="无需密钥可留空" />
      </ui-form-item>
      <ui-form-item v-if="needsApiSecret(addApiConnector.auth_type)" :label="apiSecretLabel(addApiConnector.auth_type)">
        <ui-input-password v-model:value="addApiConnector.api_secret" size="large" placeholder="Secret / 密码" />
      </ui-form-item>
      <ui-form-item label="给 AI 的使用说明">
        <ui-textarea v-model:value="addApiConnector.notes" :auto-size="{ minRows: 3, maxRows: 6 }"
          placeholder="常用路径、参数说明与返回示例，帮助 AI 准确调用。" />
      </ui-form-item>
    </ui-form>
  </aui-dialog>
`,
}
