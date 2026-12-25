<script setup>
import { computed } from 'vue'
import { RadioGroupRoot } from 'reka-ui'
import { cn } from '@/lib/utils'

const props = defineProps({
  modelValue: { type: [String, Number], default: undefined },
  value: { type: [String, Number], default: undefined },
  disabled: { type: Boolean, default: false },
  class: { type: [String, Array, Object], default: undefined },
})

const emit = defineEmits(['update:modelValue', 'update:value', 'change'])

const currentVal = computed(() => {
  if (props.modelValue !== undefined) return String(props.modelValue)
  if (props.value !== undefined) return String(props.value)
  return ''
})

function onUpdate(val) {
  emit('update:modelValue', val)
  emit('update:value', val)
  emit('change', val)
}
</script>

<template>
  <RadioGroupRoot
    data-slot="radio-group"
    :model-value="currentVal"
    :disabled="disabled"
    :class="cn('ui-radio-group inline-flex flex-wrap items-center gap-1 rounded-lg border border-border bg-muted p-1', props.class)"
    @update:model-value="onUpdate"
  >
    <slot />
  </RadioGroupRoot>
</template>
