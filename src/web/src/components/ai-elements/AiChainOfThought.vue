<script setup>
import { computed, reactive, ref, watch } from 'vue'
import { CollapsibleContent, CollapsibleRoot, CollapsibleTrigger } from 'reka-ui'
import {
  AlertCircle,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  FileText,
  Globe,
  Loader2,
  Newspaper,
  Plug,
  Search,
  Terminal,
  Wrench,
} from 'lucide-vue-next'
import { cn } from '@/lib/utils'
import { L } from '@/i18n.js'

const props = defineProps({
  tools: { type: Array, default: () => [] },
  streaming: { type: Boolean, default: false },
  toolLabel: { type: Function, required: true },
  toolMeta: { type: Function, required: true },
  class: { type: [String, Array, Object], default: undefined },
})

const open = ref(false)
const userToggled = ref(false)
const expandedSteps = reactive({})

const actionTools = computed(() => (
  (props.tools || []).filter((t) => t && t.kind !== 'think')
))

const runningTools = computed(() => (
  actionTools.value.filter((t) => t.state === 'running')
))

const isRunning = computed(() => props.streaming && runningTools.value.length > 0)

const errorCount = computed(() => (
  actionTools.value.filter((t) => t.status === 'error' || (t.exit != null && t.exit !== 0)).length
))

const totalDurationMs = computed(() => (
  actionTools.value.reduce((acc, t) => acc + (Number(t.durationMs) || 0), 0)
))

function formatDur(ms) {
  const n = Number(ms) || 0
  if (n <= 0) return ''
  if (n < 1000) return `${n}ms`
  return `${(n / 1000).toFixed(1)}s`
}

const summaryText = computed(() => {
  const total = actionTools.value.length
  if (!total) return ''
  if (isRunning.value) {
    const active = runningTools.value[runningTools.value.length - 1]
    const lbl = active ? props.toolLabel(active) : ''
    const doneCount = total - runningTools.value.length
    return lbl
      ? `${lbl} (${doneCount + 1}/${total})`
      : L(`Running ${doneCount + 1}/${total}`, `执行中 ${doneCount + 1}/${total}`)
  }
  const dur = formatDur(totalDurationMs.value)
  const errPart = errorCount.value > 0
    ? L(` · ${errorCount.value} failed`, ` · ${errorCount.value} 项异常`)
    : ''
  const durPart = dur ? ` · ${dur}` : ''
  return L(`${total} steps`, `已执行 ${total} 步`) + errPart + durPart
})

watch(isRunning, (running, prev) => {
  if (running) {
    if (!userToggled.value) open.value = true
  } else if (prev && !userToggled.value) {
    open.value = false
  }
}, { immediate: true })

function onToggle(val) {
  userToggled.value = true
  open.value = val
}

function stepKey(t, idx) {
  return t.callId || `step-${idx}`
}

function hasDetails(t) {
  const hasInput = t.input && typeof t.input === 'object' && Object.keys(t.input).length > 0
  const hasOut = Boolean(t.outputPreview && String(t.outputPreview).trim())
  return hasInput || hasOut
}

function toggleStep(t, idx) {
  if (!hasDetails(t)) return
  const k = stepKey(t, idx)
  expandedSteps[k] = !expandedSteps[k]
}

function formatInput(inp) {
  if (!inp || typeof inp !== 'object') return ''
  try {
    return JSON.stringify(inp, null, 2)
  } catch (_e) {
    return String(inp)
  }
}

function isStepError(t) {
  return t.state !== 'running' && (t.status === 'error' || (t.exit != null && t.exit !== 0))
}

function stepIcon(kind) {
  switch (kind) {
    case 'read': return FileText
    case 'web_search':
    case 'web_fetch':
    case 'browser': return Globe
    case 'shell': return Terminal
    case 'news': return Newspaper
    case 'api': return Plug
    case 'market':
    case 'visual': return BarChart3
    case 'search': return Search
    default: return Wrench
  }
}
</script>

