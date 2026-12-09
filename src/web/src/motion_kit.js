import { Transition, computed, defineComponent, h, onBeforeUnmount, onMounted, ref, watch } from 'vue'

// ---------------------------------------------------------------------------
// Zero-dependency Motion Tokens & Native CSS Spring Physics
// Preserves exact Animate UI motion tokens, spring curves, and component APIs
// without motion-v, motion-dom, or @animate-ui/vue.
// ---------------------------------------------------------------------------
export const scale = {
  press: 0.97,
  choice: 0.985,
  menu: 0.94,
  popover: 0.88,
  tooltip: 0.84,
  icon: 0.5,
  toast: 0.94,
}

export const shift = {
  step: 24,
  toast: 20,
}

export const blur = {
  icon: 'blur(2px)',
  disclosure: 'blur(2px)',
  surface: 'blur(4px)',
  panel: 'blur(5px)',
}

export const ease = {
  out: 'cubic-bezier(0.23, 1, 0.32, 1)',
  soft: 'cubic-bezier(0.215, 0.61, 0.355, 1)',
  away: 'cubic-bezier(0.33, 1, 0.68, 1)',
  panelIn: 'cubic-bezier(0.25, 0.1, 0.35, 1)',
  panelOut: 'cubic-bezier(0, 0, 0.58, 1)',
}

