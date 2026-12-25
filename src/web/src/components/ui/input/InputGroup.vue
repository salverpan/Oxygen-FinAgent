<script setup>
import { cn } from '@/lib/utils'

const props = defineProps({
  compact: { type: Boolean, default: false },
  class: { type: [String, Array, Object], default: undefined },
})
</script>

<template>
  <div
    data-slot="input-group"
    :class="cn(
      'ui-input-group flex w-full items-stretch',
      compact ? '[&>*:first-child]:rounded-r-none [&>*:last-child]:rounded-l-none [&>*:not(:first-child):not(:last-child)]:rounded-none [&>*:not(:first-child)]:-ml-px' : 'gap-2',
      props.class,
    )"
  >
    <slot />
  </div>
</template>
