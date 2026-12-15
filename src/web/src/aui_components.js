import {
  Teleport,
  Transition,
  TransitionGroup,
  cloneVNode,
  computed,
  defineComponent,
  h,
  inject,
  nextTick,
  onBeforeUnmount,
  onMounted,
  provide,
  reactive,
  ref,
  watch,
} from 'vue'
import { AuiUndoToaster, pushUndoToast } from './undo_toast.js'
import { L, i18nStore, translateTextToEn } from './i18n.js'

export { AuiUndoToaster, pushUndoToast }

const CLOSE_SVG =
  '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 4l8 8M12 4l-8 8"/></svg>'
const COPY_SVG =
  '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="5.5" y="5.5" width="8" height="8" rx="1.6"/><path d="M3.5 10.5H3a1.5 1.5 0 0 1-1.5-1.5V3A1.5 1.5 0 0 1 3 1.5h6A1.5 1.5 0 0 1 10.5 3v.5"/></svg>'
const CHECK_SVG =
  '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.2 8.5l3.2 3.2L13 5"/></svg>'

function isFloatingPortalTarget(target) {
  if (!target || typeof target.closest !== 'function') return false
  return Boolean(
    target.closest(
      '.ant-select-dropdown, .ant-picker-dropdown, .ant-dropdown, .ant-cascader-dropdown, .ant-popover, .ant-tooltip, .ant-modal-root, .ant-modal-wrap, .sp-popover, .aui-dropdown-content',
    ),
  )
}

function normWidth(w, fallback = '520px') {
  if (w === undefined || w === null || w === '') return fallback
  return typeof w === 'number' ? `${w}px` : String(w)
}

function findFirstElementVNode(vnodes) {
  if (!Array.isArray(vnodes)) return null
  for (const vn of vnodes) {
    if (!vn) continue
    if (typeof vn.type === 'string' || (typeof vn.type === 'object' && vn.type !== null)) {
      return vn
    }
    if (Array.isArray(vn.children)) {
      const inner = findFirstElementVNode(vn.children)
      if (inner) return inner
    }
  }
  return null
}

// ---------------------------------------------------------------------------
// 1. Unified Zero-Dependency Gliding Dark-Capsule Tooltip Engine
//    Faithfully reproduces Animate UI Tooltip feel (zero external libs):
//    - 420ms cold hover intent delay (never flashes when cursor passes over)
//    - 300ms warm-group window (instant glide across adjacent toolbar buttons)
//    - Outer shell glides on --aui-spring-selection; inner capsule pops from
//      scale(0.72) + blur(2px) on --aui-spring-pop anchored at the arrow tip
//    - Subtle directional blur-swap on text when gliding to a sibling trigger
// ---------------------------------------------------------------------------
const NATIVE_TIP_SELECTOR = [
  '[data-aui-tip]',
  'button[title]',
  'a[title]',
].join(',')

const SKIP_TIP_SELECTOR = '.hist-item, .inbox-item, .ws-tab, .mk-subtab, .ft-wire-row, .nwd-cluster-item, .att-tab'

const OPEN_DELAY_MS = 420
const CLOSE_GRACE_MS = 150
const WARM_WINDOW_MS = 300

let _tipInstalled = false
let _tipShellEl = null
let _tipInnerEl = null
let _tipLabelEl = null
let _tipArrowEl = null
let _tipAnchor = null
let _tipVisible = false
let _tipStashedEls = []
let _tipLastCenterX = 0
let _tipLastCenterY = 0
let _tipOpenTimer = 0
let _tipHideTimer = 0
let _tipSwapTimer = 0
let _tipWarmUntil = 0

function _ensureTipDom() {
  if (_tipShellEl || typeof document === 'undefined') return _tipShellEl
  const shell = document.createElement('div')
  shell.className = 'aui-g-tip'
  shell.setAttribute('role', 'tooltip')
  shell.setAttribute('aria-hidden', 'true')
  shell.setAttribute('data-i18n-skip', '1')

  const inner = document.createElement('div')
  inner.className = 'aui-tooltip-content aui-g-tip-inner'

  const lbl = document.createElement('span')
  lbl.className = 'aui-g-tip-text'

  const arrow = document.createElement('span')
  arrow.className = 'aui-g-tip-arrow'

  inner.appendChild(lbl)
  inner.appendChild(arrow)
  shell.appendChild(inner)
  document.body.appendChild(shell)

  _tipShellEl = shell
  _tipInnerEl = inner
  _tipLabelEl = lbl
  _tipArrowEl = arrow
  return shell
}

function _restoreAllStashedTitles() {
  if (!_tipStashedEls.length) return
  for (let i = 0; i < _tipStashedEls.length; i++) {
    const el = _tipStashedEls[i]
    if (!el || !el.hasAttribute) continue
    if (el.hasAttribute('data-aui-stashed-title')) {
      const orig = el.getAttribute('data-aui-stashed-title') || ''
      el.removeAttribute('data-aui-stashed-title')
      if (orig && !el.getAttribute('title')) {
        el.setAttribute('title', orig)
      }
    }
  }
  _tipStashedEls = []
}

function _stashNativeTitles(anchor, startNode) {
  _restoreAllStashedTitles()
  const seen = new Set()
  const collectFrom = (node) => {
    let cur = node
    while (cur && cur.nodeType === 1 && cur !== document.body && cur !== document.documentElement) {
      if (!seen.has(cur)) {
        seen.add(cur)
        if (cur.hasAttribute('title')) {
          const rawTitle = cur.getAttribute('title') || ''
          if (rawTitle.trim()) {
            cur.setAttribute('data-aui-stashed-title', rawTitle)
            cur.removeAttribute('title')
            _tipStashedEls.push(cur)
          }
        }
      }
      cur = cur.parentElement
    }
  }
  if (startNode && startNode.nodeType === 1) collectFrom(startNode)
  collectFrom(anchor)
}

function _readAnchorText(el) {
  if (!el) return ''
  let txt = el.getAttribute('data-aui-tip')
  if (!txt) {
    txt = el.getAttribute('data-aui-stashed-title') || el.getAttribute('title') || ''
  }
  txt = String(txt || '').trim()
  if (!txt) return ''
  return i18nStore.lang === 'zh' ? txt : translateTextToEn(txt)
}

