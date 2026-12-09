import { useO2Context } from '../core/context.js'

export const DashboardModals = {
  name: 'DashboardModals',
  setup() {
    return useO2Context()
  },
  template: `
  <aui-drawer v-model:open="dashCustomizeOpen" title="看板布局" :width="400" placement="right">
    <div style="display:flex;flex-direction:column;gap:12px">
      <div v-if="activeWorkspaceObj" class="wcd-sec" style="gap:8px">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
          <span class="wcd-sec-title">当前工作区</span>
          <div style="display:flex;align-items:center;gap:6px">
            <a-button size="small" @click="createDashboardWorkspace()">新建</a-button>
            <a-button size="small" @click="duplicateDashboardWorkspace()">复制</a-button>
            <a-button size="small" danger :disabled="(dashboardLayout.workspaces || []).length <= 1" @click="deleteDashboardWorkspace()">删除</a-button>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:6px">
          <a-input v-model:value="activeWorkspaceObj.name" size="small" placeholder="工作区名称" @blur="saveDashboardLayout()" @pressEnter="saveDashboardLayout()" />
          <a-button size="small" @click="toggleDashboardLock()">{{ dashboardLayout.locked ? '解锁' : '锁定' }}</a-button>
          <a-button size="small" @click="compactWorkspaceWidgets(activeWorkspaceObj); saveDashboardLayout()">对齐</a-button>
        </div>
      </div>

      <div v-if="activeWorkspaceObj" style="display:flex;flex-direction:column;gap:8px">
        <div v-for="w in activeWorkspaceObj.widgets" :key="w.id"
             style="border:1px solid var(--fin-border);border-radius:8px;padding:8px 10px;display:flex;flex-direction:column;gap:6px;background:var(--fin-card)">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
            <b style="font-size:12.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">{{ w.title }}</b>
            <div style="display:flex;align-items:center;gap:6px;flex:none">
              <button type="button" :class="['ft-chip', w.enabled !== false ? 'on' : '']"
                      @click="w.enabled = w.enabled === false; saveDashboardLayout()">
                {{ w.enabled !== false ? '显示' : '隐藏' }}
              </button>
              <button type="button" class="ft-ico-btn danger" title="移除" aria-label="移除"
                      @click="removeDashboardWidget(w.id)" v-html="ICO.trash"></button>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;font-size:11.5px">
            <span class="hint ft-mono">{{ L('W', '宽') }}</span>
            <a-input-number size="small" :min="w.minW || 4" :max="24" :value="w.w || 8" style="width:62px"
                            @change="(v) => { if (v) { w.w = Math.max(w.minW || 4, Math.min(24, Number(v))); if (w.x + w.w > 24) w.x = 24 - w.w; resolveWidgetOverlap(activeWorkspaceObj, w); saveDashboardLayoutDebounced() } }" />
            <span class="hint ft-mono">{{ L('H', '高') }}</span>
            <a-input-number size="small" :min="w.minH || 5" :max="40" :value="w.h || 10" style="width:62px"
                            @change="(v) => { if (v) { w.h = Math.max(w.minH || 5, Math.min(40, Number(v))); resolveWidgetOverlap(activeWorkspaceObj, w); saveDashboardLayoutDebounced() } }" />
            <span class="spacer"></span>
            <span class="hint ft-mono">{{ w.x || 0 }} · {{ w.y || 0 }}</span>
          </div>
        </div>
      </div>
      <div v-if="missingDashboardWidgets.length" style="display:flex;flex-wrap:wrap;gap:6px;padding-top:6px;border-top:1px solid var(--fin-border)">
        <button v-for="mw in missingDashboardWidgets" :key="'add-' + mw.type" type="button" class="ft-btn"
                @click="addDashboardWidget(mw.type)">
          <span>+ {{ mw.title }}</span>
        </button>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:8px;border-top:1px solid var(--fin-border)">
        <a-button size="small" @click="resetDashboardLayout">恢复默认</a-button>
        <a-button size="small" type="primary" @click="dashCustomizeOpen = false">完成</a-button>
      </div>
    </div>
  </aui-drawer>

  <aui-drawer v-model:open="mktCustomizeOpen" title="行情布局" :width="400" placement="right">
    <div style="display:flex;flex-direction:column;gap:12px">
      <div v-if="activeMarketWorkspaceObj" class="wcd-sec" style="gap:8px">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
          <span class="wcd-sec-title">当前工作区</span>
          <div style="display:flex;align-items:center;gap:6px">
            <a-button size="small" @click="createMarketWorkspace()">新建</a-button>
            <a-button size="small" @click="duplicateMarketWorkspace()">复制</a-button>
            <a-button size="small" danger :disabled="(marketLayout.workspaces || []).length <= 1" @click="deleteMarketWorkspace()">删除</a-button>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:6px">
          <a-input v-model:value="activeMarketWorkspaceObj.name" size="small" placeholder="工作区名称" @blur="saveMarketLayout()" @pressEnter="saveMarketLayout()" />
          <a-button size="small" @click="toggleMarketLock()">{{ marketLayout.locked ? '解锁' : '锁定' }}</a-button>
          <a-button size="small" @click="compactWorkspaceWidgets(activeMarketWorkspaceObj); saveMarketLayout()">对齐</a-button>
        </div>
      </div>

      <div v-if="activeMarketWorkspaceObj" style="display:flex;flex-direction:column;gap:8px">
        <div v-for="w in activeMarketWorkspaceObj.widgets" :key="w.id"
             style="border:1px solid var(--fin-border);border-radius:8px;padding:8px 10px;display:flex;flex-direction:column;gap:6px;background:var(--fin-card)">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
            <b style="font-size:12.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">{{ w.title }}</b>
            <div style="display:flex;align-items:center;gap:6px;flex:none">
              <button type="button" :class="['ft-chip', w.enabled !== false ? 'on' : '']"
                      @click="w.enabled = w.enabled === false; saveMarketLayout()">
                {{ w.enabled !== false ? '显示' : '隐藏' }}
              </button>
              <button type="button" class="ft-ico-btn danger" title="移除" aria-label="移除"
                      @click="removeMarketWidget(w.id)" v-html="ICO.trash"></button>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;font-size:11.5px">
            <span class="hint ft-mono">{{ L('W', '宽') }}</span>
            <a-input-number size="small" :min="w.minW || 4" :max="24" :value="w.w || 8" style="width:62px"
                            @change="(v) => { if (v) { w.w = Math.max(w.minW || 4, Math.min(24, Number(v))); if (w.x + w.w > 24) w.x = 24 - w.w; resolveWidgetOverlap(activeMarketWorkspaceObj, w); saveMarketLayoutDebounced() } }" />
            <span class="hint ft-mono">{{ L('H', '高') }}</span>
            <a-input-number size="small" :min="w.minH || 5" :max="40" :value="w.h || 10" style="width:62px"
                            @change="(v) => { if (v) { w.h = Math.max(w.minH || 5, Math.min(40, Number(v))); resolveWidgetOverlap(activeMarketWorkspaceObj, w); saveMarketLayoutDebounced() } }" />
            <span class="spacer"></span>
            <span class="hint ft-mono">{{ w.x || 0 }} · {{ w.y || 0 }}</span>
          </div>
        </div>
      </div>
      <div v-if="missingMarketWidgets.length" style="display:flex;flex-wrap:wrap;gap:6px;padding-top:6px;border-top:1px solid var(--fin-border)">
        <button v-for="mw in missingMarketWidgets" :key="'madd-' + mw.type" type="button" class="ft-btn"
                @click="addMarketWidget(mw.type)">
          <span>+ {{ mw.title }}</span>
        </button>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:8px;border-top:1px solid var(--fin-border)">
        <a-button size="small" @click="resetMarketLayout">恢复默认</a-button>
        <a-button size="small" type="primary" @click="mktCustomizeOpen = false">完成</a-button>
      </div>
    </div>
  </aui-drawer>

  <widget-gallery-modal
    v-model:open="widgetGalleryOpen"
    :target-scope="widgetGalleryScope"
    :theme="cfg.ui_theme"
    :custom-widgets="customWidgets"
    :sectors="marketSectors"
    :chokepoints="geoData.chokepoints"
    :watchlist="marketOverview.watchlist"
    @add-builtin="onAddBuiltinFromGallery"
    @add-custom="onAddCustomFromGallery"
    @save-custom="onSaveCustomFromStudio"
    @delete-custom="onDeleteCustomWidget"
    @ask-ai-build="onAskAiFromWidget"
    @toggle-watchlist="toggleWatchlistSymbol"
  />

  <widget-config-drawer
    v-model:open="widgetCfgOpen"
    :widget="widgetCfgTarget"
    :scope="widgetCfgScope"
    :watchlist="marketOverview.watchlist"
    @patch-widget="onPatchWidgetFromDrawer"
    @save-as-custom="onSaveWidgetAsCustom"
    @refresh-custom-widgets="loadCustomWidgets"
    @ask-ai-build="onAskAiFromWidget"
    @toggle-watchlist="toggleWatchlistSymbol"
  />

  <aui-drawer v-model:open="entityDrawerOpen" :title="entityProfile ? entityName(entityProfile) : L('Entity Profile', '实体详情')" :width="480" placement="right">
    <a-spin :spinning="entityLoading">
      <div v-if="entityProfile" style="display:flex;flex-direction:column;gap:14px">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:12px">
          <span class="fin-ent-link" style="cursor:default">{{ entityTypeMeta(entityProfile.entity_type).label }}</span>
          <span class="hint ft-mono">{{ L('7D Mentions', '7日提及') }} {{ entityProfile.mentions }} · {{ L('Total', '累计') }} {{ entityProfile.total_mentions }}</span>
          <span class="ft-mono" style="font-weight:600" :style="{ color: entityProfile.net_sentiment > 0 ? 'var(--up)' : (entityProfile.net_sentiment < 0 ? 'var(--down)' : 'var(--muted-foreground)') }">
            {{ L('Tone', '情绪') }} {{ entityProfile.net_sentiment >= 0 ? '+' : '' }}{{ entityProfile.net_sentiment }}
          </span>
        </div>
        <div v-if="entityProfile.aliases && entityProfile.aliases.length" class="hint" style="font-size:12px">
          {{ entityProfile.aliases.join(' / ') }}
        </div>
        <div style="display:flex;gap:8px">
          <a-button type="primary" size="small" @click="askAiAboutEntity()">{{ L('AI Analysis', 'AI 研判') }}</a-button>
          <a-button size="small" @click="filterNewsByEntity(entityProfile.canonical_name)">{{ L('Related News', '相关快讯') }}</a-button>
        </div>

        <div style="display:flex;flex-direction:column;gap:6px">
          <div style="font-size:12px;font-weight:600;color:var(--foreground)">{{ L('Bull', '利多') }} {{ entityProfile.bullish }} · {{ L('Neut', '中性') }} {{ entityProfile.neutral }} · {{ L('Bear', '利空') }} {{ entityProfile.bearish }}</div>
          <div class="ft-breadth-bar" style="height:6px">
            <div :style="{ width: Math.round((entityProfile.bullish / Math.max(1, entityProfile.bullish + entityProfile.neutral + entityProfile.bearish)) * 100) + '%', background: 'var(--up)' }"></div>
            <div :style="{ width: Math.round((entityProfile.neutral / Math.max(1, entityProfile.bullish + entityProfile.neutral + entityProfile.bearish)) * 100) + '%', background: '#94a3b8' }"></div>
            <div :style="{ width: Math.round((entityProfile.bearish / Math.max(1, entityProfile.bullish + entityProfile.neutral + entityProfile.bearish)) * 100) + '%', background: 'var(--down)' }"></div>
          </div>
        </div>

        <div v-if="entityProfile.co_entities && entityProfile.co_entities.length" style="display:flex;flex-direction:column;gap:6px">
          <div style="font-size:12px;font-weight:600;color:var(--foreground)">{{ L('Co-mentioned Entities', '关联实体') }}</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px">
            <span v-for="ce in entityProfile.co_entities" :key="ce.id" class="fin-ent-link"
                  @click="openEntityDossier(ce.canonical_name)">
              {{ entityName(ce) }} · {{ ce.co_count }}
            </span>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:6px">
          <div style="font-size:12px;font-weight:600;color:var(--foreground)">{{ L('Related Wire', '关联快讯') }} · {{ (entityProfile.items || []).length }}</div>
          <div v-for="nit in (entityProfile.items || [])" :key="'ep-' + nit.id"
               class="news-card" style="padding:8px 10px;border-radius:8px"
               @click="entityDrawerOpen = false; tab = 'news'; selectNewsItem(nit)">
            <div class="news-card-meta">
              <span>{{ nit.feed_name }}</span>
              <span style="margin-left:auto" class="ft-mono">{{ formatNewsTime(nit.published_at) }}</span>
            </div>
            <div class="news-card-title" style="font-size:12.5px" data-i18n-skip>{{ newsTitle(nit) }}</div>
          </div>
        </div>
      </div>
    </a-spin>
  </aui-drawer>

  <!-- AI 情报简报弹窗 -->
  <aui-dialog v-model:open="briefModalOpen" :title="L('24H Intelligence Brief', '24 小时情报简报')" :width="640" :footer="null">
    <a-spin :spinning="newsBriefLoading">
      <div v-if="newsBriefText" class="answer-text" style="font-size:13.5px;line-height:1.65"
           v-html="newsBriefHtml"></div>
      <o2-empty v-else :description="L('No brief content yet', '暂无简报内容')" />
      <div style="display:flex;align-items:center;justify-content:flex-end;gap:8px;margin-top:14px;padding-top:10px;border-top:1px solid var(--border)">
        <aui-copy-button v-if="newsBriefText" :content="newsBriefText" :title="L('Copy Brief', '复制简报')" />
        <a-button @click="loadNewsBrief(true)">{{ L('Regenerate', '重新生成') }}</a-button>
        <a-button type="primary" :disabled="!newsBriefText" @click="briefModalOpen = false; question = L('Synthesize the following 24H intelligence brief with local documents:\\n\\n', '请结合以下今日情报简报与本地文件做深度研判：\\n\\n') + newsBriefText; tab = 'ask'">{{ L('Send to Chat', '带入对话') }}</a-button>
      </div>
    </a-spin>
  </aui-dialog>
`,
}
