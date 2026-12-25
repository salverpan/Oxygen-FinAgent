import { useO2Context } from '../core/context.js'

export const SearchView = {
  name: 'SearchView',
  setup() {
    return useO2Context()
  },
  template: `
        <div class="hero">
          <h2>全文检索</h2>
          <p class="lead">跨项目检索制度条文、财报指标、合同要素、表格与图纸索引</p>
          <div class="search-row">
            <ui-input
              ref="searchInputEl"
              v-model:value="q"
              size="large"
              allow-clear
              placeholder="输入关键词、标题、文号、主体或表头字段"
              @keydown="onSearchKeydown" />
            <ui-button type="primary" size="large" :loading="loading" @click="doSearch">搜索</ui-button>
          </div>
          <div class="filters">
            <ui-select v-model:value="filters.project" placeholder="全部项目" allow-clear
                      size="large" class="w-dept" @change="doSearch">
              <ui-select-option v-for="p in facets.projects" :key="p" :value="p">{{ p }}</ui-select-option>
            </ui-select>
            <ui-select v-model:value="filters.doc_type" placeholder="全部文件性质" allow-clear
                      size="large" class="w-type" @change="doSearch">
              <ui-select-option v-for="t in DOC_TYPE_SPECS" :key="t.id" :value="t.id">{{ t.label }}</ui-select-option>
            </ui-select>
            <ui-select v-model:value="filters.chunk_type" placeholder="全部内容块" allow-clear
                      size="large" class="w-type" @change="doSearch">
              <ui-select-option value="text">正文条文</ui-select-option>
              <ui-select-option value="table">数据表格</ui-select-option>
              <ui-select-option value="image">图表索引</ui-select-option>
            </ui-select>
            <ui-select v-model:value="filters.dept" placeholder="全部部门" allow-clear
                      size="large" class="w-dept" @change="doSearch">
              <ui-select-option v-for="d in facets.depts" :key="d" :value="d">{{ d }}</ui-select-option>
            </ui-select>
            <ui-select v-model:value="filters.status" placeholder="效力状态" allow-clear
                      size="large" class="w-status" @change="doSearch">
              <ui-select-option v-for="s in facets.statuses" :key="s" :value="s">{{ s }}</ui-select-option>
            </ui-select>
            <span class="spacer"></span>
            <span class="hint" v-if="results.length">{{ results.length }} 条匹配片段</span>
            <span class="hint" v-else-if="searched && !loading">无匹配结果</span>
          </div>
          <div class="chips" v-if="recent.length && !(q || '').trim()">
            <button class="chip" v-for="ex in recent" :key="ex" @click="pickExample(ex)">{{ ex }}</button>
          </div>
        </div>

        <ui-spin :spinning="loading">
          <div class="results">
            <div v-for="(r, i) in results" :key="r.chunk_id" class="hit" role="button" tabindex="0"
                 :style="blockDelay(i)" @click="openDoc(r.doc_id, r.chunk_id)" @keydown.enter.prevent="openDoc(r.doc_id, r.chunk_id)">
              <div class="hit-head">
                <div class="hit-tags">
                  <ui-badge :color="docTypeColor(r.doc_type)">{{ docTypeLabel(r.doc_type) }}</ui-badge>
                  <ui-badge>{{ r.project }}{{ r.folder ? ' / ' + r.folder : (r.dept ? ' / ' + r.dept : '') }}</ui-badge>
                  <span v-if="r.chunk_type === 'table'" class="chunk-type-badge table">表格切片</span>
                  <span v-else-if="r.chunk_type === 'image'" class="chunk-type-badge image">视觉索引</span>
                  <span class="docno" v-if="r.doc_no">{{ r.doc_no }}</span>
                  <ui-badge v-if="r.status && r.status !== '现行'" color="orange">{{ r.status }}</ui-badge>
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
          </div>
        </ui-spin>
`,
}