function _positionTip(anchor, glide) {
  const shell = _ensureTipDom()
  if (!shell || !anchor || !anchor.isConnected) return
  const txt = _readAnchorText(anchor)
  if (!txt) {
    _hideTipImmediate(false)
    return
  }

  const rect = anchor.getBoundingClientRect()
  if (rect.width === 0 && rect.height === 0) {
    _hideTipImmediate(false)
    return
  }

  const prevTxt = _tipLabelEl.textContent
  const cx = rect.left + rect.width / 2
  const cy = rect.top + rect.height / 2

  if (glide && prevTxt && prevTxt !== txt) {
    const dirX = Math.abs(cx - _tipLastCenterX) >= Math.abs(cy - _tipLastCenterY)
      ? (cx >= _tipLastCenterX ? 5 : -5)
      : 0
    const dirY = dirX === 0 ? (cy >= _tipLastCenterY ? 4 : -4) : 0
    _tipLabelEl.style.setProperty('--tip-swap-x', `${dirX}px`)
    _tipLabelEl.style.setProperty('--tip-swap-y', `${dirY}px`)
    _tipLabelEl.classList.remove('is-swapping')
    _tipLabelEl.textContent = txt
    void _tipLabelEl.offsetWidth
    _tipLabelEl.classList.add('is-swapping')
    clearTimeout(_tipSwapTimer)
    _tipSwapTimer = setTimeout(() => _tipLabelEl && _tipLabelEl.classList.remove('is-swapping'), 180)
  } else {
    _tipLabelEl.textContent = txt
  }

  const prefSide = anchor.getAttribute('data-aui-side') || 'top'
  const offset = Number(anchor.getAttribute('data-aui-offset')) || 8
  const vw = window.innerWidth
  const vh = window.innerHeight
  const pad = 8

  const tw = _tipInnerEl.offsetWidth || 80
  const th = _tipInnerEl.offsetHeight || 28

  let side = prefSide
  if (side === 'top' && rect.top - th - offset < pad && rect.bottom + th + offset < vh - pad) {
    side = 'bottom'
  } else if (side === 'bottom' && rect.bottom + th + offset > vh - pad && rect.top - th - offset > pad) {
    side = 'top'
  } else if (side === 'left' && rect.left - tw - offset < pad) {
    side = 'right'
  } else if (side === 'right' && rect.right + tw + offset > vw - pad) {
    side = 'left'
  }

  let x = 0
  let y = 0
  if (side === 'top') {
    x = cx - tw / 2
    y = rect.top - th - offset
  } else if (side === 'bottom') {
    x = cx - tw / 2
    y = rect.bottom + offset
  } else if (side === 'left') {
    x = rect.left - tw - offset
    y = cy - th / 2
  } else {
    x = rect.right + offset
    y = cy - th / 2
  }

  const clampedX = Math.max(pad, Math.min(vw - tw - pad, x))
  const clampedY = Math.max(pad, Math.min(vh - th - pad, y))

  shell.dataset.side = side
  if (side === 'top' || side === 'bottom') {
    const arrowLeft = Math.max(10, Math.min(tw - 10, cx - clampedX))
    _tipArrowEl.style.left = `${Math.round(arrowLeft)}px`
    _tipArrowEl.style.top = ''
    _tipInnerEl.style.transformOrigin = `${Math.round(arrowLeft)}px ${side === 'top' ? '100%' : '0%'}`
  } else {
    const arrowTop = Math.max(8, Math.min(th - 8, cy - clampedY))
    _tipArrowEl.style.top = `${Math.round(arrowTop)}px`
    _tipArrowEl.style.left = ''
    _tipInnerEl.style.transformOrigin = `${side === 'left' ? '100%' : '0%'} ${Math.round(arrowTop)}px`
  }

  if (!glide) {
    // Snap outer shell to position BEFORE opening so it pops out of the trigger, never flying in from (0,0)
    shell.classList.remove('is-gliding')
    shell.style.transform = `translate3d(${Math.round(clampedX)}px, ${Math.round(clampedY)}px, 0)`
    void shell.offsetWidth
    shell.classList.add('is-open')
  } else {
    shell.classList.add('is-gliding', 'is-open')
    shell.style.transform = `translate3d(${Math.round(clampedX)}px, ${Math.round(clampedY)}px, 0)`
  }

  shell.setAttribute('aria-hidden', 'false')
  _tipLastCenterX = cx
  _tipLastCenterY = cy
  _tipVisible = true
}

function _hideTipImmediate(markWarm = true) {
  clearTimeout(_tipOpenTimer)
  clearTimeout(_tipHideTimer)
  _tipOpenTimer = 0
  _tipHideTimer = 0
  if (_tipAnchor) {
    _restoreAllStashedTitles()
    _tipAnchor = null
  }
  if (_tipShellEl) {
    _tipShellEl.classList.remove('is-open', 'is-gliding')
    _tipShellEl.setAttribute('aria-hidden', 'true')
  }
  if (_tipVisible) {
    if (markWarm) _tipWarmUntil = performance.now() + WARM_WINDOW_MS
    _tipVisible = false
  }
}

function _scheduleShowTip(anchor, startNode) {
  clearTimeout(_tipHideTimer)
  _tipHideTimer = 0
  if (_tipAnchor === anchor && (_tipVisible || _tipOpenTimer)) {
    if (_tipVisible) _positionTip(anchor, false)
    return
  }
  _tipAnchor = anchor

  // Suppress native OS tooltip on the hovered node, anchor, and all ancestors (e.g. zoom bar wrappers)
  _stashNativeTitles(anchor, startNode)

  const alreadyOpen = _tipVisible
  const warm = alreadyOpen || performance.now() < _tipWarmUntil
  clearTimeout(_tipOpenTimer)
  if (warm) {
    _positionTip(anchor, alreadyOpen)
  } else {
    _tipOpenTimer = setTimeout(() => {
      _tipOpenTimer = 0
      if (_tipAnchor === anchor && anchor.isConnected) {
        _positionTip(anchor, false)
      }
    }, OPEN_DELAY_MS)
  }
}

function _scheduleHideTip() {
  clearTimeout(_tipOpenTimer)
  _tipOpenTimer = 0
  clearTimeout(_tipHideTimer)
  if (!_tipVisible) {
    if (_tipAnchor) {
      _restoreAllStashedTitles()
      _tipAnchor = null
    }
    return
  }
  _tipHideTimer = setTimeout(() => {
    _hideTipImmediate(true)
  }, CLOSE_GRACE_MS)
}

function _findTipAnchor(node) {
  if (!node || !node.closest) return null
  const el = node.closest(NATIVE_TIP_SELECTOR)
  if (!el) return null
  // Explicit <aui-tooltip> always opts in; native `title` skips text-truncation list rows
  if (!el.hasAttribute('data-aui-tip') && el.matches(SKIP_TIP_SELECTOR)) return null
  return el
}

export function installGlobalTooltip() {
  if (_tipInstalled || typeof document === 'undefined') return
  _tipInstalled = true

  const onPointerOver = (e) => {
    if (e.pointerType === 'touch') return
    const target = _findTipAnchor(e.target)
    if (!target) {
      if (_tipAnchor) _scheduleHideTip()
      return
    }
    const txt = _readAnchorText(target)
    if (!txt) {
      if (_tipAnchor) _scheduleHideTip()
      return
    }
    _scheduleShowTip(target, e.target)
  }

  const onPointerOut = (e) => {
    if (!_tipAnchor) return
    const rel = e.relatedTarget
    if (rel && _tipAnchor.contains(rel)) return
    const nextAnchor = _findTipAnchor(rel)
    if (nextAnchor && _readAnchorText(nextAnchor)) return
    _scheduleHideTip()
  }

  const dismissNow = () => _hideTipImmediate(false)
  document.addEventListener('pointerover', onPointerOver, true)
  document.addEventListener('pointerout', onPointerOut, true)
  document.addEventListener('pointerdown', dismissNow, true)
  document.addEventListener('scroll', dismissNow, true)
  document.addEventListener('wheel', dismissNow, { passive: true, capture: true })
  window.addEventListener('blur', dismissNow)
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') dismissNow()
  })
}

