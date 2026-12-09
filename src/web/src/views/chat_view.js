import { useO2Context } from '../core/context.js'

export const ChatView = {
  name: 'ChatView',
  setup() {
    return useO2Context()
  },
  template: `
      <div class="chatwrap" :class="{ 'bw-inline-open': askBrowserOpen }" ref="chatwrapEl">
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

          <aui-sheet :open="!!(cfg.news_enabled && askNewsOpen)"
                     side="right"
                     :floating="true"
                     sheet-class="ask-news-float anf-float-v2"
                     :sheet-style="askNewsFloatStyle">
            <div class="anf-head anf-head-v2" @pointerdown="onAskNewsDragStart">
              <div class="anf-title-v2">
                <span class="anf-drag-grip" aria-hidden="true">⋮⋮</span>
                <span>快讯引用</span>
                <span v-if="newsItems.length" class="anf-cnt ft-mono">{{ newsItems.length }}</span>
              </div>
              <div style="display:flex;align-items:center;gap:2px" @pointerdown.stop>
                <button type="button" class="ft-icon-btn" style="width:24px;height:24px" title="刷新快讯" aria-label="刷新快讯" @click="fetchNewsNow()" v-html="ICO.reload"></button>
                <button type="button" class="ft-icon-btn" style="width:24px;height:24px" title="关闭" aria-label="关闭快讯窗口" @click="askNewsOpen = false" v-html="ICO.close"></button>
              </div>
            </div>
            <div class="anf-tools-v2">
              <div class="anf-search-wrap">
                <span class="news-search-ico" v-html="ICO.search"></span>
                <input v-model="newsFilters.q" type="text" class="news-search-inp" placeholder="搜索快讯…"
                       @keydown.enter.prevent="runNewsSearch(true)" />
                <button v-if="newsFilters.q" type="button" class="news-search-clr" aria-label="清空"
                        @click="newsFilters.q = ''; runNewsSearch(true)">×</button>
                <button type="button" :class="['news-sem-btn', newsSearchMode === 'semantic' ? 'on' : '']"
                        :aria-pressed="newsSearchMode === 'semantic'"
                        title="切换语义向量检索"
                        @click="newsSearchMode = newsSearchMode === 'semantic' ? 'keyword' : 'semantic'; if ((newsFilters.q || '').trim()) runNewsSearch(true)">
                  语义
                </button>
              </div>
              <div class="o2-text-tabs">
                <button v-for="lg in [{id:'all',l:L('All','全部')},{id:'zh',l:L('ZH','中')},{id:'en',l:L('EN','英')},{id:'ru',l:L('RU','俄')},{id:'ja',l:L('JA','日')}]" :key="lg.id"
                        type="button" :class="['o2-text-tab', newsFilters.lang === lg.id ? 'on' : '']"
                        @click="newsFilters.lang = lg.id; runNewsSearch(true)">{{ lg.l }}</button>
              </div>
            </div>
            <div class="anf-list anf-list-v2">
              <o2-empty v-if="!newsItems.length" description="暂无快讯" />
              <div v-for="it in newsItems" :key="it.id"
                   :class="['anf-row-v2', askNewsPicked[it.id] ? 'picked' : '']"
                   @click="toggleAskNewsPick(it)">
                <span class="anf-pick-bar" aria-hidden="true"></span>
                <div class="anf-row-body">
                  <div class="anf-row-meta">
                    <span class="anf-row-src">{{ it.feed_name }}</span>
                    <span class="anf-row-time ft-mono">{{ formatNewsTime(it.published_at) }}</span>
                  </div>
                  <div class="anf-row-title" data-i18n-skip>{{ newsTitle(it) }}</div>
                  <div v-if="it.entities && it.entities.length" class="anf-row-ents" @click.stop>
                    <span v-for="e in it.entities.slice(0, 3)" :key="e.name" class="fin-ent-link"
                          @click="openEntityDossier(e.name)">{{ entityName(e) }}</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="anf-foot-v2">
              <span class="hint ft-mono" style="font-size:11px">已选 {{ askNewsPickedCount }} 条</span>
              <div class="anf-foot-acts">
                <button type="button" class="anf-act-btn" :disabled="!askNewsPickedCount" @click="askNewsPicked = {}">清空</button>
                <button type="button" class="anf-act-btn" :disabled="!askNewsPickedCount" @click="citeSelectedNewsToAsk(false)">引用</button>
                <button type="button" class="anf-act-btn primary" :disabled="!askNewsPickedCount" @click="citeSelectedNewsToAsk(true)">立即分析</button>
              </div>
            </div>
          </aui-sheet>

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
                <aui-tooltip :title="askBrowserBtnTooltip">
                  <button type="button"
                          aria-label="协同浏览器"
                          :class="[
                            'attach-btn',
                            'bw-toggle-btn',
                            askBrowserOpen ? 'on' : '',
                            browserState.coPanel.waitingHuman ? 'waiting-human' : (browserState.coPanel.aiActive ? 'ai-busy' : '')
                          ]"
                          @click="toggleAskBrowserByUser">
                    <span class="icon-svg" v-html="ICO.globe"></span>
                  </button>
                </aui-tooltip>
                <aui-tooltip v-if="cfg.news_enabled" title="快讯引用">
                  <button type="button" aria-label="快讯引用" :class="['attach-btn', askNewsOpen ? 'on' : '']" @click="toggleAskNews">
                    <span class="icon-svg" v-html="ICO.rss"></span>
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
                        <template v-for="g in groupedModels" :key="g.id">
                          <div class="mp-group">{{ g.name }}</div>
                          <button type="button" v-for="m in g.models" :key="g.id + ':' + m.id"
                                  :class="['mp-item', cfg.provider_id === g.id && cfg.model === m.id ? 'picked' : '']"
                                  @click="setChatModel(g.id, m.id)">
                            <span>{{ m.label }}</span>
                            <span v-if="cfg.provider_id === g.id && cfg.model === m.id" class="mp-check" v-html="ICO.check"></span>
                          </button>
                        </template>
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
`,
}
