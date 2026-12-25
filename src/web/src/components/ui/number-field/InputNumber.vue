<script setup>
import { computed, ref, watch } from 'vue'
import { ChevronDown, ChevronUp } from 'lucide-vue-next'
import { cn } from '@/lib/utils'

defineOptions({ inheritAttrs: false })

const props = defineProps({
  modelValue: { type: [Number, String], default: undefined },
  value: { type: [Number, String], default: undefined },
  min: { type: Number, default: -Infinity },
  max: { type: Number, default: Infinity },
  step: { type: Number, default: 1 },
  size: { type: String, default: 'default' },
  placeholder: { type: String, default: '' },
  disabled: { type: Boolean, default: false },
  class: { type: [String, Array, Object], default: undefined },
  style: { type: [String, Array, Object], default: undefined },
})

const emit = defineEmits(['update:modelValue', 'update:value', 'change'])

const currentVal = computed(() => {
  if (props.modelValue !== undefined) return props.modelValue
  if (props.value !== undefined) return props.value
  return null
})

const draft = ref(currentVal.value === null || currentVal.value === undefined ? '' : String(currentVal.value))
const focused = ref(false)

watch(currentVal, (v) => {
  if (!focused.value) {
    draft.value = v === null || v === undefined || v === '' ? '' : String(v)
  }
})

const sizeCls = computed(() => {
  if (props.size === 'small' || props.size === 'sm') return 'h-7 text-xs'
  if (props.size === 'large' || props.size === 'lg') return 'h-10 text-sm'
  return 'h-8 text-[13px]'
})

function clampNum(n) {
  let out = n
  if (Number.isFinite(props.min) && out < props.min) out = props.min
  if (Number.isFinite(props.max) && out > props.max) out = props.max
  const stepStr = String(props.step || 1)
  const decIdx = stepStr.indexOf('.')
  const decimals = decIdx >= 0 ? Math.max(4, stepStr.length - decIdx - 1) : 6
  return Number(out.toFixed(decimals))
}

function commitValue(raw, clampNow = false) {
  const s = String(raw ?? '').trim()
  if (!s) {
    emit('update:modelValue', null)
    emit('update:value', null)
    emit('change', null)
    return
  }
  const parsed = Number(s)
  if (!Number.isFinite(parsed)) return
  const finalNum = clampNow ? clampNum(parsed) : parsed
  if (clampNow) draft.value = String(finalNum)
  emit('update:modelValue', finalNum)
  emit('update:value', finalNum)
  emit('change', finalNum)
}

function onInput(ev) {
  draft.value = ev.target.value
  const s = draft.value.trim()
  if (s === '' || s === '-' || s.endsWith('.')) {
    if (s === '') commitValue('', false)
    return
  }
  const n = Number(s)
  if (Number.isFinite(n)) {
    emit('update:modelValue', n)
    emit('update:value', n)
    emit('change', n)
  }
}

function onBlur() {
  focused.value = false
  const s = String(draft.value ?? '').trim()
  if (!s || s === '-' || !Number.isFinite(Number(s))) {
    if (!s) {
      draft.value = ''
      commitValue('', true)
    } else {
      draft.value = currentVal.value === null || currentVal.value === undefined ? '' : String(currentVal.value)
    }
    return
  }
  commitValue(s, true)
}

function stepBy(dir) {
  if (props.disabled) return
  const base = Number.isFinite(Number(currentVal.value)) && currentVal.value !== '' && currentVal.value !== null
    ? Number(currentVal.value)
    : (Number.isFinite(props.min) ? props.min : 0)
  const stepVal = Number(props.step) || 1
  const next = clampNum(base + dir * stepVal)
  draft.value = String(next)
  emit('update:modelValue', next)
  emit('update:value', next)
  emit('change', next)
}

function onKeydown(ev) {
  if (ev.key === 'ArrowUp') {
    ev.preventDefault()
    stepBy(1)
  } else if (ev.key === 'ArrowDown') {
    ev.preventDefault()
    stepBy(-1)
  } else if (ev.key === 'Enter') {
    commitValue(draft.value, true)
  }
}
</script>

<template>
  <div
    data-slot="input-number"
    :style="props.style"
    :class="cn(
      'ui-input-number group relative inline-flex w-full items-stretch overflow-hidden rounded-md border border-input bg-card text-foreground shadow-2xs transition-colors focus-within:ring-2 focus-within:ring-ring',
      disabled ? 'opacity-50 cursor-not-allowed' : '',
      sizeCls,
      props.class,
    )"
  >
    <input
      v-bind="$attrs"
      type="text"
      inputmode="decimal"
      :value="draft"
      :placeholder="placeholder"
      :disabled="disabled"
      class="w-full min-w-0 flex-1 border-0 bg-transparent px-2.5 text-inherit text-foreground tabular-nums placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed"
      @focus="focused = true"
      @blur="onBlur"
      @input="onInput"
      @keydown="onKeydown"
    />
    <div class="flex w-5 shrink-0 flex-col border-l border-border bg-muted/40">
      <button
        type="button"
        tabindex="-1"
        :disabled="disabled || (Number.isFinite(max) && Number(currentVal) >= max)"
        aria-label="Increment"
        class="flex flex-1 items-center justify-center border-0 border-b border-border bg-transparent p-0 text-muted-foreground hover:bg-accent hover:text-foreground disabled:opacity-40 cursor-pointer"
        @mousedown.prevent="stepBy(1)"
      >
        <ChevronUp class="h-2.5 w-2.5" />
      </button>
      <button
        type="button"
        tabindex="-1"
        :disabled="disabled || (Number.isFinite(min) && currentVal !== null && currentVal !== '' && Number(currentVal) <= min)"
        aria-label="Decrement"
        class="flex flex-1 items-center justify-center border-0 bg-transparent p-0 text-muted-foreground hover:bg-accent hover:text-foreground disabled:opacity-40 cursor-pointer"
        @mousedown.prevent="stepBy(-1)"
      >
        <ChevronDown class="h-2.5 w-2.5" />
      </button>
    </div>
  </div>
</template>
