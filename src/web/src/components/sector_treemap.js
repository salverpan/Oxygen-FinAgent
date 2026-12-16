import { ref, computed, onMounted, onBeforeUnmount, nextTick } from 'vue/dist/vue.esm-bundler.js'
import { marketColorStore } from '../quant/store.js'

function squarifyLayout(nodes, x, y, w, h) {
  if (!nodes.length || w <= 2 || h <= 2) return []
  const total = nodes.reduce((s, n) => s + n._area, 0)
  if (total <= 0) return []
  const scale = (w * h) / total
  const items = nodes.map((n) => ({ ...n, _px: n._area * scale }))
  const out = []

  function worst(row, side) {
    if (!row.length || side <= 0) return Infinity
    let sum = 0
    let max = 0
    let min = Infinity
    for (let i = 0; i < row.length; i++) {
      const a = row[i]._px
      sum += a
      if (a > max) max = a
      if (a < min) min = a
    }
    if (sum <= 0 || min <= 0) return Infinity
    const s2 = side * side
    return Math.max((s2 * max) / (sum * sum), (sum * sum) / (s2 * min))
  }

  let rx = x
  let ry = y
  let rw = w
  let rh = h
  let idx = 0

  while (idx < items.length) {
    // Lay out horizontal bands when space is taller than wide, or vertical strips when wider,
    // biasing slightly toward horizontal bands for the top row so the largest sectors span across the top like a matrix.
    const layHorizontalRow = idx === 0 ? (rw >= rh * 0.75) : (rh >= rw)
    const side = layHorizontalRow ? rw : rh
    const row = [items[idx++]]
    while (idx < items.length) {
      const next = items[idx]
      if (worst(row.concat(next), side) <= worst(row, side)) {
        row.push(next)
        idx++
      } else {
        break
      }
    }
    const rowArea = row.reduce((s, r) => s + r._px, 0)
    if (layHorizontalRow) {
      const stripH = side > 0 ? rowArea / side : 0
      let cx = rx
      for (let i = 0; i < row.length; i++) {
        const iw = stripH > 0 ? row[i]._px / stripH : 0
        out.push({ ...row[i], x: cx, y: ry, w: iw, h: stripH })
        cx += iw
      }
      ry += stripH
      rh = Math.max(0, rh - stripH)
    } else {
      const stripW = side > 0 ? rowArea / side : 0
      let cy = ry
      for (let i = 0; i < row.length; i++) {
        const ih = stripW > 0 ? row[i]._px / stripW : 0
        out.push({ ...row[i], x: rx, y: cy, w: stripW, h: ih })
        cy += ih
      }
      rx += stripW
      rw = Math.max(0, rw - stripW)
    }
  }
  return out
}

function fmtSignedPct(val, digits = 2) {
  const n = Number(val)
  if (!Number.isFinite(n)) return '0.00%'
  return `${n > 0 ? '+' : ''}${n.toFixed(digits)}%`
}

function fmtYi(val, digits = 1) {
  const n = Number(val)
  if (!Number.isFinite(n)) return ''
  const yi = n / 1e8
  return `${yi > 0 ? '+' : ''}${yi.toFixed(digits)}亿`
}

function cleanDisplayName(raw) {
  const nm = String((raw && raw.name) || '').trim()
  if (!nm) return ''
  // Turn "科技 (XLK)" -> "科技 XLK" for compact institutional density
  return nm.replace(/\s*\(([A-Z0-9.\-=]+)\)\s*$/, ' $1')
}

