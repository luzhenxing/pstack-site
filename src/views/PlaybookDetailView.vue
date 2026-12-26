<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { findPlaybook, playbookNeighbors, siteMeta } from '../data/content'
import { scenarioLabel } from '../data/taxonomy'
import { renderUpstream } from '../lib/markdown'
import { plainText } from '../lib/text'
import { usePageMeta } from '../composables/usePageMeta'
import { locale, t } from '../i18n'
import CommandChip from '../components/CommandChip.vue'
import GuideBody from '../components/GuideBody.vue'

const props = defineProps<{ slug: string }>()
const route = useRoute()
const router = useRouter()

const playbook = computed(() => findPlaybook(props.slug))
const neighbors = computed(() => playbookNeighbors(props.slug))
// 英文界面直接展示上游英文原文；中文界面保留「中文精讲 / English 原文」切换。
const isEn = computed(() => locale.value === 'en' || route.query.lang === 'en')
const displayLabel = computed(() => {
  if (!playbook.value) return ''
  return locale.value === 'en' ? playbook.value.en.label : playbook.value.zh.label
})
// 副标题展示另一种语言的名称，中英文界面各有侧重。
const secondaryLabel = computed(() => {
  if (!playbook.value) return ''
  return locale.value === 'en' ? '' : playbook.value.en.label
})
const scenario = computed(() => (playbook.value ? t(scenarioLabel[playbook.value.scenario]) : ''))
const tagline = computed(() => (playbook.value ? plainText(isEn.value ? playbook.value.en.tagline : playbook.value.zh.tagline) : ''))
const summary = computed(() => (playbook.value ? plainText(isEn.value ? playbook.value.en.summary : playbook.value.zh.summary) : ''))
const rawHtml = computed(() =>
  playbook.value ? renderUpstream(playbook.value.sourceEn, playbook.value.sourcePath, { stripTitle: true }) : '',
)
const prevLabel = computed(() => {
  const prev = neighbors.value.prev
  if (!prev) return ''
  return locale.value === 'en' ? prev.en.label : prev.zh.label
})
const nextLabel = computed(() => {
  const next = neighbors.value.next
  if (!next) return ''
  return locale.value === 'en' ? next.en.label : next.zh.label
})

usePageMeta(
  () => {
    if (!playbook.value) return t('未找到流程')
    return locale.value === 'en'
      ? `${playbook.value.en.label} (${playbook.value.slug})`
      : `${playbook.value.zh.label}（${playbook.value.slug}）`
  },
  () => {
    if (!playbook.value) return ''
    return plainText(locale.value === 'en' ? playbook.value.en.summary : playbook.value.zh.summary)
  },
)

const sections = computed(() => [
  { id: 'overview', label: t('流程总览') },
  { id: 'when', label: t('什么时候用') },
  { id: 'how', label: t('怎么做') },
  { id: 'notes', label: t('注意与边界') },
])
const activeSection = ref('overview')
let observer: IntersectionObserver | undefined

function disconnectObserver() {
  observer?.disconnect()
  observer = undefined
}

function setupObserver() {
  disconnectObserver()
  if (!playbook.value || isEn.value) return
  void nextTick(() => {
    const els = sections.value
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el))
    if (!els.length) return
    observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) activeSection.value = visible[0].target.id
      },
      { rootMargin: '-120px 0px -62% 0px', threshold: 0 },
    )
    els.forEach((el) => observer?.observe(el))
  })
}

watch(
  [() => playbook.value?.slug, isEn],
  () => {
    activeSection.value = 'overview'
    setupObserver()
  },
  { immediate: true, flush: 'post' },
)

onBeforeUnmount(disconnectObserver)

// 切换站点语言时清掉 ?lang=en，避免中文界面残留英文原文模式。
watch(locale, () => {
  if (route.query.lang === undefined) return
  const query = { ...route.query }
  delete query.lang
  void router.replace({ query })
})

function setLang(lang: 'zh' | 'en') {
  if ((lang === 'en') === isEn.value) return
  const query = { ...route.query }
  if (lang === 'en') query.lang = 'en'
  else delete query.lang
  void router.replace({ query })
}

function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  const top = el.getBoundingClientRect().top + window.scrollY - 96
  window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' })
}

async function jumpTo(id: string, event?: MouseEvent) {
  if (event && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0)) return
  event?.preventDefault()
  const el = document.getElementById(id)
  if (!el) return
  activeSection.value = id
  const hash = `#${id}`
  if (route.hash === hash) {
    scrollToSection(id)
    el.focus({ preventScroll: true })
    return
  }
  await router.push({ path: route.path, query: route.query, hash })
  await nextTick()
  document.getElementById(id)?.focus({ preventScroll: true })
}

