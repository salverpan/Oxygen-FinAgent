import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue/dist/vue.esm-bundler.js'
import { useO2Context } from '../core/context.js'
import { ChatSessionList } from './chat_session_list.js'

export const ChatSurface = {
  name: 'ChatSurface',
  components: { ChatSessionList },
  props: {
    host: { type: String, default: 'main' },
    narrow: { type: Boolean, default: false },
  },
  emits: ['close'],
  setup(props, { emit }) {
    const ctx = useO2Context()
    const rootEl = ref(null)
    const railHistOpen = ref(false)
    const rail = computed(() => props.host === 'rail' || props.narrow)

    function toggleRailHist() {
      if (!rail.value) return
      railHistOpen.value = !railHistOpen.value
    }
    function closeRailHist() {
      railHistOpen.value = false
    }
    function newChatRail() {
      ctx.newChat({ stay: true })
      railHistOpen.value = false
    }
    function closeRail() {
      emit('close')
    }
    function railVisuals(m) {
      const list = (m && Array.isArray(m.visuals)) ? m.visuals : []
      if (!rail.value) return list
      // In the side-panel chat, SuperChart is already visible beside the chat:
      // never render duplicate/embedded pro_kline citation cards in this narrow surface.
      return list.filter((v) => !(v && v.mode === 'cite_widget' && v.widget_type === 'pro_kline'))
    }

    onMounted(() => {
      const root = rootEl.value
      if (!root) return
      const els = {
        chatlog: root.querySelector('.chatlog'),
        askInput: root.querySelector('.composer-box textarea'),
        attachInput: root.querySelector('.attach-input'),
        modelWrap: root.querySelector('.model-wrap'),
      }
      ctx.registerChatHost(props.host, els)
      if (!rail.value) {
        if (ctx.chatwrapEl) ctx.chatwrapEl.value = root
      } else {
        ctx.toggleRailHistory = toggleRailHist
      }
    })

    onBeforeUnmount(() => {
      ctx.unregisterChatHost(props.host)
      if (!rail.value && ctx.chatwrapEl && ctx.chatwrapEl.value === rootEl.value) {
        ctx.chatwrapEl.value = null
      }
      if (rail.value && ctx.toggleRailHistory === toggleRailHist) {
        ctx.toggleRailHistory = null
      }
    })

    if (props.host === 'main') {
      watch(() => ctx.tab && ctx.tab.value, (v) => {
        if (v === 'ask') ctx.setActiveChatHost('main')
      })
    }

    return {
      ...ctx,
      rootEl,
      rail,
      host: props.host,
      railHistOpen,
      toggleRailHist,
      closeRailHist,
      newChatRail,
      closeRail,
      railVisuals,
    }
  },
  template: `
        <div ref="rootEl" class="chatwrap" :class="{ 'is-rail': rail, 'bw-inline-open': !rail && askBrowserOpen }">
          <!-- 轻量会话上下文顶栏 -->
          <header class="chat-topbar">
            <div class="chat-topbar-left">
              <template v-if="!rail">
                <ui-tooltip :title="chatSiderOpen ? L('Hide Sessions', '收起会话栏') : L('Show Sessions', '展开会话栏')">
                  <button type="button"
                          :class="['chat-tb-btn', chatSiderOpen ? 'on' : '']"
                          :aria-label="chatSiderOpen ? '收起会话栏' : '展开会话栏'"
                          :aria-pressed="chatSiderOpen"
                          @click="toggleChatSider">
                    <span class="icon-svg" v-html="ICO.panelLeft"></span>
                  </button>
                </ui-tooltip>
                <ui-tooltip v-if="!chatSiderOpen" title="新建会话">
                  <button type="button" class="chat-tb-btn" aria-label="新建会话" @click="newChat">
                    <span class="icon-svg" v-html="ICO.plus"></span>
                  </button>
                </ui-tooltip>
                <span class="chat-tb-title" :title="activeChatTitle">{{ activeChatTitle }}</span>
              </template>
              <template v-else>
                <ui-tooltip :title="railHistOpen ? '返回对话' : '切换会话'">
                  <button type="button"
                          :class="['chat-tb-btn', railHistOpen ? 'on' : '']"
                          aria-label="切换会话"
                          :aria-pressed="railHistOpen"
                          @click="toggleRailHist">
                    <span class="icon-svg" v-html="railHistOpen ? ICO.left : ICO.panelLeft"></span>
                  </button>
                </ui-tooltip>
                <ui-tooltip title="新建会话">
                  <button type="button" class="chat-tb-btn" aria-label="新建会话" @click="newChatRail">
                    <span class="icon-svg" v-html="ICO.plus"></span>
                  </button>
                </ui-tooltip>
                <button type="button" class="chat-tb-title chat-tb-title-btn" :title="activeChatTitle" @click="toggleRailHist">
                  <span class="chat-tb-title-text">{{ activeChatTitle }}</span>
                  <span class="chat-tb-title-caret" v-html="ICO.caret"></span>
                </button>
              </template>
            </div>
            <div class="chat-topbar-right">
              <template v-if="!rail">
                <ui-tooltip :title="askBrowserBtnTooltip">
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
                </ui-tooltip>
              </template>
              <template v-else>
                <ui-tooltip :title="L('Close', '关闭')">
                  <button type="button" class="chat-tb-btn" aria-label="关闭 AI 对话" @click="closeRail">
                    <span class="icon-svg" v-html="ICO.close"></span>
                  </button>
                </ui-tooltip>
              </template>
            </div>
          </header>

          <!-- 协同浏览器：保持原有顶部展开位置与完整功能不变 -->
          <div v-if="!rail" :class="['ask-bw-dock', askBrowserOpen ? 'open' : '', askBwDragging ? 'is-dragging' : '']"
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
              <div class="chatlog aui-scroll-fade"
                   @scroll.passive="onChatlogScroll"
                   @wheel.passive="onChatlogWheel"
                   @touchstart.passive="onChatlogTouchStart"
                   @touchmove.passive="onChatlogTouchMove"
                   @touchend.passive="onChatlogTouchEnd">
            <div v-for="(m, i) in messages" :key="m.id || ('i' + i)" :class="['msg', 'group/msg', m.role, m.streaming ? 'is-streaming' : '']" :style="msgDelay(i, messages.length)">
              <div class="bubble">
                <div v-if="m.files && m.files.length" class="msg-files">
                  <span v-for="(f, fi) in m.files" :key="fi" class="msg-file">{{ f.name }}</span>
                </div>
                <ai-reasoning
                  v-if="m.role === 'assistant' && ((m.reasoningSteps && m.reasoningSteps.length) || m.reasoning)"
                  :steps="m.reasoningSteps || []"
                  :text="m.reasoning || ''"
                  :streaming="!!m.streaming"
                />
                <ai-chain-of-thought
                  v-if="m.role === 'assistant' && m.tools && m.tools.length"
                  :tools="m.tools"
                  :streaming="!!m.streaming"
                  :tool-label="toolLabel"
                  :tool-meta="toolMeta"
                />
                <div v-if="m.error" class="chat-error">{{ m.error }}</div>
                <div v-if="m.role === 'assistant' && !m.ask && (m.streaming || m.content)"
                     class="answer-text"
                     :ref="(el) => bindAnswer(m, el, host)"
                     @click="onAnswerClick($event, m)"
                     @mouseover="onAnswerMouseover($event, m)"
                     @mouseout="onAnswerMouseout($event)"></div>
                <div v-else-if="m.content" class="answer-text"
                     v-html="renderAnswer(m.content, m)"
                     @click="onAnswerClick($event, m)"
                     @mouseover="onAnswerMouseover($event, m)"
                     @mouseout="onAnswerMouseout($event)"></div>
                <div v-else-if="m.stopped && !m.streaming && !m.ask" class="hint">已停止</div>
                <div v-if="railVisuals(m).length" class="chat-vis-list">
                  <lazy-chat-visual v-for="(vis, vi) in railVisuals(m)" :key="vis.id || ('vis-' + vi)"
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
                <ai-ask-card
                  v-if="m.ask && m.ask.questions && m.ask.questions.length"
                  :message="m"
                  :asking="asking"
                  :current-questions="askCurrentQs(m)"
                  :is-picked="askPicked"
                  :is-other-on="askOtherOn"
                  :step-done="askStepDone(m)"
                  :is-last-step="askLastStep(m)"
                  @toggle-opt="toggleAskOpt"
                  @pick-other="pickAskOther"
                  @prev="prevAsk"
                  @next="nextAsk"
                />
                <ai-sources
                  v-if="m.role === 'assistant' && (displaySources(m).length || (m.webSources && m.webSources.length))"
                  :doc-sources="displaySources(m)"
                  :web-sources="m.webSources || []"
                  @open-doc="(s) => openDoc(s.doc_id, s.chunk_id)"
                  @open-web="(url) => openWebSource(url)"
                />
                <ai-message-actions
                  v-if="m.role === 'assistant' && !m.streaming && m.content"
                  :content="m.content"
                  :can-regenerate="!asking && i === messages.length - 1"
                  :always-visible="i === messages.length - 1"
                  @regenerate="regenerateAssistantMsg(i)"
                />
              </div>
            </div>
          </div>
          </aui-scroll-fade>
          <ai-citation-card
            :citation="hoveredCitation"
            @enter="keepCitationOpen"
            @leave="closeCitationSoon"
            @open="openHoveredCitation"
          />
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
              <transition name="continue-fade-up">
                <button v-if="canContinueChat"
                        type="button"
                        class="composer-continue-btn"
                        aria-label="继续生成"
                        @click="continueInterruptedChat">
                  <svg class="composer-continue-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M5 3.5 12 8l-7 4.5V3.5Z"/>
                  </svg>
                  <span>Continue</span>
                </button>
              </transition>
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
              <ui-textarea v-model:value="question" :auto-size="{ minRows: rail ? 2 : 3, maxRows: 6 }"
                placeholder="输入问题，Enter 发送，可直接粘贴文件"
                @keydown="onAskKeydown" />
              <div class="composer-bar">
                <ui-tooltip title="添加附件">
                  <button type="button" class="attach-btn" aria-label="添加附件" :disabled="asking" @click="pickAttach">
                    <span class="icon-svg" v-html="ICO.plus"></span>
                  </button>
                </ui-tooltip>
                <ui-tooltip :title="webSearchBtnTooltip">
                  <button type="button"
                          aria-label="联网搜索"
                          :aria-pressed="!!cfg.web_search"
                          :class="['attach-btn', 'ws-toggle-btn', cfg.web_search ? 'on' : '', cfg.web_search && !webSearchActiveReady ? 'warn' : '']"
                          @click="toggleWebSearch">
                    <span class="icon-svg" v-html="ICO.search"></span>
                  </button>
                </ui-tooltip>
                <input class="attach-input" type="file" multiple
                       accept=".xlsx,.csv,.pdf,.doc,.docx,.md,.markdown,.json,.txt,.jpg,.jpeg,.png,.tif,.tiff,.svg,.webp,.heif,.heic" @change="onAttachPicked" />
                <span class="spacer"></span>
                <div class="model-wrap">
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
                <ui-tooltip :title="asking ? '停止' : '发送'">
                  <ui-button type="primary" class="icon-btn send-btn" :aria-label="asking ? '停止生成' : '发送消息'" @click="asking ? stopAsk() : send()">
                    <template #icon>
                      <span class="icon-svg">
                        <aui-icon-swap :icon-key="asking ? 'stop' : 'send'" :html="asking ? ICO.stop : ICO.send" :spin="false" />
                      </span>
                    </template>
                  </ui-button>
                </ui-tooltip>
              </div>
            </div>
          </div>

          <transition name="chat-rail-hist">
            <div v-if="rail && railHistOpen" class="chat-rail-hist">
              <div class="chat-rail-hist-head">
                <ui-tooltip title="返回对话">
                  <button type="button" class="chat-tb-btn" aria-label="返回对话" @click="closeRailHist">
                    <span class="icon-svg" v-html="ICO.left"></span>
                  </button>
                </ui-tooltip>
                <span class="chat-rail-hist-title">会话</span>
                <ui-tooltip title="新建会话">
                  <button type="button" class="chat-tb-btn" aria-label="新建会话" @click="newChatRail">
                    <span class="icon-svg" v-html="ICO.plus"></span>
                  </button>
                </ui-tooltip>
              </div>
              <div class="chat-rail-hist-body">
                <div class="chat-sider-inner">
                  <chat-session-list host="rail" force-search :show-head="false"
                                     @picked="closeRailHist" @navigated="closeRailHist" />
                </div>
              </div>
            </div>
          </transition>
        </div>
`,
}
