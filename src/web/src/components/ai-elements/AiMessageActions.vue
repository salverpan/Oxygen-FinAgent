<script setup>
import { ref } from 'vue'
import { Check, Copy, RotateCcw } from 'lucide-vue-next'
import { cn } from '@/lib/utils'
import { L } from '@/i18n.js'

const props = defineProps({
  content: { type: String, default: '' },
  canRegenerate: { type: Boolean, default: false },
  alwaysVisible: { type: Boolean, default: false },
  class: { type: [String, Array, Object], default: undefined },
})

const emit = defineEmits(['regenerate'])

const copied = ref(false)
let copyTimer = null

async function onCopy() {
  const txt = String(props.content || '')
  if (!txt) return
  try {
    await navigator.clipboard.writeText(txt)
    copied.value = true
    if (copyTimer) clearTimeout(copyTimer)
    copyTimer = setTimeout(() => {
      copied.value = false
    }, 1500)
  } catch (_e) {
    /* ignore */
  }
}
</script>

<template>
  <div
    data-slot="ai-message-actions"
    :class="cn(
      'mt-2 flex items-center gap-1 transition-opacity duration-150',
      alwaysVisible ? 'opacity-100' : 'opacity-0 group-hover/msg:opacity-100 focus-within:opacity-100',
      props.class,
    )"
  >
    <button
      type="button"
      :title="copied ? L('Copied', '已复制') : L('Copy', '复制')"
      :aria-label="L('Copy', '复制')"
      class="inline-flex h-6 w-6 items-center justify-center rounded-md border border-transparent bg-transparent text-muted-foreground transition-colors hover:border-border hover:bg-muted hover:text-foreground cursor-pointer p-0"
      @click="onCopy"
    >
      <Check v-if="copied" class="h-3.5 w-3.5 text-emerald-500" />
      <Copy v-else class="h-3.5 w-3.5" />
    </button>

    <button
      v-if="canRegenerate"
      type="button"
      :title="L('Regenerate', '重新生成')"
      :aria-label="L('Regenerate', '重新生成')"
      class="inline-flex h-6 w-6 items-center justify-center rounded-md border border-transparent bg-transparent text-muted-foreground transition-colors hover:border-border hover:bg-muted hover:text-foreground cursor-pointer p-0"
      @click="emit('regenerate')"
    >
      <RotateCcw class="h-3.5 w-3.5" />
    </button>
  </div>
</template>
