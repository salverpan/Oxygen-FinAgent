<script setup>
import { Loader2 } from 'lucide-vue-next'
import { cn } from '@/lib/utils'

const props = defineProps({
  spinning: { type: Boolean, default: true },
  tip: { type: String, default: '' },
  class: { type: [String, Array, Object], default: undefined },
})
</script>

<template>
  <div
    data-slot="spin"
    :class="cn('ui-spin relative flex flex-col min-h-0', props.class)"
  >
    <div
      :class="cn(
        'ui-spin-container flex flex-1 flex-col min-h-0 transition-opacity duration-150',
        spinning ? 'pointer-events-none opacity-55' : '',
      )"
    >
      <slot />
    </div>
    <div
      v-if="spinning"
      class="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-1.5"
    >
      <Loader2 class="h-5 w-5 animate-spin text-primary" />
      <span v-if="tip" class="text-xs text-muted-foreground">{{ tip }}</span>
    </div>
  </div>
</template>
