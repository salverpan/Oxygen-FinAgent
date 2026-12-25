<script setup>
import { TabsRoot } from 'reka-ui'
import { cn } from '@/lib/utils'

const props = defineProps({
  modelValue: { type: [String, Number], default: undefined },
  defaultValue: { type: [String, Number], default: undefined },
  class: { type: [String, Array, Object], default: undefined },
})

const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <TabsRoot
    data-slot="tabs"
    :model-value="modelValue !== undefined ? String(modelValue) : undefined"
    :default-value="defaultValue !== undefined ? String(defaultValue) : undefined"
    :class="cn('inline-flex items-center', props.class)"
    @update:model-value="(v) => emit('update:modelValue', v)"
  >
    <slot />
  </TabsRoot>
</template>
