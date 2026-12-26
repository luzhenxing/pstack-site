<script setup lang="ts">
import { useI18n } from '../i18n'

const { locale, setLocale, t } = useI18n()

function toggle() {
  setLocale(locale.value === 'zh' ? 'en' : 'zh')
}
</script>

<template>
  <button
    type="button"
    class="lang-switch"
    :aria-label="locale === 'zh' ? t('切换到英文') : t('切换到中文')"
    :title="locale === 'zh' ? t('切换到英文') : t('切换到中文')"
    @click="toggle"
  >
    <span class="lang-opt" :class="{ 'is-active': locale === 'zh' }" lang="zh-CN">中</span>
    <span class="lang-divider" aria-hidden="true"></span>
    <span class="lang-opt" :class="{ 'is-active': locale === 'en' }" lang="en">EN</span>
  </button>
</template>
