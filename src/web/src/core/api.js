async function _parseJsonSafe(r) {
  const txt = await r.text()
  let data = null
  try {
    data = txt ? JSON.parse(txt) : {}
  } catch (_e) {
    data = { ok: false, error: txt.slice(0, 200) || `HTTP ${r.status}` }
  }
  if (!r.ok && data && typeof data === 'object' && data.ok === undefined) {
    data.ok = false
    if (!data.error) data.error = `HTTP ${r.status}`
  }
  return data
}

export const api = {
  async get(path) {
    const r = await fetch(path)
    return _parseJsonSafe(r)
  },
  async post(path, body) {
    const r = await fetch(path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body || {}),
    })
    return _parseJsonSafe(r)
  },
}