export const SectorTreemap = {
  props: {
    items: { type: Array, default: () => [] },
    config: { type: Object, default: () => ({}) },
    theme: { type: String, default: 'light' },
    region: { type: String, default: '' },
    height: { type: String, default: '100%' },
  },
  emits: ['pick'],
  setup(props, { emit }) {
    const stageRef = ref(null)
    const stageSize = ref({ w: 0, h: 0 })
    const hoverTile = ref(null)
    const tipPos = ref({ x: 0, y: 0 })
    let ro = null
    let rafId = 0

    function measure() {
      const el = stageRef.value
      if (!el) return
      const w = el.clientWidth
      const h = el.clientHeight
      if (w > 0 && h > 0 && (w !== stageSize.value.w || h !== stageSize.value.h)) {
        stageSize.value = { w, h }
      }
    }

    function tileColors(val, mode) {
      const isCn = marketColorStore.isCn
      const dark = props.theme === 'dark'
      let p = Number(val) || 0
      if (mode === 'net_inflow') {
        const yi = p / 1e8
        p = Math.max(-3.2, Math.min(3.2, yi / 12))
      }
      if (Math.abs(p) < 0.0005) {
        return dark
          ? { bg: 'rgba(140, 140, 150, 0.16)', fg: '#ededed', pctCol: '#a8a8b0' }
          : { bg: 'rgba(115, 115, 125, 0.09)', fg: '#171717', pctCol: '#525257' }
      }
      const t = Math.min(1, Math.abs(p) / 3.2)
      const useRed = isCn ? p > 0 : p < 0
      if (dark) {
        return {
          bg: useRed
            ? `rgba(176, 58, 62, ${(0.20 + t * 0.28).toFixed(2)})`
            : `rgba(46, 138, 92, ${(0.18 + t * 0.28).toFixed(2)})`,
          fg: '#ededed',
          pctCol: useRed ? '#f28b8d' : '#7ad9ab',
        }
      }
      return {
        bg: useRed
          ? `rgba(220, 38, 38, ${(0.08 + t * 0.14).toFixed(2)})`
          : `rgba(22, 163, 74, ${(0.08 + t * 0.14).toFixed(2)})`,
        fg: '#171717',
        pctCol: useRed ? '#b91c1c' : '#15803d',
      }
    }

    const showSummary = computed(() => !props.config || props.config.showSummary !== false)

    const tiles = computed(() => {
      // Touch reactive scheme so CN/Global color toggle redraws immediately
      const _scheme = marketColorStore.scheme
      void _scheme

      const { w, h } = stageSize.value
      const rawItems = Array.isArray(props.items) ? props.items : []
      if (!rawItems.length || w <= 2 || h <= 2) return []

      const cfg = props.config || {}
      const sizeBy = cfg.sizeBy || 'mkt_cap'
      const colorBy = cfg.colorBy || 'pct'
      const filterMode = cfg.filterMode || 'all'
      const labelMode = cfg.labelMode || 'pct'
      const lim = Math.max(4, Math.min(60, Number(cfg.limit) || 12))

      let src = rawItems.slice()
      if (filterMode === 'up') src = src.filter((x) => (Number(x.pct) || 0) > 0)
      else if (filterMode === 'down') src = src.filter((x) => (Number(x.pct) || 0) < 0)

      function weightOf(it) {
        if (sizeBy === 'equal') return 1
        if (sizeBy === 'amount') return Math.max(1, Number(it.amount) || Number(it.turnover) || Number(it.value) || 1)
        if (sizeBy === 'net_inflow') {
          const nf = Math.abs(Number(it.net_inflow) || 0)
          if (nf > 0) return nf
          return Math.max(1, Number(it.amount) || Number(it.value) || 1)
        }
        return Math.max(1, Number(it.mkt_cap) || Number(it.market_cap) || Number(it.value) || Number(it.amount) || 1)
      }

      if (sizeBy !== 'equal') {
        src.sort((a, b) => weightOf(b) - weightOf(a))
      }
      src = src.slice(0, lim)

      const nodes = src.map((it, idx) => {
        const rawW = weightOf(it)
        // Mild power compression keeps mega-weights dominant while preserving readability on smaller sectors
        const area = sizeBy === 'equal' ? 1 : Math.pow(rawW, 0.72)
        return { raw: it, idx, _area: Math.max(0.01, area) }
      })

      const rects = squarifyLayout(nodes, 0, 0, w, h)
      const gap = 3
      const half = gap / 2

      return rects.map((r) => {
        const it = r.raw
        const pct = Number(it.pct) || 0
        const hasInflow = it.net_inflow != null && Number.isFinite(Number(it.net_inflow)) && Math.abs(Number(it.net_inflow)) > 0
        const cVal = colorBy === 'net_inflow' && hasInflow ? Number(it.net_inflow) : pct
        const cMode = colorBy === 'net_inflow' && hasInflow ? 'net_inflow' : 'pct'
        const col = tileColors(cVal, cMode)

        const name = cleanDisplayName(it)
        let sub = ''
        let primary = fmtSignedPct(pct, 2)

        if (labelMode === 'inflow' && hasInflow) {
          primary = fmtYi(it.net_inflow, 1)
          sub = fmtSignedPct(pct, 2)
        } else if (labelMode === 'lead' && it.lead_stock) {
          sub = `${it.lead_stock} ${fmtSignedPct(it.lead_pct, 1)}`
        } else if (hasInflow) {
          sub = fmtYi(it.net_inflow, 1)
        } else if (Number(it.value) > 0) {
          sub = `${Number(it.value).toFixed(1)}%`
        } else if (Number(it.amount) > 0) {
          sub = `${(Number(it.amount) / 1e8).toFixed(0)}亿`
        }

        const tw = Math.max(0, r.w - gap)
        const th = Math.max(0, r.h - gap)
        let density = 'full'
        if (tw < 54 || th < 40) density = 'tiny'
        else if (tw < 68 || th < 58) density = 'compact'

        return {
          key: it.code || it.secid || it.symbol || `${it.name}-${r.idx}`,
          raw: it,
          name,
          sub,
          primary,
          density,
          pctCol: col.pctCol,
          style: {
            left: `${(r.x + half).toFixed(1)}px`,
            top: `${(r.y + half).toFixed(1)}px`,
            width: `${tw.toFixed(1)}px`,
            height: `${th.toFixed(1)}px`,
            background: col.bg,
            color: col.fg,
          },
        }
      })
    })

    const breadth = computed(() => {
      const arr = Array.isArray(props.items) ? props.items : []
      if (!arr.length) return null

      let stockUp = 0
      let stockDn = 0
      let secUp = 0
      let secDn = 0
      let pctSum = 0
      let inflowSum = 0
      let hasInflow = false
      let totalAmt = 0
      let totalVal = 0
      const amts = []
      const vals = []

      let bestLeadName = ''
      let bestLeadPct = -Infinity
      let bestSecName = ''
      let bestSecPct = -Infinity

      for (let i = 0; i < arr.length; i++) {
        const it = arr[i] || {}
        const p = Number(it.pct) || 0
        pctSum += p
        if (p > 0) secUp++
        else if (p < 0) secDn++

        stockUp += Number(it.up_count) || 0
        stockDn += Number(it.down_count) || 0

        if (it.net_inflow != null && Number.isFinite(Number(it.net_inflow))) {
          const nf = Number(it.net_inflow)
          if (Math.abs(nf) > 0) hasInflow = true
          inflowSum += nf
        }

        const amt = Number(it.amount) || 0
        if (amt > 0) {
          totalAmt += amt
          amts.push(amt)
        }
        const val = Number(it.value) || Number(it.mkt_cap) || Number(it.market_cap) || 0
        if (val > 0) {
          totalVal += val
          vals.push(val)
        }

        if (it.lead_stock && Number.isFinite(Number(it.lead_pct)) && Number(it.lead_pct) > bestLeadPct) {
          bestLeadPct = Number(it.lead_pct)
          bestLeadName = String(it.lead_stock)
        }
        if (p > bestSecPct) {
          bestSecPct = p
          bestSecName = cleanDisplayName(it)
        }
      }

      const useStockCounts = (stockUp + stockDn) > 0
      const upCount = useStockCounts ? stockUp : secUp
      const dnCount = useStockCounts ? stockDn : secDn
      const totCount = upCount + dnCount
      const upRatio = totCount > 0 ? (upCount / totCount) * 100 : 50
      const dnRatio = totCount > 0 ? 100 - upRatio : 50

      let cr5 = null
      if (amts.length >= 5 && totalAmt > 0) {
        amts.sort((a, b) => b - a)
        const top5 = amts.slice(0, 5).reduce((s, v) => s + v, 0)
        cr5 = (top5 / totalAmt) * 100
      } else if (vals.length >= 5 && totalVal > 0) {
        vals.sort((a, b) => b - a)
        const top5 = vals.slice(0, 5).reduce((s, v) => s + v, 0)
        cr5 = (top5 / totalVal) * 100
      }

      const avgPct = pctSum / arr.length
      const leadName = bestLeadName || bestSecName
      const leadPct = bestLeadName ? bestLeadPct : bestSecPct

      return {
        upText: upCount.toLocaleString('en-US'),
        dnText: dnCount.toLocaleString('en-US'),
        upRatio: upRatio.toFixed(1),
        dnRatio: dnRatio.toFixed(1),
        leadName,
        leadPct,
        leadPctText: fmtSignedPct(leadPct, 1),
        hasInflow,
        inflowSum,
        inflowText: fmtYi(inflowSum, 1),
        avgPct,
        avgText: fmtSignedPct(avgPct, 2),
        cr5Text: cr5 != null ? `${cr5.toFixed(1)}%` : '',
      }
    })

    function onEnterTile(tile, ev) {
      hoverTile.value = tile
      updateTipPos(ev)
    }

    function onMoveTile(ev) {
      if (hoverTile.value) updateTipPos(ev)
    }

    function onLeaveTile() {
      hoverTile.value = null
    }

    function updateTipPos(ev) {
      const el = stageRef.value
      if (!el || !ev) return
      const rect = el.getBoundingClientRect()
      const mx = ev.clientX - rect.left
      const my = ev.clientY - rect.top
      const tipW = 196
      const tipH = 120
      const x = mx + 14 + tipW > rect.width ? Math.max(6, mx - tipW - 10) : mx + 14
      const y = my + 14 + tipH > rect.height ? Math.max(6, my - tipH - 10) : my + 14
      tipPos.value = { x, y }
    }

    function onClickTile(tile) {
      if (tile && tile.raw) emit('pick', tile.raw)
    }

    onMounted(() => {
      nextTick(() => {
        measure()
        if (stageRef.value && typeof ResizeObserver !== 'undefined') {
          ro = new ResizeObserver(() => {
            if (rafId) cancelAnimationFrame(rafId)
            rafId = requestAnimationFrame(() => {
              rafId = 0
              measure()
            })
          })
          ro.observe(stageRef.value)
        }
      })
    })

    onBeforeUnmount(() => {
      if (rafId) cancelAnimationFrame(rafId)
      if (ro) ro.disconnect()
    })

    return {
      stageRef,
      tiles,
      breadth,
      showSummary,
      hoverTile,
      tipPos,
      onEnterTile,
      onMoveTile,
      onLeaveTile,
      onClickTile,
      fmtSignedPct,
      fmtYi,
    }
  },
  template: `
    <div class="st-wrap" :style="{ height: height }">
      <div class="st-stage-shell">
        <div ref="stageRef" class="st-stage" @mouseleave="onLeaveTile">
          <button
            v-for="t in tiles"
            :key="t.key"
            type="button"
            :class="['st-tile', 'st-d-' + t.density]"
            :style="t.style"
            @mouseenter="onEnterTile(t, $event)"
            @mousemove="onMoveTile($event)"
            @mouseleave="onLeaveTile"
            @click="onClickTile(t)"
          >
            <div class="st-tile-top">
              <div class="st-tm-name">{{ t.name }}</div>
              <div v-if="t.sub && t.density === 'full'" class="st-tm-sub ft-mono">{{ t.sub }}</div>
            </div>
            <div class="st-tm-pct ft-mono" :style="{ color: t.pctCol }">{{ t.primary }}</div>
          </button>

          <div
            v-if="hoverTile"
            class="st-tip"
            :style="{ left: tipPos.x + 'px', top: tipPos.y + 'px' }"
          >
            <div class="st-tip-hd">
              <span class="st-tip-name">{{ hoverTile.name }}</span>
              <span class="ft-mono" :style="{ color: hoverTile.pctCol, fontWeight: 600 }">{{ fmtSignedPct(hoverTile.raw.pct, 2) }}</span>
            </div>
            <div class="st-tip-rows ft-mono">
              <div v-if="hoverTile.raw.net_inflow != null && Number.isFinite(Number(hoverTile.raw.net_inflow)) && Math.abs(Number(hoverTile.raw.net_inflow)) > 0">
                <span>主力净流</span><b>{{ fmtYi(hoverTile.raw.net_inflow, 2) }}</b>
              </div>
              <div v-if="Number(hoverTile.raw.amount) > 0">
                <span>成交额</span><b>{{ (Number(hoverTile.raw.amount) / 1e8).toFixed(1) }}亿</b>
              </div>
              <div v-if="Number(hoverTile.raw.mkt_cap) > 1e10">
                <span>总市值</span><b>{{ (Number(hoverTile.raw.mkt_cap) / 1e12).toFixed(2) }}万亿</b>
              </div>
              <div v-else-if="Number(hoverTile.raw.value) > 0">
                <span>权重</span><b>{{ Number(hoverTile.raw.value).toFixed(1) }}%</b>
              </div>
              <div v-if="(Number(hoverTile.raw.up_count) || 0) + (Number(hoverTile.raw.down_count) || 0) > 0">
                <span>涨 / 跌</span><b>{{ hoverTile.raw.up_count || 0 }} / {{ hoverTile.raw.down_count || 0 }}</b>
              </div>
              <div v-if="hoverTile.raw.lead_stock">
                <span>领涨</span><b>{{ hoverTile.raw.lead_stock }} {{ fmtSignedPct(hoverTile.raw.lead_pct, 1) }}</b>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-if="showSummary && breadth" class="st-breadth-foot">
        <div class="st-breadth-row">
          <span class="st-breadth-left">
            涨 <b class="ft-mono st-up">{{ breadth.upText }}</b>
            <span class="st-dot-sep">·</span>
            跌 <b class="ft-mono st-dn">{{ breadth.dnText }}</b>
            <template v-if="breadth.leadName">
              <span class="st-dot-sep">·</span>
              领涨 <span class="st-lead-nm">{{ breadth.leadName }}</span>
              <b :class="['ft-mono', breadth.leadPct >= 0 ? 'st-up' : 'st-dn']">{{ breadth.leadPctText }}</b>
            </template>
          </span>
          <span class="st-breadth-right ft-mono">
            <template v-if="breadth.hasInflow">
              主力 <b :class="breadth.inflowSum >= 0 ? 'st-up' : 'st-dn'">{{ breadth.inflowText }}</b>
            </template>
            <template v-else>
              均涨 <b :class="breadth.avgPct >= 0 ? 'st-up' : 'st-dn'">{{ breadth.avgText }}</b>
            </template>
            <template v-if="breadth.cr5Text">
              <span class="st-dot-sep">·</span>
              CR5 <b class="st-warn">{{ breadth.cr5Text }}</b>
            </template>
          </span>
        </div>
        <div class="st-breadth-track">
          <span class="st-bt-up" :style="{ width: breadth.upRatio + '%' }"></span>
          <span class="st-bt-dn" :style="{ width: breadth.dnRatio + '%' }"></span>
        </div>
      </div>
    </div>
  `,
}
