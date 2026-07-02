import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import formView from '@/views/formView.vue'
import stateView from '@/views/stateView.vue'
import nameApiView from '@/views/nameApiView.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/form',
      name: 'form',
      component: formView,
    },
    {
      path: '/state',
      name: 'state',
      component: stateView,
    },
    {
      path: '/api',
      name: 'api',
      component: nameApiView,
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue'),
    },
  ],
})

export default router
