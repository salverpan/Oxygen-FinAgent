// SuperChart Control Bridge (frontend half)
// Registers live chart instances, reports their state to the backend and executes
// AI commands against the exact same chart instance.

const instances = new Map()
let activeId = 'main'
let started = false
let polling = false
let pollTimer = 0
let heartbeatTimer = 0
const stateTimers = new Map()

function safePost(url, payload, keepalive = false) {
  try {
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive,
    }).catch(() => null)
  } catch (_e) {
    return Promise.resolve(null)
  }
}

function buildState(id, ctrl) {
  try {
    const st = ctrl && typeof ctrl.getState === 'function' ? ctrl.getState() : {}
    return { alive: true, ...(st || {}) }
  } catch (e) {
    return { alive: true, error: String((e && e.message) || e) }
  }
}

export function flushChartState(id = activeId, immediate = false) {
  const iid = String(id || activeId || 'main')
  const ctrl = instances.get(iid)
  if (!ctrl) return
  if (stateTimers.has(iid)) {
    clearTimeout(stateTimers.get(iid))
    stateTimers.delete(iid)
  }
  const send = () => {
    stateTimers.delete(iid)
    const cur = instances.get(iid)
    if (!cur) return
    safePost('/api/chart/state', {
      instance_id: iid,
      state: buildState(iid, cur),
      active: iid === activeId,
    })
  }
  if (immediate) send()
  else stateTimers.set(iid, setTimeout(send, 180))
}

export function notifyChartChanged(id = activeId, immediate = false) {
  flushChartState(id || activeId, immediate)
}

export function markChartActive(id) {
  const iid = String(id || 'main')
  if (!instances.has(iid) && instances.size) return
  if (activeId === iid) {
    flushChartState(iid, false)
    return
  }
  const prev = activeId
  activeId = iid
  if (prev && instances.has(prev)) flushChartState(prev, true)
  flushChartState(iid, true)
}

export function getActiveChartId() {
  return activeId
}

export function registerChartInstance(id, ctrl) {
  const iid = String(id || 'main')
  instances.set(iid, ctrl)
  if (!instances.has(activeId) || iid === 'main') activeId = iid
  flushChartState(iid, true)
  startChartBridge()
  return () => unregisterChartInstance(iid, ctrl)
}

export function unregisterChartInstance(id, ctrl = null) {
  const iid = String(id || 'main')
  if (ctrl && instances.get(iid) !== ctrl) return
  instances.delete(iid)
  if (activeId === iid) {
    activeId = instances.has('main') ? 'main' : (instances.keys().next().value || 'main')
    if (instances.has(activeId)) flushChartState(activeId, true)
  }
  safePost('/api/chart/state', { instance_id: iid, state: { alive: false }, active: false }, true)
}

async function handleCommand(cmd) {
  const cid = cmd && cmd.id
  if (!cid) return
  const iid = String(cmd.instance_id || activeId || 'main')
  const ctrl = instances.get(iid) || (iid === 'main' ? instances.get('main') : null)
  if (!ctrl) {
    await safePost('/api/chart/command_result', {
      id: cid, ok: false, result: null,
      error: `SuperChart 实例 ${iid} 未挂载`,
    })
    return
  }
  try {
    const result = await Promise.resolve(ctrl.execute(cmd.action, cmd.args || {}))
    await safePost('/api/chart/command_result', { id: cid, ok: true, result: result ?? null, error: '' })
  } catch (e) {
    await safePost('/api/chart/command_result', {
      id: cid, ok: false, result: null,
      error: String((e && e.message) || e),
    })
  }
  // Refresh reported state after any operation
  flushChartState(iid, true)
}

async function pollOnce() {
  if (polling) return
  polling = true
  try {
    const r = await fetch('/api/chart/commands?ts=' + Date.now(), { cache: 'no-store' })
    if (r && r.ok) {
      const d = await r.json()
      const list = (d && Array.isArray(d.commands)) ? d.commands : []
      for (const cmd of list) await handleCommand(cmd)
    }
  } catch (_e) {
    // ignore transient errors
  } finally {
    polling = false
  }
}

function startChartBridge() {
  if (started) return
  started = true
  const loop = () => {
    pollTimer = setTimeout(async () => {
      await pollOnce()
      loop()
    }, 280)
  }
  loop()
  heartbeatTimer = setInterval(() => {
    if (instances.size && typeof document !== 'undefined' && document.visibilityState !== 'hidden') {
      flushChartState(activeId, false)
    }
  }, 3500)
  if (typeof window !== 'undefined') {
    window.addEventListener('beforeunload', () => {
      try {
        for (const iid of instances.keys()) {
          fetch('/api/chart/state', {
            method: 'POST', keepalive: true,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ instance_id: iid, state: { alive: false }, active: false }),
          }).catch(() => {})
        }
      } catch (_e) {}
    })
    window.addEventListener('focus', () => {
      for (const iid of instances.keys()) flushChartState(iid, false)
    })
  }
}

export function registeredChartIds() {
  return Array.from(instances.keys())
}
