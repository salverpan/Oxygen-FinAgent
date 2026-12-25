<script setup>
import { Comment, Fragment, computed, nextTick, ref, useSlots, watch } from 'vue'
import {
  PopoverContent,
  PopoverPortal,
  PopoverRoot,
  PopoverTrigger,
} from 'reka-ui'
import { Check, ChevronDown, Search, X } from 'lucide-vue-next'
import { cn } from '@/lib/utils'

defineOptions({ inheritAttrs: false })

const props = defineProps({
  modelValue: { type: [String, Number, Boolean], default: undefined },
  value: { type: [String, Number, Boolean], default: undefined },
  options: { type: Array, default: undefined },
  placeholder: { type: String, default: '请选择' },
  size: { type: String, default: 'default' },
  disabled: { type: Boolean, default: false },
  allowClear: { type: Boolean, default: false },
  showSearch: { type: Boolean, default: false },
  bordered: { type: Boolean, default: true },
  class: { type: [String, Array, Object], default: undefined },
  style: { type: [String, Array, Object], default: undefined },
})

const emit = defineEmits(['update:modelValue', 'update:value', 'change'])
const slots = useSlots()

const open = ref(false)
const searchQuery = ref('')
const activeIdx = ref(-1)
const searchInputEl = ref(null)
const listEl = ref(null)

const currentVal = computed(() => {
  if (props.modelValue !== undefined) return props.modelValue
  return props.value
})

function extractVNodeText(nodes) {
  if (nodes === null || nodes === undefined) return ''
  if (typeof nodes === 'string' || typeof nodes === 'number') return String(nodes)
  if (Array.isArray(nodes)) return nodes.map(extractVNodeText).join('')
  if (typeof nodes === 'object') {
    if (nodes.type === Comment) return ''
    if (typeof nodes.children === 'string' || typeof nodes.children === 'number') {
      return String(nodes.children)
    }
    if (Array.isArray(nodes.children)) return extractVNodeText(nodes.children)
    if (nodes.children && typeof nodes.children.default === 'function') {
      return extractVNodeText(nodes.children.default())
    }
  }
  return ''
}

const parsedItems = computed(() => {
  const out = []
  let idx = 0

  if (Array.isArray(props.options) && props.options.length) {
    for (const opt of props.options) {
      if (opt && typeof opt === 'object') {
        const val = 'value' in opt ? opt.value : opt.id
        const lbl = opt.label ?? String(val ?? '')
        out.push({
          uid: `opt-${idx++}`,
          value: val,
          label: String(lbl),
          disabled: Boolean(opt.disabled),
          group: opt.group || '',
        })
      } else {
        out.push({
          uid: `opt-${idx++}`,
          value: opt,
          label: String(opt ?? ''),
          disabled: false,
          group: '',
        })
      }
    }
    return out
  }

  function walk(vnodes, groupLabel = '') {
    if (!Array.isArray(vnodes)) return
    for (const vn of vnodes) {
      if (!vn || vn.type === Comment) continue
      if (vn.type === Fragment && Array.isArray(vn.children)) {
        walk(vn.children, groupLabel)
        continue
      }
      const t = vn.type
      if (t && (t.__isUiSelectOptGroup || t.name === 'UiSelectOptGroup')) {
        const gLabel = (vn.props && vn.props.label) || groupLabel
        const inner = vn.children && typeof vn.children.default === 'function'
          ? vn.children.default()
          : vn.children
        walk(Array.isArray(inner) ? inner : [inner], gLabel)
        continue
      }
      if (t && (t.__isUiSelectOption || t.name === 'UiSelectOption' || t === 'option')) {
        const p = vn.props || {}
        const rawValue = 'value' in p ? p.value : ''
        const isDis = Boolean(p.disabled === '' || p.disabled)
        const childNodes = vn.children && typeof vn.children.default === 'function'
          ? vn.children.default()
          : vn.children
        const text = (p.label ?? extractVNodeText(childNodes)).replace(/\s+/g, ' ').trim()
        out.push({
          uid: `opt-${idx++}`,
          value: rawValue,
          label: text || String(rawValue ?? ''),
          disabled: isDis,
          group: groupLabel,
        })
      }
    }
  }

  const rootNodes = slots.default ? slots.default() : []
  walk(rootNodes, '')
  return out
})

