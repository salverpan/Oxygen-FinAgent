<script setup>
import { computed, useSlots } from 'vue'
import {
  TooltipContent,
  TooltipPortal,
  TooltipRoot,
  TooltipTrigger,
} from 'reka-ui'
import { cn } from '@/lib/utils'

const props = defineProps({
  title: { type: String, default: '' },
  content: { type: String, default: '' },
  side: { type: String, default: 'top' },
  align: { type: String, default: 'center' },
  sideOffset: { type: Number, default: 6 },
  disabled: { type: Boolean, default: false },
  class: { type: [String, Array, Object], default: undefined },
})

const slots = useSlots()

const tipText = computed(() => props.content || props.title || '')
const hasTip = computed(() => !props.disabled && (Boolean(tipText.value) || Boolean(slots.content)))
</script>

<template>
  <TooltipRoot v-if="hasTip">
    <TooltipTrigger as-child>
      <slot />
    </TooltipTrigger>
    <TooltipPortal>
      <TooltipContent
        data-slot="tooltip-content"
        data-shadcn-portal="true"
        :side="side"
        :align="align"
        :side-offset="sideOffset"
        :collision-padding="8"
        style="z-index: 2200;"
        :class="cn(
          'max-w-72 rounded-md bg-foreground px-2.5 py-1 text-xs font-medium leading-snug text-background shadow-md select-none pointer-events-none',
          props.class,
        )"
      >
        <slot name="content">{{ tipText }}</slot>
      </TooltipContent>
    </TooltipPortal>
  </TooltipRoot>
  <slot v-else />
</template>
