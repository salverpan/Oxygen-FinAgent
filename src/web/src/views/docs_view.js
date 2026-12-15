import { useO2Context } from '../core/context.js'

export const DocsView = {
  name: 'DocsView',
  setup() {
    return useO2Context()
  },
  template: `
      <div class="cat-workspace">
          <!-- 左侧：Cursor 风格项目与多级文件树（支持下钻到文件与拖拽移动） -->
          <aside class="cat-tree-pane">
            <div class="cat-tree-head">
              <div class="cat-tree-head-left" @click="selectTreeScope('', '')" title="点击回到全部项目">
                <span class="tree-chev open" v-html="ICO.chevron"></span>
                <span class="cat-tree-head-title">{{ catProject || '管理器' }}</span>
              </div>
              <div class="cat-tree-tools">
                <button type="button" class="tree-tool-btn" title="在当前目录新增/导入文件"
                        @click="openIngestInScope(catProject, catFolder)" v-html="ICO.filePlus"></button>
                <button type="button" class="tree-tool-btn" title="在当前位置新建项目或子文件夹"
                        @click="openFolderModal(catProject, catFolder)" v-html="ICO.folderPlus"></button>
                <button type="button" class="tree-tool-btn" title="向上钻取一级目录"
                        :disabled="!catProject && !catFolder"
                        @click="drillUpTree" v-html="ICO.upLevel"></button>
                <button type="button" class="tree-tool-btn" title="刷新目录树"
                        @click="refreshCatalogTree" v-html="ICO.reload"></button>
                <button type="button" class="tree-tool-btn" title="全部展开 / 全部收起"
                        @click="toggleExpandCollapseAll" v-html="ICO.collapseAll"></button>
              </div>
            </div>
            <div class="cat-tree-scroll">
              <button type="button"
                      :class="['tree-node', !catProject && !catFolder && !activeTreeDocId ? 'on' : '']"
                      @click="selectTreeScope('', '')">
                <span class="tree-chev empty" v-html="ICO.chevron"></span>
                <span class="tree-node-ico" v-html="ICO.library"></span>
                <span class="tree-node-name">全部项目资料</span>
                <span class="tree-node-cnt">{{ stats.docs }}</span>
              </button>

              <div v-for="row in cursorTreeRows" :key="row.key"
                   :class="[
                     'tree-node',
                     row.kind === 'file' ? 'is-file' : '',
                     kbOff[row.project] ? 'kb-off' : '',
                     row.isSelected ? 'on' : '',
                     dropTargetKey === row.key ? 'drop-over' : '',
                   ]"
                   :draggable="row.kind === 'file' || row.kind === 'folder'"
                   @dragstart="onTreeDragStart($event, row)"
                   @dragover="onTreeDragOver($event, row)"
                   @dragleave="onTreeDragLeave($event, row)"
                   @drop="onTreeDrop($event, row)"
                   @dragend="onTreeDragEnd"
                   @click="onTreeRowClick(row)">
                <span class="tree-guides" v-if="row.depth > 0">
                  <span v-for="g in row.depth" :key="g" class="tree-guide"></span>
                </span>
                <span v-if="row.kind !== 'file'"
                      :class="['tree-chev', row.open ? 'open' : '', !row.hasChildren ? 'empty' : '']"
                      title="展开 / 收起下级"
                      @click.stop="toggleTreeNodeExpand(row)"
                      v-html="ICO.chevron"></span>
                <span v-else class="tree-chev empty" v-html="ICO.chevron"></span>

                <span v-if="row.kind === 'project'" class="tree-node-ico" v-html="ICO.project"></span>
                <span v-else-if="row.kind === 'folder'" class="tree-node-ico"
                      v-html="row.open ? ICO.folderOpen : ICO.folder"></span>
                <span v-else-if="row.kind === 'placeholder'" :class="['tree-spin', row.loading ? 'on' : '']"></span>
                <span v-else :class="['tree-file-dot', extBadgeClass(row.doc.file_ext)]">{{ extBadgeText(row.doc.file_ext) }}</span>

                <span class="tree-node-name" :title="row.tooltip">{{ row.name }}</span>
                <span v-if="row.kind === 'project' || row.kind === 'folder'" class="tree-node-cnt">{{ row.count }}</span>
                <span v-else-if="row.kind === 'placeholder'" class="tree-node-cnt">{{ row.status }}</span>

                <span class="tree-node-acts" @click.stop>
                  <template v-if="row.kind === 'project' || row.kind === 'folder'">
                    <button type="button" class="tree-act-btn" title="在此目录新增文件"
                            @click="openIngestInScope(row.project, row.folder)" v-html="ICO.filePlus"></button>
                    <button type="button" class="tree-act-btn" title="新建下级文件夹"
                            @click="openFolderModal(row.project, row.folder)" v-html="ICO.folderPlus"></button>
                    <button type="button" class="tree-act-btn" title="重命名"
                            @click="openRenameFolderModal(row.project, row.folder)" v-html="ICO.edit"></button>
                    <button type="button" class="tree-act-btn del" title="删除目录"
                            @click="removeFolderNode(row.project, row.folder, row.count)" v-html="ICO.trash"></button>
                  </template>
                  <template v-else-if="row.kind === 'file'">
                    <button type="button" class="tree-act-btn" title="编辑文件属性与目录"
                            @click="openEditMeta(row.doc)" v-html="ICO.edit"></button>
                    <button type="button" class="tree-act-btn del" title="删除文件"
                            @click="deleteDocRecord(row.doc)" v-html="ICO.trash"></button>
                  </template>
                </span>
                <aui-switch v-if="row.kind === 'project'" size="xs"
                            :checked="!kbOff[row.project]"
                            :aria-label="kbOff[row.project] ? '问答已关闭这个文库，文件仍可查看' : '问答会使用这个文库'"
                            :title="kbOff[row.project] ? '问答已关闭这个文库，文件仍可查看' : '问答会使用这个文库'"
                            @click.stop
                            @change="() => toggleProjectKb(row)" />
              </div>
            </div>
          </aside>

          <!-- 右侧：主视图（统一路径工具栏 + 文件列表 / 全文切片检索双视图） -->
          <div class="cat-main-pane">
            <div class="cat-toolbar">
              <div class="cat-mode-seg" role="tablist" aria-label="知识库视图">
                <button type="button" role="tab" :aria-selected="catalogViewMode !== 'search'"
                        :class="['cat-mode-btn', catalogViewMode !== 'search' ? 'on' : '']"
                        @click="catalogViewMode = 'files'">文件列表</button>
                <button type="button" role="tab" :aria-selected="catalogViewMode === 'search'"
                        :class="['cat-mode-btn', catalogViewMode === 'search' ? 'on' : '']"
                        @click="catalogViewMode = 'search'; filters.project = catProject || undefined; if ((q || '').trim()) doSearch()">全文检索</button>
              </div>
              <div class="cat-breadcrumb">
                <span :class="catProject ? 'cat-bc-crumb' : 'cat-bc-cur'" @click="selectTreeScope('', '')">全部项目</span>
                <template v-if="catProject">
                  <span>/</span>
                  <span :class="catFolder ? 'cat-bc-crumb' : 'cat-bc-cur'" @click="selectTreeScope(catProject, '')">{{ catProject }}</span>
                </template>
                <template v-if="catFolder">
                  <span>/</span>
                  <span class="cat-bc-cur">{{ catFolder }}</span>
                </template>
              </div>
              <span v-if="catalogViewMode !== 'search'" class="hint">{{ filteredDocs.length }} 份文件</span>
              <span class="spacer"></span>
              <template v-if="catalogViewMode === 'search'">
                <a-input ref="searchInputEl" v-model:value="q" allow-clear
                         placeholder="搜索条文、标题、文号、表格或图纸…"
                         class="cat-search-input cat-fulltext-input"
                         @keydown="onSearchKeydown" />
                <a-button type="primary" :loading="loading" @click="doSearch">搜索</a-button>
              </template>
              <template v-else>
                <a-input v-model:value="catQuery" allow-clear placeholder="筛选标题、文号、属性或摘要…"
                         class="cat-search-input" />
                <aui-tooltip v-if="catProject" title="按主题与性质自动归入子文件夹">
                  <a-button :loading="organizing" @click="organizeCurrentProject">
                    按主题归档
                  </a-button>
                </aui-tooltip>
                <input ref="folderUploadInput" type="file" webkitdirectory directory multiple
                       style="display:none" @change="onFolderInputPicked" />
                <a-button class="cat-action-btn" @click="triggerFolderUpload">导入文件夹</a-button>
                <a-button class="cat-action-btn" type="primary" @click="openIngest()">导入文件</a-button>
              </template>
            </div>

            <!-- 批量导入紧凑状态条（<a-alert> 风格，支持随时停止 / 断点续传） -->
            <a-alert v-if="ingest.batchMode && (ingest.batchRunning || batchHasGap)"
                     class="batch-inline-alert"
                     :type="ingest.batchRunning ? 'info' : 'warning'"
                     show-icon>
              <template v-if="ingest.batchRunning" #icon>
                <span class="tree-spin on batch-alert-spin" aria-hidden="true"></span>
              </template>
              <template #message>
                <div class="batch-alert-row">
                  <span class="batch-alert-text">
                    {{ ingest.batchRunning
                       ? ('批量导入中 · ' + batchStats.settled + '/' + batchStats.total)
                       : ('已停止 · 已完成 ' + batchStats.settled + '/' + batchStats.total + '（剩 ' + batchStats.left + ' 份）') }}
                  </span>
                  <span v-if="ingest.batchRunning && batchActiveFileName" class="batch-alert-cur" :title="batchActiveFileName">
                    {{ batchActiveFileName }}
                  </span>
                  <a-progress :percent="ingest.percent"
                              :show-info="false"
                              size="small"
                              :status="ingest.batchRunning ? 'active' : 'normal'"
                              class="batch-alert-prog" />
                  <span class="batch-alert-pct ft-mono">{{ ingest.percent }}%</span>
                </div>
              </template>
              <template #action>
                <div class="batch-alert-acts">
                  <a-button size="small" @click="ingest.open = true">查看</a-button>
                  <a-button v-if="ingest.batchRunning" size="small" danger class="batch-stop-btn" @click="stopBatchIngest">
                    <span class="batch-stop-ico" v-html="ICO.stop" aria-hidden="true"></span>
                    <span>停止</span>
                  </a-button>
                  <template v-else>
                    <a-button size="small" type="primary" @click="retryBatchFromBreak">继续</a-button>
                    <a-button size="small" type="text" @click="onIngestCancel">关闭</a-button>
                  </template>
                </div>
              </template>
            </a-alert>

            <!-- 全文切片检索视图（左侧目录树直接作为项目检索作用域） -->
            <template v-if="catalogViewMode === 'search'">
              <div class="cat-search-filters">
                <a-select v-model:value="filters.doc_type" placeholder="文件性质" allow-clear
                          size="small" style="width:124px" @change="doSearch">
                  <a-select-option v-for="t in DOC_TYPE_SPECS" :key="t.id" :value="t.id">{{ t.label }}</a-select-option>
                </a-select>
                <a-select v-model:value="filters.chunk_type" placeholder="内容块" allow-clear
                          size="small" style="width:112px" @change="doSearch">
                  <a-select-option value="text">正文条文</a-select-option>
                  <a-select-option value="table">数据表格</a-select-option>
                  <a-select-option value="image">图表索引</a-select-option>
                </a-select>
                <a-select v-model:value="filters.dept" placeholder="全部部门" allow-clear
                          size="small" style="width:132px" @change="doSearch">
                  <a-select-option v-for="d in facets.depts" :key="d" :value="d">{{ d }}</a-select-option>
                </a-select>
                <a-select v-model:value="filters.status" placeholder="效力状态" allow-clear
                          size="small" style="width:108px" @change="doSearch">
                  <a-select-option v-for="s in facets.statuses" :key="s" :value="s">{{ s }}</a-select-option>
                </a-select>
                <span class="spacer"></span>
                <span class="hint ft-mono" v-if="results.length">{{ results.length }} 条匹配切片</span>
                <span class="hint" v-else-if="searched && !loading">无匹配结果</span>
              </div>

              <div class="cat-search-scroll">
                <div class="chips" v-if="recent.length && !(q || '').trim()" style="margin-bottom:12px">
                  <button type="button" class="chip" v-for="ex in recent" :key="ex" @click="pickExample(ex)">{{ ex }}</button>
                </div>
                <a-spin :spinning="loading">
                  <div class="results">
                    <div v-for="(r, i) in results" :key="r.chunk_id" class="hit" role="button" tabindex="0"
                         :style="blockDelay(i)" @click="openDoc(r.doc_id, r.chunk_id)" @keydown.enter.prevent="openDoc(r.doc_id, r.chunk_id)">
                      <div class="hit-head">
                        <div class="hit-tags">
                          <a-tag :color="docTypeColor(r.doc_type)">{{ docTypeLabel(r.doc_type) }}</a-tag>
                          <a-tag>{{ r.project }}{{ r.folder ? ' / ' + r.folder : (r.dept ? ' / ' + r.dept : '') }}</a-tag>
                          <span v-if="r.chunk_type === 'table'" class="chunk-type-badge table">表格切片</span>
                          <span v-else-if="r.chunk_type === 'image'" class="chunk-type-badge image">视觉索引</span>
                          <span class="docno" v-if="r.doc_no">{{ r.doc_no }}</span>
                          <a-tag v-if="r.status && r.status !== '现行'" color="orange">{{ r.status }}</a-tag>
                        </div>
                        <span class="loc">
                          <span v-if="r.article">{{ r.article }}</span>
                          <span v-if="r.page_start"> · 第 {{ r.page_start }} 页</span>
                        </span>
                      </div>
                      <div class="hit-title">{{ r.title }}</div>
                      <div class="poly-pills" v-if="recordPills(r).length">
                        <span v-for="(p, pi) in recordPills(r)" :key="pi" class="poly-pill">
                          <span class="poly-pill-k">{{ p.k }}:</span>
                          <span class="poly-pill-v">{{ p.v }}</span>
                        </span>
                      </div>
                      <div class="hit-body" v-html="r.snippet"></div>
                      <div class="hit-open">打开原文定位</div>
                    </div>
                    <o2-empty v-if="!loading && searched && !results.length" description="没有找到匹配内容" />
                    <o2-empty v-else-if="!loading && !searched && !results.length" description="输入关键词检索条文、表格表头或图纸索引" />
                  </div>
                </a-spin>
              </div>
            </template>

            <!-- 文件列表视图（文件性质透视胶囊 + 多态分列表格） -->
            <template v-else>
            <!-- 文件性质透视胶囊：混合视图使用多态属性列，选中单一性质时展开专属分列 -->
            <aui-highlight class="aui-hl-cap-surface" mode="parent" container-class-name="type-capsules"
                           :model-value="catDocType || '__all__'" :controlled-items="true" :click="false">
              <aui-highlight-item value="__all__" as-child>
                <button type="button" :class="['type-cap', !catDocType ? 'on' : '']"
                        @click="setCatDocType('')">
                  <span>混合视图</span>
                  <span class="type-cap-cnt"><aui-counting-number :number="scopeTotalCount" :initially-stable="true" /></span>
                </button>
              </aui-highlight-item>
              <aui-highlight-item v-for="dt in scopeDocTypeCapsules" :key="dt.id" :value="dt.id" as-child>
                <button type="button"
                        :class="['type-cap', catDocType === dt.id ? 'on' : '']"
                        @click="setCatDocType(dt.id)">
                  <span>{{ dt.label }}</span>
                  <span class="type-cap-cnt">{{ dt.count }}</span>
                </button>
              </aui-highlight-item>
            </aui-highlight>

            <div class="table-card" ref="tableCard">
              <a-table :data-source="catalogRows" :columns="dynamicColumns" row-key="id" size="middle"
                       :scroll="{ x: 980, y: tableY }"
                       :pagination="{ pageSize: 30, showSizeChanger: false, position: ['bottomCenter'] }"
                       :custom-row="rowClick">
                <template #bodyCell="{ column, record }">
                  <template v-if="column.key === 'title'">
                    <div v-if="record._placeholder" class="doc-cell-main ingest-ph">
                      <div class="doc-cell-top">
                        <span :class="['tree-spin', record._loading ? 'on' : '']"></span>
                        <span class="doc-title" :title="record.title">{{ record.title }}</span>
                        <span class="ingest-ph-status">{{ record._status }}</span>
                      </div>
                    </div>
                    <div v-else class="doc-cell-main">
                      <div class="doc-cell-top">
                        <span :class="['ext-badge', extBadgeClass(record.file_ext)]">{{ extBadgeText(record.file_ext) }}</span>
                        <a class="doc-title" :title="record.title || record.rel_path">{{ record.title || record.rel_path }}</a>
                      </div>
                      <div class="doc-sub-path" v-if="!catProject || !catFolder">
                        {{ record.project }}{{ record.folder ? ' / ' + record.folder : '' }}
                      </div>
                    </div>
                  </template>
                  <template v-else-if="column.key === 'doc_type'">
                    <a-tag :color="docTypeColor(record.doc_type)">{{ docTypeLabel(record.doc_type) }}</a-tag>
                  </template>
                  <template v-else-if="column.key === 'polymorphic'">
                    <div class="poly-wrap">
                      <div class="poly-pills" v-if="recordPills(record).length">
                        <span v-for="(p, pi) in recordPills(record)" :key="pi" class="poly-pill" :title="p.k + ': ' + p.v">
                          <span class="poly-pill-k">{{ p.k }}:</span>
                          <span class="poly-pill-v">{{ p.v }}</span>
                        </span>
                      </div>
                      <div class="poly-summary" v-if="recordSummary(record)" :title="recordSummary(record)">{{ recordSummary(record) }}</div>
                    </div>
                  </template>
                  <template v-else-if="column.key === 'chunk_info'">
                    <div class="chunk-stat-cell">
                      <span>
                        {{ record.n_chunks }} 块
                        <span v-if="record.n_table_chunks" class="chunk-type-badge table">表 {{ record.n_table_chunks }}</span>
                        <span v-if="record.n_image_chunks" class="chunk-type-badge image">图 {{ record.n_image_chunks }}</span>
                      </span>
                      <span class="chunk-prof-tag">{{ chunkProfileLabel(record.chunk_profile) }}</span>
                    </div>
                  </template>
                  <template v-else-if="column.key === 'status'">
                    <a-tag v-if="record.status !== '现行'" color="orange">{{ record.status }}</a-tag>
                    <a-tag v-else color="blue">{{ record.status }}</a-tag>
                  </template>
                  <template v-else-if="column.key.startsWith('meta.')">
                    <span>{{ recordMetaVal(record, column.key.slice(5)) }}</span>
                  </template>
                  <template v-else-if="column.key === 'n_chunks'">
                    <span>{{ record.n_chunks }}</span>
                    <span v-if="record.n_table_chunks" class="chunk-type-badge table">表{{ record.n_table_chunks }}</span>
                  </template>
                  <template v-else-if="column.key === 'op'">
                    <div class="doc-op" @click.stop>
                      <aui-dropdown :items="docOpItems(record)" @select="(e) => onDocOp(e, record)">
                        <button type="button" class="op-link" style="border:0;background:transparent;padding:0">操作</button>
                      </aui-dropdown>
                    </div>
                  </template>
                </template>
              </a-table>
            </div>
            </template>
          </div>
        </div>
`,
}
