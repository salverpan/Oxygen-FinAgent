import { ref, onMounted, onBeforeUnmount, watch, nextTick } from 'vue/dist/vue.esm-bundler.js'
import { getEchartsSync, loadEcharts } from '../echarts_loader.js'
import { createChart, ColorType, CrosshairMode, CandlestickSeries, HistogramSeries, LineSeries, createSeriesMarkers } from 'lightweight-charts'
import { KlineDrawBar, createKlineDrawingController } from '../kline_drawing.js'
import { L, i18nStore } from '../i18n.js'

function toLwcTime(t) {
  if (typeof t === 'number') return t
  const s = String(t || '').trim()
  if (s.length <= 10) return s
  const iso = s.replace(' ', 'T') + (s.length === 16 ? ':00Z' : 'Z')
  const ms = Date.parse(iso)
  return Number.isFinite(ms) ? Math.floor(ms / 1000) : s.slice(0, 10)
}

export function resolvePalette(dark, colorScheme = 'cn') {
  const isCn = colorScheme !== 'intl'
  const up = dark ? (isCn ? '#ff453a' : '#30d158') : (isCn ? '#d92d20' : '#0f9d58')
  const down = dark ? (isCn ? '#30d158' : '#ff453a') : (isCn ? '#0f9d58' : '#d92d20')
  const upAlpha = dark ? (isCn ? 'rgba(255,69,58,0.68)' : 'rgba(48,209,88,0.68)') : (isCn ? 'rgba(217,45,32,0.68)' : 'rgba(15,157,88,0.68)')
  const downAlpha = dark ? (isCn ? 'rgba(48,209,88,0.68)' : 'rgba(255,69,58,0.68)') : (isCn ? 'rgba(15,157,88,0.68)' : 'rgba(217,45,32,0.68)')
  return {
    up,
    down,
    upAlpha,
    downAlpha,
    accent: dark ? '#0a84ff' : '#007aff',
    fg: dark ? '#e5e5ea' : '#1d1d1f',
    muted: dark ? '#98989d' : '#6e6e73',
    grid: dark ? 'rgba(255,255,255,0.065)' : 'rgba(15,23,42,0.06)',
    border: dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.10)',
    tooltipBg: dark ? 'rgba(23,31,46,0.94)' : 'rgba(255,255,255,0.95)',
  }
}

