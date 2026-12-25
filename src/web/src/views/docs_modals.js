import { useO2Context } from '../core/context.js'

export const DocsModals = {
  name: 'DocsModals',
  setup() {
    return useO2Context()
  },
  template: `
  <aui-drawer class="doc-drawer" v-model:open="drawerOpen" :width="drawerWidth" placement="right"
            :title="doc.title || '文件全文'"
            :body-style="{ padding: '16px 16px 12px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }"
            @close="onDocDrawerClose">
    <template #extra>
      <div style="display:flex;gap:8px">
        <ui-button @click="openEditMeta(doc)">编辑属性</ui-button>
        <ui-button @click="openFile">打开原文件</ui-button>
      </div>
    </template>
    <div class="docmeta" v-if="doc.title">
      <ui-badge :color="docTypeColor(doc.doc_type)">{{ docTypeLabel(doc.doc_type) }}</ui-badge>
      <ui-badge>{{ doc.project }}{{ doc.folder ? ' / ' + doc.folder : '' }}</ui-badge>
      <span v-if="doc.doc_no" class="docno">{{ doc.doc_no }}</span>
      <span v-if="doc.issued_date">{{ doc.issued_date }}</span>
      <ui-badge v-if="doc.status && doc.status !== '现行'" color="orange">{{ doc.status }}</ui-badge>
      <span v-for="(p, pi) in docMetaPills(doc)" :key="pi" class="poly-pill">
        <span class="poly-pill-k">{{ p.k }}:</span>
        <span class="poly-pill-v">{{ p.v }}</span>
      </span>
      <span class="loc">{{ doc.n_pages }} 页 · {{ chunkProfileLabel(doc.chunk_profile) }}</span>
    </div>

    <div class="docview-bar">
      <aui-highlight class="aui-hl-doc-surface" mode="parent" container-class-name="seg" role="tablist"
                     :model-value="docView" :controlled-items="true" :click="false">
        <aui-highlight-item value="pdf" as-child>
          <span role="tab" tabindex="0" :aria-selected="docView === 'pdf'" :class="['seg-item', docView === 'pdf' ? 'on' : '']" @click="setDocView('pdf')" @keydown.enter.prevent="setDocView('pdf')">原页</span>
        </aui-highlight-item>
        <aui-highlight-item value="text" as-child>
          <span role="tab" tabindex="0" :aria-selected="docView === 'text'" :class="['seg-item', docView === 'text' ? 'on' : '']" @click="setDocView('text')" @keydown.enter.prevent="setDocView('text')">切片 {{ (doc.chunks || []).length }}</span>
        </aui-highlight-item>
      </aui-highlight>
      <template v-if="docView === 'pdf' && canPdf">
        <span class="pager-num">第 {{ originPage || 1 }} / {{ doc.n_pages || 1 }} 页</span>
        <a class="pager" v-if="hitPage && originPage !== hitPage" @click="jumpToHit">回到命中处</a>
        <span class="hint" v-if="activeChunk && activeChunk.article">命中 {{ activeChunk.article }}</span>
      </template>
      <span class="spacer"></span>
      <span class="hint" v-if="!canPdf">该格式无原页画布，已为您呈现结构化正文与表格切片</span>
      <span v-if="docView === 'pdf' && canPdf" class="pdf-zoombar" title="Ctrl + 滚轮也可缩放">
        <button type="button" class="pdf-zoom-btn" :disabled="pdfScale <= 0.5" @click="zoomOut">−</button>
        <aui-dropdown :items="PDF_ZOOM_ITEMS" @select="onZoomPreset">
          <button type="button" class="pdf-zoom-now">{{ zoomLabel }}</button>
        </aui-dropdown>
        <button type="button" class="pdf-zoom-btn" :disabled="pdfScale >= 3" @click="zoomIn">+</button>
      </span>
    </div>

    <div v-if="docView === 'pdf'"
         data-reka-swipe-ignore
         class="origin drawer-origin pdf-viewport"
         :class="{ 'is-panning': pdfPanning }"
         ref="pageScroll"
         @scroll="onPageScroll"
         @pointerdown="onPdfDown"
         @pointermove="onPdfMove"
         @pointerup="onPdfUp"
         @pointercancel="onPdfUp">
      <div v-if="!canPdf" class="img-fail">该文件为结构化文档/表格，请切到「结构化切片」查看。</div>
      <div class="pdf-stage" :style="{ width: (pdfScale * 100) + '%' }">
        <div v-for="p in pageList" :key="p" class="page-wrap" :data-page="p">
          <div class="page-frame" :class="{ ready: pageShown(p) }">
            <div v-show="!pageShown(p)" :class="['page-skel', pageReady(p) ? 'is-shimmer' : '']"></div>
            <img v-if="pageReady(p)"
                 :src="pageUrl(currentDocId, p, p === hitPage ? activeChunkId : null, 1.25)"
                 :class="['pageimg', p === hitPage ? 'page-hit' : '', pageShown(p) ? 'is-in' : '']"
                 draggable="false"
                 decoding="async"
                 @load="onPageLoaded(p)"
                 @vue:mounted="onImgMount($event, p)"
                 @error="onPageImgError($event)" alt="原页预览" />
          </div>
          <div class="page-no">第 {{ p }} 页</div>
        </div>
      </div>
    </div>

    <ui-spin v-if="docView === 'text'" class="doc-spin" :spinning="docLoading">
      <aui-scroll-progress-provider class="aui-scroll-progress-wrap">
        <aui-scroll-progress class="aui-scroll-progress-bar" />
        <aui-scroll-progress-container class="docbody" :class="{ switching: chunkOn }">
          <div v-for="(c, i) in doc.chunks" :key="c.seq"
               :class="['chunk', { active: c.seq === activeSeq }]"
               :style="blockDelay(i)" :data-seq="c.seq">
            <div class="chunk-head">
              <div>
                <span class="art">{{ c.article || ('片段 #' + c.seq) }}</span>
                <span v-if="c.chapter && c.chapter !== c.article" class="hint" style="margin-left:8px">{{ c.chapter }}</span>
                <span v-if="c.chunk_type === 'table'" class="chunk-type-badge table">结构化表切片</span>
                <span v-else-if="c.chunk_type === 'image'" class="chunk-type-badge image">视觉索引</span>
              </div>
              <span class="pg" v-if="c.page_start">第 {{ c.page_start }} 页</span>
            </div>
            <div v-if="c.chunk_type === 'table'" class="chunk-md-table" v-html="renderChunkTable(c.text)"></div>
            <div v-else class="chunk-text">{{ c.text }}</div>
          </div>
        </aui-scroll-progress-container>
      </aui-scroll-progress-provider>
    </ui-spin>
  </aui-drawer>

  <aui-dialog v-model:open="ingest.open" :width="640" wrap-class-name="ingest-modal"
           :title="ingest.doc_id ? '更新文件' : '导入文件'"
           :confirm-loading="ingest.saving"
           @cancel="onIngestDismiss">
    <template #footer>
      <template v-if="ingest.batchMode">
        <template v-if="ingest.batchRunning">
          <ui-button @click="onIngestDismiss">后台运行</ui-button>
          <ui-button danger class="batch-stop-btn" @click="stopBatchIngest">
            <span class="batch-stop-ico" v-html="ICO.stop" aria-hidden="true"></span>
            <span>停止导入</span>
          </ui-button>
        </template>
        <template v-else-if="batchHasGap">
          <ui-button @click="onIngestCancel">清空并关闭</ui-button>
          <ui-button type="primary" @click="retryBatchFromBreak">继续导入（剩 {{ batchStats.left }} 份）</ui-button>
        </template>
        <template v-else>
          <ui-button type="primary" @click="onIngestOk">完成</ui-button>
        </template>
      </template>
      <template v-else>
        <ui-button @click="onIngestCancel">取消</ui-button>
        <ui-button type="primary" :loading="ingest.saving"
                  :disabled="ingest.parsing || !ingest.tmp_id"
                  @click="onIngestOk">
          确认入库
        </ui-button>
      </template>
    </template>
    <div class="ingest-dest">
      <ui-form-item label="项目">
        <ui-auto-complete v-model:value="ingest.project" :options="projectOptions"
                         placeholder="如：研究资料库" />
      </ui-form-item>
      <ui-form-item label="文件夹">
        <ui-auto-complete v-model:value="ingest.folder" :options="folderOptions"
                         placeholder="留空放入当前根目录（点击「智能归档」后再自动分类）" />
      </ui-form-item>
    </div>
    <div v-if="!ingest.doc_id" style="display:flex;align-items:center;justify-content:space-between;margin:-4px 0 8px;font-size:12px">
      <ui-checkbox v-model:checked="ingest.skipExisting" :disabled="ingest.parsing || ingest.batchRunning">
        自动跳过已在库同内容文件（取消勾选可强制重新导入）
      </ui-checkbox>
    </div>

    <ui-upload-dragger
      class="ingest-drop"
      :before-upload="onIngestFile"
      :multiple="!ingest.doc_id"
      :accept="INGEST_ACCEPT"
      :show-upload-list="false"
      :disabled="ingest.parsing || ingest.batchRunning">
      <div class="ingest-drop-row">
        <span class="ingest-drop-ico" v-html="ICO.filePlus"></span>
        <div class="ingest-drop-copy">
          <p class="ingest-title">{{ ingest.filename || (ingest.doc_id ? '拖入新文件，或点击选择' : '拖入文件，或点击选择') }}</p>
          <p v-if="ingest.doc_id" class="ingest-hint">替换当前文件，入库前可以改字段。</p>
        </div>
      </div>
      <div v-if="!ingest.filename" class="ingest-chips">
        <span>PDF</span><span>Word</span><span>Excel</span><span>PPT</span><span>图片</span><span>文本</span>
      </div>
    </ui-upload-dragger>

    <div v-if="ingest.parsing || ingest.batchRunning || (ingest.batchMode && ingest.percent > 0)" class="ingest-progress">
      <ui-progress :percent="ingest.percent" :status="ingest.batchRunning || ingest.parsing ? 'active' : (batchHasGap ? 'exception' : 'success')" :show-info="true" />
      <div v-if="ingest.parsing || ingest.batchRunning" class="ingest-status">{{ ingest.progressText || '正在识别…' }}</div>
    </div>

    <!-- 批量队列展示 -->
    <div v-if="ingest.batchMode && ingest.batchItems.length" class="batch-queue">
      <div v-for="(bi, idx) in ingest.batchItems" :key="idx" class="batch-row">
        <span class="batch-row-name" :title="bi.name">{{ bi.name }}</span>
        <span class="batch-row-type">
          <ui-badge v-if="bi.doc_type" :color="docTypeColor(bi.doc_type)">{{ docTypeLabel(bi.doc_type) }}</ui-badge>
        </span>
        <span class="batch-row-meta" :title="bi.folder || ''">{{ bi.folder || '' }}</span>
        <span class="batch-row-retry">
          <button v-if="(bi.state === 'error' || bi.state === 'pending') && !ingest.batchRunning" type="button" class="batch-retry"
                  title="重试这一份" @click="retryBatchItem(bi)">
            <span class="icon-svg" v-html="ICO.reload"></span>
          </button>
          <button v-else-if="(bi.state === 'running' || bi.state === 'pending') && ingest.batchRunning" type="button" class="batch-retry batch-skip"
                  title="跳过这一份" aria-label="跳过这一份" @click="skipBatchItem(bi)">
            <span class="icon-svg" v-html="ICO.close"></span>
          </button>
        </span>
        <span class="batch-row-status">
          <ui-badge :title="bi.statusText" :color="bi.state === 'done' ? 'green' : (bi.state === 'skipped' ? 'gold' : (bi.state === 'error' ? 'red' : (bi.state === 'running' ? 'blue' : 'default')))">
            {{ shortBatchStatus(bi) }}
          </ui-badge>
        </span>
      </div>
    </div>

    <!-- 单文件精修表单 -->
    <ui-form v-if="!ingest.batchMode && ingest.tmp_id" layout="vertical" class="ingest-form">
      <div class="form-grid-3">
        <ui-form-item label="文件性质">
          <ui-select v-model:value="ingest.doc_type" @change="onIngestTypeChange">
            <ui-select-option v-for="t in DOC_TYPE_SPECS" :key="t.id" :value="t.id">{{ t.label }}</ui-select-option>
          </ui-select>
        </ui-form-item>
        <ui-form-item label="切分策略">
          <ui-select v-model:value="ingest.chunk_profile">
            <ui-select-option value="auto">智能自动</ui-select-option>
            <ui-select-option value="laws">条文切分</ui-select-option>
            <ui-select-option value="report">章节切分</ui-select-option>
            <ui-select-option value="table">表格切分</ui-select-option>
            <ui-select-option value="image">视觉与 OCR</ui-select-option>
            <ui-select-option value="one">整篇索引</ui-select-option>
          </ui-select>
        </ui-form-item>
        <ui-form-item label="日期">
          <ui-input v-model:value="ingest.issued_date" placeholder="YYYY-MM-DD" />
        </ui-form-item>
      </div>

      <ui-form-item label="规范化文件名称">
        <ui-input v-model:value="ingest.title" />
      </ui-form-item>

      <!-- 根据文件性质动态切换专属字段表单 -->
      <div v-if="ingest.doc_type === 'regulation'" class="form-grid-3">
        <ui-form-item label="主管部门 / 发文机关">
          <ui-auto-complete v-model:value="ingest.dept" :options="deptOptions" />
        </ui-form-item>
        <ui-form-item label="发文字号 / 编号">
          <ui-input v-model:value="ingest.doc_no" placeholder="如：发文字号或文档编号" />
        </ui-form-item>
        <ui-form-item label="效力状态">
          <ui-select v-model:value="ingest.status">
            <ui-select-option value="现行">现行</ui-select-option>
            <ui-select-option value="试行">试行</ui-select-option>
            <ui-select-option value="已废止">已废止</ui-select-option>
          </ui-select>
        </ui-form-item>
      </div>

      <div v-else-if="ingest.doc_type === 'finance'" class="form-grid-3">
        <ui-form-item label="公司主体">
          <ui-input v-model:value="ingest.meta.entity" placeholder="如：公司或主体名称" />
        </ui-form-item>
        <ui-form-item label="报告期">
          <ui-input v-model:value="ingest.meta.period" placeholder="如：2025年报 / 2025Q3" />
        </ui-form-item>
        <ui-form-item label="审计/报表口径">
          <ui-input v-model:value="ingest.meta.audit_status" placeholder="已审计 / 合并口径 / 预算" />
        </ui-form-item>
      </div>

      <div v-else-if="ingest.doc_type === 'contract'" class="form-grid-3">
        <ui-form-item label="甲方">
          <ui-input v-model:value="ingest.meta.party_a" />
        </ui-form-item>
        <ui-form-item label="乙方 / 相对方">
          <ui-input v-model:value="ingest.meta.party_b" />
        </ui-form-item>
        <ui-form-item label="合同金额">
          <ui-input v-model:value="ingest.meta.amount" placeholder="如：480.00万元" />
        </ui-form-item>
      </div>

      <div v-else-if="ingest.doc_type === 'report'" class="form-grid-2">
        <ui-form-item label="报告类型 / 阶段">
          <ui-input v-model:value="ingest.meta.stage" placeholder="可研 / 尽调 / 方案 / 会议纪要" />
        </ui-form-item>
        <ui-form-item label="编制单位 / 作者">
          <ui-input v-model:value="ingest.meta.author" />
        </ui-form-item>
      </div>

      <div v-else-if="ingest.doc_type === 'spreadsheet'" class="form-grid-2">
        <ui-form-item label="工作表清单">
          <ui-input v-model:value="ingest.meta.sheets" />
        </ui-form-item>
        <ui-form-item label="核心表头字段">
          <ui-input v-model:value="ingest.meta.columns" />
        </ui-form-item>
      </div>

      <div v-else-if="ingest.doc_type === 'image'" class="form-grid-2">
        <ui-form-item label="图像类别">
          <ui-input v-model:value="ingest.meta.image_type" placeholder="流程图 / 规划图 / 架构图 / 扫描件" />
        </ui-form-item>
        <ui-form-item label="分辨率 / 格式">
          <ui-input v-model:value="ingest.meta.dimensions" />
        </ui-form-item>
      </div>

      <ui-form-item label="AI 一句话摘要 / 核心提要">
        <ui-input v-model:value="ingest.summary" placeholder="核心内容摘要，支持全文检索" />
      </ui-form-item>
    </ui-form>
  </aui-dialog>

  <!-- 新建 / 重命名项目、文件夹弹窗 -->
  <aui-dialog v-model:open="folderModal.open"
           :title="folderModal.mode === 'rename' ? '重命名 / 移动文件夹' : '新建项目或子文件夹'"
           :ok-text="folderModal.mode === 'rename' ? '保存' : '创建'"
           @ok="confirmCreateFolder">
    <ui-form layout="vertical">
      <ui-form-item label="项目名称">
        <ui-auto-complete v-model:value="folderModal.project" :options="projectOptions" size="large"
                         placeholder="选择已有项目或输入新项目名" />
      </ui-form-item>
      <ui-form-item :label="folderModal.mode === 'rename' ? '新文件夹路径' : '子文件夹路径'">
        <ui-input v-model:value="folderModal.path" size="large"
                 placeholder="多级目录用 / 分隔，留空则仅创建项目" />
      </ui-form-item>
      <p v-if="folderModal.mode === 'rename'" class="ingest-hint">
        下级文件夹和文件会同步更新路径与归属。
      </p>
    </ui-form>
  </aui-dialog>

  <!-- 文件属性与多态元数据编辑弹窗 -->
  <aui-dialog v-model:open="metaModal.open" :width="640" title="编辑文件属性与项目归属" ok-text="保存"
           :confirm-loading="metaModal.saving" @ok="confirmSaveMeta">
    <ui-form layout="vertical">
      <div class="form-grid-2">
        <ui-form-item label="所属项目">
          <ui-auto-complete v-model:value="metaModal.project" :options="projectOptions" />
        </ui-form-item>
        <ui-form-item label="子文件夹路径">
          <ui-auto-complete v-model:value="metaModal.folder" :options="folderOptions" placeholder="多级用 / 分隔" />
        </ui-form-item>
      </div>
      <div class="form-grid-3">
        <ui-form-item label="文件性质">
          <ui-select v-model:value="metaModal.doc_type">
            <ui-select-option v-for="t in DOC_TYPE_SPECS" :key="t.id" :value="t.id">{{ t.label }}</ui-select-option>
          </ui-select>
        </ui-form-item>
        <ui-form-item label="日期">
          <ui-input v-model:value="metaModal.issued_date" placeholder="YYYY-MM-DD" />
        </ui-form-item>
        <ui-form-item label="状态">
          <ui-select v-model:value="metaModal.status">
            <ui-select-option value="现行">现行</ui-select-option>
            <ui-select-option value="试行">试行</ui-select-option>
            <ui-select-option value="已废止">已废止</ui-select-option>
          </ui-select>
        </ui-form-item>
      </div>
      <ui-form-item label="文件名称">
        <ui-input v-model:value="metaModal.title" />
      </ui-form-item>
      <div v-if="metaModal.doc_type === 'regulation'" class="form-grid-2">
        <ui-form-item label="主管部门">
          <ui-input v-model:value="metaModal.dept" />
        </ui-form-item>
        <ui-form-item label="文号">
          <ui-input v-model:value="metaModal.doc_no" />
        </ui-form-item>
      </div>
      <div v-else-if="metaModal.doc_type === 'finance'" class="form-grid-3">
        <ui-form-item label="公司主体">
          <ui-input v-model:value="metaModal.meta.entity" />
        </ui-form-item>
        <ui-form-item label="报告期">
          <ui-input v-model:value="metaModal.meta.period" />
        </ui-form-item>
        <ui-form-item label="审计/口径">
          <ui-input v-model:value="metaModal.meta.audit_status" />
        </ui-form-item>
      </div>
      <div v-else-if="metaModal.doc_type === 'contract'" class="form-grid-3">
        <ui-form-item label="甲方">
          <ui-input v-model:value="metaModal.meta.party_a" />
        </ui-form-item>
        <ui-form-item label="乙方">
          <ui-input v-model:value="metaModal.meta.party_b" />
        </ui-form-item>
        <ui-form-item label="合同金额">
          <ui-input v-model:value="metaModal.meta.amount" />
        </ui-form-item>
      </div>
      <div v-else-if="metaModal.doc_type === 'report'" class="form-grid-2">
        <ui-form-item label="报告类型/阶段">
          <ui-input v-model:value="metaModal.meta.stage" />
        </ui-form-item>
        <ui-form-item label="编制单位/作者">
          <ui-input v-model:value="metaModal.meta.author" />
        </ui-form-item>
      </div>
      <div v-else-if="metaModal.doc_type === 'spreadsheet'" class="form-grid-2">
        <ui-form-item label="工作表清单">
          <ui-input v-model:value="metaModal.meta.sheets" />
        </ui-form-item>
        <ui-form-item label="核心表头字段">
          <ui-input v-model:value="metaModal.meta.columns" />
        </ui-form-item>
      </div>
      <div v-else-if="metaModal.doc_type === 'image'" class="form-grid-2">
        <ui-form-item label="图像类别">
          <ui-input v-model:value="metaModal.meta.image_type" />
        </ui-form-item>
        <ui-form-item label="视觉描述">
          <ui-input v-model:value="metaModal.meta.visual_summary" />
        </ui-form-item>
      </div>
      <ui-form-item label="一句话摘要">
        <ui-input v-model:value="metaModal.summary" />
      </ui-form-item>
    </ui-form>
  </aui-dialog>
`,
}
