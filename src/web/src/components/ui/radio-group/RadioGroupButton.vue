<script setup>
import { RadioGroupItem } from 'reka-ui'
import { cn } from '@/lib/utils'

const props = defineProps({
  value: { type: [String, Number], required: true },
  disabled: { type: Boolean, default: false },
  class: { type: [String, Array, Object], default: undefined },
})
</script>

<template>
  <RadioGroupItem
    data-slot="radio-group-item"
    :value="String(value)"
    :disabled="disabled"
    :class="cn(
      'ui-radio-btn inline-flex h-7 items-center justify-center rounded-md border border-transparent bg-transparent px-3 text-xs font-medium text-muted-foreground transition-all hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=checked]:border-border/60 data-[state=checked]:bg-card data-[state=checked]:text-foreground data-[state=checked]:shadow-2xs disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none',
      props.class,
    )"
  >
    <slot />
  </RadioGroupItem>
</template>