// ---------------------------------------------------------------------------
// Component 1: Multi-Pane K-line Trade Replay (Main OHLCV + Oscillator Subpane)
// ---------------------------------------------------------------------------
export const TradeKlineReplay = {
  name: 'TradeKlineReplay',
  components: { KlineDrawBar },
  props: {
    replay: { type: Object, default: null },
    dark: { type: Boolean, default: false },
    colorScheme: { type: String, default: 'cn' },
    focusTrade: { type: Object, default: null },
  },
  setup(props) {
    const mainHost = ref(null)
    const subHost = ref(null)
    let mainChart = null
    let subChart = null
    let ro = null
    let roRaf = 0
    let syncing = false
    const drawCtrl = createKlineDrawingController({ persist: false })

    function destroyCharts() {
      drawCtrl.detach()
      if (roRaf) { cancelAnimationFrame(roRaf); roRaf = 0 }
      if (ro) { ro.disconnect(); ro = null }
      if (mainChart) { mainChart.remove(); mainChart = null }
      if (subChart) { subChart.remove(); subChart = null }
    }

    function buildCharts() {
      destroyCharts()
      const el = mainHost.value
      const rep = props.replay
      if (!el || !rep || !Array.isArray(rep.bars) || !rep.bars.length) return

      const pal = resolvePalette(props.dark, props.colorScheme)
      const baseLayout = {
        attributionLogo: false,
        background: { type: ColorType.Solid, color: 'transparent' },
        textColor: pal.muted,
        fontSize: 11,
        fontFamily: '"PingFang SC", "Microsoft YaHei UI", "Microsoft YaHei", -apple-system, sans-serif',
      }
      const baseGrid = {
        vertLines: { visible: false },
        horzLines: { color: pal.grid },
      }

      const isIntraday = rep.bars.some((b) => String(b.time || '').length > 10)
      mainChart = createChart(el, {
        width: el.clientWidth || 720,
        height: el.clientHeight || 300,
        layout: baseLayout,
        grid: baseGrid,
        crosshair: { mode: CrosshairMode.Normal },
        rightPriceScale: { borderColor: pal.border },
        timeScale: {
          borderColor: pal.border,
          timeVisible: isIntraday,
          secondsVisible: false,
          visible: !rep.subpane,
        },
      })

      const candleSeries = mainChart.addSeries(CandlestickSeries, {
        upColor: pal.up,
        downColor: pal.down,
        borderUpColor: pal.up,
        borderDownColor: pal.down,
        wickUpColor: pal.up,
        wickDownColor: pal.down,
      })
      candleSeries.setData(
        rep.bars.map((b) => ({ time: toLwcTime(b.time), open: b.open, high: b.high, low: b.low, close: b.close }))
      )

      const volSeries = mainChart.addSeries(HistogramSeries, {
        priceFormat: { type: 'volume' },
        priceScaleId: '',
      })
      volSeries.priceScale().applyOptions({ scaleMargins: { top: 0.83, bottom: 0 } })
      volSeries.setData(
        rep.bars.map((b) => ({
          time: toLwcTime(b.time),
          value: b.volume || 0,
          color: b.close >= b.open
            ? (props.colorScheme === 'intl' ? 'rgba(15,157,88,0.20)' : 'rgba(217,45,32,0.20)')
            : (props.colorScheme === 'intl' ? 'rgba(217,45,32,0.20)' : 'rgba(15,157,88,0.20)'),
        }))
      )

      for (const ov of (rep.overlays || [])) {
        if (!ov.data || !ov.data.length) continue
        const ls = mainChart.addSeries(LineSeries, {
          color: ov.color || pal.accent,
          lineWidth: 1.5,
          priceLineVisible: false,
          lastValueVisible: false,
        })
        ls.setData(ov.data.map((pt) => ({ ...pt, time: toLwcTime(pt.time) })))
      }

      if (Array.isArray(rep.markers) && rep.markers.length) {
        const recolored = rep.markers.map((m) => ({
          ...m,
          time: toLwcTime(m.time),
          color: m.shape === 'arrowUp' ? pal.up : pal.down,
        }))
        createSeriesMarkers(candleSeries, recolored)
      }

      drawCtrl.attach(mainChart, candleSeries, () => rep.bars || [])
      mainChart.timeScale().fitContent()

      // Optional synchronized oscillator subpane
      const subEl = subHost.value
      if (rep.subpane && rep.subpane.data && rep.subpane.data.length && subEl) {
        subChart = createChart(subEl, {
          width: subEl.clientWidth || el.clientWidth || 720,
          height: subEl.clientHeight || 106,
          layout: baseLayout,
          grid: baseGrid,
          crosshair: { mode: CrosshairMode.Normal },
          rightPriceScale: { borderColor: pal.border },
          timeScale: { borderColor: pal.border, timeVisible: isIntraday, secondsVisible: false },
        })

        let subSeries = null
        if (rep.subpane.kind === 'bar') {
          subSeries = subChart.addSeries(HistogramSeries, { priceLineVisible: false, lastValueVisible: false })
          subSeries.setData(
            rep.subpane.data.map((d) => ({
              time: toLwcTime(d.time),
              value: d.value,
              color: d.value >= 0 ? pal.upAlpha : pal.downAlpha,
            }))
          )
        } else {
          subSeries = subChart.addSeries(LineSeries, {
            color: pal.accent,
            lineWidth: 1.5,
            priceLineVisible: false,
            lastValueVisible: true,
          })
          subSeries.setData(rep.subpane.data.map((d) => ({ ...d, time: toLwcTime(d.time) })))
        }

        for (const lv of (rep.subpane.levels || [])) {
          subSeries.createPriceLine({
            price: Number(lv),
            color: pal.border,
            lineWidth: 1,
            lineStyle: 2,
            axisLabelVisible: true,
          })
        }

        subChart.timeScale().fitContent()

        mainChart.timeScale().subscribeVisibleLogicalRangeChange((range) => {
          if (syncing || !range || !subChart) return
          syncing = true
          try { subChart.timeScale().setVisibleLogicalRange(range) } catch (_e) {}
          syncing = false
        })
        subChart.timeScale().subscribeVisibleLogicalRangeChange((range) => {
          if (syncing || !range || !mainChart) return
          syncing = true
          try { mainChart.timeScale().setVisibleLogicalRange(range) } catch (_e) {}
          syncing = false
        })
      }

      ro = new ResizeObserver(() => {
        if (roRaf) return
        roRaf = requestAnimationFrame(() => {
          roRaf = 0
          if (mainChart && el.clientWidth > 0 && el.clientHeight > 0) {
            mainChart.applyOptions({ width: el.clientWidth, height: el.clientHeight })
          }
          if (subChart && subHost.value && subHost.value.clientWidth > 0 && subHost.value.clientHeight > 0) {
            subChart.applyOptions({ width: subHost.value.clientWidth, height: subHost.value.clientHeight })
          }
        })
      })
      ro.observe(el)
      if (subHost.value) ro.observe(subHost.value)
    }

    function applyFocus(tr) {
      if (!mainChart || !props.replay || !props.replay.bars || !tr || !tr.entry_date) return
      const bars = props.replay.bars
      const eIdx = bars.findIndex((b) => b.time >= tr.entry_date)
      const xIdx = tr.exit_date ? bars.findIndex((b) => b.time >= tr.exit_date) : eIdx
      if (eIdx < 0) return
      const fromIdx = Math.max(0, eIdx - 22)
      const toIdx = Math.min(bars.length - 1, Math.max(eIdx, xIdx < 0 ? eIdx : xIdx) + 22)
      try {
        mainChart.timeScale().setVisibleRange({ from: bars[fromIdx].time, to: bars[toIdx].time })
      } catch (_e) {}
    }

    onMounted(() => nextTick(buildCharts))
    onBeforeUnmount(destroyCharts)
    watch(() => [props.replay, props.dark, props.colorScheme, i18nStore.lang], () => nextTick(buildCharts))
    watch(() => props.focusTrade, (tr) => { if (tr) nextTick(() => applyFocus(tr)) })

    return { mainHost, subHost, drawCtrl, L }
  },
  template: `
    <div class="bt-kline-wrap">
      <div v-if="replay" class="bt-kline-head">
        <div class="bt-kline-legend">
          <span class="bt-kl-sym">{{ replay.name }} · {{ replay.symbol }}</span>
          <span v-for="ov in (replay.overlays || [])" :key="ov.name" class="bt-kl-item">
            <i class="bt-kl-swatch" :style="{ background: ov.color }"></i>{{ ov.name }}
          </span>
          <span class="bt-kl-item"><span class="bt-up">▲</span> {{ L('Buy', '买入') }}</span>
          <span class="bt-kl-item"><span class="bt-down">▼</span> {{ L('Sell', '卖出') }}</span>
        </div>
        <slot name="right"></slot>
      </div>
      <div class="bt-kline-canvas-wrap" style="position:relative">
        <div ref="mainHost" class="bt-kline-canvas"></div>
        <kline-draw-bar :ctrl="drawCtrl" />
      </div>
      <div v-if="replay && replay.subpane" ref="subHost" class="bt-kline-sub">
        <span class="bt-kline-sub-lbl">{{ replay.subpane.name }}</span>
      </div>
    </div>
  `,
}

