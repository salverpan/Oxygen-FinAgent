import { ref, computed, watch } from 'vue/dist/vue.esm-bundler.js'
import { CN_TIER_OPTIONS, SYNC_PRESETS, MARKET_LABELS, MARKET_LABELS_EN } from '../constants.js'
import { L, isEn } from '../../i18n.js'

export const WarehouseView = {
  name: 'WarehouseView',
  props: {
    envStatus: { type: Object, required: true },
    storeSymbols: { type: Array, default: () => [] },
    syncForm: { type: Object, required: true },
    autoSync: {
      type: Object,
      default: () => ({ enabled: true, cn_time: '16:30', us_time: '06:30', last_cn_date: '', last_us_date: '' }),
    },
    isSyncRunning: { type: Boolean, default: false },
    activeSyncJob: { type: Object, default: null },
    resumableSync: { type: Object, default: null },
  },
  emits: [
    'toggle-scope',
    'apply-sync-preset',
    'import-watchlist',
    'run-sync',
    'run-incremental',
    'save-auto-sync',
    'stop-sync',
    'refresh-symbols',
    'pick-backtest-symbol',
  ],
  setup(props) {
    const marketFilter = ref('ALL')
    const symbolSearch = ref('')
    const displayLimit = ref(150)

    watch([marketFilter, symbolSearch], () => {
      displayLimit.value = 150
    })

    const maxBarsCount = computed(() => {
      let mx = 1
      for (const s of (props.storeSymbols || [])) {
        if ((s.rows || 0) > mx) mx = s.rows
      }
      return mx
    })

    const filteredSymbols = computed(() => {
      const q = symbolSearch.value.trim().toLowerCase()
      return (props.storeSymbols || []).filter((s) => {
        if (marketFilter.value !== 'ALL' && s.market !== marketFilter.value) return false
        if (!q) return true
        return (
          (s.symbol || '').toLowerCase().includes(q) ||
          (s.name || '').toLowerCase().includes(q) ||
          (s.industry || '').toLowerCase().includes(q)
        )
      })
    })

    const visibleSymbols = computed(() => filteredSymbols.value.slice(0, displayLimit.value))

    function loadMoreSymbols() {
      displayLimit.value += 200
    }

    const marketTabs = computed(() => [
      { k: 'ALL', l: L('All', '全部') },
      { k: 'CN_STOCK', l: L('CN Stock', 'A股') },
      { k: 'CN_ETF', l: L('CN ETF', 'A股ETF') },
      { k: 'HK_STOCK', l: L('HK Stock', '港股') },
      { k: 'US_STOCK', l: L('US Stock', '美股') },
      { k: 'US_ETF', l: L('US ETF', '美股ETF') },
      { k: 'GLOBAL', l: L('Global', '全球') },
    ])

    function marketText(code) {
      return (isEn.value ? MARKET_LABELS_EN[code] : MARKET_LABELS[code]) || code || '-'
    }

    return {
      CN_TIER_OPTIONS,
      SYNC_PRESETS,
      marketTabs,
      marketFilter,
      symbolSearch,
      displayLimit,
      maxBarsCount,
      filteredSymbols,
      visibleSymbols,
      loadMoreSymbols,
      marketText,
      L,
      isEn,
    }
  },
  template: `
  <div class="bt-ware-shell">
    <!-- Top Warehouse & Engine Overview Strip -->
    <div class="bt-ware-metrics ft-mono">
      <div class="bt-kpi-item">
        <span class="bt-kpi-lbl">{{ L('Synced Symbols', '同步标的') }}</span>
        <span class="bt-kpi-val">{{ Number((envStatus.store && envStatus.store.symbols) || 0).toLocaleString() }}</span>
      </div>
      <div class="bt-kpi-item">
        <span class="bt-kpi-lbl">{{ L('PIT Financials', 'PIT 财报') }}</span>
        <span class="bt-kpi-val" style="font-size:13px">
          {{ Number((envStatus.store && envStatus.store.fundamental_rows) || 0).toLocaleString() }}
          <span v-if="envStatus.store && envStatus.store.fundamental_symbols" class="bt-muted" style="font-size:11px">
            ({{ envStatus.store.fundamental_symbols }}{{ isEn ? '' : '只' }})
          </span>
        </span>
      </div>
      <div class="bt-kpi-item">
        <span class="bt-kpi-lbl">{{ L('Date Span', '数据跨度') }}</span>
        <span class="bt-kpi-val" style="font-size:13px">
          {{ (envStatus.store && envStatus.store.min_date) ? (envStatus.store.min_date + ' – ' + envStatus.store.max_date) : '-' }}
        </span>
      </div>
      <div class="bt-kpi-item">
        <span class="bt-kpi-lbl">{{ L('Engine Health', '引擎状态') }}</span>
        <div class="bt-env-badges">
          <span :class="['bt-env-dot', envStatus.ok ? 'ok' : 'off']">Python</span>
          <span :class="['bt-env-dot', (envStatus.store && envStatus.store.qlib_bin_ready) ? 'ok' : 'off']">Qlib</span>
          <span :class="['bt-env-dot', envStatus.tushare_ready ? 'ok' : 'off']">Tushare</span>
        </div>
      </div>
    </div>

    <div class="bt-ware-body">
      <!-- Left Inspector: Scrollable Market Config + Sticky Sync CTA Footer -->
      <div class="bt-ware-left">
        <div class="bt-ware-left-scroll">
        <!-- Independent Market Cards (each market isolated in its own card) -->
        <div class="bt-inspector-sec">
          <div class="bt-sec-label">
            <span>{{ L('Select Data by Market', '按市场选择数据') }}</span>
            <span class="bt-subtle">{{ L('Toggle & Configure', '勾选开启 · 独立配置') }}</span>
          </div>
          <div class="bt-mkt-stack">
            <!-- Card 1: A-Shares -->
            <div :class="['bt-mkt-card', syncForm.cnEnabled ? 'on' : 'off']">
              <div class="bt-mkt-head" @click="syncForm.cnEnabled = !syncForm.cnEnabled">
                <div class="bt-mkt-title-wrap">
                  <span class="bt-mkt-title">{{ L('CN A-Shares', 'A股市场') }}</span>
                  <span class="bt-mkt-sub">
                    {{ syncForm.cnEnabled ? (syncForm.cnTier === 'all' ? L('All ~5500', '全A ~5500只') : syncForm.cnTier === 'hs300' ? L('CSI 300', '沪深300') : syncForm.cnTier === 'zz500' ? L('CSI 500', '中证500') : L('ETF Only', '仅ETF')) : L('Off', '已关闭') }}
                  </span>
                </div>
                <input type="checkbox" class="bt-chk" v-model="syncForm.cnEnabled" @click.stop />
              </div>
              <div v-if="syncForm.cnEnabled" class="bt-mkt-body">
                <div class="bt-seg" style="width:100%;display:grid;grid-template-columns:repeat(4,minmax(0,1fr))">
                  <button v-for="t in CN_TIER_OPTIONS" :key="t.id" type="button"
                          :class="['bt-seg-btn', syncForm.cnTier === t.id ? 'on' : '']"
                          @click="syncForm.cnTier = t.id">{{ isEn ? (t.label_en || t.label) : t.label }}</button>
                </div>
                <div v-if="syncForm.cnTier !== 'etf'" class="bt-pill-row">
                  <button type="button" :class="['bt-pill-chk', syncForm.cnEtf ? 'on' : '']"
                          @click="syncForm.cnEtf = !syncForm.cnEtf">{{ syncForm.cnEtf ? '✓ ' : '' }}{{ L('Incl. CN ETF', '含A股ETF') }}</button>
                  <button v-if="syncForm.cnTier === 'all'" type="button"
                          :class="['bt-pill-chk', syncForm.include_delisted ? 'on' : '']"
                          @click="syncForm.include_delisted = !syncForm.include_delisted">{{ syncForm.include_delisted ? '✓ ' : '' }}{{ L('Incl. Delisted', '含退市股') }}</button>
                </div>
                <div class="bt-pill-row">
                  <button type="button" :class="['bt-pill-chk', syncForm.cn1d ? 'on' : '']"
                          @click="syncForm.cn1d = !syncForm.cn1d">{{ syncForm.cn1d ? '✓ ' : '' }}{{ L('1D', '日线') }}</button>
                  <button type="button" :class="['bt-pill-chk', syncForm.cn5m ? 'on' : '']"
                          @click="syncForm.cn5m = !syncForm.cn5m">{{ syncForm.cn5m ? '✓ ' : '' }}{{ L('5m', '5分钟') }}</button>
                  <button v-if="syncForm.cnTier !== 'etf'" type="button" :class="['bt-pill-chk', syncForm.cnFund ? 'on' : '']"
                          @click="syncForm.cnFund = !syncForm.cnFund">{{ syncForm.cnFund ? '✓ ' : '' }}{{ L('Financials', '财报') }}</button>
                  <button v-if="syncForm.cnTier !== 'etf'" type="button" :class="['bt-pill-chk', syncForm.cnMoneyflow ? 'on' : '']"
                          @click="syncForm.cnMoneyflow = !syncForm.cnMoneyflow">{{ syncForm.cnMoneyflow ? '✓ ' : '' }}{{ L('Flow', '资金流') }}</button>
                </div>
                <div v-if="syncForm.cn5m" class="bt-mkt-subrow">
                  <span class="bt-mkt-sublbl">{{ L('5m Depth', '5m 深度') }}</span>
                  <div class="bt-seg">
                    <button v-for="y5 in [1, 3, 5, 10]" :key="y5" type="button"
                            :class="['bt-seg-btn', Number(syncForm.years_5m) === y5 ? 'on' : '']"
                            @click="syncForm.years_5m = y5">{{ y5 }}{{ L('Y', '年') }}</button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Card 2: HK -->
            <div :class="['bt-mkt-card', syncForm.hkEnabled ? 'on' : 'off']">
              <div class="bt-mkt-head" @click="syncForm.hkEnabled = !syncForm.hkEnabled">
                <div class="bt-mkt-title-wrap">
                  <span class="bt-mkt-title">{{ L('HK Market', '港股市场') }}</span>
                  <span class="bt-mkt-sub">{{ syncForm.hkEnabled ? L('Core Leaders ~60', '核心龙头 ~60只') : L('Off', '已关闭') }}</span>
                </div>
                <input type="checkbox" class="bt-chk" v-model="syncForm.hkEnabled" @click.stop />
              </div>
              <div v-if="syncForm.hkEnabled" class="bt-mkt-body">
                <div class="bt-pill-row">
                  <button type="button" :class="['bt-pill-chk', syncForm.hk1d ? 'on' : '']"
                          @click="syncForm.hk1d = !syncForm.hk1d">{{ syncForm.hk1d ? '✓ ' : '' }}{{ L('1D', '日线') }}</button>
                  <button type="button" :class="['bt-pill-chk', syncForm.hk5m ? 'on' : '']"
                          @click="syncForm.hk5m = !syncForm.hk5m">{{ syncForm.hk5m ? '✓ ' : '' }}{{ L('5m (60D)', '5分钟 (近60天)') }}</button>
                </div>
              </div>
            </div>

            <!-- Card 3: US -->
            <div :class="['bt-mkt-card', syncForm.usEnabled ? 'on' : 'off']">
              <div class="bt-mkt-head" @click="syncForm.usEnabled = !syncForm.usEnabled">
                <div class="bt-mkt-title-wrap">
                  <span class="bt-mkt-title">{{ L('US Market', '美股市场') }}</span>
                  <span class="bt-mkt-sub">{{ syncForm.usEnabled ? L('Core + ETF ~126', '核心股 + ETF ~126只') : L('Off', '已关闭') }}</span>
                </div>
                <input type="checkbox" class="bt-chk" v-model="syncForm.usEnabled" @click.stop />
              </div>
              <div v-if="syncForm.usEnabled" class="bt-mkt-body">
                <div class="bt-pill-row">
                  <button type="button" :class="['bt-pill-chk', syncForm.usStocks ? 'on' : '']"
                          @click="syncForm.usStocks = !syncForm.usStocks">{{ syncForm.usStocks ? '✓ ' : '' }}{{ L('US Core', '美股核心') }}</button>
                  <button type="button" :class="['bt-pill-chk', syncForm.usEtf ? 'on' : '']"
                          @click="syncForm.usEtf = !syncForm.usEtf">{{ syncForm.usEtf ? '✓ ' : '' }}{{ L('US ETF', '美股ETF') }}</button>
                </div>
                <div class="bt-pill-row">
                  <button type="button" :class="['bt-pill-chk', syncForm.us1d ? 'on' : '']"
                          @click="syncForm.us1d = !syncForm.us1d">{{ syncForm.us1d ? '✓ ' : '' }}{{ L('1D', '日线') }}</button>
                  <button type="button" :class="['bt-pill-chk', syncForm.us5m ? 'on' : '']"
                          @click="syncForm.us5m = !syncForm.us5m">{{ syncForm.us5m ? '✓ ' : '' }}{{ L('5m (60D)', '5分钟 (近60天)') }}</button>
                  <button type="button" :class="['bt-pill-chk', syncForm.usFund ? 'on' : '']"
                          @click="syncForm.usFund = !syncForm.usFund">{{ syncForm.usFund ? '✓ ' : '' }}{{ L('Financials', '财报') }}</button>
                </div>
              </div>
            </div>

            <!-- Card 4: Global -->
            <div :class="['bt-mkt-card', syncForm.globalEnabled ? 'on' : 'off']">
              <div class="bt-mkt-head" @click="syncForm.globalEnabled = !syncForm.globalEnabled">
                <div class="bt-mkt-title-wrap">
                  <span class="bt-mkt-title">{{ L('Global Macro', '全球宏观') }}</span>
                  <span class="bt-mkt-sub">{{ syncForm.globalEnabled ? L('Indices / Cmdty / FX / Crypto · 1D', '指数/商品/汇率/加密 · 日线') : L('Off', '已关闭') }}</span>
                </div>
                <input type="checkbox" class="bt-chk" v-model="syncForm.globalEnabled" @click.stop />
              </div>
            </div>
          </div>
        </div>

        <div class="bt-inspector-sec">
          <div class="bt-sec-label">
            <span>{{ L('Time Range & Sync', '时间范围与同步') }}</span>
            <span class="bt-subtle">{{ L('Auto-skip existing dates', '自动跳过已有日期') }}</span>
          </div>
          <div class="bt-inset-group">

            <div class="bt-form-row">
              <span class="bt-row-lbl">{{ L('Mode', '时间方式') }}</span>
              <div class="bt-row-ctrl">
                <div class="bt-seg">
                  <button type="button" :class="['bt-seg-btn', syncForm.rangeMode === 'years' ? 'on' : '']"
                          @click="syncForm.rangeMode = 'years'">{{ L('By Years', '按年数') }}</button>
                  <button type="button" :class="['bt-seg-btn', syncForm.rangeMode === 'custom_dates' ? 'on' : '']"
                          @click="syncForm.rangeMode = 'custom_dates'">{{ L('Date Range', '起止日') }}</button>
                </div>
              </div>
            </div>

            <div v-if="syncForm.rangeMode === 'years'" class="bt-form-row">
              <span class="bt-row-lbl">{{ L('Lookback', '回溯年数') }}</span>
              <div class="bt-row-ctrl" style="display:flex;align-items:center;gap:4px">
                <div class="bt-seg">
                  <button v-for="y in [3, 5, 10]" :key="y" type="button"
                          :class="['bt-seg-btn', Number(syncForm.years) === y ? 'on' : '']"
                          @click="syncForm.years = y">{{ y }}{{ L('Y', '年') }}</button>
                </div>
                <a-input-number v-model:value="syncForm.years" :min="0.5" :max="20" :step="1" size="small" style="width:62px" />
              </div>
            </div>
            <template v-else>
              <div class="bt-form-row">
                <span class="bt-row-lbl">{{ L('Start Date', '开始日期') }}</span>
                <div class="bt-row-ctrl"><input v-model="syncForm.start_date" type="date" class="bt-date-native ft-mono" /></div>
              </div>
              <div class="bt-form-row">
                <span class="bt-row-lbl">{{ L('End Date', '结束日期') }}</span>
                <div class="bt-row-ctrl"><input v-model="syncForm.end_date" type="date" class="bt-date-native ft-mono" /></div>
              </div>
            </template>

            <div class="bt-form-row col">
              <div style="display:flex;align-items:center;justify-content:space-between">
                <span class="bt-row-lbl">{{ L('Extra Symbols', '追加代码') }}</span>
                <button type="button" class="bt-text-btn" @click="$emit('import-watchlist')">{{ L('Import Watchlist', '导入自选') }}</button>
              </div>
              <a-textarea v-model:value="syncForm.custom_symbols_text" :rows="2" size="small"
                          placeholder="TSLA, NVDA, 600519.SH, 0700.HK" />
            </div>
          </div>
        </div>

        <div class="bt-inspector-sec">
          <div class="bt-sec-label">
            <span>{{ L('Auto Update', '自动更新') }}</span>
            <span class="bt-subtle">{{ autoSync.enabled ? L('Enabled', '已启用') : L('Disabled', '已关闭') }}</span>
          </div>
          <div class="bt-inset-group">
            <div class="bt-form-row clickable" @click="autoSync.enabled = !autoSync.enabled; $emit('save-auto-sync')">
              <span class="bt-row-lbl">{{ L('Auto incremental sync after close', '交易日盘后自动补拉') }}</span>
              <div class="bt-row-ctrl" @click.stop>
                <input type="checkbox" class="bt-chk" v-model="autoSync.enabled" @change="$emit('save-auto-sync')" />
              </div>
            </div>
            <div v-if="autoSync.enabled" class="bt-autosync-cards">
              <div class="bt-autosync-card">
                <div class="bt-autosync-head">
                  <span class="bt-autosync-mkt">{{ L('CN & HK', 'A股与港股') }}</span>
                  <input v-model="autoSync.cn_time" type="time" class="bt-date-native ft-mono bt-autosync-time" @change="$emit('save-auto-sync')" />
                </div>
                <div class="bt-autosync-foot">
                  <span class="bt-autosync-k">{{ L('Last Sync', '最近同步日期') }}</span>
                  <span class="bt-autosync-v ft-mono">{{ autoSync.last_cn_date || L('Never', '暂未执行') }}</span>
                </div>
              </div>
              <div class="bt-autosync-card">
                <div class="bt-autosync-head">
                  <span class="bt-autosync-mkt">{{ L('US & Global', '美股与全球') }}</span>
                  <input v-model="autoSync.us_time" type="time" class="bt-date-native ft-mono bt-autosync-time" @change="$emit('save-auto-sync')" />
                </div>
                <div class="bt-autosync-foot">
                  <span class="bt-autosync-k">{{ L('Last Sync', '最近同步日期') }}</span>
                  <span class="bt-autosync-v ft-mono">{{ autoSync.last_us_date || L('Never', '暂未执行') }}</span>
                </div>
              </div>
            </div>
            <div v-else-if="autoSync.last_cn_date || autoSync.last_us_date" class="bt-autosync-cards">
              <div class="bt-autosync-card">
                <div class="bt-autosync-foot">
                  <span class="bt-autosync-k">{{ L('CN & HK · Last Sync', 'A股与港股 · 最近同步') }}</span>
                  <span class="bt-autosync-v ft-mono">{{ autoSync.last_cn_date || L('Never', '暂未执行') }}</span>
                </div>
              </div>
              <div class="bt-autosync-card">
                <div class="bt-autosync-foot">
                  <span class="bt-autosync-k">{{ L('US & Global · Last Sync', '美股与全球 · 最近同步') }}</span>
                  <span class="bt-autosync-v ft-mono">{{ autoSync.last_us_date || L('Never', '暂未执行') }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>

        <!-- Sticky Sync Action Footer -->
        <div class="bt-ware-foot">
          <div v-if="!isSyncRunning && resumableSync" class="bt-ware-foot-sub">
            <span class="ft-mono bt-muted" style="font-size:11px">
              {{ L('Checkpoint', '断点进度') }} {{ resumableSync.done_symbols }} / {{ resumableSync.total_symbols }}
            </span>
            <button type="button" class="bt-text-btn" @click="$emit('run-sync', resumableSync)">{{ L('Resume Sync', '继续同步') }}</button>
          </div>
          <div v-if="activeSyncJob && isSyncRunning" class="bt-ware-foot-prog">
            <div style="display:flex;justify-content:space-between;font-size:11px" class="bt-muted">
              <span>{{ activeSyncJob.stage }}</span>
              <span class="ft-mono">{{ activeSyncJob.progress }}%</span>
            </div>
            <div class="bt-prog-track" style="width:100%">
              <div class="bt-prog-fill" :style="{ width: (activeSyncJob.progress || 3) + '%' }"></div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:6px">
            <button type="button" class="bt-primary-btn" style="flex:1" :disabled="isSyncRunning" @click="$emit('run-sync')">
              {{ isSyncRunning ? L('Syncing...', '同步中...') : L('Full / Gap Sync', '全量/补缺同步') }}
            </button>
            <button v-if="!isSyncRunning" type="button" class="bt-ghost-btn" @click="$emit('run-incremental')">{{ L('Incremental', '增量更新') }}</button>
            <button v-else type="button" class="bt-ghost-btn" @click="$emit('stop-sync')">{{ L('Pause', '暂停') }}</button>
          </div>
        </div>
      </div>

      <!-- Right Table: Local Symbol Coverage (Paginated for 5500+ A-shares) -->
      <div class="bt-ware-right">
        <div class="bt-pane-head" style="padding:0 12px">
          <span class="bt-pane-title">
            {{ L('Local Symbols', '本地标的明细') }}
            <span class="bt-muted ft-mono" style="font-size:11.5px;font-weight:400;margin-left:6px">
              {{ filteredSymbols.length.toLocaleString() }}{{ isEn ? '' : ' 只' }}
            </span>
          </span>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
            <div class="bt-seg">
              <button v-for="mk in marketTabs" :key="mk.k" type="button"
                      :class="['bt-seg-btn', marketFilter === mk.k ? 'on' : '']"
                      @click="marketFilter = mk.k">{{ mk.l }}</button>
            </div>
            <input v-model="symbolSearch" type="text" class="bt-search-mini" :placeholder="L('Symbol / Name / Sector', '代码 / 名称 / 行业')" style="width:140px" />
            <button type="button" class="bt-ghost-btn" @click="$emit('refresh-symbols')">{{ L('Refresh', '刷新') }}</button>
          </div>
        </div>

        <div class="bt-card-body bt-scroll">
          <table class="bt-tbl">
            <thead>
              <tr>
                <th>{{ L('Symbol', '代码') }}</th><th>{{ L('Name', '名称') }}</th><th>{{ L('Market', '市场') }}</th><th>{{ L('Sector', '行业') }}</th>
                <th class="num">{{ L('1D Bars', '日线数') }}</th><th>{{ L('Coverage', '覆盖区间') }}</th>
                <th class="num">5m</th><th class="num">{{ L('Val', '估值') }}</th><th class="num">{{ L('Fin', '财报') }}</th><th class="num"></th>
              </tr>
            </thead>
            <tbody>
              <tr v-if="!visibleSymbols.length"><td colspan="10" class="bt-empty">{{ L('No local data yet', '暂无本地数据') }}</td></tr>
              <tr v-for="s in visibleSymbols" :key="s.symbol">
                <td class="ft-mono"><b>{{ s.symbol }}</b></td>
                <td>{{ s.name }}</td>
                <td class="bt-muted">{{ marketText(s.market) }}</td>
                <td class="bt-muted">{{ s.industry || '-' }}</td>
                <td class="ft-mono num">
                  <span class="bt-cov-bar"><i class="bt-cov-fill" :style="{ width: Math.min(100, Math.round((s.rows / maxBarsCount) * 100)) + '%' }"></i></span>
                  {{ s.rows }}
                </td>
                <td class="ft-mono bt-muted">{{ s.min_date }} – {{ s.max_date }}</td>
                <td class="ft-mono num bt-muted">{{ s.has_5m ? '5m' : '-' }}</td>
                <td class="ft-mono num bt-muted">{{ s.has_basic ? L('Yes', '有') : '-' }}</td>
                <td class="ft-mono num bt-muted">{{ s.has_fundamental ? 'PIT' : '-' }}</td>
                <td class="num">
                  <button type="button" class="bt-text-btn" @click="$emit('pick-backtest-symbol', s)">{{ L('Backtest', '回测') }}</button>
                </td>
              </tr>
            </tbody>
          </table>
          <div v-if="filteredSymbols.length > visibleSymbols.length"
               style="display:flex;justify-content:center;padding:10px 0">
            <button type="button" class="bt-ghost-btn" @click="loadMoreSymbols">
              {{ L('Load more (' + visibleSymbols.length + ' / ' + filteredSymbols.length.toLocaleString() + ')', '加载更多（已显示 ' + visibleSymbols.length + ' / ' + filteredSymbols.length.toLocaleString() + ' 只）') }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
  `,
}
