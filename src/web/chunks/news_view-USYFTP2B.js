import{b as e}from"./chunk-5DD6MXUE.js";import"./chunk-D4K3IWQY.js";import"./chunk-VC46IEJQ.js";var s={name:"NewsView",setup(){return e()},template:`
      <div class="news-shell">
          <div class="ft-news-cmd ft-news-cmd-v2">
            <div class="news-search-box">
              <span class="news-search-ico" v-html="ICO.search"></span>
              <input v-model="newsFilters.q" type="text" class="news-search-inp" placeholder="\u641C\u7D22\u5FEB\u8BAF\u2026"
                     @keydown.enter.prevent="runNewsSearch(true)" />
              <button v-if="newsFilters.q" type="button" class="news-search-clr" aria-label="\u6E05\u7A7A"
                      @click="newsFilters.q = ''; runNewsSearch(true)">\xD7</button>
              <button type="button" :class="['news-sem-btn', newsSearchMode === 'semantic' ? 'on' : '']"
                      :aria-pressed="newsSearchMode === 'semantic'"
                      title="\u5207\u6362\u8BED\u4E49\u5411\u91CF\u68C0\u7D22"
                      @click="newsSearchMode = newsSearchMode === 'semantic' ? 'keyword' : 'semantic'; if ((newsFilters.q || '').trim()) runNewsSearch(true)">
                \u8BED\u4E49
              </button>
            </div>

            <a-select v-model:value="newsFilters.category" :bordered="false" class="news-cat-sel" style="width:106px" size="small" @change="runNewsSearch(true)">
              <a-select-option value="all">\u5168\u90E8\u5206\u7C7B</a-select-option>
              <a-select-option v-for="cat in newsCategories" :key="cat" :value="cat">{{ cat }}</a-select-option>
            </a-select>

            <span class="o2-vsep"></span>
            <div class="o2-text-tabs">
              <button v-for="hw in [{h:1,l:'1H'},{h:6,l:'6H'},{h:24,l:'24H'},{h:168,l:'7D'},{h:0,l:'\u5168\u90E8'}]" :key="hw.h"
                      type="button" :class="['o2-text-tab', newsFilters.hours === hw.h ? 'on' : '']"
                      @click="newsFilters.hours = hw.h; runNewsSearch(true)">{{ hw.l }}</button>
            </div>

            <span class="o2-vsep"></span>
            <div class="o2-text-tabs">
              <button v-for="lg in [{id:'all',l:L('All','\u5168\u90E8')},{id:'zh',l:L('ZH','\u4E2D')},{id:'en',l:L('EN','\u82F1')},{id:'ru',l:L('RU','\u4FC4')},{id:'ja',l:L('JA','\u65E5')}]" :key="lg.id"
                      type="button" :class="['o2-text-tab', newsFilters.lang === lg.id ? 'on' : '']"
                      @click="newsFilters.lang = lg.id; runNewsSearch(true)">{{ lg.l }}</button>
            </div>

            <span class="o2-vsep"></span>
            <button type="button" :class="['o2-text-tab', newsFilters.unread ? 'on' : '']"
                    :aria-pressed="!!newsFilters.unread"
                    @click="newsFilters.unread = !newsFilters.unread; runNewsSearch(true)">
              \u672A\u8BFB<span v-if="newsStatus.unread" class="ft-mono" style="margin-left:3px;opacity:0.75">{{ newsStatus.unread }}</span>
            </button>

            <div class="news-cmd-right">
              <span class="o2-vsep news-right-sep"></span>
              <div class="o2-text-tabs">
                <button v-for="vm in [{id:'zh',l:'\u8BD1\u6587'},{id:'bilingual',l:'\u53CC\u8BED'},{id:'orig',l:'\u539F\u6587'}]" :key="vm.id"
                        type="button" :class="['o2-text-tab', newsViewMode === vm.id ? 'on' : '']"
                        @click="newsViewMode = vm.id">{{ vm.l }}</button>
              </div>
              <span class="o2-vsep"></span>
              <button type="button" class="ft-icon-btn news-ico-sm" title="\u5168\u90E8\u6807\u4E3A\u5DF2\u8BFB" aria-label="\u5168\u90E8\u6807\u4E3A\u5DF2\u8BFB" @click="markAllNewsRead()" v-html="ICO.checkAll"></button>
              <button type="button" :class="['ft-icon-btn news-ico-sm', newsFilters.starred ? 'on' : '']" :aria-pressed="!!newsFilters.starred" title="\u4EC5\u770B\u6536\u85CF" aria-label="\u6536\u85CF"
                      @click="newsFilters.starred = !newsFilters.starred; runNewsSearch(true)"
                      v-html="newsFilters.starred ? ICO.starFill : ICO.star"></button>
              <button type="button" class="ft-icon-btn news-ico-sm" title="\u751F\u6210\u7B80\u62A5" aria-label="\u7B80\u62A5" @click="openBriefModal()" v-html="ICO.brief"></button>
              <button type="button" :class="['ft-icon-btn news-ico-sm', newsFetching ? 'on' : '']" title="\u7ACB\u5373\u6293\u53D6" aria-label="\u5237\u65B0"
                      @click="fetchNewsNow()" v-html="ICO.reload"></button>
              <button type="button" class="ft-icon-btn news-ico-sm" title="\u8BA2\u9605\u6E90\u8BBE\u7F6E" aria-label="\u8BBE\u7F6E" @click="openNewsSettings" v-html="ICO.settings"></button>
            </div>
          </div>

          <div class="ft-telemetry ft-mono">
            <span>\u8BA2\u9605\u6E90 <b>{{ newsStatus.feeds_enabled || 0 }}/{{ newsStatus.feeds_total || 0 }}</b></span>
            <span>\u5FEB\u8BAF <b>{{ newsStatus.items_total || 0 }}</b></span>
            <span v-if="newsStatus.dedup_saved > 0">\u53BB\u91CD <b>-{{ newsStatus.dedup_saved }}</b></span>
            <span>\u4E8B\u4EF6\u7C07 <b>{{ newsStatus.clusters_total || 0 }}</b></span>
            <span>\u5B9E\u4F53 <b>{{ newsStatus.entities_total || 0 }}</b></span>
            <span style="display:inline-flex;align-items:center;gap:6px">
              <span>\u60C5\u7EEA</span>
              <span class="ft-tone-bar">
                <span :style="{ width: toneRatio.bullish + '%', background: 'var(--up)' }"></span>
                <span :style="{ width: toneRatio.neutral + '%', background: '#94a3b8' }"></span>
                <span :style="{ width: toneRatio.bearish + '%', background: 'var(--down)' }"></span>
              </span>
              <b>{{ newsStatus.net_tone >= 0 ? '+' : '' }}{{ newsStatus.net_tone || 0 }}</b>
            </span>
            <button v-if="newsFilters.entity" type="button" class="ft-chip on"
                    @click="newsFilters.entity = ''; runNewsSearch(true)">
              {{ newsFilters.entity }} \xD7
            </button>
            <span class="spacer"></span>
            <span v-if="newsLastSearchMode === 'hybrid+rerank' || newsLastSearchMode === 'hybrid'" class="hint">\u6DF7\u5408\u8BED\u4E49\u7CBE\u6392</span>
          </div>

          <div v-if="showBreakingBanner && currentBreaking"
               class="ft-breaking" @click="selectNewsItem(currentBreaking)">
            <span class="fin-breaking-lbl">\u7A81\u53D1</span>
            <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600;color:var(--foreground)" data-i18n-skip>
              {{ newsTitle(currentBreaking) }}
            </span>
            <span class="hint ft-mono">{{ currentBreaking.feed_name }}</span>
            <button v-if="newsStatus.breaking && newsStatus.breaking.length > 1" type="button"
                    class="ft-ico-btn ft-mono" style="width:auto;padding:0 5px;font-size:10.5px" aria-label="\u4E0B\u4E00\u6761"
                    @click.stop="nextBreaking()">{{ (breakingIdx % newsStatus.breaking.length) + 1 }}/{{ newsStatus.breaking.length }} \u203A</button>
            <button type="button" class="ft-ico-btn" aria-label="\u5173\u95ED" @click.stop="showBreakingBanner = false">\xD7</button>
          </div>

          <div class="ft-wire-wrap">
            <div class="ft-wire-list" ref="newsListEl" @scroll="onNewsListScroll">
              <o2-empty v-if="!newsLoading && !newsItems.length" description="\u6682\u65E0\u5339\u914D\u5FEB\u8BAF" style="margin-top:48px" />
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
                <span v-if="newsLoadingMore">\u52A0\u8F7D\u4E2D\u2026</span>
                <span v-else-if="newsHasMore">{{ newsItems.length }} / {{ newsTotal }}</span>
                <span v-else>\u5171 {{ newsItems.length }} \u6761</span>
              </div>
            </div>

            <!-- \u53F3\u4FA7\u9605\u8BFB\u680F\uFF08\u91CD\u65B0\u8BBE\u8BA1\u7684\u7F16\u8F91\u7EA7\u60C5\u62A5\u9605\u8BFB\u62BD\u5C49\uFF09 -->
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
                          :title="L('Star', '\u6536\u85CF')" :aria-label="L('Star', '\u6536\u85CF')"
                          @click="toggleNewsStar(newsSelectedItem)"
                          v-html="newsSelectedItem.starred ? ICO.starFill : ICO.star"></button>
                  <button v-if="newsSelectedItem.url" type="button" class="nwd-ico-btn"
                          :title="L('Open Source Page', '\u539F\u6587\u7F51\u9875')" :aria-label="L('Open Source Page', '\u539F\u6587\u7F51\u9875')"
                          @click="openNewsInBrowser(newsSelectedItem.url)"
                          v-html="ICO.external"></button>
                  <button type="button" class="nwd-ico-btn"
                          :title="L('Close', '\u6536\u8D77')" :aria-label="L('Close', '\u6536\u8D77')"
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
                      <span>{{ L('AI Analysis', 'AI \u7814\u5224') }}</span>
                    </button>
                    <button v-if="newsSelectedItem.lang !== (isEn ? 'en' : 'zh')" type="button"
                            :class="['nwd-sec-btn', newsDetailLoading ? 'loading' : '', newsSelectedItem.l2_status === 'done' ? 'done' : '']"
                            :disabled="newsDetailLoading"
                            @click="translateNewsFull(newsSelectedItem.id, true)">
                      <span>{{ newsDetailLoading ? L('Translating\u2026', '\u7CBE\u7FFB\u4E2D\u2026') : (newsSelectedItem.l2_status === 'done' ? L('Re-translate', '\u91CD\u65B0\u7CBE\u7FFB') : L('Full Translate', '\u5168\u6587\u7CBE\u7FFB')) }}</span>
                    </button>
                  </div>
                  <div v-if="newsSelectedItem.lang !== (isEn ? 'en' : 'zh')" class="nwd-seg" role="tablist">
                    <button type="button" :class="['nwd-seg-btn', newsViewMode === 'bilingual' ? 'on' : '']"
                            @click="newsViewMode = 'bilingual'">{{ L('Dual', '\u53CC\u8BED') }}</button>
                    <button type="button" :class="['nwd-seg-btn', newsViewMode === 'zh' ? 'on' : '']"
                            @click="newsViewMode = 'zh'">{{ L('EN', '\u8BD1\u6587') }}</button>
                    <button type="button" :class="['nwd-seg-btn', newsViewMode === 'orig' ? 'on' : '']"
                            @click="newsViewMode = 'orig'">{{ L('Orig', '\u539F\u6587') }}</button>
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
                        <span>{{ L('ENGLISH TRANSLATION', '\u8BD1\u6587') }}</span>
                        <span v-if="newsSelectedItem.l2_status === 'done'" class="nwd-kicker-badge">L2</span>
                      </div>
                      <div class="nwd-article-text" data-i18n-skip>{{ newsContent(newsSelectedItem) || L('No full translation available yet.', '\u6682\u65E0\u5168\u6587\u8BD1\u6587') }}</div>
                    </section>
                    <section class="nwd-card nwd-card-secondary">
                      <div class="nwd-card-kicker">
                        <span>{{ L('ORIGINAL', '\u539F\u6587 \xB7 ORIGINAL') }}</span>
                      </div>
                      <div class="nwd-article-text nwd-orig-text" data-i18n-skip>{{ newsSelectedItem.content_orig || newsSelectedItem.summary_orig || L('No original body available.', '\u6682\u65E0\u539F\u6587\u6B63\u6587') }}</div>
                    </section>
                  </template>
                  <section v-else-if="newsViewMode === 'orig'" class="nwd-card nwd-card-primary">
                    <div class="nwd-card-kicker"><span>{{ L('ORIGINAL', '\u539F\u6587') }}</span></div>
                    <div class="nwd-article-text" data-i18n-skip>{{ newsSelectedItem.content_orig || newsSelectedItem.summary_orig || L('No original body available.', '\u6682\u65E0\u539F\u6587\u6B63\u6587') }}</div>
                  </section>
                  <section v-else class="nwd-card nwd-card-primary">
                    <div class="nwd-card-kicker">
                      <span>{{ newsSelectedItem.lang !== (isEn ? 'en' : 'zh') ? L('TRANSLATION', '\u8BD1\u6587') : L('ARTICLE', '\u6B63\u6587') }}</span>
                      <span v-if="newsSelectedItem.l2_status === 'done'" class="nwd-kicker-badge">L2</span>
                    </div>
                    <div class="nwd-article-text" data-i18n-skip>{{ newsContent(newsSelectedItem) || L('No content available.', '\u6682\u65E0\u6B63\u6587') }}</div>
                  </section>
                </div>

                <!-- Related Coverage Cluster -->
                <section v-if="newsSelectedItem.cluster_items && newsSelectedItem.cluster_items.length" class="nwd-cluster">
                  <div class="nwd-cluster-head">
                    <span>{{ L('Related Coverage', '\u76F8\u5173\u62A5\u9053') }}</span>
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
`};export{s as NewsView};
