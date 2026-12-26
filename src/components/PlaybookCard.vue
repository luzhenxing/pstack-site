<script setup lang="ts">
import { computed } from 'vue'
import type { Playbook } from '../types/content'
import { scenarioLabel } from '../data/taxonomy'
import { plainText } from '../lib/text'
import { locale, t } from '../i18n'

const props = defineProps<{
  playbook: Playbook
  index?: number
}>()

const isEn = computed(() => locale.value === 'en')
const num = computed(() => (props.index ? String(props.index).padStart(2, '0') : ''))
const scenario = computed(() => t(scenarioLabel[props.playbook.scenario]))
const title = computed(() => (isEn.value ? props.playbook.en.label : props.playbook.zh.label))
const secondaryLabel = computed(() => props.playbook.en.label)
const summary = computed(() => plainText(isEn.value ? props.playbook.en.summary : props.playbook.zh.summary))
</script>

<template>
  <article class="playbook-card">
    <div class="playbook-card-top">
      <span class="playbook-index">{{ num }}</span>
      <span class="scenario-tag" :class="`scenario-${playbook.scenario}`">{{ scenario }}</span>
      <span class="skill-arrow" aria-hidden="true">↗</span>
    </div>
    <h3 class="playbook-title">
      <RouterLink :to="`/playbooks/${playbook.slug}`" class="card-link">{{ title }}</RouterLink>
    </h3>
    <p class="playbook-en">
      <template v-if="!isEn">{{ secondaryLabel }} <span class="slash">/</span> </template>
      <code>{{ playbook.slug }}</code>
    </p>
    <p class="playbook-desc">{{ summary }}</p>
    <div class="playbook-card-foot">
      <span class="route-note"><span class="cmd-slash">/</span>poteto-mode <span class="route-arrow" aria-hidden="true">→</span> {{ playbook.slug }}</span>
      <span class="card-read">{{ t('流程') }} <span aria-hidden="true">→</span></span>
    </div>
  </article>
</template>
