<script setup>
import { Label } from 'reka-ui'
import { cn } from '@/lib/utils'

const props = defineProps({
  label: { type: String, default: '' },
  required: { type: Boolean, default: false },
  help: { type: String, default: '' },
  class: { type: [String, Array, Object], default: undefined },
})
</script>

<template>
  <div
    data-slot="form-item"
    :class="cn('ui-form-item flex flex-col gap-1.5 min-w-0', props.class)"
  >
    <Label
      v-if="label || $slots.label"
      data-slot="form-label"
      class="ui-form-label text-xs font-medium leading-none text-muted-foreground select-none"
    >
      <span v-if="required" class="mr-0.5 text-destructive">*</span>
      <slot name="label">{{ label }}</slot>
    </Label>
    <div class="ui-form-control min-w-0">
      <slot />
    </div>
    <p v-if="help" class="m-0 text-xs text-muted-foreground">{{ help }}</p>
  </div>
</template>
