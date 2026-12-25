<script setup>
import { computed } from 'vue'
import { ProgressIndicator, ProgressRoot } from 'reka-ui'
import { cn } from '@/lib/utils'

const props = defineProps({
  modelValue: { type: Number, default: undefined },
  percent: { type: Number, default: 0 },
  status: { type: String, default: 'normal' },
  size: { type: String, default: 'default' },
  showInfo: { type: Boolean, default: true },
  class: { type: [String, Array, Object], default: undefined },
})

const pct = computed(() => {
  const raw = props.modelValue !== undefined ? props.modelValue : props.percent
  const n = Number(raw) || 0
  return Math.max(0, Math.min(100, Math.round(n)))
})

const barColorCls = computed(() => {
  if (props.status === 'exception') return 'bg-destructive'
  if (props.status === 'success' || pct.value >= 100) return 'bg-emerald-500'
  return 'bg-primary'
})
</script>

<template>
  <div
    data-slot="progress-wrapper"
    :class="cn('ui-progress flex w-full items-center gap-2', props.class)"
  >
    <ProgressRoot
      data-slot="progress"
      :model-value="pct"
      :max="100"
      :class="cn(
        'relative flex-1 overflow-hidden rounded-full bg-muted',
        size === 'small' || size === 'sm' ? 'h-1.5' : 'h-2',
      )"
    >
      <ProgressIndicator
        data-slot="progress-indicator"
        :class="cn('h-full w-full flex-1 transition-transform duration-200 ease-out', barColorCls)"
        :style="`transform: translateX(-${100 - pct}%);`"
      />
    </ProgressRoot>
    <span
      v-if="showInfo"
      class="shrink-0 text-xs tabular-nums text-muted-foreground"
    >
      {{ pct }}%
    </span>
  </div>
</template>
