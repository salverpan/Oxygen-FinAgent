<script setup>
import { cn } from '@/lib/utils'

const props = defineProps({
  layout: { type: String, default: 'vertical' },
  class: { type: [String, Array, Object], default: undefined },
})
</script>

<template>
  <form
    data-slot="form"
    :class="cn(
      'ui-form flex flex-col gap-3',
      layout === 'inline' ? 'flex-row flex-wrap items-center' : '',
      props.class,
    )"
    @submit.prevent
  >
    <slot />
  </form>
</template>
