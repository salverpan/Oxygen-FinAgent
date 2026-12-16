import{b as p}from"./chunk-5DD6MXUE.js";import{B as h,K as m,e as u,s as b,v}from"./chunk-D4K3IWQY.js";var g={name:"ChatSessionList",props:{host:{type:String,default:"main"},forceSearch:{type:Boolean,default:!1},showHead:{type:Boolean,default:!0}},emits:["picked","navigated"],setup(s,{emit:c}){let t=p(),n=()=>s.host==="rail";function i(l){t.openHistChat(l,{stay:n()}),c("picked",l)}function a(){t.newChat({stay:n()}),c("navigated")}function o(l){t.deleteSessionById(l)}return{...t,pickChat:i,createChat:a,removeChat:o}},template:`
<section class="hist chat-hist">
  <div v-if="forceSearch || cfg.ui_density === 'compact'" class="sider-quick-actions">
    <div class="sider-search-row">
      <span class="sider-search-ico" v-html="ICO.search"></span>
      <input v-model="histSearchQuery" type="text" class="sider-search-input" aria-label="\u641C\u7D22\u4F1A\u8BDD" placeholder="\u641C\u7D22\u4F1A\u8BDD\u2026" />
      <button v-if="histSearchQuery" type="button" class="sider-search-clear" aria-label="\u6E05\u7A7A\u641C\u7D22" @click="histSearchQuery = ''">\xD7</button>
    </div>
  </div>
  <div v-if="showHead" class="hist-head">
    <span class="hist-head-label">{{ cfg.ui_density === 'compact' ? '\u6700\u8FD1' : '\u4F1A\u8BDD' }}</span>
    <span class="hist-head-actions">
      <aui-tooltip title="\u65B0\u5EFA\u4F1A\u8BDD">
        <button type="button" class="hist-tool" aria-label="\u65B0\u5EFA\u4F1A\u8BDD" @click="createChat">
          <span class="nav-ico" v-html="ICO.plus"></span>
        </button>
      </aui-tooltip>
    </span>
  </div>

  <!-- \u6536\u4EF6\u7BB1\u6A21\u5F0F (PinnedList \u8DE8\u7EC4\u98DE\u79FB) -->
  <div v-if="cfg.ui_density === 'compact'" class="hist-scroll inbox-scroll">
    <div v-if="!filteredSessionChats.length" class="hist-empty">\u6682\u65E0\u5339\u914D\u4F1A\u8BDD</div>
    <aui-pinned-list v-else class="aui-pinned-list" @pinned-change="togglePinSessionById">
      <aui-pinned-group>
        <aui-pinned-label :show="pinnedFilteredChats.length > 0" class="aui-pinned-label">\u5DF2\u7F6E\u9876</aui-pinned-label>
        <aui-pinned-items class="aui-pinned-items">
          <aui-pinned-item v-for="c in pinnedFilteredChats" :key="c.id" :id="c.id" custom-trigger>
            <div role="button" tabindex="0" :class="['inbox-item', c.id === chatId ? 'on' : '']"
                 :title="c.title" @click="pickChat(c)" @keydown.enter.prevent="pickChat(c)">
              <div class="inbox-item-top">
                <span class="inbox-item-title">{{ c.title || '\u65B0\u5BF9\u8BDD' }}</span>
                <matrix-loader v-if="runningIds[c.id]" />
                <span v-else class="hist-item-acts">
                  <aui-pinned-trigger as-child>
                    <button type="button" class="hist-pin-btn on" title="\u53D6\u6D88\u7F6E\u9876" aria-label="\u53D6\u6D88\u7F6E\u9876" @click.stop v-html="ICO.pin"></button>
                  </aui-pinned-trigger>
                  <button type="button" class="hist-del-btn" title="\u5220\u9664\u5BF9\u8BDD" aria-label="\u5220\u9664\u5BF9\u8BDD" @click.stop="removeChat(c.id)" v-html="ICO.trash"></button>
                </span>
              </div>
              <div class="inbox-item-sub">
                <span class="inbox-item-proj">{{ convTurnCount(c) }} \u8F6E\u5BF9\u8BDD</span>
                <span class="inbox-item-time">{{ convRelTime(c.activeAt || c.createdAt) }}</span>
              </div>
            </div>
          </aui-pinned-item>
        </aui-pinned-items>
      </aui-pinned-group>
      <aui-unpinned-group>
        <aui-pinned-label :show="pinnedFilteredChats.length > 0 && unpinnedFilteredChats.length > 0" class="aui-pinned-label">\u6700\u8FD1</aui-pinned-label>
        <aui-pinned-items class="aui-pinned-items">
          <aui-pinned-item v-for="c in unpinnedFilteredChats" :key="c.id" :id="c.id" custom-trigger>
            <div role="button" tabindex="0" :class="['inbox-item', c.id === chatId ? 'on' : '']"
                 :title="c.title" @click="pickChat(c)" @keydown.enter.prevent="pickChat(c)">
              <div class="inbox-item-top">
                <span class="inbox-item-title">{{ c.title || '\u65B0\u5BF9\u8BDD' }}</span>
                <matrix-loader v-if="runningIds[c.id]" />
                <span v-else class="hist-item-acts">
                  <aui-pinned-trigger as-child>
                    <button type="button" class="hist-pin-btn" title="\u7F6E\u9876\u4F1A\u8BDD" aria-label="\u7F6E\u9876\u4F1A\u8BDD" @click.stop v-html="ICO.pin"></button>
                  </aui-pinned-trigger>
                  <button type="button" class="hist-del-btn" title="\u5220\u9664\u5BF9\u8BDD" aria-label="\u5220\u9664\u5BF9\u8BDD" @click.stop="removeChat(c.id)" v-html="ICO.trash"></button>
                </span>
              </div>
              <div class="inbox-item-sub">
                <span class="inbox-item-proj">{{ convTurnCount(c) }} \u8F6E\u5BF9\u8BDD</span>
                <span class="inbox-item-time">{{ convRelTime(c.activeAt || c.createdAt) }}</span>
              </div>
            </div>
          </aui-pinned-item>
        </aui-pinned-items>
      </aui-unpinned-group>
    </aui-pinned-list>
  </div>

  <!-- \u6807\u51C6\u4FA7\u8FB9\u4F1A\u8BDD\u5217\u8868\u6A21\u5F0F (PinnedList \u8DE8\u7EC4\u98DE\u79FB) -->
  <div v-else class="hist-scroll">
    <div v-if="!filteredSessionChats.length" class="hist-empty">{{ histSearchQuery ? '\u6682\u65E0\u5339\u914D\u4F1A\u8BDD' : '\u6682\u65E0\u5386\u53F2\u5BF9\u8BDD' }}</div>
    <aui-pinned-list v-else class="aui-pinned-list" @pinned-change="togglePinSessionById">
      <aui-pinned-group>
        <aui-pinned-label :show="pinnedFilteredChats.length > 0" class="aui-pinned-label">\u5DF2\u7F6E\u9876</aui-pinned-label>
        <aui-pinned-items class="aui-pinned-items">
          <aui-pinned-item v-for="c in pinnedFilteredChats" :key="c.id" :id="c.id" custom-trigger>
            <div role="button" tabindex="0" :class="['hist-item', c.id === chatId ? 'on' : '']"
                 :title="c.title" @click="pickChat(c)" @keydown.enter.prevent="pickChat(c)">
              <span class="hist-title">{{ c.title || '\u65B0\u5BF9\u8BDD' }}</span>
              <matrix-loader v-if="runningIds[c.id]" />
              <span v-else class="hist-item-acts">
                <aui-pinned-trigger as-child>
                  <button type="button" class="hist-pin-btn on" title="\u53D6\u6D88\u7F6E\u9876" aria-label="\u53D6\u6D88\u7F6E\u9876" @click.stop v-html="ICO.pin"></button>
                </aui-pinned-trigger>
                <button type="button" class="hist-del-btn" title="\u5220\u9664\u5BF9\u8BDD" aria-label="\u5220\u9664\u5BF9\u8BDD" @click.stop="removeChat(c.id)" v-html="ICO.trash"></button>
              </span>
            </div>
          </aui-pinned-item>
        </aui-pinned-items>
      </aui-pinned-group>
      <aui-unpinned-group>
        <aui-pinned-label :show="pinnedFilteredChats.length > 0 && unpinnedFilteredChats.length > 0" class="aui-pinned-label">\u5168\u90E8\u4F1A\u8BDD</aui-pinned-label>
        <aui-pinned-items class="aui-pinned-items">
          <aui-pinned-item v-for="c in unpinnedFilteredChats" :key="c.id" :id="c.id" custom-trigger>
            <div role="button" tabindex="0" :class="['hist-item', c.id === chatId ? 'on' : '']"
                 :title="c.title" @click="pickChat(c)" @keydown.enter.prevent="pickChat(c)">
              <span class="hist-title">{{ c.title || '\u65B0\u5BF9\u8BDD' }}</span>
              <matrix-loader v-if="runningIds[c.id]" />
              <span v-else class="hist-item-acts">
                <aui-pinned-trigger as-child>
                  <button type="button" class="hist-pin-btn" title="\u7F6E\u9876\u4F1A\u8BDD" aria-label="\u7F6E\u9876\u4F1A\u8BDD" @click.stop v-html="ICO.pin"></button>
                </aui-pinned-trigger>
                <button type="button" class="hist-del-btn" title="\u5220\u9664\u5BF9\u8BDD" aria-label="\u5220\u9664\u5BF9\u8BDD" @click.stop="removeChat(c.id)" v-html="ICO.trash"></button>
              </span>
            </div>
          </aui-pinned-item>
        </aui-pinned-items>
      </aui-unpinned-group>
    </aui-pinned-list>
  </div>
</section>
`};var I={name:"ChatSurface",components:{ChatSessionList:g},props:{host:{type:String,default:"main"},narrow:{type:Boolean,default:!1}},emits:["close"],setup(s,{emit:c}){let t=p(),n=u(null),i=u(!1),a=m(()=>s.host==="rail"||s.narrow);function o(){a.value&&(i.value=!i.value)}function l(){i.value=!1}function k(){t.newChat({stay:!0}),i.value=!1}function w(){c("close")}function f(e){let r=e&&Array.isArray(e.visuals)?e.visuals:[];return a.value?r.filter(d=>!(d&&d.mode==="cite_widget"&&d.widget_type==="pro_kline")):r}return b(()=>{let e=n.value;if(!e)return;let r={chatlog:e.querySelector(".chatlog"),askInput:e.querySelector(".composer-box textarea")||e.querySelector(".composer-box .ant-input"),attachInput:e.querySelector(".attach-input"),modelWrap:e.querySelector(".model-wrap")};t.registerChatHost(s.host,r),a.value?t.toggleRailHistory=o:t.chatwrapEl&&(t.chatwrapEl.value=e)}),v(()=>{t.unregisterChatHost(s.host),!a.value&&t.chatwrapEl&&t.chatwrapEl.value===n.value&&(t.chatwrapEl.value=null),a.value&&t.toggleRailHistory===o&&(t.toggleRailHistory=null)}),s.host==="main"&&h(()=>t.tab&&t.tab.value,e=>{e==="ask"&&t.setActiveChatHost("main")}),{...t,rootEl:n,rail:a,host:s.host,railHistOpen:i,toggleRailHist:o,closeRailHist:l,newChatRail:k,closeRail:w,railVisuals:f}},template:`
        <div ref="rootEl" class="chatwrap" :class="{ 'is-rail': rail, 'bw-inline-open': !rail && askBrowserOpen }">
          <!-- \u8F7B\u91CF\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u9876\u680F -->
          <header class="chat-topbar">
            <div class="chat-topbar-left">
              <template v-if="!rail">
                <aui-tooltip :title="chatSiderOpen ? L('Hide Sessions', '\u6536\u8D77\u4F1A\u8BDD\u680F') : L('Show Sessions', '\u5C55\u5F00\u4F1A\u8BDD\u680F')">
                  <button type="button"
                          :class="['chat-tb-btn', chatSiderOpen ? 'on' : '']"
                          :aria-label="chatSiderOpen ? '\u6536\u8D77\u4F1A\u8BDD\u680F' : '\u5C55\u5F00\u4F1A\u8BDD\u680F'"
                          :aria-pressed="chatSiderOpen"
                          @click="toggleChatSider">
                    <span class="icon-svg" v-html="ICO.panelLeft"></span>
                  </button>
                </aui-tooltip>
                <aui-tooltip v-if="!chatSiderOpen" title="\u65B0\u5EFA\u4F1A\u8BDD">
                  <button type="button" class="chat-tb-btn" aria-label="\u65B0\u5EFA\u4F1A\u8BDD" @click="newChat">
                    <span class="icon-svg" v-html="ICO.plus"></span>
                  </button>
                </aui-tooltip>
                <span class="chat-tb-title" :title="activeChatTitle">{{ activeChatTitle }}</span>
              </template>
              <template v-else>
                <aui-tooltip :title="railHistOpen ? '\u8FD4\u56DE\u5BF9\u8BDD' : '\u5207\u6362\u4F1A\u8BDD'">
                  <button type="button"
                          :class="['chat-tb-btn', railHistOpen ? 'on' : '']"
                          aria-label="\u5207\u6362\u4F1A\u8BDD"
                          :aria-pressed="railHistOpen"
                          @click="toggleRailHist">
                    <span class="icon-svg" v-html="railHistOpen ? ICO.left : ICO.panelLeft"></span>
                  </button>
                </aui-tooltip>
                <aui-tooltip title="\u65B0\u5EFA\u4F1A\u8BDD">
                  <button type="button" class="chat-tb-btn" aria-label="\u65B0\u5EFA\u4F1A\u8BDD" @click="newChatRail">
                    <span class="icon-svg" v-html="ICO.plus"></span>
                  </button>
                </aui-tooltip>
                <button type="button" class="chat-tb-title chat-tb-title-btn" :title="activeChatTitle" @click="toggleRailHist">
                  <span class="chat-tb-title-text">{{ activeChatTitle }}</span>
                  <span class="chat-tb-title-caret" v-html="ICO.caret"></span>
                </button>
              </template>
            </div>
            <div class="chat-topbar-right">
              <template v-if="!rail">
                <aui-tooltip :title="askBrowserBtnTooltip">
                  <button type="button"
                          aria-label="\u534F\u540C\u6D4F\u89C8\u5668"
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
              </template>
              <template v-else>
                <aui-tooltip :title="L('Close', '\u5173\u95ED')">
                  <button type="button" class="chat-tb-btn" aria-label="\u5173\u95ED AI \u5BF9\u8BDD" @click="closeRail">
                    <span class="icon-svg" v-html="ICO.close"></span>
                  </button>
                </aui-tooltip>
              </template>
            </div>
          </header>

          <!-- \u534F\u540C\u6D4F\u89C8\u5668\uFF1A\u4FDD\u6301\u539F\u6709\u9876\u90E8\u5C55\u5F00\u4F4D\u7F6E\u4E0E\u5B8C\u6574\u529F\u80FD\u4E0D\u53D8 -->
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
                     title="\u62D6\u52A8\u8FB9\u6846\u4E2D\u5FC3\u7B49\u6BD4\u4F8B\u7F29\u653E"
                     @pointerdown.stop.prevent="onAskBwResizeStart(dir, $event)"></div>
                <div class="ask-bw-clip">
                  <div class="ask-bw-top">
                    <div class="ask-bw-navs">
                      <button type="button" class="bw-btn" title="\u540E\u9000"
                              :disabled="!activeBrowserTab || !activeBrowserTab.canGoBack"
                              @click="browserBack" v-html="ICO.left"></button>
                      <button type="button" class="bw-btn" title="\u524D\u8FDB"
                              :disabled="!activeBrowserTab || !activeBrowserTab.canGoForward"
                              @click="browserForward" v-html="ICO.send"></button>
                      <button type="button" class="bw-btn"
                              :title="activeBrowserTab && activeBrowserTab.loading ? '\u505C\u6B62\u52A0\u8F7D' : '\u5237\u65B0'"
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
                        <span class="ask-bw-tabpill-title">{{ bt.title || '\u65B0\u6807\u7B7E\u9875' }}</span>
                        <button v-if="browserState.tabs.length > 1" type="button" class="ask-bw-tabpill-x"
                                title="\u5173\u95ED\u6807\u7B7E\u9875" @click.stop="closeBrowserTab(bt.id)" v-html="ICO.close"></button>
                      </div>
                      <button type="button" class="bw-btn" title="\u65B0\u5EFA\u6807\u7B7E\u9875"
                              @click="newBrowserTab()" v-html="ICO.plus"></button>
                    </div>
                    <input class="ask-bw-url"
                           v-model="browserUrlInput"
                           placeholder="\u8F93\u5165\u7F51\u5740\u6216\u641C\u7D22\u8BCD\uFF0C\u6309 Enter \u8BBF\u95EE"
                           @focus="onBrowserUrlFocus($event)"
                           @blur="onBrowserUrlBlur"
                           @keydown.enter.prevent="submitBrowserUrl" />
                    <div class="ask-bw-zoom" title="\u89C6\u56FE\u7F29\u653E">
                      <button type="button" class="ask-bw-zoom-btn" aria-label="\u7F29\u5C0F" :disabled="askBwScale <= 0.65" @click="stepAskBwScale(-0.1)">\u2212</button>
                      <button type="button" class="ask-bw-zoom-val" aria-label="\u91CD\u7F6E\u7F29\u653E" @click="resetAskBwScale">{{ Math.round(askBwScale * 100) }}%</button>
                      <button type="button" class="ask-bw-zoom-btn" aria-label="\u653E\u5927" :disabled="askBwScale >= 1.35" @click="stepAskBwScale(0.1)">+</button>
                    </div>
                    <button type="button" class="bw-btn" title="\u6536\u8D77\u6D4F\u89C8\u5668" aria-label="\u6536\u8D77\u6D4F\u89C8\u5668"
                            @click="closeAskBrowserByUser" v-html="ICO.close"></button>
                  </div>
                  <div v-if="browserState.coPanel.waitingHuman" class="ask-bw-human-bar">
                    <div class="ask-bw-human-info">
                      <span class="ask-bw-human-text">{{ browserState.coPanel.humanReason || '\u9700\u8981\u60A8\u5B8C\u6210\u9875\u9762\u9A8C\u8BC1\u6216\u767B\u5F55' }}</span>
                    </div>
                    <button type="button" class="ask-bw-human-btn" @click="confirmHumanBrowserDone">\u7EE7\u7EED</button>
                  </div>
                  <div class="ask-bw-frame">
                    <div class="ask-bw-stage" ref="askBrowserStage">
                      <img v-if="hasNativeBrowser && (browserOccluded || askBwTransitioning) && browserPreviewUrl"
                           :src="browserPreviewUrl" class="bw-freeze" alt="" />
                      <div v-else-if="!hasNativeBrowser" class="bw-fallback">
                        <div class="bw-fallback-card">
                          <h3>\u5728\u684C\u9762\u7A97\u53E3\u4E2D\u4F7F\u7528\u534F\u540C\u6D4F\u89C8\u5668</h3>
                          <p>\u901A\u8FC7\u684C\u9762\u7AEF\u542F\u52A8\u540E\uFF0C\u6B64\u7A97\u53E3\u5C06\u6302\u8F7D 16:9 \u539F\u751F\u6D4F\u89C8\u5668\u89C6\u56FE\uFF0C\u652F\u6301 AI \u4E0E\u60A8\u540C\u5C4F\u534F\u540C\u64CD\u4F5C\u3002</p>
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
                     :ref="(el) => bindAnswer(m, el, host)"
                     @click="onAnswerClick($event, m)"></div>
                <div v-else-if="m.content" class="answer-text"
                     v-html="renderAnswer(m.content, m)"
                     @click="onAnswerClick($event, m)"></div>
                <div v-else-if="m.stopped && !m.streaming && !m.ask" class="hint">\u5DF2\u505C\u6B62</div>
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
                <div v-if="m.ask && m.ask.questions && m.ask.questions.length" class="ask-card">
                  <div class="ask-card-head">
                    <span>{{ m.ask.intent === 'recommend' ? L('Recommended', '\u63A8\u8350') : L('Clarification Needed', '\u8BF7\u8865\u5145\u5173\u952E\u6761\u4EF6') }}</span>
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
                          <span v-if="o.recommended" class="ask-rec">{{ L('Suggested', '\u5EFA\u8BAE') }}</span>
                        </button>
                        <button type="button" v-if="q.allow_other !== false"
                                :class="['ask-opt', askOtherOn(m, q) ? 'on' : '']"
                                :disabled="m.ask.submitted"
                                @click="pickAskOther(m, q)">{{ L('Other', '\u5176\u4ED6') }}</button>
                      </div>
                      <a-input v-if="askOtherOn(m, q)"
                               v-model:value="m.ask.otherText[q.id]"
                               class="ask-other-input"
                               :placeholder="L('Enter details\u2026', '\u8BF7\u8F93\u5165\u5177\u4F53\u60C5\u51B5')"
                               :disabled="m.ask.submitted"
                               @pressEnter="nextAsk(m)" />
                    </div>
                  </aui-step-swap>
                  <div v-if="!m.ask.submitted" class="ask-nav">
                    <a-button v-if="m.ask.questions.length > 1" :disabled="!(m.ask.step > 0)" @click="prevAsk(m)">{{ L('Previous', '\u4E0A\u4E00\u9879') }}</a-button>
                    <a-button type="primary" :disabled="!askStepDone(m) || asking" @click="nextAsk(m)">{{ askLastStep(m) ? L('Submit', '\u63D0\u4EA4') : L('Next', '\u4E0B\u4E00\u9879') }}</a-button>
                  </div>
                  <div v-else class="hint ask-done">{{ L('Submitted', '\u5DF2\u63D0\u4EA4') }}</div>
                </div>
                <div v-if="displaySources(m).length" class="srcs">
                  <aui-disclosure :open="!!m.showSrc">
                    <div style="padding-bottom:6px">
                      <div v-for="s in displaySources(m)" :key="s.n" class="src" role="button" tabindex="0"
                           @click="openDoc(s.doc_id, s.chunk_id)" @keydown.enter.prevent="openDoc(s.doc_id, s.chunk_id)">
                        <span class="src-n">\u3014{{ s.n }}\u3015</span>
                        <span class="src-head">
                          <b>{{ s.title }}</b>
                          <span v-if="s.doc_no" class="docno"> {{ s.doc_no }}</span>
                          <span v-if="s.article" class="loc"> {{ s.article }}</span>
                          <span v-if="s.page" class="loc"> \xB7 \u7B2C {{ s.page }} \u9875</span>
                        </span>
                        <div class="src-text">{{ s.text }}</div>
                      </div>
                    </div>
                  </aui-disclosure>
                  <div class="srcs-head" role="button" tabindex="0" :aria-expanded="!!m.showSrc"
                       @click="toggleSrc(m)" @keydown.enter.prevent="toggleSrc(m)">
                    <span :class="['srcs-chev', m.showSrc ? 'open' : '']" v-html="ICO.chevron"></span>
                    <span>\u4F9D\u636E {{ displaySources(m).length }} \u6761</span>
                    <span class="hint">{{ m.showSrc ? '\u6536\u8D77' : '\u5C55\u5F00' }}</span>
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
                          <span v-if="ws.cited" class="web-src-badge">\u5DF2\u5F15\u7528</span>
                        </div>
                        <div class="web-src-meta">
                          <span>{{ ws.site || webSourceHost(ws.url) }}</span>
                          <span v-if="ws.date">\xB7 {{ ws.date }}</span>
                          <span v-if="ws.score != null">\xB7 \u76F8\u5173\u5EA6 {{ ws.score }}</span>
                        </div>
                        <div v-if="ws.snippet" class="src-text">{{ ws.snippet }}</div>
                      </div>
                    </div>
                  </aui-disclosure>
                  <div class="srcs-head" role="button" tabindex="0" :aria-expanded="!!m.showWebSrc"
                       @click="toggleWebSrc(m)" @keydown.enter.prevent="toggleWebSrc(m)">
                    <span :class="['srcs-chev', m.showWebSrc ? 'open' : '']" v-html="ICO.chevron"></span>
                    <span>\u8054\u7F51\u6765\u6E90 {{ m.webSources.length }} \u6761</span>
                    <span v-if="citedWebCount(m)" class="web-src-cited-pill">\u5F15\u7528 {{ citedWebCount(m) }}</span>
                    <span class="hint">{{ m.showWebSrc ? '\u6536\u8D77' : '\u5C55\u5F00' }}</span>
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
                        title="\u56DE\u5230\u5E95\u90E8"
                        aria-label="\u56DE\u5230\u5E95\u90E8"
                        @click="scrollChatToBottom">
                  <span class="chat-scroll-bottom-ico" v-html="ICO.scrollDown" aria-hidden="true"></span>
                </button>
              </transition>
              <transition name="continue-fade-up">
                <button v-if="canContinueChat"
                        type="button"
                        class="composer-continue-btn"
                        aria-label="\u7EE7\u7EED\u751F\u6210"
                        @click="continueInterruptedChat">
                  <svg class="composer-continue-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M5 3.5 12 8l-7 4.5V3.5Z"/>
                  </svg>
                  <span>Continue</span>
                </button>
              </transition>
              <div v-if="currentQueued.length" class="qf-dock" :aria-label="L('Waiting Queue', '\u7B49\u5F85\u961F\u5217')">
                <div class="qf-head">
                  <div class="qf-head-left">
                    <span class="qf-dot" aria-hidden="true"></span>
                    <span class="qf-title">{{ L('Queued', '\u7B49\u5F85\u961F\u5217') }}</span>
                    <span class="qf-count ft-mono">{{ currentQueued.length }}</span>
                  </div>
                  <button v-if="currentQueued.length > 1" type="button" class="qf-clear-btn"
                          @click="clearQueuedFollowups">{{ L('Clear all', '\u6E05\u7A7A') }}</button>
                </div>
                <div class="qf-list">
                  <div v-for="(qf, idx) in currentQueued" :key="qf.id" class="qf-row">
                    <span class="qf-idx ft-mono">{{ idx + 1 }}</span>
                    <span class="qf-text" :title="qf.text" data-i18n-skip>{{ qf.text || L('Attachment / citation', '\u9644\u4EF6\u6216\u5F15\u7528') }}</span>
                    <span v-if="(qf.attachments && qf.attachments.length) || (qf.citedNews && qf.citedNews.length)" class="qf-meta ft-mono">
                      +{{ (qf.attachments ? qf.attachments.length : 0) + (qf.citedNews ? qf.citedNews.length : 0) }}
                    </span>
                    <div class="qf-acts">
                      <button type="button" class="qf-act-btn is-steer"
                              :title="L('Send now (interrupt current)', '\u7ACB\u5373\u53D1\u9001\uFF08\u6253\u65AD\u5F53\u524D\uFF09')"
                              :aria-label="L('Send now', '\u7ACB\u5373\u53D1\u9001')"
                              @click="steerQueuedFollowup(idx)">
                        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 12.5V3.5"/><path d="M4.2 7.2L8 3.4l3.8 3.8"/></svg>
                      </button>
                      <button type="button" class="qf-act-btn"
                              :title="L('Edit in composer', '\u79FB\u56DE\u8F93\u5165\u6846\u7F16\u8F91')"
                              :aria-label="L('Edit queued message', '\u7F16\u8F91\u6392\u961F\u6D88\u606F')"
                              @click="editQueuedFollowup(idx)">
                        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="M11.3 2.7a1.5 1.5 0 0 1 2.1 2.1L5.8 12.4 2.5 13.5l1.1-3.3 7.7-7.5z"/></svg>
                      </button>
                      <button type="button" class="qf-act-btn is-del"
                              :title="L('Remove', '\u79FB\u9664')"
                              :aria-label="L('Remove queued item', '\u79FB\u9664\u6392\u961F\u9879')"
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
                  <button type="button" aria-label="\u79FB\u9664\u5F15\u7528" @click="removeCitedNews(cn.id)">\xD7</button>
                </div>
              </div>
              <div v-if="attachments.length" class="attach-row">
                <div v-for="a in attachments" :key="a.id" :class="['attach-chip', a.state]" :title="a.error || a.name">
                  <span class="attach-name">{{ a.name }}</span>
                  <span v-if="a.state === 'parsing'" class="attach-pct">{{ a.percent || 0 }}%</span>
                  <button type="button" class="attach-x" aria-label="\u79FB\u9664\u9644\u4EF6" @click="removeAttach(a.id)">\xD7</button>
                </div>
              </div>
              <a-textarea v-model:value="question" :auto-size="{ minRows: rail ? 2 : 3, maxRows: 6 }"
                placeholder="\u8F93\u5165\u95EE\u9898\uFF0CEnter \u53D1\u9001\uFF0C\u53EF\u76F4\u63A5\u7C98\u8D34\u6587\u4EF6"
                @keydown="onAskKeydown" />
              <div class="composer-bar">
                <aui-tooltip title="\u6DFB\u52A0\u9644\u4EF6">
                  <button type="button" class="attach-btn" aria-label="\u6DFB\u52A0\u9644\u4EF6" :disabled="asking" @click="pickAttach">
                    <span class="icon-svg" v-html="ICO.plus"></span>
                  </button>
                </aui-tooltip>
                <aui-tooltip :title="webSearchBtnTooltip">
                  <button type="button"
                          aria-label="\u8054\u7F51\u641C\u7D22"
                          :aria-pressed="!!cfg.web_search"
                          :class="['attach-btn', 'ws-toggle-btn', cfg.web_search ? 'on' : '', cfg.web_search && !webSearchActiveReady ? 'warn' : '']"
                          @click="toggleWebSearch">
                    <span class="icon-svg" v-html="ICO.search"></span>
                  </button>
                </aui-tooltip>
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
                      <span>{{ L('Reasoning', '\u601D\u8003\u6DF1\u5EA6') }}</span>
                      <span class="mp-val">{{ effortLabel }}<span class="mp-chev" v-html="ICO.chevron"></span></span>
                    </button>
                    <button v-if="contextLabel" type="button"
                            :class="['mp-row', menuPanel === 'context' ? 'on' : '']"
                            @click="contextOptions.length > 1 && openPanel('context')">
                      <span>{{ L('Context', '\u4E0A\u4E0B\u6587') }}</span>
                      <span class="mp-val">
                        {{ contextLabel }}
                        <span v-if="contextOptions.length > 1" class="mp-chev" v-html="ICO.chevron"></span>
                      </span>
                    </button>
                    <div class="mp-hr" v-if="effortOptions.length || contextLabel"></div>
                    <button type="button" :class="['mp-row', menuPanel === 'model' ? 'on' : '']"
                            @click="openPanel('model')">
                      <span>{{ L('Model', '\u6A21\u578B') }}</span>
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
                        <input v-model="modelQuery" :placeholder="L('Search models\u2026', '\u641C\u7D22\u6A21\u578B')" />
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
                <aui-tooltip :title="asking ? '\u505C\u6B62' : '\u53D1\u9001'">
                  <a-button type="primary" class="icon-btn send-btn" :aria-label="asking ? '\u505C\u6B62\u751F\u6210' : '\u53D1\u9001\u6D88\u606F'" @click="asking ? stopAsk() : send()">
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

          <transition name="chat-rail-hist">
            <div v-if="rail && railHistOpen" class="chat-rail-hist">
              <div class="chat-rail-hist-head">
                <aui-tooltip title="\u8FD4\u56DE\u5BF9\u8BDD">
                  <button type="button" class="chat-tb-btn" aria-label="\u8FD4\u56DE\u5BF9\u8BDD" @click="closeRailHist">
                    <span class="icon-svg" v-html="ICO.left"></span>
                  </button>
                </aui-tooltip>
                <span class="chat-rail-hist-title">\u4F1A\u8BDD</span>
                <aui-tooltip title="\u65B0\u5EFA\u4F1A\u8BDD">
                  <button type="button" class="chat-tb-btn" aria-label="\u65B0\u5EFA\u4F1A\u8BDD" @click="newChatRail">
                    <span class="icon-svg" v-html="ICO.plus"></span>
                  </button>
                </aui-tooltip>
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
`};export{g as a,I as b};
