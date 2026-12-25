import { reactive, ref, computed, nextTick, watch, onMounted, onBeforeUnmount } from 'vue/dist/vue.esm-bundler.js'
import { postKeepalive, clipUndoLabel, pushUndoToast } from '../undo_toast.js'
import { api } from '../core/api.js'
import { L, isEn, translateTextToEn, newsTitle, newsContent } from '../i18n.js'
import { Marked } from 'marked'
import markedKatex from 'marked-katex-extension'
import katex from 'katex'
import { auiMessage as message } from '../aui_components.js'
import { klineDrawingBus } from '../kline_bus.js'
import { EFFORTS, IMAGE_EXT, ATTACH_EXT } from '../core/constants.js'

export function useChat(ctx) {
  const CHATS_KEY = 'o2-chats'

  const CHAT_ID_KEY = 'o2-chat-id'

  const CHAT_KEY = 'o2-chat'

  const CHAT_DRAFT_KEY = 'o2-chat-draft'

  const HIST_LABELS = {
    pin: '置顶', today: '今天', yesterday: '昨天', week: '7天内', month: '30天内', older: '更早',
  }

  function dumpChat(list) {
    return (list || []).map((m) => ({
      id: m.id || '',
      role: m.role,
      content: m.content || '',
      packed: m.packed || '',
      reasoning: m.reasoning || '',
      reasoningSteps: Array.isArray(m.reasoningSteps)
        ? m.reasoningSteps.map((rs) => ({
            id: rs.id || '',
            text: rs.text || '',
            state: rs.state === 'running' ? 'done' : (rs.state || 'done'),
            startedAt: Number(rs.startedAt) || 0,
            durationMs: Number(rs.durationMs) || 0,
          }))
        : [],
      files: (m.files || []).map((f) => ({ name: f.name, source: f.source || '' })),
      sources: m.sources || [],
      webSources: Array.isArray(m.webSources) ? m.webSources : [],
      serverToolCalls: Array.isArray(m.serverToolCalls) ? m.serverToolCalls : [],
      visuals: Array.isArray(m.visuals) ? m.visuals : [],
      tools: (m.tools || []).map((t) => ({
        kind: t.kind || 'search',
        callId: t.callId || '',
        action: t.action || '',
        query: t.query || '',
        state: t.state === 'running' ? 'done' : (t.state || 'done'),
        status: t.status || '',
        count: t.count || 0,
        exit: t.exit,
        note: t.note || '',
        durationMs: Number(t.durationMs) || 0,
        input: t.input && typeof t.input === 'object' ? t.input : null,
        outputPreview: t.outputPreview || '',
      })),
      showSrc: !!m.showSrc,
      showWebSrc: !!m.showWebSrc,
      stopped: !!(m.stopped || m.streaming),
      error: m.error || '',
      ask: m.ask && m.ask.questions && m.ask.questions.length ? {
        questions: m.ask.questions,
        picks: m.ask.picks || {},
        otherText: m.ask.otherText || {},
        submitted: !!m.ask.submitted,
        step: m.ask.step || 0,
        intent: m.ask.intent || '',
      } : null,
    }))
  }

  function loadChat() {
    try {
      const raw = JSON.parse(sessionStorage.getItem(CHAT_KEY) || '[]')
      if (!Array.isArray(raw)) return []
      return dumpChat(raw).map((m) => ({ ...m, streaming: false }))
    } catch (e) {
      return []
    }
  }

  function newChatId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
  }

  function fallbackTitle(text) {
    let s = String(text || '').replace(/\s+/g, ' ').trim()
    s = s.replace(/^【附件：[^】]*】/, '').trim()
    if (!s) return '新对话'
    if (s.length <= 18) return s
    return s.slice(0, 18).replace(/[，。、；,.\s]+$/g, '')
  }

  function firstUserText(list) {
    const m = (list || []).find((x) => x.role === 'user' && ((x.content || '').trim() || (x.files || []).length))
    if (!m) return ''
    const t = (m.content || '').trim()
    if (t) return t
    return (m.files || []).map((f) => f.name).filter(Boolean).join('、')
  }

  function firstAnswerText(list) {
    const m = (list || []).find((x) => x.role === 'assistant' && (x.content || '').trim() && !x.streaming)
    return m ? m.content.trim() : ''
  }

  function cloneMsgs(list) {
    return dumpChat(list).map((m) => ({ ...m, id: m.id || newChatId(), streaming: false }))
  }

  function computeHasBody(list) {
    return (list || []).some((m) => (
      m && (
        ((m.content || '').trim() || (m.packed || '').trim())
        || (m.files && m.files.length)
        || (m.tools && m.tools.length)
        || (m.visuals && m.visuals.length)
      )
    ))
  }

  function convFullStamp(list) {
    return (list || []).map((m) => [
      m.role || '',
      (m.content || '').length,
      m.content ? m.content.slice(-32) : '',
      (m.packed || '').length,
      (m.files || []).map((f) => f.name).join(','),
      (m.tools || []).map((t) => (t.kind || '') + ':' + (t.state || '') + ':' + (t.note || '') + ':' + (t.count || 0)).join(','),
      (m.sources || []).length,
      (m.webSources || []).length,
      m.showSrc ? 1 : 0,
      m.showWebSrc ? 1 : 0,
      m.stopped ? 1 : 0,
      m.error || '',
      m.ask ? (m.ask.submitted ? 'S' : (m.ask.step || 0) + ':' + JSON.stringify(m.ask.picks || {})) : '',
    ].join('\u0001')).join('\u0002')
  }

  function liveOf(c) {
    if (!c) return []
    if (!c._live) {
      const cloned = cloneMsgs(c.messages || [])
      c.messages = cloned
      c._live = reactive(cloned)
      c._savedStamp = convFullStamp(c._live)
      c._hasBody = computeHasBody(cloned)
    }
    return c._live
  }

  function chatHasBody(c) {
    if (!c) return false
    if (c._isDraft) return true
    return computeHasBody(c._live) || computeHasBody(c.messages)
  }

  function loadStoredChats() {
    try {
      const raw = JSON.parse(localStorage.getItem(CHATS_KEY) || localStorage.getItem('zdk-chats') || '[]')
      if (!Array.isArray(raw)) return []
      return raw.filter((c) => c && c.id).map((c) => {
        const msgs = Array.isArray(c.messages) ? c.messages : []
        return {
          id: c.id,
          title: c.title || '新对话',
          titleReady: !!c.titleReady,
          createdAt: c.createdAt || Date.now(),
          updatedAt: c.updatedAt || c.createdAt || Date.now(),
          activeAt: c.activeAt || c.createdAt || c.updatedAt || Date.now(),
          pinned: !!c.pinned,
          pinnedAt: c.pinnedAt || 0,
          messages: msgs,
          _hasBody: computeHasBody(msgs),
        }
      })
    } catch (e) {
      return []
    }
  }

  function dayStart(ts) {
    const d = new Date(ts || 0)
    d.setHours(0, 0, 0, 0)
    return d.getTime()
  }

  function histBucket(ts) {
    const today = dayStart(Date.now())
    const u = dayStart(ts)
    if (u >= today) return 'today'
    if (u >= today - 86400000) return 'yesterday'
    if (u >= today - 6 * 86400000) return 'week'
    if (u >= today - 29 * 86400000) return 'month'
    return 'older'
  }

  let legacyChats = loadStoredChats()

  if (!legacyChats.length) {
    const legacy = loadChat()
    if (legacy.some((m) => m.role === 'user' && ((m.content || '').trim() || (m.files || []).length))) {
      legacyChats = [{
        id: newChatId(),
        title: fallbackTitle(firstUserText(legacy)),
        titleReady: false,
        createdAt: Date.now(),
        updatedAt: Date.now(),
        activeAt: Date.now(),
        pinned: false,
        pinnedAt: 0,
        messages: legacy,
        _hasBody: true,
      }]
    }
  }

  // 后端 %LOCALAPPDATA%\O2\chats.json 是唯一真相源，不再把全量对话塞进 Chromium localStorage
  const conversations = ref([])

  let storedId = ''

  try { storedId = localStorage.getItem(CHAT_ID_KEY) || localStorage.getItem('zdk-chat-id') || '' } catch (e) { storedId = '' }

  const chatId = ref('')

  const messages = ref([])

  const pendingDeleteIds = new Set()

  function clearLegacyLocalChats() {
    legacyChats = []
    try {
      localStorage.removeItem(CHATS_KEY)
      localStorage.removeItem('zdk-chats')
    } catch (e) { /* ignore */ }
  }

  function clearSaveTimer(id) {
    if (id && saveTimers[id]) {
      clearTimeout(saveTimers[id])
      delete saveTimers[id]
    }
  }

  function commitDeleteIds(ids, useKeepalive = false) {
    const clean = (ids || []).map((x) => String(x || '').trim()).filter(Boolean)
    if (!clean.length) return
    clean.forEach((id) => pendingDeleteIds.add(id))
    const payload = {
      ids: clean,
      active_id: chatId.value || '',
    }
    const done = () => {
      clean.forEach((id) => pendingDeleteIds.delete(id))
    }
    if (useKeepalive) {
      postKeepalive('/api/chats/delete', payload, true).finally(done)
    } else {
      api.post('/api/chats/delete', payload).catch(() => ({ ok: false })).finally(done)
    }
  }

  const histMode = ref('')

  const histPicked = reactive({})

  const histSearchQuery = ref('')

  let persistTimer = 0

  let persistIdleId = 0

  let persistPending = false

  function serializeAllConversations() {
    return conversations.value
      .filter((c) => c && c.id && !pendingDeleteIds.has(c.id) && (computeHasBody(c._live) || computeHasBody(c.messages)))
      .map((c) => {
        const liveMsgs = (c._live && c._live.length) ? dumpChat(c._live) : (c.messages || [])
        c.messages = liveMsgs
        return {
          id: c.id,
          title: c.title || '新对话',
          titleReady: !!c.titleReady,
          createdAt: c.createdAt || 0,
          updatedAt: c.updatedAt || 0,
          activeAt: c.activeAt || c.createdAt || 0,
          pinned: !!c.pinned,
          pinnedAt: c.pinnedAt || 0,
          messages: liveMsgs,
        }
      })
  }

  function flushPersistConversations(replaceBackend = false, useKeepalive = false, restoreIds = null) {
    if (persistTimer) {
      clearTimeout(persistTimer)
      persistTimer = 0
    }
    if (persistIdleId && typeof cancelIdleCallback === 'function') {
      cancelIdleCallback(persistIdleId)
      persistIdleId = 0
    }
    persistPending = false
    if (conversations.value.length > 500) {
      const pinned = conversations.value.filter((c) => c.pinned)
      const rest = conversations.value.filter((c) => !c.pinned)
        .sort((a, b) => (b.activeAt || b.createdAt || 0) - (a.activeAt || a.createdAt || 0))
      const keep = new Set(pinned.concat(rest).slice(0, 500).map((c) => c.id))
      conversations.value = conversations.value.filter((c) => keep.has(c.id))
    }
    const data = serializeAllConversations()
    const payload = {
      chats: data,
      active_id: chatId.value || '',
      replace: !!replaceBackend,
    }
    if (Array.isArray(restoreIds) && restoreIds.length) {
      payload.restore_ids = restoreIds
    }
    // Chromium fetch keepalive 有 64 KiB 硬上限：仅在体积安全时使用 keepalive，避免静默丢包
    let canKeepalive = false
    if (useKeepalive) {
      try {
        const encoded = JSON.stringify(payload)
        const bytes = typeof TextEncoder === 'function'
          ? new TextEncoder().encode(encoded).length
          : encoded.length * 3
        canKeepalive = bytes <= 60000
      } catch (e) {
        canKeepalive = false
      }
    }
    if (canKeepalive) {
      postKeepalive('/api/chats', payload, true)
    } else {
      api.post('/api/chats', payload).catch(() => {})
    }
  }

  async function syncBackendChats() {
    try {
      const res = await api.get('/api/chats')
      if (!res || res.ok === false) return
      const remote = Array.isArray(res.chats) ? res.chats : []
      const deletedSet = new Set(Array.isArray(res.deleted_ids) ? res.deleted_ids.map(String) : [])
      for (const id of pendingDeleteIds) deletedSet.add(String(id))

      if (!remote.length) {
        if (!deletedSet.size && legacyChats.length) {
          const validLegacy = legacyChats.filter((c) => c && c.id && !deletedSet.has(String(c.id)))
          if (validLegacy.length) {
            const existingIds = new Set(conversations.value.map((c) => c && c.id).filter(Boolean))
            for (const lc of validLegacy) {
              if (!existingIds.has(lc.id)) conversations.value.push(lc)
            }
            conversations.value.sort((a, b) => (b.activeAt || b.createdAt || 0) - (a.activeAt || a.createdAt || 0))
            if (!chatId.value && conversations.value.length) {
              const target = conversations.value.find((c) => c.id === storedId) || conversations.value[0]
              chatId.value = target.id
              messages.value = liveOf(target)
            }
            flushPersistConversations(false)
          }
        } else if (conversations.value.some(chatHasBody)) {
          flushPersistConversations(false)
        }
        clearLegacyLocalChats()
        return
      }

      const localById = new Map()
      for (const c of conversations.value) {
        if (c && c.id) localById.set(String(c.id), c)
      }

      const nextList = []
      const seen = new Set()
      for (const rc of remote) {
        if (!rc || !rc.id || !Array.isArray(rc.messages)) continue
        const cid = String(rc.id)
        if (deletedSet.has(cid) || seen.has(cid)) continue
        seen.add(cid)
        const existing = localById.get(cid)
        if (existing) {
          const curMsgs = (existing._live && existing._live.length) ? existing._live : (existing.messages || [])
          if (rc.messages.length > curMsgs.length && !runs.has(cid)) {
            existing.messages = rc.messages
            existing._live = null
            existing._hasBody = computeHasBody(rc.messages)
            if (chatId.value === cid) messages.value = liveOf(existing)
          }
          nextList.push(existing)
        } else {
          nextList.push({
            id: cid,
            title: rc.title || '新对话',
            titleReady: !!rc.titleReady,
            createdAt: rc.createdAt || Date.now(),
            updatedAt: rc.updatedAt || rc.createdAt || Date.now(),
            activeAt: rc.activeAt || rc.createdAt || Date.now(),
            pinned: !!rc.pinned,
            pinnedAt: rc.pinnedAt || 0,
            messages: rc.messages,
            _hasBody: computeHasBody(rc.messages),
          })
        }
      }

      // 保留启动瞬间用户在本地新建、尚未同步到后端且未被删除的会话
      for (const c of conversations.value) {
        if (!c || !c.id) continue
        const cid = String(c.id)
        if (seen.has(cid) || deletedSet.has(cid)) continue
        if (runs.has(cid) || c._isDraft || chatHasBody(c)) {
          seen.add(cid)
          nextList.push(c)
        }
      }

      nextList.sort((a, b) => (b.activeAt || b.createdAt || 0) - (a.activeAt || a.createdAt || 0))
      conversations.value = nextList

      const preferredId = chatId.value || storedId || (res.active_id ? String(res.active_id) : '')
      let active = preferredId ? nextList.find((c) => c.id === preferredId) : null
      if (!active && nextList.length) active = nextList[0]
      if (active) {
        if (chatId.value !== active.id) {
          chatId.value = active.id
          messages.value = liveOf(active)
          asking.value = runs.has(active.id)
        } else if (!messages.value.length && (active.messages || []).length) {
          messages.value = liveOf(active)
        }
      } else {
        chatId.value = ''
        messages.value = []
        asking.value = false
      }
      clearLegacyLocalChats()
    } catch (e) { /* ignore */ }
  }

  function persistConversations() {
    persistPending = true
    if (persistTimer) clearTimeout(persistTimer)
    persistTimer = setTimeout(() => {
      persistTimer = 0
      if (typeof requestIdleCallback === 'function') {
        if (persistIdleId) cancelIdleCallback(persistIdleId)
        persistIdleId = requestIdleCallback(() => {
          persistIdleId = 0
          if (persistPending) flushPersistConversations()
        }, { timeout: 1200 })
      } else if (persistPending) {
        flushPersistConversations()
      }
    }, 350)
  }

  window.addEventListener('beforeunload', () => {
    if (persistPending) flushPersistConversations(false, true)
  })

  function convStamp(list) {
    return (list || []).map((m) => [
      m.role || '',
      m.content || '',
      m.packed || '',
      (m.files || []).map((f) => f.name).join(','),
      m.error || '',
    ].join('\u0001')).join('\u0002')
  }

  function saveConv(id) {
    if (!id) return
    const c = conversations.value.find((x) => x.id === id)
    if (!c) return
    const src = c._live || (id === chatId.value ? messages.value : null)
    if (!src) return
    const nextFull = convFullStamp(src)
    if (c._savedStamp === nextFull) {
      if (id === chatId.value) {
        try { localStorage.setItem(CHAT_ID_KEY, id) } catch (e) { /* ignore */ }
      }
      return
    }
    const next = dumpChat(src)
    if (convStamp(next) !== convStamp(c.messages)) {
      c.activeAt = Date.now()
      c.updatedAt = c.activeAt
    }
    c.messages = next
    c._savedStamp = nextFull
    c._hasBody = computeHasBody(next)
    if (!c.titleReady) {
      const text = firstUserText(c.messages)
      if (text) c.title = fallbackTitle(text)
    }
    persistConversations()
    if (id === chatId.value) {
      try { localStorage.setItem(CHAT_ID_KEY, id) } catch (e) { /* ignore */ }
    }
  }

  const saveTimers = {}

  function touchConv(id) {
    if (!id) return
    const delay = runs.has(id) ? 8000 : 250
    if (runs.has(id) && saveTimers[id]) return
    clearTimeout(saveTimers[id])
    saveTimers[id] = setTimeout(() => {
      delete saveTimers[id]
      saveConv(id)
    }, delay)
  }

  function saveChat() {
    saveConv(chatId.value)
  }

  const question = ref((() => {
    try { return sessionStorage.getItem(CHAT_DRAFT_KEY) || '' } catch (e) { return '' }
  })())

  const asking = ref(false)

  const runningIds = reactive({})

  const runs = new Map()

  const pendingFollowups = reactive({})

  const currentQueued = computed(() => (chatId.value && pendingFollowups[chatId.value]) || [])

  function removeQueuedFollowup(idx) {
    const cid = chatId.value
    const q = cid && pendingFollowups[cid]
    if (!q || idx < 0 || idx >= q.length) return
    const [removed] = q.splice(idx, 1)
    const label = clipUndoLabel((removed && (removed.text || removed.question)) || removed || L('Queued message', '排队追问'))
    pushUndoToast({
      message: L(`Removed "${label}" from queue`, `排队追问「${label}」已被移除`),
      onUndo() {
        const list = pendingFollowups[cid] || (pendingFollowups[cid] = [])
        list.splice(Math.min(idx, list.length), 0, removed)
      },
    })
  }

  function steerQueuedFollowup(idx) {
    const cid = chatId.value
    const q = cid && pendingFollowups[cid]
    if (!q || idx < 0 || idx >= q.length) return
    const [item] = q.splice(idx, 1)
    if (asking.value) {
      q.unshift(item)
      stopRun(cid)
    } else {
      send(item)
    }
  }

  function editQueuedFollowup(idx) {
    const cid = chatId.value
    const q = cid && pendingFollowups[cid]
    if (!q || idx < 0 || idx >= q.length) return
    const [item] = q.splice(idx, 1)
    if (item && item.text) {
      question.value = question.value ? (question.value + '\n' + item.text) : item.text
    }
    if (item && Array.isArray(item.attachments) && item.attachments.length) {
      attachments.value = [...attachments.value, ...item.attachments]
    }
    if (item && Array.isArray(item.citedNews) && item.citedNews.length) {
      ctx.citedNews.value = [...ctx.citedNews.value, ...item.citedNews]
    }
    nextTick(() => {
      if (typeof focusActiveChatInput === 'function') focusActiveChatInput()
    })
  }

  function clearQueuedFollowups() {
    const cid = chatId.value
    const q = cid && pendingFollowups[cid]
    if (!q || !q.length) return
    const snapshot = q.slice()
    q.splice(0, q.length)
    pushUndoToast({
      message: L(`Cleared ${snapshot.length} queued items`, `已清空 ${snapshot.length} 条排队追问`),
      onUndo() {
        pendingFollowups[cid] = snapshot
      },
    })
  }

  let arming = false

  const chatlog = ref(null)

  // Multi-host chat surfaces (homepage Q&A + narrow side panel) share one state.
  // Each mounted surface registers its own DOM refs here so the active host
  // receives scroll/focus/model-menu operations without cross-talk.
  const chatHostEls = new Map()

  const activeChatHost = ref('main')

  let activeChatHostId = 'main'

  function syncActiveChatDom() {
    const els = chatHostEls.get(activeChatHostId) || {}
    chatlog.value = els.chatlog || null
    if (ctx.askInputEl) ctx.askInputEl.value = els.askInput || null
    attachInput.value = els.attachInput || null
    modelWrap.value = els.modelWrap || null
  }

  function setActiveChatHost(id) {
    const next = id || 'main'
    if (next === activeChatHostId) {
      syncActiveChatDom()
      return
    }
    activeChatHostId = next
    activeChatHost.value = next
    menuOpen.value = false
    menuPanel.value = ''
    syncActiveChatDom()
    resetChatlogStickState()
    nextTick(() => {
      const el = chatlog.value
      if (el && messages.value.length) {
        setChatlogScrollTopProgrammatic(el, el.scrollHeight)
      }
    })
  }

  function registerChatHost(host, els) {
    if (!host) return
    chatHostEls.set(host, els || {})
    if (host === activeChatHostId) syncActiveChatDom()
  }

  function unregisterChatHost(host) {
    if (!host) return
    chatHostEls.delete(host)
    if (host === activeChatHostId) syncActiveChatDom()
  }

  function focusActiveChatInput() {
    const el = ctx.askInputEl && ctx.askInputEl.value
    if (!el) return
    if (typeof el.focus === 'function') {
      el.focus()
      return
    }
    const ta = el.querySelector && el.querySelector('textarea')
    if (ta && typeof ta.focus === 'function') ta.focus()
  }

  const chatlogStickBottom = ref(true)

  const showScrollBottom = ref(false)

  const CHATLOG_REATTACH_PX = 36

  const CHATLOG_BTN_SHOW_PX = 64

  let scrollChatRaf = 0

  let scrollChatForcePending = false

  let chatlogLastTop = 0

  let chatlogAutoScrolling = false

  let chatlogAutoScrollRaf = 0

  let chatlogSmoothUntil = 0

  let chatlogSmoothTimer = 0

  let chatlogTouchY = null

  function chatlogDistFromBottom(el) {
    if (!el) return 0
    return Math.max(0, el.scrollHeight - el.scrollTop - el.clientHeight)
  }

  function syncScrollBottomBtn(el) {
    if (!el || !messages.value.length) {
      showScrollBottom.value = false
      return
    }
    const hasOverflow = (el.scrollHeight - el.clientHeight) > 24
    if (!hasOverflow) {
      chatlogStickBottom.value = true
      showScrollBottom.value = false
      return
    }
    const dist = chatlogDistFromBottom(el)
    showScrollBottom.value = !chatlogStickBottom.value && dist > CHATLOG_BTN_SHOW_PX
  }

  function setChatlogScrollTopProgrammatic(el, top) {
    if (!el) return
    chatlogAutoScrolling = true
    el.scrollTop = top
    chatlogLastTop = el.scrollTop
    if (chatlogAutoScrollRaf) cancelAnimationFrame(chatlogAutoScrollRaf)
    chatlogAutoScrollRaf = requestAnimationFrame(() => {
      chatlogAutoScrollRaf = 0
      chatlogAutoScrolling = false
      if (chatlog.value) chatlogLastTop = chatlog.value.scrollTop
    })
  }

  function clearChatlogSmooth() {
    chatlogSmoothUntil = 0
    if (chatlogSmoothTimer) {
      clearTimeout(chatlogSmoothTimer)
      chatlogSmoothTimer = 0
    }
  }

  function resetChatlogStickState() {
    clearChatlogSmooth()
    chatlogStickBottom.value = true
    showScrollBottom.value = false
    chatlogLastTop = chatlog.value ? chatlog.value.scrollTop : 0
  }

  function unlockChatlogAutoScroll(el) {
    if (scrollChatRaf) {
      cancelAnimationFrame(scrollChatRaf)
      scrollChatRaf = 0
    }
    scrollChatForcePending = false
    if (chatlogSmoothUntil) {
      clearChatlogSmooth()
      if (el) el.scrollTop = el.scrollTop
    }
    chatlogStickBottom.value = false
    syncScrollBottomBtn(el || chatlog.value)
  }

  function onChatlogWheel(e) {
    if (e && e.deltaY < 0) {
      unlockChatlogAutoScroll(chatlog.value)
    }
  }

  function onChatlogTouchStart(e) {
    const t = e && e.touches && e.touches[0]
    chatlogTouchY = t ? t.clientY : null
  }

  function onChatlogTouchMove(e) {
    const t = e && e.touches && e.touches[0]
    if (!t) return
    if (chatlogTouchY !== null && t.clientY > chatlogTouchY + 6) {
      unlockChatlogAutoScroll(chatlog.value)
    }
    chatlogTouchY = t.clientY
  }

  function onChatlogTouchEnd() {
    chatlogTouchY = null
  }

  function onChatlogScroll() {
    const el = chatlog.value
    if (!el) return
    const curTop = el.scrollTop
    const dist = chatlogDistFromBottom(el)
    const movedUp = curTop < chatlogLastTop - 2
    const movedDown = curTop > chatlogLastTop + 1

    if (chatlogSmoothUntil) {
      if (movedUp) {
        unlockChatlogAutoScroll(el)
      } else if (dist <= 8 || performance.now() >= chatlogSmoothUntil) {
        clearChatlogSmooth()
        chatlogStickBottom.value = true
        showScrollBottom.value = false
      }
      chatlogLastTop = curTop
      return
    }

    if (!chatlogAutoScrolling && movedUp) {
      unlockChatlogAutoScroll(el)
      chatlogLastTop = curTop
      return
    }

    if (!chatlogStickBottom.value && dist <= CHATLOG_REATTACH_PX && (movedDown || dist <= 4)) {
      chatlogStickBottom.value = true
      showScrollBottom.value = false
    } else {
      syncScrollBottomBtn(el)
    }
    chatlogLastTop = curTop
  }

  const turns = computed(() => messages.value.filter((m) => m.role === 'user').length)

  let saveChatTimer = null

  watch(() => messages.value.length, (len) => {
    clearTimeout(saveChatTimer)
    saveChatTimer = setTimeout(saveChat, 250)
    if (!len) resetChatlogStickState()
  })

  watch(question, (v) => {
    try { sessionStorage.setItem(CHAT_DRAFT_KEY, v || '') } catch (e) { /* ignore */ }
  })

  watch(chatlog, (el) => {
    resetChatlogStickState()
    if (el && messages.value.length) setChatlogScrollTopProgrammatic(el, el.scrollHeight)
  })

  function scrollChat(force = false) {
    if (force) {
      clearChatlogSmooth()
      chatlogStickBottom.value = true
      showScrollBottom.value = false
      scrollChatForcePending = true
    } else if (!chatlogStickBottom.value) {
      syncScrollBottomBtn(chatlog.value)
      return
    }
    if (scrollChatRaf) return
    scrollChatRaf = requestAnimationFrame(() => {
      scrollChatRaf = 0
      const forced = scrollChatForcePending
      scrollChatForcePending = false
      const el = chatlog.value
      if (!el) return
      if (!forced && !chatlogStickBottom.value) {
        syncScrollBottomBtn(el)
        return
      }
      if (!forced && chatlogSmoothUntil && performance.now() < chatlogSmoothUntil) {
        return
      }
      setChatlogScrollTopProgrammatic(el, el.scrollHeight)
      showScrollBottom.value = false
    })
  }

  function scrollChatToBottom() {
    const el = chatlog.value
    clearChatlogSmooth()
    chatlogStickBottom.value = true
    showScrollBottom.value = false
    scrollChatForcePending = false
    if (scrollChatRaf) {
      cancelAnimationFrame(scrollChatRaf)
      scrollChatRaf = 0
    }
    if (!el) return
    const reduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || chatlogDistFromBottom(el) <= 40) {
      setChatlogScrollTopProgrammatic(el, el.scrollHeight)
      return
    }
    chatlogSmoothUntil = performance.now() + 420
    chatlogLastTop = el.scrollTop
    try {
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
    } catch (e) {
      clearChatlogSmooth()
      setChatlogScrollTopProgrammatic(el, el.scrollHeight)
      return
    }
    chatlogSmoothTimer = setTimeout(() => {
      chatlogSmoothTimer = 0
      chatlogSmoothUntil = 0
      const curEl = chatlog.value
      if (chatlogStickBottom.value && curEl && chatlogDistFromBottom(curEl) > 2) {
        setChatlogScrollTopProgrammatic(curEl, curEl.scrollHeight)
      }
    }, 430)
  }

  function toolDotClass(t) {
    if (!t || t.state === 'running') return 'running'
    if (t.kind === 'think') return 'ok'
    if (t.kind === 'shell' || t.kind === 'browser' || t.kind === 'api' || t.kind === 'web_fetch') {
      if (t.note === '失败' || t.note === '未执行' || (t.exit != null && t.exit !== 0)) return 'none'
      return 'ok'
    }
    if (t.kind === 'web_search') {
      if (t.note === '失败' || (t.exit != null && t.exit !== 0)) return 'none'
      return (Number(t.count) || 0) > 0 ? 'ok' : 'few'
    }
    const n = Number(t.count) || 0
    if (n <= 0) return 'none'
    if (n < 4) return 'few'
    return 'ok'
  }

  function _locToolTxt(s) {
    const str = String(s || '')
    return isEn.value ? translateTextToEn(str) : str
  }

  function toolLabel(t) {
    if (!t) return ''
    if (t.kind === 'think') return t.state === 'running' ? L('Thinking', '思考中') : L('Thought', '已思考')
    if (t.kind === 'read') return L('Read "' + (t.query || '') + '"', '阅读「' + (t.query || '') + '」')
    if (t.kind === 'web_search') {
      const q = _locToolTxt(t.query).replace(/\s+/g, ' ')
      return L('Web Search · ', '联网搜索 · ') + (q.length > 72 ? q.slice(0, 72) + '…' : (q || L('Web', '网页')))
    }
    if (t.kind === 'web_fetch') {
      const q = _locToolTxt(t.query).replace(/\s+/g, ' ')
      return L('Read Page · ', '读取网页 · ') + (q.length > 72 ? q.slice(0, 72) + '…' : (q || L('Page', '页面')))
    }
    if (t.kind === 'api') {
      const q = _locToolTxt(t.query).replace(/\s+/g, ' ')
      return 'API · ' + (q.length > 72 ? q.slice(0, 72) + '…' : (q || L('Request', '请求')))
    }
    if (t.kind === 'browser') {
      const q = _locToolTxt(t.query).replace(/\s+/g, ' ')
      return L('Browser · ', '浏览器 · ') + (q.length > 72 ? q.slice(0, 72) + '…' : (q || L('Action', '操作')))
    }
    if (t.kind === 'shell') {
      const q = String(t.query || '').replace(/\s+/g, ' ')
      return L('Shell ', '终端 ') + (q.length > 72 ? q.slice(0, 72) + '…' : q)
    }
    if (t.kind === 'news') {
      const q = _locToolTxt(t.query).replace(/\s+/g, ' ')
      return L('News · ', '新闻情报 · ') + (q.length > 72 ? q.slice(0, 72) + '…' : (q || L('Query', '检索')))
    }
    if (t.kind === 'market' || t.kind === 'visual') {
      const q = _locToolTxt(t.query).replace(/\s+/g, ' ')
      return q.length > 72 ? q.slice(0, 72) + '…' : (q || (t.kind === 'market' ? L('Market Data', '行情与量化') : L('Chart', '图表')))
    }
    return L('Search "' + _locToolTxt(t.query) + '"', '检索「' + (t.query || '') + '」')
  }

  function toolMeta(t) {
    if (!t || t.kind === 'think') return ''
    if (t.kind === 'web_search') {
      if (t.state !== 'done') return L('Searching…', '搜索中…')
      return _locToolTxt(t.note) || L((Number(t.count) || 0) + ' pages', (Number(t.count) || 0) + ' 条网页')
    }
    if (t.kind === 'web_fetch') {
      if (t.state !== 'done') return L('Reading…', '读取中…')
      return _locToolTxt(t.note) || L('Read', '已读取')
    }
    if (t.kind === 'api' || t.kind === 'news' || t.kind === 'market' || t.kind === 'visual') {
      if (t.state !== 'done') return L('Querying…', '检索中…')
      return _locToolTxt(t.note) || L((Number(t.count) || 0) + ' items', (Number(t.count) || 0) + ' 条')
    }
    if (t.kind === 'browser') {
      if (t.state !== 'done') return L('Running…', '操作中…')
      return _locToolTxt(t.note) || L('Done', '完成')
    }
    if (t.kind === 'shell') {
      if (t.state !== 'done') return L('Running…', '执行中…')
      return _locToolTxt(t.note) || L('Done', '完成')
    }
    if (t.state === 'done') return L((Number(t.count) || 0) + ' chunks', (Number(t.count) || 0) + ' 段')
    return t.kind === 'read' ? L('Reading…', '读取中…') : L('Searching…', '检索中…')
  }

  const SBF_LINE = 24

  const SBF_ROWS = 3

  const SBF_FOCUS = 1

  function sbfFocusIndex(m) {
    const tools = (m && m.tools) || []
    const n = tools.length
    if (n <= 1) return 0
    const last = tools[n - 1]
    if (last && last.state === 'running') return n - 2
    return n - 1
  }

  function sbfWindowH(m) {
    const n = ((m && m.tools) || []).length
    if (!n) return 0
    return SBF_ROWS * SBF_LINE
  }

  function sbfOffset(m) {
    const n = ((m && m.tools) || []).length
    if (!n) return 0
    return (SBF_FOCUS - sbfFocusIndex(m)) * SBF_LINE
  }

  function sbfItemClass(m, j) {
    const d = j - sbfFocusIndex(m)
    if (d === 0) return 'on'
    if (d === 1 || d === -1) return 'near'
    return 'far'
  }

  function finishThink(cur) {
    const list = (cur && cur.tools) || []
    for (let i = list.length - 1; i >= 0; i--) {
      if (list[i].kind === 'think' && list[i].state === 'running') {
        list[i].state = 'done'
        break
      }
    }
    const rSteps = (cur && cur.reasoningSteps) || []
    for (let i = rSteps.length - 1; i >= 0; i--) {
      if (rSteps[i].state === 'running') {
        rSteps[i].state = 'done'
        if (!rSteps[i].durationMs && rSteps[i].startedAt) {
          rSteps[i].durationMs = Math.max(0, Date.now() - rSteps[i].startedAt)
        }
        break
      }
    }
  }

  function collectSources(list) {
    const map = new Map()
    for (const msg of list || []) {
      for (const s of (msg.sources || [])) {
        const n = Number(s && s.n)
        if (!n || map.has(n)) continue
        map.set(n, s)
      }
    }
    return [...map.values()].sort((a, b) => Number(a.n) - Number(b.n))
  }

  const chatSourcesPool = computed(() => collectSources(messages.value))

  const chatSourcesMap = computed(() => new Map(chatSourcesPool.value.map((s) => [String(s.n), s])))

  const chatAllowedSet = computed(() => new Set(chatSourcesPool.value.map((s) => String(s.n))))

  function allChatSources() {
    return chatSourcesPool.value
  }

  function findSource(n, m) {
    const key = String(n)
    const own = (m && m.sources) || []
    const hit = own.find((x) => String(x.n) === key)
    if (hit) return hit
    return chatSourcesMap.value.get(key) || null
  }

  function sourcesCitedIn(text, pool, poolMap) {
    const allowed = poolMap || new Map((pool || allChatSources()).map((s) => [String(s.n), s]))
    const out = []
    const seen = new Set()
    const src = String(text || '')
    const re = /〔(\d+)〕/g
    let m
    while ((m = re.exec(src))) {
      const n = m[1]
      if (seen.has(n)) continue
      const s = allowed.get(n)
      if (s) {
        seen.add(n)
        out.push(s)
      }
    }
    return out
  }

  function displaySources(m) {
    if (!m) return []
    const raw = m.content || ''
    const own = m.sources || []
    const poolLen = chatSourcesPool.value.length
    const key = poolLen + ':' + own.length + ':' + raw.length
    if (m._dispSrc && m._dispSrcKey === key && m._dispSrcRaw === raw) {
      return m._dispSrc
    }
    const cited = sourcesCitedIn(raw, chatSourcesPool.value, chatSourcesMap.value)
    const map = new Map()
    for (const s of cited.concat(own)) {
      const n = Number(s && s.n)
      if (!n || map.has(n)) continue
      map.set(n, s)
    }
    const res = [...map.values()].sort((a, b) => Number(a.n) - Number(b.n))
    m._dispSrc = res
    m._dispSrcKey = key
    m._dispSrcRaw = raw
    return res
  }

  function toggleSrc(m) {
    if (m) m.showSrc = !m.showSrc
  }

  function toggleWebSrc(m) {
    if (m) m.showWebSrc = !m.showWebSrc
  }

  function citedWebCount(m) {
    return ((m && m.webSources) || []).filter((x) => x && x.cited).length
  }

  function sortedWebSources(m) {
    const list = ((m && m.webSources) || []).slice()
    list.sort((a, b) => {
      const ca = a && a.cited ? 1 : 0
      const cb = b && b.cited ? 1 : 0
      if (cb !== ca) return cb - ca
      return (Number(b && b.score) || 0) - (Number(a && a.score) || 0)
    })
    return list
  }

  function webSourceHost(url) {
    try {
      return new URL(String(url || '')).hostname || ''
    } catch (e) {
      return ''
    }
  }

  async function openWebSource(url) {
    if (!url) return
    if (ctx.hasNativeBrowser.value || (ctx.cfg.browser && ctx.browserState.ready)) {
      try {
        await ctx.openNewsInBrowser(url)
        return
      } catch (e) { /* fallback to window.open */ }
    }
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  function attachCitedSources(m) {
    if (!m) return
    const own = m.sources || (m.sources = [])
    for (const s of sourcesCitedIn(m.content, chatSourcesPool.value, chatSourcesMap.value)) {
      if (!own.some((x) => Number(x.n) === Number(s.n))) own.push(s)
    }
  }

  function stripThink(text) {
    return (text || '')
      .replace(/<\s*(think|thinking|reasoning|minimax:thinking)[^>]*>[\s\S]*?<\/\s*\1\s*>/gi, '')
      .replace(/<\s*(think|thinking|reasoning|minimax:thinking)[^>]*>[\s\S]*$/gi, '')
      .replace(/<\|thought\|>[\s\S]*?<\|\/thought\|>/gi, '')
      .replace(/<\|begin_of_thought\|>[\s\S]*?<\|end_of_thought\|>/gi, '')
      .replace(/<\|thought\|>[\s\S]*$/gi, '')
      .replace(/<\|begin_of_thought\|>[\s\S]*$/gi, '')
      .replace(/◁think▷[\s\S]*?◁\/think▷/gi, '')
      .replace(/◁think▷[\s\S]*$/gi, '')
  }

  function citeAllowed(m) {
    if (m && m._noCite) return new Set()
    const allowed = new Set(chatAllowedSet.value)
    const own = (m && m.sources) || []
    for (const s of own) allowed.add(String(s.n))
    const webs = (m && m.webSources) || []
    for (let i = 0; i < webs.length; i++) {
      allowed.add(String(i + 1))
    }
    return allowed
  }

  const md = new Marked({ gfm: true, breaks: true })

  md.use(markedKatex({
    throwOnError: false,
    strict: 'ignore',
    trust: false,
    nonStandard: true,
  }))

  function normalizeTex(src) {
    let out = ''
    let i = 0
    while (i < src.length) {
      if (src.startsWith('```', i) || src[i] === '`') {
        const fence = src.startsWith('```', i)
        const mark = fence ? '```' : '`'
        const end = src.indexOf(mark, i + mark.length)
        const stop = end === -1 ? src.length : end + mark.length
        out += src.slice(i, stop)
        i = stop
        continue
      }
      if (src.startsWith('\\[', i) || src.startsWith('\\(', i)) {
        const open = src.startsWith('\\[', i) ? '\\[' : '\\('
        const close = open === '\\[' ? '\\]' : '\\)'
        const end = src.indexOf(close, i + 2)
        if (end !== -1) {
          const body = src.slice(i + 2, end)
          out += open === '\\[' ? '$$' + body + '$$' : '$' + body + '$'
          i = end + 2
          continue
        }
      }
      out += src[i]
      i += 1
    }
    return out
  }

  function renderMath(tex, display) {
    try {
      return katex.renderToString(tex, {
        displayMode: !!display,
        throwOnError: true,
        strict: 'ignore',
        trust: false,
      })
    } catch (e) {
      return ''
    }
  }

  function fillMath(el, tex, display) {
    const html = renderMath(tex, display)
    if (!html) {
      el.classList.add('md-math-raw')
      el.textContent = (display ? '$$' : '$') + tex + (display ? '$$' : '$')
      return
    }
    el.classList.remove('md-math-raw')
    el.innerHTML = html
  }

  function isCite(n, allowed) {
    if (!allowed || !allowed.size) return false
    return allowed.has(String(n))
  }

  function safeUrl(href) {
    const h = String(href || '').trim()
    if (/^(https?:|mailto:)/i.test(h)) return h
    return ''
  }

  function runKey(marks) {
    return [
      marks.b ? 1 : 0,
      marks.i ? 1 : 0,
      marks.d ? 1 : 0,
      marks.code ? 1 : 0,
      marks.href || '',
      marks.cite ? 1 : 0,
      marks.n || '',
    ].join('\u0001')
  }

  function pushRun(out, text, marks) {
    if (!text) return
    const key = runKey(marks)
    const last = out[out.length - 1]
    if (last && last.kind === 'run' && last.key === key) {
      last.text += text
      return
    }
    out.push({ kind: 'run', key, text, marks })
  }

  function pushPlain(out, text, marks, allowed) {
    if (!text) return
    if (marks.code) {
      pushRun(out, text, marks)
      return
    }
    const re = /〔(\d+)〕/g
    let last = 0
    let m
    while ((m = re.exec(text))) {
      pushRun(out, text.slice(last, m.index), marks)
      if (isCite(m[1], allowed)) pushRun(out, m[0], { ...marks, cite: 1, n: m[1] })
      else pushRun(out, m[0], marks)
      last = m.index + m[0].length
    }
    pushRun(out, text.slice(last), marks)
  }

  function walkInline(tokens, marks, allowed, out) {
    for (const t of tokens || []) {
      if (!t) continue
      if (t.type === 'text' || t.type === 'escape') pushPlain(out, t.text || '', marks, allowed)
      else if (t.type === 'br') out.push({ kind: 'br', key: 'br' })
      else if (t.type === 'strong') walkInline(t.tokens, { ...marks, b: 1 }, allowed, out)
      else if (t.type === 'em') walkInline(t.tokens, { ...marks, i: 1 }, allowed, out)
      else if (t.type === 'del') walkInline(t.tokens, { ...marks, d: 1 }, allowed, out)
      else if (t.type === 'codespan') pushPlain(out, t.text || '', { ...marks, code: 1 }, allowed)
      else if (t.type === 'link') {
        const href = safeUrl(t.href)
        if (href) walkInline(t.tokens || [], { ...marks, href }, allowed, out)
        else pushPlain(out, t.text || '', marks, allowed)
      } else if (t.type === 'image') {
        const href = safeUrl(t.href)
        if (href) out.push({ kind: 'img', key: 'img\u0001' + href, href, alt: t.text || '' })
        else if (t.text) pushPlain(out, t.text, marks, allowed)
      } else if (t.type === 'inlineKatex') {
        out.push({
          kind: 'math',
          key: 'math\u0001' + (t.displayMode ? '1' : '0') + '\u0001' + (t.text || ''),
          tex: t.text || '',
          display: !!t.displayMode,
        })
      } else if (t.type === 'html') pushPlain(out, t.text || '', marks, allowed)
      else if (t.tokens) walkInline(t.tokens, marks, allowed, out)
      else if (t.text) pushPlain(out, t.text, marks, allowed)
    }
  }

  function flattenInline(tokens, allowed) {
    const out = []
    walkInline(tokens, {}, allowed, out)
    return out
  }

  function codeAtoms(text) {
    const out = []
    const lines = String(text || '').split('\n')
    lines.forEach((line, i) => {
      pushRun(out, line, {})
      if (i < lines.length - 1) out.push({ kind: 'br', key: 'br' })
    })
    return out
  }

  function lex(text) {
    try {
      return md.lexer(normalizeTex(text || '')).filter((t) => t && t.type !== 'space' && t.type !== 'def')
    } catch (e) {
      return [{ type: 'paragraph', raw: text || '', text: text || '', tokens: [{ type: 'text', text: text || '' }] }]
    }
  }

  function blockKind(token) {
    if (!token) return ''
    if (token.type === 'heading') return 'h' + (token.depth || 1)
    if (token.type === 'list') return token.ordered ? 'ol' : 'ul'
    return token.type
  }

  function settleCharSpan(span) {
    if (!span || !span.parentNode) return
    const ch = span.textContent || ''
    const prev = span.previousSibling
    if (prev && prev.nodeType === 3) {
      prev.nodeValue += ch
      span.remove()
    } else {
      const next = span.nextSibling
      if (next && next.nodeType === 3) {
        next.nodeValue = ch + next.nodeValue
        span.remove()
      } else {
        span.replaceWith(document.createTextNode(ch))
      }
    }
  }

  function makeChar(chunk, animate) {
    if (!animate) return document.createTextNode(chunk)
    const span = document.createElement('span')
    span.className = 'ch ch-in'
    span.textContent = chunk
    span.addEventListener('animationend', () => settleCharSpan(span), { once: true })
    return span
  }

  function appendAnimatedText(el, text) {
    if (!text) return
    // 按短段（词/空白或至多 6 字）批量入场，保留自然换行与上浮观感，减少 4–6 倍 DOM 节点与动画监听
    const parts = text.match(/(\s+|\S{1,6})/g)
    if (!parts) {
      el.appendChild(makeChar(text, true))
      return
    }
    if (parts.length > 18) {
      el.appendChild(document.createTextNode(text))
      return
    }
    const frag = document.createDocumentFragment()
    for (let k = 0; k < parts.length; k++) {
      const seg = parts[k]
      frag.appendChild(/^\s+$/.test(seg) ? document.createTextNode(seg) : makeChar(seg, true))
    }
    el.appendChild(frag)
  }

  function createRun(marks) {
    let el
    if (marks.cite) {
      el = document.createElement('span')
      el.className = 'cite md-run'
      el.dataset.n = marks.n || ''
    } else if (marks.href) {
      el = document.createElement('a')
      el.className = 'md-a md-run'
      el.href = marks.href
      el.target = '_blank'
      el.rel = 'noopener noreferrer'
    } else if (marks.code) {
      el = document.createElement('code')
      el.className = 'md-run'
    } else if (marks.d) {
      el = document.createElement('del')
      el.className = 'md-run'
    } else if (marks.b) {
      el = document.createElement('strong')
      el.className = 'md-run'
    } else if (marks.i) {
      el = document.createElement('em')
      el.className = 'md-run'
    } else {
      el = document.createElement('span')
      el.className = 'md-run'
    }
    if (marks.b && el.tagName !== 'STRONG') el.classList.add('md-b')
    if (marks.i && el.tagName !== 'EM') el.classList.add('md-em')
    if (marks.d && el.tagName !== 'DEL') el.classList.add('md-d')
    if (marks.code && el.tagName !== 'CODE') el.classList.add('md-code')
    return el
  }

  function fillRun(el, text, animate) {
    const s = text || ''
    if (!animate) {
      el.textContent = s
      return
    }
    appendAnimatedText(el, s)
  }

  function patchRunText(el, prevText, nextText, animate) {
    const prev = prevText || ''
    const next = nextText || ''
    if (!animate) {
      if (el.textContent !== next) el.textContent = next
      return
    }
    if (next === prev) return
    if (next.startsWith(prev) && (el.textContent || '') === prev) {
      appendAnimatedText(el, next.slice(prev.length))
      return
    }
    const prevChars = Array.from(prev)
    const nextChars = Array.from(next)
    let common = 0
    const minLen = Math.min(prevChars.length, nextChars.length)
    while (common < minLen && prevChars[common] === nextChars[common]) common++
    el.textContent = nextChars.slice(0, common).join('')
    appendAnimatedText(el, nextChars.slice(common).join(''))
  }

  function createInlineNode(atom, animate) {
    if (atom.kind === 'br') return document.createElement('br')
    if (atom.kind === 'img') {
      const img = document.createElement('img')
      img.className = 'md-img'
      img.src = atom.href
      img.alt = atom.alt || ''
      img.loading = 'lazy'
      return img
    }
    if (atom.kind === 'math') {
      const el = document.createElement('span')
      el.className = 'md-math' + (atom.display ? ' md-math-block' : '')
      fillMath(el, atom.tex, atom.display)
      return el
    }
    const el = createRun(atom.marks || {})
    fillRun(el, atom.text, animate)
    return el
  }

  function sameAtom(a, b) {
    if (!a || !b || a.kind !== b.kind || a.key !== b.key) return false
    if (a.kind === 'run') return a.text === b.text
    if (a.kind === 'img') return a.href === b.href && a.alt === b.alt
    return true
  }

  function patchInline(host, prev, next, animate) {
    if (!host) return
    const caret = [...host.childNodes].find((n) => n.nodeType === 1 && n.classList && n.classList.contains('caret'))
    const nodes = [...host.childNodes].filter((n) => n !== caret)
    const place = (node) => {
      if (caret && caret.parentNode === host) host.insertBefore(node, caret)
      else host.appendChild(node)
    }
    let i = 0
    const n = Math.min(prev.length, next.length)
    while (i < n && sameAtom(prev[i], next[i])) i++
    if (
      i < prev.length && i < next.length && nodes[i] &&
      prev[i].kind === 'run' && next[i].kind === 'run' &&
      prev[i].key === next[i].key &&
      (next[i].text.startsWith(prev[i].text) || prev[i].text.startsWith(next[i].text))
    ) {
      patchRunText(nodes[i], prev[i].text, next[i].text, animate)
      i += 1
    }
    for (let j = nodes.length - 1; j >= i; j--) nodes[j].remove()
    for (let j = i; j < next.length; j++) place(createInlineNode(next[j], animate && j >= prev.length))
  }

  function caretHost(root) {
    const flow = new Set(['P', 'DIV', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'UL', 'OL', 'LI', 'BLOCKQUOTE', 'PRE', 'CODE', 'TABLE', 'THEAD', 'TBODY', 'TR', 'TD', 'TH'])
    let el = root
    for (let guard = 0; guard < 16; guard++) {
      const kids = [...el.children].filter((n) => !n.classList.contains('caret'))
      if (!kids.length) return el
      const last = kids[kids.length - 1]
      if (last.classList.contains('md-run') || last.classList.contains('md-img') || last.classList.contains('md-math') || last.tagName === 'BR' || last.tagName === 'INPUT') return el
      if (!flow.has(last.tagName)) return el
      el = last
    }
    return el
  }

  function blockNodes(parent) {
    return [...parent.children].filter((n) => !n.classList.contains('caret'))
  }

  function insertBlock(parent, el) {
    const caret = parent.querySelector(':scope > .caret')
    if (caret) parent.insertBefore(el, caret)
    else parent.appendChild(el)
  }

  function patchBlocks(parent, prevTokens, nextTokens, animate, allowed) {
    const prev = prevTokens || []
    const next = nextTokens || []
    const nodes = blockNodes(parent)
    let i = 0
    while (
      i < prev.length && i < next.length &&
      blockKind(prev[i]) === blockKind(next[i]) &&
      (prev[i].raw || '') === (next[i].raw || '')
    ) i++
    let idx = i
    if (idx < prev.length && idx < next.length && nodes[idx]) {
      patchBlock(nodes[idx], prev[idx], next[idx], animate, allowed)
      idx += 1
    }
    for (let j = nodes.length - 1; j >= idx; j--) nodes[j].remove()
    for (let j = idx; j < next.length; j++) insertBlock(parent, createBlock(next[j], animate, allowed))
  }

  function patchBlock(el, prev, next, animate, allowed) {
    if (blockKind(prev) !== blockKind(next)) {
      const fresh = createBlock(next, animate, allowed)
      el.replaceWith(fresh)
      return fresh
    }
    if (next.type === 'paragraph' || next.type === 'text' || next.type === 'heading') {
      patchInline(el, flattenInline(prev.tokens, allowed), flattenInline(next.tokens, allowed), animate)
      return el
    }
    if (next.type === 'list') {
      patchList(el, prev, next, animate, allowed)
      return el
    }
    if (next.type === 'blockquote') {
      patchBlocks(el, prev.tokens || [], next.tokens || [], animate, allowed)
      return el
    }
    if (next.type === 'blockKatex') {
      if ((prev.text || '') !== (next.text || '') || !el.querySelector('.katex')) fillMath(el, next.text || '', true)
      return el
    }
    if (next.type === 'code') {
      const code = el.querySelector('code') || el
      patchInline(code, codeAtoms(prev.text || ''), codeAtoms(next.text || ''), animate)
      return el
    }
    if (next.type === 'table') {
      patchTable(el, prev, next, animate, allowed)
      return el
    }
    if (next.type === 'html') {
      const prevAtoms = []
      const nextAtoms = []
      pushPlain(prevAtoms, prev.text || '', {}, allowed)
      pushPlain(nextAtoms, next.text || '', {}, allowed)
      patchInline(el, prevAtoms, nextAtoms, animate)
    }
    return el
  }

  function createBlock(token, animate, allowed) {
    if (token.type === 'paragraph' || token.type === 'text') {
      const el = document.createElement(token.type === 'paragraph' ? 'p' : 'div')
      el.className = token.type === 'paragraph' ? 'md-p' : 'md-line'
      patchInline(el, [], flattenInline(token.tokens, allowed), animate)
      return el
    }
    if (token.type === 'heading') {
      const el = document.createElement('h' + Math.min(6, Math.max(1, token.depth || 2)))
      el.className = 'md-h'
      patchInline(el, [], flattenInline(token.tokens, allowed), animate)
      return el
    }
    if (token.type === 'list') {
      const el = document.createElement(token.ordered ? 'ol' : 'ul')
      if (token.ordered && token.start) el.start = token.start
      patchList(el, { items: [] }, token, animate, allowed)
      return el
    }
    if (token.type === 'blockquote') {
      const el = document.createElement('blockquote')
      el.className = 'md-bq'
      patchBlocks(el, [], token.tokens || [], animate, allowed)
      return el
    }
    if (token.type === 'code') {
      const wrap = document.createElement('div')
      wrap.className = 'md-pre-wrap'
      const pre = document.createElement('pre')
      pre.className = 'md-pre'
      const code = document.createElement('code')
      if (token.lang) code.className = 'lang-' + String(token.lang).replace(/[^\w+-]/g, '')
      pre.appendChild(code)
      patchInline(code, [], codeAtoms(token.text || ''), animate)
      const copyBtn = document.createElement('button')
      copyBtn.type = 'button'
      copyBtn.className = 'md-pre-copy'
      copyBtn.title = '复制代码'
      copyBtn.setAttribute('aria-label', '复制代码')
      const copySvg = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="5.5" y="5.5" width="8" height="8" rx="1.6"/><path d="M3.5 10.5H3a1.5 1.5 0 0 1-1.5-1.5V3A1.5 1.5 0 0 1 3 1.5h6A1.5 1.5 0 0 1 10.5 3v.5"/></svg>'
      const checkSvg = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.2 8.5l3.2 3.2L13 5"/></svg>'
      copyBtn.innerHTML = copySvg
      copyBtn.addEventListener('click', (e) => {
        e.stopPropagation()
        const raw = code.textContent || ''
        if (!raw) return
        Promise.resolve().then(() => navigator.clipboard.writeText(raw)).then(() => {
          copyBtn.classList.add('is-copied')
          copyBtn.innerHTML = checkSvg
          clearTimeout(copyBtn._t)
          copyBtn._t = setTimeout(() => {
            copyBtn.classList.remove('is-copied')
            copyBtn.innerHTML = copySvg
          }, 2000)
        }).catch(() => {})
      })
      wrap.appendChild(pre)
      wrap.appendChild(copyBtn)
      return wrap
    }
    if (token.type === 'hr') return document.createElement('hr')
    if (token.type === 'blockKatex') {
      const el = document.createElement('div')
      el.className = 'md-math md-math-block'
      fillMath(el, token.text || '', true)
      return el
    }
    if (token.type === 'table') return createTable(token, animate, allowed)
    const el = document.createElement('p')
    el.className = 'md-p'
    const atoms = []
    pushPlain(atoms, token.text || token.raw || '', {}, allowed)
    patchInline(el, [], atoms, animate)
    return el
  }

  function patchList(el, prev, next, animate, allowed) {
    if (next.ordered && next.start) el.start = next.start
    const prevItems = prev.items || []
    const nextItems = next.items || []
    const nodes = [...el.children]
    let i = 0
    while (i < prevItems.length && i < nextItems.length && (prevItems[i].raw || '') === (nextItems[i].raw || '')) i++
    let idx = i
    if (idx < prevItems.length && idx < nextItems.length && nodes[idx]) {
      patchItem(nodes[idx], prevItems[idx], nextItems[idx], animate, allowed)
      idx += 1
    }
    for (let j = nodes.length - 1; j >= idx; j--) nodes[j].remove()
    for (let j = idx; j < nextItems.length; j++) el.appendChild(createItem(nextItems[j], animate, allowed))
  }

  function taskBox(item) {
    const box = document.createElement('input')
    box.type = 'checkbox'
    box.disabled = true
    box.checked = !!item.checked
    box.setAttribute('disabled', '')
    if (item.checked) box.setAttribute('checked', '')
    else box.removeAttribute('checked')
    box.tabIndex = -1
    return box
  }

  function createItem(item, animate, allowed) {
    const li = document.createElement('li')
    if (item.task) {
      li.className = 'md-task'
      li.appendChild(taskBox(item))
    }
    const body = document.createElement('div')
    body.className = 'md-li-body'
    patchBlocks(body, [], item.tokens || [], animate, allowed)
    li.appendChild(body)
    return li
  }

  function patchItem(li, prev, next, animate, allowed) {
    const want = !!next.task
    let box = li.querySelector(':scope > input')
    if (want && !box) li.insertBefore(taskBox(next), li.firstChild)
    else if (want && box) box.checked = !!next.checked
    else if (!want && box) box.remove()
    li.classList.toggle('md-task', want)
    let body = li.querySelector(':scope > .md-li-body')
    if (!body) {
      body = document.createElement('div')
      body.className = 'md-li-body'
      li.appendChild(body)
    }
    patchBlocks(body, prev.tokens || [], next.tokens || [], animate, allowed)
  }

  function cellAtoms(cell, allowed) {
    if (cell && cell.tokens) return flattenInline(cell.tokens, allowed)
    const out = []
    pushPlain(out, (cell && cell.text) || '', {}, allowed)
    return out
  }

  function createCell(tag, cell, animate, allowed) {
    const el = document.createElement(tag)
    if (cell && cell.align) el.style.textAlign = cell.align
    patchInline(el, [], cellAtoms(cell, allowed), animate)
    return el
  }

  function createTable(token, animate, allowed) {
    const table = document.createElement('table')
    const thead = document.createElement('thead')
    const hr = document.createElement('tr')
    for (const cell of token.header || []) hr.appendChild(createCell('th', cell, animate, allowed))
    thead.appendChild(hr)
    const body = document.createElement('tbody')
    for (const row of token.rows || []) {
      const tr = document.createElement('tr')
      for (const cell of row) tr.appendChild(createCell('td', cell, animate, allowed))
      body.appendChild(tr)
    }
    table.appendChild(thead)
    table.appendChild(body)
    return table
  }

  function patchTable(el, prev, next, animate, allowed) {
    const prevCols = (prev.header || []).length
    const nextCols = (next.header || []).length
    if (!prevCols || prevCols !== nextCols) {
      el.replaceWith(createTable(next, animate, allowed))
      return
    }
    const ths = [...el.querySelectorAll('thead th')]
    ;(next.header || []).forEach((cell, i) => {
      const prevCell = prev.header && prev.header[i]
      if (prevCell && cell && prevCell.text === cell.text && prevCell.align === cell.align) return
      if (cell && cell.align) ths[i].style.textAlign = cell.align
      patchInline(ths[i], cellAtoms(prevCell, allowed), cellAtoms(cell, allowed), animate)
    })
    const body = el.querySelector('tbody')
    const prevRows = prev.rows || []
    const nextRows = next.rows || []
    const trs = [...body.children]
    let i = 0
    while (i < prevRows.length && i < nextRows.length && prevRows[i].length === nextRows[i].length) {
      const pRow = prevRows[i]
      const nRow = nextRows[i]
      let rowSame = true
      for (let c = 0; c < nRow.length; c++) {
        if (!pRow[c] || !nRow[c] || pRow[c].text !== nRow[c].text || pRow[c].align !== nRow[c].align) {
          rowSame = false
          break
        }
      }
      if (!rowSame) {
        const tds = [...trs[i].children]
        nRow.forEach((cell, c) => {
          if (pRow[c] && cell && pRow[c].text === cell.text && pRow[c].align === cell.align) return
          if (cell && cell.align) tds[c].style.textAlign = cell.align
          patchInline(tds[c], cellAtoms(pRow[c], allowed), cellAtoms(cell, allowed), animate)
        })
      }
      i += 1
    }
    for (let j = trs.length - 1; j >= i; j--) trs[j].remove()
    for (let j = i; j < nextRows.length; j++) {
      const tr = document.createElement('tr')
      for (const cell of nextRows[j]) tr.appendChild(createCell('td', cell, animate, allowed))
      body.appendChild(tr)
    }
  }

  const _renderAnswerWeak = new WeakMap()

  const _renderAnswerLru = new Map()

  function renderAnswer(text, m) {
    let s = text || ''
    if (m && m.role === 'user') {
      s = isEn.value
        ? s.replace(/^【补充条件】/gm, '[Follow-up Details]')
        : s.replace(/^\[Follow-up Details\]/gm, '【补充条件】')
    }
    const poolLen = chatSourcesPool.value.length
    const ownLen = (m && m.sources && m.sources.length) || 0
    const noCite = !!(m && m._noCite)
    const key = `${poolLen}:${ownLen}:${noCite ? 1 : 0}:${s.length}`
    if (m && typeof m === 'object') {
      const hit = _renderAnswerWeak.get(m)
      if (hit && hit.key === key && hit.raw === s) return hit.html
    } else {
      const lruKey = `${key}|${s}`
      if (_renderAnswerLru.has(lruKey)) return _renderAnswerLru.get(lruKey)
    }
    const wrap = document.createElement('div')
    patchBlocks(wrap, [], lex(stripThink(s)), false, citeAllowed(m))
    const html = wrap.innerHTML
    if (m && typeof m === 'object') {
      _renderAnswerWeak.set(m, { key, raw: s, html })
    } else {
      const lruKey = `${key}|${s}`
      if (_renderAnswerLru.size >= 64) _renderAnswerLru.delete(_renderAnswerLru.keys().next().value)
      _renderAnswerLru.set(lruKey, html)
    }
    return html
  }

  // message -> Map<hostId, state>, so the same streamed answer can render in
  // both the homepage chat and the narrow side panel without overwriting.
  const answerHosts = new Map()

  const answerDirty = new Set()

  let answerRaf = 0

  function paintAnswerState(m, st) {
    if (!st || !st.el) return
    const el = st.el
    const live = !!(m.streaming && !m.ask)
    const rawContent = m.content || ''
    const poolLen = chatSourcesPool.value.length
    const ownLen = (m.sources && m.sources.length) || 0
    const cacheKey = poolLen + ':' + ownLen + ':' + rawContent.length

    if (!live && st.ready && st.cacheKey === cacheKey && st.lastContent === rawContent) {
      const caret = el.querySelector('.caret')
      if (caret) caret.remove()
      return
    }
    if (!live && !st.ready && m._asstHtml && m._asstKey === cacheKey && m._asstContent === rawContent) {
      el.innerHTML = m._asstHtml
      st.ready = true
      st.cacheKey = cacheKey
      st.lastContent = rawContent
      return
    }

    const next = lex(stripThink(rawContent))
    patchBlocks(el, st.tokens || [], next, !!(st.ready && live), citeAllowed(m))
    let caret = el.querySelector('.caret')
    if (live) {
      if (!caret) {
        caret = document.createElement('span')
        caret.className = 'caret'
      }
      caretHost(el).appendChild(caret)
    } else {
      if (caret) caret.remove()
      if (!m._asstHtml || m._asstContent !== rawContent || m._asstKey !== cacheKey) {
        el.querySelectorAll('span.ch').forEach(settleCharSpan)
        m._asstHtml = el.innerHTML
        m._asstKey = cacheKey
        m._asstContent = rawContent
      }
    }
    st.tokens = next
    st.ready = true
    st.cacheKey = cacheKey
    st.lastContent = rawContent
  }

  function paintAnswer(m) {
    const hosts = answerHosts.get(m)
    if (!hosts) return
    for (const st of hosts.values()) paintAnswerState(m, st)
  }

  function flushAnswers() {
    answerRaf = 0
    const list = [...answerDirty]
    answerDirty.clear()
    for (const m of list) paintAnswer(m)
  }

  function scheduleAnswer(m) {
    if (!m) return
    answerDirty.add(m)
    if (!answerRaf) answerRaf = requestAnimationFrame(flushAnswers)
  }

  function bindAnswer(m, el, host = 'main') {
    const key = host || 'main'
    let hosts = answerHosts.get(m)
    if (!el) {
      if (hosts) {
        hosts.delete(key)
        if (!hosts.size) answerHosts.delete(m)
      }
      return
    }
    if (!hosts) {
      hosts = new Map()
      answerHosts.set(m, hosts)
    }
    for (const [other, otherHosts] of answerHosts) {
      if (other === m) continue
      for (const [h, st] of otherHosts) {
        if (st.el === el) otherHosts.delete(h)
      }
      if (!otherHosts.size) answerHosts.delete(other)
    }
    const st = hosts.get(key)
    if (st && st.el === el) {
      if (m.streaming || st.lastContent !== (m.content || '')) scheduleAnswer(m)
      return
    }
    const nextState = { el, tokens: [], ready: false, cacheKey: '', lastContent: '' }
    hosts.set(key, nextState)
    paintAnswerState(m, nextState)
  }

  function blockDelay(i) {
    const n = Math.min(Number(i) || 0, 12)
    return { animationDelay: (n * 40) + 'ms' }
  }

  function msgDelay(i, total) {
    const start = Math.max(0, (Number(total) || 0) - 4)
    if (i < start) return undefined
    return { animationDelay: ((i - start) * 35) + 'ms' }
  }

  const hoveredCitation = ref(null)
  let _citeHideTimer = null

  function keepCitationOpen() {
    if (_citeHideTimer) {
      clearTimeout(_citeHideTimer)
      _citeHideTimer = null
    }
  }

  function closeCitationSoon() {
    keepCitationOpen()
    _citeHideTimer = setTimeout(() => {
      hoveredCitation.value = null
    }, 180)
  }

  function onAnswerMouseover(e, m) {
    const t = e.target && e.target.closest ? e.target.closest('.cite') : null
    if (!t) return
    keepCitationOpen()
    const numStr = t.getAttribute('data-n')
    const rect = t.getBoundingClientRect()
    const cardW = 320
    const x = Math.max(12, Math.min(rect.left, (window.innerWidth || 1280) - cardW - 12))
    const placeAbove = rect.bottom + 180 > (window.innerHeight || 800)
    const y = placeAbove ? Math.max(12, rect.top - 148) : (rect.bottom + 6)

    const s = findSource(numStr, m)
    if (s && s.doc_id) {
      const loc = [s.doc_no, s.article, s.page ? `P.${s.page}` : ''].filter(Boolean).join(' · ')
      hoveredCitation.value = {
        kind: 'doc',
        title: s.title || s.doc_no || `〔${numStr}〕`,
        meta: loc,
        snippet: s.text || '',
        raw: s,
        x,
        y,
      }
      return
    }
    const idx = Number(numStr) - 1
    const webs = sortedWebSources(m)
    const ws = (idx >= 0 && (webs[idx] || ((m && m.webSources) || [])[idx])) || null
    if (ws && ws.url) {
      hoveredCitation.value = {
        kind: 'web',
        title: ws.title || ws.url,
        meta: [ws.site || webSourceHost(ws.url), ws.date].filter(Boolean).join(' · '),
        snippet: ws.snippet || '',
        raw: ws,
        x,
        y,
      }
    }
  }

  function onAnswerMouseout(e) {
    const t = e.target && e.target.closest ? e.target.closest('.cite') : null
    if (t) closeCitationSoon()
  }

  function openHoveredCitation(cit) {
    if (!cit) return
    hoveredCitation.value = null
    if (cit.kind === 'doc' && cit.raw && cit.raw.doc_id) {
      ctx.openDoc(cit.raw.doc_id, cit.raw.chunk_id)
    } else if (cit.kind === 'web' && cit.raw && cit.raw.url) {
      openWebSource(cit.raw.url)
    }
  }

  function regenerateAssistantMsg(msgIndex) {
    if (asking.value) return
    const list = messages.value
    if (!Array.isArray(list) || msgIndex < 0 || msgIndex >= list.length) return
    let userIdx = -1
    for (let i = msgIndex - 1; i >= 0; i--) {
      if (list[i] && list[i].role === 'user') {
        userIdx = i
        break
      }
    }
    if (userIdx < 0) return
    const userMsg = list[userIdx]
    const promptText = String(userMsg.content || '').trim()
    if (!promptText) return
    list.splice(userIdx)
    question.value = promptText
    nextTick(() => send())
  }

  function onAnswerClick(e, m) {
    const t = e.target.closest('.cite')
    if (!t) return
    const numStr = t.getAttribute('data-n')
    const s = findSource(numStr, m)
    if (s && s.doc_id) {
      m.showSrc = true
      ctx.openDoc(s.doc_id, s.chunk_id)
      return
    }
    const idx = Number(numStr) - 1
    const webs = sortedWebSources(m)
    const ws = (idx >= 0 && (webs[idx] || ((m && m.webSources) || [])[idx])) || null
    if (ws && ws.url) {
      m.showWebSrc = true
      openWebSource(ws.url)
      return
    }
    message.info('未找到引用 〔' + numStr + '〕 对应的文档或网页来源')
  }

  function onEnter(e) {
    if (e.shiftKey) return
    e.preventDefault()
    send()
  }

  function stopRun(id) {
    const ctrl = id && runs.get(id)
    if (ctrl) ctrl.abort()
  }

  function stopAsk() {
    stopRun(chatId.value)
  }

  function newChat(opts = {}) {
    const stay = opts && opts.stay !== undefined ? !!opts.stay : activeChatHostId === 'rail'
    saveChat()
    flushPersistConversations(false)
    // 若顶部已经存在一个空白的新对话草稿，直接切过去；否则新建一个会话项保留在会话列表中
    const existingDraft = conversations.value.find((c) => c && c._isDraft && !computeHasBody(c._live) && !computeHasBody(c.messages))
    if (existingDraft) {
      chatId.value = existingDraft.id
      messages.value = liveOf(existingDraft)
    } else {
      const c = {
        id: newChatId(),
        title: '新对话',
        titleReady: false,
        createdAt: Date.now(),
        updatedAt: Date.now(),
        activeAt: Date.now(),
        pinned: false,
        pinnedAt: 0,
        messages: [],
        _isDraft: true,
      }
      conversations.value.unshift(c)
      const inserted = conversations.value[0]
      chatId.value = inserted.id
      messages.value = liveOf(inserted)
    }
    question.value = ''
    attachments.value = []
    asking.value = false
    resetChatlogStickState()
    try { localStorage.setItem(CHAT_ID_KEY, chatId.value) } catch (e) { /* ignore */ }
    if (!stay) ctx.tab.value = 'ask'
  }

  function restoreConversationsSnapshot(entries, prevChatId, extraRestore) {
    const sorted = (entries || []).slice().sort((a, b) => a.index - b.index)
    const next = conversations.value.slice()
    const restoredIds = []
    for (const { conv, index } of sorted) {
      if (!conv || !conv.id) continue
      pendingDeleteIds.delete(conv.id)
      restoredIds.push(conv.id)
      if (next.some((x) => x.id === conv.id)) continue
      next.splice(Math.min(index, next.length), 0, conv)
    }
    conversations.value = next
    if (prevChatId) {
      const active = conversations.value.find((x) => x.id === prevChatId)
      if (active) {
        chatId.value = active.id
        messages.value = liveOf(active)
        asking.value = runs.has(active.id)
        try { localStorage.setItem(CHAT_ID_KEY, active.id) } catch (e) { /* ignore */ }
        resetChatlogStickState()
        if (messages.value.length) scrollChat(true)
      }
    }
    if (typeof extraRestore === 'function') extraRestore()
    flushPersistConversations(false, false, restoredIds)
  }

  function closeSessionTab(c) {
    if (!c) return
    const idx = conversations.value.findIndex((x) => x.id === c.id)
    if (idx < 0) return
    const prevChatId = chatId.value
    const label = clipUndoLabel(c.title || '新对话')
    if (c._isDraft && !computeHasBody(c._live) && !computeHasBody(c.messages)) {
      conversations.value = conversations.value.filter((x) => x.id !== c.id)
      if (chatId.value === c.id) {
        const next = conversations.value[0]
        chatId.value = next ? next.id : ''
        messages.value = next ? liveOf(next) : []
        resetChatlogStickState()
        if (messages.value.length) scrollChat(true)
      }
      pushUndoToast({
        message: `会话「${label}」已被关闭`,
        onUndo() {
          restoreConversationsSnapshot([{ conv: c, index: idx }], prevChatId)
        },
      })
      return
    }
    stopRun(c.id)
    clearSaveTimer(c.id)
    delete runningIds[c.id]
    pendingDeleteIds.add(c.id)
    conversations.value = conversations.value.filter((x) => x.id !== c.id)
    delete histPicked[c.id]
    if (chatId.value === c.id) {
      const next = conversations.value[0]
      chatId.value = next ? next.id : ''
      messages.value = next ? liveOf(next) : []
      asking.value = next ? runs.has(next.id) : false
      resetChatlogStickState()
      if (messages.value.length) scrollChat(true)
    }
    pushUndoToast({
      message: `会话「${label}」已被关闭`,
      onUndo() {
        restoreConversationsSnapshot([{ conv: c, index: idx }], prevChatId)
      },
      onCommit({ flush }) {
        commitDeleteIds([c.id], flush)
      },
    })
  }

  function clearChat() {
    const id = chatId.value
    const idx = id ? conversations.value.findIndex((c) => c.id === id) : -1
    const target = idx >= 0 ? conversations.value[idx] : null
    const prevQuestion = question.value
    const prevAttachments = attachments.value.slice()
    if (!target && !prevQuestion && !prevAttachments.length) return
    stopRun(id)
    clearSaveTimer(id)
    delete runningIds[id]
    if (target && target.id) pendingDeleteIds.add(target.id)
    chatId.value = ''
    if (id) {
      conversations.value = conversations.value.filter((c) => c.id !== id)
      delete histPicked[id]
    }
    const next = conversations.value[0]
    chatId.value = next ? next.id : ''
    messages.value = next ? liveOf(next) : []
    question.value = ''
    attachments.value = []
    asking.value = false
    resetChatlogStickState()
    if (messages.value.length) scrollChat(true)
    try {
      if (chatId.value) localStorage.setItem(CHAT_ID_KEY, chatId.value)
      else localStorage.removeItem(CHAT_ID_KEY)
      sessionStorage.removeItem(CHAT_KEY)
      sessionStorage.removeItem(CHAT_DRAFT_KEY)
    } catch (e) { /* ignore */ }
    const label = clipUndoLabel((target && target.title) || '当前对话')
    pushUndoToast({
      message: `对话「${label}」已被删除`,
      onUndo() {
        restoreConversationsSnapshot(
          target ? [{ conv: target, index: idx }] : [],
          target ? id : '',
          () => {
            question.value = prevQuestion
            attachments.value = prevAttachments
          },
        )
      },
      onCommit({ flush }) {
        if (target && target.id) commitDeleteIds([target.id], flush)
      },
    })
  }

  const allSessionChats = computed(() => {
    const rows = conversations.value.filter(chatHasBody)
    const pinned = rows.filter((c) => c.pinned).sort((a, b) => (b.pinnedAt || 0) - (a.pinnedAt || 0))
    const rest = rows.filter((c) => !c.pinned).sort((a, b) => (b.activeAt || b.createdAt || 0) - (a.activeAt || a.createdAt || 0))
    return pinned.concat(rest)
  })

  const filteredSessionChats = computed(() => {
    const qStr = (histSearchQuery.value || '').trim().toLowerCase()
    if (!qStr) return allSessionChats.value
    return allSessionChats.value.filter((c) => {
      if ((c.title || '').toLowerCase().includes(qStr)) return true
      const list = c._live || c.messages || []
      return list.some((m) => (m.content || '').toLowerCase().includes(qStr))
    })
  })

  const pinnedSessionChats = computed(() => allSessionChats.value.filter((c) => c.pinned))

  const unpinnedSessionChats = computed(() => allSessionChats.value.filter((c) => !c.pinned))

  const pinnedFilteredChats = computed(() => filteredSessionChats.value.filter((c) => c.pinned))

  const unpinnedFilteredChats = computed(() => filteredSessionChats.value.filter((c) => !c.pinned))

  function togglePinSessionById(id) {
    const target = conversations.value.find((c) => c.id === id)
    if (!target) return
    target.pinned = !target.pinned
    target.pinnedAt = target.pinned ? Date.now() : 0
    persistConversations()
  }

  function deleteSessionById(id) {
    if (!id) return
    const idx = conversations.value.findIndex((c) => c.id === id)
    if (idx < 0) return
    const target = conversations.value[idx]
    const prevChatId = chatId.value
    stopRun(id)
    clearSaveTimer(id)
    delete runningIds[id]
    delete histPicked[id]
    pendingDeleteIds.add(id)
    conversations.value = conversations.value.filter((c) => c.id !== id)
    if (chatId.value === id) {
      const next = conversations.value[0]
      chatId.value = next ? next.id : ''
      messages.value = next ? liveOf(next) : []
      asking.value = next ? runs.has(next.id) : false
      try {
        if (chatId.value) localStorage.setItem(CHAT_ID_KEY, chatId.value)
        else localStorage.removeItem(CHAT_ID_KEY)
      } catch (e) { /* ignore */ }
    }
    const label = clipUndoLabel(target.title || '新对话')
    pushUndoToast({
      message: `对话「${label}」已被删除`,
      onUndo() {
        restoreConversationsSnapshot([{ conv: target, index: idx }], prevChatId)
      },
      onCommit({ flush }) {
        commitDeleteIds([id], flush)
      },
    })
  }

  const PDF_ZOOM_ITEMS = [
    { key: '0.6', label: '60%' },
    { key: '0.75', label: '75%' },
    { key: '1', label: '适应宽度' },
    { key: '1.25', label: '125%' },
    { key: '1.5', label: '150%' },
    { key: '2', label: '200%' },
  ]

  function docOpItems(record) {
    const items = [
      { key: 'edit_meta', label: '编辑属性 / 归类' },
      { key: 'update', label: '重新上传文件' },
    ]
    if (record && record.doc_type === 'regulation') {
      items.push({ type: 'divider' })
      if (record.status !== '现行') items.push({ key: '现行', label: '标为现行' })
      if (record.status !== '试行') items.push({ key: '试行', label: '标为试行' })
      if (record.status !== '已废止') items.push({ key: '已废止', label: '标为废止' })
    }
    items.push({ type: 'divider' })
    items.push({ key: 'delete', label: '删除', danger: true })
    return items
  }

  function convTurnCount(c) {
    if (!c) return 0
    const list = c._live || c.messages || []
    return Math.max(1, list.filter((m) => m && m.role === 'user').length)
  }

  function convRelTime(ts) {
    if (!ts) return '刚刚'
    const diffSec = Math.max(0, Math.floor((Date.now() - Number(ts)) / 1000))
    if (diffSec < 60) return '刚刚'
    const mins = Math.floor(diffSec / 60)
    if (mins < 60) return mins + '分钟'
    const hrs = Math.floor(mins / 60)
    if (hrs < 24) return hrs + '小时'
    const days = Math.floor(hrs / 24)
    return days + '天'
  }

  const histGroups = computed(() => {
    const rows = conversations.value.filter(chatHasBody)
    const pinned = rows.filter((c) => c.pinned).sort((a, b) => (b.pinnedAt || 0) - (a.pinnedAt || 0))
    const rest = rows.filter((c) => !c.pinned).sort((a, b) => (b.activeAt || b.createdAt || 0) - (a.activeAt || a.createdAt || 0))
    const buckets = { today: [], yesterday: [], week: [], month: [], older: [] }
    rest.forEach((c) => buckets[histBucket(c.activeAt || c.createdAt)].push(c))
    const map = { pin: pinned, ...buckets }
    return ['pin', 'today', 'yesterday', 'week', 'month', 'older']
      .filter((k) => map[k].length)
      .map((k) => ({ key: k, label: HIST_LABELS[k], items: map[k] }))
  })

  const histPickCount = computed(() => Object.keys(histPicked).length)

  const histPaneTitle = computed(() => {
    if (histMode.value === 'browse') return '历史对话'
    return histPickCount.value ? ('已选择 ' + histPickCount.value + ' 个对话') : '选择对话'
  })

  const histPinLabel = computed(() => {
    const ids = Object.keys(histPicked)
    if (!ids.length) return '置顶'
    const rows = conversations.value.filter((c) => histPicked[c.id])
    return rows.length && rows.every((c) => c.pinned) ? '取消置顶' : '置顶'
  })

  function clearPicks() {
    Object.keys(histPicked).forEach((k) => delete histPicked[k])
  }

  function togglePick(id) {
    if (histPicked[id]) delete histPicked[id]
    else histPicked[id] = true
  }

  function closeHistManage() {
    histMode.value = ''
    clearPicks()
  }

  function openHistManage() {
    if (!histGroups.value.length) return
    clearPicks()
    if (ctx.chatSiderOpen) ctx.chatSiderOpen.value = true
    histMode.value = 'manage'
  }

  function openHistBrowse() {
    if (ctx.chatSiderOpen) ctx.chatSiderOpen.value = true
    histMode.value = 'browse'
  }

  function openHistChat(c, opts = {}) {
    if (!c) return
    const stay = opts && opts.stay !== undefined ? !!opts.stay : activeChatHostId === 'rail'
    if (c.id !== chatId.value) {
      saveChat()
      flushPersistConversations(false)
      chatId.value = c.id
      messages.value = liveOf(c)
      asking.value = runs.has(c.id)
      try { localStorage.setItem(CHAT_ID_KEY, c.id) } catch (e) { /* ignore */ }
    }
    if (!stay) ctx.tab.value = 'ask'
    if (histMode.value === 'browse') histMode.value = ''
    scrollChat(true)
  }

  function onHistRow(c) {
    if (histMode.value === 'manage') togglePick(c.id)
    else openHistChat(c)
  }

  function pinPicked() {
    const ids = Object.keys(histPicked)
    if (!ids.length) return
    const rows = conversations.value.filter((c) => histPicked[c.id])
    const unpin = rows.length && rows.every((c) => c.pinned)
    const now = Date.now()
    rows.forEach((c) => {
      c.pinned = !unpin
      c.pinnedAt = unpin ? 0 : now
    })
    persistConversations()
  }

  function deletePicked() {
    const ids = Object.keys(histPicked)
    if (!ids.length) return
    const drop = new Set(ids)
    const entries = []
    conversations.value.forEach((conv, index) => {
      if (drop.has(conv.id)) entries.push({ conv, index })
    })
    if (!entries.length) return
    const prevChatId = chatId.value
    const prevQuestion = question.value
    ids.forEach((id) => {
      stopRun(id)
      clearSaveTimer(id)
      pendingDeleteIds.add(id)
    })
    const killing = drop.has(chatId.value)
    conversations.value = conversations.value.filter((c) => !drop.has(c.id))
    ids.forEach((id) => {
      delete histPicked[id]
      delete runningIds[id]
    })
    if (killing) {
      const next = conversations.value[0]
      chatId.value = next ? next.id : ''
      messages.value = next ? liveOf(next) : []
      question.value = ''
      asking.value = next ? runs.has(next.id) : false
      try {
        if (chatId.value) localStorage.setItem(CHAT_ID_KEY, chatId.value)
        else localStorage.removeItem(CHAT_ID_KEY)
      } catch (e) { /* ignore */ }
    }
    if (!conversations.value.some(chatHasBody)) closeHistManage()
    const delIds = entries.map((e) => e.conv.id).filter(Boolean)
    const msgText = entries.length === 1
      ? `对话「${clipUndoLabel(entries[0].conv.title || '新对话')}」已被删除`
      : `${entries.length} 个对话已被删除`
    pushUndoToast({
      message: msgText,
      onUndo() {
        restoreConversationsSnapshot(entries, killing ? prevChatId : '', () => {
          if (killing && prevQuestion) question.value = prevQuestion
        })
      },
      onCommit({ flush }) {
        commitDeleteIds(delIds, flush)
      },
    })
  }

  function ensureChat(text) {
    let c = conversations.value.find((x) => x.id === chatId.value)
    if (!c) {
      const raw = {
        id: newChatId(),
        title: fallbackTitle(text) || '新对话',
        titleReady: false,
        createdAt: Date.now(),
        updatedAt: Date.now(),
        activeAt: Date.now(),
        pinned: false,
        pinnedAt: 0,
        messages: [],
      }
      conversations.value.unshift(raw)
      c = conversations.value[0]
      chatId.value = c.id
      messages.value = liveOf(c)
    } else {
      c._isDraft = false
      if (!c._live) messages.value = liveOf(c)
      else if (messages.value !== c._live) messages.value = c._live
      if (!c.titleReady && (!c.title || c.title === '新对话')) {
        const t = fallbackTitle(text)
        if (t) c.title = t
      }
    }
    try { localStorage.setItem(CHAT_ID_KEY, c.id) } catch (e) { /* ignore */ }
  }

  let titleSeq = 0

  async function scheduleTitle(id) {
    const c = conversations.value.find((x) => x.id === id)
    if (!c || c.titleReady) return
    const questionText = firstUserText(c.messages)
    const answerText = firstAnswerText(c.messages)
    if (!questionText || !answerText) return
    const seq = ++titleSeq
    try {
      const r = await api.post('/api/chat/title', {
        question: questionText.slice(0, 500),
        answer: answerText.slice(0, 800),
        provider_id: ctx.cfg.provider_id,
        model: ctx.cfg.model,
      })
      if (seq !== titleSeq) return
      const cur = conversations.value.find((x) => x.id === id)
      if (!cur || cur.titleReady) return
      if (r && r.summarized && r.title) {
        cur.title = String(r.title).trim()
        cur.titleReady = true
        persistConversations()
      }
    } catch (e) { /* 保留第一问摘录 */ }
  }

  function askExample(s) {
    question.value = s
    send()
  }

  function askPicked(m, q, oid) {
    const p = m.ask && m.ask.picks && m.ask.picks[q.id]
    return !!(p && (p.ids || []).includes(oid))
  }

  function askOtherOn(m, q) {
    const p = m.ask && m.ask.picks && m.ask.picks[q.id]
    return !!(p && p.other)
  }

  function askCurrentQ(m) {
    const qs = m && m.ask && m.ask.questions
    if (!qs || !qs.length) return null
    const i = Math.min(Math.max(m.ask.step || 0, 0), qs.length - 1)
    return qs[i]
  }

  function askCurrentQs(m) {
    const q = askCurrentQ(m)
    return q ? [q] : []
  }

  function askLastStep(m) {
    const qs = m && m.ask && m.ask.questions
    return !!(qs && qs.length && (m.ask.step || 0) >= qs.length - 1)
  }

  function askStepDone(m) {
    const q = askCurrentQ(m)
    if (!q || !m.ask || m.ask.submitted) return false
    const p = m.ask.picks[q.id] || { ids: [], other: false }
    if (p.other) return !!(m.ask.otherText[q.id] || '').trim()
    return (p.ids || []).length > 0
  }

  function canSubmitAsk(m) {
    const ask = m && m.ask
    if (!ask || ask.submitted || !(ask.questions || []).length) return false
    return ask.questions.every((q) => {
      const p = ask.picks[q.id] || { ids: [], other: false }
      if (p.other) return !!(ask.otherText[q.id] || '').trim()
      return (p.ids || []).length > 0
    })
  }

  function prevAsk(m) {
    if (!m.ask || m.ask.submitted) return
    if ((m.ask.step || 0) <= 0) return
    m.ask._dir = -1
    m.ask.step -= 1
  }

  function nextAsk(m) {
    if (!askStepDone(m) || asking.value) return
    if (askLastStep(m)) {
      submitAsk(m)
      return
    }
    m.ask._dir = 1
    m.ask.step = (m.ask.step || 0) + 1
    scrollChat(true)
  }

  function toggleAskOpt(m, q, o) {
    if (!m.ask || m.ask.submitted) return
    const p = m.ask.picks[q.id]
    if (!p) return
    if (q.allow_multiple) {
      p.other = false
      p.ids = p.ids.includes(o.id)
        ? p.ids.filter((id) => id !== o.id)
        : p.ids.concat(o.id)
    } else {
      p.ids = [o.id]
      p.other = false
    }
    touchConv(chatId.value)
  }

  function pickAskOther(m, q) {
    if (!m.ask || m.ask.submitted) return
    const p = m.ask.picks[q.id]
    if (!p) return
    if (q.allow_multiple) {
      p.other = !p.other
    } else {
      p.ids = []
      p.other = true
    }
    touchConv(chatId.value)
  }

  function formatAskReply(m) {
    const lines = [L('[Follow-up Details]', '【补充条件】')]
    for (const q of m.ask.questions) {
      const p = m.ask.picks[q.id] || { ids: [], other: false }
      const labels = []
      for (const id of p.ids || []) {
        const o = (q.options || []).find((x) => x.id === id)
        if (o) labels.push(o.label)
      }
      if (p.other) {
        const t = (m.ask.otherText[q.id] || '').trim()
        if (t) labels.push(t)
      }
      lines.push(q.prompt + '：' + labels.join('、'))
    }
    return lines.join('\n')
  }

  function submitAsk(m) {
    if (!canSubmitAsk(m) || asking.value) return
    m.ask.submitted = true
    send(formatAskReply(m))
  }

  function packUser(text, files) {
    const parts = []
    for (const f of files || []) {
      if (f.state && f.state !== 'ready') continue
      if (!(f.text || '').trim()) continue
      parts.push('【附件：' + f.name + '】\n' + f.text)
    }
    if (text) parts.push(text)
    return parts.join('\n\n')
  }

  async function send(preset) {
    if (arming) return
    const isSilentContinue = Boolean(preset && typeof preset === 'object' && preset._silentContinue)
    const isQueuedObj = preset && typeof preset === 'object' && preset._queued
    const homeId = (isQueuedObj && preset.convId) || chatId.value
    if (homeId && runs.has(homeId)) {
      if (isQueuedObj || isSilentContinue) return
      const rawFollow = (typeof preset === 'string' ? preset : (question.value || '')).trim()
      const hasAttach = attachments.value.length > 0
      const hasCited = ctx.citedNews.value.length > 0
      if (!rawFollow && !hasAttach && !hasCited) return
      if (!pendingFollowups[homeId]) pendingFollowups[homeId] = []
      const item = {
        _queued: true,
        id: newChatId(),
        convId: homeId,
        text: rawFollow,
        attachments: attachments.value.slice(),
        citedNews: ctx.citedNews.value.slice(),
      }
      question.value = ''
      attachments.value = []
      ctx.citedNews.value = []
      if (ctx.cfg.followup_mode === 'queue') {
        pendingFollowups[homeId].push(item)
        message.info(L('Added to queue', '已加入等待队列'))
      } else {
        pendingFollowups[homeId].unshift(item)
        stopRun(homeId)
      }
      return
    }
    arming = true
    let convId = ''
    let cur = null
    let ctrl = null
    let hist = null
    let priorSources = null
    try {
    if (isSilentContinue) {
      convId = chatId.value
      const list = messages.value || []
      const last = list[list.length - 1]
      if (!convId || !last || last.role !== 'assistant' || last.streaming) return
      const conv = conversations.value.find((x) => x.id === convId)
      if (conv) {
        if (!conv._live) conv._live = messages.value
        else if (messages.value !== conv._live) messages.value = conv._live
      }
      cur = last
      const prevText = (cur.content || '').trim()
      cur.interrupted = false
      cur.stopped = false
      cur.error = ''
      cur.streaming = true
      cur._convId = convId
      cur._resumePrefix = prevText ? cur.content : ''
      cur._resumeJoined = false
      cur._stashedContent = ''
      ctrl = new AbortController()
      runs.set(convId, ctrl)
      runningIds[convId] = true
      asking.value = chatId.value === convId
      scrollChat(true)

      hist = messages.value
        .filter((m) => {
          if (m === cur) return false
          if (m.role === 'user' && ((m.packed || m.content || '').trim() || (m.files && m.files.length))) return true
          if (m.role === 'assistant' && ((m.content || '').trim() || (m.ask && m.ask.questions && m.ask.questions.length))) return true
          return false
        })
        .map((m) => {
          const o = {
            role: m.role,
            content: (m.packed || m.content || '').trim() || (m.ask ? L('Please provide the missing details first.', '请补充关键条件后再作答。') : ''),
          }
          if (m.role === 'user' && m.images && m.images.length) o.images = m.images
          if (m.role === 'assistant' && Array.isArray(m.serverToolCalls) && m.serverToolCalls.length) {
            o.server_tool_calls = m.serverToolCalls
          }
          return o
        })
      if (prevText) {
        const partialAst = { role: 'assistant', content: cur.content }
        if (Array.isArray(cur.serverToolCalls) && cur.serverToolCalls.length) {
          partialAst.server_tool_calls = cur.serverToolCalls
        }
        hist.push(partialAst)
        hist.push({
          role: 'user',
          content: isEn.value
            ? 'Continue seamlessly from where you stopped above. Do not repeat already generated content or add filler preambles.'
            : '请直接从上面的中断处无缝继续输出，不要重复已输出的内容，也不要加“好的/继续”等开场白。',
        })
      }
      if (!hist.length) {
        cur.streaming = false
        runs.delete(convId)
        delete runningIds[convId]
        asking.value = false
        ctrl = null
        return
      }
      priorSources = collectSources(messages.value)
    } else {
    const activeAttachments = isQueuedObj ? (preset.attachments || []) : attachments.value
    if (activeAttachments.some((a) => a.state === 'parsing')) return
    const vision = modelHasVision.value
    for (const a of activeAttachments) {
      if (a.state !== 'ready' || a.kind !== 'image' || vision || !a.file) continue
      a.state = 'parsing'
      a.percent = 2
      a.kind = 'text'
      a.data = ''
      await parseAttach(a.file, a, false)
    }
    if (!isQueuedObj && chatId.value !== homeId) return
    if (activeAttachments.some((a) => a.state === 'parsing')) return
    if (activeAttachments.some((a) => a.state === 'error')) {
      message.warning('有附件未能处理')
      return
    }
    const ready = activeAttachments.filter((a) => a.state === 'ready' && ((a.text || '').trim() || a.kind === 'image'))
    const citedSnapshot = isQueuedObj ? (preset.citedNews || []).slice() : ctx.citedNews.value.slice()
    const rawText = isQueuedObj
      ? (preset.text || '').trim()
      : (typeof preset === 'string' ? preset : (question.value || '')).trim()
    if (!rawText && !ready.length && !citedSnapshot.length) return
    const text = rawText || L('Synthesize the following ' + citedSnapshot.length + ' news items:', '请结合以下 ' + citedSnapshot.length + ' 条新闻进行综合研判：')
    if (!isQueuedObj) {
      question.value = ''
      ctx.citedNews.value = []
    }
    const textFiles = ready.filter((a) => a.kind !== 'image')
    const images = ready.filter((a) => a.kind === 'image').slice(0, 4).map((a) => ({
      name: a.name, mime: a.mime || 'image/jpeg', data: a.data,
    }))
    const files = ready.map((a) => ({ name: a.name, source: a.source || '', text: a.text || '', kind: a.kind || 'text' }))
    if (citedSnapshot.length) {
      files.push(...citedSnapshot.map((cn) => ({ name: `[${L('News', '新闻')}:${cn.lang}] ${newsTitle(cn)}`, source: cn.url || '' })))
    }
    const newsCtx = citedSnapshot.length
      ? citedSnapshot.map((cn, idx) => (
          isEn.value
            ? (`[Cited News ${idx + 1}] (${cn.lang} · ${cn.feed_name} · ${ctx.formatNewsTime(cn.published_at)})\n` +
               `Headline: ${newsTitle(cn)}\n` +
               (cn.title_orig && newsTitle(cn) !== cn.title_orig ? `Original: ${cn.title_orig}\n` : '') +
               `Summary/Body: ${newsContent(cn)}\n` +
               (cn.url ? `URL: ${cn.url}` : ''))
            : (`[引用新闻 ${idx + 1}] (${cn.lang} · ${cn.feed_name} · ${ctx.formatNewsTime(cn.published_at)})\n` +
               `中文标题：${cn.title_zh || cn.title_orig}\n` +
               (cn.title_zh && cn.title_zh !== cn.title_orig ? `原标题：${cn.title_orig}\n` : '') +
               `摘要/正文：${cn.content_zh || cn.summary_zh || cn.summary_orig || ''}\n` +
               (cn.url ? `链接：${cn.url}` : ''))
        )).join('\n\n')
      : ''
    if (!isQueuedObj) attachments.value = []
    if (isQueuedObj && homeId && chatId.value !== homeId) {
      const target = conversations.value.find((x) => x.id === homeId)
      if (target) openHistChat(target)
    }
    ensureChat(text || (files[0] && files[0].name) || '')
    convId = chatId.value
    const conv = conversations.value.find((x) => x.id === convId)
    if (conv) {
      if (!conv._live) conv._live = messages.value
      else if (messages.value !== conv._live) messages.value = conv._live
    }
    const packedPrompt = newsCtx
      ? `${packUser(text, textFiles)}\n\n【用户引用的外部新闻情报】\n${newsCtx}`
      : packUser(text, textFiles)
    messages.value.push({
      id: newChatId(),
      role: 'user',
      content: text,
      files: files.map((f) => ({ name: f.name, source: f.source })),
      images,
      packed: packedPrompt,
    })
    cur = reactive({
      id: newChatId(),
      role: 'assistant',
      content: '',
      sources: [],
      webSources: [],
      serverToolCalls: [],
      tools: [],
      showSrc: false,
      showWebSrc: false,
      streaming: true,
      stopped: false,
      error: '',
      ask: null,
      reasoning: '',
      _convId: convId,
    })
    messages.value.push(cur)
    saveConv(convId)
    ctrl = new AbortController()
    runs.set(convId, ctrl)
    runningIds[convId] = true
    asking.value = chatId.value === convId
    scrollChat(true)

    hist = messages.value
      .filter((m) => {
        if (m === cur) return false
        if (m.role === 'user' && ((m.packed || m.content || '').trim() || (m.files && m.files.length))) return true
        if (m.role === 'assistant' && ((m.content || '').trim() || (m.ask && m.ask.questions && m.ask.questions.length))) return true
        return false
      })
      .map((m) => {
        const o = {
          role: m.role,
          content: (m.packed || m.content || '').trim() || (m.ask ? L('Please provide the missing details first.', '请补充关键条件后再作答。') : ''),
        }
        if (m.role === 'user' && m.images && m.images.length) o.images = m.images
        if (m.role === 'assistant' && Array.isArray(m.serverToolCalls) && m.serverToolCalls.length) {
          o.server_tool_calls = m.serverToolCalls
        }
        return o
      })
    priorSources = collectSources(messages.value)
    }
    } finally {
      arming = false
    }
    if (!ctrl) return

    let ok = true
    try {
      const bwForeground = Boolean(
        ctx.tab.value === 'browser' ||
        (ctx.tab.value === 'ask' && ctx.askBrowserOpen.value)
      )
      const curBwTab = ctx.activeBrowserTab.value
      const browserContext = {
        foreground: bwForeground,
        mode: ctx.tab.value === 'browser' ? 'tab' : (ctx.askBrowserOpen.value ? 'co_panel' : 'hidden'),
        open_source: ctx.browserState.coPanel.openSource || '',
        active_tab: curBwTab ? {
          id: curBwTab.id || '',
          title: curBwTab.title || '',
          url: curBwTab.url || '',
          loading: !!curBwTab.loading,
        } : null,
        tabs: (ctx.browserState.tabs || []).slice(0, 12).map((t) => ({
          id: t.id || '',
          title: t.title || '',
          url: t.url || '',
          loading: !!t.loading,
          active: t.id === ctx.browserState.activeTabId,
        })),
      }
      // Flush any pending K-line hand-drawn edits so backend kline_draw(action='list') reads latest levels
      if (klineDrawingBus && typeof klineDrawingBus.flushAll === 'function') {
        await klineDrawingBus.flushAll().catch(() => {})
      }
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: hist,
          sources: priorSources,
          provider_id: ctx.cfg.provider_id,
          model: ctx.cfg.model,
          effort: ctx.cfg.effort,
          web_search: !!ctx.cfg.web_search,
          browser_context: browserContext,
          chat_surface: activeChatHostId === 'rail' ? 'rail' : 'main',
          session_id: convId,
        }),
        signal: ctrl.signal,
      })
      const ctype = res.headers.get('content-type') || ''
      if (!res.ok || !ctype.includes('event-stream')) {
        const j = await res.json().catch(() => ({}))
        cur.error = j.error || ('请求失败 ' + res.status)
        cur.interrupted = true
        ok = false
      } else {
        await readStream(res, cur)
      }
    } catch (e) {
      if (e && e.name === 'AbortError') {
        cur.stopped = true
        ;(cur.tools || []).forEach((t) => {
          if (t.state === 'running') t.state = 'done'
        })
      } else {
        cur.error = String(e)
        cur.interrupted = true
        ok = false
      }
    } finally {
      if (!cur.content && cur._stashedContent) {
        cur.content = cur._stashedContent
      }
      cur._resumePrefix = ''
      cur._resumeJoined = false
      cur.streaming = false
      scheduleAnswer(cur)
      runs.delete(convId)
      delete runningIds[convId]
      const own = conversations.value.find((x) => x.id === convId)
      attachCitedSources(cur, collectSources((own && own._live) || []))
      saveConv(convId)
      flushPersistConversations(false)
      scheduleTitle(convId)
      if (chatId.value === convId) {
        asking.value = false
        scrollChat()
      }
      const qList = pendingFollowups[convId]
      if (qList && qList.length) {
        const nextItem = qList.shift()
        nextTick(() => send(nextItem))
      }
    }
    if (!ok && !cur.content) cur.showSrc = true
  }

  async function readStream(res, cur) {
    const reader = res.body.getReader()
    const dec = new TextDecoder()
    let buf = ''
    let sawDone = false
    for (;;) {
      const { done, value } = await reader.read()
      if (done) break
      buf += dec.decode(value, { stream: true })
      let idx
      while ((idx = buf.indexOf('\n\n')) >= 0) {
        const raw = buf.slice(0, idx)
        buf = buf.slice(idx + 2)
        const line = raw.split('\n').find((l) => l.startsWith('data:'))
        if (!line) continue
        let ev
        try {
          ev = JSON.parse(line.slice(5).trim())
        } catch (e) {
          continue
        }
        if (ev && ev.type === 'done') sawDone = true
        applyEvent(ev, cur)
      }
    }
    if (!sawDone && !cur.stopped) cur.interrupted = true
  }

  const canContinueChat = computed(() => {
    if (asking.value) return false
    const list = messages.value || []
    if (!list.length) return false
    const last = list[list.length - 1]
    if (!last || last.role !== 'assistant' || last.streaming || last.ask) return false
    return !!(last.interrupted || last.error || last.stopped)
  })

  function continueInterruptedChat() {
    if (asking.value) return
    send({ _silentContinue: true })
  }

  function noteStream(cur) {
    if (!cur || !cur._convId) return
    touchConv(cur._convId)
    if (chatId.value === cur._convId) scrollChat()
  }

  function applyEvent(ev, cur) {
    if (ev.type === 'delta') {
      finishThink(cur)
      let chunk = ev.text || ''
      if (cur._resumePrefix && !cur._resumeJoined && chunk) {
        cur._resumeJoined = true
        const curText = cur.content || ''
        if (curText && !/\n\s*$/.test(curText) && /^\s*(#{1,6}\s|[-*+]\s|\d+\.\s|\||```)/.test(chunk)) {
          chunk = '\n\n' + chunk.replace(/^\s+/, '')
        }
      }
      cur.content += chunk
      scheduleAnswer(cur)
      noteStream(cur)
    } else if (ev.type === 'thinking') {
      if (!Array.isArray(cur.reasoningSteps)) cur.reasoningSteps = []
      const sid = ev.step_id || `think-${cur.reasoningSteps.length}`
      const existing = cur.reasoningSteps.find((x) => x.id === sid)
      if (!existing) {
        cur.reasoningSteps.push({ id: sid, text: '', state: 'running', startedAt: Date.now(), durationMs: 0 })
      } else {
        existing.state = 'running'
      }
      const last = cur.tools[cur.tools.length - 1]
      if (!last || last.kind !== 'think' || last.state !== 'running') {
        cur.tools.push({ kind: 'think', query: '', state: 'running', count: 0 })
      }
      noteStream(cur)
    } else if (ev.type === 'reasoning_delta') {
      if (!Array.isArray(cur.reasoningSteps)) cur.reasoningSteps = []
      const sid = ev.step_id || (cur.reasoningSteps[cur.reasoningSteps.length - 1]?.id) || 'think-0'
      let step = cur.reasoningSteps.find((x) => x.id === sid)
      if (!step) {
        step = { id: sid, text: '', state: 'running', startedAt: Date.now(), durationMs: 0 }
        cur.reasoningSteps.push(step)
      }
      const chunk = ev.text || ''
      if (chunk) {
        step.text += chunk
        cur.reasoning = (cur.reasoning || '') + chunk
      }
      noteStream(cur)
    } else if (ev.type === 'reasoning_done') {
      if (Array.isArray(cur.reasoningSteps)) {
        const sid = ev.step_id
        const step = (sid && cur.reasoningSteps.find((x) => x.id === sid)) || cur.reasoningSteps[cur.reasoningSteps.length - 1]
        if (step) {
          step.state = 'done'
          if (ev.duration_ms != null) step.durationMs = Number(ev.duration_ms) || 0
          else if (!step.durationMs && step.startedAt) step.durationMs = Math.max(0, Date.now() - step.startedAt)
        }
      }
      finishThink(cur)
      noteStream(cur)
    } else if (ev.type === 'reasoning') {
      if (ev.text) {
        cur.reasoning = ev.text
        if (!Array.isArray(cur.reasoningSteps)) cur.reasoningSteps = []
        const sid = ev.step_id || 'think-0'
        const step = cur.reasoningSteps.find((x) => x.id === sid)
        if (step) {
          if (!step.text) step.text = ev.text
          step.state = 'done'
        } else {
          cur.reasoningSteps.push({ id: sid, text: ev.text, state: 'done', startedAt: 0, durationMs: 0 })
        }
      }
      finishThink(cur)
    } else if (ev.type === 'reset') {
      if (cur._resumePrefix) {
        cur.content = cur._resumePrefix.trimEnd() + '\n\n'
        cur._resumeJoined = true
      } else if ((cur.content || '').trim().length >= 60) {
        cur.content = cur.content.trimEnd() + '\n\n'
      } else {
        if ((cur.content || '').trim()) cur._stashedContent = cur.content
        cur.content = ''
      }
      scheduleAnswer(cur)
    } else if (ev.type === 'tool') {
      finishThink(cur)
      const a = ev.args || {}
      const kind = (ev.name === 'read_doc' || ev.name === 'read_regulation')
        ? 'read'
        : ev.name === 'web_search'
          ? 'web_search'
          : ev.name === 'web_fetch'
            ? 'web_fetch'
            : ev.name === 'pwsh'
              ? 'shell'
              : ev.name === 'browser'
                ? 'browser'
                : ev.name === 'call_api'
                  ? 'api'
                  : ['search_news', 'entity_brief', 'news_digest'].includes(ev.name)
                    ? 'news'
                    : ['market_query', 'macro_query', 'quant_backtest', 'quant_factor_eval'].includes(ev.name)
                      ? 'market'
                      : ['render_visual', 'manage_widget', 'chart_control', 'kline_draw'].includes(ev.name)
                        ? 'visual'
                        : 'search'
      cur.tools.push({
        kind,
        callId: ev.call_id || '',
        action: a.action || '',
        query: (kind === 'shell' || kind === 'browser' || kind === 'api' || kind === 'web_search' || kind === 'web_fetch' || kind === 'market' || kind === 'visual')
          ? (a.command || a.query || '')
          : (a.title || a.query || (kind === 'read' ? '文件' : '')),
        state: 'running',
        status: 'running',
        count: 0,
        durationMs: 0,
        input: ev.input && typeof ev.input === 'object' ? ev.input : null,
        outputPreview: '',
      })
      noteStream(cur)
    } else if (ev.type === 'tool_result') {
      const list = cur.tools
      let targetIdx = -1
      if (ev.call_id) {
        for (let i = list.length - 1; i >= 0; i--) {
          if (list[i].state === 'running' && list[i].callId === ev.call_id) {
            targetIdx = i
            break
          }
        }
      }
      if (targetIdx < 0) {
        for (let i = list.length - 1; i >= 0; i--) {
          if (list[i].state === 'running') {
            targetIdx = i
            break
          }
        }
      }
      if (targetIdx >= 0) {
        const item = list[targetIdx]
        item.state = 'done'
        item.status = ev.status || ((ev.exit != null && ev.exit !== 0) ? 'error' : 'done')
        item.count = ev.count
        if (ev.exit != null) item.exit = ev.exit
        if (ev.note) item.note = ev.note
        if (ev.duration_ms != null) item.durationMs = Number(ev.duration_ms) || 0
        if (ev.output_preview) item.outputPreview = String(ev.output_preview)
        if (item.kind === 'api' && ['save', 'delete', 'discover'].includes(item.action)) {
          ctx.loadConfig()
        }
      }
      noteStream(cur)
    } else if (ev.type === 'web_sources') {
      if (!Array.isArray(cur.webSources)) cur.webSources = []
      ;(ev.items || []).forEach((s) => {
        if (!s || !s.url) return
        const hit = cur.webSources.find((x) => x.url === s.url)
        if (!hit) {
          cur.webSources.push({ ...s })
        } else {
          if (s.cited) hit.cited = true
          if (s.title && (!hit.title || hit.title === hit.url)) hit.title = s.title
          if (s.snippet && !hit.snippet) hit.snippet = s.snippet
          if (s.date && !hit.date) hit.date = s.date
          if (s.score != null && hit.score == null) hit.score = s.score
        }
      })
      noteStream(cur)
    } else if (ev.type === 'server_tool_calls') {
      if (Array.isArray(ev.items) && ev.items.length) {
        cur.serverToolCalls = ev.items
      }
    } else if (ev.type === 'visual') {
      if (!Array.isArray(cur.visuals)) cur.visuals = []
      if (ev.visual) {
        cur.visuals.push(ev.visual)
        ctx.ensureMarketBoot()
        if (ev.visual.savedWidgetId) ctx.loadCustomWidgets()
        if (ev.visual.pinned) ctx.loadDashboardLayout()
      }
      noteStream(cur)
    } else if (ev.type === 'widget_updated') {
      if (ev.widget) ctx.applyWidgetUpdateInPlace(ev.widget)
      noteStream(cur)
    } else if (ev.type === 'widget_deleted') {
      if (ev.widgetId) {
        ctx.customWidgets.value = ctx.customWidgets.value.filter((x) => x.id !== ev.widgetId)
      }
      noteStream(cur)
    } else if (ev.type === 'kline_drawings_updated') {
      if (ev.secid) {
        klineDrawingBus.notifyDrawingsChanged(ev.secid, ev.interval || '1d', ev.drawings || [], 'sse')
      }
      noteStream(cur)
    } else if (ev.type === 'sources') {
      ev.items.forEach((s) => {
        if (!cur.sources.some((x) => x.n === s.n)) cur.sources.push(s)
      })
      scheduleAnswer(cur)
    } else if (ev.type === 'error') {
      cur.error = ev.message
    } else if (ev.type === 'browser_panel') {
      ctx.onBrowserPanelEvent(ev)
    } else if (ev.type === 'ask') {
      const questions = ev.questions || []
      const picks = {}
      const otherText = {}
      const intent = questions.some((q) => q.intent === 'recommend') ? 'recommend' : 'ask'
      questions.forEach((q) => {
        const rec = (q.options || []).find((o) => o.recommended)
        picks[q.id] = { ids: rec ? [rec.id] : [], other: false }
        otherText[q.id] = ''
      })
      cur.ask = { questions, picks, otherText, submitted: false, step: 0, intent }
      ;(cur.tools || []).forEach((t) => {
        if (t.state === 'running') t.state = 'done'
      })
      cur.streaming = false
      scheduleAnswer(cur)
      noteStream(cur)
    }
  }

  const attachments = ref([])

  const attachInput = ref(null)

  const attachOver = ref(false)

  let attachDrag = 0

  const menuOpen = ref(false)

  const menuPanel = ref('')

  const modelWrap = ref(null)

  const modelQuery = ref('')

  const modelList = ref([])

  let modelsAt = 0

  const currentChatModel = computed(() => {
    const list = modelList.value
    return list.find((m) => m.provider_id === ctx.cfg.provider_id && m.id === ctx.cfg.model)
      || list.find((m) => m.id === ctx.cfg.model)
      || null
  })

  function formatEffortLabel(id, fallback = '') {
    const k = String(id || '').trim().toLowerCase()
    if (k === 'auto') return L('Auto', '自动')
    if (k === 'none' || k === 'off') return L('Off', '关')
    if (k === 'minimal') return L('Minimal', '最低')
    if (k === 'low') return L('Low', '低')
    if (k === 'medium') return L('Medium', '中')
    if (k === 'high') return L('High', '高')
    if (k === 'xhigh' || k === 'extra_high' || k === 'max') return L('Extra High', '极高')
    return fallback || id || ''
  }

  const effortOptions = computed(() => (currentChatModel.value && currentChatModel.value.efforts) || [])

  const effortLabel = computed(() => {
    const opts = effortOptions.value
    const hit = opts.find((e) => e.id === ctx.cfg.effort)
    if (hit) return formatEffortLabel(hit.id, hit.label)
    const fb = EFFORTS.find((e) => e.id === ctx.cfg.effort)
    return fb ? formatEffortLabel(fb.id, fb.label) : formatEffortLabel(ctx.cfg.effort, '')
  })

  const contextOptions = computed(() => {
    const m = currentChatModel.value
    if (m && m.context_options && m.context_options.length) return m.context_options
    if (m && m.context_label) return [{ id: String(m.context), label: m.context_label }]
    return []
  })

  const contextLabel = computed(() => {
    const opts = contextOptions.value
    if (!opts.length) return ''
    const hit = opts.find((c) => c.id === ctx.cfg.context)
    return (hit && hit.label) || opts[0].label
  })

  const modelLabel = computed(() => {
    const hit = currentChatModel.value
    return (hit && hit.label) || ctx.cfg.model || L('Model', '模型')
  })

  const modelHasVision = computed(() => {
    const hit = currentChatModel.value
    if (hit && hit.image) return true
    return ((hit && hit.inputs) || []).includes('image')
  })

  const channelLabel = computed(() => {
    const hit = currentChatModel.value
    if (hit && hit.provider) return hit.provider
    const p = (ctx.cfg.providers || []).find((x) => x.id === ctx.cfg.provider_id)
    return (p && p.name) || ''
  })

  const webSearchTesting = ref(false)

  const activeChatProvider = computed(() => {
    const list = ctx.cfg.providers || []
    return list.find((x) => x.id === ctx.cfg.provider_id) || list[0] || null
  })

  const isCurrentChannelDeepSeek = computed(() => {
    const p = activeChatProvider.value
    if (!p) return false
    const url = String(p.base_url || '').toLowerCase()
    const preset = String(p.preset || '').toLowerCase()
    if (url.includes('deepseek.com')) return true
    return preset === 'deepseek' && !url
  })

  const deepseekSearchAvailable = computed(() => {
    const dsCh = (ctx.cfg.search_providers || []).find((p) => p && (p.id === 'deepseek' || p.protocol === 'deepseek'))
    if ((dsCh && dsCh.api_key_set) || ctx.cfg.web_search_api_key_set || ctx.cfg.web_search_deepseek_ready) return true
    return (ctx.cfg.providers || []).some((p) => (
      p && p.api_key_set && (
        String(p.base_url || '').toLowerCase().includes('deepseek.com')
        || String(p.preset || '').toLowerCase() === 'deepseek'
      )
    ))
  })

  function isSearchChannelReady(p) {
    if (!p) return false
    const proto = p.protocol || 'deepseek'
    if (proto === 'deepseek') return !!(p.api_key_set || deepseekSearchAvailable.value)
    if (!ctx.searchProtocolRequiresKey(proto)) return !!String(p.base_url || '').trim()
    return !!p.api_key_set
  }

  const webSearchEffectiveMode = computed(() => {
    const sp = ctx.activeSearchProvider.value
    const proto = (sp && sp.protocol) || 'deepseek'
    if (proto !== 'deepseek') {
      return isSearchChannelReady(sp) ? 'api' : 'unavailable'
    }
    const pref = ctx.cfg.web_search_mode || 'auto'
    const p = activeChatProvider.value
    const canNative = !!(isCurrentChannelDeepSeek.value && p && p.api_key_set && (p.protocol || 'openai') !== 'gemini')
    const canApi = isSearchChannelReady(sp)
    if (pref === 'native') return canNative ? 'native' : 'unavailable'
    if (pref === 'api') return canApi ? 'api' : 'unavailable'
    if (canNative) return 'native'
    if (canApi) return 'api'
    return 'unavailable'
  })

  const webSearchActiveReady = computed(() => webSearchEffectiveMode.value !== 'unavailable')

  const webSearchModeBadge = computed(() => {
    if (!ctx.cfg.web_search) return L('Off', '已关闭')
    const sp = ctx.activeSearchProvider.value
    const rawName = (sp && sp.name) || 'DeepSeek 官方'
    const name = (isEn.value && rawName === 'DeepSeek 官方') ? 'DeepSeek Official' : rawName
    if (webSearchEffectiveMode.value === 'native') return L('DeepSeek Native Search', 'DeepSeek 原生搜索')
    if (webSearchEffectiveMode.value === 'api') return name
    return L(`Setup ${name}`, `需配置 ${name}`)
  })

  const webSearchBtnTooltip = computed(() => {
    if (!ctx.cfg.web_search) return L('Web Search: Off (click to enable)', '联网搜索：已关闭（点击开启）')
    const sp = ctx.activeSearchProvider.value
    const rawName = (sp && sp.name) || 'DeepSeek 官方'
    const name = (isEn.value && rawName === 'DeepSeek 官方') ? 'DeepSeek Official' : rawName
    if (webSearchEffectiveMode.value === 'native') return L('Web Search: On (DeepSeek Native Search)', '联网搜索：已开启（DeepSeek 原生深度搜索）')
    if (webSearchEffectiveMode.value === 'api') return L(`Web Search: On (${name})`, `联网搜索：已开启（${name}）`)
    if ((sp && sp.protocol) === 'deepseek' && (ctx.cfg.web_search_mode || 'auto') === 'native') {
      return L('Web Search: Native search unsupported — switch to Smart Auto in Settings → Web Search', '联网搜索：当前渠道不支持原生搜索，请在「设置 → 搜索引擎」切回智能自动')
    }
    return L(`Web Search: On — configure ${name} in Settings → Web Search`, `联网搜索：已开启，请先在「设置 → 搜索引擎」配置 ${name}`)
  })

  function toggleWebSearch() {
    ctx.cfg.web_search = !ctx.cfg.web_search
    if (ctx.cfg.web_search && !webSearchActiveReady.value) {
      const sp = ctx.activeSearchProvider.value
      const rawName = (sp && sp.name) || L('Web Search', '搜索引擎')
      const name = (isEn.value && rawName === 'DeepSeek 官方') ? 'DeepSeek Official' : rawName
      message.warning(L(`Configure "${name}" in Settings → Web Search to enable live search`, `请先在「设置 → 搜索引擎」配置「${name}」以启用联网搜索`))
    }
  }

  async function saveWebSearchKey() {
    const k = (ctx.cfg.web_search_api_key || '').trim()
    if (!k) return
    await ctx.persistConfig({ web_search_api_key: k })
  }

  async function clearWebSearchKey() {
    await ctx.persistConfig({ clear_web_search_key: true })
  }

  async function testWebSearch(targetProvider) {
    if (webSearchTesting.value) return
    const sp = (targetProvider && targetProvider.id) ? targetProvider : ctx.currentSearchProvider.value || ctx.activeSearchProvider.value
    if (sp && (sp.api_key || '').trim()) {
      await ctx.saveSearchKey(sp)
    } else {
      await ctx.persistConfig()
    }
    webSearchTesting.value = true
    try {
      const res = await api.post('/api/web_search/test', {
        query: 'DeepSeek',
        provider_id: (sp && sp.id) || ctx.cfg.search_provider_id || '',
      })
      if (res && res.ok) {
        const pname = res.provider || (sp && sp.name) || '搜索引擎'
        message.success(`${pname} 连通成功（返回 ${res.count || 0} 条结果）`)
      } else {
        message.error((res && res.error) || '搜索接口测试失败')
      }
    } catch (e) {
      message.error('搜索接口测试失败：' + String(e))
    } finally {
      webSearchTesting.value = false
    }
  }

  const modelPill = computed(() => {
    const bits = []
    if (channelLabel.value) bits.push(channelLabel.value)
    bits.push(modelLabel.value)
    return bits.join(' ')
  })

  const groupedModels = computed(() => {
    const q = (modelQuery.value || '').trim().toLowerCase()
    const groups = []
    const map = new Map()
    for (const m of modelList.value) {
      if (q && !((m.id || '').toLowerCase().includes(q) || (m.label || '').toLowerCase().includes(q) || (m.provider || '').toLowerCase().includes(q))) {
        continue
      }
      const pid = m.provider_id || 'default'
      if (!map.has(pid)) {
        const g = { id: pid, name: m.provider || '模型', models: [] }
        map.set(pid, g)
        groups.push(g)
      }
      map.get(pid).models.push(m)
    }
    return groups
  })

  const filteredModels = groupedModels

  function onDocClick(e) {
    if (!menuOpen.value) return
    const wraps = []
    for (const els of chatHostEls.values()) {
      if (els && els.modelWrap) wraps.push(els.modelWrap)
    }
    if (!wraps.some((el) => el.contains(e.target))) {
      menuOpen.value = false
      menuPanel.value = ''
    }
  }

  onMounted(() => document.addEventListener('mousedown', onDocClick))

  onBeforeUnmount(() => document.removeEventListener('mousedown', onDocClick))

  function toggleModelMenu() {
    menuOpen.value = !menuOpen.value
    if (!menuOpen.value) menuPanel.value = ''
  }

  function openPanel(name) {
    menuPanel.value = menuPanel.value === name ? '' : name
    if (name === 'model') loadModels()
  }

  function setEffort(id) {
    ctx.cfg.effort = id
    menuPanel.value = ''
  }

  function setContext(id) {
    ctx.cfg.context = id
    menuPanel.value = ''
  }

  function applyModelMeta(m) {
    const opts = (m && m.efforts) || []
    if (opts.length && !opts.some((e) => e.id === ctx.cfg.effort)) {
      const high = opts.find((e) => e.id === 'high') || opts[opts.length - 1]
      ctx.cfg.effort = high.id
    }
    if (m && m.context) ctx.cfg.context = String(m.context)
  }

  function setChatModel(providerId, id) {
    ctx.cfg.provider_id = providerId
    ctx.cfg.model = id
    const m = modelList.value.find((x) => x.provider_id === providerId && x.id === id)
    applyModelMeta(m)
    menuPanel.value = ''
  }

  async function loadModels(force) {
    if (!force && modelList.value.length && Date.now() - modelsAt < 30000) return
    try {
      const j = await api.get('/api/models')
      modelList.value = j.models || []
      modelsAt = Date.now()
      if (j.provider_id && !ctx.cfg.provider_id) ctx.cfg.provider_id = j.provider_id
      applyModelMeta(currentChatModel.value)
    } catch (e) {
      if (!modelList.value.length && ctx.cfg.model) {
        modelList.value = [{ id: ctx.cfg.model, label: ctx.cfg.model, provider_id: ctx.cfg.provider_id }]
      }
    }
  }

  function isImageName(name) {
    const n = (name || '').toLowerCase()
    return IMAGE_EXT.some((ext) => n.endsWith(ext))
  }

  function isAttachFile(file) {
    const n = (file.name || '').toLowerCase()
    return ATTACH_EXT.some((ext) => n.endsWith(ext))
  }

  function pickAttach() {
    if (asking.value || !attachInput.value) return
    attachInput.value.click()
  }

  function onAttachPicked(e) {
    addAttachFiles(e.target.files)
    e.target.value = ''
  }

  function onAttachEnter() {
    attachDrag += 1
    attachOver.value = true
  }

  function onAttachLeave() {
    attachDrag = Math.max(0, attachDrag - 1)
    if (!attachDrag) attachOver.value = false
  }

  function onAttachDrop(e) {
    attachDrag = 0
    attachOver.value = false
    addAttachFiles(e.dataTransfer && e.dataTransfer.files)
  }

  function clipboardFileName(file, index) {
    const name = (file && file.name) || ''
    const generic = !name || name === 'image.png' || name === 'blob' || /^clipboard/i.test(name)
    if (!generic && /\.[a-z0-9]{1,8}$/i.test(name)) return name
    const mime = ((file && file.type) || '').toLowerCase()
    const map = {
      'image/png': '.png',
      'image/jpeg': '.jpg',
      'image/jpg': '.jpg',
      'image/webp': '.webp',
      'image/svg+xml': '.svg',
      'image/tiff': '.tiff',
      'image/heic': '.heic',
      'image/heif': '.heif',
      'application/pdf': '.pdf',
      'text/plain': '.txt',
      'text/markdown': '.md',
      'application/json': '.json',
      'text/csv': '.csv',
    }
    const ext = map[mime]
    if (!ext) return name
    const d = new Date()
    const pad = (n) => String(n).padStart(2, '0')
    const stamp = '' + d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate())
      + '-' + pad(d.getHours()) + pad(d.getMinutes()) + pad(d.getSeconds())
    return '粘贴-' + stamp + (index ? '-' + index : '') + ext
  }

  function onAttachPaste(e) {
    if (asking.value) return
    const cd = e && e.clipboardData
    if (!cd) return
    const raw = []
    const seen = new Set()
    const push = (file) => {
      if (!file) return
      // 同一次粘贴中 clipboardData.files 与 items[].getAsFile() 可能返回同一张图片，
      // 且 lastModified / 临时文件名可能不同，导致按完整字段去重失效；这里按稳定特征去重。
      const fname = String(file.name || '')
      const genericName = !fname || fname === 'image.png' || fname === 'blob' || /^clipboard/i.test(fname)
      const key = [file.size, (file.type || '').toLowerCase(), genericName ? '' : fname].join('|')
      if (seen.has(key)) return
      seen.add(key)
      raw.push(file)
    }
    let fromItems = 0
    if (cd.items && cd.items.length) {
      for (const item of cd.items) {
        if (item.kind !== 'file') continue
        try {
          const f = item.getAsFile()
          if (f) {
            fromItems += 1
            push(f)
          }
        } catch (_err) {}
      }
    }
    if (!fromItems && cd.files && cd.files.length) {
      for (const file of cd.files) push(file)
    }
    if (!raw.length) return
    e.preventDefault()
    e.stopPropagation()
    const named = raw.map((file, i) => {
      const name = clipboardFileName(file, i)
      if (!name || name === file.name) return file
      try {
        return new File([file], name, { type: file.type || '', lastModified: file.lastModified || Date.now() })
      } catch (_err) {
        return file
      }
    })
    addAttachFiles(named)
  }

  function removeAttach(id) {
    const idx = attachments.value.findIndex((a) => a.id === id)
    if (idx < 0) return
    const removed = attachments.value[idx]
    attachments.value = attachments.value.filter((a) => a.id !== id)
    const label = clipUndoLabel(removed.name || '附件')
    pushUndoToast({
      message: `附件「${label}」已被移除`,
      onUndo() {
        if (attachments.value.some((a) => a.id === removed.id)) return
        const next = attachments.value.slice()
        next.splice(Math.min(idx, next.length), 0, removed)
        attachments.value = next
      },
    })
  }

  function addAttachFiles(list) {
    const files = [...(list || [])]
    for (const file of files) {
      if (attachments.value.length >= 8) break
      if (!isAttachFile(file)) {
        message.warning('不支持 ' + file.name)
        continue
      }
      const item = reactive({
        id: Date.now() + '-' + Math.random().toString(16).slice(2),
        name: file.name,
        file,
        state: 'parsing',
        percent: 2,
        text: '',
        source: '',
        error: '',
        kind: '',
        mime: '',
        data: '',
      })
      attachments.value.push(item)
      parseAttach(file, item)
    }
  }

  async function parseAttach(file, item, vision) {
    try {
      const useVision = vision !== undefined ? vision : (modelHasVision.value && isImageName(file.name))
      const fd = new FormData()
      fd.append('file', file)
      fd.append('vision', useVision ? '1' : '0')
      const r = await fetch('/api/attach', { method: 'POST', body: fd })
      const ctype = r.headers.get('content-type') || ''
      if (!ctype.includes('event-stream')) {
        const j = await r.json().catch(() => ({}))
        item.state = 'error'
        item.error = j.error || '识别失败'
        return
      }
      await ctx.readSse(r, (ev) => {
        if (ev.type === 'progress') {
          item.percent = ev.percent || item.percent
        } else if (ev.type === 'done') {
          item.state = 'ready'
          item.percent = 100
          item.text = ev.text || ''
          item.source = ev.source || ''
          item.kind = ev.kind || (ev.data ? 'image' : 'text')
          item.mime = ev.mime || ''
          item.data = ev.data || ''
          if (ev.name) item.name = ev.name
        } else if (ev.type === 'error') {
          item.state = 'error'
          item.error = ev.error || '识别失败'
        }
      })
      if (item.state === 'parsing') {
        item.state = 'error'
        item.error = '识别中断'
      }
    } catch (e) {
      item.state = 'error'
      item.error = String(e)
    }
  }

  onBeforeUnmount(() => {
    if (scrollChatRaf) cancelAnimationFrame(scrollChatRaf)
    if (chatlogAutoScrollRaf) cancelAnimationFrame(chatlogAutoScrollRaf)
  })

  return Object.assign(ctx, {
    question,
    send,
    asking,
    stopAsk,
    newChat,
    histMode,
    closeHistManage,
    openHistBrowse,
    loadModels,
    md,
    menuOpen,
    chatlog,
    chatlogStickBottom,
    setChatlogScrollTopProgrammatic,
    syncScrollBottomBtn,
    activeChatHost,
    setActiveChatHost,
    registerChatHost,
    unregisterChatHost,
    focusActiveChatInput,
    clearChatlogSmooth,
    messages,
    saveChat,
    syncBackendChats,
    askExample,
    onChatlogScroll,
    onChatlogWheel,
    onChatlogTouchStart,
    onChatlogTouchMove,
    onChatlogTouchEnd,
    showScrollBottom,
    scrollChatToBottom,
    turns,
    clearChat,
    onEnter,
    currentQueued,
    removeQueuedFollowup,
    steerQueuedFollowup,
    editQueuedFollowup,
    clearQueuedFollowups,
    chatId,
    histPicked,
    histGroups,
    histPickCount,
    histPaneTitle,
    histPinLabel,
    runningIds,
    histSearchQuery,
    allSessionChats,
    filteredSessionChats,
    pinnedSessionChats,
    unpinnedSessionChats,
    pinnedFilteredChats,
    unpinnedFilteredChats,
    togglePinSessionById,
    deleteSessionById,
    canContinueChat,
    continueInterruptedChat,
    PDF_ZOOM_ITEMS,
    docOpItems,
    convTurnCount,
    convRelTime,
    closeSessionTab,
    openHistManage,
    openHistChat,
    onHistRow,
    togglePick,
    pinPicked,
    deletePicked,
    renderAnswer,
    onAnswerClick,
    hoveredCitation,
    onAnswerMouseover,
    onAnswerMouseout,
    keepCitationOpen,
    closeCitationSoon,
    openHoveredCitation,
    regenerateAssistantMsg,
    displaySources,
    toggleSrc,
    toggleWebSrc,
    citedWebCount,
    sortedWebSources,
    webSourceHost,
    openWebSource,
    bindAnswer,
    scheduleAnswer,
    blockDelay,
    msgDelay,
    webSearchTesting,
    webSearchEffectiveMode,
    webSearchActiveReady,
    webSearchModeBadge,
    webSearchBtnTooltip,
    toggleWebSearch,
    saveWebSearchKey,
    clearWebSearchKey,
    testWebSearch,
    isSearchChannelReady,
    toolDotClass,
    toolLabel,
    toolMeta,
    sbfWindowH,
    sbfOffset,
    sbfItemClass,
    attachments,
    attachInput,
    attachOver,
    pickAttach,
    onAttachPicked,
    onAttachEnter,
    onAttachLeave,
    onAttachDrop,
    onAttachPaste,
    removeAttach,
    menuPanel,
    modelWrap,
    modelQuery,
    modelPill,
    modelLabel,
    channelLabel,
    modelHasVision,
    effortLabel,
    formatEffortLabel,
    effortOptions,
    contextLabel,
    contextOptions,
    groupedModels,
    filteredModels,
    toggleModelMenu,
    openPanel,
    setEffort,
    setContext,
    setChatModel,
    modelList,
    askPicked,
    askOtherOn,
    canSubmitAsk,
    toggleAskOpt,
    pickAskOther,
    submitAsk,
    askCurrentQs,
    askLastStep,
    askStepDone,
    prevAsk,
    nextAsk,
  })
}
