<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import PotatoMark from './PotatoMark.vue'
import LanguageToggle from './LanguageToggle.vue'
import { useTheme } from '../composables/useTheme'
import { useSearchDialog } from '../composables/useSearchDialog'
import { useI18n } from '../i18n'

const { theme, toggleTheme } = useTheme()
const { openSearch: openSearchDialog } = useSearchDialog()
const { t } = useI18n()
const route = useRoute()
const mobileOpen = ref(false)
const scrolled = ref(false)
const menuButtonRef = ref<HTMLButtonElement | null>(null)

const nav = computed(() => [
  { label: t('首页'), to: '/' },
  { label: 'Skills', to: '/skills' },
  { label: 'Playbooks', to: '/playbooks' },
  { label: t('原则'), to: '/principles' },
  { label: t('上手指南'), to: '/install' },
])

function onScroll() {
  scrolled.value = window.scrollY > 8
}

function closeMobileMenu(restoreFocus = false) {
  if (!mobileOpen.value) return
  mobileOpen.value = false
  if (restoreFocus) void nextTick(() => menuButtonRef.value?.focus({ preventScroll: true }))
}

function onMobileNavigate() {
  closeMobileMenu()
  void nextTick(() => document.getElementById('main')?.focus({ preventScroll: true }))
}

function openSearch() {
  closeMobileMenu()
  openSearchDialog()
}

function onGlobalKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && mobileOpen.value) {
    e.preventDefault()
    closeMobileMenu(true)
  }
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onGlobalKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onGlobalKeydown)
})

watch(
  () => route.fullPath,
  () => closeMobileMenu(),
)
</script>

<template>
  <header class="site-header" :class="{ 'is-scrolled': scrolled, 'is-open': mobileOpen }">
    <div class="wrap header-inner">
      <RouterLink to="/" class="brand" :aria-label="t('pstack 中文指南 · 首页')" @click="mobileOpen = false">
        <PotatoMark :size="34" />
        <span class="brand-text">
          <span class="brand-name">pstack</span>
          <span class="brand-divider" aria-hidden="true">/</span>
          <span class="brand-cn">{{ t('中文指南') }}</span>
        </span>
      </RouterLink>

      <nav class="main-nav" :aria-label="t('主导航')">
        <RouterLink
          v-for="item in nav"
          :key="item.to"
          :to="item.to"
          class="nav-link"
          :class="{ 'is-active': item.to === '/' ? route.path === '/' : route.path.startsWith(item.to) }"
        >
          {{ item.label }}
        </RouterLink>
      </nav>

      <div class="header-actions">
        <button type="button" class="search-trigger" :aria-label="t('搜索技能、Playbook 与原则')" @click="openSearch">
          <svg width="15" height="15" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <circle cx="8.6" cy="8.6" r="5.4" stroke="currentColor" stroke-width="1.7" />
            <path d="M12.8 12.8l4 4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
          </svg>
          <span class="search-label">{{ t('搜索') }}</span>
          <kbd>Ctrl K</kbd>
        </button>
        <LanguageToggle />
        <button
          type="button"
          class="icon-btn"
          :aria-label="theme === 'dark' ? t('切换到浅色模式') : t('切换到深色模式')"
          :title="theme === 'dark' ? t('切换到浅色模式') : t('切换到深色模式')"
          @click="toggleTheme"
        >
          <svg v-if="theme === 'dark'" width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <circle cx="10" cy="10" r="3.6" stroke="currentColor" stroke-width="1.6" />
            <path d="M10 2.2v1.6M10 16.2v1.6M2.2 10h1.6M16.2 10h1.6M4.5 4.5L5.6 5.6M14.4 14.4l1.1 1.1M15.5 4.5l-1.1 1.1M5.6 14.4l-1.1 1.1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
          </svg>
          <svg v-else width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M16.2 12.1A6.8 6.8 0 0 1 7.9 3.8a6.8 6.8 0 1 0 8.3 8.3Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
          </svg>
        </button>
        <button
          ref="menuButtonRef"
          type="button"
          class="icon-btn menu-btn"
          :aria-expanded="mobileOpen"
          aria-controls="mobile-nav"
          :aria-label="mobileOpen ? t('关闭菜单') : t('打开菜单')"
          @click="mobileOpen = !mobileOpen"
        >
          <svg v-if="!mobileOpen" width="19" height="19" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M3 5.5h14M3 10h14M3 14.5h14" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
          </svg>
          <svg v-else width="19" height="19" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M4.5 4.5l11 11M15.5 4.5l-11 11" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
          </svg>
        </button>
      </div>
    </div>

    <Transition name="menu">
      <nav v-if="mobileOpen" id="mobile-nav" class="mobile-nav" :aria-label="t('移动端导航')">
        <div class="wrap mobile-nav-inner">
          <RouterLink
            v-for="item in nav"
            :key="item.to"
            :to="item.to"
            class="mobile-nav-link"
            :class="{ 'is-active': item.to === '/' ? route.path === '/' : route.path.startsWith(item.to) }"
            @click="mobileOpen = false; onMobileNavigate()"
          >
            <span>{{ item.label }}</span>
            <span aria-hidden="true" class="mobile-nav-arrow">↗</span>
          </RouterLink>
        </div>
      </nav>
    </Transition>
  </header>
</template>
