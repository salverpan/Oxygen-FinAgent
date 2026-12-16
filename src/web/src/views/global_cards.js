import { ref, computed } from 'vue/dist/vue.esm-bundler.js'
import { useO2Context } from '../core/context.js'

const CCY_SYM = {
  CNY: '¥',
  CNH: '¥',
  RMB: '¥',
  USD: '$',
  HKD: 'HK$',
  EUR: '€',
  GBP: '£',
  JPY: '¥',
  CHF: 'CHF ',
}

const WEEKDAYS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']

function parseLeadNum(s) {
  if (s == null) return null
  const m = String(s).replace(/,/g, '').match(/[+-]?\d+(?:\.\d+)?/)
  return m ? Number(m[0]) : null
}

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
    const EXP_COLORS = ['#5a89d1', '#d49b38', '#4aa38b', '#8c8c96', '#7c6fd6', '#4a9ab8']
    const ASSET_LABELS = {
      equity: '权益股票',
      etf: 'ETF',
      bond: '利率国债',
      commodity: '商品黄金',
      crypto: '加密资产',
      cash: '现金',
      fx: '外汇',
    }
    function assetLabel(k) {
      return ASSET_LABELS[String(k || '').toLowerCase()] || String(k || '').toUpperCase()
    }
    function ccySym(c) {
      return CCY_SYM[String(c || '').toUpperCase()] || ''
    }
    function fmtMoney(val, ccy, signed = false) {
      const n = Number(val)
      if (!Number.isFinite(n)) return '-'
      const sym = ccySym(ccy)
      const sign = signed ? (n > 0 ? '+' : (n < 0 ? '-' : '')) : (n < 0 ? '-' : '')
      return `${sign}${sym}${Math.abs(n).toLocaleString('en-US', { maximumFractionDigits: 0 })}`
    }
    function fmtPosPrice(p) {
      if (!p) return '-'
      if (p.asset_class === 'cash') return ctx.fmtCompact(p.quantity)
      return `${ccySym(p.currency)}${ctx.fmtPrice(p.price)}`
    }
    function fmtMult(v) {
      const n = Number(v)
      return v != null && Number.isFinite(n) ? `${n.toFixed(n >= 100 ? 1 : (n >= 10 ? 1 : 2))}x` : '-'
    }
    function fmtPctPlain(v) {
      const n = Number(v)
      return v != null && Number.isFinite(n) ? `${n.toFixed(n >= 10 ? 1 : 2)}%` : '-'
    }
    function shortDate(s) {
      const str = String(s || '').trim()
      if (!str) return ''
      const m = str.match(/(\d{2}-\d{2})$/)
      return m ? m[1] : str.slice(0, 10)
    }
    function sfPeg(f) {
      if (!f) return '-'
      const pe = Number(f.pe_ttm)
      const eg = Number(f.eps_yoy)
      if (!Number.isFinite(pe) || !Number.isFinite(eg) || pe <= 0 || eg <= 0) return '-'
      return `${(pe / eg).toFixed(2)}x`
    }
    function filingTag(title) {
      const t = String(title || '')
      if (/分红|派息|dividend/i.test(t)) return '分红'
      if (/回购|buyback|repurchase/i.test(t)) return '回购'
      if (/季报|第三季度|第一季度|10-Q|Q[1-4]/i.test(t)) return '季报'
      if (/年报|年度报告|半年报|10-K/i.test(t)) return '财报'
      if (/订单|合同|协议|中标|长协/i.test(t)) return '订单'
      if (/纪要|调研|投资者关系/i.test(t)) return '纪要'
      if (/8-K|SEC|披露/i.test(t)) return '披露'
      return '公告'
    }
    function fmtCalRelTime(ts) {
      if (!ts) return '-'
      const d = new Date(ts * 1000)
      const now = new Date()
      const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
      const startEv = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()
      const dayDiff = Math.round((startEv - startToday) / 86400000)
      const hh = String(d.getHours()).padStart(2, '0')
      const mi = String(d.getMinutes()).padStart(2, '0')
      if (dayDiff === 0) return `今日 ${hh}:${mi}`
      if (dayDiff === 1) return `明日 ${hh}:${mi}`
      if (dayDiff === -1) return `昨日 ${hh}:${mi}`
      if (dayDiff > 1 && dayDiff <= 6) return `${WEEKDAYS[d.getDay()]} ${hh}:${mi}`
      const mm = String(d.getMonth() + 1).padStart(2, '0')
      const dd = String(d.getDate()).padStart(2, '0')
      return `${mm}-${dd} ${hh}:${mi}`
    }
    function actualTone(ev) {
      if (!ev || !ev.actual) return ''
      const a = parseLeadNum(ev.actual)
      const f = parseLeadNum(ev.forecast)
      if (a == null || f == null || a === f) return ''
      return a > f ? 'up' : 'down'
    }
    function parseEarnName(ev) {
      const t = String((ev && ev.title) || '')
      return t.replace(/\s*Earnings Release\s*$/i, '').replace(/\s*\([^)]+\)\s*$/, '').trim() || t
    }
    function parseEarnSym(ev) {
      if (ev && ev.symbol) return String(ev.symbol).replace(/^[A-Z]+\./, '')
      const m = String((ev && ev.title) || '').match(/\(([A-Z0-9.-]+)\)/)
      return m ? m[1] : ''
    }

    const nextFocusEvent = computed(() => {
      const nowSec = Math.floor(((ctx.clockNow && ctx.clockNow.value) || Date.now()) / 1000)
      const raw = (ctx.econCalendar && ctx.econCalendar.events) || []
      const hit = raw.find((e) => e && e.impact === 'high' && (e.ts || 0) > nowSec)
        || raw.find((e) => e && (e.ts || 0) > nowSec)
      if (!hit) return null
      const diff = Math.max(0, (hit.ts || 0) - nowSec)
      const days = Math.floor(diff / 86400)
      const hrs = Math.floor((diff % 86400) / 3600)
      const mins = Math.floor((diff % 3600) / 60)
      const cd = days > 0
        ? `T-${days}d ${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}`
        : `T-${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}`
      return { id: hit.id, title: hit.title, country: hit.country, countdown: cd }
    })

    const portMetrics = computed(() => {
      const pd = ctx.portfolioData || {}
      const pos = Array.isArray(pd.positions) ? pd.positions : []
      const sum = pd.summary || {}
      const assetExp = Array.isArray(pd.asset_exposure) ? pd.asset_exposure : []
      const cashSeg = assetExp.find((s) => String(s.key || '').toLowerCase() === 'cash')
      const nonCash = pos.filter((p) => String(p.asset_class || '').toLowerCase() !== 'cash')
      const sorted = nonCash.slice().sort((a, b) => (Number(b.weight) || 0) - (Number(a.weight) || 0))
      const top3 = sorted.slice(0, 3).reduce((acc, p) => acc + (Number(p.weight) || 0), 0)
      const maxSingle = sorted.length ? (Number(sorted[0].weight) || 0) : 0
      const totalVal = Number(sum.total_value) || 0
      const dayPnl = Number(sum.day_pnl) || 0
      const prevTotal = totalVal - dayPnl
      return {
        cashWeight: cashSeg ? Number(cashSeg.weight || 0) : null,
        top3Text: `${top3.toFixed(1)}%`,
        maxSingleText: `单票最大 ${maxSingle.toFixed(1)}%`,
        prevTotal: prevTotal > 0 ? prevTotal : totalVal,
      }
    })

    function posBps(p) {
      const base = portMetrics.value.prevTotal
      if (!base || base <= 0 || !p) return 0
      return Math.round(((Number(p.day_pnl_base) || 0) / base) * 10000)
    }

    return {
      ...ctx,
      exposureTab,
      EXP_COLORS,
      assetLabel,
      ccySym,
      fmtMoney,
      fmtPosPrice,
      fmtMult,
      fmtPctPlain,
      shortDate,
      sfPeg,
      filingTag,
      fmtCalRelTime,
      actualTone,
      parseEarnName,
      parseEarnSym,
      nextFocusEvent,
      portMetrics,
      posBps,
    }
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
      <div v-if="nextFocusEvent" class="gcb-cal-banner">
        <div class="gcb-cal-banner-l">
          <span class="gcb-cal-focus-tag ft-mono">焦点</span>
          <span class="gcb-cal-focus-ttl" :title="nextFocusEvent.title">{{ nextFocusEvent.title }}</span>
        </div>
        <span class="gcb-cal-focus-cd ft-mono">{{ nextFocusEvent.countdown }}</span>
      </div>
      <div class="gcb-scroll">
        <div v-if="econCalendar.loading && !econCalendar.events.length" class="o2-skel-list">
          <div v-for="i in 6" :key="'ecsk-' + i" class="o2-skel-row">
            <span class="o2-skel" style="width:68px;height:10px;flex:none"></span>
            <span class="o2-skel" :style="{ width: (46 + (i % 3) * 12) + '%', height: '11px' }"></span>
            <span class="o2-skel" style="width:46px;height:10px;flex:none"></span>
          </div>
        </div>
        <div v-else-if="!econCalendarFiltered(widget).length" class="gcb-empty">暂无匹配的宏观或财报事件</div>
        <table v-else-if="(widget.config && widget.config.calFilter) === 'earnings'" class="gcb-table">
          <thead>
            <tr>
              <th>窗口</th>
              <th>公司</th>
              <th class="right">EPS 预期</th>
              <th class="right">EPS 实际</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="ev in econCalendarFiltered(widget)" :key="ev.id"
                @click="onAskAiFromWidget('请分析即将发布财报的「' + ev.title + '」（EPS 预期 ' + (ev.forecast || '-') + '），核心关注点与波动风险')">
              <td class="ft-mono sec">{{ fmtCalRelTime(ev.ts) }}</td>
              <td>
                <div class="gcb-sym-cell">
                  <span class="gcb-sym-nm">{{ parseEarnName(ev) }}</span>
                  <span v-if="parseEarnSym(ev)" class="gcb-sym-cd ft-mono">{{ parseEarnSym(ev) }}</span>
                </div>
              </td>
              <td class="right ft-mono sec">{{ ev.forecast || '-' }}</td>
              <td class="right ft-mono" :class="ev.actual ? 'strong' : 'muted'">{{ ev.actual || '待公布' }}</td>
            </tr>
          </tbody>
        </table>
        <table v-else class="gcb-table">
          <thead>
            <tr>
              <th>时间</th>
              <th>国别</th>
              <th>权重</th>
              <th>事件</th>
              <th class="right">实际</th>
              <th class="right">预期</th>
              <th class="right">前值</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="ev in econCalendarFiltered(widget)" :key="ev.id"
                :class="{ selected: nextFocusEvent && nextFocusEvent.id === ev.id }"
                @click="onAskAiFromWidget('请深度解读即将/刚公布的全球宏观事件「' + ev.country + ' ' + ev.title + '」（前值 ' + (ev.previous || '-') + '，预期 ' + (ev.forecast || '-') + '，实际 ' + (ev.actual || '待公布') + '），对股债汇商品的潜在影响路径')">
              <td class="ft-mono" :class="(nextFocusEvent && nextFocusEvent.id === ev.id) ? 'accent' : 'sec'">{{ fmtCalRelTime(ev.ts) }}</td>
              <td class="ft-mono sec">{{ ev.country }}</td>
              <td>
                <span :class="['gcb-imp-bars', ev.impact === 'high' ? 'high' : (ev.impact === 'medium' ? 'med' : 'low')]">
                  <i></i><i></i><i></i>
                </span>
              </td>
              <td class="gcb-td-event" :title="ev.title">{{ ev.title }}</td>
              <td class="right ft-mono" :class="[ev.actual ? 'strong' : 'muted', actualTone(ev)]">{{ ev.actual || '待公布' }}</td>
              <td class="right ft-mono sec">{{ ev.forecast || '-' }}</td>
              <td class="right ft-mono muted">{{ ev.previous || '-' }}</td>
            </tr>
          </tbody>
        </table>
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

    <!-- 5. Security Detail (标的详情: 核心指标 / 公告披露) -->
    <div v-else-if="widget.type === 'security_fundamentals'" class="ft-panel-body gcb-sf-body">
      <div v-if="secFundamentalsLoading" class="o2-skel-kv-wrap">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px">
          <div style="display:flex;flex-direction:column;gap:6px;flex:1">
            <span class="o2-skel" style="width:48%;height:15px"></span>
            <span class="o2-skel" style="width:36%;height:10px"></span>
          </div>
          <span class="o2-skel" style="width:74px;height:18px"></span>
        </div>
        <div class="o2-skel-kv-grid">
          <div v-for="i in 12" :key="'sfsk-' + i" class="o2-skel-kv-cell">
            <span class="o2-skel" style="width:44%;height:10px"></span>
            <span class="o2-skel" style="width:30%;height:11px"></span>
          </div>
        </div>
      </div>
      <div v-else-if="!secFundamentals" class="gcb-empty">选择任意标的查看详情</div>
      <div v-else class="gcb-scroll gcb-sf-wrap">
        <div class="gcb-sf-hero">
          <div class="gcb-sf-id">
            <div class="gcb-sf-title-row">
              <strong class="gcb-sf-name">{{ secFundamentals.name || secFundamentals.symbol }}</strong>
              <span class="gcb-sf-meta ft-mono">
                {{ secFundamentals.symbol }}<template v-if="secFundamentals.market_cap"> · {{ fmtMcap(secFundamentals.market_cap) }}</template><template v-if="secFundamentals.next_earnings"> · 财报 {{ shortDate(secFundamentals.next_earnings) }}</template>
              </span>
            </div>
            <div v-if="week52PosPct(secFundamentals) !== null" class="gcb-sf-w52 ft-mono">
              <span>52W {{ fmtPrice(secFundamentals.week52_low) }}</span>
              <span class="gcb-w52-bar"><i class="gcb-w52-pin" :style="{ left: week52PosPct(secFundamentals) + '%' }"></i></span>
              <span>{{ fmtPrice(secFundamentals.week52_high) }} · {{ week52PosPct(secFundamentals) }}%</span>
            </div>
          </div>
          <div v-if="secFundamentals.price != null" class="gcb-sf-px ft-mono">
            <div class="gcb-sf-px-val">{{ fmtPrice(secFundamentals.price) }}</div>
            <div v-if="secFundamentals.pct != null" class="gcb-sf-px-pct"
                 :style="{ color: secFundamentals.pct >= 0 ? 'var(--up)' : 'var(--down)' }">
              {{ fmtPct(secFundamentals.pct) }}
            </div>
          </div>
        </div>

        <template v-if="(widget.config && widget.config.secTab) === 'filings'">
          <div v-if="!(secFundamentals.announcements && secFundamentals.announcements.length)" class="gcb-empty" style="padding:24px 0">暂无近期公告</div>
          <table v-else class="gcb-table gcb-table-inset">
            <tbody>
              <tr v-for="(an, ai) in secFundamentals.announcements.slice(0, 6)" :key="'an-' + ai"
                  @click="an.url ? openNewsInBrowser(an.url) : onAskAiFromWidget('请解读公告：' + an.title)">
                <td class="ft-mono muted" style="width:54px">{{ shortDate(an.date) || '-' }}</td>
                <td class="gcb-td-wrap">{{ an.title }}</td>
                <td class="right ft-mono sec" style="width:44px">{{ filingTag(an.title) }}</td>
              </tr>
            </tbody>
          </table>
        </template>
        <template v-else>
          <div class="gcb-kv-grid">
            <div class="gcb-kv"><span>P/E TTM</span><b class="ft-mono">{{ fmtMult(secFundamentals.pe_ttm) }}</b></div>
            <div class="gcb-kv"><span>远期 P/E</span><b class="ft-mono">{{ fmtMult(secFundamentals.pe_fwd) }}</b></div>
            <div class="gcb-kv"><span>P/B</span><b class="ft-mono">{{ fmtMult(secFundamentals.pb) }}</b></div>
            <div class="gcb-kv"><span>P/S</span><b class="ft-mono">{{ fmtMult(secFundamentals.ps) }}</b></div>
            <div class="gcb-kv"><span>EV/EBITDA</span><b class="ft-mono">{{ fmtMult(secFundamentals.ev_ebitda) }}</b></div>
            <div class="gcb-kv"><span>股息率</span><b class="ft-mono">{{ fmtPctPlain(secFundamentals.div_yield) }}</b></div>
            <div class="gcb-kv"><span>ROE</span><b class="ft-mono">{{ fmtPctPlain(secFundamentals.roe) }}</b></div>
            <div class="gcb-kv"><span>毛利率</span><b class="ft-mono">{{ fmtPctPlain(secFundamentals.gross_margin) }}</b></div>
            <div class="gcb-kv"><span>营业利润率</span><b class="ft-mono">{{ fmtPctPlain(secFundamentals.op_margin) }}</b></div>
            <div class="gcb-kv"><span>营收同比</span><b class="ft-mono" :style="{ color: (secFundamentals.rev_yoy || 0) > 0 ? 'var(--up)' : ((secFundamentals.rev_yoy || 0) < 0 ? 'var(--down)' : '') }">{{ secFundamentals.rev_yoy != null ? fmtPct(secFundamentals.rev_yoy) : '-' }}</b></div>
            <div class="gcb-kv"><span>利润同比</span><b class="ft-mono" :style="{ color: (secFundamentals.eps_yoy || 0) > 0 ? 'var(--up)' : ((secFundamentals.eps_yoy || 0) < 0 ? 'var(--down)' : '') }">{{ secFundamentals.eps_yoy != null ? fmtPct(secFundamentals.eps_yoy) : '-' }}</b></div>
            <div class="gcb-kv"><span>Beta</span><b class="ft-mono">{{ secFundamentals.beta ?? '-' }}</b></div>
          </div>
          <div class="gcb-sf-foot">
            <span class="muted">PEG <b class="ft-mono accent" style="margin-left:6px">{{ sfPeg(secFundamentals) }}</b></span>
            <span class="muted">负债/权益 <b class="ft-mono" style="color:var(--foreground);margin-left:6px">{{ secFundamentals.debt_to_equity != null ? secFundamentals.debt_to_equity + '%' : '-' }}</b></span>
          </div>
        </template>
      </div>
    </div>

    <!-- 6. Portfolio Detail (持仓详情) -->
    <div v-else-if="widget.type === 'portfolio_monitor'" class="ft-panel-body gcb-body-flush">
      <div v-if="!portfolioData.positions.length" class="gcb-port-empty">
        <div class="hint" style="font-size:12.5px">尚未录入持仓</div>
        <button type="button" class="ft-btn on" style="margin-top:6px" @click="openPortfolioAdd(null)">+ 添加首笔持仓</button>
      </div>
      <template v-else>
        <div class="gcb-port-top">
          <div class="gcb-stat-row">
            <div class="gcb-stat-cell">
              <span class="gcb-stat-lbl">总净值</span>
              <span class="gcb-stat-val ft-mono">{{ fmtMoney(portfolioData.summary.total_value, portfolioData.base_currency) }}</span>
              <span class="gcb-stat-meta ft-mono">{{ portMetrics.cashWeight !== null ? ('现金 ' + portMetrics.cashWeight + '%') : ((portfolioData.summary.count || portfolioData.positions.length) + ' 笔持仓') }}</span>
            </div>
            <div class="gcb-stat-cell">
              <span class="gcb-stat-lbl">当日盈亏</span>
              <span class="gcb-stat-val ft-mono" :style="{ color: (portfolioData.summary.day_pnl || 0) >= 0 ? 'var(--up)' : 'var(--down)' }">{{ fmtMoney(portfolioData.summary.day_pnl, portfolioData.base_currency, true) }}</span>
              <span class="gcb-stat-meta ft-mono" :style="{ color: (portfolioData.summary.day_pnl || 0) >= 0 ? 'var(--up)' : 'var(--down)' }">{{ fmtPct(portfolioData.summary.day_pnl_pct) }}</span>
            </div>
            <div class="gcb-stat-cell">
              <span class="gcb-stat-lbl">累计盈亏</span>
              <span class="gcb-stat-val ft-mono" :style="{ color: (portfolioData.summary.total_pnl || 0) >= 0 ? 'var(--up)' : 'var(--down)' }">{{ fmtMoney(portfolioData.summary.total_pnl, portfolioData.base_currency, true) }}</span>
              <span class="gcb-stat-meta ft-mono" :style="{ color: (portfolioData.summary.total_pnl || 0) >= 0 ? 'var(--up)' : 'var(--down)' }">{{ fmtPct(portfolioData.summary.total_pnl_pct) }}</span>
            </div>
            <div class="gcb-stat-cell">
              <span class="gcb-stat-lbl">Top3 集中度</span>
              <span class="gcb-stat-val ft-mono">{{ portMetrics.top3Text }}</span>
              <span class="gcb-stat-meta ft-mono">{{ portMetrics.maxSingleText }}</span>
            </div>
          </div>

          <div class="gcb-exp-block">
            <div class="gcb-exp-head">
              <span class="gcb-exp-title">敞口分布</span>
              <div class="o2-text-tabs">
                <button type="button" :class="['o2-text-tab', exposureTab === 'asset' ? 'on' : '']" @click="exposureTab = 'asset'">资产类别</button>
                <button type="button" :class="['o2-text-tab', exposureTab === 'currency' ? 'on' : '']" @click="exposureTab = 'currency'">币种</button>
              </div>
            </div>
            <div class="gcb-stack-bar">
              <span v-for="(seg, si) in (exposureTab === 'asset' ? portfolioData.asset_exposure : portfolioData.currency_exposure)" :key="'b-' + seg.key"
                    :style="{ width: seg.weight + '%', background: EXP_COLORS[si % EXP_COLORS.length] }"></span>
            </div>
            <div class="gcb-stack-legend ft-mono">
              <span v-for="(seg, si) in (exposureTab === 'asset' ? portfolioData.asset_exposure : portfolioData.currency_exposure).slice(0, 5)" :key="seg.key">
                <i :style="{ background: EXP_COLORS[si % EXP_COLORS.length] }"></i>
                {{ exposureTab === 'asset' ? assetLabel(seg.key) : seg.key }} {{ seg.weight }}%
              </span>
            </div>
          </div>
        </div>

        <div class="gcb-scroll">
          <table class="gcb-table gcb-port-table">
            <thead>
              <tr>
                <th>持仓</th>
                <th class="right">权重</th>
                <th class="right">现价</th>
                <th class="right">累计盈亏</th>
                <th class="right">贡献</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="p in portfolioData.positions" :key="p.id" class="gcb-port-tr"
                  @click="p.asset_class !== 'cash' && (scope === 'markets' ? selectMarketSymbol({ secid: p.secid, symbol: p.symbol, name: p.name }) : openMarketDetail({ secid: p.secid, symbol: p.symbol, name: p.name }))">
                <td>
                  <div class="gcb-sym-cell">
                    <span class="gcb-sym-nm">{{ p.name }}</span>
                    <span class="gcb-sym-cd ft-mono">{{ p.currency }}</span>
                  </div>
                </td>
                <td class="right ft-mono">{{ p.weight }}%</td>
                <td class="right ft-mono">{{ fmtPosPrice(p) }}</td>
                <td class="right ft-mono" :style="{ color: (p.pnl_pct || 0) >= 0 ? 'var(--up)' : 'var(--down)' }">{{ fmtPct(p.pnl_pct) }}</td>
                <td class="right ft-mono gcb-port-contrib-td">
                  <span class="gcb-port-bps" :style="{ color: posBps(p) > 0 ? 'var(--up)' : (posBps(p) < 0 ? 'var(--down)' : 'var(--muted-foreground)') }">
                    {{ posBps(p) > 0 ? '+' : '' }}{{ posBps(p) }} bps
                  </span>
                  <span class="gcb-port-acts" @click.stop>
                    <button type="button" class="wl-pin-btn" title="编辑" @click="openPortfolioAdd(p)">✎</button>
                    <button type="button" class="wl-del-btn" title="删除" @click="deletePortfolioPosition(p.id)">×</button>
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </template>
    </div>
  `,
}