// ---------------------------------------------------------------------------
// Component 2: Synchronized Equity / Drawdown / Daily Return Tearsheet Chart
// ---------------------------------------------------------------------------
export const QuantStatsSyncedChart = {
  name: 'QuantStatsSyncedChart',
  props: {
    result: { type: Object, required: true },
    compareRuns: { type: Array, default: () => [] },
    dark: { type: Boolean, default: false },
    colorScheme: { type: String, default: 'cn' },
    logScale: { type: Boolean, default: false },
    rangeKey: { type: String, default: 'ALL' },
    focusRange: { type: Object, default: null },
  },
  setup(props) {
    const elRef = ref(null)
    let inst = null
    let ro = null

    let ecLoading = false
    let unmounted = false

    function render() {
      const el = elRef.value
      const r = props.result
      if (!el || !el.clientWidth || !el.clientHeight || !r || !r.series || !r.series.dates || !r.series.dates.length) return
      const ec = getEchartsSync()
      if (!ec) {
        if (!ecLoading) {
          ecLoading = true
          loadEcharts().then(() => {
            ecLoading = false
            if (!unmounted) render()
          }).catch(() => { ecLoading = false })
        }
        return
      }
      if (!inst) inst = ec.init(el)

      const pal = resolvePalette(props.dark, props.colorScheme)
      const dates = r.series.dates
      const n = dates.length

      let startPct = 0
      let endPct = 100
      if (props.focusRange && props.focusRange.start) {
        const sIdx = Math.max(0, dates.findIndex((d) => d >= props.focusRange.start) - 10)
        const eRaw = props.focusRange.end && props.focusRange.end !== '未修复'
          ? dates.findIndex((d) => d >= props.focusRange.end)
          : n - 1
        const eIdx = Math.min(n - 1, (eRaw < 0 ? n - 1 : eRaw) + 10)
        startPct = Math.round((sIdx / Math.max(1, n - 1)) * 100)
        endPct = Math.max(startPct + 3, Math.round((eIdx / Math.max(1, n - 1)) * 100))
      } else if (props.rangeKey !== 'ALL') {
        const rangeDays = { '1M': 22, '3M': 65, '6M': 130, '1Y': 252 }[props.rangeKey] || n
        startPct = Math.max(0, Math.round((1 - rangeDays / Math.max(1, n)) * 100))
      }

      const safeNav = props.logScale
        ? (r.series.nav || []).map((v) => (v != null && Number(v) > 0 ? Number(v) : null))
        : r.series.nav
      const safeBm = props.logScale
        ? (r.series.benchmark || []).map((v) => (v != null && Number(v) > 0 ? Number(v) : null))
        : r.series.benchmark
      const safeEx = props.logScale
        ? (r.series.excess || []).map((v) => (v != null && Number(v) > 0 ? Number(v) : null))
        : r.series.excess

      const oosStart = r.meta && Array.isArray(r.meta.test_range) ? r.meta.test_range[0] : null
      const markLine = oosStart && dates.includes(oosStart)
        ? {
            silent: true,
            symbol: 'none',
            lineStyle: { color: pal.accent, type: 'dashed', width: 1 },
            label: { formatter: L('OOS', '样本外'), color: pal.muted, fontSize: 10, position: 'insideEndTop' },
            data: [{ xAxis: oosStart }],
          }
        : undefined

      const topSeries = [
        {
          name: L('Strategy Equity', '策略净值'),
          type: 'line',
          xAxisIndex: 0,
          yAxisIndex: 0,
          data: safeNav,
          showSymbol: false,
          lineStyle: { width: 2, color: pal.accent },
          markLine,
          areaStyle: props.logScale ? undefined : {
            color: new ec.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: props.dark ? 'rgba(10,132,255,0.22)' : 'rgba(0,122,255,0.15)' },
              { offset: 1, color: 'rgba(0,122,255,0.00)' },
            ]),
          },
        },
        {
          name: L('Benchmark', '基准'),
          type: 'line',
          xAxisIndex: 0,
          yAxisIndex: 0,
          data: safeBm,
          showSymbol: false,
          lineStyle: { width: 1.3, type: 'dashed', color: pal.muted },
        },
        {
          name: L('Excess', '超额'),
          type: 'line',
          xAxisIndex: 0,
          yAxisIndex: 0,
          data: safeEx,
          showSymbol: false,
          lineStyle: { width: 1.4, color: '#f59e0b' },
        },
      ]

      const ddSeries = [
        {
          name: L('Drawdown', '回撤'),
          type: 'line',
          xAxisIndex: 1,
          yAxisIndex: 1,
          data: r.series.drawdown,
          showSymbol: false,
          lineStyle: { width: 1.2, color: pal.down },
          areaStyle: { color: props.colorScheme === 'intl' ? 'rgba(217,45,32,0.16)' : 'rgba(15,157,88,0.16)' },
        },
      ]

      const cmpPalette = ['#8b5cf6', '#ec4899', '#06b6d4', '#f97316', '#14b8a6']
      ;(props.compareRuns || []).forEach((cj, idx) => {
        if (!cj || !cj.result || !cj.result.series) return
        const col = cmpPalette[idx % cmpPalette.length]
        const navMap = new Map()
        const ddMap = new Map()
        const ds = cj.result.series.dates || []
        const nv = cj.result.series.nav || []
        const dv = cj.result.series.drawdown || []
        for (let i = 0; i < ds.length; i++) {
          navMap.set(ds[i], nv[i])
          ddMap.set(ds[i], dv[i])
        }
        const label = (cj.customTitle || cj.title || '').slice(0, 18)
        topSeries.push({
          name: label,
          type: 'line',
          xAxisIndex: 0,
          yAxisIndex: 0,
          connectNulls: true,
          showSymbol: false,
          lineStyle: { width: 1.6, color: col },
          data: dates.map((d) => {
            const v = navMap.has(d) ? navMap.get(d) : null
            return props.logScale && v != null && v <= 0 ? null : v
          }),
        })
        ddSeries.push({
          name: `${label} ${L('DD', '回撤')}`,
          type: 'line',
          xAxisIndex: 1,
          yAxisIndex: 1,
          connectNulls: true,
          showSymbol: false,
          lineStyle: { width: 1.1, type: 'dashed', color: col },
          data: dates.map((d) => (ddMap.has(d) ? ddMap.get(d) : null)),
        })
      })

      const dailyRets = r.series.daily_returns || dates.map(() => 0)

      inst.setOption({
        backgroundColor: 'transparent',
        animation: false,
        tooltip: {
          trigger: 'axis',
          axisPointer: { type: 'cross', lineStyle: { color: pal.border, width: 1 } },
          backgroundColor: pal.tooltipBg,
          borderColor: pal.border,
          textStyle: { color: pal.fg, fontSize: 11 },
        },
        axisPointer: { link: [{ xAxisIndex: 'all' }] },
        legend: {
          top: 0, left: 48, right: 12, type: 'scroll',
          itemWidth: 12, itemHeight: 3,
          textStyle: { color: pal.muted, fontSize: 11 },
        },
        grid: [
          { left: 50, right: 14, top: 26, height: '48%' },
          { left: 50, right: 14, top: '58%', height: '16%' },
          { left: 50, right: 14, top: '77%', height: '13%' },
        ],
        xAxis: [
          { type: 'category', gridIndex: 0, data: dates, boundaryGap: false, axisLine: { lineStyle: { color: pal.border } }, axisLabel: { show: false }, axisTick: { show: false } },
          { type: 'category', gridIndex: 1, data: dates, boundaryGap: false, axisLine: { lineStyle: { color: pal.border } }, axisLabel: { show: false }, axisTick: { show: false } },
          { type: 'category', gridIndex: 2, data: dates, boundaryGap: false, axisLine: { lineStyle: { color: pal.border } }, axisLabel: { color: pal.muted, fontSize: 10 }, axisTick: { show: false } },
        ],
        yAxis: [
          {
            type: props.logScale ? 'log' : 'value',
            gridIndex: 0, scale: true,
            splitLine: { lineStyle: { color: pal.grid } },
            axisLabel: { color: pal.muted, fontSize: 10, formatter: (v) => Number(v).toFixed(2) },
          },
          {
            type: 'value', gridIndex: 1, max: 0, splitNumber: 2,
            splitLine: { lineStyle: { color: pal.grid } },
            axisLabel: { color: pal.muted, fontSize: 9.5, formatter: '{value}%' },
          },
          {
            type: 'value', gridIndex: 2, splitNumber: 2,
            splitLine: { lineStyle: { color: pal.grid } },
            axisLabel: { color: pal.muted, fontSize: 9.5, formatter: '{value}%' },
          },
        ],
        dataZoom: [
          { type: 'inside', xAxisIndex: [0, 1, 2], start: startPct, end: endPct },
          {
            type: 'slider',
            xAxisIndex: [0, 1, 2],
            height: 13,
            bottom: 2,
            borderColor: 'transparent',
            backgroundColor: pal.grid,
            fillerColor: props.dark ? 'rgba(10,132,255,0.20)' : 'rgba(0,122,255,0.12)',
            handleSize: '90%',
            showDetail: false,
            start: startPct,
            end: endPct,
          },
        ],
        series: [
          ...topSeries,
          ...ddSeries,
          {
            name: L('Daily Return', '日收益'),
            type: 'bar',
            xAxisIndex: 2,
            yAxisIndex: 2,
            data: dailyRets,
            itemStyle: {
              color: (p) => (Number(p.value) >= 0 ? pal.upAlpha : pal.downAlpha),
            },
          },
        ],
      }, true)
    }

    let resizeRaf = 0
    onMounted(() => {
      nextTick(() => {
        render()
        if (elRef.value) {
          ro = new ResizeObserver((entries) => {
            const cr = entries[0] && entries[0].contentRect
            if (!cr || cr.width <= 0 || cr.height <= 0) return
            if (resizeRaf) cancelAnimationFrame(resizeRaf)
            resizeRaf = requestAnimationFrame(() => {
              resizeRaf = 0
              if (!inst) render()
              else inst.resize()
            })
          })
          ro.observe(elRef.value)
        }
      })
    })
    onBeforeUnmount(() => {
      unmounted = true
      if (resizeRaf) cancelAnimationFrame(resizeRaf)
      if (ro) ro.disconnect()
      if (inst) { inst.dispose(); inst = null }
    })
    watch(
      () => [props.result, props.compareRuns, props.dark, props.colorScheme, props.logScale, props.rangeKey, props.focusRange, i18nStore.lang],
      () => nextTick(render)
    )

    return { elRef }
  },
  template: `<div ref="elRef" style="width:100%;height:100%"></div>`,
}

