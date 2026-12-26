<script setup lang="ts">
import type { LocalizedGuide } from '../types/content'
import { renderInline } from '../lib/markdown'
import { useI18n } from '../i18n'

defineProps<{
  guide: LocalizedGuide
}>()

const { t, locale } = useI18n()

function pad(n: number): string {
  return String(n).padStart(2, '0')
}
</script>

<template>
  <div class="guide-body">
    <section id="overview" class="guide-section guide-overview" tabindex="-1">
      <p v-for="(paragraph, i) in guide.overview" :key="i" class="guide-lead" :class="{ 'is-first': i === 0 }">
        <span v-html="renderInline(paragraph)"></span>
      </p>
    </section>

    <section id="when" class="guide-section" tabindex="-1">
      <h2 class="guide-h2">
        <span class="guide-h2-index">01</span>
        <span class="guide-h2-zh">{{ t('什么时候用') }}</span>
        <span v-if="locale === 'zh'" class="guide-h2-en">When to use</span>
      </h2>
      <ul class="when-list">
        <li v-for="(item, i) in guide.when" :key="i">
          <span class="when-mark" aria-hidden="true">→</span>
          <span v-html="renderInline(item)"></span>
        </li>
      </ul>
    </section>

    <section id="how" class="guide-section" tabindex="-1">
      <h2 class="guide-h2">
        <span class="guide-h2-index">02</span>
        <span class="guide-h2-zh">{{ t('怎么做') }}</span>
        <span v-if="locale === 'zh'" class="guide-h2-en">How it works</span>
      </h2>
      <ol class="how-list">
        <li v-for="(step, i) in guide.how" :key="i" class="how-step">
          <span class="how-num" aria-hidden="true">{{ pad(i + 1) }}</span>
          <div class="how-content">
            <h3>{{ step.title }}</h3>
            <p v-html="renderInline(step.text)"></p>
          </div>
        </li>
      </ol>
    </section>

    <section id="notes" class="guide-section" tabindex="-1">
      <h2 class="guide-h2">
        <span class="guide-h2-index">03</span>
        <span class="guide-h2-zh">{{ t('注意与边界') }}</span>
        <span v-if="locale === 'zh'" class="guide-h2-en">Notes &amp; limits</span>
      </h2>
      <ul class="notes-list">
        <li v-for="(item, i) in guide.notes" :key="i">
          <span class="notes-dot" aria-hidden="true"></span>
          <span v-html="renderInline(item)"></span>
        </li>
      </ul>
    </section>
  </div>
</template>
