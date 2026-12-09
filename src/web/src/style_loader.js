// On-demand external domain CSS loader preserving deterministic cascade order
// relative to <meta name="o2-domain-styles-anchor" /> (before aui.css overrides).

const STYLE_VER = '145'

// Canonical cascade order matches the original monolithic stylesheet order
const DOMAIN_ORDER = ['docs', 'settings', 'news', 'dashboard']

const DOMAIN_DEPS = {
  docs: ['docs'],
  search: ['docs'],
  catalog: ['docs'],
  settings: ['settings'],
  news: ['news'],
  dashboard: ['news', 'dashboard'],
  backtest: ['dashboard'],
  visual: ['dashboard'],
}

const loaded = new Set()
const pending = new Map()

function insertLinkInOrder(name) {
  const id = `o2-css-${name}`
  const existing = document.getElementById(id)
  if (existing) {
    loaded.add(name)
    return Promise.resolve()
  }
  if (pending.has(name)) return pending.get(name)

  const link = document.createElement('link')
  link.id = id
  link.rel = 'stylesheet'
  link.dataset.o2Domain = name
  link.href = `/styles/${name}.css?v=${STYLE_VER}`

  const p = new Promise((resolve) => {
    link.onload = () => {
      loaded.add(name)
      pending.delete(name)
      resolve()
    }
    link.onerror = () => {
      pending.delete(name)
      resolve()
    }
  })
  pending.set(name, p)

  const anchor = document.querySelector('meta[name="o2-domain-styles-anchor"]')
  const myIdx = DOMAIN_ORDER.indexOf(name)
  let insertBeforeNode = anchor || null

  // Maintain deterministic order among already-inserted domain stylesheets
  if (myIdx >= 0 && anchor && anchor.parentNode) {
    for (let i = myIdx + 1; i < DOMAIN_ORDER.length; i += 1) {
      const nextEl = document.getElementById(`o2-css-${DOMAIN_ORDER[i]}`)
      if (nextEl && nextEl.parentNode === anchor.parentNode) {
        insertBeforeNode = nextEl
        break
      }
    }
    anchor.parentNode.insertBefore(link, insertBeforeNode)
  } else {
    document.head.appendChild(link)
  }
  return p
}

export function ensureDomainStyle(key) {
  if (typeof document === 'undefined' || !key) return Promise.resolve()
  const list = DOMAIN_DEPS[key]
  if (!list || !list.length) return Promise.resolve()
  const jobs = []
  for (const name of list) {
    if (!loaded.has(name)) jobs.push(insertLinkInOrder(name))
  }
  return jobs.length ? Promise.all(jobs) : Promise.resolve()
}
