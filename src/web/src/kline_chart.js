import { ref, nextTick, watch, onMounted, onBeforeUnmount } from 'vue/dist/vue.esm-bundler.js'
import { createChart, ColorType, CrosshairMode, CandlestickSeries, HistogramSeries, LineSeries, createSeriesMarkers } from 'lightweight-charts'
import { KlineDrawBar, createKlineDrawingController, normLwcTimeKey } from './kline_drawing.js'
import { marketColorStore } from './quant/store.js'

export const KlineChart = {
  components: { KlineDrawBar },
  props: {
    data: { type: Object, default: null },
    theme: { type: String, default: 'light' },
    showMa: { type: Boolean, default: true },
    showBoll: { type: Boolean, default: false },
    showVol: { type: Boolean, default: true },
    showMarkers: { type: Boolean, default: true },
    redlines: { type: Array, default: () => [] },
  },
  emits: ['pick-marker'],
  setup(props, { emit }) {
    const elRef = ref(null)
    let chart = null
    let candleSeries = null
    let markersApi = null
    let volSeries = null
    let ma5Series = null
    let ma20Series = null
    let bollUpSeries = null
    let bollDnSeries = null
    let activePriceLines = []
    let ro = null
    let rafId = 0
    let markersByTime = {}
    let lastFitKey = ''
    let lastDrawingKey = ''
    const activeMarker = ref(null)
    const pinnedMarker = ref(false)
    const drawCtrl = createKlineDrawingController({ persist: true })

    function chartOptsTheme() {
      const dark = props.theme === 'dark'
      return {
        layout: {
          attributionLogo: false,
          background: { type: ColorType.Solid, color: dark ? '#131924' : '#ffffff' },
          textColor: dark ? '#94a3b8' : '#64748b',
          fontSize: 10,
          fontFamily: '"PingFang SC", "Microsoft YaHei UI", "Microsoft YaHei", -apple-system, sans-serif',
        },
        grid: {
          vertLines: { color: dark ? 'rgba(255,255,255,0.045)' : 'rgba(15,23,42,0.045)' },
          horzLines: { color: dark ? 'rgba(255,255,255,0.045)' : 'rgba(15,23,42,0.045)' },
        },
        crosshair: { mode: CrosshairMode.Normal },
        rightPriceScale: {
          borderColor: dark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.08)',
          scaleMargins: { top: 0.12, bottom: 0.18 },
        },
        timeScale: {
          borderColor: dark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.08)',
          timeVisible: false,
          rightOffset: 10,
          minBarSpacing: 1.5,
        },
        handleScroll: {
          mouseWheel: true,
          pressedMouseMove: true,
          horzTouchDrag: true,
          vertTouchDrag: false,
        },
        handleScale: {
          axisPressedMouseMove: true,
          mouseWheel: true,
          pinch: true,
        },
      }
    }

    function zoomChart(factor) {
      if (!chart) return
      const ts = chart.timeScale()
      const range = ts.getVisibleLogicalRange()
      if (!range) return
      const center = (range.from + range.to) / 2
      const half = Math.max(4, ((range.to - range.from) / 2) * factor)
      ts.setVisibleLogicalRange({ from: center - half, to: center + half })
    }
    function resetZoom() {
      if (chart) chart.timeScale().fitContent()
    }

    function toLwcTime(t) {
      if (typeof t === 'number') return t
      const s = String(t || '').trim()
      if (s.length <= 10) return s
      const iso = s.replace(' ', 'T') + (s.length === 16 ? ':00Z' : 'Z')
      const ms = Date.parse(iso)
      return Number.isFinite(ms) ? Math.floor(ms / 1000) : s.slice(0, 10)
    }

    function dedupSort(list) {
      const seen = new Set()
      return (list || [])
        .filter((x) => x && x.time)
        .map((x) => ({ ...x, _rawTime: x.time, time: toLwcTime(x.time) }))
        .sort((a, b) => (a.time < b.time ? -1 : a.time > b.time ? 1 : 0))
        .filter((x) => {
          if (seen.has(x.time)) return false
          seen.add(x.time)
          return true
        })
    }

    let lastRenderedData = null
    let lastRenderedBars = []
    let lastColorScheme = ''
    let lastThemeApplied = ''

    function applyChartThemeAndColors() {
      if (!chart) return
      const upHex = marketColorStore.upHex
      const dnHex = marketColorStore.downHex
      const tKey = `${props.theme}|${marketColorStore.scheme}`
      if (lastThemeApplied === tKey) return
      lastThemeApplied = tKey
      chart.applyOptions(chartOptsTheme())
      if (candleSeries) {
        candleSeries.applyOptions({
          upColor: upHex,
          downColor: dnHex,
          wickUpColor: upHex,
          wickDownColor: dnHex,
        })
      }
    }

    function ensureChart() {
      const el = elRef.value
      if (!el || !el.clientWidth || !el.clientHeight) return
      const upHex = marketColorStore.upHex
      const dnHex = marketColorStore.downHex
      if (!chart) {
        chart = createChart(el, {
          width: el.clientWidth,
          height: el.clientHeight,
          ...chartOptsTheme(),
        })
        lastThemeApplied = `${props.theme}|${marketColorStore.scheme}`
        candleSeries = chart.addSeries(CandlestickSeries, {
          upColor: upHex,
          downColor: dnHex,
          borderVisible: false,
          wickUpColor: upHex,
          wickDownColor: dnHex,
        })
        markersApi = createSeriesMarkers(candleSeries, [])
        volSeries = chart.addSeries(HistogramSeries, {
          priceFormat: { type: 'volume' },
          priceScaleId: '',
        })
        volSeries.priceScale().applyOptions({ scaleMargins: { top: 0.8, bottom: 0 } })
        ma5Series = chart.addSeries(LineSeries, { color: '#007aff', lineWidth: 1, priceLineVisible: false, lastValueVisible: false })
        ma20Series = chart.addSeries(LineSeries, { color: '#f59e0b', lineWidth: 1, priceLineVisible: false, lastValueVisible: false })
        bollUpSeries = chart.addSeries(LineSeries, { color: '#38bdf8', lineWidth: 1, lineStyle: 2, priceLineVisible: false, lastValueVisible: false })
        bollDnSeries = chart.addSeries(LineSeries, { color: '#38bdf8', lineWidth: 1, lineStyle: 2, priceLineVisible: false, lastValueVisible: false })
        drawCtrl.attach(chart, candleSeries, () => lastRenderedBars)
        chart.subscribeClick((param) => {
          if (!param || !param.time) {
            pinnedMarker.value = false
            activeMarker.value = null
            return
          }
          const mk = markersByTime[normLwcTimeKey(param.time)]
          if (mk) {
            if (mk.events && mk.events.length > 1) {
              activeMarker.value = mk
              pinnedMarker.value = true
            } else {
              emit('pick-marker', mk)
            }
          } else {
            pinnedMarker.value = false
            activeMarker.value = null
          }
        })
        chart.subscribeCrosshairMove((param) => {
          if (pinnedMarker.value) return
          if (!param || !param.time) {
            activeMarker.value = null
            return
          }
          const mk = markersByTime[normLwcTimeKey(param.time)]
          activeMarker.value = mk || null
        })
      } else {
        applyChartThemeAndColors()
      }
      renderData()
    }

    function renderData() {
      if (!chart || !candleSeries) return
      const d = props.data
      const dataChanged = d !== lastRenderedData
      const schemeChanged = marketColorStore.scheme !== lastColorScheme
      if (dataChanged) {
        lastRenderedData = d
        lastRenderedBars = dedupSort((d && d.bars) || [])
        const isIntraday = lastRenderedBars.some((b) => typeof b.time === 'number')
        chart.applyOptions({ timeScale: { timeVisible: isIntraday, secondsVisible: false } })
        candleSeries.setData(lastRenderedBars.map((b) => ({
          time: b.time, open: b.open, high: b.high, low: b.low, close: b.close,
        })))
      }
      lastColorScheme = marketColorStore.scheme
      const bars = lastRenderedBars
      const upVol = marketColorStore.isCn ? 'rgba(225,29,72,0.34)' : 'rgba(16,185,129,0.34)'
      const dnVol = marketColorStore.isCn ? 'rgba(16,185,129,0.34)' : 'rgba(225,29,72,0.34)'
      if (volSeries) {
        volSeries.setData(props.showVol ? bars.map((b) => ({
          time: b.time,
          value: b.volume || 0,
          color: b.close >= b.open ? upVol : dnVol,
        })) : [])
      }
      const ind = (d && d.indicators) || {}
      if (ma5Series) ma5Series.setData(props.showMa ? dedupSort(ind.ma5 || []) : [])
      if (ma20Series) ma20Series.setData(props.showMa ? dedupSort(ind.ma20 || []) : [])
      const bollArr = props.showBoll ? dedupSort(ind.boll || []) : []
      if (bollUpSeries) bollUpSeries.setData(bollArr.map((x) => ({ time: x.time, value: x.upper })).filter((x) => Number.isFinite(x.value)))
      if (bollDnSeries) bollDnSeries.setData(bollArr.map((x) => ({ time: x.time, value: x.lower })).filter((x) => Number.isFinite(x.value)))

      if (dataChanged || schemeChanged || activePriceLines.length !== (props.redlines || []).length) {
        for (const pl of activePriceLines) {
          try { candleSeries.removePriceLine(pl) } catch (e) { /* ignore */ }
        }
        activePriceLines = []
        for (const rl of (props.redlines || [])) {
          const pr = Number(rl && rl.price)
          if (!Number.isFinite(pr)) continue
          try {
            activePriceLines.push(candleSeries.createPriceLine({
              price: pr,
              color: (rl && rl.color) || '#f43f5e',
              lineWidth: 1,
              lineStyle: 2,
              axisLabelVisible: true,
              title: (rl && rl.label) || '价格线',
            }))
          } catch (e) { /* ignore */ }
        }
      }

      markersByTime = {}
      const rawMarkers = props.showMarkers
        ? ((d && d.markers) || []).map((m) => ({ ...m, time: toLwcTime(m.time) })).filter((m) => m && m.time != null)
        : []
      for (const m of rawMarkers) {
        const k = normLwcTimeKey(m.time)
        if (k && !markersByTime[k]) markersByTime[k] = m
      }
      if (markersApi) markersApi.setMarkers(rawMarkers)
      const dSecid = (d && d.secid) || ''
      const dInterval = (d && d.interval) || '1d'
      const drawKey = `${dSecid}|${dInterval}`
      if (dSecid && drawKey !== lastDrawingKey) {
        lastDrawingKey = drawKey
        drawCtrl.load(dSecid, dInterval)
      }
      const fitKey = `${dSecid}|${dInterval}|${bars.length}|${bars.length ? bars[bars.length - 1].time : ''}`
      if (bars.length && fitKey !== lastFitKey) {
        lastFitKey = fitKey
        chart.timeScale().fitContent()
      }
    }

    onMounted(() => {
      nextTick(() => {
        ensureChart()
        if (elRef.value && typeof ResizeObserver !== 'undefined') {
          ro = new ResizeObserver((entries) => {
            const cr = entries[0] && entries[0].contentRect
            if (!cr || cr.width <= 0 || cr.height <= 0) return
            const w = Math.floor(cr.width)
            const h = Math.floor(cr.height)
            if (rafId) cancelAnimationFrame(rafId)
            rafId = requestAnimationFrame(() => {
              rafId = 0
              if (!elRef.value) return
              if (!chart) ensureChart()
              else chart.applyOptions({ width: w, height: h })
            })
          })
          ro.observe(elRef.value)
        }
      })
    })
    watch(() => [props.data, props.showMa, props.showBoll, props.showVol, props.showMarkers, props.redlines, marketColorStore.scheme], () => nextTick(ensureChart))
    watch(() => props.theme, () => nextTick(applyChartThemeAndColors))
    onBeforeUnmount(() => {
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0 }
      if (ro) ro.disconnect()
      drawCtrl.detach()
      markersApi = null
      if (chart) { chart.remove(); chart = null }
    })

    function onPickClusterEvent(ev) {
      pinnedMarker.value = false
      activeMarker.value = null
      emit('pick-marker', { news_id: ev.id, id: ev.id, time: ev.time, title: ev.title })
    }
    return { elRef, drawCtrl, zoomChart, resetZoom, activeMarker, pinnedMarker, onPickClusterEvent }
  },
  template: `
    <div class="kl-wrap" style="position:relative;width:100%;height:100%;min-height:0" @wheel.stop>
      <div ref="elRef" style="width:100%;height:100%;min-height:0"></div>
      <kline-draw-bar :ctrl="drawCtrl" />
      <div v-if="activeMarker && activeMarker.events && activeMarker.events.length" class="kl-ev-pop" @click.stop>
        <div class="kl-ev-head">
          <span class="ft-mono">{{ activeMarker.time }}</span>
          <span v-if="activeMarker.anomaly" class="kl-ev-anom">异动催化</span>
          <span class="hint ft-mono" style="margin-left:auto">{{ activeMarker.events.length }} 条</span>
          <button v-if="pinnedMarker" type="button" class="kl-ev-x" @click="pinnedMarker = false; activeMarker = null">×</button>
        </div>
        <div v-for="ev in activeMarker.events" :key="ev.id" class="kl-ev-row" @click="onPickClusterEvent(ev)">
          <span class="kl-ev-dot" :style="{ background: ev.sentiment === 'bullish' ? 'var(--up)' : (ev.sentiment === 'bearish' ? 'var(--down)' : '#3b82f6') }"></span>
          <span class="kl-ev-ttl">{{ ev.title }}</span>
        </div>
      </div>
      <div class="kl-zoom-tools">
        <button type="button" class="kl-z-btn" title="放大" aria-label="放大" @click.stop="zoomChart(0.72)">+</button>
        <button type="button" class="kl-z-btn" title="缩小" aria-label="缩小" @click.stop="zoomChart(1.38)">−</button>
        <button type="button" class="kl-z-btn" style="width:auto;padding:0 5px;font-size:10px" title="还原缩放视图" aria-label="还原缩放视图" @click.stop="resetZoom">1:1</button>
      </div>
    </div>
  `,
}
