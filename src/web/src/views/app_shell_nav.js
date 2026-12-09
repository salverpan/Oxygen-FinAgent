import { useO2Context } from '../core/context.js'

export const AppShellNav = {
  name: 'AppShellNav',
  setup() {
    return useO2Context()
  },
  template: `
  <!-- 布局一：顶部标签页 -->
  <header v-if="cfg.ui_density === 'topbar'" class="app-top-tabbar">
    <div class="att-left" role="navigation" aria-label="主导航">
      <button v-for="n in navs" :key="n.key" type="button"
              :class="['att-nav-btn', navTab === n.key ? 'on' : '']"
              :aria-current="navTab === n.key ? 'page' : undefined"
              @click="switchNavTab(n.key)">
        <span class="nav-ico" v-html="n.icon"></span>
        <span>{{ n.label }}</span>
        <span v-if="n.key === 'backtest'" class="nav-beta-tag">Beta</span>
        <span v-if="n.key === 'backtest' && quantSyncStore.isRunning" class="nav-sync-pct ft-mono">{{ quantSyncStore.progress }}%</span>
        <span v-if="n.key === 'catalog' && ingest.batchMode && ingest.batchRunning" class="nav-sync-pct ft-mono">{{ ingest.percent }}%</span>
      </button>
      <span class="att-divider"></span>
      <button type="button" class="att-nav-btn" title="管理会话" aria-label="管理会话" @click="openHistBrowse">
        <span class="nav-ico" v-html="ICO.search"></span>
      </button>
    </div>
    <div class="att-tabs" role="tablist" aria-label="会话标签">
      <div v-for="c in allSessionChats" :key="c.id"
           role="tab" tabindex="0" :aria-selected="c.id === chatId && tab === 'ask'"
           :class="['att-tab', c.id === chatId && tab === 'ask' ? 'on' : '']"
           :title="c.title || '新对话'"
           @click="openHistChat(c)" @keydown.enter.prevent="openHistChat(c)">
        <span class="att-tab-title">{{ c.title || '新对话' }}</span>
        <matrix-loader v-if="runningIds[c.id]" />
        <button v-if="allSessionChats.length > 1" type="button" class="att-tab-close"
                title="关闭会话" aria-label="关闭会话" @click.stop="closeSessionTab(c)">×</button>
      </div>
      <button type="button" class="att-new-btn" title="新建会话" aria-label="新建会话" @click="newChat">
        <span v-html="ICO.plus"></span>
      </button>
    </div>
    <div class="att-right">
      <button type="button" class="att-nav-btn"
              :title="cfg.ui_theme === 'dark' ? '切换浅色外观' : '切换深色外观'"
              aria-label="切换外观主题"
              @click="toggleTheme()">
        <span class="nav-ico" v-html="cfg.ui_theme === 'dark' ? ICO.sun : ICO.moon"></span>
      </button>
      <button type="button" :class="['att-nav-btn', tab === 'settings' ? 'on' : '']"
              @click="tab = tab === 'settings' ? (lastAppTab || 'ask') : 'settings'">
        <span class="nav-ico" v-html="ICO.settings"></span>
        <span>设置</span>
      </button>
    </div>
  </header>

  <!-- 布局二（侧边标签页）与布局三（收件箱）：左侧应用栏始终可见 -->
  <aside v-if="cfg.ui_density !== 'topbar' || histMode" class="sider"
         :class="{ 'sider-hist': histMode, 'sider-inbox': cfg.ui_density === 'compact' }">
    <div v-if="histMode" class="hist-manage-pane">
      <div class="hist-manage-head">
        <span class="hist-manage-title">{{ histPaneTitle }}</span>
        <span class="hist-head-actions">
          <aui-tooltip v-if="histMode === 'browse'" title="管理">
            <button type="button" class="hist-tool" :disabled="!histGroups.length" @click="openHistManage">
              <span class="nav-ico" v-html="ICO.manage"></span>
            </button>
          </aui-tooltip>
          <button type="button" class="hist-close" aria-label="关闭" @click="closeHistManage">
            <span v-html="ICO.close"></span>
          </button>
        </span>
      </div>
      <div class="hist-scroll">
        <o2-empty v-if="!histGroups.length" description="还没有历史对话" />
        <div v-for="g in histGroups" :key="g.key" class="hist-group">
          <div class="hist-label">{{ g.label }}</div>
          <div v-for="c in g.items" :key="c.id" role="button" tabindex="0"
               :class="['hist-pick', histMode === 'browse' && c.id === chatId ? 'on' : '']"
               @click="onHistRow(c)" @keydown.enter.prevent="onHistRow(c)">
            <a-checkbox v-if="histMode === 'manage'" :checked="!!histPicked[c.id]" />
            <span class="hist-pick-title">{{ c.title || '新对话' }}</span>
            <matrix-loader v-if="runningIds[c.id]" />
            <span v-if="c.pinned" class="hist-pin" v-html="ICO.pin"></span>
          </div>
        </div>
      </div>
      <div v-if="histMode === 'manage'" class="hist-foot">
        <a-button type="text" :disabled="!histPickCount" @click="pinPicked">
          <span class="icon-svg" v-html="ICO.pin"></span>
          <span>{{ histPinLabel }}</span>
        </a-button>
        <span class="hist-foot-split"></span>
        <a-button type="text" :danger="histPickCount > 0" :disabled="!histPickCount" @click="deletePicked">
          <span class="icon-svg" v-html="ICO.trash"></span>
          <span>删除</span>
        </a-button>
      </div>
    </div>
    <nav v-else class="nav" aria-label="主导航">
      <div class="nav-switch">
        <button v-for="n in navs" :key="n.key" type="button"
                :class="['nav-item', navTab === n.key ? 'on' : '']"
                :aria-current="navTab === n.key ? 'page' : undefined"
                @click="switchNavTab(n.key)">
          <span class="nav-ico" v-html="n.icon"></span>
          <span>{{ n.label }}</span>
          <span v-if="n.key === 'backtest'" class="nav-beta-tag">Beta</span>
          <span v-if="n.key === 'backtest' && quantSyncStore.isRunning" class="nav-sync-pct ft-mono">{{ quantSyncStore.progress }}%</span>
          <span v-if="n.key === 'catalog' && ingest.batchMode && ingest.batchRunning" class="nav-sync-pct ft-mono">{{ ingest.percent }}%</span>
        </button>
      </div>

      <button type="button" class="nav-item nav-history" @click="openHistBrowse">
        <span class="nav-ico" v-html="ICO.history"></span>
        <span>历史</span>
      </button>

      <section class="hist">
        <!-- 收件箱搜索会话：置于分割线下方 -->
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
            <aui-tooltip title="管理">
              <button type="button" class="hist-tool" aria-label="管理会话" :disabled="!allSessionChats.length" @click="openHistManage">
                <span class="nav-ico" v-html="ICO.manage"></span>
              </button>
            </aui-tooltip>
          </span>
        </div>

        <!-- 布局三：收件箱模式 (PinnedList 跨组飞移) -->
        <div v-if="cfg.ui_density === 'compact'" class="hist-scroll inbox-scroll">
          <div v-if="!filteredSessionChats.length" class="hist-empty">暂无匹配会话</div>
          <aui-pinned-list v-else class="aui-pinned-list" @pinned-change="togglePinSessionById">
            <aui-pinned-group v-if="pinnedFilteredChats.length">
              <aui-pinned-label class="aui-pinned-label">已置顶</aui-pinned-label>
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
            <aui-unpinned-group v-if="unpinnedFilteredChats.length">
              <aui-pinned-label v-if="pinnedFilteredChats.length" class="aui-pinned-label">最近</aui-pinned-label>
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

        <!-- 布局二：侧边标签页模式 (PinnedList 跨组飞移) -->
        <div v-else class="hist-scroll">
          <div v-if="!allSessionChats.length" class="hist-empty">暂无历史对话</div>
          <aui-pinned-list v-else class="aui-pinned-list" @pinned-change="togglePinSessionById">
            <aui-pinned-group v-if="pinnedSessionChats.length">
              <aui-pinned-label class="aui-pinned-label">已置顶</aui-pinned-label>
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
            <aui-unpinned-group v-if="unpinnedSessionChats.length">
              <aui-pinned-label v-if="pinnedSessionChats.length" class="aui-pinned-label">全部会话</aui-pinned-label>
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

      <div class="sider-foot-row">
        <button type="button" :class="['nav-item', 'nav-settings', tab === 'settings' ? 'on' : '']"
                @click="switchNavTab('settings')">
          <span class="nav-ico" v-html="ICO.settings"></span>
          <span>设置</span>
        </button>
      </div>
    </nav>
  </aside>
`,
}
