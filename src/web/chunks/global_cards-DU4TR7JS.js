import{b as h}from"./chunk-CTBKGFEL.js";import{ka as u,p as y}from"./chunk-FQOBZPHV.js";import"./chunk-VC46IEJQ.js";var B={CNY:"\xA5",CNH:"\xA5",RMB:"\xA5",USD:"$",HKD:"HK$",EUR:"\u20AC",GBP:"\xA3",JPY:"\xA5",CHF:"CHF "},q=["\u5468\u65E5","\u5468\u4E00","\u5468\u4E8C","\u5468\u4E09","\u5468\u56DB","\u5468\u4E94","\u5468\u516D"];function w(o){if(o==null)return null;let p=String(o).replace(/,/g,"").match(/[+-]?\d+(?:\.\d+)?/);return p?Number(p[0]):null}var I={name:"GlobalCardBody",props:{widget:{type:Object,required:!0},scope:{type:String,default:"dashboard"}},setup(){let o=h(),p=y("asset"),k=["#5a89d1","#d49b38","#4aa38b","#8c8c96","#7c6fd6","#4a9ab8"],x={equity:"\u6743\u76CA\u80A1\u7968",etf:"ETF",bond:"\u5229\u7387\u56FD\u503A",commodity:"\u5546\u54C1\u9EC4\u91D1",crypto:"\u52A0\u5BC6\u8D44\u4EA7",cash:"\u73B0\u91D1",fx:"\u5916\u6C47"};function _(t){return x[String(t||"").toLowerCase()]||String(t||"").toUpperCase()}function g(t){return B[String(t||"").toUpperCase()]||""}function F(t,s,e=!1){let a=Number(t);if(!Number.isFinite(a))return"-";let c=g(s);return`${e&&a>0?"+":a<0?"-":""}${c}${Math.abs(a).toLocaleString("en-US",{maximumFractionDigits:0})}`}function S(t){return t?t.asset_class==="cash"?o.fmtCompact(t.quantity):`${g(t.currency)}${o.fmtPrice(t.price)}`:"-"}function P(t){let s=Number(t);return t!=null&&Number.isFinite(s)?`${s.toFixed(s>=100||s>=10?1:2)}x`:"-"}function D(t){let s=Number(t);return t!=null&&Number.isFinite(s)?`${s.toFixed(s>=10?1:2)}%`:"-"}function M(t){let s=String(t||"").trim();if(!s)return"";let e=s.match(/(\d{2}-\d{2})$/);return e?e[1]:s.slice(0,10)}function C(t){if(!t)return"-";let s=Number(t.pe_ttm),e=Number(t.eps_yoy);return!Number.isFinite(s)||!Number.isFinite(e)||s<=0||e<=0?"-":`${(s/e).toFixed(2)}x`}function E(t){let s=String(t||"");return/分红|派息|dividend/i.test(s)?"\u5206\u7EA2":/回购|buyback|repurchase/i.test(s)?"\u56DE\u8D2D":/季报|第三季度|第一季度|10-Q|Q[1-4]/i.test(s)?"\u5B63\u62A5":/年报|年度报告|半年报|10-K/i.test(s)?"\u8D22\u62A5":/订单|合同|协议|中标|长协/i.test(s)?"\u8BA2\u5355":/纪要|调研|投资者关系/i.test(s)?"\u7EAA\u8981":/8-K|SEC|披露/i.test(s)?"\u62AB\u9732":"\u516C\u544A"}function T(t){if(!t)return"-";let s=new Date(t*1e3),e=new Date,a=new Date(e.getFullYear(),e.getMonth(),e.getDate()).getTime(),c=new Date(s.getFullYear(),s.getMonth(),s.getDate()).getTime(),i=Math.round((c-a)/864e5),n=String(s.getHours()).padStart(2,"0"),r=String(s.getMinutes()).padStart(2,"0");if(i===0)return`\u4ECA\u65E5 ${n}:${r}`;if(i===1)return`\u660E\u65E5 ${n}:${r}`;if(i===-1)return`\u6628\u65E5 ${n}:${r}`;if(i>1&&i<=6)return`${q[s.getDay()]} ${n}:${r}`;let l=String(s.getMonth()+1).padStart(2,"0"),m=String(s.getDate()).padStart(2,"0");return`${l}-${m} ${n}:${r}`}function $(t){if(!t||!t.actual)return"";let s=w(t.actual),e=w(t.forecast);return s==null||e==null||s===e?"":s>e?"up":"down"}function R(t){let s=String(t&&t.title||"");return s.replace(/\s*Earnings Release\s*$/i,"").replace(/\s*\([^)]+\)\s*$/,"").trim()||s}function N(t){if(t&&t.symbol)return String(t.symbol).replace(/^[A-Z]+\./,"");let s=String(t&&t.title||"").match(/\(([A-Z0-9.-]+)\)/);return s?s[1]:""}let A=u(()=>{let t=Math.floor((o.clockNow&&o.clockNow.value||Date.now())/1e3),s=o.econCalendar&&o.econCalendar.events||[],e=s.find(l=>l&&l.impact==="high"&&(l.ts||0)>t)||s.find(l=>l&&(l.ts||0)>t);if(!e)return null;let a=Math.max(0,(e.ts||0)-t),c=Math.floor(a/86400),i=Math.floor(a%86400/3600),n=Math.floor(a%3600/60),r=c>0?`T-${c}d ${String(i).padStart(2,"0")}:${String(n).padStart(2,"0")}`:`T-${String(i).padStart(2,"0")}:${String(n).padStart(2,"0")}`;return{id:e.id,title:e.title,country:e.country,countdown:r}}),b=u(()=>{let t=o.portfolioData||{},s=Array.isArray(t.positions)?t.positions:[],e=t.summary||{},c=(Array.isArray(t.asset_exposure)?t.asset_exposure:[]).find(d=>String(d.key||"").toLowerCase()==="cash"),n=s.filter(d=>String(d.asset_class||"").toLowerCase()!=="cash").slice().sort((d,v)=>(Number(v.weight)||0)-(Number(d.weight)||0)),r=n.slice(0,3).reduce((d,v)=>d+(Number(v.weight)||0),0),l=n.length&&Number(n[0].weight)||0,m=Number(e.total_value)||0,W=Number(e.day_pnl)||0,f=m-W;return{cashWeight:c?Number(c.weight||0):null,top3Text:`${r.toFixed(1)}%`,maxSingleText:`\u5355\u7968\u6700\u5927 ${l.toFixed(1)}%`,prevTotal:f>0?f:m}});function O(t){let s=b.value.prevTotal;return!s||s<=0||!t?0:Math.round((Number(t.day_pnl_base)||0)/s*1e4)}return{...o,exposureTab:p,EXP_COLORS:k,assetLabel:_,ccySym:g,fmtMoney:F,fmtPosPrice:S,fmtMult:P,fmtPctPlain:D,shortDate:M,sfPeg:C,filingTag:E,fmtCalRelTime:T,actualTone:$,parseEarnName:R,parseEarnSym:N,nextFocusEvent:A,portMetrics:b,posBps:O}},template:`
    <!-- 1. Global Market Board (Unified Watchlist / Indices / US-HK / FX / Commodities / Bonds / Crypto / Movers) -->
    <div v-if="widget.type === 'global_market_board'" class="ft-panel-body gcb-body-flush">
      <div v-if="(widget.config && widget.config.board) === 'watchlist'" class="gcb-sub-input">
        <symbol-picker
          mode="add"
          :watchlist="marketOverview.watchlist"
          compact
          placeholder="\u641C\u7D22\u6807\u7684\u52A0\u5165\u81EA\u9009\u2026"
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
        <div v-else-if="!globalBoardItems(widget).length" class="gcb-empty">\u6682\u65E0\u884C\u60C5\u6570\u636E</div>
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
          <span class="gcb-cal-focus-tag ft-mono">\u7126\u70B9</span>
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
        <div v-else-if="!econCalendarFiltered(widget).length" class="gcb-empty">\u6682\u65E0\u5339\u914D\u7684\u5B8F\u89C2\u6216\u8D22\u62A5\u4E8B\u4EF6</div>
        <table v-else-if="(widget.config && widget.config.calFilter) === 'earnings'" class="gcb-table">
          <thead>
            <tr>
              <th>\u7A97\u53E3</th>
              <th>\u516C\u53F8</th>
              <th class="right">EPS \u9884\u671F</th>
              <th class="right">EPS \u5B9E\u9645</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="ev in econCalendarFiltered(widget)" :key="ev.id"
                @click="onAskAiFromWidget('\u8BF7\u5206\u6790\u5373\u5C06\u53D1\u5E03\u8D22\u62A5\u7684\u300C' + ev.title + '\u300D\uFF08EPS \u9884\u671F ' + (ev.forecast || '-') + '\uFF09\uFF0C\u6838\u5FC3\u5173\u6CE8\u70B9\u4E0E\u6CE2\u52A8\u98CE\u9669')">
              <td class="ft-mono sec">{{ fmtCalRelTime(ev.ts) }}</td>
              <td>
                <div class="gcb-sym-cell">
                  <span class="gcb-sym-nm">{{ parseEarnName(ev) }}</span>
                  <span v-if="parseEarnSym(ev)" class="gcb-sym-cd ft-mono">{{ parseEarnSym(ev) }}</span>
                </div>
              </td>
              <td class="right ft-mono sec">{{ ev.forecast || '-' }}</td>
              <td class="right ft-mono" :class="ev.actual ? 'strong' : 'muted'">{{ ev.actual || '\u5F85\u516C\u5E03' }}</td>
            </tr>
          </tbody>
        </table>
        <table v-else class="gcb-table">
          <thead>
            <tr>
              <th>\u65F6\u95F4</th>
              <th>\u56FD\u522B</th>
              <th>\u6743\u91CD</th>
              <th>\u4E8B\u4EF6</th>
              <th class="right">\u5B9E\u9645</th>
              <th class="right">\u9884\u671F</th>
              <th class="right">\u524D\u503C</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="ev in econCalendarFiltered(widget)" :key="ev.id"
                :class="{ selected: nextFocusEvent && nextFocusEvent.id === ev.id }"
                @click="onAskAiFromWidget('\u8BF7\u6DF1\u5EA6\u89E3\u8BFB\u5373\u5C06/\u521A\u516C\u5E03\u7684\u5168\u7403\u5B8F\u89C2\u4E8B\u4EF6\u300C' + ev.country + ' ' + ev.title + '\u300D\uFF08\u524D\u503C ' + (ev.previous || '-') + '\uFF0C\u9884\u671F ' + (ev.forecast || '-') + '\uFF0C\u5B9E\u9645 ' + (ev.actual || '\u5F85\u516C\u5E03') + '\uFF09\uFF0C\u5BF9\u80A1\u503A\u6C47\u5546\u54C1\u7684\u6F5C\u5728\u5F71\u54CD\u8DEF\u5F84')">
              <td class="ft-mono" :class="(nextFocusEvent && nextFocusEvent.id === ev.id) ? 'accent' : 'sec'">{{ fmtCalRelTime(ev.ts) }}</td>
              <td class="ft-mono sec">{{ ev.country }}</td>
              <td>
                <span :class="['gcb-imp-bars', ev.impact === 'high' ? 'high' : (ev.impact === 'medium' ? 'med' : 'low')]">
                  <i></i><i></i><i></i>
                </span>
              </td>
              <td class="gcb-td-event" :title="ev.title">{{ ev.title }}</td>
              <td class="right ft-mono" :class="[ev.actual ? 'strong' : 'muted', actualTone(ev)]">{{ ev.actual || '\u5F85\u516C\u5E03' }}</td>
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
        <div v-else-if="!volRegime.metrics.length" class="gcb-empty">\u6682\u65E0\u6CE2\u52A8\u7387\u4E0E\u4FE1\u7528\u6570\u636E</div>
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

    <!-- 5. Security Detail (\u6807\u7684\u8BE6\u60C5: \u6838\u5FC3\u6307\u6807 / \u516C\u544A\u62AB\u9732) -->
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
      <div v-else-if="!secFundamentals" class="gcb-empty">\u9009\u62E9\u4EFB\u610F\u6807\u7684\u67E5\u770B\u8BE6\u60C5</div>
      <div v-else class="gcb-scroll gcb-sf-wrap">
        <div class="gcb-sf-hero">
          <div class="gcb-sf-id">
            <div class="gcb-sf-title-row">
              <strong class="gcb-sf-name">{{ secFundamentals.name || secFundamentals.symbol }}</strong>
              <span class="gcb-sf-meta ft-mono">
                {{ secFundamentals.symbol }}<template v-if="secFundamentals.market_cap"> \xB7 {{ fmtMcap(secFundamentals.market_cap) }}</template><template v-if="secFundamentals.next_earnings"> \xB7 \u8D22\u62A5 {{ shortDate(secFundamentals.next_earnings) }}</template>
              </span>
            </div>
            <div v-if="week52PosPct(secFundamentals) !== null" class="gcb-sf-w52 ft-mono">
              <span>52W {{ fmtPrice(secFundamentals.week52_low) }}</span>
              <span class="gcb-w52-bar"><i class="gcb-w52-pin" :style="{ left: week52PosPct(secFundamentals) + '%' }"></i></span>
              <span>{{ fmtPrice(secFundamentals.week52_high) }} \xB7 {{ week52PosPct(secFundamentals) }}%</span>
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
          <div v-if="!(secFundamentals.announcements && secFundamentals.announcements.length)" class="gcb-empty" style="padding:24px 0">\u6682\u65E0\u8FD1\u671F\u516C\u544A</div>
          <table v-else class="gcb-table gcb-table-inset">
            <tbody>
              <tr v-for="(an, ai) in secFundamentals.announcements.slice(0, 6)" :key="'an-' + ai"
                  @click="an.url ? openNewsInBrowser(an.url) : onAskAiFromWidget('\u8BF7\u89E3\u8BFB\u516C\u544A\uFF1A' + an.title)">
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
            <div class="gcb-kv"><span>\u8FDC\u671F P/E</span><b class="ft-mono">{{ fmtMult(secFundamentals.pe_fwd) }}</b></div>
            <div class="gcb-kv"><span>P/B</span><b class="ft-mono">{{ fmtMult(secFundamentals.pb) }}</b></div>
            <div class="gcb-kv"><span>P/S</span><b class="ft-mono">{{ fmtMult(secFundamentals.ps) }}</b></div>
            <div class="gcb-kv"><span>EV/EBITDA</span><b class="ft-mono">{{ fmtMult(secFundamentals.ev_ebitda) }}</b></div>
            <div class="gcb-kv"><span>\u80A1\u606F\u7387</span><b class="ft-mono">{{ fmtPctPlain(secFundamentals.div_yield) }}</b></div>
            <div class="gcb-kv"><span>ROE</span><b class="ft-mono">{{ fmtPctPlain(secFundamentals.roe) }}</b></div>
            <div class="gcb-kv"><span>\u6BDB\u5229\u7387</span><b class="ft-mono">{{ fmtPctPlain(secFundamentals.gross_margin) }}</b></div>
            <div class="gcb-kv"><span>\u8425\u4E1A\u5229\u6DA6\u7387</span><b class="ft-mono">{{ fmtPctPlain(secFundamentals.op_margin) }}</b></div>
            <div class="gcb-kv"><span>\u8425\u6536\u540C\u6BD4</span><b class="ft-mono" :style="{ color: (secFundamentals.rev_yoy || 0) > 0 ? 'var(--up)' : ((secFundamentals.rev_yoy || 0) < 0 ? 'var(--down)' : '') }">{{ secFundamentals.rev_yoy != null ? fmtPct(secFundamentals.rev_yoy) : '-' }}</b></div>
            <div class="gcb-kv"><span>\u5229\u6DA6\u540C\u6BD4</span><b class="ft-mono" :style="{ color: (secFundamentals.eps_yoy || 0) > 0 ? 'var(--up)' : ((secFundamentals.eps_yoy || 0) < 0 ? 'var(--down)' : '') }">{{ secFundamentals.eps_yoy != null ? fmtPct(secFundamentals.eps_yoy) : '-' }}</b></div>
            <div class="gcb-kv"><span>Beta</span><b class="ft-mono">{{ secFundamentals.beta ?? '-' }}</b></div>
          </div>
          <div class="gcb-sf-foot">
            <span class="muted">PEG <b class="ft-mono accent" style="margin-left:6px">{{ sfPeg(secFundamentals) }}</b></span>
            <span class="muted">\u8D1F\u503A/\u6743\u76CA <b class="ft-mono" style="color:var(--foreground);margin-left:6px">{{ secFundamentals.debt_to_equity != null ? secFundamentals.debt_to_equity + '%' : '-' }}</b></span>
          </div>
        </template>
      </div>
    </div>

    <!-- 6. Portfolio Detail (\u6301\u4ED3\u8BE6\u60C5) -->
    <div v-else-if="widget.type === 'portfolio_monitor'" class="ft-panel-body gcb-body-flush">
      <div v-if="!portfolioData.positions.length" class="gcb-port-empty">
        <div class="hint" style="font-size:12.5px">\u5C1A\u672A\u5F55\u5165\u6301\u4ED3</div>
        <button type="button" class="ft-btn on" style="margin-top:6px" @click="openPortfolioAdd(null)">+ \u6DFB\u52A0\u9996\u7B14\u6301\u4ED3</button>
      </div>
      <template v-else>
        <div class="gcb-port-top">
          <div class="gcb-stat-row">
            <div class="gcb-stat-cell">
              <span class="gcb-stat-lbl">\u603B\u51C0\u503C</span>
              <span class="gcb-stat-val ft-mono">{{ fmtMoney(portfolioData.summary.total_value, portfolioData.base_currency) }}</span>
              <span class="gcb-stat-meta ft-mono">{{ portMetrics.cashWeight !== null ? ('\u73B0\u91D1 ' + portMetrics.cashWeight + '%') : ((portfolioData.summary.count || portfolioData.positions.length) + ' \u7B14\u6301\u4ED3') }}</span>
            </div>
            <div class="gcb-stat-cell">
              <span class="gcb-stat-lbl">\u5F53\u65E5\u76C8\u4E8F</span>
              <span class="gcb-stat-val ft-mono" :style="{ color: (portfolioData.summary.day_pnl || 0) >= 0 ? 'var(--up)' : 'var(--down)' }">{{ fmtMoney(portfolioData.summary.day_pnl, portfolioData.base_currency, true) }}</span>
              <span class="gcb-stat-meta ft-mono" :style="{ color: (portfolioData.summary.day_pnl || 0) >= 0 ? 'var(--up)' : 'var(--down)' }">{{ fmtPct(portfolioData.summary.day_pnl_pct) }}</span>
            </div>
            <div class="gcb-stat-cell">
              <span class="gcb-stat-lbl">\u7D2F\u8BA1\u76C8\u4E8F</span>
              <span class="gcb-stat-val ft-mono" :style="{ color: (portfolioData.summary.total_pnl || 0) >= 0 ? 'var(--up)' : 'var(--down)' }">{{ fmtMoney(portfolioData.summary.total_pnl, portfolioData.base_currency, true) }}</span>
              <span class="gcb-stat-meta ft-mono" :style="{ color: (portfolioData.summary.total_pnl || 0) >= 0 ? 'var(--up)' : 'var(--down)' }">{{ fmtPct(portfolioData.summary.total_pnl_pct) }}</span>
            </div>
            <div class="gcb-stat-cell">
              <span class="gcb-stat-lbl">Top3 \u96C6\u4E2D\u5EA6</span>
              <span class="gcb-stat-val ft-mono">{{ portMetrics.top3Text }}</span>
              <span class="gcb-stat-meta ft-mono">{{ portMetrics.maxSingleText }}</span>
            </div>
          </div>

          <div class="gcb-exp-block">
            <div class="gcb-exp-head">
              <span class="gcb-exp-title">\u655E\u53E3\u5206\u5E03</span>
              <div class="o2-text-tabs">
                <button type="button" :class="['o2-text-tab', exposureTab === 'asset' ? 'on' : '']" @click="exposureTab = 'asset'">\u8D44\u4EA7\u7C7B\u522B</button>
                <button type="button" :class="['o2-text-tab', exposureTab === 'currency' ? 'on' : '']" @click="exposureTab = 'currency'">\u5E01\u79CD</button>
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
                <th>\u6301\u4ED3</th>
                <th class="right">\u6743\u91CD</th>
                <th class="right">\u73B0\u4EF7</th>
                <th class="right">\u7D2F\u8BA1\u76C8\u4E8F</th>
                <th class="right">\u8D21\u732E</th>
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
                    <button type="button" class="wl-pin-btn" title="\u7F16\u8F91" @click="openPortfolioAdd(p)">\u270E</button>
                    <button type="button" class="wl-del-btn" title="\u5220\u9664" @click="deletePortfolioPosition(p.id)">\xD7</button>
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </template>
    </div>
  `};export{I as GlobalCardBody};
