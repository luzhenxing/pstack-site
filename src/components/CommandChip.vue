<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { copyText } from '../lib/clipboard'
import { t } from '../i18n'

const props = withDefaults(
  defineProps<{
    command: string
    /** 只展示，不可复制（例如放在链接卡片里） */
    readonly?: boolean
    label?: string
  }>(),
  { readonly: false },
)

const state = ref<'idle' | 'copied' | 'failed'>('idle')
let timer: ReturnType<typeof setTimeout> | undefined

async function copy() {
  if (props.readonly) return
  const ok = await copyText(props.command)
  state.value = ok ? 'copied' : 'failed'
  if (timer) clearTimeout(timer)
  timer = setTimeout(() => {
    state.value = 'idle'
  }, 1800)
}

onBeforeUnmount(() => {
  if (timer) clearTimeout(timer)
})
</script>

<template>
  <component
    :is="readonly ? 'span' : 'button'"
    class="cmd-chip"
    :class="{ 'is-copyable': !readonly, 'is-copied': state !== 'idle' }"
    :type="readonly ? undefined : 'button'"
    :title="readonly ? undefined : t('复制 {cmd}', { cmd: command })"
    :aria-label="readonly ? undefined : state === 'idle' ? t('复制命令 {cmd}', { cmd: command }) : state === 'copied' ? t('已复制') : t('复制失败，请手动选择复制')"
    @click="copy"
  >
    <span v-if="label" class="cmd-label">{{ label }}</span>
    <span class="cmd-text">
      <span v-if="command.startsWith('/')" class="cmd-slash">/</span>{{ command.startsWith('/') ? command.slice(1) : command }}
    </span>
    <span v-if="!readonly" class="cmd-icon" aria-hidden="true">
      <svg v-if="state === 'idle'" width="13" height="13" viewBox="0 0 16 16" fill="none">
        <rect x="5.2" y="5.2" width="8.3" height="8.3" rx="1.6" stroke="currentColor" stroke-width="1.4" />
        <path d="M10.8 5V3.9c0-.9-.7-1.6-1.6-1.6H3.9c-.9 0-1.6.7-1.6 1.6v5.3c0 .9.7 1.6 1.6 1.6H5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
      </svg>
      <svg v-else-if="state === 'copied'" width="13" height="13" viewBox="0 0 16 16" fill="none">
        <path d="M2.6 8.4l3.5 3.5 7.3-7.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
      <svg v-else width="13" height="13" viewBox="0 0 16 16" fill="none">
        <path d="M8 2.2v11.6M2.2 8h11.6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
      </svg>
    </span>
    <span v-if="!readonly && state !== 'idle'" class="sr-only" aria-live="polite">{{ state === 'copied' ? t('已复制到剪贴板') : t('复制失败，请手动选择复制') }}</span>
  </component>
</template>