const SPRING_CURVE_PRESS = 'linear(0, 0.0261, 0.0935, 0.188, 0.2977, 0.4132, 0.5271, 0.6343, 0.7313, 0.8159, 0.8872, 0.9452, 0.9906, 1.0244, 1.048, 1.063, 1.0709, 1.0732, 1.0713, 1.0663, 1.0594, 1.0514, 1.0429, 1.0346, 1.0267, 1.0196, 1.0134, 1.0082, 1.004, 1.0007, 0.9982, 0.9965, 1, 0.9948, 0.9946, 0.9948, 1, 1, 1, 1)'
const SPRING_CURVE_SELECTION = 'linear(0, 0.0141, 0.0509, 0.1035, 0.1663, 0.2349, 0.306, 0.3769, 0.4459, 0.5115, 0.573, 0.6297, 0.6814, 0.728, 0.7696, 0.8064, 0.8387, 0.8668, 0.8911, 0.9119, 0.9296, 0.9445, 0.957, 0.9673, 0.9758, 0.9827, 0.9882, 0.9926, 0.9961, 0.9987, 1.0007, 1.0021, 1.0031, 1.0038, 1.0041, 1, 1, 1, 1.004, 1.0038, 1.0035, 1.0032, 1.0029, 1.0026, 1.0023, 1.002, 1.0017, 1.0015, 1, 1)'
const SPRING_CURVE_HIGHLIGHT = 'linear(0, 0.0233, 0.0813, 0.1598, 0.2483, 0.3396, 0.4288, 0.5126, 0.5894, 0.658, 0.7183, 0.7704, 0.8149, 0.8524, 0.8837, 0.9094, 0.9303, 0.9472, 0.9607, 0.9713, 0.9796, 0.986, 0.9908, 0.9944, 0.997, 0.9988, 1.0001, 1.001, 1.0015, 1)'
const SPRING_CURVE_POP = 'linear(0, 0.0189, 0.0684, 0.1388, 0.2222, 0.3122, 0.404, 0.4937, 0.5786, 0.657, 0.7276, 0.7899, 0.8438, 0.8895, 0.9275, 0.9583, 0.9828, 1.0015, 1.0154, 1.0252, 1.0316, 1.0352, 1.0366, 1.0363, 1.0348, 1.0324, 1.0294, 1.0262, 1.0228, 1.0195, 1.0163, 1.0134, 1.0107, 1.0083, 1.0063, 1.0045, 1.003, 1.0018, 1.0009, 1.0001, 0.9996, 0.9992, 0.9989, 1, 1)'
const SPRING_CURVE_THUMB = 'linear(0, 0.0143, 0.0525, 0.1082, 0.1759, 0.2509, 0.3297, 0.4092, 0.487, 0.5614, 0.6311, 0.6953, 0.7534, 0.8052, 0.8507, 0.89, 0.9235, 0.9516, 0.9747, 0.9933, 1.0079, 1.0189, 1.027, 1.0325, 1.0359, 1.0375, 1.0377, 1.0369, 1.0352, 1.0329, 1.0303, 1.0274, 1.0244, 1.0214, 1.0185, 1.0157, 1.0131, 1.0108, 1.0087, 1.0068, 1.0051, 1.0037, 1.0025, 1.0015, 1.0007, 1.0001, 0.9996, 0.9992, 0.9989, 1)'
const SPRING_CURVE_DIALOG = 'linear(0, 0.0071, 0.0261, 0.0541, 0.0886, 0.1279, 0.1702, 0.2143, 0.2592, 0.3041, 0.3485, 0.3918, 0.4336, 0.4738, 0.5121, 0.5485, 0.5829, 0.6153, 0.6456, 0.674, 0.7004, 0.725, 0.7479, 0.769, 0.7886, 0.8066, 0.8233, 0.8386, 0.8527, 0.8656, 0.8775, 0.8884, 0.8983, 0.9074, 0.9158, 0.9234, 0.9303, 0.9367, 0.9424, 0.9477, 0.9525, 0.9569, 0.9609, 0.9645, 0.9678, 0.9708, 0.9735, 0.976, 0.9782, 0.9803, 0.9821, 0.9838, 0.9853, 0.9867, 0.9879, 0.9891, 0.9901, 0.9911, 0.9919, 0.9927, 0.9934, 0.994, 0.9946, 0.9951, 0.9955, 0.996, 0.9964, 0.9967, 0.997, 0.9973, 0.9976, 0.9978, 1, 1, 1)'
const SPRING_CURVE_SLIDE = 'linear(0, 0.0137, 0.0488, 0.0981, 0.156, 0.2184, 0.2824, 0.3459, 0.4073, 0.4658, 0.5206, 0.5714, 0.6182, 0.6608, 0.6995, 0.7345, 0.7658, 0.7939, 0.8189, 0.8411, 0.8608, 0.8782, 0.8936, 0.9071, 0.919, 0.9295, 0.9386, 0.9466, 0.9536, 0.9597, 0.965, 0.9697, 0.9737, 0.9772, 0.9803, 0.9829, 0.9852, 0.9872, 0.989, 0.9905, 0.9918, 0.9929, 0.9939, 0.9947, 0.9954, 0.9961, 0.9966, 0.9971, 0.9975, 0.9978, 0.9981, 0.9984, 0.9986, 0.9988, 0.999, 0.9991, 0.9992, 0.9993, 0.9994, 0.9995, 0.9996, 0.9996, 0.9997, 0.9997, 0.9998, 0.9998, 0.9998, 0.9999, 0.9999, 0.9999, 1, 1, 1, 1, 1)'

export const spring = {
  press: { duration: 400, easing: SPRING_CURVE_PRESS },
  selection: { duration: 500, easing: SPRING_CURVE_SELECTION },
  highlight: { duration: 300, easing: SPRING_CURVE_HIGHLIGHT },
  pop: { duration: 450, easing: SPRING_CURVE_POP },
  thumb: { duration: 500, easing: SPRING_CURVE_THUMB },
  dialog: { duration: 520, easing: SPRING_CURVE_DIALOG },
  slide: { duration: 560, easing: SPRING_CURVE_SLIDE },
  toast: { duration: 420, easing: SPRING_CURVE_POP },
}

