<script setup>
import { ref } from 'vue'
import { cn } from '@/lib/utils'

const props = defineProps({
  accept: { type: String, default: '' },
  multiple: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  showUploadList: { type: Boolean, default: false },
  beforeUpload: { type: Function, default: null },
  class: { type: [String, Array, Object], default: undefined },
})

const emit = defineEmits(['files'])

const fileInputEl = ref(null)
const dragOver = ref(false)

function dispatchFiles(fileList) {
  if (props.disabled || !fileList || !fileList.length) return
  const arr = Array.from(fileList)
  emit('files', arr)
  if (typeof props.beforeUpload === 'function') {
    const targets = props.multiple ? arr : arr.slice(0, 1)
    for (const file of targets) {
      props.beforeUpload(file, targets)
    }
  }
}

function onClick() {
  if (props.disabled) return
  fileInputEl.value?.click()
}

function onChange(ev) {
  dispatchFiles(ev.target.files)
  ev.target.value = ''
}

function onDragOver(ev) {
  if (props.disabled) return
  ev.preventDefault()
  dragOver.value = true
}

function onDragLeave(ev) {
  if (ev.currentTarget && ev.relatedTarget && ev.currentTarget.contains(ev.relatedTarget)) {
    return
  }
  dragOver.value = false
}

function onDrop(ev) {
  ev.preventDefault()
  dragOver.value = false
  if (props.disabled) return
  dispatchFiles(ev.dataTransfer?.files)
}
</script>

<template>
  <div
    role="button"
    :tabindex="disabled ? -1 : 0"
    data-slot="upload-dragger"
    :aria-disabled="disabled"
    :class="cn(
      'ui-upload-dragger relative rounded-xl border border-dashed border-input bg-muted/35 px-4 py-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring select-none',
      disabled ? 'cursor-not-allowed opacity-55' : 'cursor-pointer hover:border-primary/50 hover:bg-accent/40',
      dragOver && !disabled ? 'border-primary bg-primary/8 ring-2 ring-primary/20' : '',
      props.class,
    )"
    @click="onClick"
    @keydown.enter.prevent="onClick"
    @keydown.space.prevent="onClick"
    @dragenter.prevent="onDragOver"
    @dragover="onDragOver"
    @dragleave="onDragLeave"
    @drop="onDrop"
  >
    <input
      ref="fileInputEl"
      type="file"
      class="hidden"
      :accept="accept || undefined"
      :multiple="multiple"
      :disabled="disabled"
      @change="onChange"
    />
    <slot />
  </div>
</template>
