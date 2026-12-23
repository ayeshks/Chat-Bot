import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import EmbedView from '../views/EmbedView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },
  {
    path: '/embed',
    name: 'embed',
    component: EmbedView,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