export const TooltipProvider = defineComponent({
  name: 'TooltipProvider',
  setup(_props, { slots }) {
    onMounted(() => installGlobalTooltip())
    return () => (slots.default ? slots.default() : null)
  },
})

export const AuiTooltip = defineComponent({
  name: 'AuiTooltip',
  props: {
    title: { type: [String, Number], default: '' },
    side: { type: String, default: 'top' },
    sideOffset: { type: Number, default: 8 },
    align: { type: String, default: 'center' },
  },
  setup(props, { slots }) {
    onMounted(() => installGlobalTooltip())
    return () => {
      const children = slots.default ? slots.default() : []
      const label = props.title !== undefined && props.title !== null ? String(props.title) : ''
      if (!label || !children || !children.length) return children
      const first = findFirstElementVNode(children)
      if (!first) return children
      const cloned = cloneVNode(first, {
        'data-aui-tip': label,
        'data-aui-side': props.side || 'top',
        'data-aui-offset': String(props.sideOffset || 8),
      })
      // Keep live text synced if anchor is currently hovered
      if (_tipAnchor && _tipVisible && _tipAnchor.getAttribute('data-aui-tip') !== label) {
        nextTick(() => {
          if (_tipAnchor && _tipVisible) _positionTip(_tipAnchor, false)
        })
      }
      return children.length === 1 ? cloned : children.map((c) => (c === first ? cloned : c))
    }
  },
})

// ---------------------------------------------------------------------------
// 2. 3x3 Diagonal Pulse Loader (Zero-dep replacement for MotionGrid)
// ---------------------------------------------------------------------------
const MATRIX_FRAMES = [
  [[0, 0]],
  [[0, 1], [1, 0]],
  [[0, 2], [1, 1], [2, 0]],
  [[1, 2], [2, 1]],
  [[2, 2]],
  [[1, 2], [2, 1]],
  [[0, 2], [1, 1], [2, 0]],
  [[0, 1], [1, 0]],
]
const MATRIX_FRAME_SETS = MATRIX_FRAMES.map((pts) => new Set(pts.map(([r, c]) => r * 3 + c)))

export const AuiMotionLoader = defineComponent({
  name: 'AuiMotionLoader',
  props: {
    size: { type: Number, default: 14 },
    duration: { type: Number, default: 135 },
  },
  setup(props) {
    const frameIdx = ref(0)
    let timer = 0
    onMounted(() => {
      const reduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) {
        frameIdx.value = 2
        return
      }
      timer = setInterval(() => {
        if (typeof document !== 'undefined' && document.hidden) return
        frameIdx.value = (frameIdx.value + 1) % MATRIX_FRAME_SETS.length
      }, Math.max(60, props.duration || 135))
    })
    onBeforeUnmount(() => { if (timer) clearInterval(timer) })
    return () => {
      const active = MATRIX_FRAME_SETS[frameIdx.value]
      const cells = []
      for (let i = 0; i < 9; i++) {
        cells.push(h('span', { key: i, class: active.has(i) ? 'aui-mg-cell on' : 'aui-mg-cell' }))
      }
      return h('span', {
        class: 'aui-motion-loader',
        style: { width: `${props.size}px`, height: `${props.size}px` },
        'aria-hidden': 'true',
        'data-aui-tip': L('Generating', '生成中'),
      }, cells)
    }
  },
})

// ---------------------------------------------------------------------------
// 3. Particle Star Button & Copy Button (Pure CSS burst + blur-swap)
// ---------------------------------------------------------------------------
export const AuiStarButton = defineComponent({
  name: 'AuiStarButton',
  props: {
    active: { type: Boolean, default: false },
    title: { type: String, default: '' },
    btnClass: { type: [String, Array, Object], default: '' },
    particleSize: { type: Number, default: 4 },
  },
  emits: ['click'],
  setup(props, { emit, slots }) {
    const burst = ref(false)
    let timer = 0
    watch(() => props.active, (val, old) => {
      if (val && !old) {
        burst.value = true
        clearTimeout(timer)
        timer = setTimeout(() => { burst.value = false }, 520)
      }
    })
    onBeforeUnmount(() => clearTimeout(timer))
    return () =>
      h('button', {
        type: 'button',
        class: ['aui-star-btn', props.btnClass, { on: props.active, 'is-burst': burst.value }],
        'data-aui-tip': props.title || undefined,
        'aria-label': props.title || undefined,
        'aria-pressed': props.active,
        onClick: (e) => {
          e.stopPropagation()
          emit('click', e)
        },
      }, [
        slots.default ? slots.default() : null,
        burst.value
          ? h('span', { class: 'aui-star-burst', 'aria-hidden': 'true' },
              Array.from({ length: 6 }, (_, i) => h('i', { key: i, style: { '--p-idx': i } })))
          : null,
      ])
  },
})

export const AuiCopyButton = defineComponent({
  name: 'AuiCopyButton',
  props: {
    content: { type: String, required: true },
    delay: { type: Number, default: 2000 },
    title: { type: String, default: '复制' },
    btnClass: { type: [String, Array, Object], default: 'aui-copy-btn' },
  },
  setup(props) {
    const copied = ref(false)
    let timer = 0
    const onCopy = async (e) => {
      e.stopPropagation()
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(props.content || '')
        } else {
          const ta = document.createElement('textarea')
          ta.value = props.content || ''
          ta.style.position = 'fixed'
          ta.style.opacity = '0'
          document.body.appendChild(ta)
          ta.select()
          document.execCommand('copy')
          document.body.removeChild(ta)
        }
        copied.value = true
        clearTimeout(timer)
        timer = setTimeout(() => { copied.value = false }, Math.max(800, props.delay || 2000))
      } catch (_e) {}
    }
    onBeforeUnmount(() => clearTimeout(timer))
    return () =>
      h('button', {
        type: 'button',
        class: [props.btnClass, { 'is-copied': copied.value }],
        'data-aui-tip': copied.value ? L('Copied', '已复制') : props.title,
        'aria-label': props.title,
        onClick: onCopy,
      }, [
        h(Transition, { name: 'aui-ico-swap', mode: 'out-in' }, {
          default: () =>
            copied.value
              ? h('span', { key: 'ok', class: 'aui-copy-ico copied', innerHTML: CHECK_SVG })
              : h('span', { key: 'cp', class: 'aui-copy-ico', innerHTML: COPY_SVG }),
        }),
      ])
  },
})

// ---------------------------------------------------------------------------
// 4. Native AuiDialog (3D Tilt Entrance + Blurred Overlay + Esc/Outside Guard)
// ---------------------------------------------------------------------------
const _openDialogs = []