// ---------------------------------------------------------------------------
// Pure ECharts Option Builders
// ---------------------------------------------------------------------------
export function buildRollingChartOpt(btResult, dark, colorScheme) {
  if (!btResult || !btResult.series || !btResult.series.dates) return {}
  const pal = resolvePalette(dark, colorScheme)
  return {
    tooltip: { trigger: 'axis', backgroundColor: pal.tooltipBg, borderColor: pal.border, textStyle: { color: pal.fg, fontSize: 11 } },
    legend: { top: 2, left: 8, itemWidth: 12, itemHeight: 3, textStyle: { color: pal.muted, fontSize: 10.5 } },
    grid: { left: 42, right: 42, top: 28, bottom: 22 },
    xAxis: { type: 'category', data: btResult.series.dates, boundaryGap: false, axisLine: { lineStyle: { color: pal.border } }, axisLabel: { color: pal.muted, fontSize: 10 } },
    yAxis: [
      { type: 'value', splitNumber: 3, splitLine: { lineStyle: { color: pal.grid } }, axisLabel: { color: pal.muted, fontSize: 10 } },
      { type: 'value', splitNumber: 3, splitLine: { show: false }, axisLabel: { color: pal.muted, fontSize: 10 } },
    ],
    series: [
      { name: L('60D Sharpe', '60日夏普'), type: 'line', data: btResult.series.rolling_sharpe || [], showSymbol: false, lineStyle: { width: 1.7, color: pal.accent } },
      { name: L('60D Beta', '60日Beta'), type: 'line', yAxisIndex: 1, data: btResult.series.rolling_beta || [], showSymbol: false, lineStyle: { width: 1.3, type: 'dashed', color: '#f59e0b' } },
    ],
  }
}