export const motionTransition = {
  menu: { duration: 220, easing: ease.soft },
  overlay: { duration: 300, easing: ease.soft },
  disclosure: { duration: 320, easing: ease.soft },
  sheet: { duration: 360, easing: ease.soft },
  dismiss: { duration: 190, easing: ease.away },
  popOut: { duration: 150, easing: ease.away },
  panelIn: { duration: 260, easing: ease.panelIn },
  panelOut: { duration: 140, easing: ease.panelOut },
  swap: { duration: 150, easing: ease.out },
  spin: { duration: 280, easing: ease.out },
  color: { duration: 180, easing: ease.panelIn },
  fade: { duration: 180, easing: ease.out },
  reveal: { duration: 280, easing: ease.out },
}

const CSS_TOKEN_ENTRIES = [
  ['--aui-spring-press', spring.press],
  ['--aui-spring-selection', spring.selection],
  ['--aui-spring-highlight', spring.highlight],
  ['--aui-spring-pop', spring.pop],
  ['--aui-spring-thumb', spring.thumb],
  ['--aui-spring-dialog', spring.dialog],
  ['--aui-spring-slide', spring.slide],
  ['--aui-menu', motionTransition.menu],
  ['--aui-overlay', motionTransition.overlay],
  ['--aui-disclosure', motionTransition.disclosure],
  ['--aui-sheet', motionTransition.sheet],
  ['--aui-dismiss', motionTransition.dismiss],
  ['--aui-panel-in', motionTransition.panelIn],
  ['--aui-panel-out', motionTransition.panelOut],
  ['--aui-swap', motionTransition.swap],
  ['--aui-spin', motionTransition.spin],
  ['--aui-color', motionTransition.color],
  ['--aui-fade', motionTransition.fade],
  ['--aui-reveal', motionTransition.reveal],
]

const currentTempo = ref(1)

export function clampTempo(v) {
  const n = Number(v)
  if (!Number.isFinite(n)) return 1
  return Math.max(0.5, Math.min(2, Math.round(n * 100) / 100))
}

export function scaleTransition(token, tempo = 1) {
  const t = clampTempo(tempo)
  return {
    duration: Math.max(40, Math.round((token?.duration || 200) * t)),
    easing: token?.easing || ease.out,
  }
}

export function toCssTiming(token) {
  return {
    duration: token?.duration || 200,
    easing: token?.easing || ease.out,
  }
}

export function syncMotionCssVars(tempo = 1) {
  const t = clampTempo(tempo)
  currentTempo.value = t
  if (typeof document === 'undefined') return
  const rootStyle = document.documentElement.style
  rootStyle.setProperty('--aui-tempo', String(t))
  for (const [varName, token] of CSS_TOKEN_ENTRIES) {
    const paced = scaleTransition(token, t)
    rootStyle.setProperty(varName, `${paced.duration}ms ${paced.easing}`)
  }
}

export function useShouldReduceMotion() {
  const reduced = ref(false)
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    reduced.value = Boolean(mq.matches)
    const onChange = (e) => { reduced.value = Boolean(e.matches) }
    onMounted(() => mq.addEventListener?.('change', onChange))
    onBeforeUnmount(() => mq.removeEventListener?.('change', onChange))
  }
  return reduced
}

export function useTempoTransition(getter) {
  return computed(() => scaleTransition(typeof getter === 'function' ? getter() : getter, currentTempo.value))
}

export function useMotionTokens() {
  return { spring, transition: motionTransition, scale, shift, blur, ease }
}

export function triggerThemeWipe(updateFn) {
  updateFn()
}

// Pass-through providers (keeps root template 100% compatible)
export const AnimateUIProvider = defineComponent({
  name: 'AnimateUIProvider',
  props: {
    tempo: { type: Number, default: 1 },
  },
  setup(props, { slots }) {
    watch(() => props.tempo, (t) => syncMotionCssVars(t), { immediate: true })
    return () => (slots.default ? slots.default() : null)
  },
})

