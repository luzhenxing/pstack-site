<script setup lang="ts">
import { computed } from 'vue'
import type { Principle } from '../types/content'
import { plainText } from '../lib/text'
import { locale, t } from '../i18n'

const props = defineProps<{
  principle: Principle
}>()

const copy = computed(() => {
  if (locale.value === 'en') return props.principle.en
  return {
    title: props.principle.title,
    summary: props.principle.summary,
    practice: props.principle.practice,
  }
})
</script>

<template>
  <article :id="`principle-${principle.slug}`" class="principle-card" tabindex="-1">
    <div class="principle-head">
      <span class="principle-num">{{ String(principle.index).padStart(2, '0') }}</span>
      <div>
        <h3 class="principle-title">{{ copy.title }}</h3>
        <p class="principle-slug">{{ principle.slug.replace(/-/g, ' ') }}</p>
      </div>
    </div>
    <p class="principle-summary">{{ plainText(copy.summary) }}</p>
    <div class="principle-practice">
      <span class="principle-practice-label">{{ t('怎么落地') }}</span>
      <p>{{ plainText(copy.practice) }}</p>
    </div>
  </article>
</template>
