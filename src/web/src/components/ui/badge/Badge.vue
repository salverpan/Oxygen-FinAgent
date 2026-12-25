<script setup>
import { computed } from 'vue'
import { X } from 'lucide-vue-next'
import { cn } from '@/lib/utils'
import { badgeVariants } from './index.js'

const props = defineProps({
  variant: { type: String, default: undefined },
  color: { type: String, default: undefined },
  closable: { type: Boolean, default: false },
  class: { type: [String, Array, Object], default: undefined },
})

const emit = defineEmits(['close'])

const COLOR_MAP = {
  blue: 'border-blue-500/25 bg-blue-500/10 text-blue-600 dark:text-blue-400',
  geekblue: 'border-indigo-500/25 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400',
  cyan: 'border-cyan-500/25 bg-cyan-500/10 text-cyan-700 dark:text-cyan-400',
  green: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
  success: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
  orange: 'border-amber-500/30 bg-amber-500/12 text-amber-700 dark:text-amber-400',
  gold: 'border-amber-500/30 bg-amber-500/12 text-amber-700 dark:text-amber-400',
  warning: 'border-amber-500/30 bg-amber-500/12 text-amber-700 dark:text-amber-400',
  red: 'border-red-500/25 bg-red-500/10 text-red-600 dark:text-red-400',
  error: 'border-red-500/25 bg-red-500/10 text-red-600 dark:text-red-400',
  purple: 'border-purple-500/25 bg-purple-500/10 text-purple-600 dark:text-purple-400',
  magenta: 'border-pink-500/25 bg-pink-500/10 text-pink-600 dark:text-pink-400',
  default: '',
}

const colorCls = computed(() => {
  if (!props.color || props.color === 'default') return ''
  return COLOR_MAP[props.color] || ''
})

const customStyle = computed(() => {
  if (props.color && !COLOR_MAP[props.color] && props.color !== 'default' && (props.color.startsWith('#') || props.color.startsWith('rgb'))) {
    return {
      borderColor: props.color,
      color: props.color,
    }
  }
  return undefined
})

function onClose(ev) {
  ev.stopPropagation()
  emit('close', ev)
}
</script>

<template>
  <span
    data-slot="badge"
    :style="customStyle"
    :class="cn(badgeVariants({ variant: props.variant || 'secondary' }), colorCls, props.class)"
  >
    <slot />
    <button
      v-if="closable"
      type="button"
      aria-label="Remove"
      class="ml-0.5 inline-flex h-3.5 w-3.5 items-center justify-center rounded-sm opacity-70 hover:bg-foreground/10 hover:opacity-100 border-0 bg-transparent p-0 text-inherit cursor-pointer"
      @click="onClose"
    >
      <X class="h-2.5 w-2.5" />
    </button>
  </span>
</template>