export const ReducedMotionConfig = defineComponent({
  name: 'ReducedMotionConfig',
  props: {
    reducedMotion: { type: String, default: 'user' },
  },
  setup(_props, { slots }) {
    return () => (slots.default ? slots.default() : null)
  },
})

/**
 * Menu / dropdown popover: grows from trigger origin on --aui-menu.
 */
export const AuiMenuPop = defineComponent({
  name: 'AuiMenuPop',
  props: {
    open: { type: Boolean, default: false },
    origin: { type: String, default: 'top left' },
    panelClass: { type: [String, Array, Object], default: '' },
    panelStyle: { type: Object, default: () => ({}) },
    slideX: { type: Number, default: 0 },
    stopClick: { type: Boolean, default: false },
    stopPointerdown: { type: Boolean, default: false },
  },
  setup(props, { slots }) {
    return () =>
      h(Transition, { name: 'aui-menu-pop' }, {
        default: () =>
          props.open
            ? h('div', {
                key: 'aui-menu-pop',
                class: props.panelClass,
                style: {
                  transformOrigin: props.origin,
                  '--aui-slide-x': `${props.slideX || 0}px`,
                  ...props.panelStyle,
                },
                onClick: props.stopClick ? (e) => e.stopPropagation() : undefined,
                onPointerdown: props.stopPointerdown ? (e) => e.stopPropagation() : undefined,
              }, slots.default?.())
            : null,
      })
  },
})

/**
 * Popover / floating HUD card: springs in on --aui-spring-pop.
 */
export const AuiPopover = defineComponent({
  name: 'AuiPopover',
  props: {
    open: { type: Boolean, default: false },
    origin: { type: String, default: 'top left' },
    kind: { type: String, default: 'popover' },
    popClass: { type: [String, Array, Object], default: '' },
    popStyle: { type: Object, default: () => ({}) },
  },
  setup(props, { slots }) {
    return () =>
      h(Transition, { name: 'aui-pop' }, {
        default: () =>
          props.open
            ? h('div', {
                key: 'aui-popover',
                class: props.popClass,
                style: {
                  transformOrigin: props.origin,
                  ...props.popStyle,
                },
              }, slots.default?.())
            : null,
      })
  },
})

/**
 * Edge sheet / floating dock panel.
 */
export const AuiSheet = defineComponent({
  name: 'AuiSheet',
  props: {
    open: { type: Boolean, default: false },
    side: { type: String, default: 'right' },
    floating: { type: Boolean, default: false },
    sheetClass: { type: [String, Array, Object], default: '' },
    sheetStyle: { type: Object, default: null },
  },
  setup(props, { slots }) {
    return () => {
      const name = props.floating ? 'aui-pop' : `aui-sheet-${props.side || 'right'}`
      return h(Transition, { name }, {
        default: () =>
          props.open
            ? h('div', {
                key: 'aui-sheet',
                class: props.sheetClass,
                style: props.sheetStyle || undefined,
              }, slots.default?.())
            : null,
      })
    }
  },
})

/**
 * Disclosure / accordion panel: smooth height 0 <-> scrollHeight + subtle blur.
 */
