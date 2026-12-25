<script setup>
import { TabsTrigger as RekaTabsTrigger } from 'reka-ui'
import { cn } from '@/lib/utils'

const props = defineProps({
  value: { type: [String, Number], required: true },
  disabled: { type: Boolean, default: false },
  class: { type: [String, Array, Object], default: undefined },
})
</script>

<template>
  <RekaTabsTrigger
    data-slot="tabs-trigger"
    :value="String(value)"
    :disabled="disabled"
    :class="cn(
      'inline-flex h-full items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-transparent bg-transparent px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=active]:border-border/60 data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-2xs disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none',
      props.class,
    )"
  >
    <slot />
  </RekaTabsTrigger>
</template>
