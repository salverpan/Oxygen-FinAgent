import { Teleport, TransitionGroup, defineComponent, h, onBeforeUnmount, onMounted, ref } from 'vue'
import { i18nStore, L, translateTextToEn } from './i18n.js'

const MAX_VISIBLE = 3
const DEFAULT_DURATION = 3000
const RESUME_FLOOR_MS = 800

let seq = 0
const undoToasts = ref([])

function clearTimer(item) {
  if (item && item.timer) {
    clearTimeout(item.timer)
    item.timer = 0
  }
}

function removeFromList(id) {
  const idx = undoToasts.value.findIndex((t) => t.id === id)
  if (idx >= 0) {
    const next = undoToasts.value.slice()
    next.splice(idx, 1)
    undoToasts.value = next
  }
}

function scheduleTimer(item) {
  clearTimer(item)
  if (!item || item.settled || item.paused) return
  item.startedAt = Date.now()
  const wait = Math.max(50, item.remainingMs)
  item.timer = setTimeout(() => {
    item.timer = 0
    commitUndoToast(item.id, false)
  }, wait)
}

function commitUndoToast(id, flush = false) {
  const item = undoToasts.value.find((t) => t.id === id)
  if (!item || item.settled) return
  item.settled = true
  clearTimer(item)
  removeFromList(id)
  if (typeof item.onCommit === 'function') {
    try {
      const ret = item.onCommit({ flush: Boolean(flush) })
      if (ret && typeof ret.catch === 'function') ret.catch(() => {})
    } catch {
      /* ignore */
    }
  }
}

export function undoToastById(id) {
  const item = undoToasts.value.find((t) => t.id === id)
  if (!item || item.settled) return false
  item.settled = true
  clearTimer(item)
  removeFromList(id)
  if (typeof item.onUndo === 'function') {
    try {
      const ret = item.onUndo()
      if (ret && typeof ret.catch === 'function') ret.catch(() => {})
    } catch {
      /* ignore */
    }
  }
  return true
}

export function undoLatestToast() {
  const list = undoToasts.value
  if (!list.length) return false
  const latest = list[list.length - 1]
  return latest ? undoToastById(latest.id) : false
}

export function pauseUndoToast(id) {
  const item = undoToasts.value.find((t) => t.id === id)
  if (!item || item.settled || item.paused) return
  clearTimer(item)
  const elapsed = Math.max(0, Date.now() - (item.startedAt || Date.now()))
  item.remainingMs = Math.max(RESUME_FLOOR_MS, item.remainingMs - elapsed)
  item.paused = true
}

export function resumeUndoToast(id) {
  const item = undoToasts.value.find((t) => t.id === id)
  if (!item || item.settled || !item.paused) return
  item.paused = false
  scheduleTimer(item)
}

export function flushPendingUndoToasts() {
  const snapshot = undoToasts.value.slice()
  for (const item of snapshot) {
    if (!item || item.settled) continue
    item.settled = true
    clearTimer(item)
    if (typeof item.onCommit === 'function') {
      try {
        item.onCommit({ flush: true })
      } catch {
        /* ignore */
      }
    }
  }
  undoToasts.value = []
}

/**
 * Keepalive-safe POST helper for deferred backend deletion commits during unload.
 */
export function postKeepalive(url, body, flush = false) {
  const payload = JSON.stringify(body || {})
  return fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: payload,
    keepalive: Boolean(flush),
  })
    .then((r) => (flush ? { ok: r.ok } : r.json()))
    .catch(() => ({ ok: false }))
}

/**
 * Truncates long labels for clean toast copy.
 */
export function clipUndoLabel(text, maxLen = 18) {
  const s = String(text || '').trim().replace(/\s+/g, ' ')
  if (!s) return ''
  return s.length > maxLen ? `${s.slice(0, maxLen)}…` : s
}

/**
 * Pushes a frosted-glass bottom-right undoable toast card.
 */
export function pushUndoToast({
  message,
  actionLabel,
  duration = DEFAULT_DURATION,
  onUndo,
  onCommit,
} = {}) {
  const rawText = String(message || '').trim()
  if (!rawText) return null
  const text = i18nStore.lang === 'zh' ? rawText : translateTextToEn(rawText)
  const resolvedAction = actionLabel != null ? String(actionLabel) : L('Undo', '撤销')
  const ms = Number.isFinite(Number(duration)) && Number(duration) > 0
    ? Number(duration)
    : DEFAULT_DURATION
  const item = {
    id: `undo-${++seq}`,
    message: text,
    actionLabel: resolvedAction,
    duration: ms,
    remainingMs: ms,
    startedAt: Date.now(),
    paused: false,
    settled: false,
    timer: 0,
    onUndo,
    onCommit,
  }
  while (undoToasts.value.length >= MAX_VISIBLE) {
    const oldest = undoToasts.value[0]
    if (!oldest) break
    commitUndoToast(oldest.id, false)
  }
  undoToasts.value = [...undoToasts.value, item]
  scheduleTimer(item)
  return item.id
}

function isEditableTarget(el) {
  if (!el || typeof el !== 'object') return false
  const tag = (el.tagName || '').toUpperCase()
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true
  if (el.isContentEditable) return true
  if (typeof el.closest === 'function') {
    if (el.closest('[contenteditable="true"], .monaco-editor, .cm-editor, [data-shadcn-portal]')) {
      return true
    }
  }
  return false
}

let unloadBound = false
function ensureUnloadFlushBound() {
  if (unloadBound || typeof window === 'undefined') return
  unloadBound = true
  window.addEventListener('pagehide', flushPendingUndoToasts)
  window.addEventListener('beforeunload', flushPendingUndoToasts)
}

export const AuiUndoToaster = defineComponent({
  name: 'AuiUndoToaster',
  setup() {
    const onKeyDown = (e) => {
      if (!undoToasts.value.length) return
      if (!(e.ctrlKey || e.metaKey) || e.shiftKey || e.altKey) return
      if (e.key !== 'z' && e.key !== 'Z') return
      if (isEditableTarget(e.target) || isEditableTarget(document.activeElement)) return
      e.preventDefault()
      undoLatestToast()
    }

    onMounted(() => {
      ensureUnloadFlushBound()
      window.addEventListener('keydown', onKeyDown, true)
    })

    onBeforeUnmount(() => {
      window.removeEventListener('keydown', onKeyDown, true)
    })

    return () =>
      h(Teleport, { to: 'body' }, [
        h(
          TransitionGroup,
          {
            name: 'aui-undo',
            tag: 'ol',
            class: 'aui-undo-viewport',
            'aria-live': 'polite',
            'aria-label': L('Undo notifications', '操作撤销提示'),
          },
          {
            default: () =>
              undoToasts.value.map((t) =>
                h(
                  'li',
                  {
                    key: t.id,
                    class: 'aui-undo-card',
                    role: 'status',
                    onPointerenter: () => pauseUndoToast(t.id),
                    onPointerleave: () => resumeUndoToast(t.id),
                    onFocusin: () => pauseUndoToast(t.id),
                    onFocusout: () => resumeUndoToast(t.id),
                  },
                  [
                    h('div', { class: 'aui-undo-msg' }, t.message),
                    h('div', { class: 'aui-undo-foot' }, [
                      h(
                        'button',
                        {
                          type: 'button',
                          class: 'aui-undo-btn',
                          onClick: (e) => {
                            e.stopPropagation()
                            undoToastById(t.id)
                          },
                        },
                        t.actionLabel,
                      ),
                    ]),
                  ],
                ),
              ),
          },
        ),
      ])
  },
})