function isSameVal(a, b) {
  if (a === b) return true
  if (a === undefined || a === null || b === undefined || b === null) return false
  return String(a) === String(b) && typeof a === typeof b
}

const selectedItem = computed(() => {
  const cur = currentVal.value
  if (cur === undefined || cur === null) return null
  const exact = parsedItems.value.find((it) => isSameVal(it.value, cur))
  if (exact) return exact
  if (cur === '') return null
  return parsedItems.value.find((it) => String(it.value) === String(cur)) || null
})

const hasSelection = computed(() => {
  if (selectedItem.value) {
    if (props.allowClear && selectedItem.value.value === '') return false
    return true
  }
  return currentVal.value !== undefined && currentVal.value !== null && currentVal.value !== ''
})

const displayLabel = computed(() => {
  if (selectedItem.value) return selectedItem.value.label
  const cur = currentVal.value
  if (cur !== undefined && cur !== null && cur !== '') return String(cur)
  return ''
})

const filteredItems = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return parsedItems.value
  return parsedItems.value.filter((it) => (
    it.label.toLowerCase().includes(q)
    || String(it.value ?? '').toLowerCase().includes(q)
    || (it.group && it.group.toLowerCase().includes(q))
  ))
})

const groupedFiltered = computed(() => {
  const groups = []
  let currentGroup = null
  for (let i = 0; i < filteredItems.value.length; i += 1) {
    const item = filteredItems.value[i]
    const gName = item.group || ''
    if (!currentGroup || currentGroup.label !== gName) {
      currentGroup = { label: gName, items: [] }
      groups.push(currentGroup)
    }
    currentGroup.items.push({ ...item, flatIndex: i })
  }
  return groups
})

const sizeCls = computed(() => {
  if (props.size === 'small' || props.size === 'sm') return 'h-7 px-2.5 text-xs'
  if (props.size === 'large' || props.size === 'lg') return 'h-10 px-3.5 text-sm'
  return 'h-8 px-3 text-[13px]'
})

watch(open, (isOpen) => {
  if (isOpen) {
    searchQuery.value = ''
    const selIdx = filteredItems.value.findIndex((it) => selectedItem.value && it.uid === selectedItem.value.uid)
    activeIdx.value = selIdx >= 0 ? selIdx : 0
    nextTick(() => {
      if (props.showSearch && searchInputEl.value) {
        searchInputEl.value.focus()
      }
      scrollActiveIntoView()
    })
  }
})

watch(searchQuery, () => {
  activeIdx.value = filteredItems.value.length ? 0 : -1
})

function scrollActiveIntoView() {
  if (!listEl.value || activeIdx.value < 0) return
  const activeNode = listEl.value.querySelector(`[data-opt-idx="${activeIdx.value}"]`)
  if (activeNode && typeof activeNode.scrollIntoView === 'function') {
    activeNode.scrollIntoView({ block: 'nearest' })
  }
}

function selectOption(item) {
  if (!item || item.disabled) return
  emit('update:modelValue', item.value)
  emit('update:value', item.value)
  emit('change', item.value)
  open.value = false
}

function clearSelection(ev) {
  ev.stopPropagation()
  ev.preventDefault()
  if (props.disabled) return
  emit('update:modelValue', undefined)
  emit('update:value', undefined)
  emit('change', undefined)
  open.value = false
}

function onKeydown(ev) {
  if (props.disabled) return
  if (!open.value) {
    if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp' || ev.key === 'Enter' || ev.key === ' ') {
      ev.preventDefault()
      open.value = true
    }
    return
  }
  const len = filteredItems.value.length
  if (ev.key === 'ArrowDown') {
    ev.preventDefault()
    if (len > 0) {
      activeIdx.value = (activeIdx.value + 1) % len
      nextTick(scrollActiveIntoView)
    }
  } else if (ev.key === 'ArrowUp') {
    ev.preventDefault()
    if (len > 0) {
      activeIdx.value = (activeIdx.value - 1 + len) % len
      nextTick(scrollActiveIntoView)
    }
  } else if (ev.key === 'Enter') {
    ev.preventDefault()
    if (activeIdx.value >= 0 && activeIdx.value < len) {
      selectOption(filteredItems.value[activeIdx.value])
    }
  } else if (ev.key === 'Escape') {
    ev.preventDefault()
    open.value = false
  }
}
</script>

