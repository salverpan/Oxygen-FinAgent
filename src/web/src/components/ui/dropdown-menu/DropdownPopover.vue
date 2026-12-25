<script setup>
import { computed, ref } from 'vue'
import { PopoverContent, PopoverPortal, PopoverRoot, PopoverTrigger } from 'reka-ui'
import { cn } from '@/lib/utils'

const props = defineProps({
  trigger: { type: [Array, String], default: () => ['click'] },
  placement: { type: String, default: 'bottomLeft' },
  class: { type: [String, Array, Object], default: undefined },
})

const open = ref(false)
let hoverTimer = null
let hoverOpenedAt = 0

const supportsHover = computed(() => {
  const list = Array.isArray(props.trigger) ? props.trigger : [props.trigger]
  return list.includes('hover')
})

const align = computed(() => {
  if (props.placement.toLowerCase().includes('right')) return 'end'
  if (props.placement.toLowerCase().includes('center')) return 'center'
  return 'start'
})

const side = computed(() => {
  if (props.placement.toLowerCase().startsWith('top')) return 'top'
  return 'bottom'
})

function onEnter() {
  if (!supportsHover.value) return
  if (hoverTimer) clearTimeout(hoverTimer)
  if (!open.value) {
    hoverOpenedAt = Date.now()
    open.value = true
  }
}

function onLeave() {
  if (!supportsHover.value) return
  if (hoverTimer) clearTimeout(hoverTimer)
  hoverTimer = setTimeout(() => {
    open.value = false
  }, 180)
}

function onTriggerClickCapture(ev) {
  if (supportsHover.value && open.value && Date.now() - hoverOpenedAt < 450) {
    // Prevent immediate click right after hover-open from toggling the menu shut
    ev.stopPropagation()
    ev.preventDefault()
    hoverOpenedAt = 0
  }
}
</script>

<template>
  <PopoverRoot v-model:open="open">
    <PopoverTrigger
      as-child
      @mouseenter="onEnter"
      @mouseleave="onLeave"
      @click.capture="onTriggerClickCapture"
    >
      <slot />
    </PopoverTrigger>
    <PopoverPortal>
      <PopoverContent
        data-slot="dropdown-menu-content"
        data-shadcn-portal="true"
        :side="side"
        :align="align"
        :side-offset="6"
        :collision-padding="8"
        style="z-index: 1400;"
        :class="cn(
          'rounded-lg border border-border bg-popover text-popover-foreground shadow-lg outline-none',
          props.class,
        )"
        @mouseenter="onEnter"
        @mouseleave="onLeave"
      >
        <slot name="overlay" />
        <slot name="content" />
      </PopoverContent>
    </PopoverPortal>
  </PopoverRoot>
</template>
