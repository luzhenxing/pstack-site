<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { principles, skills, playbooks } from '../data/content'
import type { Principle } from '../types/content'
import { usePageMeta } from '../composables/usePageMeta'
import { locale, t } from '../i18n'
import PrincipleCard from '../components/PrincipleCard.vue'

function localizedTitle(p: Principle): string {
  return locale.value === 'en' ? p.en.title : p.title
}

usePageMeta(
  () => t('工程原则'),
  () =>
    t(
      '从 pstack 的技能与文档中提炼的 {n} 条工作原则：怎么读代码、怎么验证、怎么取舍、怎么协作。',
      { n: principles.length },
    ),
)

const heroTitle = computed(() => t('代码库是地基，<br /><span class="em-word">不是附件</span>。'))
const disclosure = computed(() =>
  t(
    '说明：这 {n} 条是本站从上游原文中提炼、归并的阅读线索，方便建立整体印象，并非上游逐条列出的官方清单。遇到具体做法，仍以对应 Skill / Playbook 的原文为准。',
    { n: principles.length },
  ),
)

const route = useRoute()
const router = useRouter()
const activeSlug = ref('')

const jumpItems = computed(() =>
  principles.map((p) => {
    const title = localizedTitle(p)
    return {
      slug: p.slug,
      num: String(p.index).padStart(2, '0'),
      title: `${String(p.index).padStart(2, '0')} · ${title}`,
      ariaLabel: t('跳到第 {n} 条：{title}', { n: p.index, title }),
    }
  }),
)

function syncFromHash() {
  const hash = route.hash
  const slug = hash.startsWith('#principle-') ? hash.slice('#principle-'.length) : ''
  activeSlug.value = principles.some((principle) => principle.slug === slug) ? slug : ''
}

watch(() => route.hash, syncFromHash, { immediate: true })
onMounted(async () => {
  syncFromHash()
  if (!activeSlug.value) return
  const slug = activeSlug.value
  await nextTick()
  document.getElementById(`principle-${slug}`)?.focus({ preventScroll: true })
})

function scrollToPrinciple(slug: string) {
  const el = document.getElementById(`principle-${slug}`)
  if (!el) return
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  const top = el.getBoundingClientRect().top + window.scrollY - 96
  window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' })
}

async function jumpTo(slug: string, event?: MouseEvent) {
  if (event && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0)) return
  event?.preventDefault()
  activeSlug.value = slug
  const hash = `#principle-${slug}`
  if (route.hash === hash) {
    scrollToPrinciple(slug)
    document.getElementById(`principle-${slug}`)?.focus({ preventScroll: true })
    return
  }
  await router.push({ path: route.path, query: route.query, hash })
  await nextTick()
  document.getElementById(`principle-${slug}`)?.focus({ preventScroll: true })
}
</script>

<template>
  <div class="principles-view">
    <header class="page-head principles-page-head">
      <div class="wrap">
        <p class="page-kicker reveal reveal-1"><RouterLink to="/">{{ t('首页') }}</RouterLink><span aria-hidden="true">/</span>Principles</p>
        <div class="page-head-grid">
          <div>
            <h1 class="page-title reveal reveal-2" v-html="heroTitle"></h1>
          </div>
          <div class="page-head-side reveal reveal-3">
            <p>
              {{
                t(
                  'Skills 会更新，模型会换代，但「怎么理解代码、怎么验证、怎么取舍」可以一直用。下面是从 pstack 的文档与技能里提炼出的 {n} 条工作原则，按从思考到交付的大致顺序排列。',
                  { n: principles.length },
                )
              }}
            </p>
            <div class="page-head-stats">
              <div><strong>{{ principles.length }}</strong><span>{{ t('条原则') }}</span></div>
              <div><strong>{{ skills.length }}</strong><span>{{ t('个 Skills 背后') }}</span></div>
              <div><strong>{{ playbooks.length }}</strong><span>{{ t('条 Playbooks 背后') }}</span></div>
            </div>
          </div>
        </div>
        <p class="principles-disclosure reveal reveal-4">
          <span aria-hidden="true">✳</span>
          {{ disclosure }}
        </p>
      </div>
    </header>

    <section class="principles-section" :aria-label="t('工程原则列表')">
      <div class="wrap">
        <nav class="principles-jump" :aria-label="t('快速跳转到原则')">
          <span class="principles-jump-label">{{ t('快速跳转') }}</span>
          <div class="principles-jump-list">
            <a
              v-for="p in jumpItems"
              :key="p.slug"
              :href="`#principle-${p.slug}`"
              class="principles-jump-item"
              :class="{ 'is-active': activeSlug === p.slug }"
              :title="p.title"
              :aria-label="p.ariaLabel"
              @click="jumpTo(p.slug, $event)"
            >
              {{ p.num }}
            </a>
          </div>
        </nav>

        <div class="principles-grid">
          <PrincipleCard v-for="p in principles" :key="p.slug" :principle="p" />
        </div>

        <div class="principles-foot">
          <div>
            <p class="catalog-foot-kicker">{{ t('读完了原则？') }}</p>
            <p class="catalog-foot-title">{{ t('看看它们在具体任务里长什么样。') }}</p>
          </div>
          <div class="principles-foot-actions">
            <RouterLink to="/skills/poteto-mode" class="btn btn-primary">{{ t('认识主入口') }} <span aria-hidden="true">→</span></RouterLink>
            <RouterLink to="/playbooks" class="btn btn-ghost">{{ t('浏览 Playbooks') }} <span aria-hidden="true">↗</span></RouterLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