export const AuiDialog = defineComponent({
  name: 'AuiDialog',
  props: {
    open: { type: Boolean, default: false },
    title: { type: String, default: '' },
    width: { type: [Number, String], default: 520 },
    okText: { type: String, default: '确定' },
    cancelText: { type: String, default: '取消' },
    confirmLoading: { type: Boolean, default: false },
    okButtonProps: { type: Object, default: () => ({}) },
    footer: { type: [Object, Boolean, String], default: undefined },
    wrapClassName: { type: String, default: '' },
    maskClosable: { type: Boolean, default: true },
  },
  emits: ['update:open', 'ok', 'cancel'],
  setup(props, { emit, slots }) {
    const token = Symbol('dialog')
    const close = () => {
      emit('cancel')
      emit('update:open', false)
    }
    const onKeyDown = (e) => {
      if (e.key !== 'Escape' || !props.open) return
      if (_openDialogs[_openDialogs.length - 1] !== token) return
      e.stopPropagation()
      close()
    }
    watch(() => props.open, (val) => {
      const idx = _openDialogs.indexOf(token)
      if (val && idx < 0) _openDialogs.push(token)
      else if (!val && idx >= 0) _openDialogs.splice(idx, 1)
    }, { immediate: true })
    onMounted(() => window.addEventListener('keydown', onKeyDown))
    onBeforeUnmount(() => {
      window.removeEventListener('keydown', onKeyDown)
      const idx = _openDialogs.indexOf(token)
      if (idx >= 0) _openDialogs.splice(idx, 1)
    })

    return () =>
      h(Teleport, { to: 'body' }, [
        h(Transition, { name: 'aui-overlay-fade' }, {
          default: () =>
            props.open
              ? h('div', {
                  class: 'aui-dialog-overlay',
                  onClick: (e) => {
                    if (props.maskClosable && !isFloatingPortalTarget(e.target)) close()
                  },
                })
              : null,
        }),
        h(Transition, { name: 'aui-dialog-tilt' }, {
          default: () =>
            props.open
              ? h('div', {
                  role: 'dialog',
                  'aria-modal': 'true',
                  class: ['aui-dialog-content', props.wrapClassName],
                  style: { width: normWidth(props.width, '520px') },
                  onClick: (e) => e.stopPropagation(),
                }, [
                  h('div', { class: 'aui-dialog-header' }, [
                    h('h2', { class: 'aui-dialog-title' }, props.title),
                    h('button', {
                      type: 'button',
                      class: 'aui-dialog-close',
                      'aria-label': L('Close', '关闭'),
                      onClick: close,
                    }, [h('span', { innerHTML: CLOSE_SVG })]),
                  ]),
                  h('div', { class: 'aui-dialog-body' }, slots.default?.()),
                  props.footer === null
                    ? null
                    : h('div', { class: 'aui-dialog-footer' },
                        slots.footer
                          ? slots.footer()
                          : [
                              h('button', {
                                type: 'button',
                                class: 'ant-btn ant-btn-default',
                                onClick: close,
                              }, [h('span', null, props.cancelText)]),
                              h('button', {
                                type: 'button',
                                class: [
                                  'ant-btn ant-btn-primary',
                                  props.confirmLoading ? 'ant-btn-loading' : '',
                                ],
                                disabled: props.confirmLoading || Boolean(props.okButtonProps?.disabled),
                                onClick: () => emit('ok'),
                              }, [
                                props.confirmLoading
                                  ? h('span', { class: 'aui-btn-spinner', 'aria-hidden': 'true' })
                                  : null,
                                h('span', null, props.okText),
                              ]),
                            ]),
                ])
              : null,
        }),
      ])
  },
})

// ---------------------------------------------------------------------------
// 5. Native AuiDrawer (Swipe-to-dismiss handle + Edge Slide + Esc Guard)
// ---------------------------------------------------------------------------
export const AuiDrawer = defineComponent({
  name: 'AuiDrawer',
  inheritAttrs: false,
  props: {
    open: { type: Boolean, default: false },
    title: { type: String, default: '' },
    width: { type: [Number, String], default: 420 },
    placement: { type: String, default: 'right' },
    bodyStyle: { type: Object, default: () => ({}) },
  },
  emits: ['update:open', 'close'],
  setup(props, { emit, slots, attrs }) {
    const token = Symbol('drawer')
    const dragOffset = ref(0)
    const dragging = ref(false)
    let startX = 0
    let startTs = 0

    const close = () => {
      dragOffset.value = 0
      dragging.value = false
      emit('update:open', false)
      emit('close')
    }
    const onKeyDown = (e) => {
      if (e.key !== 'Escape' || !props.open) return
      if (_openDialogs[_openDialogs.length - 1] !== token) return
      e.stopPropagation()
      close()
    }
    watch(() => props.open, (val) => {
      const idx = _openDialogs.indexOf(token)
      if (val && idx < 0) _openDialogs.push(token)
      else if (!val && idx >= 0) _openDialogs.splice(idx, 1)
      if (!val) { dragOffset.value = 0; dragging.value = false }
    }, { immediate: true })
    onMounted(() => window.addEventListener('keydown', onKeyDown))
    onBeforeUnmount(() => {
      window.removeEventListener('keydown', onKeyDown)
      const idx = _openDialogs.indexOf(token)
      if (idx >= 0) _openDialogs.splice(idx, 1)
    })

    const onHandlePointerDown = (e) => {
      if (props.placement !== 'right' && props.placement !== 'left') return
      dragging.value = true
      startX = e.clientX
      startTs = performance.now()
      const onMove = (ev) => {
        const dx = ev.clientX - startX
        dragOffset.value = props.placement === 'right' ? Math.max(0, dx) : Math.min(0, dx)
      }
      const onUp = () => {
        window.removeEventListener('pointermove', onMove)
        window.removeEventListener('pointerup', onUp)
        const dist = Math.abs(dragOffset.value)
        const dt = Math.max(1, performance.now() - startTs)
        dragging.value = false
        if (dist > 76 || (dist > 28 && dist / dt > 0.45)) {
          close()
        } else {
          dragOffset.value = 0
        }
      }
      window.addEventListener('pointermove', onMove)
      window.addEventListener('pointerup', onUp)
    }

    return () => {
      const isSide = props.placement === 'left' || props.placement === 'right'
      const styleObj = {
        ...(isSide ? { width: normWidth(props.width, '420px'), maxWidth: '96vw' } : {}),
        ...(dragOffset.value
          ? { transform: `translate3d(${dragOffset.value}px, 0, 0)`, transition: dragging.value ? 'none' : undefined }
          : {}),
      }
      return h(Teleport, { to: 'body' }, [
        h(Transition, { name: 'aui-overlay-fade' }, {
          default: () =>
            props.open
              ? h('div', {
                  class: 'aui-drawer-overlay',
                  onClick: (e) => {
                    if (!isFloatingPortalTarget(e.target)) close()
                  },
                })
              : null,
        }),
        h(Transition, { name: `aui-sheet-${props.placement || 'right'}` }, {
          default: () =>
            props.open
              ? h('div', {
                  role: 'dialog',
                  'aria-modal': 'true',
                  class: ['aui-drawer-content', `aui-drawer-${props.placement}`, attrs.class],
                  style: styleObj,
                  onClick: (e) => e.stopPropagation(),
                }, [
                  h('div', {
                    class: 'aui-drawer-handle',
                    'aria-hidden': 'true',
                    onPointerdown: onHandlePointerDown,
                  }),
                  h('div', { class: 'aui-drawer-header' }, [
                    h('div', { class: 'aui-drawer-head-left' }, [
                      h('button', {
                        type: 'button',
                        class: 'aui-dialog-close',
                        'aria-label': L('Close', '关闭'),
                        onClick: close,
                      }, [h('span', { innerHTML: CLOSE_SVG })]),
                      h('h2', { class: 'aui-drawer-title', title: props.title }, props.title),
                    ]),
                    slots.extra ? h('div', { class: 'aui-drawer-extra' }, slots.extra()) : null,
                  ]),
                  h('div', { class: 'aui-drawer-body', style: props.bodyStyle }, slots.default?.()),
                ])
              : null,
        }),
      ])
    }
  },
})

