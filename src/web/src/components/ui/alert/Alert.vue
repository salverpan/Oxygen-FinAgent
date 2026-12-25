<script setup>
import { computed, useSlots } from 'vue'
import { AlertCircle, AlertTriangle, CheckCircle2, Info } from 'lucide-vue-next'
import { cn } from '@/lib/utils'

const props = defineProps({
  variant: { type: String, default: undefined },
  type: { type: String, default: 'info' },
  message: { type: String, default: '' },
  description: { type: String, default: '' },
  showIcon: { type: Boolean, default: false },
  class: { type: [String, Array, Object], default: undefined },
})

const slots = useSlots()

const resolvedTone = computed(() => {
  const t = props.variant || props.type || 'default'
  if (t === 'destructive' || t === 'error') return 'error'
  if (t === 'warning') return 'warning'
  if (t === 'success') return 'success'
  if (t === 'info') return 'info'
  return 'default'
})

const toneCls = computed(() => {
  switch (resolvedTone.value) {
    case 'error':
      return 'border-destructive/30 bg-destructive/8 text-destructive'
    case 'warning':
      return 'border-amber-500/30 bg-amber-500/10 text-foreground'
    case 'success':
      return 'border-emerald-500/30 bg-emerald-500/10 text-foreground'
    case 'info':
      return 'border-primary/25 bg-primary/8 text-foreground'
    default:
      return 'border-border bg-card text-foreground'
  }
})

const hasAction = computed(() => Boolean(slots.action))
</script>

<template>
  <div
    role="alert"
    data-slot="alert"
    :class="cn(
      'ui-alert relative flex w-full items-center gap-2.5 rounded-lg border px-3 py-2 text-[13px]',
      toneCls,
      props.class,
    )"
  >
    <div v-if="showIcon || slots.icon" class="flex shrink-0 items-center">
      <slot name="icon">
        <AlertCircle v-if="resolvedTone === 'error'" class="h-4 w-4 text-destructive" />
        <AlertTriangle v-else-if="resolvedTone === 'warning'" class="h-4 w-4 text-amber-500" />
        <CheckCircle2 v-else-if="resolvedTone === 'success'" class="h-4 w-4 text-emerald-500" />
        <Info v-else class="h-4 w-4 text-primary" />
      </slot>
    </div>

    <div class="min-w-0 flex-1">
      <div v-if="slots.message || message" class="leading-snug">
        <slot name="message">{{ message }}</slot>
      </div>
      <div v-if="slots.description || description" class="mt-0.5 text-xs text-muted-foreground">
        <slot name="description">{{ description }}</slot>
      </div>
      <slot />
    </div>

    <div v-if="hasAction" class="flex shrink-0 items-center gap-1.5">
      <slot name="action" />
    </div>
  </div>
</template>
