<script setup>
import { computed, ref, watch } from 'vue'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { cn } from '@/lib/utils'

const props = defineProps({
  columns: { type: Array, default: () => [] },
  dataSource: { type: Array, default: () => [] },
  rowKey: { type: [String, Function], default: 'id' },
  size: { type: String, default: 'middle' },
  scroll: { type: Object, default: () => ({}) },
  pagination: { type: [Object, Boolean], default: () => ({ pageSize: 30 }) },
  customRow: { type: Function, default: null },
  emptyText: { type: String, default: '暂无数据' },
  class: { type: [String, Array, Object], default: undefined },
})

const page = ref(1)

const pageSize = computed(() => {
  if (props.pagination === false) return Infinity
  return Number(props.pagination?.pageSize) || 30
})

const totalRows = computed(() => (props.dataSource || []).length)

const totalPages = computed(() => {
  if (!Number.isFinite(pageSize.value) || totalRows.value === 0) return 1
  return Math.max(1, Math.ceil(totalRows.value / pageSize.value))
})

watch([totalPages, () => props.dataSource], () => {
  if (page.value > totalPages.value) {
    page.value = totalPages.value
  }
})

const pagedRows = computed(() => {
  const rows = props.dataSource || []
  if (!Number.isFinite(pageSize.value)) return rows
  const start = (page.value - 1) * pageSize.value
  return rows.slice(start, start + pageSize.value)
})

const visiblePages = computed(() => {
  const total = totalPages.value
  const cur = page.value
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1)
  }
  const pages = [1]
  const start = Math.max(2, cur - 1)
  const end = Math.min(total - 1, cur + 1)
  if (start > 2) pages.push('...')
  for (let p = start; p <= end; p += 1) pages.push(p)
  if (end < total - 1) pages.push('...')
  pages.push(total)
  return pages
})

function getRowKey(record, idx) {
  if (typeof props.rowKey === 'function') return props.rowKey(record, idx)
  if (record && props.rowKey && record[props.rowKey] !== undefined) return record[props.rowKey]
  return idx
}

function getRowBindings(record, idx) {
  if (typeof props.customRow !== 'function') return {}
  return props.customRow(record, idx) || {}
}

function getCellVal(record, col) {
  if (!record || !col) return ''
  const field = col.dataIndex || col.key
  if (!field) return ''
  return record[field] ?? ''
}

function colStyle(col, isHeader = false) {
  const st = {}
  if (col.width) {
    const w = typeof col.width === 'number' ? `${col.width}px` : String(col.width)
    st.width = w
    st.minWidth = w
    if (col.ellipsis) st.maxWidth = w
  }
  if (col.fixed === 'left') {
    st.position = 'sticky'
    st.left = '0px'
    st.zIndex = isHeader ? 4 : 2
  } else if (col.fixed === 'right') {
    st.position = 'sticky'
    st.right = '0px'
    st.zIndex = isHeader ? 4 : 2
  }
  return st
}

const scrollWrapStyle = computed(() => {
  const st = {}
  if (props.scroll?.y) {
    st.maxHeight = typeof props.scroll.y === 'number' ? `${props.scroll.y}px` : String(props.scroll.y)
  }
  return st
})

const tableStyle = computed(() => {
  const st = {}
  if (props.scroll?.x) {
    st.minWidth = typeof props.scroll.x === 'number' ? `${props.scroll.x}px` : String(props.scroll.x)
  }
  return st
})
</script>

<template>
  <div
    data-slot="table-wrapper"
    :class="cn('ui-table-wrapper flex h-full min-h-0 w-full flex-col', props.class)"
  >
    <div
      class="ui-table-scroll relative flex-1 min-h-0 w-full overflow-auto"
      :style="scrollWrapStyle"
    >
      <table
        data-slot="table"
        class="ui-table w-full caption-bottom border-collapse text-[13px]"
        :style="tableStyle"
      >
        <thead
          data-slot="table-header"
          class="ui-table-header sticky top-0 z-[3] bg-muted/95 backdrop-blur-xs"
        >
          <tr class="border-b border-border">
            <th
              v-for="col in columns"
              :key="col.key || col.dataIndex"
              :style="colStyle(col, true)"
              :class="cn(
                'h-9 px-3 text-left align-middle text-xs font-medium text-muted-foreground select-none whitespace-nowrap',
                col.fixed ? 'bg-muted' : '',
              )"
            >
              {{ col.title }}
            </th>
          </tr>
        </thead>

        <tbody data-slot="table-body" class="ui-table-body divide-y divide-border/70">
          <tr v-if="!pagedRows.length">
            <td :colspan="Math.max(1, columns.length)" class="py-12 text-center text-muted-foreground">
              <o2-empty :description="emptyText" />
            </td>
          </tr>
          <tr
            v-for="(record, idx) in pagedRows"
            v-else
            :key="getRowKey(record, idx)"
            v-bind="getRowBindings(record, idx)"
            class="ui-table-row group border-b border-border/60 bg-card transition-colors hover:bg-accent/70 data-[draggable=true]:cursor-grab"
          >
            <td
              v-for="col in columns"
              :key="col.key || col.dataIndex"
              :style="colStyle(col, false)"
              :class="cn(
                'px-3 py-2.5 align-middle text-[13px] text-foreground transition-colors',
                col.ellipsis ? 'truncate overflow-hidden' : '',
                col.fixed ? 'bg-card group-hover:bg-accent' : '',
              )"
            >
              <slot
                name="bodyCell"
                :column="col"
                :record="record"
                :index="idx"
                :text="getCellVal(record, col)"
              >
                {{ getCellVal(record, col) }}
              </slot>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div
      v-if="pagination !== false && totalRows > 0"
      data-slot="table-pagination"
      class="ui-table-pagination flex shrink-0 items-center justify-center gap-1 border-t border-border bg-card px-3 py-2"
    >
      <button
        type="button"
        :disabled="page <= 1"
        aria-label="Previous page"
        class="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border bg-card text-foreground transition-colors hover:bg-accent disabled:pointer-events-none disabled:opacity-40 cursor-pointer"
        @click="page = Math.max(1, page - 1)"
      >
        <ChevronLeft class="h-3.5 w-3.5" />
      </button>

      <template v-for="(p, pi) in visiblePages" :key="'pg-' + pi">
        <span v-if="p === '...'" class="px-1.5 text-xs text-muted-foreground select-none">…</span>
        <button
          v-else
          type="button"
          :class="cn(
            'inline-flex h-7 min-w-7 items-center justify-center rounded-md border px-2 text-xs font-medium tabular-nums transition-colors cursor-pointer',
            p === page
              ? 'border-primary bg-primary text-primary-foreground shadow-2xs'
              : 'border-border bg-card text-foreground hover:bg-accent',
          )"
          @click="page = p"
        >
          {{ p }}
        </button>
      </template>

      <button
        type="button"
        :disabled="page >= totalPages"
        aria-label="Next page"
        class="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border bg-card text-foreground transition-colors hover:bg-accent disabled:pointer-events-none disabled:opacity-40 cursor-pointer"
        @click="page = Math.min(totalPages, page + 1)"
      >
        <ChevronRight class="h-3.5 w-3.5" />
      </button>
    </div>
  </div>
</template>