// ---------------------------------------------------------------------------
// 6. Native AuiSwitch (Spring thumb glide + subtle press stretch)
// ---------------------------------------------------------------------------
export const AuiSwitch = defineComponent({
  name: 'AuiSwitch',
  props: {
    checked: { type: Boolean, default: false },
    size: { type: String, default: 'default' },
    disabled: { type: Boolean, default: false },
    ariaLabel: { type: String, default: '' },
  },
  emits: ['update:checked', 'change'],
  setup(props, { emit }) {
    const toggle = (e) => {
      e.stopPropagation()
      if (props.disabled) return
      const next = !props.checked
      emit('update:checked', next)
      emit('change', next)
    }
    return () =>
      h('button', {
        type: 'button',
        role: 'switch',
        'aria-checked': String(Boolean(props.checked)),
        'aria-label': props.ariaLabel || undefined,
        'data-state': props.checked ? 'checked' : 'unchecked',
        disabled: props.disabled,
        class: ['aui-switch', props.size === 'small' ? 'is-sm' : props.size === 'xs' ? 'is-xs' : ''],
        onClick: toggle,
      }, [
        h('span', { class: 'aui-switch-thumb' }),
      ])
  },
})

// ---------------------------------------------------------------------------
// 7. Native AuiDropdown (Positioned Floating Menu + Keyboard Navigation)
// ---------------------------------------------------------------------------
export const AuiDropdown = defineComponent({
  name: 'AuiDropdown',
  props: {
    items: { type: Array, default: () => [] },
    align: { type: String, default: 'end' },
    side: { type: String, default: 'bottom' },
    sideOffset: { type: Number, default: 6 },
  },
  emits: ['select'],
  setup(props, { emit, slots }) {
    const open = ref(false)
    const activeIdx = ref(-1)
    const triggerEl = ref(null)
    const menuEl = ref(null)
    const posStyle = ref({})

    const close = () => {
      open.value = false
      activeIdx.value = -1
    }

    const updatePosition = () => {
      const tr = triggerEl.value
      if (!tr) return
      const r = tr.getBoundingClientRect()
      const vw = window.innerWidth
      const vh = window.innerHeight
      const mw = (menuEl.value && menuEl.value.offsetWidth) || 156
      const mh = (menuEl.value && menuEl.value.offsetHeight) || 160
      let left = props.align === 'start' ? r.left : (props.align === 'center' ? r.left + r.width / 2 - mw / 2 : r.right - mw)
      left = Math.max(8, Math.min(vw - mw - 8, left))
      let top = props.side === 'top' ? r.top - mh - props.sideOffset : r.bottom + props.sideOffset
      if (top + mh > vh - 8 && r.top - mh - props.sideOffset > 8) {
        top = r.top - mh - props.sideOffset
      }
      top = Math.max(8, top)
      posStyle.value = {
        position: 'fixed',
        left: `${Math.round(left)}px`,
        top: `${Math.round(top)}px`,
        transformOrigin: `${props.align === 'start' ? 'left' : 'right'} ${props.side === 'top' ? 'bottom' : 'top'}`,
      }
    }

    const onToggle = (e) => {
      e.stopPropagation()
      triggerEl.value = e.currentTarget
      open.value = !open.value
      if (open.value) {
        nextTick(() => {
          updatePosition()
          requestAnimationFrame(updatePosition)
        })
      }
    }

    const onDocDown = (e) => {
      if (!open.value) return
      if (menuEl.value && menuEl.value.contains(e.target)) return
      if (triggerEl.value && triggerEl.value.contains(e.target)) return
      close()
    }
    const onKey = (e) => {
      if (!open.value) return
      if (e.key === 'Escape') { e.preventDefault(); close(); return }
      const selectable = props.items.map((it, idx) => ({ it, idx })).filter((x) => x.it.type !== 'divider' && !x.it.disabled)
      if (!selectable.length) return
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault()
        const curPos = selectable.findIndex((x) => x.idx === activeIdx.value)
        const nextPos = e.key === 'ArrowDown'
          ? (curPos + 1) % selectable.length
          : (curPos - 1 + selectable.length) % selectable.length
        activeIdx.value = selectable[nextPos].idx
      } else if (e.key === 'Enter' && activeIdx.value >= 0) {
        e.preventDefault()
        const it = props.items[activeIdx.value]
        if (it && it.type !== 'divider' && !it.disabled) {
          emit('select', { key: it.key, item: it })
          close()
        }
      }
    }

    function bindDropdownListeners(on) {
      if (on) {
        document.addEventListener('pointerdown', onDocDown, true)
        document.addEventListener('keydown', onKey)
        window.addEventListener('scroll', close, true)
        window.addEventListener('resize', close)
      } else {
        document.removeEventListener('pointerdown', onDocDown, true)
        document.removeEventListener('keydown', onKey)
        window.removeEventListener('scroll', close, true)
        window.removeEventListener('resize', close)
      }
    }
    watch(open, (val) => bindDropdownListeners(!!val))
    onBeforeUnmount(() => {
      bindDropdownListeners(false)
    })

    return () => {
      const children = slots.default ? slots.default() : []
      const first = findFirstElementVNode(children)
      const triggerVNode = first
        ? cloneVNode(first, {
            'aria-expanded': String(open.value),
            onClick: onToggle,
          })
        : h('span', { onClick: onToggle }, children)

      return [
        triggerVNode,
        h(Teleport, { to: 'body' }, [
          h(Transition, { name: 'aui-menu-pop' }, {
            default: () =>
              open.value
                ? h('div', {
                    ref: menuEl,
                    role: 'menu',
                    class: 'aui-dropdown-content',
                    style: posStyle.value,
                    onClick: (e) => e.stopPropagation(),
                  }, props.items.map((it, idx) =>
                    it.type === 'divider'
                      ? h('div', { key: 'sep-' + idx, class: 'aui-dd-sep' })
                      : h('div', {
                          key: it.key ?? idx,
                          role: 'menuitem',
                          'data-highlighted': activeIdx.value === idx ? '' : undefined,
                          class: [
                            'aui-dd-item',
                            it.danger ? 'is-danger' : '',
                            it.active ? 'is-active' : '',
                            it.disabled ? 'is-disabled' : '',
                          ],
                          onPointerenter: () => { if (!it.disabled) activeIdx.value = idx },
                          onPointerleave: () => { if (activeIdx.value === idx) activeIdx.value = -1 },
                          onClick: () => {
                            if (it.disabled) return
                            emit('select', { key: it.key, item: it })
                            close()
                          },
                        }, [it.label]),
                  ))
                : null,
          }),
        ]),
      ]
    }
  },
})