<template>
  <PopoverRoot v-model:open="open">
    <PopoverTrigger as-child :disabled="disabled">
      <button
        v-bind="$attrs"
        type="button"
        role="combobox"
        data-slot="select-trigger"
        :aria-expanded="open"
        :disabled="disabled"
        :style="props.style"
        :class="cn(
          'ui-select-trigger group inline-flex w-full items-center justify-between gap-1.5 rounded-md text-left font-normal transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer select-none',
          bordered
            ? 'border border-input bg-card text-foreground shadow-2xs hover:bg-accent/40'
            : 'border border-transparent bg-transparent text-foreground hover:bg-accent/60 shadow-none',
          sizeCls,
          props.class,
        )"
        @keydown="onKeydown"
      >
        <span
          :class="cn(
            'min-w-0 flex-1 truncate',
            !displayLabel && !(selectedItem && selectedItem.value === '') ? 'text-muted-foreground' : 'text-foreground',
          )"
        >
          {{ displayLabel || placeholder }}
        </span>
        <span class="inline-flex shrink-0 items-center gap-0.5">
          <span
            v-if="allowClear && hasSelection && !disabled"
            role="button"
            tabindex="-1"
            aria-label="Clear"
            class="inline-flex h-4 w-4 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
            @mousedown.stop.prevent
            @click="clearSelection"
          >
            <X class="h-3 w-3" />
          </span>
          <ChevronDown class="h-3.5 w-3.5 text-muted-foreground opacity-75 transition-transform duration-150 group-data-[state=open]:rotate-180" />
        </span>
      </button>
    </PopoverTrigger>

    <PopoverPortal>
      <PopoverContent
        data-slot="select-content"
        data-shadcn-portal="true"
        align="start"
        :side-offset="4"
        :collision-padding="8"
        style="z-index: 1400; min-width: var(--reka-popover-trigger-width); max-width: min(420px, 92vw);"
        class="overflow-hidden rounded-md border border-border bg-popover text-popover-foreground shadow-lg outline-none"
        @keydown="onKeydown"
      >
        <div v-if="showSearch" class="flex items-center gap-1.5 border-b border-border px-2.5 py-1.5">
          <Search class="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
          <input
            ref="searchInputEl"
            v-model="searchQuery"
            type="text"
            placeholder="搜索选项…"
            class="h-6 w-full border-0 bg-transparent text-xs text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <button
            v-if="searchQuery"
            type="button"
            class="inline-flex h-4 w-4 items-center justify-center rounded text-muted-foreground hover:text-foreground border-0 bg-transparent p-0 cursor-pointer"
            @click="searchQuery = ''"
          >
            <X class="h-3 w-3" />
          </button>
        </div>

        <div ref="listEl" role="listbox" class="max-h-64 overflow-y-auto p-1">
          <div v-if="!filteredItems.length" class="px-2.5 py-4 text-center text-xs text-muted-foreground">
            无匹配选项
          </div>
          <template v-for="(grp, gi) in groupedFiltered" :key="'grp-' + gi">
            <div
              v-if="grp.label"
              class="px-2 py-1.5 text-[11px] font-semibold tracking-wide text-muted-foreground select-none"
            >
              {{ grp.label }}
            </div>
            <div
              v-for="item in grp.items"
              :key="item.uid"
              role="option"
              :data-opt-idx="item.flatIndex"
              :aria-selected="Boolean(selectedItem && selectedItem.uid === item.uid)"
              :class="cn(
                'relative flex w-full cursor-pointer select-none items-center justify-between gap-2 rounded-sm py-1.5 pl-2.5 pr-2 text-[13px] outline-none transition-colors',
                item.disabled ? 'pointer-events-none opacity-45' : '',
                item.flatIndex === activeIdx ? 'bg-accent text-accent-foreground' : 'text-popover-foreground hover:bg-accent/70',
                selectedItem && selectedItem.uid === item.uid ? 'font-medium' : '',
              )"
              @mouseenter="activeIdx = item.flatIndex"
              @mousedown.prevent
              @click="selectOption(item)"
            >
              <span class="truncate">{{ item.label }}</span>
              <Check
                v-if="selectedItem && selectedItem.uid === item.uid"
                class="h-3.5 w-3.5 shrink-0 text-primary"
              />
            </div>
          </template>
        </div>
      </PopoverContent>
    </PopoverPortal>
  </PopoverRoot>
</template>
