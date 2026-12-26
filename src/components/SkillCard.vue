<script setup lang="ts">
import { computed } from 'vue'
import type { Skill } from '../types/content'
import { categoryLabel } from '../data/taxonomy'
import { plainText } from '../lib/text'
import { locale, t } from '../i18n'
import CommandChip from './CommandChip.vue'

const props = withDefaults(
  defineProps<{
    skill: Skill
    index?: number
    variant?: 'default' | 'feature'
  }>(),
  { variant: 'default' },
)

const isEn = computed(() => locale.value === 'en')
const num = computed(() => (props.index ? String(props.index).padStart(2, '0') : ''))
const primaryCategory = computed(() => {
  const cat = props.skill.categories[0]
  return cat ? t(categoryLabel[cat]) : 'Skill'
})
const title = computed(() => (isEn.value ? props.skill.en.label : props.skill.zh.label))
const secondaryLabel = computed(() => props.skill.en.label)
const tagline = computed(() => plainText(isEn.value ? props.skill.en.tagline : props.skill.zh.tagline))
const summary = computed(() => plainText(isEn.value ? props.skill.en.summary : props.skill.zh.summary))
</script>

<template>
  <article class="skill-card" :class="[`skill-card--${variant}`, { 'on-dark': variant === 'feature' }]">
    <template v-if="variant === 'feature'">
      <div class="feature-orbit" aria-hidden="true"></div>
      <div class="skill-card-top">
        <span class="skill-index">{{ num }}</span>
        <span class="skill-badge-line">
          <span class="skill-cat">{{ primaryCategory }}</span>
          <span class="skill-dot" aria-hidden="true"></span>
          <span class="skill-cat">{{ t('主入口') }}</span>
        </span>
        <span class="skill-arrow" aria-hidden="true">↗</span>
      </div>
      <h3 class="skill-title">
        <RouterLink :to="`/skills/${skill.slug}`" class="card-link">{{ title }}</RouterLink>
      </h3>
      <p class="skill-en">
        <template v-if="!isEn">{{ secondaryLabel }} <span class="slash">/</span> </template>
        <code>{{ skill.slug }}</code>
      </p>
      <p class="skill-desc">{{ tagline }}</p>
      <p class="skill-summary">{{ summary }}</p>
      <div class="skill-card-foot">
        <CommandChip :command="`/${skill.slug}`" />
        <span class="card-read">{{ t('读懂主入口') }} <span aria-hidden="true">→</span></span>
      </div>
    </template>
    <template v-else>
      <div class="skill-card-top">
        <span class="skill-index">{{ num }}</span>
        <span class="skill-cat">{{ primaryCategory }}</span>
        <span class="skill-arrow" aria-hidden="true">↗</span>
      </div>
      <h3 class="skill-title">
        <RouterLink :to="`/skills/${skill.slug}`" class="card-link">{{ title }}</RouterLink>
      </h3>
      <p class="skill-en">
        <template v-if="!isEn">{{ secondaryLabel }} <span class="slash">/</span> </template>
        <code>{{ skill.slug }}</code>
      </p>
      <p class="skill-desc">{{ tagline }}</p>
      <div class="skill-card-foot">
        <CommandChip :command="`/${skill.slug}`" />
        <span class="card-read">{{ t('精讲') }} <span aria-hidden="true">→</span></span>
      </div>
    </template>
  </article>
</template>
