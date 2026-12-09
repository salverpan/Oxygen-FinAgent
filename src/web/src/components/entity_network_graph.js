import { ref, watch, onMounted, onBeforeUnmount, nextTick } from 'vue/dist/vue.esm-bundler.js'
import { isEn, L, entityName } from '../i18n.js'
import { getEchartsSync, loadEcharts } from '../echarts_loader.js'

export const EntityNetworkGraph = {
  props: {
    nodes: { type: Array, default: () => [] },
    edges: { type: Array, default: () => [] },
    theme: { type: String, default: 'light' },
    highlightId: { type: [Number, String], default: null },
    refreshTick: { type: Number, default: 0 },
    isMaximized: { type: Boolean, default: false },
  },
  emits: ['pick', 'hover'],
  setup(props, { emit }) {
    const elRef = ref(null)
    const isRoamed = ref(false)
    let inst = null
    let ro = null
    let rafId = 0
    let lastW = 0
    let lastH = 0
    let renderedIds = []

    function esc(s) {
      return String(s == null ? '' : s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
    }

    function sentimentColor(ns) {
      const v = Number(ns) || 0
      if (v > 0.08) return '#10b981'
      if (v < -0.08) return '#ef4444'
      return '#3b82f6'
    }

    function computeLayout(nodesRaw, edgesRaw, width, height) {
      const compact = !props.isMaximized && width < 420
      const maxCount = props.isMaximized ? 22 : (width < 320 ? 10 : (width < 460 ? 12 : 16))
      const top = (nodesRaw || []).slice(0, maxCount)
      if (!top.length) return { nodes: [], edges: [] }

      const w = Math.max(220, width)
      const h = Math.max(124, height)
      const cx = w / 2
      const cy = h / 2 - 4
      const maxMentions = Math.max(1, ...top.map((n) => Number(n.mentions) || 1))
      const minR = compact ? 7 : 9
      const maxR = compact ? 15 : 22

      const idSet = new Set(top.map((n) => String(n.id)))
      const degMap = new Map()
      for (const e of edgesRaw || []) {
        const s = String(e.source)
        const t = String(e.target)
        if (!idSet.has(s) || !idSet.has(t)) continue
        degMap.set(s, (degMap.get(s) || 0) + (Number(e.weight) || 1))
        degMap.set(t, (degMap.get(t) || 0) + (Number(e.weight) || 1))
      }

      // 初始放置：最高热度节点居中，其余按黄金角均匀展开避免对称堆叠
      const items = top.map((n, idx) => {
        const ratio = Math.sqrt((Number(n.mentions) || 1) / maxMentions)
        const r = minR + ratio * (maxR - minR)
        const shortName = String(n.canonical_name || '').slice(0, compact ? 6 : 8)
        const labelLen = shortName.length
        const hw = Math.max(r + 6, labelLen * (compact ? 4.8 : 5.4))
        const hh = r + (compact ? 11 : 13)
        let x = cx
        let y = cy
        if (idx > 0) {
          const frac = idx / Math.max(1, top.length - 1)
          const angle = idx * 2.399963229728653 - Math.PI / 2
          const rx = (w * 0.36) * (0.42 + 0.58 * Math.sqrt(frac))
          const ry = (h * 0.36) * (0.42 + 0.58 * Math.sqrt(frac))
          x = cx + Math.cos(angle) * rx
          y = cy + Math.sin(angle) * ry
        }
        return {
          raw: n,
          id: String(n.id),
          name: String(n.canonical_name || ''),
          shortName,
          r,
          hw,
          hh,
          x,
          y,
          vx: 0,
          vy: 0,
          idx,
          deg: degMap.get(String(n.id)) || 0,
        }
      })

      const idxById = new Map(items.map((it, i) => [it.id, i]))
      const validEdges = []
      for (const e of edgesRaw || []) {
        const si = idxById.get(String(e.source))
        const ti = idxById.get(String(e.target))
        if (si == null || ti == null || si === ti) continue
        validEdges.push({
          si,
          ti,
          source: items[si].id,
          target: items[ti].id,
          srcName: items[si].name,
          dstName: items[ti].name,
          weight: Math.max(1, Number(e.weight) || 1),
        })
      }

      const idealEdge = Math.max(54, Math.min(w, h) * 0.36)
      const iters = 130
      for (let step = 0; step < iters; step++) {
        const cooling = 1 - step / iters
        // 节点+标签包围盒互斥（杜绝圆圈和文字互相重叠）
        for (let i = 0; i < items.length; i++) {
          for (let j = i + 1; j < items.length; j++) {
            const a = items[i]
            const b = items[j]
            let dx = b.x - a.x
            let dy = b.y - a.y
            if (Math.abs(dx) < 0.01 && Math.abs(dy) < 0.01) {
              dx = (i % 2 === 0 ? 1 : -1) * 0.6
              dy = (j % 2 === 0 ? 1 : -1) * 0.6
            }
            const dist = Math.hypot(dx, dy) || 0.01
            const nx = dx / dist
            const ny = dy / dist

            // 常规库仑斥力
            const rep = (compact ? 680 : 1250) / (dist * dist + 140)
            a.vx -= nx * rep
            a.vy -= ny * rep
            b.vx += nx * rep
            b.vy += ny * rep

            // 矩形标签盒硬防重叠分离
            const reqX = a.hw + b.hw + 6
            const reqY = a.hh + b.hh + 4
            const ovX = reqX - Math.abs(dx)
            const ovY = reqY - Math.abs(dy)
            if (ovX > 0 && ovY > 0) {
              if (ovX / reqX < ovY / reqY) {
                const push = ovX * 0.42 * (dx >= 0 ? 1 : -1)
                a.vx -= push
                b.vx += push
              } else {
                const push = ovY * 0.42 * (dy >= 0 ? 1 : -1)
                a.vy -= push
                b.vy += push
              }
            }
          }
        }

        // 共现边引力
        for (const ed of validEdges) {
          const a = items[ed.si]
          const b = items[ed.ti]
          const dx = b.x - a.x
          const dy = b.y - a.y
          const dist = Math.hypot(dx, dy) || 0.01
          const pull = (dist - idealEdge) * 0.018 * Math.min(2.2, 0.7 + Math.log1p(ed.weight) * 0.45)
          const fx = (dx / dist) * pull
          const fy = (dy / dist) * pull
          a.vx += fx
          a.vy += fy
          b.vx -= fx
          b.vy -= fy
        }

        // 中心向心力 + 边界约束（留足底部文字空间）
        for (let i = 0; i < items.length; i++) {
          const it = items[i]
          const grav = i === 0 ? 0.065 : 0.022
          it.vx += (cx - it.x) * grav
          it.vy += (cy - it.y) * grav

          const damping = 0.56 * (0.4 + 0.6 * cooling)
          const maxStep = 14 * (0.25 + 0.75 * cooling)
          const stepX = Math.max(-maxStep, Math.min(maxStep, it.vx * damping))
          const stepY = Math.max(-maxStep, Math.min(maxStep, it.vy * damping))
          it.x += stepX
          it.y += stepY
          it.vx *= 0.25
          it.vy *= 0.25

          const padX = Math.min(w * 0.42, Math.max(26, it.hw + 4))
          const padTop = Math.min(h * 0.4, it.r + 10)
          const padBot = Math.min(h * 0.42, it.r + 22)
          it.x = Math.max(padX, Math.min(w - padX, it.x))
          it.y = Math.max(padTop, Math.min(h - padBot, it.y))
        }
      }

      return { nodes: items, edges: validEdges, compact }
    }

    let ecLoading = false
    let unmounted = false

    function draw(resetZoom = false) {
      const el = elRef.value
      if (!el || !el.clientWidth || !el.clientHeight) return
      const ec = getEchartsSync()
      if (!ec) {
        if (!ecLoading) {
          ecLoading = true
          loadEcharts().then(() => { ecLoading = false; if (!unmounted) draw(resetZoom) }).catch(() => { ecLoading = false })
        }
        return
      }
      const w = el.clientWidth
      const h = el.clientHeight
      lastW = w
      lastH = h

      if (!inst) {
        inst = ec.init(el)
        inst.on('click', (p) => {
          if (p && p.dataType === 'node' && p.data && p.data.raw) {
            emit('pick', p.data.raw.canonical_name)
          }
        })
        inst.on('mouseover', (p) => {
          if (p && p.dataType === 'node' && p.data && p.data.raw) {
            emit('hover', p.data.raw.id)
          }
        })
        inst.on('mouseout', (p) => {
          if (p && p.dataType === 'node') {
            emit('hover', null)
          }
        })
        inst.on('graphroam', () => {
          isRoamed.value = true
        })
      }

      const dark = props.theme === 'dark'
      const { nodes, edges, compact } = computeLayout(props.nodes, props.edges, w, h)
      renderedIds = nodes.map((n) => n.id)

      const maxW = Math.max(1, ...edges.map((e) => e.weight))
      const bgHalo = dark ? '#0b0f17' : '#fafafa'
      const txtColor = dark ? '#e2e8f0' : '#0f172a'
      const edgeColor = dark ? 'rgba(148, 163, 184, 0.26)' : 'rgba(100, 116, 139, 0.28)'

      const graphNodes = nodes.map((nd) => {
        const col = sentimentColor(nd.raw.net_sentiment)
        const fillAlpha = dark ? '3d' : '2b'
        return {
          id: nd.id,
          name: nd.name,
          x: Math.round(nd.x * 10) / 10,
          y: Math.round(nd.y * 10) / 10,
          symbolSize: Math.round(nd.r * 2),
          value: nd.raw.mentions,
          raw: nd.raw,
          itemStyle: {
            color: col + fillAlpha,
            borderColor: col,
            borderWidth: nd.idx < 3 ? 2 : 1.5,
            shadowBlur: nd.idx < 3 ? 8 : 0,
            shadowColor: nd.idx < 3 ? (col + '55') : 'transparent',
          },
          label: {
            show: true,
            position: 'bottom',
            distance: 3,
            formatter: nd.shortName,
            color: txtColor,
            fontSize: compact ? 10 : 11,
            fontWeight: nd.idx < 3 ? 600 : 400,
            textBorderColor: bgHalo,
            textBorderWidth: 2.5,
          },
        }
      })

      const graphLinks = edges.map((ed) => ({
        source: ed.source,
        target: ed.target,
        value: ed.weight,
        srcName: ed.srcName,
        dstName: ed.dstName,
        lineStyle: {
          color: edgeColor,
          width: Math.max(1, Math.min(3.2, 0.9 + (ed.weight / maxW) * 2.2)),
          curveness: 0.16,
          opacity: 0.85,
        },
      }))

      const option = {
        animationDuration: 360,
        animationDurationUpdate: 420,
        animationEasingUpdate: 'cubicOut',
        tooltip: {
          confine: true,
          backgroundColor: dark ? 'rgba(15, 23, 42, 0.95)' : 'rgba(255, 255, 255, 0.96)',
          borderColor: dark ? '#334155' : '#cbd5e1',
          borderWidth: 1,
          textStyle: { color: txtColor, fontSize: 11.5 },
          formatter(p) {
            if (p.dataType === 'edge' && p.data) {
              return `<div style="font-weight:600;margin-bottom:2px">${esc(p.data.srcName)} ↔ ${esc(p.data.dstName)}</div>`
                + `<div style="color:${dark ? '#94a3b8' : '#64748b'}">共现关联：<b>${p.data.value}</b> 篇情报</div>`
            }
            const r = p.data && p.data.raw
            if (!r) return ''
            const ns = Number(r.net_sentiment) || 0
            const nsTxt = (ns > 0 ? '+' : '') + ns.toFixed(2)
            const nsCol = sentimentColor(ns)
            return `<div style="font-weight:700;margin-bottom:3px">${esc(r.canonical_name)}</div>`
              + `<div>提及 <b>${r.mentions || 0}</b> · 多 ${r.bullish || 0} / 中 ${r.neutral || 0} / 空 ${r.bearish || 0}</div>`
              + `<div>净情绪 <b style="color:${nsCol}">${nsTxt}</b></div>`
          },
        },
        series: [{
          type: 'graph',
          layout: 'none',
          roam: true,
          scaleLimit: { min: 0.65, max: 3.2 },
          zoom: resetZoom ? 1 : undefined,
          center: resetZoom ? null : undefined,
          left: 0,
          right: 0,
          top: 0,
          bottom: 0,
          data: graphNodes,
          links: graphLinks,
          labelLayout: { hideOverlap: true },
          emphasis: {
            focus: 'adjacency',
            scale: 1.18,
            lineStyle: {
              width: 2.6,
              color: '#007aff',
              opacity: 0.95,
            },
          },
          blur: {
            itemStyle: { opacity: 0.22 },
            lineStyle: { opacity: 0.08 },
            label: { opacity: 0.28 },
          },
        }],
      }

      if (resetZoom) isRoamed.value = false
      inst.setOption(option, true)
    }

    function resetView() {
      draw(true)
    }

    onMounted(() => {
      nextTick(() => {
        draw(true)
        if (elRef.value && typeof ResizeObserver !== 'undefined') {
          ro = new ResizeObserver((entries) => {
            const cr = entries[0] && entries[0].contentRect
            if (!cr || cr.width <= 0 || cr.height <= 0) return
            if (rafId) cancelAnimationFrame(rafId)
            rafId = requestAnimationFrame(() => {
              rafId = 0
              if (!elRef.value) return
              if (!inst || Math.abs(cr.width - lastW) > 18 || Math.abs(cr.height - lastH) > 18) {
                if (inst) inst.resize()
                draw(true)
              } else {
                inst.resize()
              }
            })
          })
          ro.observe(elRef.value)
        }
      })
    })

    watch(() => [props.nodes, props.edges, props.theme, props.refreshTick, props.isMaximized], () => {
      nextTick(() => draw(true))
    })

    watch(() => props.highlightId, (val) => {
      if (!inst) return
      try {
        inst.dispatchAction({ type: 'downplay', seriesIndex: 0 })
        if (val != null) {
          const idx = renderedIds.indexOf(String(val))
          if (idx >= 0) {
            inst.dispatchAction({ type: 'highlight', seriesIndex: 0, dataIndex: idx })
          }
        }
      } catch (e) { /* ignore */ }
    })

    onBeforeUnmount(() => {
      unmounted = true
      if (rafId) cancelAnimationFrame(rafId)
      if (ro) ro.disconnect()
      if (inst) { inst.dispose(); inst = null }
    })

    return { elRef, isRoamed, resetView }
  },
  template: `
    <div style="position:relative;width:100%;height:100%">
      <div ref="elRef" style="width:100%;height:100%"></div>
      <div v-if="isRoamed" class="ep-graph-tools">
        <button type="button" class="ep-mini-btn" @click.stop="resetView">重置视角</button>
      </div>
    </div>
  `,
}