export function buildRetHistOpt(btResult, dark, colorScheme) {
  const h = btResult && btResult.return_hist
  if (!h || !h.bins || !h.bins.length) return {}
  const pal = resolvePalette(dark, colorScheme)
  return {
    tooltip: { trigger: 'axis', backgroundColor: pal.tooltipBg, borderColor: pal.border, textStyle: { color: pal.fg, fontSize: 11 } },
    grid: { left: 38, right: 14, top: 18, bottom: 24 },
    xAxis: { type: 'category', data: h.bins.map((b) => `${b}%`), axisLine: { lineStyle: { color: pal.border } }, axisLabel: { color: pal.muted, fontSize: 10 } },
    yAxis: { type: 'value', splitNumber: 3, splitLine: { lineStyle: { color: pal.grid } }, axisLabel: { color: pal.muted, fontSize: 10 } },
    series: [{
      name: L('Days', '交易日'),
      type: 'bar',
      data: h.counts,
      itemStyle: { color: (p) => (Number(h.bins[p.dataIndex]) >= 0 ? pal.upAlpha : pal.downAlpha), borderRadius: [2, 2, 0, 0] },
    }],
  }
}

export function buildIndustryExposureOpt(btResult, dark, colorScheme) {
  const hs = (btResult && btResult.latest_holdings) || []
  if (!hs.length) return null
  const map = new Map()
  for (const h of hs) {
    const ind = (h.industry || '').trim() || L('Other', '其他')
    map.set(ind, (map.get(ind) || 0) + (Number(h.weight) || (100 / hs.length)))
  }
  if (map.size < 1) return null
  const pal = resolvePalette(dark, colorScheme)
  const items = [...map.entries()].sort((a, b) => a[1] - b[1]).slice(-10)
  return {
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' }, backgroundColor: pal.tooltipBg, borderColor: pal.border, textStyle: { color: pal.fg, fontSize: 11 } },
    grid: { left: 86, right: 24, top: 12, bottom: 22 },
    xAxis: { type: 'value', splitLine: { lineStyle: { color: pal.grid } }, axisLabel: { color: pal.muted, fontSize: 10, formatter: '{value}%' } },
    yAxis: { type: 'category', data: items.map((x) => x[0]), axisLine: { lineStyle: { color: pal.border } }, axisLabel: { color: pal.fg, fontSize: 10.5 } },
    series: [{
      name: L('Weight', '权重'),
      type: 'bar',
      barMaxWidth: 14,
      data: items.map((x) => Number(x[1].toFixed(1))),
      itemStyle: { color: pal.accent, borderRadius: [0, 3, 3, 0] },
    }],
  }
}

