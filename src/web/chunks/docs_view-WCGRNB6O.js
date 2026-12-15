import{b as e}from"./chunk-5DD6MXUE.js";import"./chunk-D4K3IWQY.js";import"./chunk-VC46IEJQ.js";var a={name:"DocsView",setup(){return e()},template:`
      <div class="cat-workspace">
          <!-- \u5DE6\u4FA7\uFF1ACursor \u98CE\u683C\u9879\u76EE\u4E0E\u591A\u7EA7\u6587\u4EF6\u6811\uFF08\u652F\u6301\u4E0B\u94BB\u5230\u6587\u4EF6\u4E0E\u62D6\u62FD\u79FB\u52A8\uFF09 -->
          <aside class="cat-tree-pane">
            <div class="cat-tree-head">
              <div class="cat-tree-head-left" @click="selectTreeScope('', '')" title="\u70B9\u51FB\u56DE\u5230\u5168\u90E8\u9879\u76EE">
                <span class="tree-chev open" v-html="ICO.chevron"></span>
                <span class="cat-tree-head-title">{{ catProject || '\u7BA1\u7406\u5668' }}</span>
              </div>
              <div class="cat-tree-tools">
                <button type="button" class="tree-tool-btn" title="\u5728\u5F53\u524D\u76EE\u5F55\u65B0\u589E/\u5BFC\u5165\u6587\u4EF6"
                        @click="openIngestInScope(catProject, catFolder)" v-html="ICO.filePlus"></button>
                <button type="button" class="tree-tool-btn" title="\u5728\u5F53\u524D\u4F4D\u7F6E\u65B0\u5EFA\u9879\u76EE\u6216\u5B50\u6587\u4EF6\u5939"
                        @click="openFolderModal(catProject, catFolder)" v-html="ICO.folderPlus"></button>
                <button type="button" class="tree-tool-btn" title="\u5411\u4E0A\u94BB\u53D6\u4E00\u7EA7\u76EE\u5F55"
                        :disabled="!catProject && !catFolder"
                        @click="drillUpTree" v-html="ICO.upLevel"></button>
                <button type="button" class="tree-tool-btn" title="\u5237\u65B0\u76EE\u5F55\u6811"
                        @click="refreshCatalogTree" v-html="ICO.reload"></button>
                <button type="button" class="tree-tool-btn" title="\u5168\u90E8\u5C55\u5F00 / \u5168\u90E8\u6536\u8D77"
                        @click="toggleExpandCollapseAll" v-html="ICO.collapseAll"></button>
              </div>
            </div>
            <div class="cat-tree-scroll">
              <button type="button"
                      :class="['tree-node', !catProject && !catFolder && !activeTreeDocId ? 'on' : '']"
                      @click="selectTreeScope('', '')">
                <span class="tree-chev empty" v-html="ICO.chevron"></span>
                <span class="tree-node-ico" v-html="ICO.library"></span>
                <span class="tree-node-name">\u5168\u90E8\u9879\u76EE\u8D44\u6599</span>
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
                      title="\u5C55\u5F00 / \u6536\u8D77\u4E0B\u7EA7"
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
                    <button type="button" class="tree-act-btn" title="\u5728\u6B64\u76EE\u5F55\u65B0\u589E\u6587\u4EF6"
                            @click="openIngestInScope(row.project, row.folder)" v-html="ICO.filePlus"></button>
                    <button type="button" class="tree-act-btn" title="\u65B0\u5EFA\u4E0B\u7EA7\u6587\u4EF6\u5939"
                            @click="openFolderModal(row.project, row.folder)" v-html="ICO.folderPlus"></button>
                    <button type="button" class="tree-act-btn" title="\u91CD\u547D\u540D"
                            @click="openRenameFolderModal(row.project, row.folder)" v-html="ICO.edit"></button>
                    <button type="button" class="tree-act-btn del" title="\u5220\u9664\u76EE\u5F55"
                            @click="removeFolderNode(row.project, row.folder, row.count)" v-html="ICO.trash"></button>
                  </template>
                  <template v-else-if="row.kind === 'file'">
                    <button type="button" class="tree-act-btn" title="\u7F16\u8F91\u6587\u4EF6\u5C5E\u6027\u4E0E\u76EE\u5F55"
                            @click="openEditMeta(row.doc)" v-html="ICO.edit"></button>
                    <button type="button" class="tree-act-btn del" title="\u5220\u9664\u6587\u4EF6"
                            @click="deleteDocRecord(row.doc)" v-html="ICO.trash"></button>
                  </template>
                </span>
                <aui-switch v-if="row.kind === 'project'" size="xs"
                            :checked="!kbOff[row.project]"
                            :aria-label="kbOff[row.project] ? '\u95EE\u7B54\u5DF2\u5173\u95ED\u8FD9\u4E2A\u6587\u5E93\uFF0C\u6587\u4EF6\u4ECD\u53EF\u67E5\u770B' : '\u95EE\u7B54\u4F1A\u4F7F\u7528\u8FD9\u4E2A\u6587\u5E93'"
                            :title="kbOff[row.project] ? '\u95EE\u7B54\u5DF2\u5173\u95ED\u8FD9\u4E2A\u6587\u5E93\uFF0C\u6587\u4EF6\u4ECD\u53EF\u67E5\u770B' : '\u95EE\u7B54\u4F1A\u4F7F\u7528\u8FD9\u4E2A\u6587\u5E93'"
                            @click.stop
                            @change="() => toggleProjectKb(row)" />
              </div>
            </div>
          </aside>

          <!-- \u53F3\u4FA7\uFF1A\u4E3B\u89C6\u56FE\uFF08\u7EDF\u4E00\u8DEF\u5F84\u5DE5\u5177\u680F + \u6587\u4EF6\u5217\u8868 / \u5168\u6587\u5207\u7247\u68C0\u7D22\u53CC\u89C6\u56FE\uFF09 -->
          <div class="cat-main-pane">
            <div class="cat-toolbar">
              <div class="cat-mode-seg" role="tablist" aria-label="\u77E5\u8BC6\u5E93\u89C6\u56FE">
                <button type="button" role="tab" :aria-selected="catalogViewMode !== 'search'"
                        :class="['cat-mode-btn', catalogViewMode !== 'search' ? 'on' : '']"
                        @click="catalogViewMode = 'files'">\u6587\u4EF6\u5217\u8868</button>
                <button type="button" role="tab" :aria-selected="catalogViewMode === 'search'"
                        :class="['cat-mode-btn', catalogViewMode === 'search' ? 'on' : '']"
                        @click="catalogViewMode = 'search'; filters.project = catProject || undefined; if ((q || '').trim()) doSearch()">\u5168\u6587\u68C0\u7D22</button>
              </div>
              <div class="cat-breadcrumb">
                <span :class="catProject ? 'cat-bc-crumb' : 'cat-bc-cur'" @click="selectTreeScope('', '')">\u5168\u90E8\u9879\u76EE</span>
                <template v-if="catProject">
                  <span>/</span>
                  <span :class="catFolder ? 'cat-bc-crumb' : 'cat-bc-cur'" @click="selectTreeScope(catProject, '')">{{ catProject }}</span>
                </template>
                <template v-if="catFolder">
                  <span>/</span>
                  <span class="cat-bc-cur">{{ catFolder }}</span>
                </template>
              </div>
              <span v-if="catalogViewMode !== 'search'" class="hint">{{ filteredDocs.length }} \u4EFD\u6587\u4EF6</span>
              <span class="spacer"></span>
              <template v-if="catalogViewMode === 'search'">
                <a-input ref="searchInputEl" v-model:value="q" allow-clear
                         placeholder="\u641C\u7D22\u6761\u6587\u3001\u6807\u9898\u3001\u6587\u53F7\u3001\u8868\u683C\u6216\u56FE\u7EB8\u2026"
                         class="cat-search-input cat-fulltext-input"
                         @keydown="onSearchKeydown" />
                <a-button type="primary" :loading="loading" @click="doSearch">\u641C\u7D22</a-button>
              </template>
              <template v-else>
                <a-input v-model:value="catQuery" allow-clear placeholder="\u7B5B\u9009\u6807\u9898\u3001\u6587\u53F7\u3001\u5C5E\u6027\u6216\u6458\u8981\u2026"
                         class="cat-search-input" />
                <aui-tooltip v-if="catProject" title="\u6309\u4E3B\u9898\u4E0E\u6027\u8D28\u81EA\u52A8\u5F52\u5165\u5B50\u6587\u4EF6\u5939">
                  <a-button :loading="organizing" @click="organizeCurrentProject">
                    \u6309\u4E3B\u9898\u5F52\u6863
                  </a-button>
                </aui-tooltip>
                <input ref="folderUploadInput" type="file" webkitdirectory directory multiple
                       style="display:none" @change="onFolderInputPicked" />
                <a-button class="cat-action-btn" @click="triggerFolderUpload">\u5BFC\u5165\u6587\u4EF6\u5939</a-button>
                <a-button class="cat-action-btn" type="primary" @click="openIngest()">\u5BFC\u5165\u6587\u4EF6</a-button>
              </template>
            </div>

            <!-- \u6279\u91CF\u5BFC\u5165\u7D27\u51D1\u72B6\u6001\u6761\uFF08<a-alert> \u98CE\u683C\uFF0C\u652F\u6301\u968F\u65F6\u505C\u6B62 / \u65AD\u70B9\u7EED\u4F20\uFF09 -->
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
                       ? ('\u6279\u91CF\u5BFC\u5165\u4E2D \xB7 ' + batchStats.settled + '/' + batchStats.total)
                       : ('\u5DF2\u505C\u6B62 \xB7 \u5DF2\u5B8C\u6210 ' + batchStats.settled + '/' + batchStats.total + '\uFF08\u5269 ' + batchStats.left + ' \u4EFD\uFF09') }}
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
                  <a-button size="small" @click="ingest.open = true">\u67E5\u770B</a-button>
                  <a-button v-if="ingest.batchRunning" size="small" danger class="batch-stop-btn" @click="stopBatchIngest">
                    <span class="batch-stop-ico" v-html="ICO.stop" aria-hidden="true"></span>
                    <span>\u505C\u6B62</span>
                  </a-button>
                  <template v-else>
                    <a-button size="small" type="primary" @click="retryBatchFromBreak">\u7EE7\u7EED</a-button>
                    <a-button size="small" type="text" @click="onIngestCancel">\u5173\u95ED</a-button>
                  </template>
                </div>
              </template>
            </a-alert>

            <!-- \u5168\u6587\u5207\u7247\u68C0\u7D22\u89C6\u56FE\uFF08\u5DE6\u4FA7\u76EE\u5F55\u6811\u76F4\u63A5\u4F5C\u4E3A\u9879\u76EE\u68C0\u7D22\u4F5C\u7528\u57DF\uFF09 -->
            <template v-if="catalogViewMode === 'search'">
              <div class="cat-search-filters">
                <a-select v-model:value="filters.doc_type" placeholder="\u6587\u4EF6\u6027\u8D28" allow-clear
                          size="small" style="width:124px" @change="doSearch">
                  <a-select-option v-for="t in DOC_TYPE_SPECS" :key="t.id" :value="t.id">{{ t.label }}</a-select-option>
                </a-select>
                <a-select v-model:value="filters.chunk_type" placeholder="\u5185\u5BB9\u5757" allow-clear
                          size="small" style="width:112px" @change="doSearch">
                  <a-select-option value="text">\u6B63\u6587\u6761\u6587</a-select-option>
                  <a-select-option value="table">\u6570\u636E\u8868\u683C</a-select-option>
                  <a-select-option value="image">\u56FE\u8868\u7D22\u5F15</a-select-option>
                </a-select>
                <a-select v-model:value="filters.dept" placeholder="\u5168\u90E8\u90E8\u95E8" allow-clear
                          size="small" style="width:132px" @change="doSearch">
                  <a-select-option v-for="d in facets.depts" :key="d" :value="d">{{ d }}</a-select-option>
                </a-select>
                <a-select v-model:value="filters.status" placeholder="\u6548\u529B\u72B6\u6001" allow-clear
                          size="small" style="width:108px" @change="doSearch">
                  <a-select-option v-for="s in facets.statuses" :key="s" :value="s">{{ s }}</a-select-option>
                </a-select>
                <span class="spacer"></span>
                <span class="hint ft-mono" v-if="results.length">{{ results.length }} \u6761\u5339\u914D\u5207\u7247</span>
                <span class="hint" v-else-if="searched && !loading">\u65E0\u5339\u914D\u7ED3\u679C</span>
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
                          <span v-if="r.chunk_type === 'table'" class="chunk-type-badge table">\u8868\u683C\u5207\u7247</span>
                          <span v-else-if="r.chunk_type === 'image'" class="chunk-type-badge image">\u89C6\u89C9\u7D22\u5F15</span>
                          <span class="docno" v-if="r.doc_no">{{ r.doc_no }}</span>
                          <a-tag v-if="r.status && r.status !== '\u73B0\u884C'" color="orange">{{ r.status }}</a-tag>
                        </div>
                        <span class="loc">
                          <span v-if="r.article">{{ r.article }}</span>
                          <span v-if="r.page_start"> \xB7 \u7B2C {{ r.page_start }} \u9875</span>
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
                      <div class="hit-open">\u6253\u5F00\u539F\u6587\u5B9A\u4F4D</div>
                    </div>
                    <o2-empty v-if="!loading && searched && !results.length" description="\u6CA1\u6709\u627E\u5230\u5339\u914D\u5185\u5BB9" />
                    <o2-empty v-else-if="!loading && !searched && !results.length" description="\u8F93\u5165\u5173\u952E\u8BCD\u68C0\u7D22\u6761\u6587\u3001\u8868\u683C\u8868\u5934\u6216\u56FE\u7EB8\u7D22\u5F15" />
                  </div>
                </a-spin>
              </div>
            </template>

            <!-- \u6587\u4EF6\u5217\u8868\u89C6\u56FE\uFF08\u6587\u4EF6\u6027\u8D28\u900F\u89C6\u80F6\u56CA + \u591A\u6001\u5206\u5217\u8868\u683C\uFF09 -->
            <template v-else>
            <!-- \u6587\u4EF6\u6027\u8D28\u900F\u89C6\u80F6\u56CA\uFF1A\u6DF7\u5408\u89C6\u56FE\u4F7F\u7528\u591A\u6001\u5C5E\u6027\u5217\uFF0C\u9009\u4E2D\u5355\u4E00\u6027\u8D28\u65F6\u5C55\u5F00\u4E13\u5C5E\u5206\u5217 -->
            <aui-highlight class="aui-hl-cap-surface" mode="parent" container-class-name="type-capsules"
                           :model-value="catDocType || '__all__'" :controlled-items="true" :click="false">
              <aui-highlight-item value="__all__" as-child>
                <button type="button" :class="['type-cap', !catDocType ? 'on' : '']"
                        @click="setCatDocType('')">
                  <span>\u6DF7\u5408\u89C6\u56FE</span>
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
                        {{ record.n_chunks }} \u5757
                        <span v-if="record.n_table_chunks" class="chunk-type-badge table">\u8868 {{ record.n_table_chunks }}</span>
                        <span v-if="record.n_image_chunks" class="chunk-type-badge image">\u56FE {{ record.n_image_chunks }}</span>
                      </span>
                      <span class="chunk-prof-tag">{{ chunkProfileLabel(record.chunk_profile) }}</span>
                    </div>
                  </template>
                  <template v-else-if="column.key === 'status'">
                    <a-tag v-if="record.status !== '\u73B0\u884C'" color="orange">{{ record.status }}</a-tag>
                    <a-tag v-else color="blue">{{ record.status }}</a-tag>
                  </template>
                  <template v-else-if="column.key.startsWith('meta.')">
                    <span>{{ recordMetaVal(record, column.key.slice(5)) }}</span>
                  </template>
                  <template v-else-if="column.key === 'n_chunks'">
                    <span>{{ record.n_chunks }}</span>
                    <span v-if="record.n_table_chunks" class="chunk-type-badge table">\u8868{{ record.n_table_chunks }}</span>
                  </template>
                  <template v-else-if="column.key === 'op'">
                    <div class="doc-op" @click.stop>
                      <aui-dropdown :items="docOpItems(record)" @select="(e) => onDocOp(e, record)">
                        <button type="button" class="op-link" style="border:0;background:transparent;padding:0">\u64CD\u4F5C</button>
                      </aui-dropdown>
                    </div>
                  </template>
                </template>
              </a-table>
            </div>
            </template>
          </div>
        </div>
`};export{a as DocsView};
