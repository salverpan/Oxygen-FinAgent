<script setup>
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { CollapsibleContent, CollapsibleRoot, CollapsibleTrigger } from 'reka-ui'
import { BrainCircuit, ChevronRight, Loader2 } from 'lucide-vue-next'
import { cn } from '@/lib/utils'
import { L } from '@/i18n.js'

const props = defineProps({
  steps: { type: Array, default: () => [] },
  text: { type: String, default: '' },
  streaming: { type: Boolean, default: false },
  class: { type: [String, Array, Object], default: undefined },
})

const open = ref(false)
const userToggled = ref(false)
const scrollEl = ref(null)
const nowTick = ref(Date.now())
let timerId = null

const normalizedSteps = computed(() => {
  if (Array.isArray(props.steps) && props.steps.length) {
    return props.steps
  }
  const raw = String(props.text || '').trim()
  if (raw) {
    return [{
      id: 'legacy-think',
      text: raw,
      state: props.streaming ? 'running' : 'done',
      startedAt: 0,
      durationMs: 0,
    }]
  }
  return []
})

const hasAny = computed(() => normalizedSteps.value.length > 0)

const isRunning = computed(() => (
  props.streaming && normalizedSteps.value.some((s) => s.state === 'running')
))

const combinedText = computed(() => (
  normalizedSteps.value
    .map((s) => String(s.text || '').trim())
    .filter(Boolean)
    .join('\n\n---\n\n')
))

const totalMs = computed(() => {
  let sum = 0
  for (const s of normalizedSteps.value) {
    if (s.durationMs > 0) {
      sum += s.durationMs
    } else if (s.state === 'running' && s.startedAt > 0) {
      sum += Math.max(0, nowTick.value - s.startedAt)
    }
  }
  return sum
})

function formatDuration(ms) {
  if (!ms || ms < 100) return ''
  if (ms < 1000) return `${ms}ms`
  return `${(ms / 1000).toFixed(1)}s`
}

const headerLabel = computed(() => {
  const dur = formatDuration(totalMs.value)
  if (isRunning.value) {
    return dur ? L(`Thinking · ${dur}`, `思考中 · ${dur}`) : L('Thinking', '思考中')
  }
  if (dur) {
    return L(`Thought for ${dur}`, `已思考 ${dur}`)
  }
  return L('Reasoning', '思考过程')
})

watch(isRunning, (running, prev) => {
  if (running) {
    if (!timerId) {
      timerId = setInterval(() => {
        nowTick.value = Date.now()
      }, 250)
    }
    if (!userToggled.value) open.value = true
  } else {
    if (timerId) {
      clearInterval(timerId)
      timerId = null
    }
    if (prev && !userToggled.value) {
      open.value = false
    }
  }
}, { immediate: true })

watch(combinedText, () => {
  if (open.value && isRunning.value) {
    nextTick(() => {
      if (scrollEl.value) {
        scrollEl.value.scrollTop = scrollEl.value.scrollHeight
      }
    })
  }
})

onBeforeUnmount(() => {
  if (timerId) clearInterval(timerId)
})

function onToggle(val) {
  userToggled.value = true
  open.value = val
}
</script>

<template>
  <CollapsibleRoot
    v-if="hasAny"
    data-slot="ai-reasoning"
    :open="open"
    :class="cn('mb-2 w-full', props.class)"
    @update:open="onToggle"
  >
    <CollapsibleTrigger as-child>
      <button
        type="button"
        class="group inline-flex max-w-full items-center gap-1.5 rounded-md border border-transparent bg-transparent px-1.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground cursor-pointer select-none"
      >
        <Loader2 v-if="isRunning" class="h-3.5 w-3.5 shrink-0 animate-spin text-primary" />
        <BrainCircuit v-else class="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
        <span class="tabular-nums">{{ headerLabel }}</span>
        <ChevronRight
          v-if="combinedText"
          :class="cn('h-3.5 w-3.5 shrink-0 text-muted-foreground/75 transition-transform duration-150', open ? 'rotate-90' : '')"
        />
      </button>
    </CollapsibleTrigger>

    <CollapsibleContent v-if="combinedText">
      <div
        ref="scrollEl"
        class="mt-1.5 max-h-56 overflow-y-auto rounded-lg border border-border bg-muted/35 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground whitespace-pre-wrap break-words"
      >
        {{ combinedText }}
      </div>
    </CollapsibleContent>
  </CollapsibleRoot>
</template>
