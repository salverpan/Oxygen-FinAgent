import { useO2Context } from '../core/context.js'

export const ChatView = {
  name: 'ChatView',
  setup() {
    return useO2Context()
  },
  template: `
      <div class="chat-layout">
        <!-- 问答专属可折叠会话侧栏（离开问答页即自动释放空间，消除全站双侧栏） -->
        <aside v-if="cfg.ui_density !== 'topbar'"
               class="chat-sider"
               :class="{
                 'is-collapsed': !chatSiderOpen,
                 'sider-inbox': cfg.ui_density === 'compact'
               }"
               aria-label="会话列表">
          <div class="chat-sider-inner">
            <section class="hist chat-hist">
              <div v-if="cfg.ui_density === 'compact'" class="sider-quick-actions">
                <div class="sider-search-row">
                  <span class="sider-search-ico" v-html="ICO.search"></span>
                  <input v-model="histSearchQuery" type="text" class="sider-search-input" aria-label="搜索会话" placeholder="搜索会话…" />
                  <button v-if="histSearchQuery" type="button" class="sider-search-clear" aria-label="清空搜索" @click="histSearchQuery = ''">×</button>
                </div>
              </div>
              <div class="hist-head">
                <span class="hist-head-label">{{ cfg.ui_density === 'compact' ? '最近' : '会话' }}</span>
                <span class="hist-head-actions">
                  <aui-tooltip title="新建会话">
                    <button type="button" class="hist-tool" aria-label="新建会话" @click="newChat">
                      <span class="nav-ico" v-html="ICO.plus"></span>
                    </button>
                  </aui-tooltip>
                </span>
              </div>

              <!-- 收件箱模式 (PinnedList 跨组飞移) -->
              <div v-if="cfg.ui_density === 'compact'" class="hist-scroll inbox-scroll">
                <div v-if="!filteredSessionChats.length" class="hist-empty">暂无匹配会话</div>
                <aui-pinned-list v-else class="aui-pinned-list" @pinned-change="togglePinSessionById">
                  <aui-pinned-group>
                    <aui-pinned-label :show="pinnedFilteredChats.length > 0" class="aui-pinned-label">已置顶</aui-pinned-label>
                    <aui-pinned-items class="aui-pinned-items">
                      <aui-pinned-item v-for="c in pinnedFilteredChats" :key="c.id" :id="c.id" custom-trigger>
                        <div role="button" tabindex="0" :class="['inbox-item', c.id === chatId ? 'on' : '']"
                             :title="c.title" @click="openHistChat(c)" @keydown.enter.prevent="openHistChat(c)">
                          <div class="inbox-item-top">
                            <span class="inbox-item-title">{{ c.title || '新对话' }}</span>
                            <matrix-loader v-if="runningIds[c.id]" />
                            <span v-else class="hist-item-acts">
                              <aui-pinned-trigger as-child>
                                <button type="button" class="hist-pin-btn on" title="取消置顶" aria-label="取消置顶" @click.stop v-html="ICO.pin"></button>
                              </aui-pinned-trigger>
                              <button type="button" class="hist-del-btn" title="删除对话" aria-label="删除对话" @click.stop="deleteSessionById(c.id)" v-html="ICO.trash"></button>
                            </span>
                          </div>
                          <div class="inbox-item-sub">
                            <span class="inbox-item-proj">{{ convTurnCount(c) }} 轮对话</span>
                            <span class="inbox-item-time">{{ convRelTime(c.activeAt || c.createdAt) }}</span>
                          </div>
                        </div>
                      </aui-pinned-item>
                    </aui-pinned-items>
                  </aui-pinned-group>
                  <aui-unpinned-group>
                    <aui-pinned-label :show="pinnedFilteredChats.length > 0 && unpinnedFilteredChats.length > 0" class="aui-pinned-label">最近</aui-pinned-label>
                    <aui-pinned-items class="aui-pinned-items">
                      <aui-pinned-item v-for="c in unpinnedFilteredChats" :key="c.id" :id="c.id" custom-trigger>
                        <div role="button" tabindex="0" :class="['inbox-item', c.id === chatId ? 'on' : '']"
                             :title="c.title" @click="openHistChat(c)" @keydown.enter.prevent="openHistChat(c)">
                          <div class="inbox-item-top">
                            <span class="inbox-item-title">{{ c.title || '新对话' }}</span>
                            <matrix-loader v-if="runningIds[c.id]" />
                            <span v-else class="hist-item-acts">
                              <aui-pinned-trigger as-child>
                                <button type="button" class="hist-pin-btn" title="置顶会话" aria-label="置顶会话" @click.stop v-html="ICO.pin"></button>
                              </aui-pinned-trigger>
                              <button type="button" class="hist-del-btn" title="删除对话" aria-label="删除对话" @click.stop="deleteSessionById(c.id)" v-html="ICO.trash"></button>
                            </span>
                          </div>
                          <div class="inbox-item-sub">
                            <span class="inbox-item-proj">{{ convTurnCount(c) }} 轮对话</span>
                            <span class="inbox-item-time">{{ convRelTime(c.activeAt || c.createdAt) }}</span>
                          </div>
                        </div>
                      </aui-pinned-item>
                    </aui-pinned-items>
                  </aui-unpinned-group>
                </aui-pinned-list>
              </div>

              <!-- 标准侧边会话列表模式 (PinnedList 跨组飞移) -->
              <div v-else class="hist-scroll">
                <div v-if="!allSessionChats.length" class="hist-empty">暂无历史对话</div>
                <aui-pinned-list v-else class="aui-pinned-list" @pinned-change="togglePinSessionById">
                  <aui-pinned-group>
                    <aui-pinned-label :show="pinnedSessionChats.length > 0" class="aui-pinned-label">已置顶</aui-pinned-label>
                    <aui-pinned-items class="aui-pinned-items">
                      <aui-pinned-item v-for="c in pinnedSessionChats" :key="c.id" :id="c.id" custom-trigger>
                        <div role="button" tabindex="0" :class="['hist-item', c.id === chatId ? 'on' : '']"
                             :title="c.title" @click="openHistChat(c)" @keydown.enter.prevent="openHistChat(c)">
                          <span class="hist-title">{{ c.title || '新对话' }}</span>
                          <matrix-loader v-if="runningIds[c.id]" />
                          <span v-else class="hist-item-acts">
                            <aui-pinned-trigger as-child>
                              <button type="button" class="hist-pin-btn on" title="取消置顶" aria-label="取消置顶" @click.stop v-html="ICO.pin"></button>
                            </aui-pinned-trigger>
                            <button type="button" class="hist-del-btn" title="删除对话" aria-label="删除对话" @click.stop="deleteSessionById(c.id)" v-html="ICO.trash"></button>
                          </span>
                        </div>
                      </aui-pinned-item>
                    </aui-pinned-items>
                  </aui-pinned-group>
                  <aui-unpinned-group>
                    <aui-pinned-label :show="pinnedSessionChats.length > 0 && unpinnedSessionChats.length > 0" class="aui-pinned-label">全部会话</aui-pinned-label>
                    <aui-pinned-items class="aui-pinned-items">
                      <aui-pinned-item v-for="c in unpinnedSessionChats" :key="c.id" :id="c.id" custom-trigger>
                        <div role="button" tabindex="0" :class="['hist-item', c.id === chatId ? 'on' : '']"
                             :title="c.title" @click="openHistChat(c)" @keydown.enter.prevent="openHistChat(c)">
                          <span class="hist-title">{{ c.title || '新对话' }}</span>
                          <matrix-loader v-if="runningIds[c.id]" />
                          <span v-else class="hist-item-acts">
                            <aui-pinned-trigger as-child>
                              <button type="button" class="hist-pin-btn" title="置顶会话" aria-label="置顶会话" @click.stop v-html="ICO.pin"></button>
                            </aui-pinned-trigger>
                            <button type="button" class="hist-del-btn" title="删除对话" aria-label="删除对话" @click.stop="deleteSessionById(c.id)" v-html="ICO.trash"></button>
                          </span>
                        </div>
                      </aui-pinned-item>
                    </aui-pinned-items>
                  </aui-unpinned-group>
                </aui-pinned-list>
              </div>
            </section>
          </div>
        </aside>

        <div class="chatwrap" :class="{ 'bw-inline-open': askBrowserOpen }" ref="chatwrapEl">
          <!-- 轻量会话上下文顶栏 -->
          <header class="chat-topbar">
            <div class="chat-topbar-left">
              <aui-tooltip v-if="cfg.ui_density !== 'topbar'" :title="chatSiderOpen ? L('Hide Sessions', '收起会话栏') : L('Show Sessions', '展开会话栏')">
                <button type="button"
                        :class="['chat-tb-btn', chatSiderOpen ? 'on' : '']"
                        :aria-label="chatSiderOpen ? '收起会话栏' : '展开会话栏'"
                        :aria-pressed="chatSiderOpen"
                        @click="toggleChatSider">
                  <span class="icon-svg" v-html="ICO.panelLeft"></span>
                </button>
              </aui-tooltip>
              <aui-tooltip v-if="cfg.ui_density !== 'topbar' && !chatSiderOpen" title="新建会话">
                <button type="button" class="chat-tb-btn" aria-label="新建会话" @click="newChat">
                  <span class="icon-svg" v-html="ICO.plus"></span>
                </button>
              </aui-tooltip>
              <span class="chat-tb-title" :title="activeChatTitle">{{ activeChatTitle }}</span>
            </div>
            <div class="chat-topbar-right">
              <aui-tooltip :title="askBrowserBtnTooltip">
                <button type="button"
                        aria-label="协同浏览器"
                        :aria-pressed="askBrowserOpen"
                        :class="[
                          'chat-tb-btn',
                          'bw-toggle-btn',
                          askBrowserOpen ? 'on' : '',
                          browserState.coPanel.waitingHuman ? 'waiting-human' : (browserState.coPanel.aiActive ? 'ai-busy' : '')
                        ]"
                        @click="toggleAskBrowserByUser">
                  <span class="icon-svg" v-html="ICO.globe"></span>
                </button>
              </aui-tooltip>
            </div>
          </header>

          <!-- 协同浏览器：保持原有顶部展开位置与完整功能不变 -->
          <div :class="['ask-bw-dock', askBrowserOpen ? 'open' : '', askBwDragging ? 'is-dragging' : '']"
               @wheel.ctrl.prevent="onAskBrowserWheel">
            <div class="ask-bw-dock-inner">
              <div class="ask-bw-window"
                   ref="askBrowserWin"
                   :class="{
                     'is-dragging': askBwDragging,
                     'ai-busy': browserState.coPanel.aiActive && !browserState.coPanel.waitingHuman,
                     'waiting-human': browserState.coPanel.waitingHuman
                   }"
                   :style="askBrowserWindowStyle">
                <div v-for="dir in ['n','s','w','e','nw','ne','sw','se']" :key="dir"
                     :class="['ask-bw-resizer', dir]"
                     title="拖动边框中心等比例缩放"
                     @pointerdown.stop.prevent="onAskBwResizeStart(dir, $event)"></div>
                <div class="ask-bw-clip">
                  <div class="ask-bw-top">
                    <div class="ask-bw-navs">
                      <button type="button" class="bw-btn" title="后退"
                              :disabled="!activeBrowserTab || !activeBrowserTab.canGoBack"
                              @click="browserBack" v-html="ICO.left"></button>
                      <button type="button" class="bw-btn" title="前进"
                              :disabled="!activeBrowserTab || !activeBrowserTab.canGoForward"
                              @click="browserForward" v-html="ICO.send"></button>
                      <button type="button" class="bw-btn"
                              :title="activeBrowserTab && activeBrowserTab.loading ? '停止加载' : '刷新'"
                              @click="browserReloadOrStop"
                              v-html="activeBrowserTab && activeBrowserTab.loading ? ICO.close : ICO.reload"></button>
                    </div>
                    <div class="ask-bw-tabstrip">
                      <div v-for="bt in browserState.tabs" :key="bt.id"
                           :class="['ask-bw-tabpill', bt.id === browserState.activeTabId ? 'on' : '']"
                           :title="bt.title || bt.url"
                           @click="switchBrowserTab(bt.id)">
                        <span v-if="bt.loading" class="bw-spin"></span>
                        <img v-else-if="bt.favicon" :src="bt.favicon" class="bw-fav" @error="bt.favicon = ''" alt="" />
                        <span v-else class="bw-tab-ico" v-html="ICO.globe"></span>
                        <span class="ask-bw-tabpill-title">{{ bt.title || '新标签页' }}</span>
                        <button v-if="browserState.tabs.length > 1" type="button" class="ask-bw-tabpill-x"
                                title="关闭标签页" @click.stop="closeBrowserTab(bt.id)" v-html="ICO.close"></button>
                      </div>
                      <button type="button" class="bw-btn" title="新建标签页"
                              @click="newBrowserTab()" v-html="ICO.plus"></button>
                    </div>
                    <input class="ask-bw-url"
                           v-model="browserUrlInput"
                           placeholder="输入网址或搜索词，按 Enter 访问"
                           @focus="onBrowserUrlFocus($event)"
                           @blur="onBrowserUrlBlur"
                           @keydown.enter.prevent="submitBrowserUrl" />
                    <div class="ask-bw-zoom" title="视图缩放">
                      <button type="button" class="ask-bw-zoom-btn" aria-label="缩小" :disabled="askBwScale <= 0.65" @click="stepAskBwScale(-0.1)">−</button>
                      <button type="button" class="ask-bw-zoom-val" aria-label="重置缩放" @click="resetAskBwScale">{{ Math.round(askBwScale * 100) }}%</button>
                      <button type="button" class="ask-bw-zoom-btn" aria-label="放大" :disabled="askBwScale >= 1.35" @click="stepAskBwScale(0.1)">+</button>
                    </div>
                    <button type="button" class="bw-btn" title="收起浏览器" aria-label="收起浏览器"
                            @click="closeAskBrowserByUser" v-html="ICO.close"></button>
                  </div>
                  <div v-if="browserState.coPanel.waitingHuman" class="ask-bw-human-bar">
                    <div class="ask-bw-human-info">
                      <span class="ask-bw-human-text">{{ browserState.coPanel.humanReason || '需要您完成页面验证或登录' }}</span>
                    </div>
                    <button type="button" class="ask-bw-human-btn" @click="confirmHumanBrowserDone">继续</button>
                  </div>
                  <div class="ask-bw-frame">
                    <div class="ask-bw-stage" ref="askBrowserStage">
                      <img v-if="hasNativeBrowser && (browserOccluded || askBwTransitioning) && browserPreviewUrl"
                           :src="browserPreviewUrl" class="bw-freeze" alt="" />
                      <div v-else-if="!hasNativeBrowser" class="bw-fallback">
                        <div class="bw-fallback-card">
                          <h3>在桌面窗口中使用协同浏览器</h3>
                          <p>通过桌面端启动后，此窗口将挂载 16:9 原生浏览器视图，支持 AI 与您同屏协同操作。</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="chat-stage">
            <transition name="ascii-fade">
              <pre v-if="!messages.length" class="chat-ascii" aria-hidden="true">{{ chatAscii }}</pre>
            </transition>
            <aui-scroll-fade as-child :size="24" :blur="0" :shrink="0">
              <div class="chatlog aui-scroll-fade" ref="chatlog"
                   @scroll.passive="onChatlogScroll"
                   @wheel.passive="onChatlogWheel"
                   @touchstart.passive="onChatlogTouchStart"
                   @touchmove.passive="onChatlogTouchMove"
                   @touchend.passive="onChatlogTouchEnd">
            <div v-for="(m, i) in messages" :key="m.id || ('i' + i)" :class="['msg', m.role, m.streaming ? 'is-streaming' : '']" :style="msgDelay(i, messages.length)">
              <div class="bubble">
                <div v-if="m.files && m.files.length" class="msg-files">
                  <span v-for="(f, fi) in m.files" :key="fi" class="msg-file">{{ f.name }}</span>
                </div>
                <div v-if="m.tools && m.tools.length" class="tools">
                  <div class="sbf-window" :style="{ height: sbfWindowH(m) + 'px' }">
                    <div class="sbf-track" :style="{ transform: 'translateY(' + sbfOffset(m) + 'px)' }">
                      <div v-for="(t, j) in m.tools" :key="j" :class="['sbf-item', sbfItemClass(m, j)]">
                        <span class="tool-dot" :class="toolDotClass(t)"></span>
                        <span class="tool-q" :title="toolLabel(t)">{{ toolLabel(t) }}</span>
                        <span v-if="toolMeta(t)" class="tool-n">{{ toolMeta(t) }}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div v-if="m.error" class="chat-error">{{ m.error }}</div>
                <div v-if="m.role === 'assistant' && !m.ask && (m.streaming || m.content)"
                     class="answer-text"
                     :ref="(el) => bindAnswer(m, el)"
                     @click="onAnswerClick($event, m)"></div>
                <div v-else-if="m.content" class="answer-text"
                     v-html="renderAnswer(m.content, m)"
                     @click="onAnswerClick($event, m)"></div>
                <div v-else-if="m.stopped && !m.streaming && !m.ask" class="hint">已停止</div>
                <div v-if="m.visuals && m.visuals.length" class="chat-vis-list">
                  <lazy-chat-visual v-for="(vis, vi) in m.visuals" :key="vis.id || ('vis-' + vi)"
                                    :visual="vis" :theme="cfg.ui_theme"
                                    :sectors="marketSectors" :chokepoints="geoData.chokepoints" :custom-widgets="customWidgets"
                                    :watchlist="marketOverview.watchlist"
                                    :overview="marketOverview" :macro="macroData" :geo="geoData"
                                    :movers="marketMovers" :news-status="newsStatus" :news-items="newsItems"
                                    @save-library="onSaveVisualToLibrary"
                                    @unsave-library="onUnsaveVisualFromLibrary"
                                    @pin-dashboard="onPinVisualToDashboard"
                                    @unpin-dashboard="onUnpinVisualFromDashboard"
                                    @open-settings="onOpenVisualSettings"
                                    @create-topic-board="onCreateTopicBoard"
                                    @edit-with-ai="onEditVisualWithAi"
                                    @visual-updated="onChatVisualUpdated"
                                    @pick-symbol="openMarketDetail"
                                    @toggle-watchlist="toggleWatchlistSymbol" />
                </div>
                <div v-if="m.ask && m.ask.questions && m.ask.questions.length" class="ask-card">
                  <div class="ask-card-head">
                    <span>{{ m.ask.intent === 'recommend' ? L('Recommended', '推荐') : L('Clarification Needed', '请补充关键条件') }}</span>
                    <span v-if="m.ask.questions.length > 1" class="ask-step">{{ (m.ask.step || 0) + 1 }} / {{ m.ask.questions.length }}</span>
                  </div>
                  <aui-step-swap :step-key="m.ask.step || 0" :direction="m.ask._dir || 1">
                    <div v-for="q in askCurrentQs(m)" :key="q.id" class="ask-q">
                      <div class="ask-q-prompt" data-i18n-skip>{{ q.prompt }}</div>
                      <div class="ask-opts">
                        <button type="button" v-for="o in q.options" :key="o.id"
                                :class="['ask-opt', askPicked(m, q, o.id) ? 'on' : '']"
                                :disabled="m.ask.submitted"
                                @click="toggleAskOpt(m, q, o)">
                          <span data-i18n-skip>{{ o.label }}</span>
                          <span v-if="o.recommended" class="ask-rec">{{ L('Suggested', '建议') }}</span>
                        </button>
                        <button type="button" v-if="q.allow_other !== false"
                                :class="['ask-opt', askOtherOn(m, q) ? 'on' : '']"
                                :disabled="m.ask.submitted"
                                @click="pickAskOther(m, q)">{{ L('Other', '其他') }}</button>
                      </div>
                      <a-input v-if="askOtherOn(m, q)"
                               v-model:value="m.ask.otherText[q.id]"
                               class="ask-other-input"
                               :placeholder="L('Enter details…', '请输入具体情况')"
                               :disabled="m.ask.submitted"
                               @pressEnter="nextAsk(m)" />
                    </div>
                  </aui-step-swap>
                  <div v-if="!m.ask.submitted" class="ask-nav">
                    <a-button v-if="m.ask.questions.length > 1" :disabled="!(m.ask.step > 0)" @click="prevAsk(m)">{{ L('Previous', '上一项') }}</a-button>
                    <a-button type="primary" :disabled="!askStepDone(m) || asking" @click="nextAsk(m)">{{ askLastStep(m) ? L('Submit', '提交') : L('Next', '下一项') }}</a-button>
                  </div>
                  <div v-else class="hint ask-done">{{ L('Submitted', '已提交') }}</div>
                </div>
                <div v-if="displaySources(m).length" class="srcs">
                  <aui-disclosure :open="!!m.showSrc">
                    <div style="padding-bottom:6px">
                      <div v-for="s in displaySources(m)" :key="s.n" class="src" role="button" tabindex="0"
                           @click="openDoc(s.doc_id, s.chunk_id)" @keydown.enter.prevent="openDoc(s.doc_id, s.chunk_id)">
                        <span class="src-n">〔{{ s.n }}〕</span>
                        <span class="src-head">
                          <b>{{ s.title }}</b>
                          <span v-if="s.doc_no" class="docno"> {{ s.doc_no }}</span>
                          <span v-if="s.article" class="loc"> {{ s.article }}</span>
                          <span v-if="s.page" class="loc"> · 第 {{ s.page }} 页</span>
                        </span>
                        <div class="src-text">{{ s.text }}</div>
                      </div>
                    </div>
                  </aui-disclosure>
                  <div class="srcs-head" role="button" tabindex="0" :aria-expanded="!!m.showSrc"
                       @click="toggleSrc(m)" @keydown.enter.prevent="toggleSrc(m)">
                    <span :class="['srcs-chev', m.showSrc ? 'open' : '']" v-html="ICO.chevron"></span>
                    <span>依据 {{ displaySources(m).length }} 条</span>
                    <span class="hint">{{ m.showSrc ? '收起' : '展开' }}</span>
                  </div>
                </div>
                <div v-if="m.webSources && m.webSources.length" class="srcs web-srcs">
                  <aui-disclosure :open="!!m.showWebSrc">
                    <div style="padding-bottom:6px">
                      <div v-for="(ws, wi) in sortedWebSources(m)" :key="ws.url || ('ws-' + wi)"
                           :class="['src', 'web-src', ws.cited ? 'is-cited' : '']"
                           role="button" tabindex="0"
                           @click="openWebSource(ws.url)" @keydown.enter.prevent="openWebSource(ws.url)">
                        <div class="web-src-top">
                          <span class="src-n">{{ wi + 1 }}</span>
                          <span class="src-head web-src-title"><b>{{ ws.title || ws.url }}</b></span>
                          <span v-if="ws.cited" class="web-src-badge">已引用</span>
                        </div>
                        <div class="web-src-meta">
                          <span>{{ ws.site || webSourceHost(ws.url) }}</span>
                          <span v-if="ws.date">· {{ ws.date }}</span>
                          <span v-if="ws.score != null">· 相关度 {{ ws.score }}</span>
                        </div>
                        <div v-if="ws.snippet" class="src-text">{{ ws.snippet }}</div>
                      </div>
                    </div>
                  </aui-disclosure>
                  <div class="srcs-head" role="button" tabindex="0" :aria-expanded="!!m.showWebSrc"
                       @click="toggleWebSrc(m)" @keydown.enter.prevent="toggleWebSrc(m)">
                    <span :class="['srcs-chev', m.showWebSrc ? 'open' : '']" v-html="ICO.chevron"></span>
                    <span>联网来源 {{ m.webSources.length }} 条</span>
                    <span v-if="citedWebCount(m)" class="web-src-cited-pill">引用 {{ citedWebCount(m) }}</span>
                    <span class="hint">{{ m.showWebSrc ? '收起' : '展开' }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </aui-scroll-fade>
          </div>

          <div class="composer">
            <div class="composer-box" :class="{ over: attachOver }"
                 @dragenter.prevent="onAttachEnter"
                 @dragover.prevent="onAttachEnter"
                 @dragleave.prevent="onAttachLeave"
                 @drop.prevent="onAttachDrop"
                 @paste="onAttachPaste">
              <transition name="scroll-btm-fade">
                <button v-if="showScrollBottom"
                        type="button"
                        :class="['chat-scroll-bottom-btn', asking ? 'is-streaming' : '']"
                        title="回到底部"
                        aria-label="回到底部"
                        @click="scrollChatToBottom">
                  <span class="chat-scroll-bottom-ico" v-html="ICO.scrollDown" aria-hidden="true"></span>
                </button>
              </transition>
              <button v-if="canContinueChat"
                      type="button"
                      class="composer-continue-btn"
                      aria-label="继续生成"
                      @click="continueInterruptedChat">
                <span>Continue</span>
              </button>
              <div v-if="currentQueued.length" class="qf-dock" :aria-label="L('Waiting Queue', '等待队列')">
                <div class="qf-head">
                  <div class="qf-head-left">
                    <span class="qf-dot" aria-hidden="true"></span>
                    <span class="qf-title">{{ L('Queued', '等待队列') }}</span>
                    <span class="qf-count ft-mono">{{ currentQueued.length }}</span>
                  </div>
                  <button v-if="currentQueued.length > 1" type="button" class="qf-clear-btn"
                          @click="clearQueuedFollowups">{{ L('Clear all', '清空') }}</button>
                </div>
                <div class="qf-list">
                  <div v-for="(qf, idx) in currentQueued" :key="qf.id" class="qf-row">
                    <span class="qf-idx ft-mono">{{ idx + 1 }}</span>
                    <span class="qf-text" :title="qf.text" data-i18n-skip>{{ qf.text || L('Attachment / citation', '附件或引用') }}</span>
                    <span v-if="(qf.attachments && qf.attachments.length) || (qf.citedNews && qf.citedNews.length)" class="qf-meta ft-mono">
                      +{{ (qf.attachments ? qf.attachments.length : 0) + (qf.citedNews ? qf.citedNews.length : 0) }}
                    </span>
                    <div class="qf-acts">
                      <button type="button" class="qf-act-btn is-steer"
                              :title="L('Send now (interrupt current)', '立即发送（打断当前）')"
                              :aria-label="L('Send now', '立即发送')"
                              @click="steerQueuedFollowup(idx)">
                        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 12.5V3.5"/><path d="M4.2 7.2L8 3.4l3.8 3.8"/></svg>
                      </button>
                      <button type="button" class="qf-act-btn"
                              :title="L('Edit in composer', '移回输入框编辑')"
                              :aria-label="L('Edit queued message', '编辑排队消息')"
                              @click="editQueuedFollowup(idx)">
                        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="M11.3 2.7a1.5 1.5 0 0 1 2.1 2.1L5.8 12.4 2.5 13.5l1.1-3.3 7.7-7.5z"/></svg>
                      </button>
                      <button type="button" class="qf-act-btn is-del"
                              :title="L('Remove', '移除')"
                              :aria-label="L('Remove queued item', '移除排队项')"
                              @click="removeQueuedFollowup(idx)">
                        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4.2 4.2l7.6 7.6M11.8 4.2l-7.6 7.6"/></svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div v-if="citedNews.length" class="cited-news-bar">
                <div v-for="cn in citedNews" :key="cn.id" class="cited-news-chip" :title="newsTitle(cn)">
                  <span class="cited-news-chip-title" data-i18n-skip>{{ newsTitle(cn) }}</span>
                  <button type="button" aria-label="移除引用" @click="removeCitedNews(cn.id)">×</button>
                </div>
              </div>
              <div v-if="attachments.length" class="attach-row">
                <div v-for="a in attachments" :key="a.id" :class="['attach-chip', a.state]" :title="a.error || a.name">
                  <span class="attach-name">{{ a.name }}</span>
                  <span v-if="a.state === 'parsing'" class="attach-pct">{{ a.percent || 0 }}%</span>
                  <button type="button" class="attach-x" aria-label="移除附件" @click="removeAttach(a.id)">×</button>
                </div>
              </div>
              <a-textarea ref="askInputEl" v-model:value="question" :auto-size="{ minRows: 3, maxRows: 6 }"
                placeholder="输入问题，Enter 发送，可直接粘贴文件"
                @keydown="onAskKeydown" />
              <div class="composer-bar">
                <aui-tooltip title="添加附件">
                  <button type="button" class="attach-btn" aria-label="添加附件" :disabled="asking" @click="pickAttach">
                    <span class="icon-svg" v-html="ICO.plus"></span>
                  </button>
                </aui-tooltip>
                <aui-tooltip :title="webSearchBtnTooltip">
                  <button type="button"
                          aria-label="联网搜索"
                          :aria-pressed="!!cfg.web_search"
                          :class="['attach-btn', 'ws-toggle-btn', cfg.web_search ? 'on' : '', cfg.web_search && !webSearchActiveReady ? 'warn' : '']"
                          @click="toggleWebSearch">
                    <span class="icon-svg" v-html="ICO.search"></span>
                  </button>
                </aui-tooltip>
                <input ref="attachInput" class="attach-input" type="file" multiple
                       accept=".xlsx,.csv,.pdf,.doc,.docx,.md,.markdown,.json,.txt,.jpg,.jpeg,.png,.tif,.tiff,.svg,.webp,.heif,.heic" @change="onAttachPicked" />
                <span class="spacer"></span>
                <div class="model-wrap" ref="modelWrap">
                  <button type="button" class="model-pill" :class="{ busy: asking }" aria-haspopup="true" :aria-expanded="menuOpen" @click.stop="toggleModelMenu">
                    <span v-if="channelLabel" class="model-pill-chan">{{ channelLabel }}</span>
                    <span v-if="channelLabel" class="model-pill-sep"></span>
                    <span class="model-pill-text" :data-label="modelLabel">
                      <aui-shimmering-text v-if="asking" :text="modelLabel" color="#9ca3af" shimmering-color="var(--foreground)" :duration="1.4" />
                      <template v-else>{{ modelLabel }}</template>
                    </span>
                    <span class="model-caret" v-html="ICO.caret"></span>
                  </button>
                  <aui-menu-pop :open="menuOpen" origin="bottom right" panel-class="model-pop" :stop-click="true">
                    <button v-if="effortOptions.length" type="button"
                            :class="['mp-row', menuPanel === 'effort' ? 'on' : '']"
                            @click="openPanel('effort')">
                      <span>{{ L('Reasoning', '思考深度') }}</span>
                      <span class="mp-val">{{ effortLabel }}<span class="mp-chev" v-html="ICO.chevron"></span></span>
                    </button>
                    <button v-if="contextLabel" type="button"
                            :class="['mp-row', menuPanel === 'context' ? 'on' : '']"
                            @click="contextOptions.length > 1 && openPanel('context')">
                      <span>{{ L('Context', '上下文') }}</span>
                      <span class="mp-val">
                        {{ contextLabel }}
                        <span v-if="contextOptions.length > 1" class="mp-chev" v-html="ICO.chevron"></span>
                      </span>
                    </button>
                    <div class="mp-hr" v-if="effortOptions.length || contextLabel"></div>
                    <button type="button" :class="['mp-row', menuPanel === 'model' ? 'on' : '']"
                            @click="openPanel('model')">
                      <span>{{ L('Model', '模型') }}</span>
                      <span class="mp-val">
                        <span class="mp-val-text">{{ modelLabel }}</span>
                        <span class="mp-chev" v-html="ICO.chevron"></span>
                      </span>
                    </button>
                    <aui-menu-pop :open="menuPanel === 'effort'" origin="right top" :slide-x="6" panel-class="model-sub">
                      <button type="button" v-for="e in effortOptions" :key="e.id"
                              :class="['mp-item', cfg.effort === e.id ? 'picked' : '']"
                              @click="setEffort(e.id)">
                        <span>{{ formatEffortLabel(e.id, e.label) }}</span>
                        <span v-if="cfg.effort === e.id" class="mp-check" v-html="ICO.check"></span>
                      </button>
                    </aui-menu-pop>
                    <aui-menu-pop :open="menuPanel === 'context' && contextOptions.length > 1" origin="right top" :slide-x="6" panel-class="model-sub">
                      <button type="button" v-for="c in contextOptions" :key="c.id"
                              :class="['mp-item', cfg.context === c.id ? 'picked' : '']"
                              @click="setContext(c.id)">
                        <span>{{ c.label }}</span>
                        <span v-if="cfg.context === c.id" class="mp-check" v-html="ICO.check"></span>
                      </button>
                    </aui-menu-pop>
                    <aui-menu-pop :open="menuPanel === 'model'" origin="right bottom" :slide-x="6" panel-class="model-sub model-sub-wide">
                      <div class="mp-search">
                        <span class="mp-search-ico" v-html="ICO.search"></span>
                        <input v-model="modelQuery" :placeholder="L('Search models…', '搜索模型')" />
                      </div>
                      <div class="model-sub-scroll">
                        <div v-for="g in groupedModels" :key="g.id" class="mp-group-block">
                          <div class="mp-group">
                            <span class="mp-group-name">{{ g.name }}</span>
                            <span class="mp-group-cnt">{{ g.models.length }}</span>
                          </div>
                          <button type="button" v-for="m in g.models" :key="g.id + ':' + m.id"
                                  :class="['mp-item', 'mp-model-item', cfg.provider_id === g.id && cfg.model === m.id ? 'picked' : '']"
                                  @click="setChatModel(g.id, m.id)">
                            <span class="mp-item-lbl">{{ m.label }}</span>
                            <span v-if="cfg.provider_id === g.id && cfg.model === m.id" class="mp-check" v-html="ICO.check"></span>
                          </button>
                        </div>
                      </div>
                    </aui-menu-pop>
                  </aui-menu-pop>
                </div>
                <aui-tooltip :title="asking ? '停止' : '发送'">
                  <a-button type="primary" class="icon-btn send-btn" :aria-label="asking ? '停止生成' : '发送消息'" @click="asking ? stopAsk() : send()">
                    <template #icon>
                      <span class="icon-svg">
                        <aui-icon-swap :icon-key="asking ? 'stop' : 'send'" :html="asking ? ICO.stop : ICO.send" :spin="false" />
                      </span>
                    </template>
                  </a-button>
                </aui-tooltip>
              </div>
            </div>
          </div>
        </div>
      </div>
`,
}
