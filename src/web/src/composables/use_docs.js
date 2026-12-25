import { shallowRef, ref, reactive, computed, nextTick, watch, onMounted, onBeforeUnmount } from 'vue/dist/vue.esm-bundler.js'
import { uiConfirm } from '../components/ui/index.js'
import { DOC_TYPE_MAP, CHUNK_PROFILE_LABELS, DOC_TYPE_SPECS, IMAGE_EXT, INGEST_ACCEPT } from '../core/constants.js'
import { api } from '../core/api.js'
import { auiMessage as message } from '../aui_components.js'
import { clipUndoLabel, pushUndoToast, postKeepalive } from '../undo_toast.js'
import { ensureDomainStyle } from '../style_loader.js'

export function useDocs(ctx) {
  const docs = shallowRef([])

  const catDept = ref(undefined)

  const catProject = ref('')

  const catFolder = ref('')

  const catDocType = ref('')

  const catQuery = ref('')

  const expandedProjs = reactive({})

  const kbOff = reactive({})

  const treeExpanded = reactive({})

  const activeTreeDocId = ref(null)

  const dropTargetKey = ref('')

  const draggingItem = ref(null)

  const organizing = ref(false)

  const folderUploadInput = ref(null)

  const tableCard = ref(null)

  const tableY = ref(420)

  function treeKeyProject(proj) {
    return 'p::' + proj
  }

  function treeKeyFolder(proj, path) {
    return 'p::' + proj + '|f::' + path
  }

  function treeNodeOpen(key, defaultOpen) {
    const v = treeExpanded[key]
    return v === undefined ? !!defaultOpen : !!v
  }

  function docTypeLabel(dt) {
    return (DOC_TYPE_MAP[dt] && DOC_TYPE_MAP[dt].label) || '通用文档'
  }

  function docTypeColor(dt) {
    return (DOC_TYPE_MAP[dt] && DOC_TYPE_MAP[dt].color) || 'default'
  }

  function chunkProfileLabel(cp) {
    return CHUNK_PROFILE_LABELS[cp] || '条文切分'
  }

  function extBadgeText(ext) {
    const s = (ext || '').replace(/^\./, '').toLowerCase()
    return s || 'doc'
  }

  function extBadgeClass(ext) {
    const s = (ext || '').replace(/^\./, '').toLowerCase()
    if (['jpg', 'jpeg', 'png', 'webp', 'tif', 'tiff', 'bmp', 'svg', 'heic', 'heif'].includes(s)) return 'img'
    return s
  }

  function recordMetaVal(r, k) {
    const m = (r && r.meta) || {}
    if (m[k] != null && String(m[k]).trim()) return String(m[k]).trim()
    if (k === 'dept') return r.dept || r.folder || '—'
    if (k === 'sign_date' || k === 'stat_period') return r.issued_date || '—'
    if (k === 'contract_status') return r.status || '履行中'
    if (k === 'metrics' || k === 'visual_summary' || k === 'topic') return r.summary || '—'
    if (k === 'dimensions') return (r.file_ext || '').toUpperCase()
    return '—'
  }

  function recordPills(r) {
    if (!r) return []
    const m = r.meta || {}
    const dt = r.doc_type || 'regulation'
    const pills = []
    const add = (k, v) => {
      const s = String(v == null ? '' : v).trim()
      if (s) pills.push({ k, v: s })
    }
    if (dt === 'regulation') {
      add('文号', r.doc_no || m.doc_no)
      add('部门', m.dept || r.dept || r.folder)
      add('状态', r.status)
      if (m.scope) add('范围', m.scope)
    } else if (dt === 'finance') {
      add('主体', m.entity || r.dept)
      add('报告期', m.period || r.issued_date)
      add('口径', m.audit_status)
      add('单位', m.currency)
    } else if (dt === 'contract') {
      add('甲方', m.party_a)
      add('乙方', m.party_b)
      add('金额', m.amount)
      add('状态', m.contract_status || r.status)
    } else if (dt === 'report') {
      add('类型', m.stage)
      add('作者', m.author || r.dept)
    } else if (dt === 'spreadsheet') {
      add('工作表', m.sheets)
      add('规模', m.row_count)
      add('表头', m.columns)
    } else if (dt === 'image') {
      add('类别', m.image_type)
      add('规格', m.dimensions)
    } else {
      add('主题', m.topic || r.dept)
      if (m.author) add('作者', m.author)
    }
    return pills.slice(0, 4)
  }

  function docMetaPills(doc) {
    const shown = new Set()
    const add = (v) => {
      const s = String(v == null ? '' : v).replace(/\s+/g, ' ').trim()
      if (s) shown.add(s)
    }
    add(doc.project)
    add(doc.folder)
    add(doc.dept)
    add(doc.doc_no)
    add(doc.issued_date)
    if (doc.status && doc.status !== '现行') add(doc.status)
    return recordPills(doc).filter((p) => !shown.has(String(p.v || '').replace(/\s+/g, ' ').trim()))
  }

  function recordSummary(r) {
    const raw = String((r && r.summary) || '').replace(/\s+/g, ' ').trim()
    if (!raw) return ''
    const dup = new Set()
    const add = (v) => {
      const s = String(v == null ? '' : v).replace(/\s+/g, ' ').trim()
      if (s) dup.add(s)
    }
    add(r.doc_no)
    add(r.dept)
    add(r.folder)
    add(r.project)
    add(r.status)
    add(r.issued_date)
    for (const p of recordPills(r)) add(p.v)
    const parts = raw.split(/\s*·\s*/).map((s) => s.trim()).filter(Boolean)
    if (parts.length > 1) return parts.filter((p) => !dup.has(p)).join(' · ')
    return dup.has(raw) ? '' : raw
  }

  const _chunkTableCache = new Map()

  function renderChunkTable(text) {
    const raw = String(text || '')
    if (_chunkTableCache.has(raw)) return _chunkTableCache.get(raw)
    try {
      const html = ctx.md.parse(raw)
      if (_chunkTableCache.size >= 128) _chunkTableCache.delete(_chunkTableCache.keys().next().value)
      _chunkTableCache.set(raw, html)
      return html
    } catch (e) {
      return '<pre>' + raw.replace(/</g, '&lt;') + '</pre>'
    }
  }

  const _docSearchBlobCache = new WeakMap()

  function getDocSearchBlob(d) {
    let blob = _docSearchBlobCache.get(d)
    if (blob === undefined) {
      blob = [
        d.title, d.doc_no, d.summary, d.project, d.folder, d.dept,
        d.meta ? JSON.stringify(d.meta) : '',
      ].join(' ').toLowerCase()
      _docSearchBlobCache.set(d, blob)
    }
    return blob
  }

  const scopeDocs = computed(() => {
    const proj = catProject.value
    const fld = catFolder.value
    const qStr = (catQuery.value || '').trim().toLowerCase()
    return (docs.value || []).filter((d) => {
      if (proj && d.project !== proj) return false
      if (fld && d.folder !== fld && !(d.folder || '').startsWith(fld + '/')) return false
      if (qStr && !getDocSearchBlob(d).includes(qStr)) return false
      return true
    })
  })

  const scopeTotalCount = computed(() => scopeDocs.value.length)

  const scopeDocTypeCapsules = computed(() => {
    const counts = {}
    for (const d of scopeDocs.value) {
      const dt = d.doc_type || 'general'
      counts[dt] = (counts[dt] || 0) + 1
    }
    return DOC_TYPE_SPECS.map((s) => ({
      ...s,
      count: counts[s.id] || 0,
    }))
  })

  const filteredDocs = computed(() => {
    const dt = catDocType.value
    if (!dt) return scopeDocs.value
    return scopeDocs.value.filter((d) => (d.doc_type || 'general') === dt)
  })

  function shortBatchStatus(bi) {
    const s = String((bi && bi.statusText) || '')
    const page = s.match(/(\d+)\s*\/\s*(\d+)/)
    if (page) return page[1] + '/' + page[2]
    if (!bi) return ''
    if (bi.state === 'done') return '已入库'
    if (bi.state === 'skipped') return '已在库'
    if (bi.state === 'pending') return '等待'
    if (bi.state === 'error') {
      if (s.indexOf('中断') >= 0) return '中断'
      if (/fetch|network|网络/i.test(s)) return '网络'
      return '失败'
    }
    if (s.indexOf('入库') >= 0) return '入库'
    return '识别'
  }

  function batchPlaceholderItems() {
    if (ingest.open || !ingest.batchMode) return []
    return ingest.batchItems
      .map((item, idx) => ({ item, idx }))
      .filter(({ item }) => item.state !== 'done' && item.state !== 'skipped')
  }

  function placeholderFileName(item) {
    return String((item && item.name) || '').split('/').pop() || '未命名文件'
  }

  const catalogRows = computed(() => {
    const real = filteredDocs.value
    const pending = batchPlaceholderItems()
    if (!pending.length) return real
    const proj = catProject.value
    const folder = catFolder.value || ''
    const targetProj = ingest.project || ''
    if (proj && proj !== targetProj) return real
    const extras = []
    for (const { item, idx } of pending) {
      const itemFolder = item.folder || ingest.folder || ''
      if (folder && itemFolder !== folder && !itemFolder.startsWith(folder + '/')) continue
      const base = placeholderFileName(item)
      const ext = (base.match(/(\.[a-z0-9]+)$/i) || [, ''])[1].toLowerCase()
      extras.push({
        id: 'ph-' + idx,
        _placeholder: true,
        _loading: !!ingest.batchRunning && (item.state === 'running' || item.state === 'pending'),
        _status: shortBatchStatus(item),
        title: base,
        file_ext: ext,
        project: targetProj,
        folder: itemFolder,
        doc_type: item.doc_type || '',
      })
    }
    return extras.concat(real)
  })

  const treeDocsIndex = computed(() => {
    const map = new Map()
    for (const d of docs.value || []) {
      const k = (d.project || '') + '\u0000' + (d.folder || '')
      if (!map.has(k)) map.set(k, [])
      map.get(k).push(d)
    }
    return map
  })

  function _treeSortDocs(a, b) {
    return String(a.title || '').localeCompare(String(b.title || ''), 'zh')
  }

  const cursorTreeRows = computed(() => {
    const rows = []
    const projs = ctx.facets.tree || []
    const dmap = treeDocsIndex.value
    const selProj = catProject.value
    const selFolder = catFolder.value || ''
    const selDoc = activeTreeDocId.value
    const selMatch = (proj, folder) => (
      selProj === proj && selFolder === (folder || '') && !selDoc
    )

    const pushFile = (d, depth) => {
      rows.push({
        key: 'd::' + d.id,
        kind: 'file',
        depth,
        project: d.project || '',
        folder: d.folder || '',
        name: d.title || d.rel_path || '未命名文件',
        tooltip: [d.project, d.folder, d.title || d.rel_path].filter(Boolean).join(' / '),
        doc: d,
        open: false,
        hasChildren: false,
        isSelected: selDoc === d.id,
      })
    }
    const pendingPh = batchPlaceholderItems()
    const phUsed = new Set()
    const pushPlaceholders = (project, folder, depth) => {
      for (const { item, idx } of pendingPh) {
        const folderOf = item.folder || ingest.folder || ''
        if ((ingest.project || '') !== project || folderOf !== (folder || '')) continue
        phUsed.add(idx)
        const base = placeholderFileName(item)
        rows.push({
          key: 'ph::' + idx,
          kind: 'placeholder',
          depth,
          project,
          folder: folderOf,
          name: base,
          tooltip: base,
          status: shortBatchStatus(item),
          loading: !!ingest.batchRunning && (item.state === 'running' || item.state === 'pending'),
          open: false,
          hasChildren: false,
          isSelected: false,
        })
      }
    }

    for (const proj of projs) {
      const name = proj.name
      const folders = (proj.folders || []).slice()
      const rootFiles = (dmap.get(name + '\u0000') || []).slice().sort(_treeSortDocs)
      const pKey = treeKeyProject(name)
      const pDefaultOpen = true
      const pOpen = treeNodeOpen(pKey, pDefaultOpen)
      const hasChildren = folders.length > 0 || rootFiles.length > 0
      rows.push({
        key: pKey,
        kind: 'project',
        depth: 0,
        project: name,
        folder: '',
        name,
        tooltip: name,
        count: proj.count || 0,
        open: pOpen,
        hasChildren,
        isSelected: selMatch(name, ''),
      })
      if (!pOpen) continue

      folders.sort((a, b) => String(a.path || '').localeCompare(String(b.path || ''), 'zh'))
      const walk = (parentPath) => {
        const kids = folders.filter((f) => {
          const path = f.path || ''
          if (!path) return false
          if (!parentPath) return !path.includes('/')
          return path.startsWith(parentPath + '/') && !path.slice(parentPath.length + 1).includes('/')
        })
        for (const f of kids) {
          const path = f.path || ''
          const fKey = treeKeyFolder(name, path)
          const fFiles = (dmap.get(name + '\u0000' + path) || []).slice().sort(_treeSortDocs)
          const fSub = folders.some((x) => (x.path || '').startsWith(path + '/'))
          const fDepth = (path.match(/\//g) || []).length + 1
          const selectedOrAncestor = selProj === name && (selFolder === path || (selFolder || '').startsWith(path + '/'))
          const fOpen = treeNodeOpen(fKey, selectedOrAncestor) || selectedOrAncestor
          rows.push({
            key: fKey,
            kind: 'folder',
            depth: fDepth,
            project: name,
            folder: path,
            name: f.name || path.split('/').pop(),
            tooltip: name + ' / ' + path,
            count: f.count || 0,
            open: fOpen,
            hasChildren: fSub || fFiles.length > 0,
            isSelected: selMatch(name, path),
          })
          if (!fOpen) continue
          walk(path)
          for (const d of fFiles) pushFile(d, fDepth + 1)
          pushPlaceholders(name, path, fDepth + 1)
        }
        if (!parentPath) {
          for (const d of rootFiles) pushFile(d, 1)
          pushPlaceholders(name, '', 1)
        }
      }
      walk('')
    }
    if (phUsed.size < pendingPh.length && ingest.project) {
      const at = rows.findIndex((r) => r.kind === 'project' && r.project === ingest.project && r.open)
      if (at >= 0) {
        const extra = []
        for (const { item, idx } of pendingPh) {
          if (phUsed.has(idx)) continue
          const base = placeholderFileName(item)
          extra.push({
            key: 'ph::' + idx,
            kind: 'placeholder',
            depth: 1,
            project: ingest.project,
            folder: item.folder || ingest.folder || '',
            name: base,
            tooltip: base,
            status: shortBatchStatus(item),
            loading: !!ingest.batchRunning && (item.state === 'running' || item.state === 'pending'),
            open: false,
            hasChildren: false,
            isSelected: false,
          })
        }
        rows.splice(at + 1, 0, ...extra)
      }
    }
    return rows
  })

  function toggleTreeNodeExpand(row) {
    if (!row || row.kind === 'file' || !row.hasChildren) return
    treeExpanded[row.key] = !row.open
  }

  function onTreeRowClick(row) {
    if (!row) return
    if (row.kind === 'placeholder') {
      ingest.open = true
      return
    }
    if (row.kind === 'file') {
      activeTreeDocId.value = row.doc.id
      catProject.value = row.project || ''
      catFolder.value = row.folder || ''
      treeExpanded[treeKeyProject(row.project)] = true
      if (row.folder) treeExpanded[treeKeyFolder(row.project, row.folder)] = true
      nextTick(measureTable)
      openDoc(row.doc.id, null)
      return
    }
    activeTreeDocId.value = null
    treeExpanded[row.key] = true
    if (row.kind === 'project') {
      treeExpanded[treeKeyProject(row.project)] = true
    }
    selectTreeScope(row.project, row.folder || '')
  }

  function drillUpTree() {
    if (catFolder.value) {
      const parts = catFolder.value.split('/')
      parts.pop()
      const parent = parts.join('/')
      treeExpanded[treeKeyProject(catProject.value)] = true
      if (parent) treeExpanded[treeKeyFolder(catProject.value, parent)] = true
      selectTreeScope(catProject.value, parent)
      return
    }
    if (catProject.value) {
      selectTreeScope('', '')
    }
  }

  async function refreshCatalogTree() {
    await loadFacets()
    await loadDocs()
    await loadStats()
  }

  function toggleExpandCollapseAll() {
    const projs = ctx.facets.tree || []
    const anyOpen = projs.some((p) => treeNodeOpen(treeKeyProject(p.name), true))
    const next = !anyOpen
    for (const p of projs) {
      treeExpanded[treeKeyProject(p.name)] = next
      for (const f of p.folders || []) {
        treeExpanded[treeKeyFolder(p.name, f.path)] = next
      }
    }
  }

  function openIngestInScope(proj, folder) {
    if (ingest.batchMode && ingest.batchItems.length) {
      ingest.open = true
      return
    }
    openIngest()
    if (proj) ingest.project = proj
    if (folder) ingest.folder = folder
  }

  function onTreeDragStart(e, row) {
    if (!row || (row.kind !== 'file' && row.kind !== 'folder')) {
      e.preventDefault()
      return
    }
    draggingItem.value = row.kind === 'file'
      ? { kind: 'doc', id: row.doc.id, project: row.project, folder: row.folder }
      : { kind: 'folder', project: row.project, folder: row.folder }
    try {
      e.dataTransfer.effectAllowed = 'move'
      e.dataTransfer.setData('text/plain', JSON.stringify(draggingItem.value))
    } catch (err) { /* ignore */ }
  }

  function _isValidDropTarget(item, row) {
    if (!item || !row || row.kind === 'file') return false
    if (item.kind === 'folder') {
      if (!item.folder) return false
      if (item.project === row.project) {
        if (item.folder === row.folder) return false
        if (row.folder && (row.folder === item.folder || row.folder.startsWith(item.folder + '/'))) return false
      }
    }
    if (item.kind === 'doc') {
      if (item.project === row.project && (item.folder || '') === (row.folder || '')) return false
    }
    return true
  }

  function onTreeDragOver(e, row) {
    if (!_isValidDropTarget(draggingItem.value, row)) return
    e.preventDefault()
    try { e.dataTransfer.dropEffect = 'move' } catch (err) { /* ignore */ }
    dropTargetKey.value = row.key
  }

  function onTreeDragLeave(e, row) {
    if (dropTargetKey.value === row.key) dropTargetKey.value = ''
  }

  function onTreeDragEnd() {
    draggingItem.value = null
    dropTargetKey.value = ''
  }

  async function performMove(item, dstProj, dstFolder) {
    if (!item) return
    if (item.kind === 'doc') {
      const j = await api.post('/api/docs/meta', {
        doc_id: item.id, project: dstProj, folder: dstFolder || '',
      })
      if (!j.ok) {
        message.error(j.error || '移动文件失败')
        return
      }
      message.success('已移动至 ' + (dstProj + (dstFolder ? ' / ' + dstFolder : '')))
      if (activeTreeDocId.value === item.id) {
        catProject.value = dstProj
        catFolder.value = dstFolder || ''
      }
    } else {
      const leaf = (item.folder || '').split('/').pop()
      const dstPath = (dstFolder ? dstFolder + '/' : '') + leaf
      const j = await api.post('/api/folders/move', {
        src_project: item.project,
        src_path: item.folder,
        dst_project: dstProj,
        dst_path: dstPath,
      })
      if (!j.ok) {
        message.error(j.error || '移动文件夹失败')
        return
      }
      message.success(`文件夹已移动，共调整 ${j.moved_docs || 0} 份文件`)
      treeExpanded[treeKeyProject(dstProj)] = true
      if (dstFolder) treeExpanded[treeKeyFolder(dstProj, dstFolder)] = true
    }
    await refreshCatalogTree()
    treeExpanded[dstFolder ? treeKeyFolder(dstProj, dstFolder) : treeKeyProject(dstProj)] = true
  }

  async function onTreeDrop(e, row) {
    e.preventDefault()
    const item = draggingItem.value
    dropTargetKey.value = ''
    draggingItem.value = null
    if (!_isValidDropTarget(item, row)) return
    await performMove(item, row.project, row.folder || '')
  }

  const dynamicColumns = computed(() => {
    const dt = catDocType.value
    if (dt === 'regulation') {
      return [
        { title: '文件名称', key: 'title', ellipsis: true, width: 280, fixed: 'left' },
        { title: '主管部门', key: 'meta.dept', width: 130, ellipsis: true },
        { title: '发文字号', dataIndex: 'doc_no', key: 'doc_no', width: 185, ellipsis: true },
        { title: '发布日期', dataIndex: 'issued_date', key: 'issued_date', width: 115 },
        { title: '效力状态', key: 'status', width: 95 },
        { title: '条款/分段', key: 'n_chunks', width: 95 },
        { title: '操作', key: 'op', width: 76, fixed: 'right' },
      ]
    }
    if (dt === 'finance') {
      return [
        { title: '报表/报告名称', key: 'title', ellipsis: true, width: 250, fixed: 'left' },
        { title: '公司主体', key: 'meta.entity', width: 150, ellipsis: true },
        { title: '报告期', key: 'meta.period', width: 120, ellipsis: true },
        { title: '审计/口径', key: 'meta.audit_status', width: 110 },
        { title: '币种单位', key: 'meta.currency', width: 105 },
        { title: '核心指标与表摘要', key: 'meta.metrics', width: 220, ellipsis: true },
        { title: '分段/表数', key: 'n_chunks', width: 95 },
        { title: '操作', key: 'op', width: 76, fixed: 'right' },
      ]
    }
    if (dt === 'contract') {
      return [
        { title: '合同/协议名称', key: 'title', ellipsis: true, width: 250, fixed: 'left' },
        { title: '甲方', key: 'meta.party_a', width: 160, ellipsis: true },
        { title: '乙方 / 相对方', key: 'meta.party_b', width: 160, ellipsis: true },
        { title: '合同金额', key: 'meta.amount', width: 130, ellipsis: true },
        { title: '签订日期', key: 'meta.sign_date', width: 115 },
        { title: '履行状态', key: 'meta.contract_status', width: 100 },
        { title: '操作', key: 'op', width: 76, fixed: 'right' },
      ]
    }
    if (dt === 'report') {
      return [
        { title: '报告/方案名称', key: 'title', ellipsis: true, width: 260, fixed: 'left' },
        { title: '类型/阶段', key: 'meta.stage', width: 120, ellipsis: true },
        { title: '编制单位 / 作者', key: 'meta.author', width: 150, ellipsis: true },
        { title: '核心主题摘要', dataIndex: 'summary', key: 'summary', width: 260, ellipsis: true },
        { title: '日期', dataIndex: 'issued_date', key: 'issued_date', width: 115 },
        { title: '章节块数', key: 'n_chunks', width: 90 },
        { title: '操作', key: 'op', width: 76, fixed: 'right' },
      ]
    }
    if (dt === 'spreadsheet') {
      return [
        { title: '台账/表格名称', key: 'title', ellipsis: true, width: 240, fixed: 'left' },
        { title: '工作表 (Sheets)', key: 'meta.sheets', width: 160, ellipsis: true },
        { title: '核心表头字段', key: 'meta.columns', width: 260, ellipsis: true },
        { title: '数据规模', key: 'meta.row_count', width: 100 },
        { title: '统计周期', key: 'meta.stat_period', width: 115 },
        { title: '表切片数', key: 'n_chunks', width: 90 },
        { title: '操作', key: 'op', width: 76, fixed: 'right' },
      ]
    }
    if (dt === 'image') {
      return [
        { title: '图像/图纸名称', key: 'title', ellipsis: true, width: 240, fixed: 'left' },
        { title: '图像类别', key: 'meta.image_type', width: 120 },
        { title: 'AI 视觉摘要与图中文字提要', key: 'meta.visual_summary', width: 340, ellipsis: true },
        { title: '尺寸/格式', key: 'meta.dimensions', width: 110 },
        { title: '日期', dataIndex: 'issued_date', key: 'issued_date', width: 115 },
        { title: '操作', key: 'op', width: 76, fixed: 'right' },
      ]
    }
    // 混合多态视图（默认）：零空白格，自适应展示任意文件性质的核心属性胶囊
    return [
      { title: '文件名称与路径', key: 'title', ellipsis: true, width: 260, fixed: 'left' },
      { title: '文件性质', key: 'doc_type', width: 105 },
      { title: '核心属性 / 智能提取（多态列）', key: 'polymorphic', width: 380 },
      { title: '切分与内容块', key: 'chunk_info', width: 130 },
      { title: '日期', dataIndex: 'issued_date', key: 'issued_date', width: 110 },
      { title: '操作', key: 'op', width: 76, fixed: 'right' },
    ]
  })

  const columns = dynamicColumns

  let tableRo = null

  function measureTable() {
    const wrap = tableCard.value
    if (!wrap) return
    const pag = wrap.querySelector('.ui-table-pagination')
    const head = wrap.querySelector('.ui-table-header')
    const pagH = pag ? pag.getBoundingClientRect().height : 45
    const headH = head ? head.getBoundingClientRect().height : 37
    tableY.value = Math.max(180, Math.floor(wrap.clientHeight - pagH - headH))
  }

  function bindTableMeasure() {
    nextTick(() => {
      const el = tableCard.value
      if (!el) return
      if (tableRo) tableRo.disconnect()
      tableRo = new ResizeObserver(() => measureTable())
      tableRo.observe(el)
      measureTable()
      nextTick(measureTable)
    })
  }

  const drawerWidth = ref(960)

  function syncDrawerWidth() {
    const w = window.innerWidth || 960
    drawerWidth.value = Math.min(960, Math.max(320, w))
  }

  const catalogAlive = ref(false)

  let docsLoadedOnce = false

  function armCatalog() {
    catalogAlive.value = true
    if (!docsLoadedOnce) loadDocs()
    nextTick(bindTableMeasure)
  }

  watch(ctx.tab, (t) => { if (t === 'catalog') armCatalog() })

  watch(docs, () => { if (ctx.tab.value === 'catalog') nextTick(measureTable) })

  let drawerResizeRaf = 0

  function onWinResizeDrawer() {
    if (drawerResizeRaf) return
    drawerResizeRaf = requestAnimationFrame(() => {
      drawerResizeRaf = 0
      syncDrawerWidth()
    })
  }

  onMounted(() => {
    syncDrawerWidth()
    window.addEventListener('resize', onWinResizeDrawer)
    if (ctx.tab.value === 'catalog') armCatalog()
  })

  onBeforeUnmount(() => {
    if (drawerResizeRaf) cancelAnimationFrame(drawerResizeRaf)
    window.removeEventListener('resize', onWinResizeDrawer)
    if (tableRo) tableRo.disconnect()
  })

  const drawerOpen = ref(false)

  function onDocDrawerClose() {
    if (!currentDocId.value && !doc.title) return
    const label = clipUndoLabel(doc.title || '文档')
    pushUndoToast({
      message: `文档「${label}」已被关闭`,
      onUndo() {
        drawerOpen.value = true
      },
    })
  }

  const doc = reactive({ chunks: [] })

  const docLoading = ref(false)

  const activeSeq = ref(0)

  const currentDocId = ref(null)

  const docView = ref('text')

  const originPage = ref(1)

  const pageScroll = ref(null)

  const pdfScale = ref(0.6)

  const pdfPanning = ref(false)

  let pdfPan = { x: 0, y: 0, sl: 0, st: 0 }

  const ZOOM_STEPS = [0.5, 0.6, 0.75, 1, 1.25, 1.5, 2, 2.5, 3]

  const zoomLabel = computed(() => (
    Math.abs(pdfScale.value - 1) < 0.001 ? '适应宽度' : `${Math.round(pdfScale.value * 100)}%`
  ))

  function setPdfScale(next, origin) {
    const el = pageScroll.value
    const old = pdfScale.value
    const clamped = Math.min(3, Math.max(0.5, Math.round(next * 100) / 100))
    if (Math.abs(clamped - old) < 0.001) return
    const ratio = clamped / old
    const cx = origin && origin.x != null ? origin.x : (el ? el.clientWidth / 2 : 0)
    const cy = origin && origin.y != null ? origin.y : (el ? el.clientHeight / 2 : 0)
    pdfScale.value = clamped
    nextTick(() => {
      if (!el) return
      el.scrollLeft = (el.scrollLeft + cx) * ratio - cx
      el.scrollTop = (el.scrollTop + cy) * ratio - cy
      if (clamped <= 1) el.scrollLeft = 0
    })
  }

  function zoomIn() {
    const n = ZOOM_STEPS.find((s) => s > pdfScale.value + 0.001)
    setPdfScale(n || ZOOM_STEPS[ZOOM_STEPS.length - 1])
  }

  function zoomOut() {
    const n = [...ZOOM_STEPS].reverse().find((s) => s < pdfScale.value - 0.001)
    setPdfScale(n || ZOOM_STEPS[0])
  }

  function onZoomPreset(e) {
    setPdfScale(Number(e.key))
  }

  function resetPdfZoom() {
    setPdfScale(0.6)
  }

  function onPdfWheel(e) {
    if (!(e.ctrlKey || e.metaKey)) return
    e.preventDefault()
    const el = pageScroll.value
    if (!el) return
    const factor = e.deltaY < 0 ? 1.1 : 1 / 1.1
    const rect = el.getBoundingClientRect()
    setPdfScale(pdfScale.value * factor, {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  function onPdfDown(e) {
    if (e.button !== 0 || e.ctrlKey || e.metaKey) return
    const el = pageScroll.value
    if (!el) return
    pdfPanning.value = true
    pdfPan = { x: e.clientX, y: e.clientY, sl: el.scrollLeft, st: el.scrollTop }
    try { el.setPointerCapture(e.pointerId) } catch (err) { /* ignore */ }
  }

  function onPdfMove(e) {
    if (!pdfPanning.value) return
    const el = pageScroll.value
    if (!el) return
    el.scrollLeft = pdfPan.sl - (e.clientX - pdfPan.x)
    el.scrollTop = pdfPan.st - (e.clientY - pdfPan.y)
  }

  function onPdfUp(e) {
    pdfPanning.value = false
    const el = pageScroll.value
    if (el && e && e.pointerId != null) {
      try { el.releasePointerCapture(e.pointerId) } catch (err) { /* ignore */ }
    }
  }

  watch(pageScroll, (el, prev) => {
    if (prev) prev.removeEventListener('wheel', onPdfWheel)
    if (el) el.addEventListener('wheel', onPdfWheel, { passive: false })
  })

  const canPdf = computed(() => {
    const ext = (doc.file_ext || '').toLowerCase()
    if (ext === '.pdf' || IMAGE_EXT.includes(ext) || ['.bmp', '.tif', '.tiff'].includes(ext)) return true
    const t = doc.text_source || ''
    return t === 'paddleocr-vl' || t === 'pdf-layer' || t === 'vlm' || t === 'vlm+ocr' || t === 'image-meta'
  })

  const pageList = computed(() => {
    const n = doc.n_pages || 1
    return Array.from({ length: n }, (_, i) => i + 1)
  })

  const nearPages = ref({})

  const loadedPages = ref({})

  function pageShown(p) {
    return !!loadedPages.value[p]
  }

  function markPageShown(p) {
    if (!p || loadedPages.value[p]) return
    loadedPages.value = { ...loadedPages.value, [p]: 1 }
  }

  function onImgMount(vnode, p) {
    const el = vnode && vnode.el ? vnode.el : vnode
    if (el && el.complete && el.naturalWidth) onPageLoaded(p)
  }

  function markNear(center) {
    const n = Number(doc.n_pages) || 1
    const p = Math.min(n, Math.max(1, center || 1))
    const next = { ...nearPages.value }
    for (let i = Math.max(1, p - 2); i <= Math.min(n, p + 2); i++) next[i] = 1
    nearPages.value = next
  }

  function pageReady(p) {
    return !!nearPages.value[p]
  }

  const activeChunk = computed(
    () => (doc.chunks || []).find((c) => c.seq === activeSeq.value) || null
  )

  const hitPage = computed(
    () => (activeChunk.value && activeChunk.value.page_start) || 0
  )

  const activeChunkId = computed(() => (activeChunk.value && activeChunk.value.id) || null)

  watch(currentDocId, () => {
    nearPages.value = {}
    loadedPages.value = {}
  })

  watch(activeChunkId, () => {
    const p = hitPage.value
    if (!p || !loadedPages.value[p]) return
    const next = { ...loadedPages.value }
    delete next[p]
    loadedPages.value = next
  })

  watch([originPage, hitPage, () => doc.n_pages], () => {
    markNear(originPage.value || hitPage.value || 1)
  })

  function onPageScroll(e) {
    const el = e.target
    const wraps = el.querySelectorAll('.page-wrap')
    const top = el.scrollTop + el.clientHeight * 0.3
    for (const w of wraps) {
      if (w.offsetTop <= top) {
        const p = Number(w.dataset.page)
        if (p) originPage.value = p
      }
    }
  }

  function onPageImgError(e) {
    const img = e.target
    if (!img.dataset.retry) {
      img.dataset.retry = '1'
      const base = img.getAttribute('src').split('&_r=')[0]
      setTimeout(() => { img.src = base + '&_r=' + Date.now() }, 800)
      return
    }
    const wrap = img.closest('[data-page]')
    if (wrap) markPageShown(Number(wrap.dataset.page))
  }

  const didJump = ref(false)

  function onPageLoaded(p) {
    markPageShown(p)
    if (!didJump.value && hitPage.value && p === hitPage.value) {
      didJump.value = true
      nextTick(() => jumpToHit())
    }
  }

  function jumpToHit(tries) {
    const el = pageScroll.value
    if (!el || !hitPage.value) return
    const w = el.querySelector('.page-wrap[data-page="' + hitPage.value + '"]')
    if (!w) return
    const n = tries || 0
    if (w.offsetTop <= 0 && n < 30) {
      setTimeout(() => jumpToHit(n + 1), 150)
      return
    }
    el.scrollTo({ top: Math.max(0, w.offsetTop - 8), behavior: 'auto' })
    originPage.value = hitPage.value
  }

  function setDocView(v) {
    docView.value = v
    if (v === 'text') ctx.pulseChunks()
    if (v === 'pdf') {
      originPage.value = hitPage.value || 1
      nextTick(() => jumpToHit())
    }
  }

  async function openDoc(docId, chunkId) {
    ensureDomainStyle('docs')
    drawerOpen.value = true
    docLoading.value = true
    currentDocId.value = docId
    activeSeq.value = 0
    originPage.value = 0
    pdfScale.value = 0.6
    pdfPanning.value = false
    nextTick(() => {
      const el = pageScroll.value
      if (el) el.scrollLeft = 0
    })
    try {
      const d = await api.get('/api/doc/' + docId)
      Object.keys(doc).forEach((k) => delete doc[k])
      Object.assign(doc, d)
      await nextTick()
      let target = null
      if (chunkId) target = doc.chunks.find((c) => c.id === chunkId)
      const ext = (doc.file_ext || '').toLowerCase()
      const asPdf = (
        ext === '.pdf' ||
        IMAGE_EXT.includes(ext) ||
        doc.text_source === 'paddleocr-vl' ||
        doc.text_source === 'pdf-layer'
      )
      docView.value = asPdf ? 'pdf' : 'text'
      if (!asPdf) ctx.pulseChunks()
      if (target) {
        activeSeq.value = target.seq
        originPage.value = target.page_start || 1
        await nextTick()
        didJump.value = false
        if (asPdf) {
          jumpToHit()
        } else {
          const el = document.querySelector('.chunk.active')
          if (el) el.scrollIntoView({ block: 'center', behavior: 'smooth' })
        }
      }
    } finally {
      docLoading.value = false
    }
  }

  async function openFile() {
    const r = await api.post('/api/open', { doc_id: currentDocId.value })
    if (!r.ok) message.error(r.error || '打开失败')
  }

  async function loadStats() {
    Object.assign(ctx.stats, await api.get('/api/stats'))
  }

  async function loadFacets() {
    const data = await api.get('/api/facets')
    Object.assign(ctx.facets, data)
    for (const p of (data.tree || [])) {
      if (expandedProjs[p.name] === undefined) expandedProjs[p.name] = true
    }
  }

  async function loadDocs() {
    docsLoadedOnce = true
    docs.value = await api.get('/api/docs')
  }

  function applyKbOff(names) {
    const off = {}
    for (const name of names || []) off[name] = true
    for (const key of Object.keys(kbOff)) {
      if (!off[key]) delete kbOff[key]
    }
    Object.assign(kbOff, off)
  }

  async function loadKb() {
    try {
      const data = await api.get('/api/kb')
      applyKbOff(data && data.disabled)
    } catch (e) { /* 旧进程还没有这个接口时，开关保持打开 */ }
  }

  async function toggleProjectKb(row) {
    const name = (row && (row.project || row.name)) || ''
    if (!name) return
    const enabled = !!kbOff[name]
    try {
      const data = await api.post('/api/kb', { project: name, enabled })
      if (data && data.error) {
        message.error(data.error)
        return
      }
      applyKbOff(data && data.disabled)
    } catch (e) {
      message.error('没能切换文库，请重启 O2 后再试')
    }
  }

  function isProjExpanded(projName) {
    return expandedProjs[projName] !== false
  }

  function selectTreeScope(projName, folderPath) {
    activeTreeDocId.value = null
    if (projName && !folderPath && catProject.value === projName && !catFolder.value) {
      expandedProjs[projName] = !isProjExpanded(projName)
    } else if (projName) {
      expandedProjs[projName] = true
    }
    catProject.value = projName || ''
    catFolder.value = folderPath || ''
    if (ctx.filters) {
      ctx.filters.project = catProject.value || undefined
      if (ctx.catalogViewMode && ctx.catalogViewMode.value === 'search' && (ctx.q && (ctx.q.value || '').trim())) {
        ctx.doSearch()
      }
    }
    nextTick(measureTable)
  }

  function setCatDocType(dt) {
    catDocType.value = dt || ''
    nextTick(measureTable)
  }

  let rebuildTimer = 0

  let rebuildPollBusy = false

  async function rebuild() {
    await ctx.persistConfig()
    const r = await api.post('/api/rebuild', {})
    if (r.ok) {
      message.info(r.msg)
      clearInterval(rebuildTimer)
      rebuildTimer = setInterval(async () => {
        if (rebuildPollBusy || (typeof document !== 'undefined' && document.hidden)) return
        rebuildPollBusy = true
        try {
          await loadStats()
          if (!ctx.stats.rebuilding) {
            clearInterval(rebuildTimer)
            rebuildTimer = 0
            loadFacets()
            loadDocs()
            message.success('索引重建完成')
          }
        } finally {
          rebuildPollBusy = false
        }
      }, 2000)
    } else {
      message.warning(r.error)
    }
  }

  function rowClick(record) {
    if (record && record._placeholder) {
      return { onClick: () => { ingest.open = true } }
    }
    return {
      draggable: true,
      onClick: (e) => {
        if (e.target.closest('.doc-op, .aui-dropdown-content, [data-shadcn-portal], [data-reka-popper-content-wrapper]')) return
        activeTreeDocId.value = record.id
        if (record.project) {
          treeExpanded[treeKeyProject(record.project)] = true
          if (record.folder) {
            const acc = []
            for (const p of String(record.folder).split('/')) {
              if (!p) continue
              acc.push(p)
              treeExpanded[treeKeyFolder(record.project, acc.join('/'))] = true
            }
          }
        }
        openDoc(record.id, null)
      },
      onDragstart: (e) => {
        draggingItem.value = {
          kind: 'doc', id: record.id,
          project: record.project || '', folder: record.folder || '',
        }
        try {
          e.dataTransfer.effectAllowed = 'move'
          e.dataTransfer.setData('text/plain', JSON.stringify(draggingItem.value))
        } catch (err) { /* ignore */ }
      },
      onDragend: () => {
        draggingItem.value = null
        dropTargetKey.value = ''
      },
    }
  }

  const ingest = reactive({
    open: false,
    doc_id: null,
    file: null,
    filename: '',
    tmp_id: '',
    parsing: false,
    saving: false,
    percent: 0,
    progressText: '',
    project: '默认资料库',
    folder: '',
    dept: '',
    doc_type: 'regulation',
    chunk_profile: 'auto',
    title: '',
    doc_no: '',
    issued_date: '',
    status: '现行',
    summary: '',
    tags: [],
    meta: {},
    batchMode: false,
    batchRunning: false,
    batchItems: [],
    skipExisting: true,
  })

  let ingestAbort = null

  let currentBatchId = ''

  let batchStopRequested = false

  const batchItemAborts = new Map()

  let batchQueueTimer = 0

  let pendingBatchFiles = []

  function makeBatchUid(prefix) {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`
  }

  function sendCancelIngest(payload) {
    if (!payload || (!payload.batch_id && !payload.task_id)) return
    try {
      fetch('/api/docs/cancel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      }).catch(() => {})
    } catch (e) { /* ignore */ }
  }

  const batchHasGap = computed(() => (
    ingest.batchMode
    && !ingest.batchRunning
    && ingest.batchItems.some((x) => x.state !== 'done' && x.state !== 'skipped')
  ))

  const batchStats = computed(() => {
    const items = ingest.batchItems || []
    const total = items.length
    const done = items.filter((x) => x.state === 'done').length
    const skipped = items.filter((x) => x.state === 'skipped').length
    const settled = done + skipped
    const left = Math.max(0, total - settled)
    return { total, done, skipped, settled, left }
  })

  const batchActiveFileName = computed(() => {
    const cur = (ingest.batchItems || []).find((x) => x.state === 'running')
    return cur ? cur.name : ''
  })

  const projectOptions = computed(() => (ctx.facets.projects || []).map((p) => ({ value: p })))

  const folderOptions = computed(() => {
    const p = ingest.open ? ingest.project : (metaModal.open ? metaModal.project : catProject.value)
    const hit = (ctx.facets.tree || []).find((x) => x.name === p)
    if (hit && hit.folders) return hit.folders.map((f) => ({ value: f.path }))
    return (ctx.facets.folders || []).map((f) => ({ value: f }))
  })

  const deptOptions = computed(() => (ctx.facets.depts || []).map((d) => ({ value: d })))

  const folderModal = reactive({
    open: false, project: '', path: '', mode: 'create',
    origProject: '', origPath: '',
  })

  const metaModal = reactive({
    open: false,
    saving: false,
    doc_id: null,
    project: '',
    folder: '',
    dept: '',
    doc_type: 'regulation',
    title: '',
    doc_no: '',
    issued_date: '',
    status: '现行',
    summary: '',
    meta: {},
  })

  function openFolderModal(proj, parentPath) {
    folderModal.mode = 'create'
    folderModal.origProject = ''
    folderModal.origPath = ''
    folderModal.project = proj || catProject.value || '默认资料库'
    folderModal.path = parentPath ? (parentPath + '/') : ''
    folderModal.open = true
  }

  function openRenameFolderModal(proj, folder) {
    folderModal.mode = 'rename'
    folderModal.origProject = proj
    folderModal.origPath = folder || ''
    folderModal.project = proj
    folderModal.path = folder || ''
    folderModal.open = true
  }

  async function confirmCreateFolder() {
    const proj = (folderModal.project || '').trim()
    const path = (folderModal.path || '').replace(/\\/g, '/').replace(/^\/+|\/+$/g, '').trim()
    if (!proj) {
      message.warning('请输入项目名称')
      return Promise.reject()
    }
    if (folderModal.mode === 'rename') {
      if (proj === folderModal.origProject && path === (folderModal.origPath || '')) {
        folderModal.open = false
        return
      }
      const j = await api.post('/api/folders/move', {
        src_project: folderModal.origProject,
        src_path: folderModal.origPath || '',
        dst_project: proj,
        dst_path: path,
      })
      if (!j.ok) {
        message.error(j.error || '重命名失败')
        return Promise.reject()
      }
      folderModal.open = false
      treeExpanded[treeKeyProject(proj)] = true
      if (path) treeExpanded[treeKeyFolder(proj, path)] = true
      await loadFacets()
      await loadDocs()
      selectTreeScope(proj, path)
      message.success(`已重命名，共调整 ${j.moved_docs || 0} 份文件`)
      return
    }
    const j = await api.post('/api/folders/create', { project: proj, path })
    if (!j.ok) {
      message.error(j.error || '创建失败')
      return Promise.reject()
    }
    folderModal.open = false
    expandedProjs[proj] = true
    treeExpanded[treeKeyProject(proj)] = true
    if (path) treeExpanded[treeKeyFolder(proj, path)] = true
    await loadFacets()
    selectTreeScope(proj, path)
    message.success(path ? `已创建文件夹「${proj} / ${path}」` : `已创建项目「${proj}」`)
  }

  function removeFolderNode(proj, path, count) {
    const label = path ? `文件夹「${clipUndoLabel(proj + ' / ' + path, 22)}」` : `项目「${clipUndoLabel(proj, 18)}」`
    const n = Number(count) || 0
    const executeDeferred = () => {
      const prevDocs = docs.value.slice()
      const prevProject = catProject.value
      const prevFolder = catFolder.value
      const prevActiveDocId = activeTreeDocId.value
      const prevFacetsProjects = (ctx.facets.projects || []).slice()
      const prevFacetsFolders = ctx.facets.folders ? JSON.parse(JSON.stringify(ctx.facets.folders)) : null
      const matchesNode = (d) => {
        if (!d || d.project !== proj) return false
        if (!path) return true
        const f = d.folder || ''
        return f === path || f.startsWith(path + '/')
      }
      docs.value = docs.value.filter((d) => !matchesNode(d))
      if (!path && Array.isArray(ctx.facets.projects)) {
        ctx.facets.projects = ctx.facets.projects.filter((x) => (typeof x === 'string' ? x !== proj : x && x.name !== proj))
      }
      if (ctx.facets.folders && Array.isArray(ctx.facets.folders[proj])) {
        ctx.facets.folders[proj] = ctx.facets.folders[proj].filter((f) => {
          const fp = typeof f === 'string' ? f : (f && (f.path || f.name)) || ''
          return path ? !(fp === path || fp.startsWith(path + '/')) : false
        })
      }
      const inScope = catProject.value === proj && (
        !path || catFolder.value === path || (catFolder.value || '').startsWith(path + '/')
      )
      if (inScope) {
        activeTreeDocId.value = null
        selectTreeScope(path ? proj : '', '')
      }
      pushUndoToast({
        message: n > 0 ? `${label}及 ${n} 份文件已被删除` : `${label}已被删除`,
        onUndo() {
          docs.value = prevDocs
          if (Array.isArray(prevFacetsProjects)) ctx.facets.projects = prevFacetsProjects
          if (prevFacetsFolders) ctx.facets.folders = prevFacetsFolders
          if (inScope) {
            selectTreeScope(prevProject, prevFolder)
            activeTreeDocId.value = prevActiveDocId
          }
        },
        async onCommit({ flush }) {
          const j = await postKeepalive('/api/folders/delete', {
            project: proj, path, force: n > 0,
          }, flush)
          if (flush) return
          if (!j || !j.ok) {
            docs.value = prevDocs
            if (Array.isArray(prevFacetsProjects)) ctx.facets.projects = prevFacetsProjects
            if (prevFacetsFolders) ctx.facets.folders = prevFacetsFolders
            message.error((j && j.error) || '删除失败')
            return
          }
          await refreshCatalogTree()
        },
      })
    }
    if (n > 0) {
      uiConfirm({
        title: `删除${label}及其下 ${n} 份文件？`,
        content: '确认后仍可在右下角 3 秒内点击 Undo 撤销。',
        okText: '删除',
        okType: 'danger',
        cancelText: '取消',
        onOk() {
          executeDeferred()
        },
      })
    } else {
      executeDeferred()
    }
  }

  function deleteDocRecord(record) {
    if (!record || !record.id) return
    const idx = docs.value.findIndex((d) => d.id === record.id)
    const removed = idx >= 0 ? docs.value[idx] : record
    const wasActiveTree = activeTreeDocId.value === record.id
    const wasDrawerOpen = currentDocId.value === record.id && drawerOpen.value
    if (idx >= 0) docs.value = docs.value.filter((d) => d.id !== record.id)
    if (wasActiveTree) activeTreeDocId.value = null
    if (wasDrawerOpen) drawerOpen.value = false
    const label = clipUndoLabel(record.title || '该文件')
    pushUndoToast({
      message: `文档「${label}」已被删除`,
      onUndo() {
        if (idx >= 0 && !docs.value.some((d) => d.id === removed.id)) {
          const next = docs.value.slice()
          next.splice(Math.min(idx, next.length), 0, removed)
          docs.value = next
        }
        if (wasActiveTree) activeTreeDocId.value = record.id
        if (wasDrawerOpen) drawerOpen.value = true
      },
      async onCommit({ flush }) {
        const j = await postKeepalive('/api/docs/delete', { doc_ids: [record.id] }, flush)
        if (flush) return
        if (!j || !j.ok) {
          if (idx >= 0 && !docs.value.some((d) => d.id === removed.id)) {
            const next = docs.value.slice()
            next.splice(Math.min(idx, next.length), 0, removed)
            docs.value = next
          }
          message.error((j && j.error) || '删除失败')
          return
        }
        await refreshCatalogTree()
        await loadStats()
      },
    })
  }

  function confirmClearKnowledgeBase() {
    uiConfirm({
      title: '彻底清空当前 Agent 内的全部知识库资料？',
      content: '将清空本软件内所有文档记录、全文与向量索引、OCR 缓存及内部托管副本，并将知识库目录切换为内部独立目录（绝不删除你桌面或其它位置的原始文件）。',
      okText: '确认清空',
      okType: 'danger',
      cancelText: '取消',
      async onOk() {
        let j
        try {
          j = await api.post('/api/kb/clear', { detach_external_src: true, clear_ocr_cache: true })
        } catch (e) {
          message.error((e && e.message) || '清空失败，请检查服务是否正常运行')
          return Promise.reject(e)
        }
        if (!j || !j.ok) {
          message.error((j && j.error) || '清空失败')
          return Promise.reject()
        }
        activeTreeDocId.value = null
        drawerOpen.value = false
        for (const k of Object.keys(doc)) delete doc[k]
        doc.chunks = []
        currentDocId.value = null
        selectTreeScope('', '')
        await refreshCatalogTree()
        await loadKb()
        if (typeof ctx.loadConfig === 'function') await ctx.loadConfig()
        message.success(`已彻底清空 ${j.removed_docs || 0} 份知识库记录`)
      },
    })
  }

  async function organizeCurrentProject() {
    const proj = catProject.value
    if (!proj) {
      message.info('请先在左侧选择一个项目')
      return
    }
    organizing.value = true
    try {
      const j = await api.post('/api/docs/organize', { project: proj })
      if (!j.ok) {
        message.error(j.error || '智能归档失败')
        return
      }
      await loadFacets()
      await loadDocs()
      message.success(`AI 智能归档完成，已整理 ${j.updated || 0} 份文件的目录与性质`)
    } finally {
      organizing.value = false
    }
  }

  function openEditMeta(record) {
    if (!record || !record.id) return
    metaModal.doc_id = record.id
    metaModal.project = record.project || '默认资料库'
    metaModal.folder = record.folder || ''
    metaModal.dept = record.dept || ''
    metaModal.doc_type = record.doc_type || 'regulation'
    metaModal.title = record.title || ''
    metaModal.doc_no = record.doc_no || ''
    metaModal.issued_date = record.issued_date || ''
    metaModal.status = record.status || '现行'
    metaModal.summary = record.summary || ''
    metaModal.meta = { ...(record.meta || {}) }
    metaModal.open = true
  }

  async function confirmSaveMeta() {
    if (!metaModal.doc_id) return
    metaModal.saving = true
    try {
      const j = await api.post('/api/docs/meta', {
        doc_id: metaModal.doc_id,
        project: metaModal.project,
        folder: metaModal.folder,
        dept: metaModal.dept,
        doc_type: metaModal.doc_type,
        title: metaModal.title,
        doc_no: metaModal.doc_no,
        issued_date: metaModal.issued_date,
        status: metaModal.status,
        summary: metaModal.summary,
        meta: metaModal.meta,
      })
      if (!j.ok) {
        message.error(j.error || '保存失败')
        return Promise.reject()
      }
      metaModal.open = false
      await loadDocs()
      await loadFacets()
      if (drawerOpen.value && currentDocId.value === metaModal.doc_id) {
        const d = await api.get('/api/doc/' + metaModal.doc_id)
        Object.assign(doc, d)
      }
      message.success('属性已更新')
    } finally {
      metaModal.saving = false
    }
  }

  function goToSettings(section) {
    ctx.tab.value = 'settings'
    if (section) ctx.settingsSection.value = section
  }

  function onIngestTypeChange(dt) {
    const spec = DOC_TYPE_MAP[dt]
    if (spec && spec.chunk) ingest.chunk_profile = spec.chunk
  }

  function resetIngest() {
    if (ingestAbort) {
      ingestAbort.abort()
      ingestAbort = null
    }
    for (const ctrl of batchItemAborts.values()) {
      try { ctrl.abort() } catch (e) { /* ignore */ }
    }
    batchItemAborts.clear()
    currentBatchId = ''
    batchStopRequested = false
    clearTimeout(batchQueueTimer)
    pendingBatchFiles = []
    ingest.open = false
    ingest.doc_id = null
    ingest.file = null
    ingest.filename = ''
    ingest.tmp_id = ''
    ingest.parsing = false
    ingest.saving = false
    ingest.percent = 0
    ingest.progressText = ''
    ingest.project = catProject.value || '默认资料库'
    ingest.folder = catFolder.value || ''
    ingest.dept = ''
    ingest.doc_type = catDocType.value || 'regulation'
    ingest.chunk_profile = 'auto'
    ingest.title = ''
    ingest.doc_no = ''
    ingest.issued_date = ''
    ingest.status = '现行'
    ingest.summary = ''
    ingest.tags = []
    ingest.meta = {}
    ingest.batchMode = false
    ingest.batchRunning = false
    ingest.batchItems = []
  }

  function openIngest(docId) {
    ensureDomainStyle('docs')
    if (!docId && ingest.batchMode && ingest.batchItems.length) {
      ingest.open = true
      return
    }
    resetIngest()
    ingest.doc_id = docId || null
    ingest.open = true
  }

  function triggerFolderUpload() {
    if (folderUploadInput.value) {
      folderUploadInput.value.value = ''
      folderUploadInput.value.click()
    }
  }

  function onFolderInputPicked(e) {
    const files = Array.from((e && e.target && e.target.files) || [])
    if (!files.length) return
    const validExts = new Set(INGEST_ACCEPT.split(','))
    const filtered = files.filter((f) => {
      if (!f.name || f.name.startsWith('~$') || f.name.startsWith('.')) return false
      const dot = f.name.lastIndexOf('.')
      const ext = dot >= 0 ? f.name.slice(dot).toLowerCase() : ''
      return validExts.has(ext)
    })
    if (!filtered.length) {
      message.warning('所选文件夹中没有受支持的文件格式')
      return
    }
    resetIngest()
    // 若当前未选定项目，则默认以拖入的根文件夹作为项目名
    const firstRel = (filtered[0].webkitRelativePath || '').replace(/\\/g, '/')
    const rootFolder = firstRel.includes('/') ? firstRel.split('/')[0] : ''
    ingest.project = catProject.value || rootFolder || '默认资料库'
    ingest.folder = catFolder.value || ''
    ingest.open = true
    runBatchIngest(filtered)
  }

  function onIngestFile(file) {
    if (ingest.doc_id) {
      ingest.batchMode = false
      ingest.file = file
      ingest.filename = file.name
      ingest.tmp_id = ''
      parseIngest(file)
      return false
    }
    pendingBatchFiles.push(file)
    clearTimeout(batchQueueTimer)
    batchQueueTimer = setTimeout(() => {
      const list = pendingBatchFiles.slice()
      pendingBatchFiles = []
      if (list.length === 1 && !ingest.batchMode) {
        ingest.file = list[0]
        ingest.filename = list[0].name
        ingest.tmp_id = ''
        parseIngest(list[0])
      } else {
        runBatchIngest(list)
      }
    }, 60)
    return false
  }

  function applyIngestMeta(j, file) {
    ingest.tmp_id = j.tmp_id
    ingest.project = j.project || ingest.project || '默认资料库'
    // 仅当用户手动指定文件夹或上传本地子文件夹时才保留 folder，不自动分类
    ingest.folder = ingest.folder || ((file && file.webkitRelativePath && file.webkitRelativePath.includes('/')) ? (j.folder || '') : '')
    ingest.dept = j.dept || ''
    ingest.doc_type = j.doc_type || 'general'
    ingest.chunk_profile = j.chunk_profile || 'auto'
    ingest.title = j.title || ''
    ingest.doc_no = j.doc_no || ''
    ingest.issued_date = j.issued_date || ''
    ingest.status = j.status || '现行'
    ingest.summary = j.summary || ''
    ingest.tags = j.tags || []
    ingest.meta = { ...(j.meta || {}) }
    ingest.filename = j.filename || (file && file.name) || ingest.filename
  }

  async function parseSingleFileUpload(file, relPath, onProg, opts) {
    const fd = new FormData()
    fd.append('file', file)
    fd.append('project', ingest.project || '')
    fd.append('folder', ingest.folder || '')
    if (relPath) fd.append('rel_path', relPath)
    if (ingest.doc_id || !ingest.skipExisting) fd.append('skip_existing', '0')
    if (opts && opts.autoCommit) fd.append('auto_commit', '1')
    if (opts && opts.batchId) fd.append('batch_id', opts.batchId)
    if (opts && opts.taskId) fd.append('task_id', opts.taskId)
    const sig = (opts && opts.signal) || (ingestAbort ? ingestAbort.signal : undefined)
    const r = await fetch('/api/docs/parse', {
      method: 'POST',
      body: fd,
      signal: sig,
    })
    const ctype = r.headers.get('content-type') || ''
    if (!ctype.includes('event-stream')) {
      const j = await r.json().catch(() => ({}))
      if (!j.ok) throw new Error(j.error || '识别失败')
      return j
    }
    let result = null
    let errMsg = ''
    let errCancelled = false
    await readSse(r, (ev) => {
      if (ev.type === 'progress' && onProg) {
        onProg(ev)
      } else if (ev.type === 'done') {
        result = ev
      } else if (ev.type === 'error') {
        errMsg = ev.error || '识别失败'
        if (ev.cancelled) errCancelled = true
      }
    })
    if (errCancelled) {
      const err = new Error(errMsg || '已停止导入')
      err.name = 'AbortError'
      throw err
    }
    if (errMsg) throw new Error(errMsg)
    if (result && result.skipped) return result
    if (!result || !result.tmp_id) throw new Error('识别中断')
    return result
  }

  async function parseIngest(file) {
    if (ingestAbort) ingestAbort.abort()
    ingestAbort = new AbortController()
    ingest.parsing = true
    ingest.tmp_id = ''
    ingest.percent = 2
    ingest.progressText = '正在上传并分析文件结构…'
    try {
      const rel = file.webkitRelativePath || ''
      const j = await parseSingleFileUpload(file, rel, (ev) => {
        ingest.percent = ev.percent || 0
        ingest.progressText = ev.message || ingest.progressText
      })
      if (j.skipped) {
        const loc = j.existing_location || (j.folder ? `${j.project} / ${j.folder}` : (j.project || ''))
        const tip = loc ? `已在库（${loc}），可取消勾选“跳过已在库”强制重导` : '这份文件已在库，已跳过'
        ingest.percent = 100
        ingest.progressText = tip
        ingest.filename = j.filename || file.name
        message.info(tip)
        return
      }
      applyIngestMeta(j, file)
      ingest.percent = 100
      ingest.progressText = '识别完成'
      message.success(`已自动判定为「${docTypeLabel(ingest.doc_type)}」，请核对后入库`)
    } catch (e) {
      if (e && e.name === 'AbortError') return
      message.error(e.message || String(e))
    } finally {
      ingest.parsing = false
      ingestAbort = null
    }
  }

  function onIngestDismiss() {
    ingest.open = false
    const keep = ingest.batchMode && ingest.batchItems.some((x) => x.state !== 'done' && x.state !== 'skipped')
    if (!keep && !ingest.batchRunning && !ingest.parsing) {
      resetIngest()
      return
    }
    if (ctx.tab.value !== 'catalog') ctx.tab.value = 'catalog'
    const proj = ingest.project || ''
    if (proj) {
      treeExpanded[treeKeyProject(proj)] = true
      const folders = new Set()
      if (ingest.folder) folders.add(ingest.folder)
      for (const it of ingest.batchItems) if (it.folder) folders.add(it.folder)
      for (const f of folders) {
        const acc = []
        for (const p of String(f).split('/')) {
          if (!p) continue
          acc.push(p)
          treeExpanded[treeKeyFolder(proj, acc.join('/'))] = true
        }
      }
    }
  }

  function stopBatchIngest() {
    if (!ingest.batchRunning) return
    batchStopRequested = true
    if (currentBatchId) sendCancelIngest({ batch_id: currentBatchId })
    if (ingestAbort) ingestAbort.abort()
    for (const ctrl of batchItemAborts.values()) {
      try { ctrl.abort() } catch (e) { /* ignore */ }
    }
    batchItemAborts.clear()
    ingest.progressText = '正在停止批量导入…'
  }

  function skipBatchItem(item) {
    if (!item || batchSettled(item)) return
    item._skippedByUser = true
    item.state = 'skipped'
    item.statusText = '已跳过'
    if (item.taskId) {
      sendCancelIngest({ task_id: item.taskId })
      const ctrl = batchItemAborts.get(item.taskId)
      if (ctrl) {
        try { ctrl.abort() } catch (e) { /* ignore */ }
        batchItemAborts.delete(item.taskId)
      }
    }
    const total = ingest.batchItems.length
    const settledCount = ingest.batchItems.filter((x) => batchSettled(x)).length
    ingest.percent = total ? Math.round((settledCount / total) * 100) : 100
  }

  function onIngestCancel() {
    if (currentBatchId && ingest.batchRunning) {
      sendCancelIngest({ batch_id: currentBatchId })
    }
    if (ingestAbort) ingestAbort.abort()
    resetIngest()
  }

  let batchBgRefreshTimer = 0

  function scheduleBatchBgRefresh() {
    if (batchBgRefreshTimer) return
    batchBgRefreshTimer = setTimeout(async () => {
      batchBgRefreshTimer = 0
      try {
        await Promise.all([loadFacets(), loadDocs(), loadStats()])
      } catch (e) { /* ignore */ }
    }, 2200)
  }

  async function ingestBatchItem(item) {
    if (item._skippedByUser) {
      item.state = 'skipped'
      item.statusText = '已跳过'
      return
    }
    item.state = 'running'
    item.statusText = '解析中…'
    const taskId = makeBatchUid('t')
    item.taskId = taskId
    const itemCtrl = new AbortController()
    batchItemAborts.set(taskId, itemCtrl)
    let parsed
    try {
      parsed = await parseSingleFileUpload(item.file, item.file.webkitRelativePath || '', (ev) => {
        if (!item._skippedByUser && item.state === 'running') {
          item.statusText = ev.message || '识别中…'
        }
      }, { autoCommit: true, batchId: currentBatchId, taskId, signal: itemCtrl.signal })
    } finally {
      batchItemAborts.delete(taskId)
    }
    if (item._skippedByUser) {
      item.state = 'skipped'
      item.statusText = '已跳过'
      return
    }
    if (parsed.skipped) {
      item.state = 'skipped'
      const loc = parsed.existing_location || (parsed.folder ? `${parsed.project} / ${parsed.folder}` : (parsed.project || ''))
      item.statusText = loc ? `已在库 · ${loc}` : '已在库'
      item.doc_type = parsed.doc_type || item.doc_type
      item.folder = parsed.folder || item.folder
      return
    }
    item.doc_type = parsed.doc_type || 'general'
    const hasLocalSubdir = !!(item.file && item.file.webkitRelativePath && item.file.webkitRelativePath.split('/').length > 2)
    item.folder = ingest.folder || (hasLocalSubdir ? (parsed.folder || '') : '')
    if (!parsed.committed) {
      item.statusText = '正在入库…'
      const committed = await api.post('/api/docs/commit', {
        tmp_id: parsed.tmp_id,
        project: parsed.project || ingest.project || '默认资料库',
        folder: item.folder,
        dept: parsed.dept || '',
        doc_type: parsed.doc_type || 'general',
        chunk_profile: parsed.chunk_profile || 'auto',
        title: parsed.title || item.file.name,
        doc_no: parsed.doc_no || '',
        issued_date: parsed.issued_date || '',
        status: parsed.status || '现行',
        summary: parsed.summary || '',
        tags: parsed.tags || [],
        meta: parsed.meta || {},
      })
      if (!committed.ok) throw new Error(committed.error || '入库失败')
    }
    item.state = 'done'
    item.statusText = '已入库'
    if (!ingest.open && ingest.project) {
      treeExpanded[treeKeyProject(ingest.project)] = true
      const acc = []
      for (const p of String(item.folder || ingest.folder || '').split('/')) {
        if (!p) continue
        acc.push(p)
        treeExpanded[treeKeyFolder(ingest.project, acc.join('/'))] = true
      }
      scheduleBatchBgRefresh()
    }
  }

  function batchFailText(e) {
    if (e && e.name === 'AbortError') return '已中断'
    const msg = e && e.message ? e.message : '失败'
    return msg.slice(0, 26)
  }

  function batchSettled(item) {
    return item.state === 'done' || item.state === 'skipped'
  }

  function batchSummaryText() {
    const items = ingest.batchItems
    const done = items.filter((x) => x.state === 'done').length
    const skipped = items.filter((x) => x.state === 'skipped').length
    const left = items.length - done - skipped
    const parts = []
    if (done) parts.push(`新入库 ${done} 份`)
    if (skipped) parts.push(`已在库跳过 ${skipped} 份`)
    if (left) parts.push(`还有 ${left} 份未完成`)
    return { done, skipped, left, text: parts.join('，') || '没有文件' }
  }

  async function finishBatchRefresh(stoppedByUser = false) {
    const total = ingest.batchItems.length
    const sum = batchSummaryText()
    ingest.percent = total ? Math.round(((total - sum.left) / total) * 100) : 100
    ingest.progressText = sum.left
      ? `已停止：${sum.text}`
      : `批量处理完成：${sum.text}`
    ingest.batchRunning = false
    ingestAbort = null
    await loadFacets()
    await loadDocs()
    await loadStats()
    if (stoppedByUser && sum.left) {
      message.info(`已停止批量导入，保留断点（剩余 ${sum.left} 份可随时继续）`)
    } else if (!sum.left && sum.done > 0) {
      message.success(`成功导入 ${sum.done} 份文件`)
    } else if (!sum.left && sum.skipped > 0) {
      message.info(`已在库 ${sum.skipped} 份，已跳过`)
    }
    if (!sum.left && !ingest.open) {
      ingest.batchMode = false
      ingest.batchItems = []
      ingest.percent = 0
      ingest.progressText = ''
    }
  }

  async function runBatchQueue() {
    if (ingest.batchRunning) return
    if (ingestAbort) ingestAbort.abort()
    ingestAbort = new AbortController()
    currentBatchId = makeBatchUid('b')
    batchStopRequested = false
    ingest.batchRunning = true
    const items = ingest.batchItems
    const total = items.length
    const concurrency = Math.max(1, Math.min(6, Number(ctx.cfg.batch_concurrency) || 3))
    let cursor = 0
    let aborted = false

    function refreshOverallProgress(activeName) {
      const settledCount = items.filter((x) => batchSettled(x)).length
      ingest.percent = total ? Math.round((settledCount / total) * 100) : 100
      if (activeName && !batchStopRequested) {
        ingest.progressText = `正在并行处理 (${settledCount}/${total} 已完成，${concurrency} 路加速)：${activeName}`
      }
    }

    async function worker() {
      while (!aborted && !batchStopRequested) {
        const i = cursor++
        if (i >= total) break
        const item = items[i]
        if (batchSettled(item) || item._skippedByUser) continue
        refreshOverallProgress(item.file.name)
        try {
          await ingestBatchItem(item)
        } catch (e) {
          if (item._skippedByUser) {
            item.state = 'skipped'
            item.statusText = '已跳过'
            refreshOverallProgress(item.file.name)
            continue
          }
          if (batchStopRequested || (e && e.name === 'AbortError')) {
            item.state = 'pending'
            item.statusText = '已停止'
            aborted = true
            break
          }
          item.state = 'error'
          item.statusText = batchFailText(e)
        }
        refreshOverallProgress(item.file.name)
      }
    }

    const workers = Array.from({ length: Math.min(concurrency, total || 1) }, () => worker())
    await Promise.all(workers)
    if (batchBgRefreshTimer) {
      clearTimeout(batchBgRefreshTimer)
      batchBgRefreshTimer = 0
    }
    const wasStopped = batchStopRequested
    batchStopRequested = false
    await finishBatchRefresh(wasStopped)
  }

  function retryBatchFromBreak() {
    return runBatchQueue()
  }

  async function retryBatchItem(item) {
    if (!item || batchSettled(item) || ingest.batchRunning) return
    if (ingestAbort) ingestAbort.abort()
    ingestAbort = new AbortController()
    currentBatchId = makeBatchUid('b')
    batchStopRequested = false
    item._skippedByUser = false
    ingest.batchRunning = true
    ingest.progressText = `正在重试：${item.file.name}`
    try {
      await ingestBatchItem(item)
    } catch (e) {
      if (batchStopRequested || (e && e.name === 'AbortError')) {
        item.state = 'pending'
        item.statusText = '已停止'
      } else {
        item.state = 'error'
        item.statusText = batchFailText(e)
      }
    }
    const wasStopped = batchStopRequested
    batchStopRequested = false
    await finishBatchRefresh(wasStopped)
  }

  async function runBatchIngest(files) {
    if (ingestAbort) ingestAbort.abort()
    ingestAbort = null
    ingest.batchMode = true
    ingest.filename = `已选择 ${files.length} 个文件批量入库`
    ingest.batchItems = files.map((f) => ({
      file: f,
      name: f.webkitRelativePath || f.name,
      doc_type: '',
      folder: '',
      state: 'pending',
      statusText: '等待中',
    }))
    await runBatchQueue()
  }

  async function readSse(res, onEvent) {
    const reader = res.body.getReader()
    const dec = new TextDecoder()
    let buf = ''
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
        try {
          onEvent(JSON.parse(line.slice(5).trim()))
        } catch (e) { /* skip */ }
      }
    }
  }

  async function onIngestOk() {
    if (ingest.batchMode) {
      if (ingest.batchRunning) return Promise.reject()
      resetIngest()
      return
    }
    if (ingest.parsing) return Promise.reject()
    if (!ingest.tmp_id) {
      message.warning('请先上传文件')
      return Promise.reject()
    }
    ingest.saving = true
    try {
      const body = {
        tmp_id: ingest.tmp_id,
        project: ingest.project || '默认资料库',
        folder: ingest.folder || '',
        dept: ingest.dept || ingest.folder || '',
        doc_type: ingest.doc_type || 'general',
        chunk_profile: ingest.chunk_profile || 'auto',
        title: ingest.title,
        doc_no: ingest.doc_no,
        issued_date: ingest.issued_date,
        status: ingest.status,
        summary: ingest.summary,
        tags: ingest.tags,
        meta: ingest.meta,
      }
      if (ingest.doc_id) body.doc_id = ingest.doc_id
      const j = await api.post('/api/docs/commit', body)
      if (!j.ok) {
        message.error(j.error || '入库失败')
        return Promise.reject()
      }
      message.success(ingest.doc_id ? '已更新' : '已入库')
      const targetProj = j.project || body.project
      resetIngest()
      if (targetProj) expandedProjs[targetProj] = true
      await loadFacets()
      await loadDocs()
      await loadStats()
    } catch (e) {
      if (e) message.error(String(e))
      return Promise.reject()
    } finally {
      ingest.saving = false
    }
  }

  function onDocOp(ev, record) {
    ev.domEvent && ev.domEvent.stopPropagation()
    const key = ev.key
    if (key === 'edit_meta') {
      openEditMeta(record)
      return
    }
    if (key === 'update') {
      openIngest(record.id)
      return
    }
    if (key === 'delete') {
      deleteDocRecord(record)
      return
    }
    if (key !== '已废止' && key !== '现行' && key !== '试行') return
    const label = key === '已废止' ? '废止' : key
    uiConfirm({
      title: `将「${record.title || '该文件'}」标记为${label}？`,
      okText: '确定',
      cancelText: '取消',
      async onOk() {
        const j = await api.post('/api/docs/status', { doc_id: record.id, status: key })
        if (!j.ok) {
          message.error(j.error || '更新失败')
          return Promise.reject()
        }
        message.success('已标记为' + key)
        await loadDocs()
        await loadFacets()
      },
    })
  }

  onBeforeUnmount(() => { if (rebuildTimer) clearInterval(rebuildTimer) })

  return Object.assign(ctx, {
    loadStats,
    rebuildTimer,
    openDoc,
    readSse,
    drawerOpen,
    ingest,
    loadFacets,
    loadDocs,
    loadKb,
    docs,
    catDept,
    catProject,
    catFolder,
    catDocType,
    catQuery,
    organizing,
    folderUploadInput,
    scopeTotalCount,
    scopeDocTypeCapsules,
    filteredDocs,
    catalogRows,
    dynamicColumns,
    columns,
    docTypeLabel,
    docTypeColor,
    chunkProfileLabel,
    extBadgeText,
    extBadgeClass,
    recordMetaVal,
    recordPills,
    docMetaPills,
    recordSummary,
    renderChunkTable,
    catalogAlive,
    isProjExpanded,
    selectTreeScope,
    setCatDocType,
    cursorTreeRows,
    dropTargetKey,
    activeTreeDocId,
    kbOff,
    toggleProjectKb,
    onTreeRowClick,
    toggleTreeNodeExpand,
    drillUpTree,
    refreshCatalogTree,
    toggleExpandCollapseAll,
    openIngestInScope,
    openRenameFolderModal,
    deleteDocRecord,
    onTreeDragStart,
    onTreeDragOver,
    onTreeDragLeave,
    onTreeDrop,
    onTreeDragEnd,
    tableCard,
    tableY,
    rowClick,
    onDocDrawerClose,
    drawerWidth,
    doc,
    docLoading,
    activeSeq,
    currentDocId,
    docView,
    canPdf,
    originPage,
    activeChunk,
    pageScroll,
    pageList,
    hitPage,
    activeChunkId,
    pageReady,
    pageShown,
    onImgMount,
    onPageScroll,
    onPageImgError,
    onPageLoaded,
    jumpToHit,
    pdfScale,
    pdfPanning,
    zoomLabel,
    zoomIn,
    zoomOut,
    onZoomPreset,
    resetPdfZoom,
    onPdfDown,
    onPdfMove,
    onPdfUp,
    setDocView,
    openFile,
    rebuild,
    projectOptions,
    folderOptions,
    deptOptions,
    folderModal,
    metaModal,
    openFolderModal,
    confirmCreateFolder,
    removeFolderNode,
    confirmClearKnowledgeBase,
    organizeCurrentProject,
    openEditMeta,
    confirmSaveMeta,
    onIngestTypeChange,
    triggerFolderUpload,
    onFolderInputPicked,
    openIngest,
    onIngestFile,
    onIngestOk,
    resetIngest,
    onIngestCancel,
    onIngestDismiss,
    batchHasGap,
    batchStats,
    batchActiveFileName,
    stopBatchIngest,
    skipBatchItem,
    retryBatchFromBreak,
    retryBatchItem,
    shortBatchStatus,
    onDocOp,
  })
}
