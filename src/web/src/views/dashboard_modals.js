import { useO2Context } from '../core/context.js'

export const DashboardModals = {
  name: 'DashboardModals',
  setup() {
    return useO2Context()
  },
  template: `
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
    <ui-spin :spinning="entityLoading">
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
          <ui-button type="primary" size="small" @click="askAiAboutEntity()">{{ L('AI Analysis', 'AI 研判') }}</ui-button>
          <ui-button size="small" @click="filterNewsByEntity(entityProfile.canonical_name)">{{ L('Related News', '相关快讯') }}</ui-button>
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
    </ui-spin>
  </aui-drawer>

  <!-- AI 情报简报弹窗 -->
  <aui-dialog v-model:open="briefModalOpen" :title="L('24H Intelligence Brief', '24 小时情报简报')" :width="640" :footer="null">
    <ui-spin :spinning="newsBriefLoading">
      <div v-if="newsBriefText" class="answer-text" style="font-size:13.5px;line-height:1.65"
           v-html="newsBriefHtml"></div>
      <o2-empty v-else :description="L('No brief content yet', '暂无简报内容')" />
      <div style="display:flex;align-items:center;justify-content:flex-end;gap:8px;margin-top:14px;padding-top:10px;border-top:1px solid var(--border)">
        <aui-copy-button v-if="newsBriefText" :content="newsBriefText" :title="L('Copy Brief', '复制简报')" />
        <ui-button @click="loadNewsBrief(true)">{{ L('Regenerate', '重新生成') }}</ui-button>
        <ui-button type="primary" :disabled="!newsBriefText" @click="briefModalOpen = false; question = L('Synthesize the following 24H intelligence brief with local documents:\\n\\n', '请结合以下今日情报简报与本地文件做深度研判：\\n\\n') + newsBriefText; tab = 'ask'">{{ L('Send to Chat', '带入对话') }}</ui-button>
      </div>
    </ui-spin>
  </aui-dialog>

  <!-- 多币种持仓录入/编辑弹窗 -->
  <aui-dialog v-model:open="portfolioEditorOpen" :title="portfolioForm.id ? '编辑持仓' : '添加持仓'" :width="420" :footer="null">
    <div style="display:flex;flex-direction:column;gap:12px">
      <div style="display:flex;flex-direction:column;gap:4px">
        <label class="hint" style="font-size:12px">搜索标的（或手工输入代码）</label>
        <symbol-picker
          mode="add"
          :watchlist="marketOverview.watchlist"
          placeholder="搜索美股 / 港股 / A股 / ETF / 加密…"
          @pick="(it) => { portfolioForm.secid = it.secid; portfolioForm.symbol = it.symbol || it.secid; portfolioForm.name = it.name || it.symbol; if (it.price) portfolioForm.avg_cost = Number(it.price) }"
          @toggle-watchlist="toggleWatchlistSymbol"
        />
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <div style="display:flex;flex-direction:column;gap:4px">
          <label class="hint" style="font-size:12px">代码</label>
          <ui-input v-model:value="portfolioForm.symbol" size="small" placeholder="如 NVDA / SPY / USD" />
        </div>
        <div style="display:flex;flex-direction:column;gap:4px">
          <label class="hint" style="font-size:12px">名称</label>
          <ui-input v-model:value="portfolioForm.name" size="small" placeholder="显示名称" />
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <div style="display:flex;flex-direction:column;gap:4px">
          <label class="hint" style="font-size:12px">资产类别</label>
          <ui-select v-model:value="portfolioForm.asset_class" size="small">
            <ui-select-option value="equity">股票 (Equity)</ui-select-option>
            <ui-select-option value="etf">ETF</ui-select-option>
            <ui-select-option value="bond">债券 (Bond)</ui-select-option>
            <ui-select-option value="commodity">商品 (Commodity)</ui-select-option>
            <ui-select-option value="crypto">加密 (Crypto)</ui-select-option>
            <ui-select-option value="cash">现金 (Cash)</ui-select-option>
          </ui-select>
        </div>
        <div style="display:flex;flex-direction:column;gap:4px">
          <label class="hint" style="font-size:12px">计价币种</label>
          <ui-select v-model:value="portfolioForm.currency" size="small">
            <ui-select-option value="USD">USD</ui-select-option>
            <ui-select-option value="CNY">CNY</ui-select-option>
            <ui-select-option value="HKD">HKD</ui-select-option>
            <ui-select-option value="EUR">EUR</ui-select-option>
            <ui-select-option value="GBP">GBP</ui-select-option>
            <ui-select-option value="JPY">JPY</ui-select-option>
          </ui-select>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <div style="display:flex;flex-direction:column;gap:4px">
          <label class="hint" style="font-size:12px">数量 / 现金金额</label>
          <ui-input-number v-model:value="portfolioForm.quantity" :min="0" size="small" style="width:100%" />
        </div>
        <div style="display:flex;flex-direction:column;gap:4px">
          <label class="hint" style="font-size:12px">持仓均价（现金留空）</label>
          <ui-input-number v-model:value="portfolioForm.avg_cost" :min="0" size="small" style="width:100%" />
        </div>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:6px;border-top:1px solid var(--border)">
        <ui-button size="small" @click="portfolioEditorOpen = false">取消</ui-button>
        <ui-button size="small" type="primary" @click="savePortfolioPosition">保存持仓</ui-button>
      </div>
    </div>
  </aui-dialog>
`,
}
