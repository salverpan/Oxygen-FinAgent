<script setup>
import { TabsList as RekaTabsList } from 'reka-ui'
import { cn } from '@/lib/utils'

const props = defineProps({
  class: { type: [String, Array, Object], default: undefined },
})
</script>

<template>
  <RekaTabsList
    data-slot="tabs-list"
    :class="cn(
      'inline-flex h-8 items-center gap-0.5 rounded-lg border border-border bg-muted p-0.5 text-muted-foreground',
      props.class,
    )"
  >
    <slot />
  </RekaTabsList>
</template>
