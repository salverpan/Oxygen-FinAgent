import { ref } from 'vue/dist/vue.esm-bundler.js'
import { useO2Context } from '../core/context.js'

/**
 * Minimalist, modern, high-signal bodies for the consolidated & new
 * Global Institutional Terminal Core Modules:
 *  - global_market_board
 *  - cross_asset_compare
 *  - econ_calendar
 *  - vol_credit_regime
 *  - security_fundamentals
 *  - portfolio_monitor
 */
export const GlobalCardBody = {
  name: 'GlobalCardBody',
  props: {
    widget: { type: Object, required: true },
    scope: { type: String, default: 'dashboard' },
  },
  setup() {
    const ctx = useO2Context()
    const exposureTab = ref('asset') // asset | currency
    const EXP_COLORS = ['#4273bd', '#0f9d58', '#d97706', '#7c3aed', '#64748b', '#0891b2']
    const ASSET_LABELS = {
      equity: '股票',
      etf: 'ETF',
      bond: '债券',
      commodity: '商品',
      crypto: '加密',
      cash: '现金',
      fx: '外汇',
    }
    function assetLabel(k) {
      return ASSET_LABELS[String(k || '').toLowerCase()] || String(k || '').toUpperCase()
    }
    return { ...ctx, exposureTab, EXP_COLORS, assetLabel }
  },
  template: `
    <!-- 1. Global Market Board (Unified Watchlist / Indices / US-HK / FX / Commodities / Bonds / Crypto / Movers) -->
    <div v-if="widget.type === 'global_market_board'" class="ft-panel-body gcb-body-flush">
      <div v-if="(widget.config && widget.config.board) === 'watchlist'" class="gcb-sub-input">
        <symbol-picker
          mode="add"
          :watchlist="marketOverview.watchlist"
          compact
          placeholder="搜索标的加入自选…"
          @pick="(it) => addSymbolToWatchlistAndPick(it, null)"
          @toggle-watchlist="toggleWatchlistSymbol"
        />
      </div>
      <div class="gcb-scroll">
        <div v-if="marketLoading && !globalBoardItems(widget).length" class="o2-skel-list">
          <div v-for="i in 7" :key="'gbsk-' + i" class="o2-skel-row">
            <div style="display:flex;flex-direction:column;gap:5px;flex:1">
              <span class="o2-skel" :style="{ width: (42 + (i % 3) * 14) + '%', height: '11px' }"></span>
              <span class="o2-skel" style="width:28%;height:8px"></span>
            </div>
            <span class="o2-skel" style="width:52px;height:11px"></span>
            <span class="o2-skel" style="width:44px;height:11px"></span>
          </div>
        </div>
        <div v-else-if="!globalBoardItems(widget).length" class="gcb-empty">暂无行情数据</div>
        <div v-for="row in globalBoardItems(widget)" :key="widget.id + '-' + row.secid"
             :class="['gcb-quote-row', mktSelectedSecid === row.secid ? 'on' : '']"
             @mouseenter="prefetchKlineSymbol(row)"
             @click="scope === 'markets' ? selectMarketSymbol(row) : onDashboardQuickPickSymbol(row)">
          <div class="gcb-q-name">
            <span class="gcb-q-title">{{ row.name || row.symbol }}</span>
            <span class="gcb-q-sym ft-mono">{{ row.symbol }}</span>
          </div>
          <span class="gcb-q-px ft-mono">{{ fmtPrice(row.price) }}</span>
          <span class="gcb-q-pct ft-mono"
                :style="{ color: (row.pct || 0) > 0 ? 'var(--up)' : ((row.pct || 0) < 0 ? 'var(--down)' : 'var(--muted-foreground)') }">
            {{ fmtPct(row.pct) }}
          </span>
          <span v-if="row.spark && row.spark.length" class="gcb-q-spark">
            <spark-line :values="row.spark" :up="(row.pct || 0) >= 0" />
          </span>
          <span v-else-if="row.amount" class="gcb-q-amt ft-mono">{{ fmtCompact(row.amount) }}</span>
          <span v-else class="gcb-q-spark"></span>
        </div>
      </div>
    </div>

    <!-- 2. Cross-Asset Performance & Spreads (Unified Rebased + Ratio/Spread) -->
    <div v-else-if="widget.type === 'cross_asset_compare'" class="ft-panel-body" style="padding:0;gap:0;overflow:hidden">
      <quant-widget
        :type="(widget.config && widget.config.mode) === 'spread' ? 'formula_spread' : 'rebased_compare'"
        :config="widget.config || {}"
        :theme="cfg.ui_theme"
        :sectors="marketSectors"
        :chokepoints="geoData.chokepoints"
        :custom-widgets="customWidgets"
        :watchlist="marketOverview.watchlist"
        :overview="marketOverview"
        :macro="macroData"
        :geo="geoData"
        :movers="marketMovers"
        :news-status="newsStatus"
        :news-items="newsItems"
        @pick-symbol="(it) => scope === 'markets' ? selectMarketSymbol(it) : openMarketDetail(it)"
        @ask-ai="onAskAiFromWidget"
        @update-config="(patch) => onUpdateWidgetConfig(scope, widget.id, patch)"
        @toggle-watchlist="toggleWatchlistSymbol"
      />
    </div>

    <!-- 3. Global Economic, Central Bank & Earnings Calendar -->
    <div v-else-if="widget.type === 'econ_calendar'" class="ft-panel-body gcb-body-flush">
      <div class="gcb-scroll">
        <div v-if="econCalendar.loading && !econCalendar.events.length" class="o2-skel-list">
          <div v-for="i in 6" :key="'ecsk-' + i" class="o2-skel-row">
            <span class="o2-skel" style="width:58px;height:10px;flex:none"></span>
            <span class="o2-skel" :style="{ width: (46 + (i % 3) * 12) + '%', height: '11px' }"></span>
            <span class="o2-skel" style="width:40px;height:10px;flex:none"></span>
          </div>
        </div>
        <div v-else-if="!econCalendarFiltered(widget).length" class="gcb-empty">暂无匹配的宏观或财报事件</div>
        <div v-for="ev in econCalendarFiltered(widget)" :key="ev.id"
             :class="['gcb-cal-row', 'imp-' + (ev.impact || 'low')]"
             @click="onAskAiFromWidget('请深度解读即将/刚公布的全球宏观事件「' + ev.country + ' ' + ev.title + '」（前值 ' + (ev.previous || '-') + '，预期 ' + (ev.forecast || '-') + '，实际 ' + (ev.actual || '待公布') + '），对股债汇商品的潜在影响路径')">
          <span class="gcb-cal-time ft-mono">{{ fmtCalTime(ev.ts) }}</span>
          <span class="gcb-cal-ccy ft-mono">{{ ev.country }}</span>
          <div class="gcb-cal-main">
            <span class="gcb-cal-title" :title="ev.title">{{ ev.title }}</span>
          </div>
          <div class="gcb-cal-nums ft-mono">
            <span v-if="ev.actual" class="gcb-cal-act" title="实际值">{{ ev.actual }}</span>
            <span v-if="ev.forecast" class="gcb-cal-est" title="市场预期">预 {{ ev.forecast }}</span>
            <span v-else-if="ev.previous" class="gcb-cal-prev" title="前值">前 {{ ev.previous }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 4. Global Systemic Risk: Vol/Credit/Liquidity + Cross-Market Risk Warning (Mahalanobis Turbulence & PCA AR) -->
    <div v-else-if="widget.type === 'vol_credit_regime' && (widget.config && widget.config.mode) === 'radar'"
         class="ft-panel-body" style="padding:0;gap:0;overflow:hidden">
      <quant-widget
        type="divergence_radar"
        :config="Object.assign({ defaultFilter: 'struct' }, widget.config || {})"
        :theme="cfg.ui_theme"
        :sectors="marketSectors"
        :chokepoints="geoData.chokepoints"
        :custom-widgets="customWidgets"
        :watchlist="marketOverview.watchlist"
        :overview="marketOverview"
        :macro="macroData"
        :geo="geoData"
        :movers="marketMovers"
        :news-status="newsStatus"
        :news-items="newsItems"
        @pick-symbol="(it) => scope === 'markets' ? selectMarketSymbol(it) : openMarketDetail(it)"
        @ask-ai="onAskAiFromWidget"
        @update-config="(patch) => onUpdateWidgetConfig(scope, widget.id, patch)"
        @toggle-watchlist="toggleWatchlistSymbol"
      />
    </div>
    <div v-else-if="widget.type === 'vol_credit_regime'" class="ft-panel-body gcb-body-pad">
      <div class="gcb-regime-bar-wrap">
        <div class="gcb-regime-scale ft-mono">
          <span>Risk-Off</span>
          <span :style="{ color: volRegime.regime_tone === 'up' ? 'var(--up)' : (volRegime.regime_tone === 'down' ? 'var(--down)' : 'var(--foreground)'), fontWeight: 600 }">
            {{ volRegime.regime_score }} / 100
          </span>
          <span>Risk-On</span>
        </div>
        <div class="gcb-regime-track">
          <div class="gcb-regime-fill"
               :style="{
                 width: Math.max(4, Math.min(100, volRegime.regime_score || 50)) + '%',
                 background: volRegime.regime_tone === 'up' ? 'var(--up)' : (volRegime.regime_tone === 'down' ? 'var(--down)' : 'var(--fin-tint)')
               }"></div>
        </div>
      </div>

      <div class="gcb-scroll gcb-regime-list">
        <div v-if="volRegime.loading && !volRegime.metrics.length" class="o2-skel-list" style="padding:2px 0">
          <div v-for="i in 6" :key="'vrsk-' + i" class="o2-skel-row">
            <span class="o2-skel" :style="{ width: (36 + (i % 3) * 10) + '%', height: '11px' }"></span>
            <span class="o2-skel" style="width:46px;height:11px"></span>
            <span class="o2-skel" style="width:42px;height:11px"></span>
          </div>
        </div>
        <div v-else-if="!volRegime.metrics.length" class="gcb-empty">暂无波动率与信用数据</div>
        <div v-for="m in volRegime.metrics" :key="m.key"
             :class="['gcb-reg-row', m.secid ? 'is-clickable' : '']"
             @click="m.secid && (scope === 'markets' ? selectMarketSymbol({ secid: m.secid, symbol: m.key.toUpperCase(), name: m.label }) : openMarketDetail({ secid: m.secid, symbol: m.key.toUpperCase(), name: m.label }))">
          <div class="gcb-reg-left">
            <span :class="['gcb-reg-dot', m.state]"></span>
            <span class="gcb-reg-lbl">{{ m.label }}</span>
          </div>
          <span class="gcb-reg-val ft-mono">{{ m.value }}</span>
          <span class="gcb-reg-chg ft-mono"
                :style="{ color: m.state === 'stress' ? 'var(--down)' : ((m.chg_num || 0) > 0 ? 'var(--up)' : ((m.chg_num || 0) < 0 ? 'var(--down)' : 'var(--muted-foreground)')) }">
            {{ m.chg }}
          </span>
          <span class="gcb-q-spark">
            <spark-line v-if="m.spark && m.spark.length > 2" :values="m.spark" :up="m.state !== 'stress'" />
          </span>
        </div>
      </div>
    </div>

    <!-- 5. Security Fundamentals & Filings Snapshot -->
    <div v-else-if="widget.type === 'security_fundamentals'" class="ft-panel-body gcb-body-pad">
      <div v-if="secFundamentalsLoading" class="o2-skel-kv-wrap">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px">
          <div style="display:flex;flex-direction:column;gap:6px;flex:1">
            <span class="o2-skel" style="width:48%;height:15px"></span>
            <span class="o2-skel" style="width:32%;height:10px"></span>
          </div>
          <span class="o2-skel" style="width:74px;height:16px"></span>
        </div>
        <span class="o2-skel" style="width:100%;height:6px;border-radius:999px"></span>
        <div class="o2-skel-kv-grid">
          <div v-for="i in 10" :key="'sfsk-' + i" class="o2-skel-kv-cell">
            <span class="o2-skel" style="width:44%;height:10px"></span>
            <span class="o2-skel" style="width:30%;height:11px"></span>
          </div>
        </div>
      </div>
      <div v-else-if="!secFundamentals" class="gcb-empty">选择任意标的查看全球基本面快照</div>
      <div v-else class="gcb-scroll gcb-fund-wrap">
        <div class="gcb-fund-hero">
          <div class="gcb-fund-id">
            <span class="gcb-fund-name">{{ secFundamentals.name || secFundamentals.symbol }}</span>
            <span class="gcb-fund-sub ft-mono">
              {{ secFundamentals.symbol }}<template v-if="secFundamentals.exchange"> · {{ secFundamentals.exchange }}</template><template v-if="secFundamentals.sector"> · {{ secFundamentals.sector }}</template>
            </span>
          </div>
          <div v-if="secFundamentals.price != null" class="gcb-fund-px ft-mono">
            <b>{{ fmtPrice(secFundamentals.price) }}</b>
            <span v-if="secFundamentals.pct != null" :style="{ color: secFundamentals.pct >= 0 ? 'var(--up)' : 'var(--down)' }">
              {{ fmtPct(secFundamentals.pct) }}
            </span>
          </div>
        </div>

        <div v-if="week52PosPct(secFundamentals) !== null" class="gcb-w52">
          <div class="gcb-w52-meta ft-mono">
            <span>52W {{ fmtPrice(secFundamentals.week52_low) }}</span>
            <span class="hint">52 周区间 · {{ week52PosPct(secFundamentals) }}%</span>
            <span>{{ fmtPrice(secFundamentals.week52_high) }}</span>
          </div>
          <div class="gcb-w52-track">
            <span class="gcb-w52-dot" :style="{ left: week52PosPct(secFundamentals) + '%' }"></span>
          </div>
        </div>

        <div class="gcb-kv-grid">
          <div class="gcb-kv"><span>市值</span><b class="ft-mono">{{ fmtMcap(secFundamentals.market_cap) }}</b></div>
          <div class="gcb-kv"><span>市盈率 (TTM)</span><b class="ft-mono">{{ secFundamentals.pe_ttm ?? '-' }}</b></div>
          <div class="gcb-kv"><span>远期 P/E</span><b class="ft-mono">{{ secFundamentals.pe_fwd ?? '-' }}</b></div>
          <div class="gcb-kv"><span>市净率 (P/B)</span><b class="ft-mono">{{ secFundamentals.pb ?? '-' }}</b></div>
          <div class="gcb-kv"><span>EV / EBITDA</span><b class="ft-mono">{{ secFundamentals.ev_ebitda ?? '-' }}</b></div>
          <div class="gcb-kv"><span>股息率</span><b class="ft-mono">{{ secFundamentals.div_yield != null ? secFundamentals.div_yield + '%' : '-' }}</b></div>
          <div class="gcb-kv"><span>ROE</span><b class="ft-mono">{{ secFundamentals.roe != null ? secFundamentals.roe + '%' : '-' }}</b></div>
          <div class="gcb-kv"><span>毛利率</span><b class="ft-mono">{{ secFundamentals.gross_margin != null ? secFundamentals.gross_margin + '%' : '-' }}</b></div>
          <div class="gcb-kv"><span>营收同比</span><b class="ft-mono" :style="{ color: (secFundamentals.rev_yoy || 0) > 0 ? 'var(--up)' : ((secFundamentals.rev_yoy || 0) < 0 ? 'var(--down)' : '') }">{{ secFundamentals.rev_yoy != null ? fmtPct(secFundamentals.rev_yoy) : '-' }}</b></div>
          <div class="gcb-kv"><span>利润同比</span><b class="ft-mono" :style="{ color: (secFundamentals.eps_yoy || 0) > 0 ? 'var(--up)' : ((secFundamentals.eps_yoy || 0) < 0 ? 'var(--down)' : '') }">{{ secFundamentals.eps_yoy != null ? fmtPct(secFundamentals.eps_yoy) : '-' }}</b></div>
          <div class="gcb-kv"><span>Beta</span><b class="ft-mono">{{ secFundamentals.beta ?? '-' }}</b></div>
          <div class="gcb-kv"><span>下次财报</span><b class="ft-mono">{{ secFundamentals.next_earnings || '-' }}</b></div>
        </div>

        <div v-if="secFundamentals.announcements && secFundamentals.announcements.length" class="gcb-filings">
          <div class="gcb-filings-hd">最新公告与披露</div>
          <div v-for="(an, ai) in secFundamentals.announcements.slice(0, 4)" :key="'an-' + ai"
               class="gcb-filing-row"
               @click="an.url ? openNewsInBrowser(an.url) : onAskAiFromWidget('请解读公告：' + an.title)">
            <span class="gcb-filing-dt ft-mono">{{ an.date || '-' }}</span>
            <span class="gcb-filing-ttl" :title="an.title">{{ an.title }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 6. Multi-Currency Portfolio & Risk Exposure Monitor -->
    <div v-else-if="widget.type === 'portfolio_monitor'" class="ft-panel-body gcb-body-pad">
      <div v-if="!portfolioData.positions.length" class="gcb-port-empty">
        <div class="hint" style="font-size:12.5px">尚未录入跨市场持仓</div>
        <div class="hint" style="font-size:11.5px;opacity:0.78">支持 USD / EUR / HKD / CNY / JPY 自动折算与风险敞口跟踪</div>
        <button type="button" class="ft-btn on" style="margin-top:6px" @click="openPortfolioAdd(null)">+ 添加首笔持仓</button>
      </div>
      <template v-else>
        <div class="gcb-port-kpis ft-mono">
          <div class="gcb-port-kpi">
            <span class="hint">总市值 ({{ portfolioData.base_currency }})</span>
            <b class="gcb-port-big">{{ Number(portfolioData.summary.total_value || 0).toLocaleString('en-US', { maximumFractionDigits: 0 }) }}</b>
          </div>
          <div class="gcb-port-kpi">
            <span class="hint">当日盈亏</span>
            <b :style="{ color: (portfolioData.summary.day_pnl || 0) >= 0 ? 'var(--up)' : 'var(--down)' }">
              {{ (portfolioData.summary.day_pnl || 0) >= 0 ? '+' : '' }}{{ Number(portfolioData.summary.day_pnl || 0).toLocaleString('en-US', { maximumFractionDigits: 0 }) }}
              <small>{{ fmtPct(portfolioData.summary.day_pnl_pct) }}</small>
            </b>
          </div>
          <div class="gcb-port-kpi">
            <span class="hint">累计盈亏</span>
            <b :style="{ color: (portfolioData.summary.total_pnl || 0) >= 0 ? 'var(--up)' : 'var(--down)' }">
              {{ fmtPct(portfolioData.summary.total_pnl_pct) }}
            </b>
          </div>
        </div>

        <div class="gcb-exp-block">
          <div class="gcb-exp-head">
            <div class="o2-text-tabs">
              <button type="button" :class="['o2-text-tab', exposureTab === 'asset' ? 'on' : '']" @click="exposureTab = 'asset'">资产类别</button>
              <button type="button" :class="['o2-text-tab', exposureTab === 'currency' ? 'on' : '']" @click="exposureTab = 'currency'">币种敞口</button>
            </div>
            <div class="gcb-exp-legend ft-mono">
              <span v-for="(seg, si) in (exposureTab === 'asset' ? portfolioData.asset_exposure : portfolioData.currency_exposure).slice(0, 4)" :key="seg.key">
                <i :style="{ background: EXP_COLORS[si % EXP_COLORS.length] }"></i>
                {{ exposureTab === 'asset' ? assetLabel(seg.key) : seg.key }} {{ seg.weight }}%
              </span>
            </div>
          </div>
          <div class="gcb-exp-bar">
            <span v-for="(seg, si) in (exposureTab === 'asset' ? portfolioData.asset_exposure : portfolioData.currency_exposure)" :key="'b-' + seg.key"
                  :style="{ width: seg.weight + '%', background: EXP_COLORS[si % EXP_COLORS.length] }"></span>
          </div>
        </div>

        <div class="gcb-scroll gcb-port-list">
          <div v-for="p in portfolioData.positions" :key="p.id" class="gcb-port-row"
               @click="p.asset_class !== 'cash' && (scope === 'markets' ? selectMarketSymbol({ secid: p.secid, symbol: p.symbol, name: p.name }) : openMarketDetail({ secid: p.secid, symbol: p.symbol, name: p.name }))">
            <div class="gcb-q-name">
              <span class="gcb-q-title">{{ p.name }}</span>
              <span class="gcb-q-sym ft-mono">{{ p.currency }} · {{ p.weight }}%</span>
            </div>
            <span class="gcb-q-px ft-mono">{{ p.asset_class === 'cash' ? fmtCompact(p.quantity) : fmtPrice(p.price) }}</span>
            <span class="gcb-q-pct ft-mono" :style="{ color: (p.pnl_pct || 0) >= 0 ? 'var(--up)' : 'var(--down)' }">
              {{ fmtPct(p.pnl_pct) }}
            </span>
            <span class="gcb-port-acts" @click.stop>
              <button type="button" class="wl-pin-btn" title="编辑" @click="openPortfolioAdd(p)">✎</button>
              <button type="button" class="wl-del-btn" title="删除" @click="deletePortfolioPosition(p.id)">×</button>
            </span>
          </div>
        </div>
      </template>
    </div>
  `,
}
