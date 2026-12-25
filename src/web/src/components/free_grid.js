import { ref, computed, onMounted, onBeforeUnmount, nextTick } from 'vue/dist/vue.esm-bundler.js'

export const FreeGrid = {
  props: {
    items: { type: Array, default: () => [] },
    cols: { type: Number, default: 24 },
    rowHeight: { type: Number, default: 26 },
    gap: { type: Number, default: 6 },
    locked: { type: Boolean, default: false },
    maximizedId: { type: String, default: '' },
  },
  emits: ['layout-commit', 'update:maximizedId'],
  setup(props, { emit }) {
    const canvasRef = ref(null)
    const canvasW = ref(1100)
    const active = ref(null) // { id, mode, left, top, width, height, x, y, w, h, title }
    let ro = null
    let rafId = 0

    function syncWidth() {
      const el = canvasRef.value
      if (el && el.clientWidth > 40) canvasW.value = el.clientWidth
    }

    function colWidth() {
      const c = Math.max(1, props.cols || 24)
      const g = props.gap
      return Math.max(12, (canvasW.value - g * (c - 1)) / c)
    }

    function itemPx(it) {
      const cw = colWidth()
      const g = props.gap
      const rh = props.rowHeight
      const x = Math.max(0, Math.min(props.cols - 1, Number(it.x) || 0))
      const w = Math.max(1, Math.min(props.cols - x, Number(it.w) || 8))
      const y = Math.max(0, Number(it.y) || 0)
      const h = Math.max(2, Number(it.h) || 8)
      return {
        left: x * (cw + g),
        top: y * (rh + g),
        width: w * cw + (w - 1) * g,
        height: h * rh + (h - 1) * g,
      }
    }

    function collides(a, b) {
      if (a.id === b.id) return false
      return !(a.x + a.w <= b.x || b.x + b.w <= a.x || a.y + a.h <= b.y || b.y + b.h <= a.y)
    }

    function resolveCollisions(moved) {
      const list = props.items || []
      const queue = [moved]
      let iter = 0
      while (queue.length && iter++ < 120) {
        const cur = queue.shift()
        for (const other of list) {
          if (collides(cur, other)) {
            other.y = cur.y + cur.h
            queue.push(other)
          }
        }
      }
      compactVertical(moved.id)
    }

    function compactVertical(pinnedId = '') {
      const list = (props.items || []).slice().sort((a, b) => (a.y - b.y) || (a.x - b.x))
      for (const it of list) {
        if (pinnedId && it.id === pinnedId) continue
        while (it.y > 0) {
          it.y -= 1
          if (list.some((o) => collides(it, o))) {
            it.y += 1
            break
          }
        }
      }
    }

    const canvasHeight = computed(() => {
      const list = props.items || []
      const maxRow = list.reduce((m, it) => Math.max(m, (Number(it.y) || 0) + (Number(it.h) || 8)), 16)
      const actBottom = active.value ? (active.value.y + active.value.h) : 0
      const rows = Math.max(maxRow, actBottom)
      return Math.max(420, rows * (props.rowHeight + props.gap) + 32)
    })

    const canvasStyle = computed(() => {
      const cw = colWidth()
      return {
        height: canvasHeight.value + 'px',
        '--fg-col-step': (cw + props.gap) + 'px',
        '--fg-row-step': (props.rowHeight + props.gap) + 'px',
      }
    })

    const lastHud = ref('')
    function updateHud(val) {
      if (!val) return
      lastHud.value = `${val.mode === 'drag' ? '移动' : '缩放'} · ${val.title} · X:${val.x} Y:${val.y} · ${val.w}/${props.cols}列 × ${val.h}行`
    }

    function itemStyle(it) {
      if (props.maximizedId && props.maximizedId === it.id) return {}
      if (active.value && active.value.id === it.id) {
        return {
          transform: `translate3d(${active.value.left}px, ${active.value.top}px, 0)`,
          width: active.value.width + 'px',
          height: active.value.height + 'px',
        }
      }
      const p = itemPx(it)
      return {
        transform: `translate3d(${p.left}px, ${p.top}px, 0)`,
        width: p.width + 'px',
        height: p.height + 'px',
      }
    }

    const ghostStyle = computed(() => {
      if (!active.value) return null
      const p = itemPx(active.value)
      return {
        transform: `translate3d(${p.left}px, ${p.top}px, 0)`,
        width: p.width + 'px',
        height: p.height + 'px',
      }
    })

    function startDrag(it, e) {
      if (props.locked || props.maximizedId === it.id) return
      if (e.button !== 0) return
      if (e.target && e.target.closest('button, input, select, textarea, a, [data-slot="switch"], [data-slot="select-trigger"], [data-shadcn-portal]')) return
      e.preventDefault()
      syncWidth()
      const orig = itemPx(it)
      const cw = colWidth()
      const g = props.gap
      const rh = props.rowHeight
      const startX = e.clientX
      const startY = e.clientY

      active.value = {
        id: it.id, mode: 'drag', title: it.title || it.id,
        left: orig.left, top: orig.top, width: orig.width, height: orig.height,
        x: it.x, y: it.y, w: it.w, h: it.h,
      }
      updateHud(active.value)

      let moveRaf = 0
      let pendingEv = null
      function flushMove() {
        moveRaf = 0
        const ev = pendingEv
        if (!ev || !active.value) return
        const dx = ev.clientX - startX
        const dy = ev.clientY - startY
        const nextLeft = Math.max(0, Math.min(Math.max(0, canvasW.value - orig.width), orig.left + dx))
        const nextTop = Math.max(0, orig.top + dy)
        const gx = Math.max(0, Math.min(props.cols - it.w, Math.round(nextLeft / (cw + g))))
        const gy = Math.max(0, Math.round(nextTop / (rh + g)))
        const gridChanged = gx !== active.value.x || gy !== active.value.y
        active.value.left = nextLeft
        active.value.top = nextTop
        active.value.x = gx
        active.value.y = gy
        if (gridChanged) updateHud(active.value)
        if (gx !== it.x || gy !== it.y) {
          it.x = gx
          it.y = gy
          resolveCollisions(it)
        }
      }

      function onMove(ev) {
        pendingEv = ev
        if (!moveRaf) moveRaf = requestAnimationFrame(flushMove)
      }

      function onUp() {
        if (moveRaf) {
          cancelAnimationFrame(moveRaf)
          moveRaf = 0
        }
        window.removeEventListener('pointermove', onMove)
        window.removeEventListener('pointerup', onUp)
        window.removeEventListener('pointercancel', onUp)
        active.value = null
        compactVertical('')
        emit('layout-commit')
      }

      window.addEventListener('pointermove', onMove)
      window.addEventListener('pointerup', onUp)
      window.addEventListener('pointercancel', onUp)
    }

    function startResize(it, dir, e) {
      if (props.locked || props.maximizedId === it.id) return
      if (e.button !== 0) return
      e.preventDefault()
      e.stopPropagation()
      syncWidth()
      const orig = itemPx(it)
      const cw = colWidth()
      const g = props.gap
      const rh = props.rowHeight
      const startX = e.clientX
      const startY = e.clientY
      const minW = Math.max(3, Number(it.minW) || 4)
      const minH = Math.max(4, Number(it.minH) || 5)
      const minPxW = minW * cw + (minW - 1) * g
      const minPxH = minH * rh + (minH - 1) * g
      const origRightPx = orig.left + orig.width
      const origRightCol = it.x + it.w

      active.value = {
        id: it.id, mode: 'resize', title: it.title || it.id,
        left: orig.left, top: orig.top, width: orig.width, height: orig.height,
        x: it.x, y: it.y, w: it.w, h: it.h,
      }
      updateHud(active.value)

      let moveRaf = 0
      let pendingEv = null
      function flushMove() {
        moveRaf = 0
        const ev = pendingEv
        if (!ev || !active.value) return
        const dx = ev.clientX - startX
        const dy = ev.clientY - startY
        let nextLeft = orig.left
        let nextWpx = orig.width
        let nextHpx = orig.height
        let gx = it.x
        let gw = it.w
        let gh = it.h

        if (dir === 'e' || dir === 'se') {
          const maxPxW = (props.cols - it.x) * cw + (props.cols - it.x - 1) * g
          nextWpx = Math.max(minPxW, Math.min(maxPxW, orig.width + dx))
          gw = Math.max(minW, Math.min(props.cols - it.x, Math.round((nextWpx + g) / (cw + g))))
        }
        if (dir === 'w' || dir === 'sw') {
          nextLeft = Math.max(0, Math.min(origRightPx - minPxW, orig.left + dx))
          nextWpx = origRightPx - nextLeft
          gx = Math.max(0, Math.min(origRightCol - minW, Math.round(nextLeft / (cw + g))))
          gw = Math.max(minW, origRightCol - gx)
        }
        if (dir === 's' || dir === 'se' || dir === 'sw') {
          nextHpx = Math.max(minPxH, orig.height + dy)
          gh = Math.max(minH, Math.round((nextHpx + g) / (rh + g)))
        }

        const gridChanged = gx !== active.value.x || gw !== active.value.w || gh !== active.value.h
        active.value.left = nextLeft
        active.value.width = nextWpx
        active.value.height = nextHpx
        active.value.x = gx
        active.value.w = gw
        active.value.h = gh
        if (gridChanged) updateHud(active.value)
        if (gx !== it.x || gw !== it.w || gh !== it.h) {
          it.x = gx
          it.w = gw
          it.h = gh
          resolveCollisions(it)
        }
      }

      function onMove(ev) {
        pendingEv = ev
        if (!moveRaf) moveRaf = requestAnimationFrame(flushMove)
      }

      function onUp() {
        if (moveRaf) {
          cancelAnimationFrame(moveRaf)
          moveRaf = 0
        }
        window.removeEventListener('pointermove', onMove)
        window.removeEventListener('pointerup', onUp)
        window.removeEventListener('pointercancel', onUp)
        active.value = null
        compactVertical('')
        emit('layout-commit')
      }

      window.addEventListener('pointermove', onMove)
      window.addEventListener('pointerup', onUp)
      window.addEventListener('pointercancel', onUp)
    }

    function toggleMaximize(id) {
      emit('update:maximizedId', props.maximizedId === id ? '' : id)
    }

    function onKeyEsc(e) {
      if (e.key === 'Escape' && props.maximizedId) {
        emit('update:maximizedId', '')
      }
    }

    onMounted(() => {
      nextTick(() => {
        syncWidth()
        if (canvasRef.value && typeof ResizeObserver !== 'undefined') {
          ro = new ResizeObserver(() => {
            if (rafId) cancelAnimationFrame(rafId)
            rafId = requestAnimationFrame(() => {
              rafId = 0
              syncWidth()
            })
          })
          ro.observe(canvasRef.value)
        }
      })
      window.addEventListener('keydown', onKeyEsc)
    })

    onBeforeUnmount(() => {
      if (rafId) cancelAnimationFrame(rafId)
      if (ro) ro.disconnect()
      window.removeEventListener('keydown', onKeyEsc)
    })

    return {
      canvasRef, active, lastHud, canvasStyle, ghostStyle, itemStyle,
      startDrag, startResize, toggleMaximize,
    }
  },
  template: `
    <div ref="canvasRef" :class="['fg-canvas', { unlocked: !locked }]" :style="canvasStyle">
      <aui-backdrop :open="!!maximizedId" backdrop-class="fg-max-backdrop" @click="$emit('update:maximizedId', '')" />
      <div v-if="ghostStyle" class="fg-ghost" :style="ghostStyle"></div>
      <div v-for="it in items" :key="it.id"
           :class="['fg-item', { 'is-active': active && active.id === it.id, 'is-max': maximizedId === it.id }]"
           :style="itemStyle(it)">
        <slot name="item"
              :widget="it"
              :is-maximized="maximizedId === it.id"
              :toggle-maximize="() => toggleMaximize(it.id)"
              :start-drag="(e) => startDrag(it, e)" />
        <template v-if="!locked && maximizedId !== it.id">
          <div class="fg-rh fg-rh-e" @pointerdown="startResize(it, 'e', $event)" title="向右拖拽调整宽度"></div>
          <div class="fg-rh fg-rh-w" @pointerdown="startResize(it, 'w', $event)" title="向左拖拽调整宽度"></div>
          <div class="fg-rh fg-rh-s" @pointerdown="startResize(it, 's', $event)" title="向下拖拽调整高度"></div>
          <div class="fg-rh fg-rh-se" @pointerdown="startResize(it, 'se', $event)" title="拖拽自由调整宽与高"></div>
          <div class="fg-rh fg-rh-sw" @pointerdown="startResize(it, 'sw', $event)" title="拖拽自由调整宽与高"></div>
        </template>
      </div>
      <aui-popover :open="!!active" origin="bottom right" pop-class="fg-hud ft-mono">
        {{ lastHud }}
      </aui-popover>
    </div>
  `,
}
