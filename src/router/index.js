import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(),
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  },
  routes: [
    { path: '/', name: 'home', component: HomeView },
    {
      path: '/about',
      name: 'about',
      component: () => import('@/views/AboutView.vue')
    },
    {
      path: '/hewan',
      name: 'animals',
      component: () => import('@/views/AnimalsView.vue')
    },
    {
      path: '/hewan/:slug',
      name: 'animal-detail',
      component: () => import('@/views/AnimalDetailView.vue')
    },
    {
      path: '/penyakit',
      name: 'diseases',
      component: () => import('@/views/DiseasesView.vue')
    },
    {
      path: '/penyakit/:slug',
      name: 'disease-detail',
      component: () => import('@/views/DiseaseDetailView.vue')
    },
    {
      path: '/tips',
      name: 'tips',
      component: () => import('@/views/TipsView.vue')
    },
    { path: '/:pathMatch(.*)*', redirect: '/' }
  ]
})

export default router