export function buildImportanceChartOpt(btResult, dark, colorScheme) {
  const list = (btResult && btResult.feature_importance) || []
  if (!list.length) return {}
  const pal = resolvePalette(dark, colorScheme)
  const rev = [...list].reverse()
  return {
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' }, backgroundColor: pal.tooltipBg, borderColor: pal.border, textStyle: { color: pal.fg, fontSize: 11 } },
    grid: { left: 150, right: 24, top: 8, bottom: 20 },
    xAxis: { type: 'value', splitLine: { lineStyle: { color: pal.grid } }, axisLabel: { color: pal.muted, fontSize: 10, formatter: '{value}%' } },
    yAxis: { type: 'category', data: rev.map((x) => x.name || x.factor_id), axisLine: { lineStyle: { color: pal.border } }, axisLabel: { color: pal.fg, fontSize: 10.5 } },
    series: [{ name: L('Share', '占比'), type: 'bar', data: rev.map((x) => x.importance_pct), itemStyle: { color: pal.accent, borderRadius: [0, 3, 3, 0] }, barMaxWidth: 13 }],
  }
}

export function buildSweepHeatmapOpt(sr, metric, dark, colorScheme) {
  if (!sr) return {}
  const pal = resolvePalette(dark, colorScheme)
  const raw = metric === 'return' ? sr.return_grid : (metric === 'maxdd' ? sr.maxdd_grid : sr.sharpe_grid)
  const vals = raw.map((x) => x[2]).filter((v) => v != null)
  const minV = vals.length ? Math.min(...vals) : -1
  const maxV = vals.length ? Math.max(...vals) : 1
  const colors = colorScheme === 'intl'
    ? ['#d92d20', '#f59e0b', '#94a3b8', '#22c55e', '#0f9d58']
    : ['#0f9d58', '#64748b', '#f59e0b', '#ef4444', '#d92d20']
  return {
    tooltip: {
      position: 'top',
      backgroundColor: pal.tooltipBg,
      borderColor: pal.border,
      textStyle: { color: pal.fg, fontSize: 11 },
      formatter: (p) => {
        const [xi, yi, val] = p.value
        if (val == null) return '-'
        const suf = metric === 'sharpe' ? '' : '%'
        return `${sr.x_label} ${sr.x_vals[xi]} · ${sr.y_label} ${sr.y_vals[yi]}: <b>${val}${suf}</b>`
      },
    },
    grid: { left: 62, right: 56, top: 16, bottom: 38 },
    xAxis: { type: 'category', name: sr.x_label, nameLocation: 'middle', nameGap: 22, data: sr.x_vals.map(String), axisLabel: { color: pal.muted, fontSize: 10.5 } },
    yAxis: { type: 'category', name: sr.y_label, data: sr.y_vals.map(String), axisLabel: { color: pal.muted, fontSize: 10.5 } },
    visualMap: { min: minV, max: maxV === minV ? minV + 1 : maxV, calculable: true, orient: 'vertical', right: 4, top: 'center', textStyle: { color: pal.muted, fontSize: 10 }, inRange: { color: colors } },
    series: [{ name: metric, type: 'heatmap', data: raw, label: { show: true, fontSize: 10, color: '#fff', formatter: (p) => (p.value[2] == null ? '' : String(p.value[2])) } }],
  }
}

