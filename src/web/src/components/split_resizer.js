import { ref, onBeforeUnmount } from 'vue/dist/vue.esm-bundler.js'

export const SplitResizer = {
  props: {
    direction: { type: String, default: 'v' }, // 'v' vertical divider (resizes width), 'h' horizontal divider (resizes height)
    modelValue: { type: Number, required: true },
    min: { type: Number, default: 160 },
    max: { type: Number, default: 640 },
    reverse: { type: Boolean, default: false },
  },
  emits: ['update:modelValue', 'commit'],
  setup(props, { emit }) {
    const dragging = ref(false)
    let rafId = 0
    let activeCleanup = null
    function onDown(e) {
      if (e.button !== 0) return
      e.preventDefault()
      e.stopPropagation()
      dragging.value = true
      const startPos = props.direction === 'v' ? e.clientX : e.clientY
      const startVal = Number(props.modelValue) || props.min
      const bodyCls = props.direction === 'v' ? 'is-splitting-v' : 'is-splitting-h'
      document.body.classList.add(bodyCls)
      let latest = startVal

      function onMove(ev) {
        const curPos = props.direction === 'v' ? ev.clientX : ev.clientY
        const delta = (curPos - startPos) * (props.reverse ? -1 : 1)
        latest = Math.round(Math.max(props.min, Math.min(props.max, startVal + delta)))
        if (rafId) cancelAnimationFrame(rafId)
        rafId = requestAnimationFrame(() => {
          rafId = 0
          emit('update:modelValue', latest)
        })
      }
      function cleanup(commit) {
        window.removeEventListener('pointermove', onMove)
        window.removeEventListener('pointerup', onUp)
        window.removeEventListener('pointercancel', onUp)
        activeCleanup = null
        if (rafId) { cancelAnimationFrame(rafId); rafId = 0 }
        dragging.value = false
        document.body.classList.remove(bodyCls)
        if (commit) {
          emit('update:modelValue', latest)
          emit('commit', latest)
        }
      }
      function onUp() { cleanup(true) }
      activeCleanup = () => cleanup(false)
      window.addEventListener('pointermove', onMove)
      window.addEventListener('pointerup', onUp)
      window.addEventListener('pointercancel', onUp)
    }
    onBeforeUnmount(() => { if (activeCleanup) activeCleanup() })
    return { dragging, onDown }
  },
  template: `<div :class="[direction === 'v' ? 'sp-bar-v' : 'sp-bar-h', { dragging }]" @pointerdown="onDown" title="拖拽调整分栏大小"></div>`,
}

