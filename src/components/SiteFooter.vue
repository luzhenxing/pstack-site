<script setup lang="ts">
import { computed } from 'vue'
import PotatoMark from './PotatoMark.vue'
import { siteMeta } from '../data/content'
import { useI18n } from '../i18n'

const { t, locale } = useI18n()

const syncedDate = computed(() => {
  const d = new Date(siteMeta.syncedAt)
  if (Number.isNaN(d.getTime())) return ''
  return new Intl.DateTimeFormat(locale.value === 'en' ? 'en-US' : 'zh-CN', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(d)
})
</script>

<template>
  <footer class="site-footer">
    <div class="wrap">
      <div class="footer-top">
        <div class="footer-brand-col">
          <RouterLink to="/" class="footer-brand" :aria-label="t('回到首页')">
            <PotatoMark :size="38" />
            <span>pstack <em>{{ t('中文指南') }}</em></span>
          </RouterLink>
          <p class="footer-pitch">
            {{ t('把 poteto 的 pstack 工程技能，整理成一份可以随手翻阅的中文手册。') }}<br />
            {{ t('想走得快，先扎得深。') }}
          </p>
          <p class="footer-version">
            <span class="status-dot" aria-hidden="true"></span>
            {{ t('内容同步自上游 v{version}', { version: siteMeta.pluginVersion }) }} · <code>{{ siteMeta.shortCommit }}</code>
            <span v-if="syncedDate"> · {{ syncedDate }}</span>
          </p>
        </div>

        <div class="footer-links">
          <div class="footer-col">
            <h2 class="footer-col-title">{{ t('阅读') }}</h2>
            <RouterLink to="/skills">{{ t('全部 Skills') }}</RouterLink>
            <RouterLink to="/playbooks">{{ t('全部 Playbooks') }}</RouterLink>
            <RouterLink to="/principles">{{ t('工程原则') }}</RouterLink>
            <RouterLink to="/install">{{ t('安装与上手') }}</RouterLink>
          </div>
          <div class="footer-col">
            <h2 class="footer-col-title">{{ t('原项目') }}</h2>
            <a :href="siteMeta.upstream" target="_blank" rel="noopener noreferrer">cursor/plugins · pstack ↗</a>
            <a :href="siteMeta.guide" target="_blank" rel="noopener noreferrer">{{ t('上游新手指南') }} ↗</a>
            <a :href="siteMeta.license" target="_blank" rel="noopener noreferrer">MIT License ↗</a>
          </div>
        </div>
      </div>

      <div class="footer-giant" aria-hidden="true">
        <span>go deep first</span>
        <i></i>
      </div>

      <div class="footer-bottom">
        <p>{{ t('非官方中文指南 · 中文精讲为本站整理，原文与版权归原作者 poteto 及 Cursor 所有。') }}</p>
        <p class="footer-motto">{{ t('36 Skills · 22 Playbooks · 24 Principles') }}</p>
      </div>
    </div>
  </footer>
</template>
