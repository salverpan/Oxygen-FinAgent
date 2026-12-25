<script setup>
import { computed, ref } from 'vue'
import { CollapsibleContent, CollapsibleRoot, CollapsibleTrigger } from 'reka-ui'
import { BookOpen, ChevronRight, ExternalLink, FileText, Globe } from 'lucide-vue-next'
import { cn } from '@/lib/utils'
import { L } from '@/i18n.js'

const props = defineProps({
  docSources: { type: Array, default: () => [] },
  webSources: { type: Array, default: () => [] },
  defaultOpen: { type: Boolean, default: false },
  class: { type: [String, Array, Object], default: undefined },
})

const emit = defineEmits(['open-doc', 'open-web'])
const open = ref(Boolean(props.defaultOpen))

function hostOf(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch (_e) {
    return ''
  }
}

const totalCount = computed(() => (props.docSources?.length || 0) + (props.webSources?.length || 0))

const citedWebCount = computed(() => (
  (props.webSources || []).filter((w) => w && w.cited).length
))

const mergedItems = computed(() => {
  const list = []
  for (const s of props.docSources || []) {
    if (!s) continue
    const locParts = []
    if (s.doc_no) locParts.push(s.doc_no)
    if (s.article) locParts.push(s.article)
    if (s.page) locParts.push(`P.${s.page}`)
    list.push({
      key: `doc-${s.n}-${s.chunk_id || ''}`,
      kind: 'doc',
      badge: `〔${s.n}〕`,
      title: s.title || s.doc_no || L('Document', '文档'),
      meta: locParts.join(' · '),
      snippet: s.text || '',
      cited: true,
      raw: s,
    })
  }
  const webs = [...(props.webSources || [])].sort((a, b) => Number(Boolean(b?.cited)) - Number(Boolean(a?.cited)))
  webs.forEach((ws, idx) => {
    if (!ws || !ws.url) return
    const metaParts = [ws.site || hostOf(ws.url)]
    if (ws.date) metaParts.push(ws.date)
    list.push({
      key: `web-${idx}-${ws.url}`,
      kind: 'web',
      badge: `${idx + 1}`,
      title: ws.title || ws.url,
      meta: metaParts.filter(Boolean).join(' · '),
      snippet: ws.snippet || '',
      cited: Boolean(ws.cited),
      raw: ws,
    })
  })
  return list
})

function onPick(item) {
  if (item.kind === 'doc') {
    emit('open-doc', item.raw)
  } else {
    emit('open-web', item.raw.url)
  }
}
</script>

<template>
  <CollapsibleRoot
    v-if="totalCount > 0"
    v-model:open="open"
    data-slot="ai-sources"
    :class="cn('mt-3 w-full', props.class)"
  >
    <CollapsibleTrigger as-child>
      <button
        type="button"
        class="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent/60 hover:text-foreground cursor-pointer select-none"
      >
        <BookOpen class="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
        <span class="tabular-nums">{{ L(`Sources ${totalCount}`, `来源 ${totalCount}`) }}</span>
        <span
          v-if="citedWebCount > 0"
          class="rounded bg-primary/10 px-1.5 py-0.5 text-[11px] tabular-nums text-primary"
        >
          {{ L(`${citedWebCount} cited`, `引用 ${citedWebCount}`) }}
        </span>
        <ChevronRight
          :class="cn('h-3.5 w-3.5 shrink-0 text-muted-foreground/75 transition-transform duration-150', open ? 'rotate-90' : '')"
        />
      </button>
    </CollapsibleTrigger>

    <CollapsibleContent>
      <div class="mt-2 grid grid-cols-1 gap-1.5">
        <button
          v-for="item in mergedItems"
          :key="item.key"
          type="button"
          class="group flex w-full flex-col gap-1 rounded-lg border border-border bg-card px-3 py-2 text-left transition-colors hover:border-primary/35 hover:bg-accent/40 cursor-pointer"
          @click="onPick(item)"
        >
          <div class="flex items-center gap-2 min-w-0">
            <FileText v-if="item.kind === 'doc'" class="h-3.5 w-3.5 shrink-0 text-primary" />
            <Globe v-else class="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
            <span class="shrink-0 font-mono text-[11px] text-muted-foreground">{{ item.badge }}</span>
            <span class="min-w-0 flex-1 truncate text-xs font-medium text-foreground">{{ item.title }}</span>
            <span
              v-if="item.kind === 'web' && item.cited"
              class="shrink-0 rounded bg-primary/10 px-1.5 py-0.5 text-[10.5px] font-medium text-primary"
            >
              {{ L('Cited', '已引用') }}
            </span>
            <ExternalLink v-if="item.kind === 'web'" class="h-3 w-3 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
          </div>
          <div v-if="item.meta" class="truncate pl-5.5 text-[11px] text-muted-foreground">
            {{ item.meta }}
          </div>
          <div v-if="item.snippet" class="line-clamp-2 pl-5.5 text-[11.5px] leading-relaxed text-muted-foreground/90">
            {{ item.snippet }}
          </div>
        </button>
      </div>
    </CollapsibleContent>
  </CollapsibleRoot>
</template>
