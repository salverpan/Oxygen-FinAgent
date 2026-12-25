<script setup>
import { computed } from 'vue'
import { SwitchRoot, SwitchThumb } from 'reka-ui'
import { cn } from '@/lib/utils'

const props = defineProps({
  modelValue: { type: Boolean, default: undefined },
  checked: { type: Boolean, default: undefined },
  size: { type: String, default: 'default' },
  disabled: { type: Boolean, default: false },
  class: { type: [String, Array, Object], default: undefined },
})

const emit = defineEmits(['update:modelValue', 'update:checked', 'change'])

const isChecked = computed(() => {
  if (props.modelValue !== undefined) return Boolean(props.modelValue)
  return Boolean(props.checked)
})

const isSmall = computed(() => props.size === 'small' || props.size === 'sm')
const isXs = computed(() => props.size === 'xs')

function onUpdate(val) {
  const next = Boolean(val)
  emit('update:modelValue', next)
  emit('update:checked', next)
  emit('change', next)
}
</script>

<template>
  <SwitchRoot
    data-slot="switch"
    :model-value="isChecked"
    :disabled="disabled"
    :class="cn(
      'peer inline-flex shrink-0 cursor-pointer items-center rounded-full border-0 p-[2px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input',
      isXs ? 'h-4 w-7' : (isSmall ? 'h-[18px] w-8' : 'h-5 w-9'),
      props.class,
    )"
    @update:model-value="onUpdate"
  >
    <SwitchThumb
      data-slot="switch-thumb"
      :class="cn(
        'pointer-events-none block rounded-full bg-white shadow-xs ring-0 transition-transform duration-150 data-[state=unchecked]:translate-x-0',
        isXs
          ? 'h-3 w-3 data-[state=checked]:translate-x-3'
          : (isSmall ? 'h-3.5 w-3.5 data-[state=checked]:translate-x-3.5' : 'h-4 w-4 data-[state=checked]:translate-x-4'),
      )"
    />
  </SwitchRoot>
</template>
