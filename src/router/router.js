import { createWebHistory, createRouter } from 'vue-router'

import Home from '../views/Home.vue'
import Customize from '../views/Customize.vue'

const routes = [
  { path: '', component: Home },
  { path: '/customize', component: Customize },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router;