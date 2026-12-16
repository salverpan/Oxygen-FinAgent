import { useO2Context } from '../core/context.js'
import { ChatSurface } from './chat_surface.js'
import { ChatSessionList } from './chat_session_list.js'

export const ChatView = {
  name: 'ChatView',
  components: { ChatSurface, ChatSessionList },
  setup() {
    return useO2Context()
  },
  template: `
      <div class="chat-layout">
        <!-- 问答专属可折叠会话侧栏（离开问答页即自动释放空间，消除全站双侧栏） -->
        <aside class="chat-sider"
               :class="{
                 'is-collapsed': !chatSiderOpen,
                 'sider-inbox': cfg.ui_density === 'compact'
               }"
               aria-label="会话列表">
          <div class="chat-sider-inner">
            <chat-session-list host="main" />
          </div>
        </aside>

        <chat-surface host="main" />
      </div>
`,
}