// ---------------------------------------------------------------------------
// 8. Native Top-Center Dynamic Status Capsule Toaster (`auiMessage` + `AuiToaster`)
// ---------------------------------------------------------------------------
const CAPSULE_ICONS = {
  success:
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5l3 3 6-6.5"/></svg>',
  error:
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 4.5l7 7M11.5 4.5l-7 7"/></svg>',
  warning:
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4.2v4.3"/><circle cx="8" cy="11.6" r="0.8" fill="currentColor" stroke="none"/></svg>',
  info:
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="4.6" r="0.8" fill="currentColor" stroke="none"/><path d="M8 7.2v4.6"/></svg>',
  loading:
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 2.5a5.5 5.5 0 1 1-4.8 2.8"/></svg>',
}

let _toastSeq = 0
const _toasts = ref([])

function _removeToast(id) {
  const idx = _toasts.value.findIndex((t) => t.id === id)
  if (idx >= 0) {
    const it = _toasts.value[idx]
    if (it && it._timer) clearTimeout(it._timer)
    const next = _toasts.value.slice()
    next.splice(idx, 1)
    _toasts.value = next
  }
}

export const auiToastManager = {
  toasts: _toasts,
  add(opts = {}) {
    const id = `aui-t-${++_toastSeq}`
    const dur = typeof opts.duration === 'number' ? opts.duration : 2300
    const rawDesc = String(opts.description || opts.title || '')
    const desc = i18nStore.lang === 'zh' ? rawDesc : translateTextToEn(rawDesc)
    const item = {
      id,
      status: opts.status || 'info',
      description: desc,
      duration: dur,
      _timer: 0,
    }
    if (dur > 0) {
      item._timer = setTimeout(() => _removeToast(id), dur)
    }
    const next = [..._toasts.value, item]
    while (next.length > 2) {
      const drop = next.shift()
      if (drop && drop._timer) clearTimeout(drop._timer)
    }
    _toasts.value = next
    return id
  },
  close(id) {
    if (id) _removeToast(id)
    else {
      for (const it of _toasts.value) { if (it._timer) clearTimeout(it._timer) }
      _toasts.value = []
    }
  },
}

function pushToast(status, content, duration) {
  const text = typeof content === 'string' ? content : content?.content || String(content || '')
  if (!text) return
  const defaultMs = status === 'error' ? 4000 : status === 'warning' ? 3000 : 2300
  return auiToastManager.add({
    description: text,
    status,
    duration: typeof duration === 'number' ? Math.round(duration * 1000) : defaultMs,
  })
}

export const auiMessage = {
  success: (content, duration) => pushToast('success', content, duration),
  error: (content, duration) => pushToast('error', content, duration),
  warning: (content, duration) => pushToast('warning', content, duration),
  info: (content, duration) => pushToast('info', content, duration),
  loading: (content, duration) => pushToast('loading', content, duration),
  open: (cfg) => pushToast(cfg?.type || 'info', cfg?.content || '', cfg?.duration),
  destroy: () => auiToastManager.close(),
}

export const AuiToaster = defineComponent({
  name: 'AuiToaster',
  setup() {
    return () =>
      h(Teleport, { to: 'body' }, [
        h(TransitionGroup, {
          name: 'aui-capsule',
          tag: 'div',
          class: 'aui-toast-viewport',
        }, {
          default: () =>
            _toasts.value.map((t, idx) => {
              const st = t.status || 'info'
              return h('div', {
                key: t.id,
                class: ['aui-toast-root', `is-${st}`],
                style: idx > 0 ? { top: `${idx * 42}px` } : undefined,
                onClick: () => _removeToast(t.id),
              }, [
                h('div', { class: 'aui-toast-content' }, [
                  h('span', {
                    class: ['aui-capsule-ico', `is-${st}`],
                    'aria-hidden': 'true',
                    innerHTML: CAPSULE_ICONS[st] || CAPSULE_ICONS.info,
                  }),
                  h('span', { class: 'aui-toast-desc' }, t.description || ''),
                  st === 'error'
                    ? h('button', {
                        type: 'button',
                        class: 'aui-toast-close',
                        'aria-label': L('Close', '关闭提示'),
                        onClick: (e) => { e.stopPropagation(); _removeToast(t.id) },
                      }, [h('span', { innerHTML: CLOSE_SVG })])
                    : null,
                ]),
              ])
            }),
        }),
      ])
  },
})

// ---------------------------------------------------------------------------
// 9. Native Gliding Highlight (Replaces @animate-ui/vue Highlight)
// ---------------------------------------------------------------------------
const HL_KEY = Symbol('aui-highlight')

export const Highlight = defineComponent({
  name: 'Highlight',
  inheritAttrs: false,
  props: {
    modelValue: { type: [String, Number], default: '' },
    mode: { type: String, default: 'parent' },
    containerClassName: { type: [String, Array, Object], default: '' },
    controlledItems: { type: Boolean, default: true },
    click: { type: Boolean, default: false },
  },
  emits: ['update:modelValue'],
  setup(props, { slots, attrs }) {
    const wrapRef = ref(null)
    const itemMap = new Map()
    const pillStyle = reactive({ opacity: 0, transform: 'translate3d(0,0,0)', width: '0px', height: '0px' })
    let ro = null

    const syncPill = () => {
      const wrap = wrapRef.value
      const el = itemMap.get(String(props.modelValue))
      if (!wrap || !el || !el.isConnected) {
        pillStyle.opacity = 0
        return
      }
      const wr = wrap.getBoundingClientRect()
      const er = el.getBoundingClientRect()
      if (!er.width || !er.height) {
        pillStyle.opacity = 0
        return
      }
      pillStyle.opacity = 1
      pillStyle.transform = `translate3d(${Math.round(er.left - wr.left)}px, ${Math.round(er.top - wr.top)}px, 0)`
      pillStyle.width = `${Math.round(er.width)}px`
      pillStyle.height = `${Math.round(er.height)}px`
    }

    provide(HL_KEY, {
      register(val, el) {
        const k = String(val)
        if (el) itemMap.set(k, el)
        else itemMap.delete(k)
        nextTick(syncPill)
      },
    })

    watch(() => props.modelValue, () => nextTick(syncPill))
    onMounted(() => {
      nextTick(syncPill)
      if (wrapRef.value && typeof ResizeObserver !== 'undefined') {
        ro = new ResizeObserver(syncPill)
        ro.observe(wrapRef.value)
      }
    })
    onBeforeUnmount(() => { if (ro) ro.disconnect() })

    return () =>
      h('div', {
        ref: wrapRef,
        class: ['aui-hl-container', props.containerClassName],
        role: attrs.role,
      }, [
        h('span', {
          class: ['aui-hl-indicator', attrs.class],
          style: {
            opacity: pillStyle.opacity,
            transform: pillStyle.transform,
            width: pillStyle.width,
            height: pillStyle.height,
          },
          'aria-hidden': 'true',
        }),
        slots.default?.(),
      ])
  },
})

