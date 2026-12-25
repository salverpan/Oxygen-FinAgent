<script setup>
import { Separator as RekaSeparator } from 'reka-ui'
import { cn } from '@/lib/utils'

const props = defineProps({
  orientation: { type: String, default: 'horizontal' },
  decorative: { type: Boolean, default: true },
  class: { type: [String, Array, Object], default: undefined },
})
</script>

<template>
  <RekaSeparator
    data-slot="separator"
    :orientation="orientation"
    :decorative="decorative"
    :class="cn(
      'shrink-0 bg-border',
      orientation === 'vertical' ? 'h-4 w-px' : 'h-px w-full',
      props.class,
    )"
  />
</template>
