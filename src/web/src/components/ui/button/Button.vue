<script setup>
import { computed } from 'vue'
import { Primitive } from 'reka-ui'
import { Loader2 } from 'lucide-vue-next'
import { cn } from '@/lib/utils'
import { buttonVariants } from './index.js'

const props = defineProps({
  variant: { type: String, default: undefined },
  type: { type: String, default: undefined },
  size: { type: String, default: 'default' },
  danger: { type: Boolean, default: false },
  loading: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  htmlType: { type: String, default: 'button' },
  as: { type: String, default: 'button' },
  asChild: { type: Boolean, default: false },
  class: { type: [String, Array, Object], default: undefined },
})

const resolvedVariant = computed(() => {
  if (props.variant) return props.variant
  if (props.danger && props.type === 'primary') return 'destructive-solid'
  if (props.danger) return 'destructive'
  if (props.type === 'primary') return 'default'
  if (props.type === 'text' || props.type === 'ghost') return 'ghost'
  if (props.type === 'link') return 'link'
  return 'outline'
})

const resolvedSize = computed(() => {
  if (props.size === 'small' || props.size === 'sm') return 'sm'
  if (props.size === 'large' || props.size === 'lg') return 'lg'
  if (props.size === 'icon') return 'icon'
  return 'default'
})

const isDisabled = computed(() => Boolean(props.disabled || props.loading))
</script>

<template>
  <Primitive
    data-slot="button"
    :as="as"
    :as-child="asChild"
    :type="as === 'button' ? htmlType : undefined"
    :disabled="isDisabled || undefined"
    :class="cn(buttonVariants({ variant: resolvedVariant, size: resolvedSize }), props.class)"
  >
    <Loader2 v-if="loading" class="h-3.5 w-3.5 animate-spin" />
    <slot v-else name="icon" />
    <slot />
  </Primitive>
</template>