<template>
  <CollapsibleRoot
    v-if="actionTools.length"
    data-slot="ai-chain-of-thought"
    :open="open"
    :class="cn('mb-2.5 w-full', props.class)"
    @update:open="onToggle"
  >
    <CollapsibleTrigger as-child>
      <button
        type="button"
        class="group inline-flex max-w-full items-center gap-1.5 rounded-md border border-border/80 bg-card px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent/60 hover:text-foreground cursor-pointer select-none"
      >
        <Loader2 v-if="isRunning" class="h-3.5 w-3.5 shrink-0 animate-spin text-primary" />
        <AlertCircle v-else-if="errorCount > 0" class="h-3.5 w-3.5 shrink-0 text-amber-500" />
        <CheckCircle2 v-else class="h-3.5 w-3.5 shrink-0 text-emerald-500" />
        <span class="min-w-0 truncate tabular-nums">{{ summaryText }}</span>
        <ChevronRight
          :class="cn('h-3.5 w-3.5 shrink-0 text-muted-foreground/75 transition-transform duration-150', open ? 'rotate-90' : '')"
        />
      </button>
    </CollapsibleTrigger>

    <CollapsibleContent>
      <div class="mt-2 flex flex-col rounded-lg border border-border bg-card/70 py-1.5">
        <div
          v-for="(t, idx) in actionTools"
          :key="stepKey(t, idx)"
          class="relative flex flex-col"
        >
          <div
            :class="cn(
              'flex items-center gap-2 px-3 py-1.5 text-xs transition-colors',
              hasDetails(t) ? 'cursor-pointer hover:bg-accent/50' : '',
            )"
            @click="toggleStep(t, idx)"
          >
            <span class="relative flex h-4 w-4 shrink-0 items-center justify-center">
              <Loader2 v-if="t.state === 'running'" class="h-3.5 w-3.5 animate-spin text-primary" />
              <AlertCircle v-else-if="isStepError(t)" class="h-3.5 w-3.5 text-destructive" />
              <component :is="stepIcon(t.kind)" v-else class="h-3.5 w-3.5 text-muted-foreground" />
            </span>

            <span
              class="min-w-0 flex-1 truncate text-foreground/90"
              :title="toolLabel(t)"
            >
              {{ toolLabel(t) }}
            </span>

            <span
              v-if="toolMeta(t)"
              :class="cn(
                'shrink-0 text-[11px] tabular-nums',
                isStepError(t) ? 'text-destructive' : 'text-muted-foreground',
              )"
            >
              {{ toolMeta(t) }}
            </span>

            <span
              v-if="t.durationMs > 0"
              class="shrink-0 text-[11px] tabular-nums text-muted-foreground/75"
            >
              {{ formatDur(t.durationMs) }}
            </span>

            <ChevronRight
              v-if="hasDetails(t)"
              :class="cn(
                'h-3 w-3 shrink-0 text-muted-foreground/70 transition-transform duration-150',
                expandedSteps[stepKey(t, idx)] ? 'rotate-90' : '',
              )"
            />
          </div>

          <div
            v-if="hasDetails(t) && expandedSteps[stepKey(t, idx)]"
            class="mx-3 mb-2 mt-0.5 flex flex-col gap-1.5 rounded-md border border-border/80 bg-muted/40 p-2.5 text-[11.5px]"
          >
            <div v-if="t.input && Object.keys(t.input).length" class="flex flex-col gap-1">
              <span class="font-medium text-muted-foreground">{{ L('Input', '入参') }}</span>
              <pre class="m-0 max-h-32 overflow-auto rounded bg-background/80 p-2 font-mono text-[11px] leading-snug text-foreground/90 whitespace-pre-wrap break-all">{{ formatInput(t.input) }}</pre>
            </div>
            <div v-if="t.outputPreview" class="flex flex-col gap-1">
              <span class="font-medium text-muted-foreground">{{ L('Output', '返回摘要') }}</span>
              <pre class="m-0 max-h-40 overflow-auto rounded bg-background/80 p-2 font-mono text-[11px] leading-snug text-foreground/85 whitespace-pre-wrap break-words">{{ t.outputPreview }}</pre>
            </div>
          </div>
        </div>
      </div>
    </CollapsibleContent>
  </CollapsibleRoot>
</template>
