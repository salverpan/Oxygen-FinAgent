import { ref, reactive, computed, nextTick, watch, onMounted, onBeforeUnmount } from 'vue/dist/vue.esm-bundler.js'
import { L } from '../i18n.js'
import { api } from '../core/api.js'
import { pushUndoToast, clipUndoLabel } from '../undo_toast.js'

export function useBrowser(ctx) {
  const nativeBw = (typeof window !== 'undefined' && window.o2Browser && window.o2Browser.isElectron)
    ? window.o2Browser
    : null

  const hasNativeBrowser = ref(!!nativeBw)

  const browserStage = ref(null)

  const askBrowserStage = ref(null)

  const askBrowserWin = ref(null)

  const chatwrapEl = ref(null)

  const chatwrapSize = reactive({ w: 980, h: 780 })

  const askBwScale = ref(1.0)

  const askBwDragging = ref(false)

  const askBwTransitioning = ref(false)

  let transitionTimer = 0

  const browserState = reactive({
    ready: !!nativeBw,
    activeTabId: '',
    tabs: [],
    downloads: [],
    coPanel: {
      open: false,
      openSource: '',
      aiActive: false,
      aiActionLabel: '',
      waitingHuman: false,
      humanReason: '',
      lastHumanInputAt: 0,
    },
  })

  const browserUrlInput = ref('')

  const browserUrlFocused = ref(false)

  const browserPreviewUrl = ref('')

  const askBrowserOpen = computed(() => !!browserState.coPanel.open)

  function computeAskBwWidth(sc) {
    const cw = Math.max(480, chatwrapSize.w || 980)
    const ch = Math.max(440, chatwrapSize.h || 780)
    const baseW = Math.min(720, cw - 56)
    const maxStageH = Math.max(165, Math.round((ch - 255) * 0.64 * sc))
    const maxWByH = Math.round((maxStageH * 16) / 9)
    return Math.round(Math.max(320, Math.min(cw - 40, baseW * sc, maxWByH)))
  }

  const askBrowserWindowStyle = computed(() => ({
    width: computeAskBwWidth(askBwScale.value || 1.0) + 'px',
  }))

  const askBrowserBtnTooltip = computed(() => {
    if (browserState.coPanel.waitingHuman) {
      return L('Action required in browser (' + (browserState.coPanel.humanReason || 'complete login or verification') + ')', '需要您操作浏览器（' + (browserState.coPanel.humanReason || '完成验证或登录') + '）')
    }
    if (browserState.coPanel.aiActive) {
      return L('O2 is controlling browser' + (browserState.coPanel.aiActionLabel ? (': ' + browserState.coPanel.aiActionLabel) : ''), 'O2 正在操作浏览器' + (browserState.coPanel.aiActionLabel ? ('：' + browserState.coPanel.aiActionLabel) : ''))
    }
    return askBrowserOpen.value ? L('Hide Co-Browser', '收起上方协同浏览器') : L('Open Co-Browser', '展开上方协同浏览器')
  })

  const activeBrowserTab = computed(() => (
    browserState.tabs.find((t) => t.id === browserState.activeTabId) || browserState.tabs[0] || null
  ))

  const browserOccluded = computed(() => !!(
    ctx.drawerOpen.value || ctx.ingest.open || ctx.addProvider.open || ctx.addEmbedProvider.open || ctx.addModel.open || ctx.histMode.value || ctx.menuOpen.value
  ))

  async function refreshBrowserPreview() {
    if (!nativeBw) return
    try {
      const shot = await nativeBw.capturePreview()
      if (shot && shot.dataUrl) {
        browserPreviewUrl.value = shot.dataUrl
      }
    } catch (_e) {}
  }

  function sendViewportFast(rect) {
    if (!nativeBw) return
    if (typeof nativeBw.setViewportFast === 'function') {
      nativeBw.setViewportFast(rect)
    } else {
      nativeBw.setViewport(rect).catch(() => {})
    }
  }

  function runAskBwTransition(durationMs = 340) {
    if (!nativeBw) return
    clearTimeout(transitionTimer)
    askBwTransitioning.value = true
    sendViewportFast({ visible: false, animating: true })
    if (!browserPreviewUrl.value) {
      refreshBrowserPreview()
    }
    transitionTimer = setTimeout(() => {
      askBwTransitioning.value = false
      nextTick(() => {
        requestAnimationFrame(() => {
          syncBrowserViewport(false)
          refreshBrowserPreview()
          setTimeout(() => {
            if (!askBwTransitioning.value) syncBrowserViewport(false)
          }, 90)
          setTimeout(() => {
            if (!askBwTransitioning.value) syncBrowserViewport(false)
          }, 240)
        })
      })
    }, durationMs)
  }

  function applyBrowserState(st) {
    if (!st || typeof st !== 'object') return
    browserState.ready = st.ready !== false
    browserState.activeTabId = st.activeTabId || ''
    browserState.tabs = Array.isArray(st.tabs) ? st.tabs : []
    browserState.downloads = Array.isArray(st.downloads) ? st.downloads : []
    if (st.coPanel && typeof st.coPanel === 'object') {
      const prevOpen = browserState.coPanel.open
      const nextOpen = !!st.coPanel.open
      browserState.coPanel.open = nextOpen
      browserState.coPanel.openSource = st.coPanel.openSource || ''
      browserState.coPanel.aiActive = !!st.coPanel.aiActive
      browserState.coPanel.aiActionLabel = st.coPanel.aiActionLabel || ''
      browserState.coPanel.waitingHuman = !!st.coPanel.waitingHuman
      browserState.coPanel.humanReason = st.coPanel.humanReason || ''
      browserState.coPanel.lastHumanInputAt = st.coPanel.lastHumanInputAt || 0
      if (prevOpen !== nextOpen) {
        runAskBwTransition(350)
      }
    }
    if (!browserUrlFocused.value) {
      const cur = activeBrowserTab.value
      browserUrlInput.value = (cur && cur.url) || ''
    }
  }

  function sendCoPanelPatch(patch) {
    if (nativeBw && typeof nativeBw.setCoPanel === 'function') {
      return nativeBw.setCoPanel(patch).then(applyBrowserState).catch(() => {})
    }
    return api.post('/api/browser/action', { action: 'co_panel', ...patch }).then(applyBrowserState).catch(() => {})
  }

  async function toggleAskBrowserByUser() {
    const nextOpen = !browserState.coPanel.open
    if (nextOpen) {
      await refreshBrowserPreview()
      browserState.coPanel.open = true
      browserState.coPanel.openSource = 'user'
      runAskBwTransition(350)
      sendCoPanelPatch({ open: true, openSource: 'user', byUser: true })
    } else {
      closeAskBrowserByUser()
    }
  }

  async function closeAskBrowserByUser() {
    const wasOpen = browserState.coPanel.open
    await refreshBrowserPreview()
    browserState.coPanel.open = false
    const wasWaiting = browserState.coPanel.waitingHuman
    if (wasWaiting) {
      browserState.coPanel.waitingHuman = false
      browserState.coPanel.humanReason = ''
    }
    runAskBwTransition(340)
    sendCoPanelPatch({
      open: false,
      byUser: true,
      humanSignal: wasWaiting ? 'user_closed' : '',
    })
    if (wasOpen) {
      pushUndoToast({
        message: '浏览面板已被关闭',
        onUndo() {
          browserState.coPanel.open = true
          browserState.coPanel.openSource = 'user'
          runAskBwTransition(350)
          sendCoPanelPatch({ open: true, openSource: 'user', byUser: true })
        },
      })
    }
  }

  function confirmHumanBrowserDone() {
    browserState.coPanel.waitingHuman = false
    browserState.coPanel.humanReason = ''
    sendCoPanelPatch({
      waitingHuman: false,
      humanSignal: 'manual_done',
    })
  }

  function onBrowserPanelEvent(ev) {
    if (!ev) return
    if (ev.state === 'waiting_human') {
      const wasOpen = browserState.coPanel.open
      browserState.coPanel.waitingHuman = true
      browserState.coPanel.aiActive = true
      browserState.coPanel.humanReason = ev.reason || ev.label || '需要您完成页面验证或登录'
      browserState.coPanel.open = true
      if (!browserState.coPanel.openSource) browserState.coPanel.openSource = 'ai'
      if (!wasOpen) runAskBwTransition(350)
    } else if (ev.state === 'active') {
      const wasOpen = browserState.coPanel.open
      browserState.coPanel.aiActive = true
      browserState.coPanel.aiActionLabel = ev.label || '正在操作浏览器'
      if (!nativeBw && !browserState.coPanel.open) {
        browserState.coPanel.open = true
        if (!browserState.coPanel.openSource) browserState.coPanel.openSource = 'ai'
      }
      if (!wasOpen && browserState.coPanel.open) runAskBwTransition(350)
    } else if (ev.state === 'session_end') {
      browserState.coPanel.aiActive = false
      browserState.coPanel.aiActionLabel = ''
      if (!nativeBw && browserState.coPanel.open && browserState.coPanel.openSource === 'ai' && !browserState.coPanel.waitingHuman) {
        setTimeout(() => {
          if (browserState.coPanel.open && browserState.coPanel.openSource === 'ai' && !browserState.coPanel.waitingHuman) {
            browserState.coPanel.open = false
            browserState.coPanel.openSource = ''
          }
        }, 850)
      }
    }
  }

  async function applyScaleSmooth(nextScale) {
    const clamped = Math.max(0.65, Math.min(1.35, Number(nextScale.toFixed(2))))
    if (clamped === askBwScale.value) return
    await refreshBrowserPreview()
    askBwScale.value = clamped
    runAskBwTransition(235)
  }

  function stepAskBwScale(delta) {
    applyScaleSmooth(askBwScale.value + delta)
  }

  function resetAskBwScale() {
    applyScaleSmooth(1.0)
  }

  let wheelLock = false

  function onAskBrowserWheel(e) {
    if (!e || wheelLock) return
    wheelLock = true
    setTimeout(() => { wheelLock = false }, 120)
    stepAskBwScale(e.deltaY < 0 ? 0.08 : -0.08)
  }

  function onAskBwResizeStart(dir, e) {
    if (!e) return
    const winEl = askBrowserWin.value
    const startRect = winEl ? winEl.getBoundingClientRect() : null
    const startW = (startRect && startRect.width) || computeAskBwWidth(askBwScale.value)
    const baseW = computeAskBwWidth(1.0) || 640
    const startX = e.clientX
    const startY = e.clientY
    const handleEl = e.currentTarget
    if (handleEl && typeof handleEl.setPointerCapture === 'function' && e.pointerId != null) {
      try { handleEl.setPointerCapture(e.pointerId) } catch (_err) {}
    }
    clearTimeout(transitionTimer)
    askBwTransitioning.value = false
    askBwDragging.value = true

    let dragRaf = 0
    const onMove = (ev) => {
      const dx = ev.clientX - startX
      const dy = ev.clientY - startY
      let deltaW = 0
      const hasE = dir.includes('e')
      const hasW = dir.includes('w')
      const hasS = dir.includes('s')
      const hasN = dir.includes('n')
      const dwX = hasE ? (dx * 2) : (hasW ? (-dx * 2) : 0)
      const dwY = hasS ? (dy * (16 / 9) * 1.45) : (hasN ? (-dy * (16 / 9) * 1.45) : 0)
      if ((hasE || hasW) && (hasN || hasS)) {
        deltaW = (dwX + dwY) * 0.5
      } else if (hasE || hasW) {
        deltaW = dwX
      } else {
        deltaW = dwY
      }
      const targetW = Math.max(320, startW + deltaW)
      const nextScale = Math.max(0.65, Math.min(1.35, Number((targetW / baseW).toFixed(3))))
      if (nextScale !== askBwScale.value) {
        askBwScale.value = nextScale
        cancelAnimationFrame(dragRaf)
        dragRaf = requestAnimationFrame(() => {
          syncBrowserViewport(true)
        })
      }
    }

    const onEnd = () => {
      cancelAnimationFrame(dragRaf)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onEnd)
      window.removeEventListener('pointercancel', onEnd)
      askBwDragging.value = false
      nextTick(() => {
        syncBrowserViewport(false)
        refreshBrowserPreview()
      })
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onEnd)
    window.addEventListener('pointercancel', onEnd)
  }

  function syncBrowserViewport(animating = false) {
    if (!nativeBw) return
    const isFullBw = ctx.tab.value === 'browser'
    const isInlineBw = ctx.tab.value === 'ask' && askBrowserOpen.value
    const el = isFullBw ? browserStage.value : (isInlineBw ? askBrowserStage.value : null)
    const rect = el ? el.getBoundingClientRect() : null
    const visible = !!(
      (isFullBw || isInlineBw) &&
      !browserOccluded.value &&
      !askBwTransitioning.value &&
      rect &&
      rect.width > 10 &&
      rect.height > 10
    )
    sendViewportFast({
      visible,
      inline: !!isInlineBw,
      animating: !!(animating || askBwDragging.value),
      x: rect ? rect.left : 0,
      y: rect ? rect.top : 0,
      width: rect ? rect.width : 0,
      height: rect ? rect.height : 0,
    })
  }

  let pumpRaf = 0

  function pumpViewportSync(durationMs = 260) {
    cancelAnimationFrame(pumpRaf)
    const t0 = performance.now()
    const step = (now) => {
      syncBrowserViewport(true)
      if (now - t0 < durationMs) {
        pumpRaf = requestAnimationFrame(step)
      } else {
        syncBrowserViewport(false)
      }
    }
    pumpRaf = requestAnimationFrame(step)
  }

  let browserRo = null

  let askBrowserRo = null

  let chatwrapRo = null

  let chatlogRo = null

  let unbindBrowserState = null

  let prevChatlogH = 0

  watch(ctx.chatlog, (el) => {
    if (chatlogRo) {
      chatlogRo.disconnect()
      chatlogRo = null
    }
    if (el && typeof ResizeObserver !== 'undefined') {
      prevChatlogH = el.clientHeight || 0
      chatlogRo = new ResizeObserver(() => {
        const curH = el.clientHeight || 0
        const deltaH = prevChatlogH - curH
        prevChatlogH = curH
        if (Math.abs(deltaH) < 1) return
        if (ctx.chatlogStickBottom.value) {
          ctx.setChatlogScrollTopProgrammatic(el, el.scrollHeight)
        } else if (deltaH !== 0) {
          ctx.setChatlogScrollTopProgrammatic(el, Math.max(0, el.scrollTop + Math.round(deltaH * 0.5)))
          ctx.syncScrollBottomBtn(el)
        }
      })
      chatlogRo.observe(el)
    }
  })

  watch(chatwrapEl, (el) => {
    if (chatwrapRo) {
      chatwrapRo.disconnect()
      chatwrapRo = null
    }
    if (el && typeof ResizeObserver !== 'undefined') {
      const updateSize = () => {
        const r = el.getBoundingClientRect()
        if (r.width > 0 && r.height > 0) {
          chatwrapSize.w = Math.round(r.width)
          chatwrapSize.h = Math.round(r.height)
        }
        if (!askBwTransitioning.value) syncBrowserViewport()
      }
      chatwrapRo = new ResizeObserver(updateSize)
      chatwrapRo.observe(el)
      updateSize()
    }
  })

  watch(browserStage, (el) => {
    if (browserRo) {
      browserRo.disconnect()
      browserRo = null
    }
    if (el && typeof ResizeObserver !== 'undefined') {
      browserRo = new ResizeObserver(() => {
        if (!askBwTransitioning.value) syncBrowserViewport()
      })
      browserRo.observe(el)
    }
    nextTick(() => {
      if (!askBwTransitioning.value) syncBrowserViewport()
    })
  })

  watch(askBrowserStage, (el) => {
    if (askBrowserRo) {
      askBrowserRo.disconnect()
      askBrowserRo = null
    }
    if (el && typeof ResizeObserver !== 'undefined') {
      askBrowserRo = new ResizeObserver(() => {
        if (!askBwTransitioning.value) syncBrowserViewport(askBwDragging.value)
      })
      askBrowserRo.observe(el)
    }
    nextTick(() => {
      if (!askBwTransitioning.value) syncBrowserViewport()
    })
  })

  watch(ctx.tab, () => {
    if (nativeBw) {
      sendViewportFast({ visible: false })
      clearTimeout(transitionTimer)
      askBwTransitioning.value = true
      transitionTimer = setTimeout(() => {
        askBwTransitioning.value = false
        nextTick(() => {
          requestAnimationFrame(() => {
            syncBrowserViewport(false)
          })
        })
      }, 90)
    }
    if ((ctx.tab.value === 'browser' || (ctx.tab.value === 'ask' && askBrowserOpen.value)) && !nativeBw) {
      api.get('/api/browser/state').then(applyBrowserState).catch(() => {})
    }
  })

  watch(browserOccluded, async (occ) => {
    if (!nativeBw || (ctx.tab.value !== 'browser' && !(ctx.tab.value === 'ask' && askBrowserOpen.value))) return
    if (occ) {
      await refreshBrowserPreview()
      syncBrowserViewport()
    } else {
      nextTick(syncBrowserViewport)
    }
  })

  watch(activeBrowserTab, (cur, prev) => {
    if (!browserUrlFocused.value) {
      browserUrlInput.value = (cur && cur.url) || ''
    }
    if (cur && !cur.loading && (!prev || prev.loading || prev.id !== cur.id)) {
      setTimeout(refreshBrowserPreview, 120)
    }
  }, { deep: true })

  function onBrowserUrlFocus(e) {
    browserUrlFocused.value = true
    if (e && e.target && typeof e.target.select === 'function') {
      requestAnimationFrame(() => e.target.select())
    }
  }

  function onBrowserUrlBlur() {
    browserUrlFocused.value = false
    const cur = activeBrowserTab.value
    if (cur && !(browserUrlInput.value || '').trim()) {
      browserUrlInput.value = cur.url || ''
    }
  }

  async function submitBrowserUrl() {
    const raw = (browserUrlInput.value || '').trim()
    if (!raw) return
    browserUrlFocused.value = false
    if (nativeBw) {
      applyBrowserState(await nativeBw.navigate(raw))
    } else {
      await api.post('/api/browser/action', { action: 'open', url: raw })
      applyBrowserState(await api.get('/api/browser/state'))
    }
  }

  async function newBrowserTab(url) {
    if (nativeBw) applyBrowserState(await nativeBw.newTab(url || ''))
    else {
      await api.post('/api/browser/action', { action: 'open', url: url || 'https://www.bing.com', new_tab: true })
      applyBrowserState(await api.get('/api/browser/state'))
    }
  }

  async function switchBrowserTab(id) {
    if (nativeBw) applyBrowserState(await nativeBw.switchTab(id))
    else {
      await api.post('/api/browser/action', { action: 'switch_tab', tab_id: id })
      applyBrowserState(await api.get('/api/browser/state'))
    }
  }

  async function closeBrowserTab(id) {
    const target = (browserState.tabs || []).find((t) => t.id === id)
    const snapUrl = target && target.url && target.url !== 'about:blank' ? target.url : ''
    const snapTitle = clipUndoLabel((target && (target.title || target.url)) || '标签页')
    if (nativeBw) applyBrowserState(await nativeBw.closeTab(id))
    else {
      await api.post('/api/browser/action', { action: 'close_tab', tab_id: id })
      applyBrowserState(await api.get('/api/browser/state'))
    }
    if (snapUrl) {
      pushUndoToast({
        message: `标签页「${snapTitle}」已被关闭`,
        onUndo() {
          newBrowserTab(snapUrl)
        },
      })
    }
  }

  async function browserBack() {
    if (nativeBw) applyBrowserState(await nativeBw.goBack())
    else await api.post('/api/browser/action', { action: 'back' })
  }

  async function browserForward() {
    if (nativeBw) applyBrowserState(await nativeBw.goForward())
    else await api.post('/api/browser/action', { action: 'forward' })
  }

  async function browserReloadOrStop() {
    const cur = activeBrowserTab.value
    if (nativeBw) {
      if (cur && cur.loading) applyBrowserState(await nativeBw.stop())
      else applyBrowserState(await nativeBw.reload())
    } else {
      await api.post('/api/browser/action', { action: 'reload' })
    }
  }

  function browserDevTools() {
    if (nativeBw) nativeBw.toggleDevTools()
  }

  let browserResizeRaf = 0

  function onWinResizeBrowser() {
    if (browserResizeRaf) return
    browserResizeRaf = requestAnimationFrame(() => {
      browserResizeRaf = 0
      syncBrowserViewport()
    })
  }

  onMounted(() => {
    if (nativeBw) {
      unbindBrowserState = nativeBw.onState(applyBrowserState)
      nativeBw.getState().then(applyBrowserState).catch(() => {})
    } else {
      api.get('/api/browser/state').then(applyBrowserState).catch(() => {})
    }
    window.addEventListener('resize', onWinResizeBrowser)
    nextTick(syncBrowserViewport)
  })

  onBeforeUnmount(() => {
    cancelAnimationFrame(pumpRaf)
    if (browserResizeRaf) cancelAnimationFrame(browserResizeRaf)
    ctx.clearChatlogSmooth()
    clearTimeout(transitionTimer)
    if (unbindBrowserState) unbindBrowserState()
    if (browserRo) browserRo.disconnect()
    if (askBrowserRo) askBrowserRo.disconnect()
    if (chatwrapRo) chatwrapRo.disconnect()
    if (chatlogRo) chatlogRo.disconnect()
    window.removeEventListener('resize', onWinResizeBrowser)
  })

  return Object.assign(ctx, {
    hasNativeBrowser,
    browserState,
    askBrowserOpen,
    activeBrowserTab,
    onBrowserPanelEvent,
    nativeBw,
    applyBrowserState,
    browserStage,
    askBrowserStage,
    askBrowserWin,
    chatwrapEl,
    askBwScale,
    askBwDragging,
    askBwTransitioning,
    askBrowserWindowStyle,
    askBrowserBtnTooltip,
    onAskBwResizeStart,
    toggleAskBrowserByUser,
    closeAskBrowserByUser,
    confirmHumanBrowserDone,
    stepAskBwScale,
    resetAskBwScale,
    onAskBrowserWheel,
    browserUrlInput,
    browserPreviewUrl,
    browserOccluded,
    onBrowserUrlFocus,
    onBrowserUrlBlur,
    submitBrowserUrl,
    newBrowserTab,
    switchBrowserTab,
    closeBrowserTab,
    browserBack,
    browserForward,
    browserReloadOrStop,
    browserDevTools,
  })
}
