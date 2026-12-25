<script setup>
import { computed, useSlots } from 'vue'
import { CheckboxIndicator, CheckboxRoot } from 'reka-ui'
import { Check } from 'lucide-vue-next'
import { cn } from '@/lib/utils'

const props = defineProps({
  modelValue: { type: Boolean, default: undefined },
  checked: { type: Boolean, default: undefined },
  disabled: { type: Boolean, default: false },
  class: { type: [String, Array, Object], default: undefined },
})

const emit = defineEmits(['update:modelValue', 'update:checked', 'change'])
const slots = useSlots()

const isChecked = computed(() => {
  if (props.modelValue !== undefined) return Boolean(props.modelValue)
  return Boolean(props.checked)
})

function onUpdate(val) {
  const next = Boolean(val)
  emit('update:modelValue', next)
  emit('update:checked', next)
  emit('change', next)
}
</script>

<template>
  <label
    v-if="slots.default"
    :class="cn(
      'ui-checkbox-label inline-flex items-center gap-2 text-[13px] text-foreground select-none',
      disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer',
      props.class,
    )"
  >
    <CheckboxRoot
      data-slot="checkbox"
      :model-value="isChecked"
      :disabled="disabled"
      class="peer flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border border-input bg-card p-0 shadow-2xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground cursor-pointer disabled:cursor-not-allowed"
      @update:model-value="onUpdate"
    >
      <CheckboxIndicator class="flex items-center justify-center text-current">
        <Check class="h-3 w-3 stroke-[2.5]" />
      </CheckboxIndicator>
    </CheckboxRoot>
    <span><slot /></span>
  </label>

  <CheckboxRoot
    v-else
    data-slot="checkbox"
    :model-value="isChecked"
    :disabled="disabled"
    :class="cn(
      'peer flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border border-input bg-card p-0 shadow-2xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground cursor-pointer disabled:cursor-not-allowed disabled:opacity-50',
      props.class,
    )"
    @update:model-value="onUpdate"
  >
    <CheckboxIndicator class="flex items-center justify-center text-current">
      <Check class="h-3 w-3 stroke-[2.5]" />
    </CheckboxIndicator>
  </CheckboxRoot>
</template>