export const HighlightItem = defineComponent({
  name: 'HighlightItem',
  props: {
    value: { type: [String, Number], required: true },
    asChild: { type: Boolean, default: false },
  },
  setup(props, { slots }) {
    const ctx = inject(HL_KEY, null)
    const bindRef = (el) => {
      if (ctx) ctx.register(props.value, el && el.$el ? el.$el : el)
    }
    onBeforeUnmount(() => { if (ctx) ctx.register(props.value, null) })
    return () => {
      const children = slots.default ? slots.default() : []
      if (props.asChild) {
        const first = findFirstElementVNode(children)
        if (first) {
          return cloneVNode(first, { ref: bindRef, 'data-slot': 'highlight-item' })
        }
      }
      return h('div', { ref: bindRef, 'data-slot': 'highlight-item' }, children)
    }
  },
})

// ---------------------------------------------------------------------------
// 10. Native PinnedList with FLIP Glide Animation (Inbox & Sidebar Sessions)
// ---------------------------------------------------------------------------
const PIN_LIST_KEY = Symbol('aui-pinned-list')
const PIN_ITEM_KEY = Symbol('aui-pinned-item')

export const PinnedList = defineComponent({
  name: 'PinnedList',
  emits: ['pinned-change'],
  setup(_props, { emit, slots }) {
    const rootRef = ref(null)
    const toggleItem = (id) => {
      const root = rootRef.value
      const before = new Map()
      if (root) {
        const rootRect = root.getBoundingClientRect()
        root.querySelectorAll('[data-aui-pin-id]').forEach((el) => {
          before.set(el.getAttribute('data-aui-pin-id'), el.getBoundingClientRect())
        })
        root.querySelectorAll('[data-aui-pin-label]').forEach((el) => {
          const r = el.getBoundingClientRect()
          el._auiPinLeaveRect = {
            top: r.top - rootRect.top + root.scrollTop,
            left: r.left - rootRect.left + root.scrollLeft,
            width: r.width,
          }
        })
      }
      emit('pinned-change', id)
      nextTick(() => {
        if (!root || !before.size) return
        const reduced =
          typeof window !== 'undefined' &&
          window.matchMedia &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches
        if (reduced) return
        root.querySelectorAll('[data-aui-pin-id]').forEach((el) => {
          const prev = before.get(el.getAttribute('data-aui-pin-id'))
          if (!prev) return
          const cur = el.getBoundingClientRect()
          const dy = prev.top - cur.top
          const dx = prev.left - cur.left
          if (Math.abs(dy) < 1 && Math.abs(dx) < 1) return
          if (el._auiFlipTimer) clearTimeout(el._auiFlipTimer)
          el.style.transition = 'none'
          el.style.position = 'relative'
          el.style.zIndex = '2'
          el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`
          void el.offsetHeight
          el.style.transition = 'transform var(--aui-spring-selection)'
          el.style.transform = ''
          el._auiFlipTimer = setTimeout(() => {
            el.style.transition = ''
            el.style.zIndex = ''
            el.style.position = ''
            el._auiFlipTimer = 0
          }, 520)
        })
      })
    }
    provide(PIN_LIST_KEY, { toggleItem, getRootEl: () => rootRef.value })
    return () => h('div', { ref: rootRef }, slots.default?.())
  },
})

export const PinnedListPinned = defineComponent({
  name: 'PinnedListPinned',
  setup(_p, { slots }) { return () => h('div', { class: 'aui-pinned-section' }, slots.default?.()) },
})
export const PinnedListUnpinned = defineComponent({
  name: 'PinnedListUnpinned',
  setup(_p, { slots }) { return () => h('div', { class: 'aui-pinned-section' }, slots.default?.()) },
})
export const PinnedListLabel = defineComponent({
  name: 'PinnedListLabel',
  inheritAttrs: false,
  props: {
    show: { type: Boolean, default: true },
  },
  setup(props, { slots, attrs }) {
    const listCtx = inject(PIN_LIST_KEY, null)
    const onBeforeLeave = (el) => {
      // popLayout: lift leaving label out of document flow immediately at its exact pre-change
      // coordinates so FLIP measures the true final positions of sibling rows with zero snap.
      const saved = el._auiPinLeaveRect
      let top = saved ? saved.top : el.offsetTop
      let left = saved ? saved.left : el.offsetLeft
      let width = saved ? saved.width : el.offsetWidth
      if (!saved && listCtx && listCtx.getRootEl) {
        const root = listCtx.getRootEl()
        if (root) {
          const rr = root.getBoundingClientRect()
          const er = el.getBoundingClientRect()
          top = er.top - rr.top + root.scrollTop
          left = er.left - rr.left + root.scrollLeft
          width = er.width
        }
      }
      el.style.position = 'absolute'
      el.style.top = `${top}px`
      el.style.left = `${left}px`
      el.style.width = `${width}px`
      el.style.pointerEvents = 'none'
      el.style.zIndex = '1'
      el._auiPinLeaveRect = null
    }
    const onAfterLeave = (el) => {
      el.style.position = ''
      el.style.top = ''
      el.style.left = ''
      el.style.width = ''
      el.style.pointerEvents = ''
      el.style.zIndex = ''
    }
    return () =>
      h(
        Transition,
        {
          name: 'aui-pin-lbl',
          onBeforeLeave,
          onAfterLeave,
        },
        () =>
          props.show
            ? h('div', { ...attrs, 'data-aui-pin-label': '1' }, slots.default?.())
            : null,
      )
  },
})
export const PinnedListItems = defineComponent({
  name: 'PinnedListItems',
  setup(_p, { slots }) { return () => h('div', null, slots.default?.()) },
})
export const PinnedListItem = defineComponent({
  name: 'PinnedListItem',
  props: {
    id: { type: [String, Number], required: true },
    customTrigger: { type: Boolean, default: false },
  },
  setup(props, { slots }) {
    provide(PIN_ITEM_KEY, computed(() => props.id))
    return () => h('div', { 'data-aui-pin-id': String(props.id) }, slots.default?.())
  },
})
export const PinnedListTrigger = defineComponent({
  name: 'PinnedListTrigger',
  props: { asChild: { type: Boolean, default: false } },
  setup(props, { slots }) {
    const listCtx = inject(PIN_LIST_KEY, null)
    const itemId = inject(PIN_ITEM_KEY, null)
    const onClick = (e) => {
      e.stopPropagation()
      if (listCtx && itemId) listCtx.toggleItem(itemId.value)
    }
    return () => {
      const children = slots.default ? slots.default() : []
      if (props.asChild) {
        const first = findFirstElementVNode(children)
        if (first) return cloneVNode(first, { onClick })
      }
      return h('span', { onClick }, children)
    }
  },
})

// ---------------------------------------------------------------------------
// 11. ScrollFade, ScrollProgress, ShimmeringText, MorphingText, CountingNumber
// ---------------------------------------------------------------------------
export const ScrollFade = defineComponent({
  name: 'ScrollFade',
  props: {
    asChild: { type: Boolean, default: false },
    size: { type: Number, default: 24 },
    blur: { type: Number, default: 0 },
    shrink: { type: Number, default: 0 },
  },
  setup(props, { slots }) {
    return () => (props.asChild ? slots.default?.() : h('div', null, slots.default?.()))
  },
})

const SP_KEY = Symbol('aui-scroll-progress')

export const ScrollProgressProvider = defineComponent({
  name: 'ScrollProgressProvider',
  setup(_props, { slots }) {
    const progress = ref(0)
    provide(SP_KEY, progress)
    return () => h('div', null, slots.default?.())
  },
})

export const ScrollProgress = defineComponent({
  name: 'ScrollProgress',
  setup() {
    const progress = inject(SP_KEY, ref(0))
    return () =>
      h('div', {
        style: {
          transformOrigin: 'left center',
          transform: `scaleX(${Math.max(0, Math.min(1, progress.value))})`,
          transition: 'transform 80ms linear',
        },
      })
  },
})

export const ScrollProgressContainer = defineComponent({
  name: 'ScrollProgressContainer',
  setup(_props, { slots }) {
    const progress = inject(SP_KEY, null)
    const onScroll = (e) => {
      if (!progress) return
      const el = e.currentTarget
      const max = el.scrollHeight - el.clientHeight
      progress.value = max > 0 ? el.scrollTop / max : 0
    }
    return () => h('div', { onScroll }, slots.default?.())
  },
})

export const ShimmeringText = defineComponent({
  name: 'ShimmeringText',
  props: {
    text: { type: String, default: '' },
    color: { type: String, default: '#9ca3af' },
    shimmeringColor: { type: String, default: 'var(--foreground)' },
    duration: { type: Number, default: 1.4 },
  },
  setup(props) {
    return () =>
      h('span', {
        class: 'aui-shimmer-text',
        style: {
          '--shimmer-base': props.color,
          '--shimmer-hi': props.shimmeringColor,
          '--shimmer-dur': `${props.duration || 1.4}s`,
        },
      }, props.text)
  },
})

export const MorphingText = defineComponent({
  name: 'MorphingText',
  props: { text: { type: String, default: '' } },
  setup(props) {
    return () =>
      h(Transition, { name: 'aui-ico-swap', mode: 'out-in' }, {
        default: () => h('span', { key: props.text }, props.text),
      })
  },
})

export const CountingNumber = defineComponent({
  name: 'CountingNumber',
  props: {
    number: { type: Number, default: 0 },
    initiallyStable: { type: Boolean, default: true },
  },
  setup(props) {
    const shown = ref(Math.round(Number(props.number) || 0))
    let rafId = 0
    watch(() => props.number, (next, prev) => {
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0 }
      const target = Math.round(Number(next) || 0)
      const start = Math.round(Number(prev) || 0)
      if (target === start || typeof window === 'undefined') { shown.value = target; return }
      const t0 = performance.now()
      const dur = 260
      const step = (now) => {
        const p = Math.min(1, (now - t0) / dur)
        shown.value = Math.round(start + (target - start) * (1 - Math.pow(1 - p, 3)))
        if (p < 1) rafId = requestAnimationFrame(step)
        else { shown.value = target; rafId = 0 }
      }
      rafId = requestAnimationFrame(step)
    })
    onBeforeUnmount(() => { if (rafId) cancelAnimationFrame(rafId) })
    return () => h('span', null, String(shown.value))
  },
})

export const ThemeToggler = defineComponent({
  name: 'ThemeToggler',
  setup(_p, { slots }) { return () => (slots.default ? slots.default() : null) },
})

// Lightweight passthroughs for any optional/unused primitive registrations
const Passthrough = (name, tag = 'div') => defineComponent({
  name,
  setup(_p, { slots }) { return () => h(tag, null, slots.default?.()) },
})

export const Tabs = Passthrough('Tabs')
export const TabsList = Passthrough('TabsList')
export const TabsHighlight = Passthrough('TabsHighlight')
export const TabsHighlightItem = Passthrough('TabsHighlightItem')
export const TabsTrigger = Passthrough('TabsTrigger', 'button')
export const TabsContents = Passthrough('TabsContents')
export const TabsContent = Passthrough('TabsContent')
export const AccordionRoot = Passthrough('AccordionRoot')
export const AccordionItem = Passthrough('AccordionItem')
export const AccordionHeader = Passthrough('AccordionHeader')
export const AccordionTrigger = Passthrough('AccordionTrigger', 'button')
export const AccordionContent = Passthrough('AccordionContent')
export const PopoverRoot = Passthrough('PopoverRoot')
export const PopoverTrigger = Passthrough('PopoverTrigger')
export const PopoverAnchor = Passthrough('PopoverAnchor')
export const PopoverPortal = Passthrough('PopoverPortal')
export const PopoverContent = Passthrough('PopoverContent')

/**
 * Installs all zero-dependency native AUI components globally on the Vue app.
 */
export function registerAuiComponents(app) {
  app.component('aui-tooltip-provider', TooltipProvider)
  app.component('aui-tooltip', AuiTooltip)
  app.component('aui-highlight', Highlight)
  app.component('aui-highlight-item', HighlightItem)
  app.component('aui-tabs', Tabs)
  app.component('aui-tabs-list', TabsList)
  app.component('aui-tabs-highlight', TabsHighlight)
  app.component('aui-tabs-highlight-item', TabsHighlightItem)
  app.component('aui-tabs-trigger', TabsTrigger)
  app.component('aui-tabs-contents', TabsContents)
  app.component('aui-tabs-content', TabsContent)
  app.component('aui-motion-loader', AuiMotionLoader)
  app.component('aui-star-button', AuiStarButton)
  app.component('aui-copy-button', AuiCopyButton)
  app.component('aui-pinned-list', PinnedList)
  app.component('aui-pinned-group', PinnedListPinned)
  app.component('aui-unpinned-group', PinnedListUnpinned)
  app.component('aui-pinned-label', PinnedListLabel)
  app.component('aui-pinned-items', PinnedListItems)
  app.component('aui-pinned-item', PinnedListItem)
  app.component('aui-pinned-trigger', PinnedListTrigger)
  app.component('aui-scroll-fade', ScrollFade)
  app.component('aui-scroll-progress-provider', ScrollProgressProvider)
  app.component('aui-scroll-progress', ScrollProgress)
  app.component('aui-scroll-progress-container', ScrollProgressContainer)
  app.component('aui-theme-toggler', ThemeToggler)
  app.component('aui-shimmering-text', ShimmeringText)
  app.component('aui-morphing-text', MorphingText)
  app.component('aui-counting-number', CountingNumber)
  app.component('aui-dialog', AuiDialog)
  app.component('aui-drawer', AuiDrawer)
  app.component('aui-switch', AuiSwitch)
  app.component('aui-accordion', AccordionRoot)
  app.component('aui-accordion-item', AccordionItem)
  app.component('aui-accordion-header', AccordionHeader)
  app.component('aui-accordion-trigger', AccordionTrigger)
  app.component('aui-accordion-content', AccordionContent)
  app.component('aui-dropdown', AuiDropdown)
  app.component('aui-popover-root', PopoverRoot)
  app.component('aui-popover-trigger', PopoverTrigger)
  app.component('aui-popover-anchor', PopoverAnchor)
  app.component('aui-popover-portal', PopoverPortal)
  app.component('aui-popover-content', PopoverContent)
  app.component('aui-toaster', AuiToaster)
  app.component('aui-undo-toaster', AuiUndoToaster)
}
