<script setup lang="ts">
import { computed } from 'vue'
import { skills } from '../data/content'
import { usePageMeta } from '../composables/usePageMeta'
import { useSearchDialog } from '../composables/useSearchDialog'
import { t } from '../i18n'
import PotatoMark from '../components/PotatoMark.vue'

usePageMeta(() => t('页面走丢了'))
const { open } = useSearchDialog()

const heroTitle = computed(
  () => t('这一层，<br /><span class="em-word">还没挖到</span><i aria-hidden="true">。</i>'),
)

const picks = computed(() => [
  { to: '/skills/poteto-mode', label: t('主入口 /poteto-mode'), hint: t('先读这篇，整套系统就清楚了') },
  { to: '/skills', label: t('全部 Skills'), hint: t('{n} 个技能，按类别浏览', { n: skills.length }) },
  { to: '/playbooks', label: t('全部 Playbooks'), hint: t('按任务场景找到流程') },
  { to: '/install', label: t('安装与上手'), hint: t('三步把它装进工作流') },
])
</script>

<template>
  <div class="nf-view">
    <div class="wrap nf-grid">
      <div class="nf-main">
        <p class="page-kicker"><span class="kicker-rule" aria-hidden="true"></span>404 · Not found</p>
        <h1 class="nf-title" v-html="heroTitle"></h1>
        <p class="nf-lead">
          {{ t('你要找的页面不在这里。可能是链接拼错了，或者这个技能还没收录进来。别担心，往深处走回主干道就好。') }}
        </p>
        <div class="hero-actions">
          <RouterLink to="/" class="btn btn-primary">{{ t('回到首页') }} <span aria-hidden="true">→</span></RouterLink>
          <button type="button" class="btn btn-ghost" @click="open = true">
            {{ t('搜索站点') }}
            <kbd>/</kbd>
          </button>
        </div>
        <ul class="nf-picks">
          <li v-for="p in picks" :key="p.to">
            <RouterLink :to="p.to" class="nf-pick">
              <span class="nf-pick-main">
                <span class="nf-pick-label">{{ p.label }}</span>
                <span class="nf-pick-hint">{{ p.hint }}</span>
              </span>
              <span class="nf-pick-arrow" aria-hidden="true">↗</span>
            </RouterLink>
          </li>
        </ul>
      </div>
      <div class="nf-art" aria-hidden="true">
        <span class="nf-num">4</span>
        <PotatoMark class="nf-potato" :size="150" />
        <span class="nf-num">4</span>
        <span class="nf-art-caption">depth not found</span>
      </div>
    </div>
  </div>
</template>
