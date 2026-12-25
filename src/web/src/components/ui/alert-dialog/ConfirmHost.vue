<script setup>
import {
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogOverlay,
  AlertDialogPortal,
  AlertDialogRoot,
  AlertDialogTitle,
} from 'reka-ui'
import { Button } from '../button/index.js'
import { confirmState } from './confirmState.js'

async function handleOk() {
  if (confirmState.loading) return
  if (!confirmState.onOk) {
    confirmState.open = false
    return
  }
  try {
    const res = confirmState.onOk()
    if (res && typeof res.then === 'function') {
      confirmState.loading = true
      await res
    }
    confirmState.open = false
  } catch (_err) {
    // Keep dialog open when async onOk rejects, matching AntD Modal.confirm semantics
  } finally {
    confirmState.loading = false
  }
}

function handleCancel() {
  if (confirmState.loading) return
  if (confirmState.onCancel) {
    try { confirmState.onCancel() } catch (_e) { /* ignore */ }
  }
  confirmState.open = false
}
</script>

<template>
  <AlertDialogRoot v-model:open="confirmState.open">
    <AlertDialogPortal>
      <AlertDialogOverlay
        data-slot="alert-dialog-overlay"
        data-shadcn-portal="true"
        style="z-index: 1500;"
        class="fixed inset-0 bg-black/45 backdrop-blur-[1px]"
        @click="handleCancel"
      />
      <AlertDialogContent
        data-slot="alert-dialog-content"
        data-shadcn-portal="true"
        style="z-index: 1501;"
        class="fixed left-1/2 top-1/2 grid w-full max-w-[420px] -translate-x-1/2 -translate-y-1/2 gap-3.5 rounded-xl border border-border bg-card p-5 text-card-foreground shadow-xl outline-none"
        @escape-key-down.prevent="handleCancel"
      >
        <div class="flex flex-col gap-1.5">
          <AlertDialogTitle class="m-0 text-[15px] font-semibold leading-snug text-foreground">
            {{ confirmState.title }}
          </AlertDialogTitle>
          <AlertDialogDescription
            v-if="confirmState.content"
            class="m-0 text-[13px] leading-relaxed text-muted-foreground"
          >
            {{ confirmState.content }}
          </AlertDialogDescription>
        </div>

        <div class="mt-1 flex items-center justify-end gap-2">
          <Button
            variant="outline"
            :disabled="confirmState.loading"
            @click="handleCancel"
          >
            {{ confirmState.cancelText }}
          </Button>
          <Button
            :variant="confirmState.okType === 'danger' ? 'destructive-solid' : 'default'"
            :loading="confirmState.loading"
            @click="handleOk"
          >
            {{ confirmState.okText }}
          </Button>
        </div>
      </AlertDialogContent>
    </AlertDialogPortal>
  </AlertDialogRoot>
</template>