export function buildEvalQuantileNavOpt(evalResult, dark, colorScheme) {
  if (!evalResult || !evalResult.quantile_nav || !evalResult.quantile_nav.dates || !evalResult.quantile_nav.dates.length) return {}
  const pal = resolvePalette(dark, colorScheme)
  const qPalette = [pal.down, '#f97316', '#94a3b8', '#38bdf8', pal.accent, '#6366f1', '#8b5cf6', '#ec4899', '#14b8a6', pal.up]
  const keys = Object.keys(evalResult.quantile_nav.curves || {})
  const series = keys.map((k, idx) => ({
    name: k,
    type: 'line',
    data: evalResult.quantile_nav.curves[k],
    showSymbol: false,
    lineStyle: {
      width: idx === 0 || idx === keys.length - 1 ? 2 : 1.15,
      color: idx === 0 ? pal.down : (idx === keys.length - 1 ? pal.up : qPalette[(idx + 1) % qPalette.length]),
    },
  }))
  if (evalResult.quantile_nav.long_short && evalResult.quantile_nav.long_short.length) {
    series.push({
      name: L('Long-Short', '多空'),
      type: 'line',
      data: evalResult.quantile_nav.long_short,
      showSymbol: false,
      lineStyle: { width: 1.8, type: 'dashed', color: pal.accent },
    })
  }
  return {
    tooltip: { trigger: 'axis', backgroundColor: pal.tooltipBg, borderColor: pal.border, textStyle: { color: pal.fg, fontSize: 11 } },
    legend: { top: 2, left: 8, type: 'scroll', itemWidth: 11, itemHeight: 3, textStyle: { color: pal.muted, fontSize: 10 } },
    grid: { left: 44, right: 14, top: 28, bottom: 22 },
    xAxis: { type: 'category', data: evalResult.quantile_nav.dates, boundaryGap: false, axisLine: { lineStyle: { color: pal.border } }, axisLabel: { color: pal.muted, fontSize: 10 } },
    yAxis: { type: 'value', scale: true, splitLine: { lineStyle: { color: pal.grid } }, axisLabel: { color: pal.muted, fontSize: 10 } },
    series,
  }
}

export function buildEvalQuantileBarOpt(evalResult, dark, colorScheme) {
  const qb = (evalResult && evalResult.quantile_bars) || []
  if (!qb.length) return {}
  const pal = resolvePalette(dark, colorScheme)
  return {
    tooltip: { trigger: 'axis', backgroundColor: pal.tooltipBg, borderColor: pal.border, textStyle: { color: pal.fg, fontSize: 11 } },
    grid: { left: 46, right: 14, top: 18, bottom: 24 },
    xAxis: { type: 'category', data: qb.map((x) => x.quantile || x.label || `Q${x.q}`), axisLine: { lineStyle: { color: pal.border } }, axisLabel: { color: pal.muted, fontSize: 10.5 } },
    yAxis: { type: 'value', splitNumber: 3, splitLine: { lineStyle: { color: pal.grid } }, axisLabel: { color: pal.muted, fontSize: 10, formatter: '{value} bps' } },
    series: [{
      name: L('Mean Ret', '均值收益'),
      type: 'bar',
      barMaxWidth: 28,
      data: qb.map((x) => x.mean_bps != null ? x.mean_bps : x.value),
      itemStyle: {
        color: (p) => (Number(p.value) >= 0 ? pal.upAlpha : pal.downAlpha),
        borderRadius: [3, 3, 0, 0],
      },
    }],
  }
}

export function buildEvalIcDecayOpt(evalResult, dark, colorScheme) {
  const s = (evalResult && evalResult.summary) || []
  if (!s.length) return {}
  const pal = resolvePalette(dark, colorScheme)
  return {
    tooltip: { trigger: 'axis', backgroundColor: pal.tooltipBg, borderColor: pal.border, textStyle: { color: pal.fg, fontSize: 11 } },
    legend: { top: 2, left: 8, itemWidth: 12, itemHeight: 3, textStyle: { color: pal.muted, fontSize: 10.5 } },
    grid: { left: 44, right: 42, top: 28, bottom: 22 },
    xAxis: { type: 'category', data: s.map((x) => x.period), axisLine: { lineStyle: { color: pal.border } }, axisLabel: { color: pal.muted, fontSize: 10.5 } },
    yAxis: [
      { type: 'value', splitNumber: 3, splitLine: { lineStyle: { color: pal.grid } }, axisLabel: { color: pal.muted, fontSize: 10 } },
      { type: 'value', splitNumber: 3, splitLine: { show: false }, axisLabel: { color: pal.muted, fontSize: 10 } },
    ],
    series: [
      { name: 'RankIC', type: 'bar', barMaxWidth: 24, data: s.map((x) => x.ic_mean), itemStyle: { color: (p) => (Number(p.value) >= 0 ? pal.upAlpha : pal.downAlpha), borderRadius: [3, 3, 0, 0] } },
      { name: 'ICIR', type: 'line', yAxisIndex: 1, data: s.map((x) => x.icir), lineStyle: { width: 1.8, color: pal.accent } },
    ],
  }
}