watch(
  () => route.hash,
  (hash) => {
    const id = hash.slice(1)
    if (sections.value.some((section) => section.id === id)) activeSection.value = id
  },
)
</script>

<template>
  <div v-if="playbook" class="detail-view detail-view--playbook">
    <div class="wrap">
      <nav class="breadcrumb" :aria-label="t('面包屑')">
        <RouterLink to="/">{{ t('首页') }}</RouterLink>
        <span aria-hidden="true">/</span>
        <RouterLink to="/playbooks">Playbooks</RouterLink>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{{ displayLabel }}</span>
      </nav>

      <header class="detail-head">
        <div class="detail-head-top">
          <div class="detail-tags">
            <span class="tag tag--accent">{{ scenario }}</span>
            <span class="tag tag--mono">Playbook</span>
          </div>
          <div v-if="locale === 'zh'" class="lang-switch" role="group" :aria-label="t('阅读语言')">
            <button type="button" :class="{ 'is-active': !isEn }" :aria-pressed="!isEn" @click="setLang('zh')">
              {{ t('中文精讲') }}
            </button>
            <button type="button" :class="{ 'is-active': isEn }" :aria-pressed="isEn" @click="setLang('en')">
              {{ t('English 原文') }}
            </button>
          </div>
          <span v-else class="lang-switch detail-lang-note">{{ t('英文原文') }}</span>
        </div>

        <div class="detail-head-grid">
          <div class="detail-head-main">
            <h1 class="detail-title">{{ displayLabel }}</h1>
            <p class="detail-slug-row">
              <span v-if="secondaryLabel" class="detail-en-label">{{ secondaryLabel }}</span>
              <span v-if="secondaryLabel" class="detail-slash" aria-hidden="true">/</span>
              <code class="detail-slug">{{ playbook.slug }}</code>
            </p>
            <p class="detail-tagline">{{ tagline }}</p>
            <p class="detail-summary">{{ summary }}</p>

            <div class="route-panel">
              <div class="route-panel-main">
                <span class="route-panel-label">{{ t('触发方式') }}</span>
                <div class="route-panel-line">
                  <CommandChip command="/poteto-mode" />
                  <span class="route-panel-text">{{ t('描述你的任务，由主入口按需路由到这条流程。') }}</span>
                </div>
              </div>
              <RouterLink to="/skills/poteto-mode" class="route-panel-link">
                {{ t('读主入口') }} <span aria-hidden="true">→</span>
              </RouterLink>
            </div>
            <p class="route-panel-note">
              {{ t('Playbook 不是独立斜杠命令。你不需要记住它的名字——把任务讲清楚，或在阅读后按它的步骤自己推进。') }}
            </p>
          </div>

          <aside class="detail-facts" :aria-label="t('流程信息')">
            <h2 class="detail-facts-title">{{ t('流程档案') }}</h2>
            <dl>
              <div>
                <dt>{{ t('任务场景') }}</dt>
                <dd>{{ scenario }}</dd>
              </div>
              <div>
                <dt>{{ t('触发方式') }}</dt>
                <dd>{{ t('说明任务，由 /poteto-mode 路由') }}</dd>
              </div>
              <div>
                <dt>{{ t('流程步骤') }}</dt>
                <dd>{{ t('{n} 个阶段', { n: playbook.zh.how.length }) }}</dd>
              </div>
              <div>
                <dt>{{ t('上游版本') }}</dt>
                <dd>v{{ siteMeta.pluginVersion }} · <code>{{ siteMeta.shortCommit }}</code></dd>
              </div>
            </dl>
            <a :href="playbook.githubUrl" target="_blank" rel="noopener noreferrer" class="detail-facts-link">
              {{ t('在 GitHub 看源文件') }} <span aria-hidden="true">↗</span>
            </a>
          </aside>
        </div>
      </header>

      <div class="detail-body-grid">
        <aside class="toc" :aria-label="t('本页目录')">
          <div class="toc-inner">
            <p class="toc-title">{{ isEn ? t('本页内容 · 英文原文') : t('本页目录') }}</p>
            <ol v-if="!isEn" class="toc-list">
              <li v-for="(s, i) in sections" :key="s.id">
                <a
                  :href="`#${s.id}`"
                  class="toc-link"
                  :class="{ 'is-active': activeSection === s.id }"
                  @click="jumpTo(s.id, $event)"
                >
                  <span class="toc-num">0{{ i + 1 }}</span>
                  <span>{{ s.label }}</span>
                </a>
              </li>
            </ol>
            <ol v-else class="toc-list">
              <li><a href="#overview" class="toc-link is-active" @click="jumpTo('overview', $event)"><span class="toc-num">EN</span><span>{{ t('Upstream original') }}</span></a></li>
            </ol>
            <div class="toc-foot">
              <p v-if="locale === 'zh'">{{ t('流程由主入口路由，本身不是斜杠命令。') }}</p>
              <p v-else>{{ t('英文原文直接来自上游仓库，按固定提交同步。') }}</p>
              <a :href="playbook.githubUrl" target="_blank" rel="noopener noreferrer">
                {{ locale === 'zh' ? t('对比上游原文') : t('在 GitHub 查看') }} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </aside>

        <article class="detail-article" :class="{ 'is-english': isEn }">
          <div v-if="!isEn">
            <div class="article-toolbar">
              <span class="article-toolbar-label"><i aria-hidden="true"></i>{{ t('中文精讲') }}</span>
              <span class="article-toolbar-meta">{{ t('基于上游 {path} 整理', { path: playbook.sourcePath }) }}</span>
            </div>
            <GuideBody :guide="playbook.zh" />
          </div>

          <div v-else>
            <div class="article-toolbar">
              <span class="article-toolbar-label article-toolbar-label--en"><i aria-hidden="true"></i>{{ t('Upstream original') }}</span>
              <span class="article-toolbar-meta">{{ t('英文原文 · 未翻译 · 来自 cursor/plugins') }}</span>
            </div>
            <div id="overview" class="upstream-note" tabindex="-1">
              <p>
                {{ t('下面直接渲染上游') }} <code>{{ playbook.sourcePath }}</code> {{ t('的英文 Markdown 原文。中文精讲是本站整理的结构化导读；两者内容范围不同，遇到细节差异请以原文为准。') }}
              </p>
              <a :href="playbook.githubUrl" target="_blank" rel="noopener noreferrer">{{ t('在 GitHub 查看') }} <span aria-hidden="true">↗</span></a>
            </div>
            <div class="markdown-body" v-html="rawHtml"></div>
          </div>

          <div class="article-source">
            <span class="article-source-mark" aria-hidden="true">✳</span>
            <p>
              <strong>{{ t('关于这篇内容') }}</strong>
              {{
                isEn
                  ? t('英文原文版权归原作者所有，本站按固定提交同步展示。')
                  : t('中文精讲由本站基于上游 {commit} 的原文整理，方便理解，不替代原文。', { commit: siteMeta.shortCommit })
              }}
            </p>
            <a :href="playbook.githubUrl" target="_blank" rel="noopener noreferrer">{{ t('GitHub 源文件') }} <span aria-hidden="true">↗</span></a>
          </div>
        </article>
      </div>

      <nav class="pager" :aria-label="t('相邻流程')">
        <RouterLink v-if="neighbors.prev" :to="`/playbooks/${neighbors.prev.slug}`" class="pager-item pager-prev">
          <span class="pager-label"><span aria-hidden="true">←</span> {{ t('上一条流程') }}</span>
          <span class="pager-title">{{ prevLabel }}</span>
          <code class="pager-slug">{{ neighbors.prev.slug }}</code>
        </RouterLink>
        <span v-else class="pager-item pager-empty">{{ t('已经是第一条流程') }}</span>

        <RouterLink v-if="neighbors.next" :to="`/playbooks/${neighbors.next.slug}`" class="pager-item pager-next">
          <span class="pager-label">{{ t('下一条流程') }} <span aria-hidden="true">→</span></span>
          <span class="pager-title">{{ nextLabel }}</span>
          <code class="pager-slug">{{ neighbors.next.slug }}</code>
        </RouterLink>
        <span v-else class="pager-item pager-empty">{{ t('已经是最后一条流程') }}</span>
      </nav>

      <div class="detail-back">
        <RouterLink to="/playbooks" class="text-link"><span aria-hidden="true">←</span> {{ t('返回全部 Playbooks') }}</RouterLink>
        <RouterLink to="/skills/poteto-mode" class="text-link">{{ t('读懂主入口') }} /poteto-mode <span aria-hidden="true">→</span></RouterLink>
      </div>
    </div>
  </div>

  <div v-else class="not-found-inline">
    <div class="wrap">
      <p class="nf-code">404 · Playbook not found</p>
      <h1>{{ t('没有找到流程') }} <code>{{ slug }}</code></h1>
      <p>{{ t('它可能还没同步进来，或者名字拼写有出入。去全部 Playbooks 里找找看。') }}</p>
      <RouterLink to="/playbooks" class="btn btn-primary">{{ t('浏览全部 Playbooks') }} <span aria-hidden="true">→</span></RouterLink>
    </div>
  </div>
</template>

<style scoped>
/* 英文界面不显示中文精讲开关，用一个静态标签说明当前是上游英文原文。 */
.detail-lang-note {
  padding: 4px 11px;
  border-color: var(--ink);
  background: var(--ink);
  font-family: var(--font-body);
  font-size: 12px;
  font-weight: 600;
  line-height: 1.5;
  color: var(--paper);
  white-space: nowrap;
}
</style>