export const AuiDisclosure = defineComponent({
  name: 'AuiDisclosure',
  props: {
    open: { type: Boolean, default: false },
    bodyClass: { type: [String, Array, Object], default: '' },
    initialAnim: { type: Boolean, default: false },
  },
  setup(props, { slots }) {
    const reduce = useShouldReduceMotion()
    let pendingTimer = 0
    const clearPending = () => { if (pendingTimer) { clearTimeout(pendingTimer); pendingTimer = 0 } }
    const durMs = () => Math.max(80, Math.round(motionTransition.disclosure.duration * currentTempo.value))
    const onBeforeEnter = (el) => {
      clearPending()
      el.style.overflow = 'hidden'
      el.style.opacity = '0'
      if (!reduce.value) {
        el.style.filter = 'blur(2px)'
        el.style.height = '0px'
      }
    }
    const onEnter = (el, done) => {
      clearPending()
      const ms = durMs()
      const hPx = el.scrollHeight
      el.style.transition = reduce.value
        ? `opacity ${ms}ms ${ease.out}`
        : `height ${ms}ms ${ease.soft}, opacity ${ms}ms ${ease.soft}, filter ${ms}ms ${ease.soft}`
      void el.offsetHeight
      if (!reduce.value) {
        el.style.height = `${hPx}px`
        el.style.filter = 'blur(0px)'
      }
      el.style.opacity = '1'
      pendingTimer = setTimeout(() => {
        pendingTimer = 0
        el.style.height = ''
        el.style.overflow = ''
        el.style.transition = ''
        el.style.filter = ''
        done()
      }, ms + 20)
    }
    const onBeforeLeave = (el) => {
      clearPending()
      el.style.overflow = 'hidden'
      if (!reduce.value) el.style.height = `${el.scrollHeight}px`
      el.style.opacity = '1'
    }
    const onLeave = (el, done) => {
      clearPending()
      const ms = Math.max(80, Math.round(motionTransition.disclosure.duration * 0.85 * currentTempo.value))
      el.style.transition = reduce.value
        ? `opacity ${ms}ms ${ease.out}`
        : `height ${ms}ms ${ease.soft}, opacity ${ms}ms ${ease.soft}, filter ${ms}ms ${ease.soft}`
      void el.offsetHeight
      if (!reduce.value) {
        el.style.height = '0px'
        el.style.filter = 'blur(2px)'
      }
      el.style.opacity = '0'
      pendingTimer = setTimeout(() => {
        pendingTimer = 0
        done()
      }, ms + 20)
    }
    onBeforeUnmount(clearPending)
    return () =>
      h(Transition, {
        appear: props.initialAnim,
        css: false,
        onBeforeEnter,
        onEnter,
        onBeforeLeave,
        onLeave,
      }, {
        default: () =>
          props.open
            ? h('div', { key: 'aui-disclosure' }, [
                props.bodyClass
                  ? h('div', { class: props.bodyClass }, slots.default?.())
                  : slots.default?.(),
              ])
            : null,
      })
  },
})

/**
 * Backdrop overlay: animates backgroundColor and backdropFilter directly.
 */
export const AuiBackdrop = defineComponent({
  name: 'AuiBackdrop',
  props: {
    open: { type: Boolean, default: false },
    backdropClass: { type: [String, Array, Object], default: 'fg-max-backdrop' },
  },
  emits: ['click'],
  setup(props, { emit }) {
    return () =>
      h(Transition, { name: 'aui-backdrop' }, {
        default: () =>
          props.open
            ? h('div', {
                key: 'aui-backdrop',
                class: props.backdropClass,
                onClick: (e) => emit('click', e),
              })
            : null,
      })
  },
})

/**
 * Icon swapper: bridges two icons in place through blur & scale (optional spin).
 */
export const AuiIconSwap = defineComponent({
  name: 'AuiIconSwap',
  props: {
    iconKey: { type: String, required: true },
    html: { type: String, default: '' },
    spin: { type: Boolean, default: true },
  },
  setup(props, { slots }) {
    return () =>
      h('span', { class: 'aui-icon-swap' }, [
        h(Transition, { name: props.spin ? 'aui-ico-spin' : 'aui-ico-swap', mode: 'out-in' }, {
          default: () =>
            h('span', {
              key: props.iconKey,
              class: 'aui-icon-swap-item',
              innerHTML: props.html || undefined,
            }, props.html ? undefined : slots.default?.()),
        }),
      ])
  },
})

/**
 * Step flow transition: slides horizontally through subtle blur.
 */
export const AuiStepSwap = defineComponent({
  name: 'AuiStepSwap',
  props: {
    stepKey: { type: [String, Number], required: true },
    direction: { type: Number, default: 1 },
  },
  setup(props, { slots }) {
    return () =>
      h(Transition, {
        name: props.direction >= 0 ? 'aui-step-next' : 'aui-step-prev',
        mode: 'out-in',
      }, {
        default: () => h('div', { key: String(props.stepKey) }, slots.default?.()),
      })
  },
})

