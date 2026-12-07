import { L } from '../i18n.js'

export async function qRequest(url, options = {}) {
  const { method = 'GET', body, timeoutMs = 45000, signal } = options
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), timeoutMs)
  if (signal) {
    if (signal.aborted) ctrl.abort()
    else signal.addEventListener('abort', () => ctrl.abort(), { once: true })
  }
  try {
    const res = await fetch(url, {
      method,
      headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: ctrl.signal,
    })
    const text = await res.text()
    let data = null
    if (text) {
      try {
        data = JSON.parse(text)
      } catch (_e) {
        data = null
      }
    }
    if (!res.ok) {
      return {
        ok: false,
        status: res.status,
        error: (data && data.error) || L(`Request failed (${res.status})`, `请求失败 ${res.status}`),
      }
    }
    return data || { ok: false, error: L('Empty response', '响应为空') }
  } catch (err) {
    if (err && err.name === 'AbortError') {
      return { ok: false, aborted: true, error: L('Request timed out or cancelled', '请求超时或已取消') }
    }
    return { ok: false, error: (err && err.message) || L('Network error', '网络异常') }
  } finally {
    clearTimeout(timer)
  }
}

export function qGet(url, opts) {
  return qRequest(url, { ...opts, method: 'GET' })
}

export function qPost(url, body, opts) {
  return qRequest(url, { ...opts, method: 'POST', body: body || {} })
}
