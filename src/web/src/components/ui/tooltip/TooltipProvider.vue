<script setup>
import { TooltipProvider as RekaTooltipProvider } from 'reka-ui'

const props = defineProps({
  delayDuration: { type: Number, default: 240 },
  skipDelayDuration: { type: Number, default: 200 },
  openDelay: { type: Number, default: undefined },
})
</script>

<template>
  <RekaTooltipProvider
    :delay-duration="openDelay !== undefined ? openDelay : delayDuration"
    :skip-delay-duration="skipDelayDuration"
  >
    <slot />
  </RekaTooltipProvider>
</template>