/**
 * Lightweight zero-dep rAF numeric formatter (replaces SlidingNumber).
 */
function formatNumberStr(n, decimalPlaces, thousandSeparator) {
  const fixed = Number(n).toFixed(Math.max(0, decimalPlaces || 0))
  if (!thousandSeparator) return fixed
  const [intPart, decPart] = fixed.split('.')
  const withSep = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, thousandSeparator)
  return decPart !== undefined ? `${withSep}.${decPart}` : withSep
}

export const SlidingNumber = defineComponent({
  name: 'SlidingNumber',
  props: {
    number: { type: Number, default: 0 },
    decimalPlaces: { type: Number, default: 0 },
    thousandSeparator: { type: String, default: '' },
    initiallyStable: { type: Boolean, default: true },
  },
  setup(props) {
    const reduce = useShouldReduceMotion()
    const elRef = ref(null)
    const shown = ref(Number.isFinite(props.number) ? props.number : 0)
    let rafId = 0
    watch(() => props.number, (next, prev) => {
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0 }
      if (!Number.isFinite(next)) return
      const startVal = Number.isFinite(prev) ? prev : next
      if (reduce.value || Math.abs(next - startVal) < 1e-9 || (typeof window === 'undefined')) {
        shown.value = next
        if (elRef.value) elRef.value.textContent = formatNumberStr(next, props.decimalPlaces, props.thousandSeparator)
        return
      }
      const startTs = performance.now()
      const dur = Math.max(120, Math.round(280 * currentTempo.value))
      const tick = (now) => {
        const p = Math.min(1, (now - startTs) / dur)
        const eased = 1 - Math.pow(1 - p, 3)
        const val = startVal + (next - startVal) * eased
        if (elRef.value) {
          elRef.value.textContent = formatNumberStr(val, props.decimalPlaces, props.thousandSeparator)
        }
        if (p < 1) {
          rafId = requestAnimationFrame(tick)
        } else {
          shown.value = next
          rafId = 0
        }
      }
      rafId = requestAnimationFrame(tick)
    })
    onBeforeUnmount(() => { if (rafId) cancelAnimationFrame(rafId) })
    return () => h('span', { ref: elRef, class: 'aui-sliding-num' }, formatNumberStr(shown.value, props.decimalPlaces, props.thousandSeparator))
  },
})

/**
 * Safe numeric wrapper for financial KPIs & backtest metrics.
 */
export const AuiMetricNumber = defineComponent({
  name: 'AuiMetricNumber',
  props: {
    value: { type: [Number, String], default: null },
    decimals: { type: Number, default: 2 },
    signed: { type: Boolean, default: false },
    suffix: { type: String, default: '' },
    prefix: { type: String, default: '' },
    fallback: { type: String, default: '--' },
    thousandSeparator: { type: String, default: '' },
  },
  setup(props) {
    const num = computed(() => {
      if (props.value === null || props.value === undefined || props.value === '') return NaN
      const n = Number(props.value)
      return Number.isFinite(n) ? n : NaN
    })
    return () => {
      if (!Number.isFinite(num.value)) {
        return h('span', { class: 'aui-metric-num' }, props.fallback)
      }
      const absVal = Math.abs(num.value)
      const signStr = num.value < 0 ? '-' : (props.signed && num.value > 0 ? '+' : '')
      return h('span', { class: 'aui-metric-num' }, [
        props.prefix || null,
        signStr || null,
        h(SlidingNumber, {
          number: absVal,
          decimalPlaces: props.decimals,
          thousandSeparator: props.thousandSeparator || '',
          initiallyStable: true,
        }),
        props.suffix || null,
      ])
    }
  },
})
