<script setup>
import { Check } from 'lucide-vue-next'
import { Button } from '../ui/button/index.js'
import { Input } from '../ui/input/index.js'
import { cn } from '@/lib/utils'
import { L } from '@/i18n.js'

const props = defineProps({
  message: { type: Object, required: true },
  asking: { type: Boolean, default: false },
  currentQuestions: { type: Array, default: () => [] },
  isPicked: { type: Function, required: true },
  isOtherOn: { type: Function, required: true },
  stepDone: { type: Boolean, default: false },
  isLastStep: { type: Boolean, default: true },
})

const emit = defineEmits(['toggle-opt', 'pick-other', 'prev', 'next'])
</script>

<template>
  <div
    v-if="message.ask && message.ask.questions && message.ask.questions.length"
    data-slot="ai-ask-card"
    class="mt-3 rounded-xl border border-border bg-card p-3.5 shadow-2xs"
  >
    <div class="mb-2.5 flex items-center justify-between gap-2">
      <span class="text-xs font-semibold text-foreground">
        {{ message.ask.intent === 'recommend' ? L('Recommended', '推荐') : L('Clarification', '补充条件') }}
      </span>
      <span
        v-if="message.ask.questions.length > 1"
        class="font-mono text-[11px] tabular-nums text-muted-foreground"
      >
        {{ (message.ask.step || 0) + 1 }} / {{ message.ask.questions.length }}
      </span>
    </div>

    <aui-step-swap :step-key="message.ask.step || 0" :direction="message.ask._dir || 1">
      <div v-for="q in currentQuestions" :key="q.id" class="flex flex-col gap-2">
        <div class="text-[13.5px] font-medium leading-snug text-foreground" data-i18n-skip>
          {{ q.prompt }}
        </div>
        <div class="flex flex-col gap-1.5">
          <button
            v-for="o in q.options"
            :key="o.id"
            type="button"
            :disabled="message.ask.submitted"
            :class="cn(
              'flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-[13px] transition-colors cursor-pointer disabled:cursor-default disabled:opacity-75',
              isPicked(message, q, o.id)
                ? 'border-primary bg-primary/8 text-foreground font-medium'
                : 'border-border bg-background/60 text-foreground hover:bg-accent/70',
            )"
            @click="emit('toggle-opt', message, q, o)"
          >
            <span class="min-w-0 flex-1" data-i18n-skip>{{ o.label }}</span>
            <span class="flex shrink-0 items-center gap-1.5">
              <span v-if="o.recommended" class="text-[11px] font-medium text-primary">
                {{ L('Suggested', '建议') }}
              </span>
              <Check v-if="isPicked(message, q, o.id)" class="h-3.5 w-3.5 text-primary" />
            </span>
          </button>

          <button
            v-if="q.allow_other !== false"
            type="button"
            :disabled="message.ask.submitted"
            :class="cn(
              'flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-[13px] transition-colors cursor-pointer disabled:cursor-default disabled:opacity-75',
              isOtherOn(message, q)
                ? 'border-primary bg-primary/8 text-foreground font-medium'
                : 'border-border bg-background/60 text-muted-foreground hover:bg-accent/70 hover:text-foreground',
            )"
            @click="emit('pick-other', message, q)"
          >
            <span>{{ L('Other', '其他') }}</span>
            <Check v-if="isOtherOn(message, q)" class="h-3.5 w-3.5 text-primary" />
          </button>
        </div>

        <Input
          v-if="isOtherOn(message, q)"
          v-model:value="message.ask.otherText[q.id]"
          class="mt-1"
          :placeholder="L('Enter details', '输入具体情况')"
          :disabled="message.ask.submitted"
          @press-enter="emit('next', message)"
        />
      </div>
    </aui-step-swap>

    <div
      v-if="!message.ask.submitted"
      class="mt-3 flex items-center justify-end gap-2 border-t border-border pt-2.5"
    >
      <Button
        v-if="message.ask.questions.length > 1"
        size="sm"
        variant="outline"
        :disabled="!(message.ask.step > 0)"
        @click="emit('prev', message)"
      >
        {{ L('Previous', '上一项') }}
      </Button>
      <Button
        size="sm"
        variant="default"
        :disabled="!stepDone || asking"
        @click="emit('next', message)"
      >
        {{ isLastStep ? L('Submit', '提交') : L('Next', '下一项') }}
      </Button>
    </div>
    <div v-else class="mt-2.5 text-right text-xs text-muted-foreground">
      {{ L('Submitted', '已提交') }}
    </div>
  </div>
</template>
