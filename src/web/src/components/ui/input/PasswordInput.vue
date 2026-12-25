<script setup>
import { computed, ref } from 'vue'
import { Eye, EyeOff } from 'lucide-vue-next'
import { cn } from '@/lib/utils'

defineOptions({ inheritAttrs: false })

const props = defineProps({
  modelValue: { type: [String, Number], default: undefined },
  value: { type: [String, Number], default: undefined },
  size: { type: String, default: 'default' },
  placeholder: { type: String, default: '' },
  disabled: { type: Boolean, default: false },
  class: { type: [String, Array, Object], default: undefined },
  style: { type: [String, Array, Object], default: undefined },
})

const emit = defineEmits(['update:modelValue', 'update:value', 'input', 'change', 'keydown', 'pressEnter', 'blur', 'focus'])

const revealed = ref(false)
const inputEl = ref(null)

const currentVal = computed(() => {
  if (props.modelValue !== undefined) return props.modelValue
  if (props.value !== undefined) return props.value
  return ''
})

const sizeCls = computed(() => {
  if (props.size === 'small' || props.size === 'sm') return 'h-7 px-2.5 text-xs'
  if (props.size === 'large' || props.size === 'lg') return 'h-10 px-3.5 text-sm'
  return 'h-8 px-3 text-[13px]'
})

function onInput(ev) {
  const val = ev.target.value
  emit('update:modelValue', val)
  emit('update:value', val)
  emit('input', ev)
}

function onKeydown(ev) {
  emit('keydown', ev)
  if (ev.key === 'Enter' && !ev.isComposing) {
    emit('pressEnter', ev)
  }
}

defineExpose({
  focus: () => inputEl.value?.focus(),
  blur: () => inputEl.value?.blur(),
  input: inputEl,
})
</script>

<template>
  <div
    data-slot="input-password"
    :class="cn('ui-input-wrap relative inline-flex w-full items-center', props.class)"
    :style="props.style"
  >
    <input
      ref="inputEl"
      v-bind="$attrs"
      data-slot="input"
      :type="revealed ? 'text' : 'password'"
      :value="currentVal ?? ''"
      :placeholder="placeholder"
      :disabled="disabled"
      autocomplete="off"
      :class="cn(
        'ui-input flex w-full rounded-md border border-input bg-card text-foreground shadow-2xs transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 pr-8',
        sizeCls,
      )"
      @input="onInput"
      @change="(e) => emit('change', e)"
      @keydown="onKeydown"
      @blur="(e) => emit('blur', e)"
      @focus="(e) => emit('focus', e)"
    />
    <button
      type="button"
      tabindex="-1"
      :disabled="disabled"
      :aria-label="revealed ? 'Hide password' : 'Show password'"
      class="absolute right-2 inline-flex h-5 w-5 items-center justify-center rounded text-muted-foreground hover:text-foreground cursor-pointer border-0 bg-transparent p-0"
      @mousedown.prevent
      @click="revealed = !revealed"
    >
      <EyeOff v-if="revealed" class="h-3.5 w-3.5" />
      <Eye v-else class="h-3.5 w-3.5" />
    </button>
  </div>
</template>
