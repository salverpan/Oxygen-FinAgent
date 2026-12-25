<script setup>
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { cn } from '@/lib/utils'

defineOptions({ inheritAttrs: false })

const props = defineProps({
  modelValue: { type: [String, Number], default: undefined },
  value: { type: [String, Number], default: undefined },
  rows: { type: [Number, String], default: 3 },
  autoSize: { type: [Boolean, Object], default: false },
  size: { type: String, default: 'default' },
  placeholder: { type: String, default: '' },
  disabled: { type: Boolean, default: false },
  class: { type: [String, Array, Object], default: undefined },
  style: { type: [String, Array, Object], default: undefined },
})

const emit = defineEmits(['update:modelValue', 'update:value', 'input', 'change', 'keydown', 'blur', 'focus'])

const elRef = ref(null)

const currentVal = computed(() => {
  if (props.modelValue !== undefined) return props.modelValue
  if (props.value !== undefined) return props.value
  return ''
})

const minRows = computed(() => {
  if (typeof props.autoSize === 'object' && props.autoSize?.minRows) {
    return Number(props.autoSize.minRows) || 2
  }
  return Number(props.rows) || 3
})

const maxRows = computed(() => {
  if (typeof props.autoSize === 'object' && props.autoSize?.maxRows) {
    return Number(props.autoSize.maxRows) || 0
  }
  return 0
})

function syncAutoHeight() {
  if (!props.autoSize || !elRef.value) return
  const el = elRef.value
  const cs = typeof window !== 'undefined' ? window.getComputedStyle(el) : null
  const lineH = (cs && parseFloat(cs.lineHeight)) || 20
  const padV = cs ? (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0) : 14
  const borderV = cs ? (parseFloat(cs.borderTopWidth) || 0) + (parseFloat(cs.borderBottomWidth) || 0) : 2

  el.style.height = 'auto'
  const minH = minRows.value * lineH + padV + borderV
  const maxH = maxRows.value > 0 ? maxRows.value * lineH + padV + borderV : Infinity
  const target = Math.max(minH, Math.min(el.scrollHeight + borderV, maxH))
  el.style.height = `${Math.ceil(target)}px`
  el.style.overflowY = el.scrollHeight + borderV > maxH ? 'auto' : 'hidden'
}

watch([currentVal, () => props.autoSize], () => {
  nextTick(syncAutoHeight)
})

onMounted(() => {
  if (props.autoSize) nextTick(syncAutoHeight)
})

function onInput(ev) {
  const val = ev.target.value
  emit('update:modelValue', val)
  emit('update:value', val)
  emit('input', ev)
  if (props.autoSize) syncAutoHeight()
}

defineExpose({
  focus: () => elRef.value?.focus(),
  blur: () => elRef.value?.blur(),
  textarea: elRef,
})
</script>

<template>
  <textarea
    ref="elRef"
    v-bind="$attrs"
    data-slot="textarea"
    :rows="minRows"
    :value="currentVal ?? ''"
    :placeholder="placeholder"
    :disabled="disabled"
    :style="props.style"
    :class="cn(
      'ui-textarea flex w-full rounded-md border border-input bg-card px-3 py-2 text-[13px] leading-relaxed text-foreground shadow-2xs transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50',
      size === 'small' || size === 'sm' ? 'px-2.5 py-1.5 text-xs' : '',
      autoSize ? 'resize-none' : 'resize-y',
      props.class,
    )"
    @input="onInput"
    @change="(e) => emit('change', e)"
    @keydown="(e) => emit('keydown', e)"
    @blur="(e) => emit('blur', e)"
    @focus="(e) => emit('focus', e)"
  />
</template>
