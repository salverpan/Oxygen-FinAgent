<script setup>
import { computed } from 'vue'
import { ExternalLink, FileText, Globe } from 'lucide-vue-next'
import { L } from '@/i18n.js'

const props = defineProps({
  citation: { type: Object, default: null },
})

const emit = defineEmits(['open', 'enter', 'leave'])

const cardStyle = computed(() => {
  if (!props.citation) return {}
  return {
    position: 'fixed',
    left: `${props.citation.x}px`,
    top: `${props.citation.y}px`,
    zIndex: 1450,
  }
})
</script>

<template>
  <Teleport to="body">
    <div
      v-if="citation"
      data-slot="ai-citation-card"
      data-shadcn-portal="true"
      :style="cardStyle"
      class="w-80 max-w-[90vw] rounded-lg border border-border bg-popover p-3 text-popover-foreground shadow-lg"
      @mouseenter="emit('enter')"
      @mouseleave="emit('leave')"
    >
      <div class="flex items-start gap-2">
        <FileText v-if="citation.kind === 'doc'" class="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
        <Globe v-else class="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
        <div class="min-w-0 flex-1">
          <div class="line-clamp-2 text-xs font-medium leading-snug text-foreground">
            {{ citation.title }}
          </div>
          <div v-if="citation.meta" class="mt-0.5 truncate text-[11px] text-muted-foreground">
            {{ citation.meta }}
          </div>
        </div>
      </div>

      <p
        v-if="citation.snippet"
        class="mt-2 mb-0 line-clamp-3 text-[11.5px] leading-relaxed text-muted-foreground"
      >
        {{ citation.snippet }}
      </p>

      <div class="mt-2 flex items-center justify-end border-t border-border/70 pt-1.5">
        <button
          type="button"
          class="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11.5px] font-medium text-primary hover:bg-primary/10 border-0 bg-transparent cursor-pointer"
          @click="emit('open', citation)"
        >
          <span>{{ citation.kind === 'doc' ? L('Open document', '定位原文') : L('Open link', '打开网页') }}</span>
          <ExternalLink class="h-3 w-3" />
        </button>
      </div>
    </div>
  </Teleport>
</template>
