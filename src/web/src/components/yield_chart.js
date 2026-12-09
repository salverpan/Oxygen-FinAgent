import { ref, watch, onMounted, onBeforeUnmount, nextTick } from 'vue/dist/vue.esm-bundler.js'
import { getEchartsSync, loadEcharts } from '../echarts_loader.js'

export const YieldChart = {
  props: {
    rates: { type: Array, default: () => [] },
    theme: { type: String, default: 'light' },
    height: { type: String, default: '100%' },
  },
  setup(props) {
    const elRef = ref(null)
    let inst = null
    let ro = null
    let rafId = 0

    let ecLoading = false
    let unmounted = false

    function draw() {
      const el = elRef.value
      if (!el || !el.clientWidth || !el.clientHeight) return
      const ec = getEchartsSync()
      if (!ec) {
        if (!ecLoading) {
          ecLoading = true
          loadEcharts().then(() => { ecLoading = false; if (!unmounted) draw() }).catch(() => { ecLoading = false })
        }
        return
      }
      if (!inst) inst = ec.init(el)
      const dark = props.theme === 'dark'
      const xs = (props.rates || []).map((r) => String(r.label || '').replace('Treasury ', '').replace('Inflation-Protected Securities ', ''))
      const ys = (props.rates || []).map((r) => Number(r.rate) || 0)
      inst.setOption({
        animationDurationUpdate: 150,
        grid: { left: 10, right: 12, top: 14, bottom: 18, containLabel: true },
        tooltip: { trigger: 'axis', confine: true },
        xAxis: {
          type: 'category',
          data: xs,
          axisLabel: { fontSize: 9, color: dark ? '#94a3b8' : '#64748b', hideOverlap: true },
          axisLine: { lineStyle: { color: dark ? '#1e293b' : '#cbd5e1' } },
        },
        yAxis: {
          type: 'value',
          scale: true,
          axisLabel: { fontSize: 9, color: dark ? '#94a3b8' : '#64748b', formatter: '{value}%' },
          splitLine: { lineStyle: { color: dark ? '#1e293b' : '#f1f5f9' } },
        },
        series: [{
          type: 'line',
          smooth: true,
          data: ys,
          lineStyle: { width: 2, color: '#3b82f6' },
          itemStyle: { color: '#3b82f6' },
          areaStyle: { color: 'rgba(59,130,246,0.14)' },
        }],
      })
    }

    onMounted(() => {
      nextTick(() => {
        draw()
        if (elRef.value && typeof ResizeObserver !== 'undefined') {
          ro = new ResizeObserver((entries) => {
            const cr = entries[0] && entries[0].contentRect
            if (!cr || cr.width <= 0 || cr.height <= 0) return
            if (rafId) cancelAnimationFrame(rafId)
            rafId = requestAnimationFrame(() => {
              rafId = 0
              if (!elRef.value) return
              if (!inst) draw()
              else inst.resize()
            })
          })
          ro.observe(elRef.value)
        }
      })
    })
    watch(() => [props.rates, props.theme], () => nextTick(draw))
    onBeforeUnmount(() => {
      unmounted = true
      if (rafId) cancelAnimationFrame(rafId)
      if (ro) ro.disconnect()
      if (inst) { inst.dispose(); inst = null }
    })

    return { elRef }
  },
  template: `<div ref="elRef" :style="{ width: '100%', height: height, minHeight: 0, flex: height === '100%' ? '1 1 auto' : undefined }"></div>`,
}

