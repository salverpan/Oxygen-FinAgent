import{b as e}from"./chunk-5DD6MXUE.js";import"./chunk-D4K3IWQY.js";import"./chunk-VC46IEJQ.js";var a={name:"SettingsView",setup(){return e()},template:`
        <div class="settings">
          <div class="oc-settings-wrap">
            <div class="oc-settings-inner">
              <aside class="oc-sider">
                <button type="button" class="oc-back-btn" @click="exitSettings">
                  <span v-html="ICO.left"></span>
                  <span>\u8FD4\u56DE\u5E94\u7528</span>
                </button>
                <div class="oc-search-box">
                  <span class="oc-search-ico" v-html="ICO.search"></span>
                  <input v-model="settingsSearch" type="text" class="oc-search-input" placeholder="\u641C\u7D22\u8BBE\u7F6E\u9879\u2026" />
                  <button v-if="settingsSearch" type="button" class="oc-search-clear" @click="settingsSearch = ''">
                    <span v-html="ICO.close"></span>
                  </button>
                </div>
                <nav class="oc-nav">
                  <div v-for="(grp, gi) in ocSettingsGroups" :key="gi" class="oc-nav-group">
                    <button v-for="item in grp" :key="item.key" type="button"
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
                      <h2>\u641C\u7D22\u7ED3\u679C\uFF1A\u201C{{ settingsSearch.trim() }}\u201D</h2>
                      <p>\u70B9\u51FB\u5DE6\u4FA7\u4EFB\u4E00\u5206\u7C7B\u53EF\u9000\u51FA\u641C\u7D22\u5E76\u67E5\u770B\u5B8C\u6574\u5206\u7EC4</p>
                    </div>
                    <div class="oc-head-right">
                      <a-button size="small" @click="settingsSearch = ''">\u6E05\u9664\u641C\u7D22</a-button>
                    </div>
                  </div>

                  <!-- Inline segmented sub-tabs for consolidated settings groups -->
                  <div v-if="!settingsSearch.trim() && settingsSection === 'models'" class="oc-subtabs" role="tablist">
                    <button type="button" :class="['oc-subtab', settingsModelsTab === 'models' ? 'on' : '']" @click="settingsModelsTab = 'models'">{{ L('Chat Models', '\u5BF9\u8BDD\u6A21\u578B') }}</button>
                    <button type="button" :class="['oc-subtab', settingsModelsTab === 'llm' ? 'on' : '']" @click="settingsModelsTab = 'llm'">{{ L('Providers & Keys', '\u670D\u52A1\u5546\u6E20\u9053') }}</button>
                    <button type="button" :class="['oc-subtab', settingsModelsTab === 'embed' ? 'on' : '']" @click="settingsModelsTab = 'embed'">{{ L('Embeddings', '\u5411\u91CF\u5F15\u64CE') }}</button>
                  </div>
                  <div v-else-if="!settingsSearch.trim() && settingsSection === 'tools'" class="oc-subtabs" role="tablist">
                    <button type="button" :class="['oc-subtab', settingsToolsTab === 'search' ? 'on' : '']" @click="settingsToolsTab = 'search'">{{ L('Permissions & Web Search', '\u5DE5\u5177\u6743\u9650\u4E0E\u641C\u7D22') }}</button>
                    <button type="button" :class="['oc-subtab', settingsToolsTab === 'api' ? 'on' : '']" @click="settingsToolsTab = 'api'">{{ L('External APIs', '\u5916\u90E8 API \u8FDE\u63A5\u5668') }}</button>
                  </div>
                  <div v-else-if="!settingsSearch.trim() && settingsSection === 'about'" class="oc-subtabs" role="tablist">
                    <button type="button" :class="['oc-subtab', settingsAboutTab === 'about' ? 'on' : '']" @click="settingsAboutTab = 'about'">{{ L('Version & Updates', '\u7248\u672C\u4E0E\u66F4\u65B0') }}</button>
                    <button type="button" :class="['oc-subtab', settingsAboutTab === 'storage' ? 'on' : '']" @click="settingsAboutTab = 'storage'">{{ L('Browser & Storage', '\u4E0B\u8F7D\u4E0E\u7F13\u5B58\u5B58\u50A8') }}</button>
                  </div>

                  <!-- 1. \u5E38\u89C4\u4E0E\u5916\u89C2 (general: \u8BED\u8A00\u4E0E\u5730\u533A + \u5916\u89C2\u4E0E\u5E03\u5C40) -->
                  <template v-if="showSettingsSec('general')">
                    <div class="oc-group">
                      <h4 class="oc-group-title">{{ L('Language & Region', '\u8BED\u8A00\u4E0E\u5730\u533A') }}</h4>
                      <div class="oc-card">
                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">{{ L('Interface Language', '\u754C\u9762\u8BED\u8A00') }}</div>
                            <div class="oc-row-desc">{{ L('App display language', '\u5E94\u7528\u754C\u9762\u663E\u793A\u8BED\u8A00') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <a-select :value="i18nStore.lang" style="width: 190px" @change="onLanguageSelect">
                              <a-select-option value="en">English</a-select-option>
                              <a-select-option value="zh">\u7B80\u4F53\u4E2D\u6587</a-select-option>
                            </a-select>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">{{ L('Market Color Convention', '\u884C\u60C5\u6DA8\u8DCC\u914D\u8272') }}</div>
                            <div class="oc-row-desc">{{ L('Up/down color direction', '\u6DA8\u8DCC\u989C\u8272\u65B9\u5411') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <a-select :value="marketColorStore.scheme" style="width: 190px" @change="(v) => marketColorStore.setScheme(v)">
                              <a-select-option value="intl">{{ L('Green Up / Red Down', '\u7EFF\u6DA8\u7EA2\u8DCC') }}</a-select-option>
                              <a-select-option value="cn">{{ L('Red Up / Green Down', '\u7EA2\u6DA8\u7EFF\u8DCC') }}</a-select-option>
                            </a-select>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="oc-group">
                      <h4 class="oc-group-title">{{ L('Appearance & Layout', '\u5916\u89C2\u4E0E\u5E03\u5C40') }}</h4>
                      <div class="oc-card">
                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">{{ L('Theme Mode', '\u5916\u89C2\u6A21\u5F0F') }}</div>
                            <div class="oc-row-desc">{{ L('Light or dark appearance', '\u6D45\u8272\u6216\u6DF1\u8272\u4E3B\u9898') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <a-select :value="cfg.ui_theme" style="width: 190px" @change="onThemeSelect">
                              <a-select-option value="light">{{ L('Light', '\u6D45\u8272') }}</a-select-option>
                              <a-select-option value="dark">{{ L('Dark', '\u6DF1\u8272') }}</a-select-option>
                            </a-select>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">{{ L('Interface Layout', '\u754C\u9762\u5E03\u5C40') }}</div>
                            <div class="oc-row-desc">{{ L('Navigation and session layout', '\u5BFC\u822A\u4E0E\u4F1A\u8BDD\u5E03\u5C40\u65B9\u5F0F') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <div class="oc-layout-cards">
                              <!-- Card 1: \u9876\u90E8\u6807\u7B7E\u9875 (topbar) -->
                              <button type="button" :class="['oc-layout-card', cfg.ui_density === 'topbar' ? 'on' : '']"
                                      @click="cfg.ui_density = 'topbar'">
                                <div class="oc-layout-preview oc-prev-topbar">
                                  <div class="oc-prev-topstrip">
                                    <span class="oc-wire-pill on"></span>
                                    <span class="oc-wire-pill"></span>
                                    <span class="oc-wire-pill"></span>
                                  </div>
                                  <div class="oc-prev-body">
                                    <span class="oc-wire-line"></span>
                                    <span class="oc-wire-line short"></span>
                                  </div>
                                </div>
                                <span class="oc-layout-label">{{ L('Top Tabs', '\u9876\u90E8\u6807\u7B7E\u9875') }}</span>
                              </button>

                              <!-- Card 2: \u4FA7\u8FB9\u6807\u7B7E\u9875 (default / sidebar) -->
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
                                <span class="oc-layout-label">{{ L('Sidebar', '\u4FA7\u8FB9\u6807\u7B7E\u9875') }}</span>
                              </button>

                              <!-- Card 3: \u6536\u4EF6\u7BB1 / \u7D27\u51D1 (compact) -->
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
                                <span class="oc-layout-label">{{ L('Inbox', '\u6536\u4EF6\u7BB1') }}</span>
                              </button>
                            </div>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">{{ L('Default Landing View', '\u9ED8\u8BA4\u542F\u52A8\u9875\u9762') }}</div>
                            <div class="oc-row-desc">{{ L('Initial view on launch', '\u542F\u52A8\u65F6\u9ED8\u8BA4\u8FDB\u5165\u7684\u9875\u9762') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <a-select v-model:value="cfg.default_tab" style="width: 190px">
                              <a-select-option value="ask">{{ L('AI Chat', '\u667A\u80FD\u95EE\u7B54') }}</a-select-option>
                              <a-select-option v-if="cfg.news_enabled" value="dashboard">{{ L('Dashboard', '\u7EC8\u7AEF\u770B\u677F') }}</a-select-option>
                              <a-select-option v-if="cfg.news_enabled" value="news">{{ L('News', '\u65B0\u95FB\u6D41') }}</a-select-option>
                              <a-select-option value="backtest">{{ L('Backtest', '\u56DE\u6D4B') }}</a-select-option>
                              <a-select-option value="catalog">{{ L('Library & Search', '\u77E5\u8BC6\u5E93\u4E0E\u68C0\u7D22') }}</a-select-option>
                              <a-select-option value="browser">{{ L('Built-in Browser', '\u5185\u7F6E\u6D4F\u89C8\u5668') }}</a-select-option>
                            </a-select>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">{{ L('Motion Tempo', '\u52A8\u6548\u8282\u594F (Animate UI Tempo)') }}</div>
                            <div class="oc-row-desc">{{ L('Global animation speed', '\u5168\u5C40\u52A8\u6548\u5FEB\u6162') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <a-select v-model:value="uiTempo" style="width: 190px">
                              <a-select-option :value="0.7">{{ L('Snappy (0.7\xD7)', '\u6781\u901F (0.7\xD7)') }}</a-select-option>
                              <a-select-option :value="0.85">{{ L('Fast (0.85\xD7)', '\u504F\u5FEB (0.85\xD7)') }}</a-select-option>
                              <a-select-option :value="1">{{ L('Standard (1.0\xD7)', '\u6807\u51C6 (1.0\xD7)') }}</a-select-option>
                              <a-select-option :value="1.15">{{ L('Relaxed (1.15\xD7)', '\u8212\u7F13 (1.15\xD7)') }}</a-select-option>
                              <a-select-option :value="1.3">{{ L('Calm (1.3\xD7)', '\u6C89\u7A33 (1.3\xD7)') }}</a-select-option>
                            </a-select>
                          </div>
                        </div>
                      </div>
                    </div>
                  </template>

                  <!-- 3. \u5FEB\u6377\u952E (shortcuts) -->
                  <template v-if="showSettingsSec('shortcuts')">
                    <div class="oc-group">
                      <div class="oc-group-head">
                        <div>
                          <h4 class="oc-group-title" style="margin-bottom:2px">\u5FEB\u6377\u952E</h4>
                          <span class="hint" style="font-size:12px">\u53F3\u952E\u70B9\u51FB\u4EFB\u610F\u53EF\u7F16\u8F91\u9879\u5373\u53EF\u5F55\u5236\u65B0\u5FEB\u6377\u952E</span>
                        </div>
                        <a-button size="small" :disabled="!hasCustomShortcuts" @click="resetAllShortcuts">\u6062\u590D\u9ED8\u8BA4</a-button>
                      </div>
                    </div>

                    <div v-for="grp in shortcutGroups" :key="grp.key" class="oc-group">
                      <h4 class="oc-group-title">{{ grp.title }}</h4>
                      <div class="oc-card">
                        <div v-for="s in grp.items" :key="s.id"
                             :class="['oc-row', s.editable ? 'oc-kbd-editable' : '']"
                             :title="s.editable ? '\u53F3\u952E\u5F55\u5236\u65B0\u5FEB\u6377\u952E' : '\u56FA\u5B9A\u624B\u52BF'"
                             @contextmenu="s.editable && onShortcutContext($event, s)">
                          <div class="oc-row-info">
                            <div class="oc-row-title">{{ s.title }}</div>
                            <div class="oc-row-desc">{{ s.desc }}</div>
                          </div>
                          <div class="oc-row-ctrl" style="display:flex;align-items:center;gap:8px">
                            <button v-if="s.editable && isShortcutModified(s.id) && recordingShortcutId !== s.id"
                                    type="button" class="oc-kbd-reset-btn" @click.stop="resetShortcut(s.id)">\u91CD\u7F6E</button>
                            <span v-if="recordingShortcutId === s.id" class="oc-kbd-recording">
                              <span>\u6309\u4E0B\u65B0\u5FEB\u6377\u952E\uFF0CEsc \u53D6\u6D88</span>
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

                  <!-- 4. \u63D0\u4F9B\u5546 (llm) -->
                  <template v-if="showSettingsSec('llm')">
                    <div class="oc-group">
                      <div class="oc-group-head">
                        <h4 class="oc-group-title">\u670D\u52A1\u5546\u6E20\u9053</h4>
                        <a-button size="small" type="primary" @click="openAddProvider">\u6DFB\u52A0\u6E20\u9053</a-button>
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
                                {{ currentProvider.api_key_set ? '\u5DF2\u914D\u7F6E\u5BC6\u94A5' : '\u672A\u914D\u7F6E\u5BC6\u94A5' }}
                              </span>
                            </div>
                            <div class="oc-row-desc">{{ L('Endpoint, protocol, and API key', '\u63A5\u53E3\u5730\u5740\u3001\u534F\u8BAE\u4E0E\u8BBF\u95EE\u5BC6\u94A5') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <a-button size="small" danger @click="removeProvider(currentProvider)">\u5220\u9664\u6E20\u9053</a-button>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">Base URL</div>
                            <div class="oc-row-desc">{{ L('API endpoint (blank for official default)', '\u63A5\u53E3\u6839\u5730\u5740\uFF0C\u7559\u7A7A\u7528\u5B98\u65B9\u9ED8\u8BA4') }}</div>
                          </div>
                          <div class="oc-row-ctrl oc-ctrl-wide">
                            <a-input v-model:value="currentProvider.base_url"
                                     :placeholder="urlPlaceholder(currentProvider)" />
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">API \u534F\u8BAE\u683C\u5F0F</div>
                            <div class="oc-row-desc">{{ L('Request and streaming protocol', '\u8BF7\u6C42\u4E0E\u6D41\u5F0F\u901A\u4FE1\u534F\u8BAE') }}</div>
                          </div>
                          <div class="oc-row-ctrl oc-ctrl-wide">
                            <a-select v-model:value="currentProvider.protocol" style="width: 100%">
                              <a-select-option v-for="o in protocols" :key="o.id" :value="o.id">{{ o.label }}</a-select-option>
                            </a-select>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">API Key</div>
                            <div class="oc-row-desc">{{ L('Press Enter or blur to save', '\u56DE\u8F66\u6216\u5931\u7126\u81EA\u52A8\u4FDD\u5B58') }}</div>
                          </div>
                          <div class="oc-row-ctrl oc-ctrl-wide">
                            <div class="field-with-action" style="width:100%">
                              <a-input-password v-model:value="currentProvider.api_key"
                                :placeholder="currentProvider.api_key_set ? '\u5DF2\u4FDD\u5B58\uFF0C\u7559\u7A7A\u5219\u4E0D\u4FEE\u6539' : '\u8F93\u5165 API Key'"
                                @blur="saveProviderKey(currentProvider)" @pressEnter="saveProviderKey(currentProvider)" />
                              <a-button v-if="currentProvider.api_key_set" danger @click="clearProviderKey(currentProvider)">\u6E05\u9664</a-button>
                            </div>
                          </div>
                        </div>

                        <div class="oc-row oc-row-stack">
                          <div class="model-list-head" style="margin-bottom:4px">
                            <div>
                              <div class="oc-row-title">\u6E20\u9053\u53EF\u7528\u6A21\u578B\u5217\u8868</div>
                              <div class="oc-row-desc">{{ L('Sync or add models available for chat', '\u540C\u6B65\u6216\u6DFB\u52A0\u53EF\u7528\u5BF9\u8BDD\u6A21\u578B') }}</div>
                            </div>
                            <div class="model-list-actions">
                              <a-button size="small" v-if="currentProvider.api_key_set" @click="syncProviderModels(currentProvider)">\u540C\u6B65\u5217\u8868</a-button>
                              <a-button size="small" type="primary" @click="openAddModel">\u6DFB\u52A0\u6A21\u578B</a-button>
                            </div>
                          </div>
                          <div v-if="!(currentProvider.models && currentProvider.models.length)" class="model-empty">
                            <span class="model-empty-ico" v-html="ICO.info"></span>
                            <span>\u5F53\u524D\u6E20\u9053\u8FD8\u6CA1\u6709\u6A21\u578B\uFF0C\u70B9\u51FB\u300C\u540C\u6B65\u5217\u8868\u300D\u6216\u300C\u6DFB\u52A0\u6A21\u578B\u300D\u540E\u5373\u53EF\u9009\u7528\u3002</span>
                          </div>
                          <div v-else class="model-rows">
                            <div v-for="m in currentProvider.models" :key="m.id" class="model-row">
                              <div class="model-row-main">
                                <b>{{ m.label || m.id }}</b>
                                <span v-if="m.label && m.label !== m.id" class="hint">{{ m.id }}</span>
                              </div>
                              <div style="display:flex;align-items:center;gap:10px">
                                <span v-if="cfg.model === m.id && cfg.provider_id === currentProvider.id" class="oc-stat-badge ok">\u5F53\u524D\u9ED8\u8BA4</span>
                                <button v-else-if="currentProvider.api_key_set" type="button" class="op-link" style="border:0;background:none"
                                        @click="cfg.provider_id = currentProvider.id; cfg.model = m.id; loadModels()">\u8BBE\u4E3A\u9ED8\u8BA4</button>
                                <button type="button" class="model-row-del" @click="removeProviderModel(currentProvider, m.id)">\u5220\u9664</button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </template>

                  <!-- 5. \u6A21\u578B (models) -->
                  <template v-if="showSettingsSec('models')">
                    <div class="oc-group">
                      <h4 class="oc-group-title">\u9ED8\u8BA4\u5BF9\u8BDD\u4E0E\u5165\u5E93\u8BC6\u522B\u6A21\u578B</h4>
                      <div class="oc-card">
                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">\u5F53\u524D\u4E3B\u529B\u95EE\u7B54\u6A21\u578B</div>
                            <div class="oc-row-desc">{{ L('Primary model for chat, tools, and extraction', '\u7528\u4E8E\u5BF9\u8BDD\u3001\u5DE5\u5177\u8C03\u7528\u4E0E\u6587\u6863\u62BD\u53D6') }}</div>
                          </div>
                          <div class="oc-row-ctrl oc-ctrl-wide">
                            <a-select v-if="modelList.length" :value="cfg.provider_id + '::' + cfg.model"
                                      style="width: 100%" @change="onSettingsModelPick">
                              <a-select-option v-for="m in modelList" :key="m.provider_id + '::' + m.id" :value="m.provider_id + '::' + m.id">
                                {{ m.provider }} \xB7 {{ m.label || m.id }}
                              </a-select-option>
                            </a-select>
                            <a-button v-else size="small" type="primary" @click="selectSettingsNav('llm')">\u524D\u5F80\u914D\u7F6E\u63D0\u4F9B\u5546\u5BC6\u94A5</a-button>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">\u9ED8\u8BA4\u601D\u8003\u6DF1\u5EA6</div>
                            <div class="oc-row-desc">{{ L('Default reasoning depth for new chats', '\u65B0\u5BF9\u8BDD\u9ED8\u8BA4\u63A8\u7406\u5F3A\u5EA6') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <a-select v-model:value="cfg.effort" style="width: 170px">
                              <a-select-option v-for="e in EFFORTS" :key="e.id" :value="e.id">{{ formatEffortLabel(e.id, e.label) }}</a-select-option>
                            </a-select>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="oc-group" v-if="modelList.length">
                      <h4 class="oc-group-title">\u5DF2\u542F\u7528\u6A21\u578B \xB7 {{ modelList.length }}</h4>
                      <div class="oc-card">
                        <div v-for="m in modelList" :key="m.provider_id + '::' + m.id" class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">
                              <span>{{ m.label || m.id }}</span>
                              <span class="oc-stat-badge">{{ m.provider }}</span>
                              <span v-if="m.reasoning" class="oc-stat-badge">\u63A8\u7406</span>
                              <span v-if="m.image" class="oc-stat-badge">\u89C6\u89C9</span>
                              <span v-if="m.context_label" class="oc-stat-badge">{{ m.context_label }}</span>
                            </div>
                            <div class="oc-row-desc">{{ m.id }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <span v-if="cfg.model === m.id && cfg.provider_id === m.provider_id" class="oc-stat-badge ok">\u6B63\u5728\u4F7F\u7528</span>
                            <a-button v-else size="small" @click="cfg.provider_id = m.provider_id; cfg.model = m.id">\u8BBE\u4E3A\u9ED8\u8BA4</a-button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="oc-group">
                      <h4 class="oc-group-title">\u751F\u6210\u4E0E\u68C0\u7D22\u53C2\u6570</h4>
                      <div class="oc-card">
                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">\u751F\u6210\u6E29\u5EA6</div>
                            <div class="oc-row-desc">{{ L('Lower is stricter (0.0\u20130.1 for data)', '\u8D8A\u4F4E\u8D8A\u4E25\u8C28\uFF08\u6570\u636E\u6838\u5BF9\u5EFA\u8BAE 0.0\u20130.1\uFF09') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <a-select v-model:value="cfg.temperature" style="width: 170px">
                              <a-select-option :value="0">0.0 \u4E25\u8C28</a-select-option>
                              <a-select-option :value="0.1">0.1 \u7CBE\u51C6</a-select-option>
                              <a-select-option :value="0.3">0.3 \u5747\u8861</a-select-option>
                              <a-select-option :value="0.7">0.7 \u53D1\u6563</a-select-option>
                            </a-select>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">\u5355\u6B21\u68C0\u7D22\u7247\u6BB5\u6570</div>
                            <div class="oc-row-desc">{{ L('Document chunks injected per search', '\u5355\u6B21\u68C0\u7D22\u6CE8\u5165\u7684\u6587\u6863\u5207\u7247\u6570') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <a-select v-model:value="cfg.top_k" style="width: 170px">
                              <a-select-option :value="6">6 \u6761</a-select-option>
                              <a-select-option :value="8">8 \u6761</a-select-option>
                              <a-select-option :value="12">12 \u6761</a-select-option>
                              <a-select-option :value="16">16 \u6761</a-select-option>
                            </a-select>
                          </div>
                        </div>
                      </div>
                    </div>
                  </template>

                  <!-- 6. \u5411\u91CF\u5F15\u64CE (embed) -->
                  <template v-if="showSettingsSec('embed')">
                    <div class="oc-group">
                      <h4 class="oc-group-title">\u8BED\u4E49\u5411\u91CF\u68C0\u7D22</h4>
                      <div class="oc-card">
                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">
                              <span>\u542F\u7528\u8BED\u4E49\u5411\u91CF\u68C0\u7D22</span>
                              <span :class="['oc-stat-badge', cfg.embed_use ? 'ok' : '']">{{ embedStatusText }}</span>
                            </div>
                            <div class="oc-row-desc">
                              {{ L('Auto-index semantic vectors for hybrid search', '\u81EA\u52A8\u6784\u5EFA\u8BED\u4E49\u5411\u91CF\uFF0C\u652F\u6301\u6DF7\u5408\u68C0\u7D22') }}
                            </div>
                          </div>
                          <div class="oc-row-ctrl">
                            <aui-switch v-model:checked="cfg.embed_use" />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="oc-group">
                      <div class="oc-group-head">
                        <h4 class="oc-group-title">\u5411\u91CF\u6E20\u9053\u4E0E\u6A21\u578B</h4>
                        <a-button size="small" type="primary" @click="openAddEmbedProvider">\u6DFB\u52A0\u6E20\u9053</a-button>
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
                                {{ currentEmbedProvider.api_key_set ? '\u5DF2\u542F\u7528' : '\u672A\u914D\u7F6E' }}
                              </span>
                            </div>
                            <div class="oc-row-desc">{{ L('Encode library chunks into vectors', '\u7528\u4E8E\u77E5\u8BC6\u5E93\u5207\u7247\u5411\u91CF\u5316\u7F16\u7801') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <a-button size="small" danger @click="removeEmbedProvider(currentEmbedProvider)">\u5220\u9664\u6E20\u9053</a-button>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">Base URL</div>
                            <div class="oc-row-desc">{{ L('Embedding API base URL', '\u5411\u91CF\u63A5\u53E3\u6839\u5730\u5740') }}</div>
                          </div>
                          <div class="oc-row-ctrl oc-ctrl-wide">
                            <a-input v-model:value="currentEmbedProvider.base_url"
                                     :placeholder="embedUrlPlaceholder(currentEmbedProvider)" />
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">API \u683C\u5F0F</div>
                            <div class="oc-row-desc">{{ L('OpenAI-compatible or DashScope native', 'OpenAI \u517C\u5BB9\u6216 DashScope \u539F\u751F') }}</div>
                          </div>
                          <div class="oc-row-ctrl oc-ctrl-wide">
                            <a-select v-model:value="currentEmbedProvider.protocol" style="width: 100%">
                              <a-select-option v-for="o in embedProtocols" :key="o.id" :value="o.id">{{ o.label }}</a-select-option>
                            </a-select>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">API Key</div>
                            <div class="oc-row-desc">{{ L('Provider API key', '\u6E20\u9053\u8BBF\u95EE\u5BC6\u94A5') }}</div>
                          </div>
                          <div class="oc-row-ctrl oc-ctrl-wide">
                            <div class="field-with-action" style="width:100%">
                              <a-input-password v-model:value="currentEmbedProvider.api_key"
                                :placeholder="currentEmbedProvider.api_key_set ? '\u5DF2\u4FDD\u5B58\uFF0C\u7559\u7A7A\u5219\u4E0D\u4FEE\u6539' : '\u8F93\u5165 API Key'"
                                @blur="saveEmbedKey(currentEmbedProvider)" @pressEnter="saveEmbedKey(currentEmbedProvider)" />
                              <a-button v-if="currentEmbedProvider.api_key_set" danger @click="clearEmbedKey(currentEmbedProvider)">\u6E05\u9664</a-button>
                            </div>
                          </div>
                        </div>

                        <div class="oc-row" v-if="currentEmbedProvider.models && currentEmbedProvider.models.length">
                          <div class="oc-row-info">
                            <div class="oc-row-title">\u5F53\u524D\u5411\u91CF\u6A21\u578B</div>
                            <div class="oc-row-desc">{{ L('Auto-resyncs vector index on change', '\u5207\u6362\u540E\u81EA\u52A8\u91CD\u540C\u6B65\u5411\u91CF\u7D22\u5F15') }}</div>
                          </div>
                          <div class="oc-row-ctrl oc-ctrl-wide">
                            <a-select v-model:value="cfg.embed_model" style="width: 100%"
                                      @change="cfg.embed_provider_id = currentEmbedProvider.id">
                              <a-select-option v-for="m in currentEmbedProvider.models" :key="m.id" :value="m.id">
                                {{ m.label || m.id }}
                              </a-select-option>
                            </a-select>
                          </div>
                        </div>

                        <div class="oc-row oc-row-stack">
                          <div class="model-list-head" style="margin-bottom:4px">
                            <div>
                              <div class="oc-row-title">\u5411\u91CF\u6A21\u578B\u5217\u8868</div>
                              <div class="oc-row-desc">{{ L('Click a model to activate', '\u70B9\u51FB\u5373\u53EF\u8BBE\u4E3A\u5F53\u524D\u6A21\u578B') }}</div>
                            </div>
                            <div class="model-list-actions">
                              <a-button size="small" v-if="currentEmbedProvider.api_key_set" @click="syncEmbedModels(currentEmbedProvider)">\u540C\u6B65\u5217\u8868</a-button>
                              <a-button size="small" type="primary" @click="openAddEmbedModel">\u6DFB\u52A0\u6A21\u578B</a-button>
                            </div>
                          </div>
                          <div v-if="!(currentEmbedProvider.models && currentEmbedProvider.models.length)" class="model-empty">
                            <span class="model-empty-ico" v-html="ICO.info"></span>
                            <span>\u5F53\u524D\u6CA1\u6709\u914D\u7F6E\u6A21\u578B\uFF0C\u6DFB\u52A0\u540E\u53EF\u7528\u4E8E\u5411\u91CF\u5316\u3002</span>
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
                                <span v-if="cfg.embed_model === m.id" class="oc-stat-badge ok">\u5F53\u524D\u9009\u7528</span>
                                <button type="button" class="model-row-del" @click.stop="removeEmbedModel(currentEmbedProvider, m.id)">\u5220\u9664</button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </template>

                  <!-- 6b. \u5DE5\u5177\u6743\u9650\u4E0E\u641C\u7D22\u5F15\u64CE (tools -> search) -->
                  <template v-if="showSettingsSec('search')">
                    <div class="oc-group">
                      <h4 class="oc-group-title">{{ L('Conversation & Tool Permissions', '\u5BF9\u8BDD\u4E0E\u5DE5\u5177\u6743\u9650') }}</h4>
                      <div class="oc-card">
                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">{{ L('Follow-up Behavior', '\u540E\u7EED\u6D88\u606F\u884C\u4E3A') }}</div>
                            <div class="oc-row-desc">{{ L('Behavior when sending during generation', '\u751F\u6210\u4E2D\u53D1\u6D88\u606F\u7684\u5904\u7406\u65B9\u5F0F') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <a-select v-model:value="cfg.followup_mode" style="width: 190px">
                              <a-select-option value="steer">{{ L('Steer Current Turn', '\u5F15\u5BFC\u5F53\u524D\u8F6E\u6B21') }}</a-select-option>
                              <a-select-option value="queue">{{ L('Queue for Next Turn', '\u52A0\u5165\u7B49\u5F85\u961F\u5217') }}</a-select-option>
                            </a-select>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">{{ L('Built-in Browser', '\u5185\u7F6E\u6D4F\u89C8\u5668') }}</div>
                            <div class="oc-row-desc">{{ L('Let AI browse live web pages', '\u5141\u8BB8 AI \u64CD\u63A7\u5171\u4EAB\u6D4F\u89C8\u5668') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <aui-switch v-model:checked="cfg.browser" />
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">{{ L('Shell Terminal', '\u547D\u4EE4\u884C\u7EC8\u7AEF') }}</div>
                            <div class="oc-row-desc">{{ L('Let AI run local shell commands', '\u5141\u8BB8 AI \u6267\u884C\u672C\u5730\u7EC8\u7AEF\u547D\u4EE4') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <aui-switch v-model:checked="cfg.shell" />
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">{{ L('External API Calls', '\u5916\u90E8\u63A5\u53E3\u8C03\u7528') }}</div>
                            <div class="oc-row-desc">{{ L('Let AI invoke registered API connectors', '\u5141\u8BB8 AI \u8C03\u7528\u5DF2\u914D\u7F6E\u7684\u5916\u90E8\u63A5\u53E3') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <aui-switch v-model:checked="cfg.api_call" />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="oc-group">
                      <h4 class="oc-group-title">\u8054\u7F51\u641C\u7D22</h4>
                      <div class="oc-card">
                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">
                              <span>\u542F\u7528\u8054\u7F51\u641C\u7D22</span>
                              <span :class="['oc-stat-badge', webSearchActiveReady && cfg.web_search ? 'ok' : '']">{{ webSearchModeBadge }}</span>
                            </div>
                            <div class="oc-row-desc">{{ L('Live web search during chat', '\u95EE\u7B54\u65F6\u5B9E\u65F6\u8054\u7F51\u68C0\u7D22') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <aui-switch v-model:checked="cfg.web_search" />
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">\u9ED8\u8BA4\u641C\u7D22\u5F15\u64CE</div>
                            <div class="oc-row-desc">{{ L('Default web search provider', '\u9ED8\u8BA4\u8054\u7F51\u68C0\u7D22\u6E20\u9053') }}</div>
                          </div>
                          <div class="oc-row-ctrl oc-ctrl-wide">
                            <a-select v-model:value="cfg.search_provider_id" style="width: 100%"
                                      @change="(val) => { settingsSearchPid = val }">
                              <a-select-option v-for="p in cfg.search_providers" :key="p.id" :value="p.id">
                                {{ p.name }}
                              </a-select-option>
                            </a-select>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">\u5355\u6B21\u641C\u7D22\u6761\u6570</div>
                            <div class="oc-row-desc">{{ L('Max web results per query', '\u6BCF\u6B21\u8FD4\u56DE\u7ED3\u679C\u6761\u6570') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <a-select v-model:value="cfg.web_search_count" style="width: 170px">
                              <a-select-option :value="5">5 \u6761</a-select-option>
                              <a-select-option :value="8">8 \u6761\uFF08\u63A8\u8350\uFF09</a-select-option>
                              <a-select-option :value="12">12 \u6761</a-select-option>
                              <a-select-option :value="20">20 \u6761</a-select-option>
                            </a-select>
                          </div>
                        </div>

                        <template v-if="activeSearchProvider && activeSearchProvider.protocol === 'deepseek'">
                          <div class="oc-row">
                            <div class="oc-row-info">
                              <div class="oc-row-title">DeepSeek \u63A5\u5165\u6A21\u5F0F</div>
                              <div class="oc-row-desc">{{ L('Native search or unified Search API', '\u81EA\u52A8\u5339\u914D\u539F\u751F\u641C\u7D22\u6216 Search API') }}</div>
                            </div>
                            <div class="oc-row-ctrl oc-ctrl-wide">
                              <a-select v-model:value="cfg.web_search_mode" style="width: 100%">
                                <a-select-option value="auto">\u667A\u80FD\u81EA\u52A8\uFF08\u63A8\u8350\uFF09</a-select-option>
                                <a-select-option value="native">\u4EC5\u539F\u751F\u670D\u52A1\u7AEF\u641C\u7D22</a-select-option>
                                <a-select-option value="api">\u7EDF\u4E00 Search API</a-select-option>
                              </a-select>
                            </div>
                          </div>

                          <div class="oc-row">
                            <div class="oc-row-info">
                              <div class="oc-row-title">\u81EA\u52A8\u8BFB\u53D6\u94FE\u63A5</div>
                              <div class="oc-row-desc">{{ L('Fetch URLs mentioned in prompts', '\u81EA\u52A8\u8BFB\u53D6\u63D0\u95EE\u4E2D\u7684\u7F51\u9875\u94FE\u63A5') }}</div>
                            </div>
                            <div class="oc-row-ctrl">
                              <aui-switch v-model:checked="cfg.web_search_read_url" />
                            </div>
                          </div>
                        </template>
                      </div>
                    </div>

                    <div class="oc-group">
                      <div class="oc-group-head">
                        <h4 class="oc-group-title">\u641C\u7D22\u5F15\u64CE\u6E20\u9053</h4>
                        <a-button size="small" type="primary" @click="openAddSearchProvider">\u6DFB\u52A0\u6E20\u9053</a-button>
                      </div>
                      <div class="oc-chip-bar" style="padding:2px 0 4px">
                        <button type="button" v-for="p in cfg.search_providers" :key="p.id"
                                :class="['oc-chip', settingsSearchPid === p.id ? 'on' : '']"
                                @click="selectSearchChannel(p)">
                          <span>{{ p.name }}</span>
                          <span v-if="cfg.search_provider_id === p.id" class="oc-stat-badge ok" style="margin-left:4px;font-size:10px;padding:0 5px">\u9ED8\u8BA4</span>
                        </button>
                      </div>

                      <div class="oc-card" v-if="currentSearchProvider">
                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">
                              <span>{{ currentSearchProvider.name }}</span>
                              <span :class="['oc-stat-badge', isSearchChannelReady(currentSearchProvider) ? 'ok' : '']">
                                {{ isSearchChannelReady(currentSearchProvider) ? (cfg.search_provider_id === currentSearchProvider.id ? '\u6B63\u5728\u4F7F\u7528' : '\u5DF2\u5C31\u7EEA') : '\u672A\u914D\u7F6E' }}
                              </span>
                            </div>
                            <div class="oc-row-desc">{{ searchChannelDesc(currentSearchProvider) }}</div>
                          </div>
                          <div class="oc-row-ctrl" style="display:flex;gap:6px">
                            <a-button v-if="cfg.search_provider_id !== currentSearchProvider.id" size="small"
                                      @click="cfg.search_provider_id = currentSearchProvider.id">\u8BBE\u4E3A\u9ED8\u8BA4</a-button>
                            <a-button size="small" :loading="webSearchTesting"
                                      @click="testWebSearch(currentSearchProvider)">\u6D4B\u8BD5</a-button>
                            <a-button v-if="(cfg.search_providers || []).length > 1" size="small" danger
                                      @click="removeSearchProvider(currentSearchProvider)">\u5220\u9664</a-button>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">\u6E20\u9053\u540D\u79F0</div>
                            <div class="oc-row-desc">\u663E\u793A\u540D\u79F0</div>
                          </div>
                          <div class="oc-row-ctrl oc-ctrl-wide">
                            <a-input v-model:value="currentSearchProvider.name" placeholder="\u8F93\u5165\u6E20\u9053\u540D\u79F0" />
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">\u641C\u7D22\u534F\u8BAE</div>
                            <div class="oc-row-desc">\u9009\u62E9\u63D0\u4F9B\u5546\u63A5\u53E3\u534F\u8BAE</div>
                          </div>
                          <div class="oc-row-ctrl oc-ctrl-wide">
                            <a-select v-model:value="currentSearchProvider.protocol" style="width: 100%"
                                      @change="(val) => onSearchProtocolChange(currentSearchProvider, val)">
                              <a-select-option v-for="o in searchProtocols" :key="o.id" :value="o.id">{{ o.label }}</a-select-option>
                            </a-select>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">Base URL</div>
                            <div class="oc-row-desc">\u63A5\u53E3\u6839\u5730\u5740\uFF0C\u652F\u6301\u53CD\u4EE3\u6216\u81EA\u5EFA</div>
                          </div>
                          <div class="oc-row-ctrl oc-ctrl-wide">
                            <a-input v-model:value="currentSearchProvider.base_url"
                                     :placeholder="searchUrlPlaceholder(currentSearchProvider)" />
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">
                              <span>API Key</span>
                              <span v-if="!searchProtocolRequiresKey(currentSearchProvider.protocol)" class="oc-stat-badge">\u53EF\u9009</span>
                            </div>
                            <div class="oc-row-desc">
                              {{ currentSearchProvider.protocol === 'deepseek'
                                 ? '\u7559\u7A7A\u81EA\u52A8\u590D\u7528 DeepSeek \u6E20\u9053\u5BC6\u94A5'
                                 : (searchProtocolRequiresKey(currentSearchProvider.protocol)
                                    ? '\u6E20\u9053\u8BBF\u95EE\u5BC6\u94A5'
                                    : '\u514D Key \u53EF\u7559\u7A7A') }}
                            </div>
                          </div>
                          <div class="oc-row-ctrl oc-ctrl-wide">
                            <div class="field-with-action" style="width:100%">
                              <a-input-password v-model:value="currentSearchProvider.api_key"
                                :placeholder="currentSearchProvider.api_key_set
                                  ? '\u5DF2\u4FDD\u5B58\u5BC6\u94A5\uFF0C\u7559\u7A7A\u4E0D\u4FEE\u6539'
                                  : (currentSearchProvider.protocol === 'deepseek' && cfg.web_search_deepseek_ready
                                      ? '\u7559\u7A7A\u590D\u7528 DeepSeek \u5BC6\u94A5'
                                      : (searchProtocolRequiresKey(currentSearchProvider.protocol) ? '\u8F93\u5165 API Key' : '\u53EF\u9009\uFF0C\u7559\u7A7A\u76F4\u63A5\u8BBF\u95EE'))"
                                @blur="saveSearchKey(currentSearchProvider)" @pressEnter="saveSearchKey(currentSearchProvider)" />
                              <a-button v-if="currentSearchProvider.api_key_set" danger @click="clearSearchKey(currentSearchProvider)">\u6E05\u9664</a-button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </template>

                  <!-- 7. \u5916\u90E8 API (api) -->
                  <template v-if="showSettingsSec('api')">
                    <div class="oc-group">
                      <div class="oc-group-head">
                        <h4 class="oc-group-title">\u5916\u90E8 API \u8FDE\u63A5\u5668 \xB7 {{ (cfg.api_connectors || []).length }}</h4>
                        <a-button size="small" type="primary" @click="openAddApiConnector">\u6DFB\u52A0\u8FDE\u63A5</a-button>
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
                            <a-form layout="vertical">
                              <div class="form-grid-2">
                                <a-form-item label="\u8FDE\u63A5\u540D\u79F0">
                                  <a-input v-model:value="currentApiConnector.name" placeholder="\u5982 FRED\u3001\u9AD8\u5FB7\u5929\u6C14\u3001\u4F01\u4E1AERP" />
                                </a-form-item>
                                <a-form-item label="API \u534F\u8BAE">
                                  <a-select v-model:value="currentApiConnector.protocol">
                                    <a-select-option v-for="o in apiProtocols" :key="o.id" :value="o.id">{{ o.label }}</a-select-option>
                                  </a-select>
                                </a-form-item>
                              </div>
                              <a-form-item label="Base URL">
                                <div class="field-with-action">
                                  <a-input v-model:value="currentApiConnector.base_url" placeholder="https://api.example.com" />
                                  <a-button :loading="apiDiscovering" @click="discoverIntoConnector(currentApiConnector)">\u89E3\u6790 OpenAPI</a-button>
                                </div>
                              </a-form-item>
                              <div class="form-grid-2">
                                <a-form-item label="\u9274\u6743\u65B9\u5F0F">
                                  <a-select v-model:value="currentApiConnector.auth_type">
                                    <a-select-option v-for="o in apiAuthTypes" :key="o.id" :value="o.id">{{ o.label }}</a-select-option>
                                  </a-select>
                                </a-form-item>
                                <a-form-item v-if="currentApiConnector.auth_type === 'bearer'" label="Authorization \u524D\u7F00">
                                  <a-input v-model:value="currentApiConnector.auth_prefix" placeholder="Bearer" />
                                </a-form-item>
                                <a-form-item v-else-if="currentApiConnector.auth_type === 'header' || currentApiConnector.auth_type === 'hmac_sha256'" label="\u5BC6\u94A5 Header \u540D">
                                  <a-input v-model:value="currentApiConnector.header_name" placeholder="X-Api-Key" />
                                </a-form-item>
                                <a-form-item v-else-if="currentApiConnector.auth_type === 'query'" label="\u5BC6\u94A5 Query \u53C2\u6570\u540D">
                                  <a-input v-model:value="currentApiConnector.query_name" placeholder="api_key" />
                                </a-form-item>
                                <a-form-item v-else-if="currentApiConnector.auth_type === 'oauth2_client_credentials'" label="OAuth2 Token URL">
                                  <a-input v-model:value="currentApiConnector.token_url" placeholder="https://example.com/oauth/token" />
                                </a-form-item>
                              </div>
                              <a-form-item v-if="currentApiConnector.auth_type !== 'none'" :label="apiKeyLabel(currentApiConnector.auth_type)">
                                <div class="field-with-action">
                                  <a-input-password v-model:value="currentApiConnector.api_key"
                                    :placeholder="currentApiConnector.api_key_set ? '\u5DF2\u4FDD\u5B58\uFF0C\u7559\u7A7A\u4FDD\u6301\u4E0D\u53D8' : '\u586B\u5165\u5BC6\u94A5\uFF0C\u8FD0\u884C\u65F6\u81EA\u52A8\u6CE8\u5165'"
                                    @blur="saveApiConnectorKey(currentApiConnector)" @pressEnter="saveApiConnectorKey(currentApiConnector)" />
                                  <a-button v-if="currentApiConnector.api_key_set" danger @click="clearApiConnectorKey(currentApiConnector)">\u6E05\u9664</a-button>
                                </div>
                              </a-form-item>
                              <a-form-item v-if="needsApiSecret(currentApiConnector.auth_type)" :label="apiSecretLabel(currentApiConnector.auth_type)">
                                <div class="field-with-action">
                                  <a-input-password v-model:value="currentApiConnector.api_secret"
                                    :placeholder="currentApiConnector.api_secret_set ? '\u5DF2\u4FDD\u5B58\uFF0C\u7559\u7A7A\u4FDD\u6301\u4E0D\u53D8' : '\u586B\u5165 Secret / \u5BC6\u7801'"
                                    @blur="saveApiConnectorSecret(currentApiConnector)" @pressEnter="saveApiConnectorSecret(currentApiConnector)" />
                                  <a-button v-if="currentApiConnector.api_secret_set" danger @click="clearApiConnectorSecret(currentApiConnector)">\u6E05\u9664</a-button>
                                </div>
                              </a-form-item>
                              <div v-if="currentApiConnector.auth_type === 'hmac_sha256'" class="form-grid-2">
                                <a-form-item label="\u7B7E\u540D\u53C2\u6570 / \u5934\u540D\u79F0">
                                  <a-input v-model:value="currentApiConnector.signature_param" placeholder="signature" />
                                </a-form-item>
                                <a-form-item label="\u7B7E\u540D\u4F4D\u7F6E\u4E0E\u7F16\u7801">
                                  <a-input-group compact>
                                    <a-select v-model:value="currentApiConnector.signature_in" style="width: 50%">
                                      <a-select-option value="query">Query \u53C2\u6570</a-select-option>
                                      <a-select-option value="header">HTTP Header</a-select-option>
                                    </a-select>
                                    <a-select v-model:value="currentApiConnector.signature_encoding" style="width: 50%">
                                      <a-select-option value="hex">Hex</a-select-option>
                                      <a-select-option value="base64">Base64</a-select-option>
                                    </a-select>
                                  </a-input-group>
                                </a-form-item>
                              </div>
                              <div class="form-grid-2">
                                <a-form-item label="\u6570\u636E\u5206\u7C7B">
                                  <a-select v-model:value="currentApiConnector.category">
                                    <a-select-option v-for="o in apiCategories" :key="o.id" :value="o.id">{{ o.label }}</a-select-option>
                                  </a-select>
                                </a-form-item>
                                <a-form-item label="\u8FDE\u63A5\u7B56\u7565">
                                  <div style="display:flex;gap:16px;padding-top:5px">
                                    <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;font-size:13px">
                                      <aui-switch size="small" v-model:checked="currentApiConnector.preferred" />
                                      <span>\u4F18\u5148\u4F7F\u7528</span>
                                    </label>
                                    <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;font-size:13px">
                                      <aui-switch size="small" v-model:checked="currentApiConnector.allow_write" />
                                      <span>\u5141\u8BB8\u5199\u5165</span>
                                    </label>
                                  </div>
                                </a-form-item>
                              </div>
                              <a-form-item label="\u7ED9 AI \u7684\u4F7F\u7528\u8BF4\u660E">
                                <a-textarea v-model:value="currentApiConnector.notes" :auto-size="{ minRows: 3, maxRows: 8 }"
                                  placeholder="\u5199\u660E\u63A5\u53E3\u7528\u9014\u3001\u8DEF\u5F84\u3001\u5FC5\u586B/\u9009\u586B\u53C2\u6570\u53CA\u793A\u4F8B\u3002" />
                              </a-form-item>
                              <a-form-item v-if="currentApiConnector.endpoints && currentApiConnector.endpoints.length" label="\u5DF2\u767B\u8BB0\u7AEF\u70B9">
                                <div class="model-rows">
                                  <div v-for="(ep, ei) in currentApiConnector.endpoints" :key="ei" class="model-row">
                                    <div class="model-row-main">
                                      <b>{{ ep.method }} {{ ep.path }}</b>
                                      <span v-if="ep.summary || ep.params" class="hint">{{ [ep.summary, ep.params ? ('\u53C2\u6570: ' + ep.params) : ''].filter(Boolean).join(' \xB7 ') }}</span>
                                    </div>
                                    <button type="button" class="model-row-del" @click="removeApiEndpoint(currentApiConnector, ei)">\u79FB\u9664</button>
                                  </div>
                                </div>
                              </a-form-item>
                            </a-form>
                            <div class="provider-form-foot">
                              <div class="model-list-actions">
                                <a-button :loading="apiTesting" @click="testApiConnector(currentApiConnector)">\u6D4B\u8BD5\u8FDE\u63A5</a-button>
                                <span v-if="apiTestHint" class="hint">{{ apiTestHint }}</span>
                              </div>
                              <a-button danger @click="removeApiConnector(currentApiConnector)">\u5220\u9664\u8FDE\u63A5</a-button>
                            </div>
                          </div>
                          <div class="provider-form" v-else>
                            <div class="model-empty">
                              <span class="model-empty-ico" v-html="ICO.info"></span>
                              <span>\u6682\u65E0\u8FDE\u63A5\uFF0C\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C+ \u6DFB\u52A0\u8FDE\u63A5\u300D\u5F00\u59CB\u3002</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </template>

                  <!-- 7.5 \u65B0\u95FB\u6D41\u4E0E\u60C5\u62A5\u7EC8\u7AEF (news) -->
                  <template v-if="showSettingsSec('news')">
                    <div class="oc-group">
                      <h4 class="oc-group-title">\u60C5\u62A5\u7EC8\u7AEF\u4E0E\u6293\u53D6\u7B56\u7565</h4>
                      <div class="oc-card">
                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">
                              <span>\u542F\u7528\u60C5\u62A5\u4E0E\u884C\u60C5\u7EC8\u7AEF</span>
                              <span :class="['oc-stat-badge', cfg.news_enabled ? 'ok' : '']">
                                {{ cfg.news_enabled ? '\u5DF2\u542F\u7528' : '\u5DF2\u5173\u95ED' }}
                              </span>
                            </div>
                            <div class="oc-row-desc">{{ L('Show Dashboard and News in sidebar', '\u663E\u793A\u770B\u677F\u4E0E\u65B0\u95FB\u6D41\uFF08\u5173\u95ED\u96F6\u6D88\u8017\uFF09') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <aui-switch v-model:checked="cfg.news_enabled" />
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">\u81EA\u52A8\u7FFB\u8BD1\u4E0E\u5B9E\u4F53\u62BD\u53D6</div>
                            <div class="oc-row-desc">{{ L('Auto-translate, extract entities, and score sentiment', '\u81EA\u52A8\u7FFB\u8BD1\u3001\u62BD\u53D6\u5B9E\u4F53\u4E0E\u8BC4\u4F30\u60C5\u7EEA') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <aui-switch v-model:checked="cfg.news_auto_translate" />
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">\u5B9A\u65F6\u6293\u53D6\u9891\u7387</div>
                            <div class="oc-row-desc">{{ L('Background RSS sync interval', '\u540E\u53F0\u5B9A\u65F6\u589E\u91CF\u540C\u6B65\u95F4\u9694') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <a-select v-model:value="cfg.news_refresh_minutes" style="width: 170px">
                              <a-select-option :value="5">\u6BCF 5 \u5206\u949F</a-select-option>
                              <a-select-option :value="15">\u6BCF 15 \u5206\u949F</a-select-option>
                              <a-select-option :value="30">\u6BCF 30 \u5206\u949F</a-select-option>
                              <a-select-option :value="60">\u6BCF 60 \u5206\u949F</a-select-option>
                              <a-select-option :value="0">\u4EC5\u624B\u52A8\u5237\u65B0</a-select-option>
                            </a-select>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">RSSHub \u7F51\u5173\u5730\u5740</div>
                            <div class="oc-row-desc">{{ L('Gateway for rsshub:// feeds', '\u89E3\u6790 rsshub:// \u8DEF\u7531\u7684\u7F51\u5173\u5730\u5740') }}</div>
                          </div>
                          <div class="oc-row-ctrl oc-ctrl-wide">
                            <a-input v-model:value="cfg.news_rsshub_base" placeholder="https://rsshub.app" />
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">\u7D22\u5F15\u7EF4\u62A4\uFF08\u4E91\u7AEF\u5411\u91CF + \u672C\u5730\u6DF7\u5408\u68C0\u7D22\uFF09</div>
                            <div class="oc-row-desc">\u4EE3\u8868\u7A3F {{ newsStatus.items_total || 0 }} \u6761 \xB7 \u5DF2\u53BB\u91CD\u6298\u53E0 {{ newsStatus.dedup_saved || 0 }} \u6761 \xB7 \u5411\u91CF\u7D22\u5F15 {{ (newsStatus.engine && newsStatus.engine.vec_docs) || 0 }} \u6761</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <a-button size="small" :loading="newsReindexing" @click="reindexNewsAll">\u91CD\u5EFA\u7D22\u5F15</a-button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="oc-group">
                      <h4 class="oc-group-title">\u884C\u60C5\u6570\u636E\u6E90\u4E0E\u4EE3\u7406</h4>
                      <div class="oc-card">
                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">\u884C\u60C5\u4E3B\u6E90</div>
                          </div>
                          <div class="oc-row-ctrl oc-ctrl-wide">
                            <a-select v-model:value="cfg.market_source_mode" style="width: 100%">
                              <a-select-option value="auto">\u5168\u7403 Yahoo + A \u80A1 Tushare</a-select-option>
                              <a-select-option value="yfinance">Yahoo \u4F18\u5148</a-select-option>
                              <a-select-option value="tushare">Tushare \u4F18\u5148</a-select-option>
                            </a-select>
                          </div>
                        </div>
                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">
                              <span>\u884C\u60C5\u4EE3\u7406\u5730\u5740</span>
                              <span v-if="cfg.detected_system_proxy" class="oc-stat-badge ok">{{ cfg.detected_system_proxy }}</span>
                            </div>
                          </div>
                          <div class="oc-row-ctrl oc-ctrl-wide">
                            <div class="field-with-action" style="width:100%">
                              <a-input v-model:value="cfg.market_proxy"
                                       :placeholder="cfg.detected_system_proxy ? ('\u81EA\u52A8: ' + cfg.detected_system_proxy) : '\u7559\u7A7A\u81EA\u52A8\u4F7F\u7528\u7CFB\u7EDF\u4EE3\u7406'" />
                              <button type="button" :class="['ft-icon-btn', mktProxyTesting ? 'on' : '']"
                                      style="width:32px;height:32px" title="\u6D4B\u8BD5\u8FDE\u901A\u6027" aria-label="\u6D4B\u8BD5\u884C\u60C5\u4EE3\u7406\u8FDE\u901A\u6027"
                                      @click="testMarketProxy()" v-html="ICO.shortcut"></button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="oc-group">
                      <h4 class="oc-group-title">\u540E\u53F0\u7FFB\u8BD1\u4E0E\u5B9E\u4F53\u62BD\u53D6\u6A21\u578B</h4>
                      <div class="oc-card">
                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">\u4E13\u7528\u5904\u7406\u6A21\u578B</div>
                            <div class="oc-row-desc">{{ L('Lightweight model for news batch processing (blank = primary)', '\u540E\u53F0\u7FFB\u8BD1\u4E0E\u5B9E\u4F53\u62BD\u53D6\u4E13\u7528\u6A21\u578B\uFF08\u7559\u7A7A\u8DDF\u968F\u4E3B\u6A21\u578B\uFF09') }}</div>
                          </div>
                          <div class="oc-row-ctrl oc-ctrl-wide">
                            <a-select :value="newsModelSelectVal" style="width:100%" show-search @change="onNewsModelPick">
                              <a-select-option value="">\u8DDF\u968F\u4E3B\u5BF9\u8BDD\u6A21\u578B</a-select-option>
                              <a-select-opt-group v-for="g in groupedModels" :key="'nm-' + g.id" :label="g.name">
                                <a-select-option v-for="m in g.models" :key="g.id + '::' + m.id" :value="g.id + '::' + m.id">
                                  {{ m.label }}
                                </a-select-option>
                              </a-select-opt-group>
                            </a-select>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="oc-group">
                      <div class="oc-group-head">
                        <h4 class="oc-group-title">RSS \u8BA2\u9605\u6E90 \xB7 {{ newsFeeds.length }}</h4>
                        <div style="display:flex;gap:6px;flex-wrap:wrap">
                          <a-button size="small" @click="importPresetFeeds()">\u5BFC\u5165\u9884\u8BBE\u6E90</a-button>
                          <a-button size="small" @click="triggerOpmlImport">\u5BFC\u5165 OPML</a-button>
                          <a-button size="small" @click="exportOpml">\u5BFC\u51FA OPML</a-button>
                          <a-button size="small" type="primary" :loading="newsFetching" @click="fetchNewsNow()">\u7ACB\u5373\u6293\u53D6</a-button>
                          <input ref="opmlInput" type="file" accept=".opml,.xml" style="display:none" @change="onOpmlFilePicked" />
                        </div>
                      </div>
                      <div class="oc-card oc-card-pad" style="display:flex;flex-direction:column;gap:12px">
                        <div style="display:grid;grid-template-columns:1.1fr 1.8fr 110px 95px auto;gap:8px;align-items:center">
                          <a-input v-model:value="newFeedForm.name" placeholder="\u6E90\u540D\u79F0" />
                          <a-input v-model:value="newFeedForm.url" placeholder="RSS / Atom URL \u6216 rsshub://..." @pressEnter="saveNewFeed" />
                          <a-input v-model:value="newFeedForm.category" placeholder="\u5206\u7C7B" />
                          <a-select v-model:value="newFeedForm.lang">
                            <a-select-option value="auto">\u81EA\u52A8</a-select-option>
                            <a-select-option value="zh">\u4E2D\u6587</a-select-option>
                            <a-select-option value="en">\u82F1\u6587</a-select-option>
                            <a-select-option value="ru">\u4FC4\u6587</a-select-option>
                            <a-select-option value="ja">\u65E5\u6587</a-select-option>
                          </a-select>
                          <a-button type="primary" @click="saveNewFeed">\u6DFB\u52A0</a-button>
                        </div>

                        <o2-empty v-if="!newsFeeds.length" description="\u6682\u65E0\u8BA2\u9605\u6E90" />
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
                                <span v-if="fd.last_error" style="color:var(--down)"> \xB7 {{ fd.last_error }}</span>
                              </div>
                            </div>
                            <div style="display:flex;align-items:center;gap:8px;flex:none">
                              <aui-switch size="small" :checked="!!fd.enabled" @change="(v) => toggleFeedEnabled(fd, v)" />
                              <a-button size="small" @click="fetchNewsNow(fd.id)">\u6293\u53D6</a-button>
                              <a-button size="small" danger @click="deleteNewsFeed(fd)">\u5220\u9664</a-button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="oc-group">
                      <div class="oc-group-head">
                        <h4 class="oc-group-title">\u4E13\u6709\u672F\u8BED\u8868</h4>
                        <a-button size="small" @click="loadDefaultGlossary">\u52A0\u8F7D\u9884\u8BBE\u672F\u8BED</a-button>
                      </div>
                      <div class="oc-card oc-card-pad" style="display:flex;flex-direction:column;gap:10px">
                        <div style="display:grid;grid-template-columns:1fr 1fr 1fr auto;gap:8px">
                          <a-input v-model:value="newGlossaryForm.term" placeholder="\u5916\u6587\u539F\u6587" />
                          <a-input v-model:value="newGlossaryForm.zh" placeholder="\u6807\u51C6\u4E2D\u6587\u8BD1\u540D" />
                          <a-input v-model:value="newGlossaryForm.note" placeholder="\u5907\u6CE8" @pressEnter="addGlossaryTerm" />
                          <a-button type="primary" @click="addGlossaryTerm">\u6DFB\u52A0</a-button>
                        </div>
                        <div v-if="(cfg.news_glossary || []).length" style="display:flex;flex-wrap:wrap;gap:6px">
                          <a-tag v-for="(g, gi) in cfg.news_glossary" :key="gi" closable @close="removeGlossaryTerm(gi)">
                            {{ g.term }} \u2192 {{ g.zh }}
                          </a-tag>
                        </div>
                        <div v-else class="hint">\u672A\u8BBE\u7F6E\u81EA\u5B9A\u4E49\u672F\u8BED\u65F6\u5C06\u81EA\u52A8\u91C7\u7528\u5185\u7F6E\u8D22\u7ECF\u4E0E\u822A\u8FD0\u672F\u8BED\u8868\u3002</div>
                      </div>
                    </div>
                  </template>

                  <!-- 8. \u6587\u6863\u4E0E\u8BC6\u522B (ocr / index) -->
                  <template v-if="showSettingsSec('ocr')">
                    <div class="oc-group">
                      <h4 class="oc-group-title">\u7248\u9762\u4E0E\u6587\u5B57\u8BC6\u522B</h4>
                      <div class="oc-card">
                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">
                              <span>PaddleOCR-VL Token</span>
                              <span :class="['oc-stat-badge', cfg.paddle_token_set ? 'ok' : '']">
                                {{ cfg.paddle_token_set ? '\u5DF2\u914D\u7F6E' : '\u672A\u914D\u7F6E' }}
                              </span>
                            </div>
                            <div class="oc-row-desc">
                              {{ L('OCR for scanned PDFs and tables', '\u8BC6\u522B\u626B\u63CF\u4EF6 PDF \u4E0E\u56FE\u7247\u8868\u683C') }}
                            </div>
                          </div>
                          <div class="oc-row-ctrl oc-ctrl-wide">
                            <div class="field-with-action" style="width:100%">
                              <a-input-password v-model:value="cfg.paddle_token"
                                :placeholder="cfg.paddle_token_set ? '\u5DF2\u4FDD\u5B58\uFF0C\u7559\u7A7A\u5219\u4E0D\u4FEE\u6539' : '\u586B\u5165 Token \u540E\u6309\u56DE\u8F66\u4FDD\u5B58'"
                                @blur="savePaddle" @pressEnter="savePaddle" />
                              <a-button v-if="cfg.paddle_token_set" danger @click="clearPaddle">\u6E05\u9664</a-button>
                            </div>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">PDF \u89E3\u6790\u7B56\u7565</div>
                            <div class="oc-row-desc">{{ L('Parse text PDFs locally; OCR scans in cloud', '\u6587\u672C PDF \u672C\u5730\u89E3\u6790\uFF0C\u626B\u63CF\u4EF6\u8D70\u4E91\u7AEF') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <a-select v-model:value="cfg.pdf_ocr_mode" style="width: 190px">
                              <a-select-option value="smart">\u667A\u80FD\u52A0\u901F</a-select-option>
                              <a-select-option value="always">\u5168\u91CF\u4E91\u7AEF\u8BC6\u522B</a-select-option>
                            </a-select>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="oc-group">
                      <h4 class="oc-group-title">{{ L('Batch Import', '\u6279\u91CF\u5BFC\u5165') }}</h4>
                      <div class="oc-card">
                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">{{ L('Concurrency', '\u5E76\u53D1\u901A\u9053\u6570') }}</div>
                            <div class="oc-row-desc">{{ L('Parallel workers for bulk import', '\u6279\u91CF\u5BFC\u5165\u5E76\u884C\u4EFB\u52A1\u6570') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <a-select v-model:value="cfg.batch_concurrency" style="width: 170px">
                              <a-select-option :value="1">{{ L('1 Worker', '1 \u8DEF') }}</a-select-option>
                              <a-select-option :value="2">{{ L('2 Workers', '2 \u8DEF') }}</a-select-option>
                              <a-select-option :value="3">{{ L('3 Workers', '3 \u8DEF') }}</a-select-option>
                              <a-select-option :value="4">{{ L('4 Workers', '4 \u8DEF') }}</a-select-option>
                              <a-select-option :value="6">{{ L('6 Workers', '6 \u8DEF') }}</a-select-option>
                            </a-select>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">{{ L('Fast Metadata Extraction', '\u5FEB\u901F\u5143\u6570\u636E\u8BC6\u522B') }}</div>
                            <div class="oc-row-desc">{{ L('Local rule-based extraction without LLM calls', '\u672C\u5730\u89C4\u5219\u63D0\u53D6\u5143\u6570\u636E\uFF0C\u8DF3\u8FC7\u6A21\u578B\u8C03\u7528') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <aui-switch v-model:checked="cfg.batch_fast_meta" />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="oc-group">
                      <h4 class="oc-group-title">\u6587\u4EF6\u6E90\u76EE\u5F55\u4E0E\u7D22\u5F15</h4>
                      <div class="oc-card">
                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">\u6587\u4EF6\u6E90\u6587\u4EF6\u5939</div>
                            <div class="oc-row-desc">{{ L('Root directory for library documents', '\u672C\u5730\u6587\u6863\u5E93\u5B58\u50A8\u6839\u76EE\u5F55') }}</div>
                          </div>
                          <div class="oc-row-ctrl oc-ctrl-wide">
                            <div class="field-with-action" style="width:100%">
                              <a-input v-model:value="cfg.src_root" />
                              <a-button @click="openCacheDir('src_root')">\u6253\u5F00\u76EE\u5F55</a-button>
                            </div>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">\u5168\u5E93\u7D22\u5F15\u72B6\u6001</div>
                            <div class="oc-row-desc">\u5DF2\u7D22\u5F15 {{ stats.docs }} \u4EFD\u6587\u4EF6 \xB7 {{ stats.chunks }} \u4E2A\u5207\u7247{{ stats.built_at ? (' \xB7 \u4E0A\u6B21\u6784\u5EFA: ' + stats.built_at) : '' }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <a-button :loading="stats.rebuilding" @click="rebuild">\u91CD\u5EFA\u7D22\u5F15</a-button>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">\u6E05\u7A7A\u77E5\u8BC6\u5E93\u8BB0\u5F55</div>
                            <div class="oc-row-desc">\u4EC5\u6E05\u7A7A\u672C\u8F6F\u4EF6\u5185\u7684\u9879\u76EE\u4E0E\u5207\u7247\u7D22\u5F15\uFF0C\u4E0D\u5220\u9664\u78C1\u76D8\u4E2D\u7684\u539F\u59CB\u6587\u4EF6</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <a-button danger :disabled="!stats.docs && !(facets.projects || []).length" @click="confirmClearKnowledgeBase">\u6E05\u7A7A\u77E5\u8BC6\u5E93</a-button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </template>

                  <!-- 9. \u6D4F\u89C8\u5668\u4E0E\u5B58\u50A8 (storage) -->
                  <template v-if="showSettingsSec('storage')">
                    <div class="oc-group">
                      <h4 class="oc-group-title">\u6D4F\u89C8\u5668\u4E0B\u8F7D</h4>
                      <div class="oc-card">
                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">\u4E0B\u8F7D\u5B58\u653E\u4F4D\u7F6E</div>
                            <div class="oc-row-desc">{{ L('Where browser downloads are saved', '\u5185\u7F6E\u6D4F\u89C8\u5668\u4E0B\u8F7D\u5B58\u653E\u4F4D\u7F6E') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <a-select v-model:value="cfg.browser_download_mode" style="width: 190px">
                              <a-select-option value="sandbox">\u72EC\u7ACB\u6C99\u7BB1\u76EE\u5F55</a-select-option>
                              <a-select-option value="system">\u7CFB\u7EDF\u4E0B\u8F7D\u6587\u4EF6\u5939</a-select-option>
                            </a-select>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">\u5F53\u524D\u4E0B\u8F7D\u8DEF\u5F84</div>
                            <div class="oc-row-desc">{{ cacheReport.active_download_dir || '\u52A0\u8F7D\u4E2D\u2026' }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <a-button size="small" @click="openCacheDir('downloads')">\u6253\u5F00\u76EE\u5F55</a-button>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">\u81EA\u52A8\u6E05\u7406\u8FC7\u671F\u4E34\u65F6\u6587\u4EF6</div>
                            <div class="oc-row-desc">{{ L('Remove stale temp files (>12h) on launch', '\u542F\u52A8\u65F6\u81EA\u52A8\u6E05\u7406\u8D85 12h \u4E34\u65F6\u6587\u4EF6') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <aui-switch v-model:checked="cfg.auto_clean_temp" />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="oc-group">
                      <div class="oc-group-head">
                        <h4 class="oc-group-title">\u7F13\u5B58\u4E0E\u7A7A\u95F4</h4>
                        <a-button size="small" @click="loadCacheStatus">\u5237\u65B0</a-button>
                      </div>
                      <div class="oc-card">
                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">
                              <span>\u4E0A\u4F20\u6682\u5B58\u4E0E\u4E34\u65F6\u6587\u4EF6</span>
                              <span class="oc-stat-badge">{{ formatBytes(cacheReport.temp_logs.bytes) }} \xB7 {{ cacheReport.temp_logs.files }} \u9879</span>
                            </div>
                            <div class="oc-row-desc">{{ L('Staged uploads, screenshots, and logs', '\u672A\u5165\u5E93\u6682\u5B58\u3001\u4E34\u65F6\u622A\u56FE\u4E0E\u65E5\u5FD7') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <a-button size="small" :loading="cacheClearing === 'temp'"
                                      :disabled="!cacheReport.temp_logs.files"
                                      @click="clearCacheTarget('temp', '\u4E0A\u4F20\u6682\u5B58\u4E0E\u4E34\u65F6\u6587\u4EF6')">\u6E05\u7406</a-button>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">
                              <span>\u6C99\u7BB1\u4E0B\u8F7D\u6587\u4EF6</span>
                              <span class="oc-stat-badge">{{ formatBytes(cacheReport.downloads.bytes) }} \xB7 {{ cacheReport.downloads.files }} \u9879</span>
                            </div>
                            <div class="oc-row-desc">{{ L('Files in isolated download sandbox', '\u6C99\u7BB1\u76EE\u5F55\u4E2D\u7684\u6D4F\u89C8\u5668\u4E0B\u8F7D\u6587\u4EF6') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <a-button size="small" :loading="cacheClearing === 'downloads'"
                                      :disabled="!cacheReport.downloads.files"
                                      @click="clearCacheTarget('downloads', '\u6C99\u7BB1\u4E0B\u8F7D\u6587\u4EF6')">\u6E05\u7A7A</a-button>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">
                              <span>\u6D4F\u89C8\u5668\u7F51\u9875\u7F13\u5B58</span>
                              <span class="oc-stat-badge">{{ formatBytes(cacheReport.browser_cache.bytes) }}</span>
                            </div>
                            <div class="oc-row-desc">{{ L('Static web cache (keeps logins intact)', '\u7F51\u9875\u9759\u6001\u7F13\u5B58\uFF08\u4E0D\u5F71\u54CD\u767B\u5F55\u6001\uFF09') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <a-button size="small" :loading="cacheClearing === 'browser_cache'"
                                      @click="clearCacheTarget('browser_cache', '\u6D4F\u89C8\u5668\u7F51\u9875\u7F13\u5B58')">\u6E05\u7406</a-button>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">
                              <span>OCR \u7248\u9762\u8BC6\u522B\u7F13\u5B58</span>
                              <span class="oc-stat-badge">{{ formatBytes(cacheReport.ocr_cache.bytes) }} \xB7 {{ cacheReport.ocr_cache.files }} \u9879</span>
                            </div>
                            <div class="oc-row-desc">{{ L('Cached OCR layouts for faster re-indexing', '\u626B\u63CF\u4EF6\u8BC6\u522B\u7F13\u5B58\uFF08\u91CD\u7D22\u5F15\u53EF\u590D\u7528\uFF09') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <a-button size="small" :loading="cacheClearing === 'ocr_cache'"
                                      :disabled="!cacheReport.ocr_cache.files"
                                      @click="clearCacheTarget('ocr_cache', 'OCR \u7F13\u5B58')">\u6E05\u7A7A</a-button>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">\u91CD\u7F6E\u6D4F\u89C8\u5668\u767B\u5F55\u72B6\u6001</div>
                            <div class="oc-row-desc">{{ L('Clear all browser cookies and sessions', '\u6E05\u9664\u6240\u6709\u7F51\u7AD9 Cookie \u4E0E\u767B\u5F55\u6001') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <a-button size="small" danger :loading="cacheClearing === 'browser_cookies'"
                                      @click="clearCacheTarget('browser_cookies', '\u6240\u6709\u7F51\u7AD9\u767B\u5F55\u72B6\u6001', true)">\u91CD\u7F6E</a-button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="oc-group">
                      <h4 class="oc-group-title">\u7CFB\u7EDF\u4E0E\u6570\u636E\u5E93</h4>
                      <div class="oc-card">
                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">O2 \u667A\u80FD\u5206\u6790\u4E0E\u77E5\u8BC6\u5DE5\u4F5C\u53F0</div>
                            <div class="oc-row-desc">{{ L('Local AI research terminal, markets, news & library', '\u672C\u5730\u591A\u6A21\u6001\u6587\u6863\u5E93\u3001\u884C\u60C5\u770B\u677F\u3001\u5FEB\u8BAF\u4E0E\u534F\u540C\u6D4F\u89C8\u5668') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <span class="oc-stat-badge ok">v{{ updateState.current_version || cfg.app_version || '0.1.0' }}</span>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">
                              <span>\u672C\u5730\u77E5\u8BC6\u5E93\u6570\u636E\u5E93</span>
                              <span class="oc-stat-badge">{{ formatBytes(cacheReport.database.bytes) }}</span>
                            </div>
                            <div class="oc-row-desc">{{ cfg.db_path || cacheReport.database.path || 'data/o2.sqlite' }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <a-button size="small" @click="openCacheDir('data')">\u6253\u5F00\u76EE\u5F55</a-button>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">\u6D4F\u89C8\u5668\u6570\u636E\u76EE\u5F55</div>
                            <div class="oc-row-desc">{{ cacheReport.browser_cache.path || '%LOCALAPPDATA%\\O2\\browser-profile' }} \xB7 {{ formatBytes(cacheReport.browser_cache.profile_bytes) }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <span class="oc-stat-badge">\u6301\u4E45\u5316</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </template>

                  <!-- 10. \u5173\u4E8E (about) -->
                  <template v-if="showSettingsSec('about')">
                    <div class="oc-group">
                      <h4 class="oc-group-title">{{ L('Software Update', '\u7248\u672C\u4E0E\u5728\u7EBF\u66F4\u65B0') }}</h4>
                      <div class="oc-card">
                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">
                              <span>{{ L('O2 Current Version', 'O2 \u5F53\u524D\u7248\u672C') }}</span>
                              <span class="oc-stat-badge ok">v{{ updateState.current_version || cfg.app_version || '0.1.0' }}</span>
                              <span v-if="updateModeLabel" class="oc-stat-badge">{{ updateModeLabel }}</span>
                              <span v-if="updateState.stage === 'up_to_date'" class="oc-stat-badge ok">{{ L('Up to date', '\u5DF2\u662F\u6700\u65B0') }}</span>
                              <span v-else-if="updateState.has_update && updateState.stage === 'available'" class="oc-stat-badge warn">{{ L('Update available', '\u6709\u53EF\u7528\u66F4\u65B0') }}</span>
                            </div>
                            <div class="oc-row-desc">
                              <span>{{ L('O2 Financial Research & Workspace Terminal', 'O2 \u91D1\u878D\u7814\u62A5\u4E0E\u667A\u80FD\u5DE5\u4F5C\u53F0') }}</span>
                              <span v-if="updateCheckedTimeText"> \xB7 {{ L('Last checked', '\u4E0A\u6B21\u68C0\u67E5') }}: {{ updateCheckedTimeText }}</span>
                            </div>
                          </div>
                          <div class="oc-row-ctrl">
                            <a-button v-if="updateState.has_update && updateState.can_direct_update && updateState.stage === 'available'"
                                      type="primary" size="small" :disabled="updateBusy" @click="applyAppUpdate">
                              {{ L('Update & Restart', '\u7ACB\u5373\u66F4\u65B0') }}
                            </a-button>
                            <a-button size="small" :loading="updateChecking" :disabled="updateBusy && !updateChecking"
                                      @click="checkForUpdates(false)">
                              {{ L('Check for Updates', '\u68C0\u67E5\u66F4\u65B0') }}
                            </a-button>
                          </div>
                        </div>

                        <!-- Update Progress / Available / Error Panel -->
                        <div v-if="updateState.has_update || ['downloading','verifying','installing','restarting','error'].includes(updateState.stage)"
                             class="oc-row oc-row-stack">
                          <!-- Active downloading / installing / restarting progress -->
                          <div v-if="['downloading','verifying','installing','restarting'].includes(updateState.stage)" class="oc-update-panel is-active">
                            <div class="oc-update-head">
                              <div class="oc-update-title">{{ updateState.stage_message || L('Updating\u2026', '\u6B63\u5728\u66F4\u65B0\u2026') }}</div>
                              <div class="oc-update-meta">
                                <span v-if="updateState.stage === 'downloading' && updateState.total_bytes > 0">
                                  {{ formatBytes(updateState.downloaded_bytes) }} / {{ formatBytes(updateState.total_bytes) }}
                                  ({{ Math.round(updateState.percent || 0) }}%)
                                  <template v-if="updateState.speed_bps > 0"> \xB7 {{ formatBytes(updateState.speed_bps) }}/s</template>
                                </span>
                                <a-button v-if="updateState.can_cancel" size="small" @click="cancelAppUpdate">
                                  {{ L('Cancel', '\u53D6\u6D88') }}
                                </a-button>
                              </div>
                            </div>
                            <div class="oc-update-track">
                              <div :class="['oc-update-bar', (updateState.stage !== 'downloading' || !updateState.total_bytes) ? 'is-indeterminate' : '']"
                                   :style="updateState.stage === 'downloading' && updateState.total_bytes > 0 ? { width: Math.max(2, Math.min(100, updateState.percent || 0)) + '%' } : {}"></div>
                            </div>
                            <div v-if="updateState.stage === 'restarting'" class="oc-row-desc" style="margin-top:6px">
                              {{ L('O2 will close and relaunch automatically once the update finishes.', '\u66F4\u65B0\u5B8C\u6210\u540E O2 \u5C06\u81EA\u52A8\u5173\u95ED\u5E76\u91CD\u65B0\u542F\u52A8\uFF0C\u8BF7\u7A0D\u5019\u2026') }}
                            </div>
                          </div>

                          <!-- Update available summary -->
                          <div v-else-if="updateState.has_update" class="oc-update-panel">
                            <div class="oc-update-head">
                              <div class="oc-update-title">
                                <template v-if="updateState.commits_behind > 0">
                                  {{ L('New commits available', '\u53D1\u73B0\u65B0\u7248\u672C\u63D0\u4EA4') }}
                                  <span class="oc-stat-badge warn">+{{ updateState.commits_behind }}</span>
                                  <span v-if="updateState.git_remote_commit" class="oc-stat-badge ft-mono">{{ updateState.git_remote_commit }}</span>
                                </template>
                                <template v-else>
                                  {{ updateState.release_name || ('v' + updateState.latest_version) }}
                                  <span v-if="updateState.asset_size > 0" class="oc-stat-badge">{{ formatBytes(updateState.asset_size) }}</span>
                                </template>
                              </div>
                              <div class="oc-update-meta">
                                <a-button v-if="updateState.can_direct_update" type="primary" size="small" @click="applyAppUpdate">
                                  {{ L('Update & Restart Now', '\u7ACB\u5373\u66F4\u65B0\u5E76\u91CD\u542F') }}
                                </a-button>
                                <a-button size="small" @click="openExternalUrl(updateState.release_url || updateState.repo_url)">
                                  {{ L('View on GitHub', '\u67E5\u770B\u53D1\u5E03\u9875') }}
                                </a-button>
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
                              {{ L('Local tracked changes detected; they will be auto-stashed and restored during update:', '\u68C0\u6D4B\u5230\u672C\u5730\u5DF2\u4FEE\u6539\u6587\u4EF6\uFF0C\u66F4\u65B0\u65F6\u5C06\u81EA\u52A8 git stash \u6682\u5B58\u5E76\u6062\u590D\uFF1A') }}
                              <span class="ft-mono">{{ updateState.dirty_files.slice(0, 5).join(', ') }}<template v-if="updateState.dirty_files.length > 5"> \u2026</template></span>
                            </div>
                          </div>

                          <!-- Error box -->
                          <div v-else-if="updateState.stage === 'error'" class="oc-update-panel is-error">
                            <div class="oc-update-head">
                              <div class="oc-update-title">{{ L('Update check failed', '\u66F4\u65B0\u68C0\u67E5\u5931\u8D25') }}</div>
                              <div class="oc-update-meta">
                                <a-button size="small" @click="checkForUpdates(false)">{{ L('Retry', '\u91CD\u8BD5') }}</a-button>
                              </div>
                            </div>
                            <div class="oc-row-desc" style="word-break:break-word">{{ updateState.error }}</div>
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">{{ L('Auto-Check on Launch', '\u542F\u52A8\u65F6\u81EA\u52A8\u68C0\u67E5\u66F4\u65B0') }}</div>
                            <div class="oc-row-desc">{{ L('Silently check for new releases in the background after startup', '\u5E94\u7528\u542F\u52A8\u540E\u5728\u540E\u53F0\u9759\u9ED8\u68C0\u67E5\u662F\u5426\u6709\u65B0\u7248\u672C') }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <aui-switch v-model:checked="cfg.auto_check_updates" />
                          </div>
                        </div>

                        <div class="oc-row">
                          <div class="oc-row-info">
                            <div class="oc-row-title">{{ L('GitHub Repository', '\u5F00\u6E90\u4ED3\u5E93') }}</div>
                            <div class="oc-row-desc ft-mono">{{ updateState.repo_url }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <a-button size="small" @click="openExternalUrl(updateState.repo_url)">{{ L('Open', '\u6253\u5F00') }}</a-button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="oc-group">
                      <h4 class="oc-group-title">{{ L('Local Paths', '\u672C\u5730\u8FD0\u884C\u8DEF\u5F84') }}</h4>
                      <div class="oc-card">
                        <div class="oc-row" v-if="cacheReport.database && cacheReport.database.path">
                          <div class="oc-row-info">
                            <div class="oc-row-title">{{ L('Local Database', '\u672C\u5730\u6570\u636E\u5E93') }}</div>
                            <div class="oc-row-desc ft-mono" style="word-break:break-all">{{ cacheReport.database.path }}</div>
                          </div>
                          <div class="oc-row-ctrl">
                            <span class="oc-stat-badge">{{ formatBytes(cacheReport.database.bytes) }}</span>
                            <a-button size="small" @click="openCacheDir('data')">{{ L('Open Folder', '\u6253\u5F00\u76EE\u5F55') }}</a-button>
                          </div>
                        </div>
                        <div class="oc-row" v-if="cacheReport.browser_cache && cacheReport.browser_cache.path">
                          <div class="oc-row-info">
                            <div class="oc-row-title">{{ L('Browser Profile', '\u6D4F\u89C8\u5668\u914D\u7F6E\u76EE\u5F55') }}</div>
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

  <aui-dialog v-model:open="addProvider.open" title="\u6DFB\u52A0\u6E20\u9053" ok-text="\u6DFB\u52A0"
           wrapClassName="provider-modal"
           :ok-button-props="{ disabled: addProvider.kind === 'custom' && !(addProvider.name || '').trim() }"
           @ok="confirmAddProvider">
    <a-form layout="vertical">
      <a-form-item label="\u7C7B\u578B">
        <a-radio-group v-model:value="addProvider.kind">
          <a-radio-button value="deepseek">DeepSeek</a-radio-button>
          <a-radio-button value="opencode-go">OpenCode Go</a-radio-button>
          <a-radio-button value="custom">\u81EA\u5B9A\u4E49</a-radio-button>
        </a-radio-group>
      </a-form-item>
      <template v-if="addProvider.kind === 'custom'">
        <a-form-item label="\u540D\u79F0">
          <a-input v-model:value="addProvider.name" size="large" placeholder="\u516C\u53F8\u4E2D\u8F6C" />
        </a-form-item>
        <a-form-item label="API \u683C\u5F0F">
          <a-select v-model:value="addProvider.protocol" size="large">
            <a-select-option v-for="o in protocols" :key="o.id" :value="o.id">{{ o.label }}</a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item label="Base URL">
          <a-input v-model:value="addProvider.base_url" size="large"
                   :placeholder="urlPlaceholder({ protocol: addProvider.protocol })" />
        </a-form-item>
      </template>
      <a-form-item label="API Key">
        <a-input-password v-model:value="addProvider.api_key" size="large" placeholder="\u8F93\u5165 API Key" />
      </a-form-item>
    </a-form>
  </aui-dialog>

  <aui-dialog v-model:open="addEmbedProvider.open" title="\u6DFB\u52A0 Embedding \u6E20\u9053" ok-text="\u6DFB\u52A0"
           wrapClassName="provider-modal"
           :ok-button-props="{ disabled: addEmbedProvider.kind === 'custom' && !(addEmbedProvider.name || '').trim() }"
           @ok="confirmAddEmbedProvider">
    <a-form layout="vertical">
      <a-form-item label="\u7C7B\u578B">
        <a-radio-group v-model:value="addEmbedProvider.kind">
          <a-radio-button value="qwen">\u5343\u95EE AI</a-radio-button>
          <a-radio-button value="siliconflow">\u7845\u57FA\u6D41\u52A8</a-radio-button>
          <a-radio-button value="openrouter">OpenRouter</a-radio-button>
          <a-radio-button value="custom">\u81EA\u5B9A\u4E49</a-radio-button>
        </a-radio-group>
      </a-form-item>
      <template v-if="addEmbedProvider.kind === 'custom'">
        <a-form-item label="\u540D\u79F0">
          <a-input v-model:value="addEmbedProvider.name" size="large" placeholder="\u516C\u53F8\u4E2D\u8F6C" />
        </a-form-item>
        <a-form-item label="API \u683C\u5F0F">
          <a-select v-model:value="addEmbedProvider.protocol" size="large">
            <a-select-option v-for="o in embedProtocols" :key="o.id" :value="o.id">{{ o.label }}</a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item label="Base URL">
          <a-input v-model:value="addEmbedProvider.base_url" size="large"
                   :placeholder="embedUrlPlaceholder({ protocol: addEmbedProvider.protocol })" />
        </a-form-item>
      </template>
      <a-form-item label="API Key">
        <a-input-password v-model:value="addEmbedProvider.api_key" size="large" placeholder="\u8F93\u5165 API Key" />
      </a-form-item>
    </a-form>
  </aui-dialog>

  <aui-dialog v-model:open="addSearchProvider.open" title="\u6DFB\u52A0\u641C\u7D22\u5F15\u64CE\u6E20\u9053" ok-text="\u6DFB\u52A0"
           wrapClassName="provider-modal"
           :ok-button-props="{ disabled: addSearchProvider.kind === 'custom' && !(addSearchProvider.name || '').trim() }"
           @ok="confirmAddSearchProvider">
    <a-form layout="vertical">
      <a-form-item label="\u9884\u8BBE\u670D\u52A1\u5546">
        <a-select v-model:value="addSearchProvider.kind" size="large" @change="onAddSearchKindChange">
          <a-select-option v-for="p in searchPresets" :key="p.id" :value="p.id">
            {{ p.name }}
          </a-select-option>
          <a-select-option value="custom">\u81EA\u5B9A\u4E49\u6E20\u9053</a-select-option>
        </a-select>
      </a-form-item>
      <template v-if="addSearchProvider.kind === 'custom'">
        <a-form-item label="\u540D\u79F0">
          <a-input v-model:value="addSearchProvider.name" size="large" placeholder="\u5982\uFF1A\u5185\u7F51 SearXNG / \u535A\u67E5\u4E2D\u8F6C" />
        </a-form-item>
        <a-form-item label="\u641C\u7D22\u534F\u8BAE">
          <a-select v-model:value="addSearchProvider.protocol" size="large">
            <a-select-option v-for="o in searchProtocols" :key="o.id" :value="o.id">{{ o.label }}</a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item label="Base URL">
          <a-input v-model:value="addSearchProvider.base_url" size="large"
                   :placeholder="searchUrlPlaceholder({ protocol: addSearchProvider.protocol })" />
        </a-form-item>
      </template>
      <a-form-item v-else label="Base URL\uFF08\u53EF\u9009\u81EA\u5B9A\u4E49\uFF09">
        <a-input v-model:value="addSearchProvider.base_url" size="large"
                 :placeholder="searchUrlPlaceholder({ protocol: addSearchProvider.protocol })" />
      </a-form-item>
      <a-form-item :label="searchProtocolRequiresKey(addSearchProvider.protocol) ? 'API Key' : 'API Key\uFF08\u53EF\u9009\uFF09'">
        <a-input-password v-model:value="addSearchProvider.api_key" size="large"
                          :placeholder="searchProtocolRequiresKey(addSearchProvider.protocol) ? '\u8F93\u5165 API Key' : '\u53EF\u9009\uFF0C\u514D Key \u534F\u8BAE\u53EF\u7559\u7A7A'" />
      </a-form-item>
    </a-form>
  </aui-dialog>

  <aui-dialog v-model:open="addModel.open" title="\u6DFB\u52A0\u6A21\u578B" ok-text="\u6DFB\u52A0"
           :ok-button-props="{ disabled: !(addModel.id || '').trim() }"
           @ok="confirmAddModel">
    <a-form layout="vertical">
      <a-form-item label="\u6A21\u578B ID">
        <a-input v-model:value="addModel.id" size="large" placeholder="deepseek-flash" />
      </a-form-item>
      <a-form-item label="\u663E\u793A\u540D">
        <a-input v-model:value="addModel.label" size="large" placeholder="\u53EF\u7559\u7A7A" />
      </a-form-item>
    </a-form>
  </aui-dialog>

  <aui-dialog v-model:open="addApiConnector.open" title="\u6DFB\u52A0\u5916\u90E8 API \u8FDE\u63A5" ok-text="\u6DFB\u52A0"
           wrapClassName="provider-modal"
           :ok-button-props="{ disabled: !(addApiConnector.name || '').trim() || !(addApiConnector.base_url || '').trim() }"
           @ok="confirmAddApiConnector">
    <a-form layout="vertical">
      <a-form-item label="\u5FEB\u901F\u9884\u8BBE">
        <div class="api-preset-chips">
          <button type="button" v-for="p in apiPresets" :key="p.id" class="chip" @click="applyApiPreset(p)">{{ p.name }}</button>
        </div>
      </a-form-item>
      <div class="form-grid-2">
        <a-form-item label="\u8FDE\u63A5\u540D\u79F0">
          <a-input v-model:value="addApiConnector.name" size="large" placeholder="\u5982 CoinGecko\u3001FRED\u3001\u9AD8\u5FB7\u5929\u6C14" />
        </a-form-item>
        <a-form-item label="API \u534F\u8BAE">
          <a-select v-model:value="addApiConnector.protocol" size="large">
            <a-select-option v-for="o in apiProtocols" :key="o.id" :value="o.id">{{ o.label }}</a-select-option>
          </a-select>
        </a-form-item>
      </div>
      <a-form-item label="Base URL">
        <div class="field-with-action">
          <a-input v-model:value="addApiConnector.base_url" size="large" placeholder="https://api.example.com \u6216 OpenAPI \u5730\u5740" />
          <a-button :loading="apiDiscovering" @click="discoverIntoModal">\u89E3\u6790 OpenAPI</a-button>
        </div>
      </a-form-item>
      <a-form-item label="\u9274\u6743\u65B9\u5F0F">
        <a-select v-model:value="addApiConnector.auth_type" size="large">
          <a-select-option v-for="o in apiAuthTypes" :key="o.id" :value="o.id">{{ o.label }}</a-select-option>
        </a-select>
      </a-form-item>
      <a-form-item v-if="addApiConnector.auth_type !== 'none'" :label="apiKeyLabel(addApiConnector.auth_type)">
        <a-input-password v-model:value="addApiConnector.api_key" size="large" placeholder="\u65E0\u9700\u5BC6\u94A5\u53EF\u7559\u7A7A" />
      </a-form-item>
      <a-form-item v-if="needsApiSecret(addApiConnector.auth_type)" :label="apiSecretLabel(addApiConnector.auth_type)">
        <a-input-password v-model:value="addApiConnector.api_secret" size="large" placeholder="Secret / \u5BC6\u7801" />
      </a-form-item>
      <a-form-item label="\u7ED9 AI \u7684\u4F7F\u7528\u8BF4\u660E">
        <a-textarea v-model:value="addApiConnector.notes" :auto-size="{ minRows: 3, maxRows: 6 }"
          placeholder="\u5E38\u7528\u8DEF\u5F84\u3001\u53C2\u6570\u8BF4\u660E\u4E0E\u8FD4\u56DE\u793A\u4F8B\uFF0C\u5E2E\u52A9 AI \u51C6\u786E\u8C03\u7528\u3002" />
      </a-form-item>
    </a-form>
  </aui-dialog>
`};export{a as SettingsView};
