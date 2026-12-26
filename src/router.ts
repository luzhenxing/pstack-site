import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../src/views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/skills', name: 'skills', component: () => import('./views/SkillsView.vue') },
    { path: '/skills/:slug', name: 'skill', component: () => import('./views/SkillDetailView.vue'), props: true },
    { path: '/playbooks', name: 'playbooks', component: () => import('./views/PlaybooksView.vue') },
    { path: '/playbooks/:slug', name: 'playbook', component: () => import('./views/PlaybookDetailView.vue'), props: true },
    { path: '/principles', name: 'principles', component: () => import('./views/PrinciplesView.vue') },
    { path: '/install', name: 'install', component: () => import('./views/InstallView.vue') },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('./views/NotFoundView.vue') },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, top: 96 }
    if (to.path !== from.path) return { top: 0 }
    return undefined
  },
})

export default router
