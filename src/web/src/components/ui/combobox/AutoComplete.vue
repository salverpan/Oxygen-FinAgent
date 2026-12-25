<script setup>
import { computed, ref } from 'vue'
import {
  PopoverAnchor,
  PopoverContent,
  PopoverPortal,
  PopoverRoot,
} from 'reka-ui'
import { cn } from '@/lib/utils'

defineOptions({ inheritAttrs: false })

const props = defineProps({
  modelValue: { type: [String, Number], default: undefined },
  value: { type: [String, Number], default: undefined },
  options: { type: Array, default: () => [] },
  placeholder: { type: String, default: '' },
  size: { type: String, default: 'default' },
  disabled: { type: Boolean, default: false },
  class: { type: [String, Array, Object], default: undefined },
  style: { type: [String, Array, Object], default: undefined },
})

const emit = defineEmits(['update:modelValue', 'update:value', 'change', 'select'])

const open = ref(false)
const activeIdx = ref(-1)
const inputEl = ref(null)

const currentVal = computed(() => {
  if (props.modelValue !== undefined) return String(props.modelValue ?? '')
  if (props.value !== undefined) return String(props.value ?? '')
  return ''
})

const normalizedOptions = computed(() => {
  return (props.options || []).map((o) => {
    if (o && typeof o === 'object') {
      const val = String(o.value ?? o.label ?? '')
      return { value: val, label: String(o.label ?? val) }
    }
    const val = String(o ?? '')
    return { value: val, label: val }
  }).filter((o) => o.value !== '')
})

const filteredOptions = computed(() => {
  const q = currentVal.value.trim().toLowerCase()
  if (!q) return normalizedOptions.value
  return normalizedOptions.value.filter((o) => (
    o.label.toLowerCase().includes(q) || o.value.toLowerCase().includes(q)
  ))
})

const sizeCls = computed(() => {
  if (props.size === 'small' || props.size === 'sm') return 'h-7 px-2.5 text-xs'
  if (props.size === 'large' || props.size === 'lg') return 'h-10 px-3.5 text-sm'
  return 'h-8 px-3 text-[13px]'
})

function setVal(val) {
  emit('update:modelValue', val)
  emit('update:value', val)
  emit('change', val)
}

function onInput(ev) {
  setVal(ev.target.value)
  if (filteredOptions.value.length) {
    open.value = true
    activeIdx.value = 0
  }
}

function onFocus() {
  if (!props.disabled && filteredOptions.value.length) {
    open.value = true
  }
}

function pickOption(opt) {
  setVal(opt.value)
  emit('select', opt.value)
  open.value = false
}

function onKeydown(ev) {
  const len = filteredOptions.value.length
  if (ev.key === 'ArrowDown') {
    if (!open.value && len > 0) {
      open.value = true
      activeIdx.value = 0
      ev.preventDefault()
      return
    }
    if (len > 0) {
      ev.preventDefault()
      activeIdx.value = (activeIdx.value + 1) % len
    }
  } else if (ev.key === 'ArrowUp' && open.value && len > 0) {
    ev.preventDefault()
    activeIdx.value = (activeIdx.value - 1 + len) % len
  } else if (ev.key === 'Enter' && open.value && activeIdx.value >= 0 && activeIdx.value < len) {
    ev.preventDefault()
    pickOption(filteredOptions.value[activeIdx.value])
  } else if (ev.key === 'Escape' && open.value) {
    ev.preventDefault()
    open.value = false
  }
}
</script>

<template>
  <PopoverRoot v-model:open="open">
    <PopoverAnchor as-child>
      <input
        ref="inputEl"
        v-bind="$attrs"
        type="text"
        data-slot="autocomplete-input"
        :value="currentVal"
        :placeholder="placeholder"
        :disabled="disabled"
        :style="props.style"
        autocomplete="off"
        :class="cn(
          'ui-input flex w-full rounded-md border border-input bg-card text-foreground shadow-2xs transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50',
          sizeCls,
          props.class,
        )"
        @input="onInput"
        @focus="onFocus"
        @keydown="onKeydown"
      />
    </PopoverAnchor>

    <PopoverPortal>
      <PopoverContent
        v-if="filteredOptions.length > 0"
        data-slot="combobox-content"
        data-shadcn-portal="true"
        align="start"
        :side-offset="4"
        :collision-padding="8"
        style="z-index: 1400; width: var(--reka-popover-trigger-width, var(--reka-popper-anchor-width, 200px));"
        class="max-h-56 overflow-y-auto rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-lg outline-none"
        @open-auto-focus.prevent
      >
        <div
          v-for="(opt, idx) in filteredOptions"
          :key="opt.value"
          role="option"
          :class="cn(
            'flex w-full cursor-pointer select-none items-center rounded-sm px-2.5 py-1.5 text-[13px] transition-colors',
            idx === activeIdx ? 'bg-accent text-accent-foreground' : 'text-popover-foreground hover:bg-accent/70',
          )"
          @mouseenter="activeIdx = idx"
          @mousedown.prevent="pickOption(opt)"
        >
          <span class="truncate">{{ opt.label }}</span>
        </div>
      </PopoverContent>
    </PopoverPortal>
  </PopoverRoot>
</template>
