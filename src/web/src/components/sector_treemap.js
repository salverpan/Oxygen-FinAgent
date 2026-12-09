import { ref, watch, onMounted, onBeforeUnmount, nextTick } from 'vue/dist/vue.esm-bundler.js'
import { getEchartsSync, loadEcharts } from '../echarts_loader.js'
import { marketColorStore } from '../quant/store.js'

export const SectorTreemap = {
  props: {
    items: { type: Array, default: () => [] },
    config: { type: Object, default: () => ({}) },
    theme: { type: String, default: 'light' },
    height: { type: String, default: '100%' },
  },
  emits: ['pick'],
  setup(props, { emit }) {
    const elRef = ref(null)
    let inst = null
    let ro = null
    let rafId = 0

    function metricColor(val, mode) {
      const isCn = marketColorStore.isCn
      let p = Number(val) || 0
      if (mode === 'net_inflow') {
        // Normalize net inflow (in 100M RMB) to pct-equivalent intensity buckets
        const yi = p / 1e8
        p = yi >= 20 ? 3.5 : (yi >= 5 ? 1.5 : (yi > 0 ? 0.5 : (yi <= -20 ? -3.5 : (yi <= -5 ? -1.5 : (yi < 0 ? -0.5 : 0)))))
      }
      if (isCn) {
        if (p >= 3) return '#be123c'
        if (p >= 1) return '#e11d48'
        if (p > 0) return '#f43f5e'
        if (p <= -3) return '#047857'
        if (p <= -1) return '#059669'
        if (p < 0) return '#10b981'
        return '#64748b'
      }
      if (p >= 3) return '#059669'
      if (p >= 1) return '#10b981'
      if (p > 0) return '#34d399'
      if (p <= -3) return '#b91c1c'
      if (p <= -1) return '#ef4444'
      if (p < 0) return '#f87171'
      return '#64748b'
    }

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
      if (!inst) {
        inst = ec.init(el)
        inst.on('click', (p) => {
          if (p && p.data && p.data.raw) emit('pick', p.data.raw)
        })
      }
      const cfg = props.config || {}
      const sizeBy = cfg.sizeBy || 'mkt_cap'
      const colorBy = cfg.colorBy || 'pct'
      const filterMode = cfg.filterMode || 'all'
      const labelMode = cfg.labelMode || 'pct'
      const lim = Math.max(4, Math.min(60, Number(cfg.limit) || 36))

      let src = (props.items || []).slice()
      if (filterMode === 'up') src = src.filter((x) => (Number(x.pct) || 0) > 0)
      else if (filterMode === 'down') src = src.filter((x) => (Number(x.pct) || 0) < 0)
      if (sizeBy === 'amount') src.sort((a, b) => (Number(b.amount) || 0) - (Number(a.amount) || 0))
      else if (sizeBy === 'net_inflow') src.sort((a, b) => Math.abs(Number(b.net_inflow) || 0) - Math.abs(Number(a.net_inflow) || 0))
      src = src.slice(0, lim)

      const data = src.map((it) => {
        let val = 1
        if (sizeBy === 'equal') val = 1
        else if (sizeBy === 'amount') val = Math.max(1, Number(it.amount) || 1)
        else if (sizeBy === 'net_inflow') val = Math.max(1, Math.abs(Number(it.net_inflow) || 0) || Math.max(1, Number(it.amount) || 1) * 0.01)
        else val = Math.max(1, Number(it.mkt_cap) || 1)
        const cVal = colorBy === 'net_inflow' && it.net_inflow != null ? it.net_inflow : it.pct
        const cMode = colorBy === 'net_inflow' && it.net_inflow != null ? 'net_inflow' : 'pct'
        return {
          name: it.name,
          value: val,
          pct: it.pct,
          inflow: it.net_inflow,
          raw: it,
          itemStyle: {
            color: metricColor(cVal, cMode),
            borderColor: props.theme === 'dark' ? '#131924' : '#ffffff',
            borderWidth: 1.2,
            borderRadius: 3,
          },
        }
      })
      inst.setOption({
        animationDurationUpdate: 180,
        tooltip: {
          formatter(info) {
            const d = info.data || {}
            const raw = d.raw || {}
            const p = Number(d.pct || 0)
            const lines = [`<b>${d.name || ''}</b>`, `涨跌: <b>${p >= 0 ? '+' : ''}${p.toFixed(2)}%</b>`]
            if (raw.mkt_cap > 1e10) lines.push(`总市值: ${(Number(raw.mkt_cap) / 1e12).toFixed(2)}万亿`)
            if (raw.amount > 0) lines.push(`成交额: ${(Number(raw.amount) / 1e8).toFixed(1)}亿`)
            if (raw.net_inflow != null && Number.isFinite(Number(raw.net_inflow))) {
              const inf = Number(raw.net_inflow) / 1e8
              lines.push(`主力净流: ${inf >= 0 ? '+' : ''}${inf.toFixed(2)}亿`)
            }
            if ((raw.up_count || 0) + (raw.down_count || 0) > 0) {
              lines.push(`涨跌家数: ${raw.up_count || 0} / ${raw.down_count || 0}`)
            } else if (raw.stock_count > 0) {
              lines.push(`成分股: ${raw.stock_count}`)
            }
            if (raw.lead_stock) {
              const lp = Number(raw.lead_pct || 0)
              lines.push(`领涨: ${raw.lead_stock} ${lp >= 0 ? '+' : ''}${lp.toFixed(2)}%`)
            }
            return lines.join('<br/>')
          },
        },
        series: [{
          type: 'treemap',
          roam: false,
          nodeClick: false,
          breadcrumb: { show: false },
          left: 0, right: 0, top: 0, bottom: 0,
          label: {
            show: true,
            color: '#fff',
            fontSize: el.clientWidth < 320 || el.clientHeight < 180 ? 9.5 : 11,
            formatter(p) {
              const raw = (p.data && p.data.raw) || {}
              if (labelMode === 'inflow' && raw.net_inflow != null && Number.isFinite(Number(raw.net_inflow))) {
                const inf = Number(raw.net_inflow) / 1e8
                return `${p.name}\n${inf >= 0 ? '+' : ''}${inf.toFixed(1)}亿`
              }
              if (labelMode === 'lead' && raw.lead_stock) {
                const lp = Number(raw.lead_pct || 0)
                return `${p.name}\n${raw.lead_stock} ${lp >= 0 ? '+' : ''}${lp.toFixed(1)}%`
              }
              const pct = Number((p.data && p.data.pct) || 0)
              return `${p.name}\n${pct >= 0 ? '+' : ''}${pct.toFixed(2)}%`
            },
          },
          data,
        }],
      }, { notMerge: true })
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
    watch(() => [
      props.items,
      props.config && `${props.config.sizeBy}|${props.config.colorBy}|${props.config.filterMode}|${props.config.labelMode}|${props.config.limit}`,
      props.theme,
      marketColorStore.scheme,
    ], () => nextTick(draw))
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

