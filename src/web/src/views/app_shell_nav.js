import { useO2Context } from '../core/context.js'

export const AppShellNav = {
  name: 'AppShellNav',
  setup() {
    return useO2Context()
  },
  template: `
  <!-- 左侧自动展开应用轨（悬停缓入缓出平滑推开，非叠层；设置页独立全屏时隐藏） -->
  <aside v-if="tab !== 'settings'"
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