export function buildEvalIcSeriesOpt(evalResult, dark, colorScheme) {
  if (!evalResult || !evalResult.ic_series || !evalResult.ic_series.dates) return {}
  const pal = resolvePalette(dark, colorScheme)
  return {
    tooltip: { trigger: 'axis', backgroundColor: pal.tooltipBg, borderColor: pal.border, textStyle: { color: pal.fg, fontSize: 11 } },
    legend: { top: 2, left: 8, itemWidth: 12, itemHeight: 3, textStyle: { color: pal.muted, fontSize: 10.5 } },
    grid: { left: 42, right: 42, top: 28, bottom: 22 },
    xAxis: { type: 'category', data: evalResult.ic_series.dates, axisLine: { lineStyle: { color: pal.border } }, axisLabel: { color: pal.muted, fontSize: 10 } },
    yAxis: [
      { type: 'value', splitNumber: 3, splitLine: { lineStyle: { color: pal.grid } }, axisLabel: { color: pal.muted, fontSize: 10 } },
      { type: 'value', splitNumber: 3, splitLine: { show: false }, axisLabel: { color: pal.muted, fontSize: 10 } },
    ],
    series: [
      { name: L('Daily IC', '日IC'), type: 'bar', data: evalResult.ic_series.ic, itemStyle: { color: (p) => (Number(p.value) >= 0 ? pal.upAlpha : pal.downAlpha) } },
      { name: L('20D MA', '20日均值'), type: 'line', data: evalResult.ic_series.ma20, showSymbol: false, lineStyle: { width: 1.4, color: pal.accent } },
      { name: L('Cum IC', '累计IC'), type: 'line', yAxisIndex: 1, data: evalResult.ic_series.cum, showSymbol: false, lineStyle: { width: 1.7, color: '#f59e0b' } },
    ],
  }
}

export function buildEvalFactorHistOpt(evalResult, dark, colorScheme) {
  const fh = evalResult && evalResult.factor_hist
  if (!fh || !fh.bins || !fh.bins.length) return {}
  const pal = resolvePalette(dark, colorScheme)
  return {
    tooltip: { trigger: 'axis', backgroundColor: pal.tooltipBg, borderColor: pal.border, textStyle: { color: pal.fg, fontSize: 11 } },
    grid: { left: 38, right: 14, top: 18, bottom: 24 },
    xAxis: { type: 'category', data: fh.bins, axisLine: { lineStyle: { color: pal.border } }, axisLabel: { color: pal.muted, fontSize: 10 } },
    yAxis: { type: 'value', splitNumber: 3, splitLine: { lineStyle: { color: pal.grid } }, axisLabel: { color: pal.muted, fontSize: 10 } },
    series: [{ name: L('Symbols', '标的数'), type: 'bar', data: fh.counts, itemStyle: { color: pal.accent, borderRadius: [2, 2, 0, 0] } }],
  }
}

export function buildCorrHeatmapOpt(corrResult, dark, colorScheme) {
  if (!corrResult || !corrResult.names || !corrResult.names.length) return {}
  const pal = resolvePalette(dark, colorScheme)
  return {
    tooltip: {
      backgroundColor: pal.tooltipBg,
      borderColor: pal.border,
      textStyle: { color: pal.fg, fontSize: 11 },
      formatter: (p) => `${corrResult.names[p.value[0]]} × ${corrResult.names[p.value[1]]}: <b>${p.value[2]}</b>`,
    },
    grid: { left: 96, right: 44, top: 14, bottom: 68 },
    xAxis: { type: 'category', data: corrResult.names, axisLabel: { rotate: 32, fontSize: 10, color: pal.muted } },
    yAxis: { type: 'category', data: corrResult.names, axisLabel: { fontSize: 10, color: pal.muted } },
    visualMap: { min: -1, max: 1, right: 4, top: 'center', textStyle: { color: pal.muted, fontSize: 10 }, inRange: { color: [pal.down, dark ? '#1e293b' : '#f8fafc', pal.up] } },
    series: [{ type: 'heatmap', data: corrResult.matrix, label: { show: true, fontSize: 10, color: pal.fg } }],
  }
}
