// Cross-view K-line drawing sync bus (decoupled from lightweight-charts for code splitting)
const _subscribers = new Set()
const _flushers = new Set()
const _cache = new Map()
const _symbolCache = new Map()

function _busKey(secid, interval) {
  return `${String(secid || '').trim()}|${String(interval || '1d').trim() || '1d'}`
}

export const klineDrawingBus = {
  getCached(secid, interval = '1d') {
    const k = _busKey(secid, interval)
    return _cache.has(k) ? _cache.get(k) : null
  },
  getSymbolCached(secid) {
    const sid = String(secid || '').trim()
    return _symbolCache.has(sid) ? _symbolCache.get(sid) : null
  },
  notifyDrawingsChanged(secid, interval = '1d', drawings = [], sourceId = '') {
    const sid = String(secid || '').trim()
    const iv = String(interval || '1d').trim() || '1d'
    if (!sid) return
    const list = Array.isArray(drawings) ? drawings : []
    _cache.set(_busKey(sid, iv), list)
    _symbolCache.set(sid, list)
    for (const cb of _subscribers) {
      try {
        cb({ secid: sid, interval: iv, drawings: list, sourceId })
      } catch (_e) {}
    }
  },
  subscribe(cb) {
    _subscribers.add(cb)
    return () => _subscribers.delete(cb)
  },
  registerFlusher(fn) {
    if (typeof fn !== 'function') return () => {}
    _flushers.add(fn)
    return () => _flushers.delete(fn)
  },
  async flushAll() {
    const tasks = []
    for (const fn of Array.from(_flushers)) {
      try {
        const p = fn()
        if (p && typeof p.then === 'function') tasks.push(p)
      } catch (_e) {}
    }
    if (tasks.length) {
      await Promise.allSettled(tasks)
    }
  },
}
