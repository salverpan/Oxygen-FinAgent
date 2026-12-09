import { useO2Context } from '../core/context.js'

export const BrowserView = {
  name: 'BrowserView',
  setup() {
    return useO2Context()
  },
  template: `
        <div class="bw-shell">
          <div class="bw-tabs">
            <div v-for="bt in browserState.tabs" :key="bt.id"
                 :class="['bw-tab', bt.id === browserState.activeTabId ? 'on' : '']"
                 :title="bt.title || bt.url"
                 @click="switchBrowserTab(bt.id)">
              <span v-if="bt.loading" class="bw-spin"></span>
              <img v-else-if="bt.favicon" :src="bt.favicon" class="bw-fav" @error="bt.favicon = ''" alt="" />
              <span v-else class="bw-tab-ico" v-html="ICO.globe"></span>
              <span class="bw-tab-title">{{ bt.title || '新标签页' }}</span>
              <button type="button" class="bw-tab-x" title="关闭标签页" aria-label="关闭标签页"
                      @click.stop="closeBrowserTab(bt.id)" v-html="ICO.close"></button>
            </div>
            <button type="button" class="bw-new" title="新建标签页" aria-label="新建标签页"
                    @click="newBrowserTab()" v-html="ICO.plus"></button>
          </div>
          <div class="bw-bar">
            <button type="button" class="bw-btn" title="后退" aria-label="后退"
                    :disabled="!activeBrowserTab || !activeBrowserTab.canGoBack"
                    @click="browserBack" v-html="ICO.left"></button>
            <button type="button" class="bw-btn" title="前进" aria-label="前进"
                    :disabled="!activeBrowserTab || !activeBrowserTab.canGoForward"
                    @click="browserForward" v-html="ICO.send"></button>
            <button type="button" class="bw-btn"
                    :title="activeBrowserTab && activeBrowserTab.loading ? '停止加载' : '刷新'"
                    :aria-label="activeBrowserTab && activeBrowserTab.loading ? '停止加载' : '刷新'"
                    @click="browserReloadOrStop"
                    v-html="activeBrowserTab && activeBrowserTab.loading ? ICO.close : ICO.reload"></button>
            <input class="bw-url"
                   v-model="browserUrlInput"
                   aria-label="网址或搜索词"
                   placeholder="输入网址或搜索词，按 Enter 访问"
                   @focus="onBrowserUrlFocus($event)"
                   @blur="onBrowserUrlBlur"
                   @keydown.enter.prevent="submitBrowserUrl" />
            <button v-if="hasNativeBrowser" type="button" class="bw-btn" title="开发者工具" aria-label="开发者工具"
                    @click="browserDevTools" v-html="ICO.code"></button>
          </div>
          <div class="bw-stage" ref="browserStage">
            <img v-if="hasNativeBrowser && (browserOccluded || askBwTransitioning) && browserPreviewUrl"
                 :src="browserPreviewUrl" class="bw-freeze" alt="" />
            <div v-else-if="!hasNativeBrowser" class="bw-fallback">
              <div class="bw-fallback-card">
                <h3>在桌面窗口中使用内置浏览器</h3>
                <p>通过桌面端启动窗口后，此区域将挂载原生浏览器视图，保持登录状态并支持同屏协同操作。</p>
              </div>
            </div>
          </div>
        </div>
`,
}
