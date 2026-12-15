import { ref, computed } from 'vue/dist/vue.esm-bundler.js'
import { O2Echarts } from '../../widgets_hub.js'
import {
  buildEvalQuantileNavOpt,
  buildEvalQuantileBarOpt,
  buildEvalIcDecayOpt,
  buildEvalIcSeriesOpt,
  buildEvalFactorHistOpt,
  buildCorrHeatmapOpt,
} from '../charts.js'
import {
  FACTOR_FAMILIES,
  FORMULA_OPS,
  FORMULA_FIELDS,
  FORMULA_EXAMPLES,
} from '../constants.js'
import { fmtSigned, clsVal } from '../store.js'
import { L, isEn } from '../../i18n.js'

export const FactorLabView = {
  name: 'FactorLabView',
  components: { O2Echarts },
  props: {
    dark: { type: Boolean, default: false },
    colorScheme: { type: String, default: 'cn' },
    leftWidthPct: { type: Number, default: 44 },
    allFactors: { type: Array, default: () => [] },
    leaderboardMap: { type: Object, default: () => ({}) },
    universeOptions: { type: Array, default: () => [] },
    evalForm: { type: Object, required: true },
    selectedFactorId: { type: String, default: '' },
    useCustomExpr: { type: Boolean, default: false },
    customFactorExpr: { type: String, default: '' },
    factorBasket: { type: Array, default: () => [] },
    evalResult: { type: Object, default: null },
    activeBatchJob: { type: Object, default: null },
    activeEvalJob: { type: Object, default: null },
    isBatchRunning: { type: Boolean, default: false },
    isEvalRunning: { type: Boolean, default: false },
    corrModalOpen: { type: Boolean, default: false },
    corrLoading: { type: Boolean, default: false },
    corrResult: { type: Object, default: null },
  },
  emits: [
    'update:leftWidthPct',
    'update:selectedFactorId',
    'update:useCustomExpr',
    'update:customFactorExpr',
    'update:corrModalOpen',
    'select-factor',
    'run-eval',
    'run-batch',
    'save-custom-factor',
    'delete-custom-factor',
    'toggle-basket',
    'clear-basket',
    'open-corr',
    'send-basket-qlib',
    'send-factor-timing',
  ],
  setup(props, { emit }) {
    const containerRef = ref(null)
    const factorFamily = ref('ALL')
    const factorSearch = ref('')
    const factorSortKey = ref('abs_icir')
    const factorSortDir = ref('desc')
    const batchHorizon = ref(5)
    const newCustomName = ref('')
    const icPanelTab = ref('series')
    const crossPanelTab = ref('stocks')
    const formulaRef = ref(null)
    const formulaStudioOpen = ref(!!props.useCustomExpr)

    const sortedRows = computed(() => {
      const q = factorSearch.value.trim().toLowerCase()
      const rows = (props.allFactors || [])
        .filter((f) => {
          if (factorFamily.value !== 'ALL' && f.family !== factorFamily.value) return false
          if (!q) return true
          return (
            (f.id || '').toLowerCase().includes(q) ||
            (f.name || '').toLowerCase().includes(q) ||
            (f.formula || '').toLowerCase().includes(q)
          )
        })
        .map((f) => {
          const lb = props.leaderboardMap[f.id] || null
          return {
            ...f,
            ic_1d: lb ? lb.ic_1d : null,
            ic_mean: lb ? lb.ic_mean : null,
            icir: lb ? lb.icir : null,
            abs_icir: lb ? Math.abs(lb.icir || 0) : -1,
            ic_win_rate: lb ? lb.ic_win_rate : null,
            ls_spread_bps: lb ? lb.ls_spread_bps : null,
            turnover_pct: lb ? lb.turnover_pct : null,
          }
        })
      const key = factorSortKey.value
      const dir = factorSortDir.value === 'asc' ? 1 : -1
      rows.sort((a, b) => {
        const va = a[key] == null ? -999999 : Number(a[key])
        const vb = b[key] == null ? -999999 : Number(b[key])
        if (va === vb) return String(a.id).localeCompare(String(b.id))
        return (va - vb) * dir
      })
      return rows
    })

    function toggleSort(key) {
      if (factorSortKey.value === key) factorSortDir.value = factorSortDir.value === 'desc' ? 'asc' : 'desc'
      else {
        factorSortKey.value = key
        factorSortDir.value = 'desc'
      }
    }

    const activeFactorMeta = computed(() => {
      if (props.useCustomExpr) {
        return {
          id: 'custom',
          name: newCustomName.value.trim() || L('Custom Expression', '自定义表达式'),
          formula: props.customFactorExpr,
        }
      }
      return (props.allFactors || []).find((f) => f.id === props.selectedFactorId) || null
    })

    const primarySummary = computed(() => {
      const s = (props.evalResult && props.evalResult.summary) || []
      if (!s.length) return null
      const s5 = s.find((x) => x.period === '5D') || s[0]
      const s1 = s.find((x) => x.period === '1D') || s5
      return {
        ic1d: s1.ic_mean,
        ic5d: s5.ic_mean,
        icir: s5.icir,
        winRate: s5.ic_win_rate,
        spreadBps: s5.ls_spread_bps,
        turnover: s5.top_turnover_pct,
      }
    })

    function insertToken(tok) {
      const cur = props.customFactorExpr || ''
      const el = formulaRef.value
      emit('update:useCustomExpr', true)
      if (!el) {
        emit('update:customFactorExpr', cur ? `${cur} ${tok}` : tok)
        return
      }
      const start = el.selectionStart ?? cur.length
      const end = el.selectionEnd ?? cur.length
      const next = cur.slice(0, start) + tok + cur.slice(end)
      emit('update:customFactorExpr', next)
      requestAnimationFrame(() => {
        el.focus()
        el.selectionStart = el.selectionEnd = start + tok.length
      })
    }

    function applyExample(ex) {
      newCustomName.value = ex.name
      emit('update:useCustomExpr', true)
      emit('update:customFactorExpr', ex.expr)
    }

    function handleSaveCustom() {
      const expr = (props.customFactorExpr || '').trim()
      if (!expr) return
      emit('save-custom-factor', {
        name: newCustomName.value.trim() || expr.slice(0, 20),
        expr,
      })
      newCustomName.value = ''
    }

    function startSplitResize(e) {
      e.preventDefault()
      const box = containerRef.value
      if (!box) return
      const rect = box.getBoundingClientRect()
      const onMove = (ev) => {
        const pct = ((ev.clientX - rect.left) / Math.max(1, rect.width)) * 100
        emit('update:leftWidthPct', Math.max(32, Math.min(62, Math.round(pct * 10) / 10)))
      }
      const onUp = () => {
        window.removeEventListener('pointermove', onMove)
        window.removeEventListener('pointerup', onUp)
      }
      window.addEventListener('pointermove', onMove)
      window.addEventListener('pointerup', onUp)
    }

    const quantileNavOpt = computed(() => buildEvalQuantileNavOpt(props.evalResult, props.dark, props.colorScheme))
    const quantileBarOpt = computed(() => buildEvalQuantileBarOpt(props.evalResult, props.dark, props.colorScheme))
    const icDecayOpt = computed(() => buildEvalIcDecayOpt(props.evalResult, props.dark, props.colorScheme))
    const icSeriesOpt = computed(() => buildEvalIcSeriesOpt(props.evalResult, props.dark, props.colorScheme))
    const factorHistOpt = computed(() => buildEvalFactorHistOpt(props.evalResult, props.dark, props.colorScheme))
    const corrHeatmapOpt = computed(() => buildCorrHeatmapOpt(props.corrResult, props.dark, props.colorScheme))

    return {
      FACTOR_FAMILIES,
      FORMULA_OPS,
      FORMULA_FIELDS,
      FORMULA_EXAMPLES,
      containerRef,
      formulaRef,
      factorFamily,
      factorSearch,
      factorSortKey,
      factorSortDir,
      batchHorizon,
      newCustomName,
      icPanelTab,
      crossPanelTab,
      formulaStudioOpen,
      sortedRows,
      activeFactorMeta,
      primarySummary,
      quantileNavOpt,
      quantileBarOpt,
      icDecayOpt,
      icSeriesOpt,
      factorHistOpt,
      corrHeatmapOpt,
      toggleSort,
      insertToken,
      applyExample,
      handleSaveCustom,
      startSplitResize,
      fmtSigned,
      clsVal,
      L,
      isEn,
    }
  },
  template: `
  <div ref="containerRef" class="bt-factor-ide">
    <!-- Left Master Pane: Factor Library + Formula Studio -->
    <div class="bt-fac-left" :style="{ width: leftWidthPct + '%' }">
      <div class="bt-fac-filterbar">
        <div class="bt-seg">
          <button v-for="fam in FACTOR_FAMILIES" :key="fam.id" type="button"
                  :class="['bt-seg-btn', factorFamily === fam.id ? 'on' : '']"
                  @click="factorFamily = fam.id">{{ isEn ? (fam.label_en || fam.label) : fam.label }}</button>
        </div>
        <input v-model="factorSearch" type="text" class="bt-search-mini" :placeholder="L('Search factors or formulas', '搜索因子或公式')" style="min-width:110px" />
        <div class="bt-seg">
          <button v-for="hz in [1, 5, 10, 20]" :key="hz" type="button"
                  :class="['bt-seg-btn', batchHorizon === hz ? 'on' : '']"
                  @click="batchHorizon = hz">{{ hz }}D</button>
        </div>
        <button type="button" class="bt-ghost-btn" :disabled="isBatchRunning"
                @click="$emit('run-batch', { family: factorFamily === 'Custom' ? 'ALL' : factorFamily, horizon: batchHorizon })">
          {{ isBatchRunning ? L('Scanning', '扫描中') : L('Batch Eval', '批量检验') }}
        </button>
      </div>

      <div v-if="isBatchRunning && activeBatchJob" class="bt-progress-strip">
        <span>{{ activeBatchJob.stage || L('Scanning factors', '正在扫描因子') }}</span>
        <div class="bt-prog-track"><div class="bt-prog-fill" :style="{ width: (activeBatchJob.progress || 5) + '%' }"></div></div>
        <span class="ft-mono">{{ activeBatchJob.progress }}%</span>
      </div>

      <div class="bt-fac-table-wrap">
        <table class="bt-tbl">
          <thead>
            <tr>
              <th style="width:32px"></th>
              <th>{{ L('Factor', '因子') }}</th>
              <th>{{ L('Family', '分类') }}</th>
              <th class="num sortable" @click="toggleSort('ic_1d')">1D IC {{ factorSortKey==='ic_1d'?(factorSortDir==='desc'?'↓':'↑'):'' }}</th>
              <th class="num sortable" @click="toggleSort('ic_mean')">5D IC {{ factorSortKey==='ic_mean'?(factorSortDir==='desc'?'↓':'↑'):'' }}</th>
              <th class="num sortable" @click="toggleSort('abs_icir')">ICIR {{ factorSortKey==='abs_icir'?(factorSortDir==='desc'?'↓':'↑'):'' }}</th>
              <th class="num sortable" @click="toggleSort('ls_spread_bps')">{{ L('L/S bps', '多空 bps') }} {{ factorSortKey==='ls_spread_bps'?(factorSortDir==='desc'?'↓':'↑'):'' }}</th>
              <th class="num sortable" @click="toggleSort('turnover_pct')">{{ L('Turnover', '换手') }} {{ factorSortKey==='turnover_pct'?(factorSortDir==='desc'?'↓':'↑'):'' }}</th>
              <th style="width:28px"></th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="!sortedRows.length"><td colspan="9" class="bt-empty">{{ L('No matching factors', '无匹配因子') }}</td></tr>
            <tr v-for="row in sortedRows" :key="row.id"
                :class="['clickable', !useCustomExpr && selectedFactorId === row.id ? 'on' : '']"
                @click="$emit('select-factor', row)">
              <td @click.stop>
                <input type="checkbox" class="bt-chk"
                       :checked="factorBasket.includes(row.id)"
                       @change="$emit('toggle-basket', row.id)" />
              </td>
              <td>
                <div style="font-weight:500">{{ row.name }}</div>
                <div class="ft-mono bt-subtle" style="font-size:10.5px;max-width:190px;overflow:hidden;text-overflow:ellipsis">{{ row.formula }}</div>
              </td>
              <td class="bt-muted">{{ row.family === 'Custom' ? L('Custom', '自定义') : row.family }}</td>
              <td class="ft-mono num" :class="clsVal(row.ic_1d)">{{ row.ic_1d == null ? '-' : fmtSigned(row.ic_1d, '', 4) }}</td>
              <td class="ft-mono num" :class="clsVal(row.ic_mean)"><b>{{ row.ic_mean == null ? '-' : fmtSigned(row.ic_mean, '', 4) }}</b></td>
              <td class="ft-mono num">{{ row.icir == null ? '-' : fmtSigned(row.icir, '', 3) }}</td>
              <td class="ft-mono num" :class="clsVal(row.ls_spread_bps)">{{ row.ls_spread_bps == null ? '-' : fmtSigned(row.ls_spread_bps, '', 1) }}</td>
              <td class="ft-mono num bt-muted">{{ row.turnover_pct == null ? '-' : (row.turnover_pct + '%') }}</td>
              <td @click.stop>
                <button v-if="row.isCustom" type="button" class="bt-mini-act del" @click="$emit('delete-custom-factor', row.id)">×</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Collapsible Formula Studio (collapsed by default so factor leaderboard gets full height) -->
      <div class="bt-formula-studio" :class="{ collapsed: !formulaStudioOpen && !useCustomExpr }">
        <div class="bt-formula-toggle-bar" @click="formulaStudioOpen = !(formulaStudioOpen || useCustomExpr); if (!formulaStudioOpen) $emit('update:useCustomExpr', false)">
          <span style="font-weight:500;font-size:12px">{{ L('Custom Formula Studio', '自定义因子公式') }}</span>
          <span class="bt-muted" style="font-size:11.5px">{{ (formulaStudioOpen || useCustomExpr) ? L('Collapse ▾', '收起 ▾') : L('Expand ▴', '展开编写 ▴') }}</span>
        </div>
        <template v-if="formulaStudioOpen || useCustomExpr">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap">
          <div class="bt-chip-strip">
            <button v-for="op in FORMULA_OPS" :key="op.lbl" type="button" class="bt-chip-btn ft-mono"
                    @click="insertToken(op.insert)">{{ op.lbl }}</button>
            <button v-for="fd in FORMULA_FIELDS" :key="fd.lbl" type="button" class="bt-chip-btn ft-mono"
                    @click="insertToken(fd.insert)">{{ fd.lbl }}</button>
          </div>
          <div class="bt-chip-strip">
            <button v-for="ex in FORMULA_EXAMPLES" :key="ex.name" type="button" class="bt-chip-btn"
                    @click="applyExample(ex)">{{ isEn ? (ex.name_en || ex.name) : ex.name }}</button>
          </div>
        </div>

        <textarea ref="formulaRef" :value="customFactorExpr" class="bt-formula-input ft-mono" spellcheck="false"
                  placeholder="-ts_corr(rank(delta(log(volume), 2)), rank((close - open) / open), 6)"
                  @focus="$emit('update:useCustomExpr', true)"
                  @input="(e) => { $emit('update:useCustomExpr', true); $emit('update:customFactorExpr', e.target.value) }"
                  @keydown.ctrl.enter.prevent="$emit('run-eval', { custom: true })"
                  @keydown.meta.enter.prevent="$emit('run-eval', { custom: true })"></textarea>

        <div style="display:flex;align-items:center;gap:6px">
          <input v-model="newCustomName" type="text" class="bt-search-mini" :placeholder="L('Factor name', '因子名称')" style="max-width:140px" />
          <button type="button" class="bt-ghost-btn" :disabled="!customFactorExpr.trim()" @click="handleSaveCustom">{{ L('Save to List', '保存至列表') }}</button>
          <span style="flex:1"></span>
          <button type="button" class="bt-primary-btn" :disabled="isEvalRunning || !customFactorExpr.trim()"
                  @click="$emit('update:useCustomExpr', true); $emit('run-eval', { custom: true })">
            {{ isEvalRunning && useCustomExpr ? L('Computing...', '计算中...') : L('Evaluate Formula', '检验公式') }}
          </button>
        </div>
        </template>
      </div>

      <!-- Basket Action Bar -->
      <div v-if="factorBasket.length" class="bt-basket-dock">
        <span>{{ L('Selected', '已选') }} <b>{{ factorBasket.length }}</b> {{ L('factors', '项因子') }}</span>
        <div style="display:flex;align-items:center;gap:6px">
          <button type="button" class="bt-ghost-btn" :disabled="factorBasket.length < 2" @click="$emit('open-corr')">{{ L('Correlation', '相关性') }}</button>
          <button type="button" class="bt-primary-btn" @click="$emit('send-basket-qlib')">{{ L('Send to Multi-Factor', '送入多因子') }}</button>
          <button type="button" class="bt-text-btn" @click="$emit('clear-basket')">{{ L('Clear', '清空') }}</button>
        </div>
      </div>
    </div>

    <div class="bt-split-v" @pointerdown="startSplitResize"></div>

    <!-- Right Detail Pane: Alphalens Tearsheet -->
    <div class="bt-fac-right">
      <div class="bt-fac-detail-head">
        <div class="bt-th-meta">
          <div class="bt-th-title-group">
            <span class="bt-th-name">{{ (evalResult && evalResult.factor_name) || (activeFactorMeta && activeFactorMeta.name) || L('Factor Tearsheet', '因子检验') }}</span>
            <span v-if="(evalResult && evalResult.formula) || (activeFactorMeta && activeFactorMeta.formula)" class="bt-th-sub ft-mono">
              {{ (evalResult && evalResult.formula) || (activeFactorMeta && activeFactorMeta.formula) }}
            </span>
          </div>

          <div class="bt-th-actions">
            <a-select v-model:value="evalForm.universe" size="small" style="width:138px" @change="$emit('run-eval')">
              <a-select-option v-for="u in universeOptions" :key="u.value" :value="u.value">{{ u.label }}</a-select-option>
            </a-select>
            <div class="bt-seg">
              <button type="button" :class="['bt-seg-btn', evalForm.quantiles === 5 ? 'on' : '']"
                      @click="evalForm.quantiles = 5; $emit('run-eval')">{{ L('5-Quantile', '5层') }}</button>
              <button type="button" :class="['bt-seg-btn', evalForm.quantiles === 10 ? 'on' : '']"
                      @click="evalForm.quantiles = 10; $emit('run-eval')">{{ L('10-Quantile', '10层') }}</button>
            </div>
            <button type="button" :class="['bt-ghost-btn', evalForm.standardize ? 'on' : '']"
                    @click="evalForm.standardize = !evalForm.standardize; $emit('run-eval')">{{ L('Z-Score', '标准化') }}</button>
            <button type="button" :class="['bt-ghost-btn', evalForm.flip_sign ? 'on' : '']"
                    @click="evalForm.flip_sign = !evalForm.flip_sign; $emit('run-eval')">{{ L('Invert', '反向') }}</button>
            <button v-if="activeFactorMeta && !useCustomExpr" type="button" class="bt-ghost-btn"
                    @click="$emit('send-factor-timing', activeFactorMeta)">{{ L('Timing Backtest', '择时回测') }}</button>
            <button type="button" class="bt-primary-btn" :disabled="isEvalRunning" @click="$emit('run-eval')">
              {{ isEvalRunning ? L('Evaluating', '检验中') : L('Run Eval', '运行检验') }}
            </button>
          </div>
        </div>

        <div v-if="primarySummary" class="bt-fac-kpi-strip ft-mono">
          <div class="bt-kpi-item">
            <span class="bt-kpi-lbl">1D RankIC</span>
            <span :class="['bt-kpi-val', clsVal(primarySummary.ic1d)]">{{ fmtSigned(primarySummary.ic1d, '', 4) }}</span>
          </div>
          <div class="bt-kpi-item">
            <span class="bt-kpi-lbl">5D RankIC</span>
            <span :class="['bt-kpi-val', clsVal(primarySummary.ic5d)]">{{ fmtSigned(primarySummary.ic5d, '', 4) }}</span>
          </div>
          <div class="bt-kpi-item">
            <span class="bt-kpi-lbl">ICIR</span>
            <span class="bt-kpi-val">{{ fmtSigned(primarySummary.icir, '', 3) }}</span>
          </div>
          <div class="bt-kpi-item">
            <span class="bt-kpi-lbl">{{ L('IC Win%', 'IC 胜率') }}</span>
            <span class="bt-kpi-val">{{ primarySummary.winRate != null ? primarySummary.winRate + '%' : '-' }}</span>
          </div>
          <div class="bt-kpi-item">
            <span class="bt-kpi-lbl">{{ L('L/S Daily', '多空日均') }}</span>
            <span :class="['bt-kpi-val', clsVal(primarySummary.spreadBps)]">{{ fmtSigned(primarySummary.spreadBps, ' bps', 1) }}</span>
          </div>
          <div class="bt-kpi-item">
            <span class="bt-kpi-lbl">{{ L('Top Turnover', '头部换手') }}</span>
            <span class="bt-kpi-val">{{ primarySummary.turnover != null ? primarySummary.turnover + '%' : '-' }}</span>
          </div>
        </div>
      </div>

      <div v-if="isEvalRunning && activeEvalJob" class="bt-progress-strip">
        <span>{{ activeEvalJob.stage || L('Running factor evaluation', '正在运行因子检验') }}</span>
        <div class="bt-prog-track"><div class="bt-prog-fill" :style="{ width: (activeEvalJob.progress || 5) + '%' }"></div></div>
        <span class="ft-mono">{{ activeEvalJob.progress }}%</span>
      </div>

      <div class="bt-fac-canvas">
        <div v-if="!evalResult" class="bt-empty" style="padding-top:80px">{{ L('Select a factor on the left or enter a formula to evaluate', '选择左侧因子或输入公式运行检验') }}</div>

        <div v-else class="bt-card-grid">
          <div class="bt-card tall">
            <div class="bt-card-head">
              <span>{{ L('Quantile Cumulative Equity', '分层累计净值') }}</span>
              <span class="ft-mono bt-muted" style="font-weight:400;font-size:11px">{{ evalResult.symbol_count }} {{ L('symbols', '标的') }} · {{ evalResult.date_range[0] }} – {{ evalResult.date_range[1] }}</span>
            </div>
            <div class="bt-card-body"><o2-echarts :option="quantileNavOpt" :theme="dark ? 'dark' : 'light'" /></div>
          </div>

          <div class="bt-card tall">
            <div class="bt-card-head"><span>{{ L('Quantile Mean Return', '分位平均收益') }}</span></div>
            <div class="bt-card-body"><o2-echarts :option="quantileBarOpt" :theme="dark ? 'dark' : 'light'" /></div>
          </div>

          <div class="bt-card tall">
            <div class="bt-card-head">
              <span>{{ L('IC Analysis', 'IC 检验') }}</span>
              <div class="bt-seg">
                <button type="button" :class="['bt-seg-btn', icPanelTab === 'series' ? 'on' : '']" @click="icPanelTab = 'series'">{{ L('Series', '时序') }}</button>
                <button type="button" :class="['bt-seg-btn', icPanelTab === 'decay' ? 'on' : '']" @click="icPanelTab = 'decay'">{{ L('Decay', '衰减') }}</button>
              </div>
            </div>
            <div class="bt-card-body">
              <o2-echarts :option="icPanelTab === 'series' ? icSeriesOpt : icDecayOpt" :theme="dark ? 'dark' : 'light'" />
            </div>
          </div>

          <div class="bt-card tall">
            <div class="bt-card-head">
              <span>{{ L('Cross-Section', '截面特征') }} · {{ evalResult.latest_date }}</span>
              <div class="bt-seg">
                <button type="button" :class="['bt-seg-btn', crossPanelTab === 'stocks' ? 'on' : '']" @click="crossPanelTab = 'stocks'">{{ L('Top/Bottom', '头尾标的') }}</button>
                <button type="button" :class="['bt-seg-btn', crossPanelTab === 'dist' ? 'on' : '']" @click="crossPanelTab = 'dist'">{{ L('Distribution', '数值分布') }}</button>
              </div>
            </div>
            <div v-if="crossPanelTab === 'dist'" class="bt-card-body">
              <o2-echarts :option="factorHistOpt" :theme="dark ? 'dark' : 'light'" />
            </div>
            <div v-else class="bt-card-body bt-scroll" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:4px 6px">
              <table class="bt-tbl">
                <thead><tr><th>{{ L('Long', '多头') }}</th><th>{{ L('Name', '名称') }}</th><th class="num">{{ L('Score', '因子值') }}</th></tr></thead>
                <tbody>
                  <tr v-for="(s, i) in (evalResult.top_stocks || []).slice(0, 10)" :key="s.symbol">
                    <td class="ft-mono">{{ i + 1 }}</td>
                    <td>{{ s.name }}</td>
                    <td class="ft-mono num bt-up">{{ fmtSigned(s.factor_val, '', 2) }}</td>
                  </tr>
                </tbody>
              </table>
              <table class="bt-tbl">
                <thead><tr><th>{{ L('Short', '空头') }}</th><th>{{ L('Name', '名称') }}</th><th class="num">{{ L('Score', '因子值') }}</th></tr></thead>
                <tbody>
                  <tr v-for="(s, i) in (evalResult.bottom_stocks || []).slice(0, 10)" :key="s.symbol">
                    <td class="ft-mono">{{ i + 1 }}</td>
                    <td>{{ s.name }}</td>
                    <td class="ft-mono num bt-down">{{ fmtSigned(s.factor_val, '', 2) }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>

    <aui-dialog :open="corrModalOpen" :title="L('Cross-Sectional Rank Correlation Matrix', '因子横截面秩相关矩阵')" :footer="null" width="660px"
                @update:open="(v) => $emit('update:corrModalOpen', v)">
      <div v-if="corrLoading" class="bt-empty">{{ L('Computing correlation...', '正在计算相关性...') }}</div>
      <template v-else-if="corrResult">
        <div v-if="corrResult.high_pairs && corrResult.high_pairs.length"
             style="padding:7px 10px;margin-bottom:8px;border-radius:7px;font-size:12px;background:var(--bt-surface);color:var(--bt-text-secondary)">
          {{ L('High collinearity:', '高共线性：') }}
          <span v-for="hp in corrResult.high_pairs" :key="hp.a + hp.b" class="ft-mono" style="margin-right:10px;color:var(--bt-text)">
            {{ hp.a }} × {{ hp.b }} {{ hp.corr }}
          </span>
        </div>
        <div style="height:360px"><o2-echarts :option="corrHeatmapOpt" :theme="dark ? 'dark' : 'light'" /></div>
      </template>
    </aui-dialog>
  </div>
  `,
}
