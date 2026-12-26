<script setup lang="ts">
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import SearchDialog from './components/SearchDialog.vue'
import { useSearchDialog } from './composables/useSearchDialog'
import { useI18n } from './i18n'

const { t } = useI18n()
const { open: searchOpen } = useSearchDialog()
</script>

<template>
  <a class="skip-link" href="#main">{{ t('跳到主要内容') }}</a>
  <div class="app-shell" :inert="searchOpen || undefined">
    <SiteHeader />
    <main id="main" class="site-main" tabindex="-1">
      <RouterView v-slot="{ Component }">
        <component :is="Component" />
      </RouterView>
    </main>
    <SiteFooter />
    <SearchDialog />
  </div>
</template>
