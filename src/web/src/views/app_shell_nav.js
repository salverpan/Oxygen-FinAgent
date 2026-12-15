import { useO2Context } from '../core/context.js'

export const AppShellNav = {
  name: 'AppShellNav',
  setup() {
    return useO2Context()
  },
  template: `
  <!-- 布局一：顶部标签页（设置页独立全屏时隐藏） -->
  <header v-if="cfg.ui_density === 'topbar' && tab !== 'settings'" class="app-top-tabbar">
    <div class="att-left" role="navigation" aria-label="主导航">
      <button v-for="n in navs" :key="n.key" type="button"
              :class="['att-nav-btn', navTab === n.key ? 'on' : '']"
              :aria-current="navTab === n.key ? 'page' : undefined"
              @click="switchNavTab(n.key)">
        <span class="nav-ico" v-html="n.icon"></span>
        <span>{{ n.label }}</span>
        <span v-if="n.key === 'backtest' && quantSyncStore.isRunning" class="nav-sync-pct ft-mono">{{ quantSyncStore.progress }}%</span>
        <span v-if="n.key === 'catalog' && ingest.batchMode && ingest.batchRunning" class="nav-sync-pct ft-mono">{{ ingest.percent }}%</span>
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

  <!-- 左侧自动展开应用轨（悬停缓入缓出平滑推开，非叠层；设置页独立全屏时隐藏） -->
  <aside v-if="cfg.ui_density !== 'topbar' && tab !== 'settings'"
         class="app-rail"
         :class="{ 'is-hovered': railHovered }"
         aria-label="应用导航轨"
         @mouseenter="railHovered = true"
         @mouseleave="railHovered = false"
         @focusin="railHovered = true"
         @focusout="railHovered = false">
    <nav class="rail-nav" aria-label="主导航">
      <template v-for="(grp, gi) in navGroups" :key="grp.key">
        <div v-if="gi > 0" class="rail-divider" role="separator"></div>
        <div class="rail-group">
          <button v-for="n in grp.items" :key="n.key" type="button"
                  :class="['rail-item', navTab === n.key ? 'on' : '']"
                  :aria-current="navTab === n.key ? 'page' : undefined"
                  :title="n.label"
                  @click="switchNavTab(n.key)">
            <span class="rail-ico-wrap">
              <span class="nav-ico" v-html="n.icon"></span>
              <span v-if="(n.key === 'backtest' && quantSyncStore.isRunning) || (n.key === 'catalog' && ingest.batchMode && ingest.batchRunning)"
                    class="rail-busy-dot" aria-hidden="true"></span>
            </span>
            <span class="rail-label">{{ n.label }}</span>
            <span v-if="n.key === 'backtest' && quantSyncStore.isRunning" class="rail-meta nav-sync-pct ft-mono">{{ quantSyncStore.progress }}%</span>
            <span v-if="n.key === 'catalog' && ingest.batchMode && ingest.batchRunning" class="rail-meta nav-sync-pct ft-mono">{{ ingest.percent }}%</span>
          </button>
        </div>
      </template>
    </nav>

    <div class="rail-foot">
      <button type="button" class="rail-item"
              :title="cfg.ui_theme === 'dark' ? L('Light Theme', '切换浅色外观') : L('Dark Theme', '切换深色外观')"
              :aria-label="L('Toggle Theme', '切换外观主题')"
              @click="toggleTheme()">
        <span class="rail-ico-wrap">
          <span class="nav-ico" v-html="cfg.ui_theme === 'dark' ? ICO.sun : ICO.moon"></span>
        </span>
        <span class="rail-label">{{ cfg.ui_theme === 'dark' ? L('Light Mode', '浅色外观') : L('Dark Mode', '深色外观') }}</span>
      </button>
      <button type="button" :class="['rail-item', tab === 'settings' ? 'on' : '']"
              :title="L('Settings', '设置')"
              @click="switchNavTab('settings')">
        <span class="rail-ico-wrap">
          <span class="nav-ico" v-html="ICO.settings"></span>
        </span>
        <span class="rail-label">{{ L('Settings', '设置') }}</span>
      </button>
    </div>
  </aside>
`,
}
