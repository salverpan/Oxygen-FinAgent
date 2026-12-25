<script setup>
import { computed, ref } from 'vue'
import { X } from 'lucide-vue-next'
import { cn } from '@/lib/utils'

defineOptions({ inheritAttrs: false })

const props = defineProps({
  modelValue: { type: [String, Number], default: undefined },
  value: { type: [String, Number], default: undefined },
  type: { type: String, default: 'text' },
  size: { type: String, default: 'default' },
  placeholder: { type: String, default: '' },
  disabled: { type: Boolean, default: false },
  allowClear: { type: Boolean, default: false },
  class: { type: [String, Array, Object], default: undefined },
  style: { type: [String, Array, Object], default: undefined },
})

const emit = defineEmits(['update:modelValue', 'update:value', 'input', 'change', 'keydown', 'pressEnter', 'blur', 'focus'])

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

function updateVal(val, ev) {
  emit('update:modelValue', val)
  emit('update:value', val)
  if (ev) emit('input', ev)
}

function onInput(ev) {
  updateVal(ev.target.value, ev)
}

function onChange(ev) {
  emit('change', ev)
}

function onKeydown(ev) {
  emit('keydown', ev)
  if (ev.key === 'Enter' && !ev.isComposing) {
    emit('pressEnter', ev)
  }
}

function onClear() {
  if (props.disabled) return
  updateVal('', null)
  emit('change', '')
  inputEl.value?.focus()
}

defineExpose({
  focus: () => inputEl.value?.focus(),
  blur: () => inputEl.value?.blur(),
  select: () => inputEl.value?.select(),
  input: inputEl,
})
</script>

<template>
  <div
    v-if="allowClear"
    data-slot="input-wrapper"
    :class="cn('ui-input-wrap relative inline-flex w-full items-center', props.class)"
    :style="props.style"
  >
    <input
      ref="inputEl"
      v-bind="$attrs"
      data-slot="input"
      :type="type"
      :value="currentVal ?? ''"
      :placeholder="placeholder"
      :disabled="disabled"
      :class="cn(
        'ui-input flex w-full rounded-md border border-input bg-card text-foreground shadow-2xs transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 pr-7',
        sizeCls,
      )"
      @input="onInput"
      @change="onChange"
      @keydown="onKeydown"
      @blur="(e) => emit('blur', e)"
      @focus="(e) => emit('focus', e)"
    />
    <button
      v-if="!disabled && currentVal !== '' && currentVal !== null && currentVal !== undefined"
      type="button"
      tabindex="-1"
      aria-label="Clear"
      class="absolute right-2 inline-flex h-4 w-4 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer border-0 bg-transparent p-0"
      @mousedown.prevent
      @click="onClear"
    >
      <X class="h-3 w-3" />
    </button>
  </div>
  <input
    v-else
    ref="inputEl"
    v-bind="$attrs"
    data-slot="input"
    :type="type"
    :value="currentVal ?? ''"
    :placeholder="placeholder"
    :disabled="disabled"
    :style="props.style"
    :class="cn(
      'ui-input flex w-full rounded-md border border-input bg-card text-foreground shadow-2xs transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50',
      sizeCls,
      props.class,
    )"
    @input="onInput"
    @change="onChange"
    @keydown="onKeydown"
    @blur="(e) => emit('blur', e)"
    @focus="(e) => emit('focus', e)"
  />
</template>
