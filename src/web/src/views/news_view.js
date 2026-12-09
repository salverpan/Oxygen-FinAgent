import { useO2Context } from '../core/context.js'

export const NewsView = {
  name: 'NewsView',
  setup() {
    return useO2Context()
  },
  template: `
      <div class="news-shell">
          <div class="ft-news-cmd ft-news-cmd-v2">
            <div class="news-search-box">
              <span class="news-search-ico" v-html="ICO.search"></span>
              <input v-model="newsFilters.q" type="text" class="news-search-inp" placeholder="搜索快讯…"
                     @keydown.enter.prevent="runNewsSearch(true)" />
              <button v-if="newsFilters.q" type="button" class="news-search-clr" aria-label="清空"
                      @click="newsFilters.q = ''; runNewsSearch(true)">×</button>
              <button type="button" :class="['news-sem-btn', newsSearchMode === 'semantic' ? 'on' : '']"
                      :aria-pressed="newsSearchMode === 'semantic'"
                      title="切换语义向量检索"
                      @click="newsSearchMode = newsSearchMode === 'semantic' ? 'keyword' : 'semantic'; if ((newsFilters.q || '').trim()) runNewsSearch(true)">
                语义
              </button>
            </div>

            <a-select v-model:value="newsFilters.category" :bordered="false" class="news-cat-sel" style="width:106px" size="small" @change="runNewsSearch(true)">
              <a-select-option value="all">全部分类</a-select-option>
              <a-select-option v-for="cat in newsCategories" :key="cat" :value="cat">{{ cat }}</a-select-option>
            </a-select>

            <span class="o2-vsep"></span>
            <div class="o2-text-tabs">
              <button v-for="hw in [{h:1,l:'1H'},{h:6,l:'6H'},{h:24,l:'24H'},{h:168,l:'7D'},{h:0,l:'全部'}]" :key="hw.h"
                      type="button" :class="['o2-text-tab', newsFilters.hours === hw.h ? 'on' : '']"
                      @click="newsFilters.hours = hw.h; runNewsSearch(true)">{{ hw.l }}</button>
            </div>

            <span class="o2-vsep"></span>
            <div class="o2-text-tabs">
              <button v-for="lg in [{id:'all',l:L('All','全部')},{id:'zh',l:L('ZH','中')},{id:'en',l:L('EN','英')},{id:'ru',l:L('RU','俄')},{id:'ja',l:L('JA','日')}]" :key="lg.id"
                      type="button" :class="['o2-text-tab', newsFilters.lang === lg.id ? 'on' : '']"
                      @click="newsFilters.lang = lg.id; runNewsSearch(true)">{{ lg.l }}</button>
            </div>

            <span class="o2-vsep"></span>
            <button type="button" :class="['o2-text-tab', newsFilters.unread ? 'on' : '']"
                    :aria-pressed="!!newsFilters.unread"
                    @click="newsFilters.unread = !newsFilters.unread; runNewsSearch(true)">
              未读<span v-if="newsStatus.unread" class="ft-mono" style="margin-left:3px;opacity:0.75">{{ newsStatus.unread }}</span>
            </button>

            <div class="news-cmd-right">
              <span class="o2-vsep news-right-sep"></span>
              <div class="o2-text-tabs">
                <button v-for="vm in [{id:'zh',l:'译文'},{id:'bilingual',l:'双语'},{id:'orig',l:'原文'}]" :key="vm.id"
                        type="button" :class="['o2-text-tab', newsViewMode === vm.id ? 'on' : '']"
                        @click="newsViewMode = vm.id">{{ vm.l }}</button>
              </div>
              <span class="o2-vsep"></span>
              <button type="button" class="ft-icon-btn news-ico-sm" title="全部标为已读" aria-label="全部标为已读" @click="markAllNewsRead()" v-html="ICO.checkAll"></button>
              <button type="button" :class="['ft-icon-btn news-ico-sm', newsFilters.starred ? 'on' : '']" :aria-pressed="!!newsFilters.starred" title="仅看收藏" aria-label="收藏"
                      @click="newsFilters.starred = !newsFilters.starred; runNewsSearch(true)"
                      v-html="newsFilters.starred ? ICO.starFill : ICO.star"></button>
              <button type="button" class="ft-icon-btn news-ico-sm" title="生成简报" aria-label="简报" @click="openBriefModal()" v-html="ICO.brief"></button>
              <button type="button" :class="['ft-icon-btn news-ico-sm', newsFetching ? 'on' : '']" title="立即抓取" aria-label="刷新"
                      @click="fetchNewsNow()" v-html="ICO.reload"></button>
              <button type="button" class="ft-icon-btn news-ico-sm" title="订阅源设置" aria-label="设置" @click="openNewsSettings" v-html="ICO.settings"></button>
            </div>
          </div>

          <div class="ft-telemetry ft-mono">
            <span>订阅源 <b>{{ newsStatus.feeds_enabled || 0 }}/{{ newsStatus.feeds_total || 0 }}</b></span>
            <span>快讯 <b>{{ newsStatus.items_total || 0 }}</b></span>
            <span v-if="newsStatus.dedup_saved > 0">去重 <b>-{{ newsStatus.dedup_saved }}</b></span>
            <span>事件簇 <b>{{ newsStatus.clusters_total || 0 }}</b></span>
            <span>实体 <b>{{ newsStatus.entities_total || 0 }}</b></span>
            <span style="display:inline-flex;align-items:center;gap:6px">
              <span>情绪</span>
              <span class="ft-tone-bar">
                <span :style="{ width: toneRatio.bullish + '%', background: 'var(--up)' }"></span>
                <span :style="{ width: toneRatio.neutral + '%', background: '#94a3b8' }"></span>
                <span :style="{ width: toneRatio.bearish + '%', background: 'var(--down)' }"></span>
              </span>
              <b>{{ newsStatus.net_tone >= 0 ? '+' : '' }}{{ newsStatus.net_tone || 0 }}</b>
            </span>
            <button v-if="newsFilters.entity" type="button" class="ft-chip on"
                    @click="newsFilters.entity = ''; runNewsSearch(true)">
              {{ newsFilters.entity }} ×
            </button>
            <span class="spacer"></span>
            <span v-if="newsLastSearchMode === 'hybrid+rerank' || newsLastSearchMode === 'hybrid'" class="hint">混合语义精排</span>
          </div>

          <div v-if="showBreakingBanner && currentBreaking"
               class="ft-breaking" @click="selectNewsItem(currentBreaking)">
            <span class="fin-breaking-lbl">突发</span>
            <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600;color:var(--foreground)" data-i18n-skip>
              {{ newsTitle(currentBreaking) }}
            </span>
            <span class="hint ft-mono">{{ currentBreaking.feed_name }}</span>
            <button v-if="newsStatus.breaking && newsStatus.breaking.length > 1" type="button"
                    class="ft-ico-btn ft-mono" style="width:auto;padding:0 5px;font-size:10.5px" aria-label="下一条"
                    @click.stop="nextBreaking()">{{ (breakingIdx % newsStatus.breaking.length) + 1 }}/{{ newsStatus.breaking.length }} ›</button>
            <button type="button" class="ft-ico-btn" aria-label="关闭" @click.stop="showBreakingBanner = false">×</button>
          </div>

          <div class="ft-wire-wrap">
            <div class="ft-wire-list" ref="newsListEl" @scroll="onNewsListScroll">
              <o2-empty v-if="!newsLoading && !newsItems.length" description="暂无匹配快讯" style="margin-top:48px" />
              <div v-else :style="{ height: (newsItems.length * 31) + 'px', position: 'relative' }">
                <div :style="{ transform: 'translateY(' + (newsVirtStart * 31) + 'px)', willChange: 'transform' }">
                  <div v-for="it in newsVirtRows" :key="it.id"
                       :class="['ft-wire-row', !it.read ? 'unread' : '', newsSelectedItem && newsSelectedItem.id === it.id ? 'on' : '']"
                       @click="selectNewsItem(it)">
                    <span class="ft-mono hint" style="font-size:11px">{{ formatNewsTime(it.published_at) }}</span>
                    <span class="fin-wire-src">{{ it.feed_name }}</span>
                    <span class="ft-wire-title" :title="it.title_orig" data-i18n-skip>
                      {{ newsViewMode === 'orig' ? it.title_orig : newsTitle(it) }}
                      <span v-if="newsViewMode === 'bilingual' && it.title_orig && newsTitle(it) !== it.title_orig"
                            style="color:var(--muted-foreground);font-weight:400;margin-left:8px;font-size:11.5px">
                        {{ it.title_orig }}
                      </span>
                    </span>
                    <span class="ft-wire-ents" @click.stop>
                      <span v-if="it.cluster_count > 1" class="hint ft-mono" style="font-size:10.5px">+{{ it.cluster_count - 1 }}</span>
                      <span v-for="e in (it.entities || []).slice(0, 2)" :key="e.name" class="fin-ent-link"
                            @click="openEntityDossier(e.name)">{{ entityName(e) }}</span>
                    </span>
                  </div>
                </div>
              </div>
              <div v-if="newsItems.length" class="ft-mono hint" style="height:28px;display:flex;align-items:center;justify-content:center;font-size:11px">
                <span v-if="newsLoadingMore">加载中…</span>
                <span v-else-if="newsHasMore">{{ newsItems.length }} / {{ newsTotal }}</span>
                <span v-else>共 {{ newsItems.length }} 条</span>
              </div>
            </div>

            <!-- 右侧阅读栏（重新设计的编辑级情报阅读抽屉） -->
            <aside v-if="newsSelectedItem" class="ft-wire-detail nwd-drawer">
              <!-- Sticky Top Meta & Utility Bar -->
              <header class="nwd-topbar">
                <div class="nwd-meta-row">
                  <span class="nwd-source-pill">{{ newsSelectedItem.feed_name }}</span>
                  <span v-if="newsSelectedItem.category" class="nwd-cat-tag">{{ newsSelectedItem.category }}</span>
                  <span class="nwd-time ft-mono">{{ formatNewsTime(newsSelectedItem.published_at) }}</span>
                </div>
                <div class="nwd-top-utils">
                  <button type="button" :class="['nwd-ico-btn', newsSelectedItem.starred ? 'starred' : '']"
                          :title="L('Star', '收藏')" :aria-label="L('Star', '收藏')"
                          @click="toggleNewsStar(newsSelectedItem)"
                          v-html="newsSelectedItem.starred ? ICO.starFill : ICO.star"></button>
                  <button v-if="newsSelectedItem.url" type="button" class="nwd-ico-btn"
                          :title="L('Open Source Page', '原文网页')" :aria-label="L('Open Source Page', '原文网页')"
                          @click="openNewsInBrowser(newsSelectedItem.url)"
                          v-html="ICO.external"></button>
                  <button type="button" class="nwd-ico-btn"
                          :title="L('Close', '收起')" :aria-label="L('Close', '收起')"
                          @click="newsSelectedItem = null"
                          v-html="ICO.close"></button>
                </div>
              </header>

              <div class="nwd-scroll">
                <!-- Editorial Headline & Subtitle -->
                <div class="nwd-hero">
                  <h3 class="nwd-headline" data-i18n-skip>
                    {{ newsTitle(newsSelectedItem) }}
                  </h3>
                  <div v-if="newsSelectedItem.title_orig && newsTitle(newsSelectedItem) !== newsSelectedItem.title_orig"
                       class="nwd-subheadline" data-i18n-skip>
                    {{ newsSelectedItem.title_orig }}
                  </div>
                </div>

                <!-- Primary Action & Reading Mode Control Bar -->
                <div class="nwd-toolbar">
                  <div class="nwd-toolbar-left">
                    <button type="button" class="nwd-ai-btn" @click="sendNewsToChat([newsSelectedItem])">
                      <span class="nwd-btn-ico" v-html="ICO.sparkle"></span>
                      <span>{{ L('AI Analysis', 'AI 研判') }}</span>
                    </button>
                    <button v-if="newsSelectedItem.lang !== (isEn ? 'en' : 'zh')" type="button"
                            :class="['nwd-sec-btn', newsDetailLoading ? 'loading' : '', newsSelectedItem.l2_status === 'done' ? 'done' : '']"
                            :disabled="newsDetailLoading"
                            @click="translateNewsFull(newsSelectedItem.id, true)">
                      <span>{{ newsDetailLoading ? L('Translating…', '精翻中…') : (newsSelectedItem.l2_status === 'done' ? L('Re-translate', '重新精翻') : L('Full Translate', '全文精翻')) }}</span>
                    </button>
                  </div>
                  <div v-if="newsSelectedItem.lang !== (isEn ? 'en' : 'zh')" class="nwd-seg" role="tablist">
                    <button type="button" :class="['nwd-seg-btn', newsViewMode === 'bilingual' ? 'on' : '']"
                            @click="newsViewMode = 'bilingual'">{{ L('Dual', '双语') }}</button>
                    <button type="button" :class="['nwd-seg-btn', newsViewMode === 'zh' ? 'on' : '']"
                            @click="newsViewMode = 'zh'">{{ L('EN', '译文') }}</button>
                    <button type="button" :class="['nwd-seg-btn', newsViewMode === 'orig' ? 'on' : '']"
                            @click="newsViewMode = 'orig'">{{ L('Orig', '原文') }}</button>
                  </div>
                </div>

                <!-- Deduplicated Entities & Topic Chips -->
                <div v-if="(newsSelectedItem.entities && newsSelectedItem.entities.length) || (newsSelectedItem.tags && newsSelectedItem.tags.length)"
                     class="nwd-chips">
                  <button v-for="e in (newsSelectedItem.entities || [])" :key="'de-' + e.name"
                          type="button" class="nwd-ent-chip"
                          @click="openEntityDossier(e.name)">
                    <span class="nwd-ent-dot"></span>
                    <span>{{ entityName(e) }}</span>
                  </button>
                  <span v-for="tg in (newsSelectedItem.tags || []).filter((t) => !(newsSelectedItem.entities || []).some((e) => e && e.name === t))"
                        :key="'dt-' + tg" class="nwd-tag-chip">{{ tg }}</span>
                </div>

                <!-- Article Body Surface -->
                <div class="nwd-body">
                  <template v-if="newsViewMode === 'bilingual' && newsSelectedItem.lang !== (isEn ? 'en' : 'zh')">
                    <section class="nwd-card nwd-card-primary">
                      <div class="nwd-card-kicker">
                        <span>{{ L('ENGLISH TRANSLATION', '译文') }}</span>
                        <span v-if="newsSelectedItem.l2_status === 'done'" class="nwd-kicker-badge">L2</span>
                      </div>
                      <div class="nwd-article-text" data-i18n-skip>{{ newsContent(newsSelectedItem) || L('No full translation available yet.', '暂无全文译文') }}</div>
                    </section>
                    <section class="nwd-card nwd-card-secondary">
                      <div class="nwd-card-kicker">
                        <span>{{ L('ORIGINAL', '原文 · ORIGINAL') }}</span>
                      </div>
                      <div class="nwd-article-text nwd-orig-text" data-i18n-skip>{{ newsSelectedItem.content_orig || newsSelectedItem.summary_orig || L('No original body available.', '暂无原文正文') }}</div>
                    </section>
                  </template>
                  <section v-else-if="newsViewMode === 'orig'" class="nwd-card nwd-card-primary">
                    <div class="nwd-card-kicker"><span>{{ L('ORIGINAL', '原文') }}</span></div>
                    <div class="nwd-article-text" data-i18n-skip>{{ newsSelectedItem.content_orig || newsSelectedItem.summary_orig || L('No original body available.', '暂无原文正文') }}</div>
                  </section>
                  <section v-else class="nwd-card nwd-card-primary">
                    <div class="nwd-card-kicker">
                      <span>{{ newsSelectedItem.lang !== (isEn ? 'en' : 'zh') ? L('TRANSLATION', '译文') : L('ARTICLE', '正文') }}</span>
                      <span v-if="newsSelectedItem.l2_status === 'done'" class="nwd-kicker-badge">L2</span>
                    </div>
                    <div class="nwd-article-text" data-i18n-skip>{{ newsContent(newsSelectedItem) || L('No content available.', '暂无正文') }}</div>
                  </section>
                </div>

                <!-- Related Coverage Cluster -->
                <section v-if="newsSelectedItem.cluster_items && newsSelectedItem.cluster_items.length" class="nwd-cluster">
                  <div class="nwd-cluster-head">
                    <span>{{ L('Related Coverage', '相关报道') }}</span>
                    <span class="nwd-cluster-cnt ft-mono">{{ newsSelectedItem.cluster_items.length }}</span>
                  </div>
                  <div class="nwd-cluster-list">
                    <button v-for="sib in newsSelectedItem.cluster_items" :key="'sib-' + sib.id"
                            type="button" class="nwd-cluster-item"
                            @click="selectNewsItem(sib)">
                      <span class="nwd-cluster-src">{{ sib.feed_name }}</span>
                      <span class="nwd-cluster-title" data-i18n-skip>{{ newsTitle(sib) }}</span>
                    </button>
                  </div>
                </section>
              </div>
            </aside>
          </div>
      </div>
`,
}
