import { useO2Context } from '../core/context.js'

export const ChatSessionList = {
  name: 'ChatSessionList',
  props: {
    host: { type: String, default: 'main' },
    forceSearch: { type: Boolean, default: false },
    showHead: { type: Boolean, default: true },
  },
  emits: ['picked', 'navigated'],
  setup(props, { emit }) {
    const ctx = useO2Context()
    const stayInPanel = () => props.host === 'rail'
    function pickChat(c) {
      ctx.openHistChat(c, { stay: stayInPanel() })
      emit('picked', c)
    }
    function createChat() {
      ctx.newChat({ stay: stayInPanel() })
      emit('navigated')
    }
    function removeChat(id) {
      ctx.deleteSessionById(id)
    }
    return { ...ctx, pickChat, createChat, removeChat }
  },
  template: `
<section class="hist chat-hist">
  <div v-if="forceSearch || cfg.ui_density === 'compact'" class="sider-quick-actions">
    <div class="sider-search-row">
      <span class="sider-search-ico" v-html="ICO.search"></span>
      <input v-model="histSearchQuery" type="text" class="sider-search-input" aria-label="搜索会话" placeholder="搜索会话…" />
      <button v-if="histSearchQuery" type="button" class="sider-search-clear" aria-label="清空搜索" @click="histSearchQuery = ''">×</button>
    </div>
  </div>
  <div v-if="showHead" class="hist-head">
    <span class="hist-head-label">{{ cfg.ui_density === 'compact' ? '最近' : '会话' }}</span>
    <span class="hist-head-actions">
      <aui-tooltip title="新建会话">
        <button type="button" class="hist-tool" aria-label="新建会话" @click="createChat">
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
                 :title="c.title" @click="pickChat(c)" @keydown.enter.prevent="pickChat(c)">
              <div class="inbox-item-top">
                <span class="inbox-item-title">{{ c.title || '新对话' }}</span>
                <matrix-loader v-if="runningIds[c.id]" />
                <span v-else class="hist-item-acts">
                  <aui-pinned-trigger as-child>
                    <button type="button" class="hist-pin-btn on" title="取消置顶" aria-label="取消置顶" @click.stop v-html="ICO.pin"></button>
                  </aui-pinned-trigger>
                  <button type="button" class="hist-del-btn" title="删除对话" aria-label="删除对话" @click.stop="removeChat(c.id)" v-html="ICO.trash"></button>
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
                 :title="c.title" @click="pickChat(c)" @keydown.enter.prevent="pickChat(c)">
              <div class="inbox-item-top">
                <span class="inbox-item-title">{{ c.title || '新对话' }}</span>
                <matrix-loader v-if="runningIds[c.id]" />
                <span v-else class="hist-item-acts">
                  <aui-pinned-trigger as-child>
                    <button type="button" class="hist-pin-btn" title="置顶会话" aria-label="置顶会话" @click.stop v-html="ICO.pin"></button>
                  </aui-pinned-trigger>
                  <button type="button" class="hist-del-btn" title="删除对话" aria-label="删除对话" @click.stop="removeChat(c.id)" v-html="ICO.trash"></button>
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
    <div v-if="!filteredSessionChats.length" class="hist-empty">{{ histSearchQuery ? '暂无匹配会话' : '暂无历史对话' }}</div>
    <aui-pinned-list v-else class="aui-pinned-list" @pinned-change="togglePinSessionById">
      <aui-pinned-group>
        <aui-pinned-label :show="pinnedFilteredChats.length > 0" class="aui-pinned-label">已置顶</aui-pinned-label>
        <aui-pinned-items class="aui-pinned-items">
          <aui-pinned-item v-for="c in pinnedFilteredChats" :key="c.id" :id="c.id" custom-trigger>
            <div role="button" tabindex="0" :class="['hist-item', c.id === chatId ? 'on' : '']"
                 :title="c.title" @click="pickChat(c)" @keydown.enter.prevent="pickChat(c)">
              <span class="hist-title">{{ c.title || '新对话' }}</span>
              <matrix-loader v-if="runningIds[c.id]" />
              <span v-else class="hist-item-acts">
                <aui-pinned-trigger as-child>
                  <button type="button" class="hist-pin-btn on" title="取消置顶" aria-label="取消置顶" @click.stop v-html="ICO.pin"></button>
                </aui-pinned-trigger>
                <button type="button" class="hist-del-btn" title="删除对话" aria-label="删除对话" @click.stop="removeChat(c.id)" v-html="ICO.trash"></button>
              </span>
            </div>
          </aui-pinned-item>
        </aui-pinned-items>
      </aui-pinned-group>
      <aui-unpinned-group>
        <aui-pinned-label :show="pinnedFilteredChats.length > 0 && unpinnedFilteredChats.length > 0" class="aui-pinned-label">全部会话</aui-pinned-label>
        <aui-pinned-items class="aui-pinned-items">
          <aui-pinned-item v-for="c in unpinnedFilteredChats" :key="c.id" :id="c.id" custom-trigger>
            <div role="button" tabindex="0" :class="['hist-item', c.id === chatId ? 'on' : '']"
                 :title="c.title" @click="pickChat(c)" @keydown.enter.prevent="pickChat(c)">
              <span class="hist-title">{{ c.title || '新对话' }}</span>
              <matrix-loader v-if="runningIds[c.id]" />
              <span v-else class="hist-item-acts">
                <aui-pinned-trigger as-child>
                  <button type="button" class="hist-pin-btn" title="置顶会话" aria-label="置顶会话" @click.stop v-html="ICO.pin"></button>
                </aui-pinned-trigger>
                <button type="button" class="hist-del-btn" title="删除对话" aria-label="删除对话" @click.stop="removeChat(c.id)" v-html="ICO.trash"></button>
              </span>
            </div>
          </aui-pinned-item>
        </aui-pinned-items>
      </aui-unpinned-group>
    </aui-pinned-list>
  </div>
</section>
`,
}
