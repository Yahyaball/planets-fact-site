import { createRouter, createWebHistory } from 'vue-router'
import planetData from '../data/data.json'
import PlanetView from '@/views/PlanetView.vue'
import NotFound from '@/views/NotFound.vue'

const planetRoutes = planetData.map((p) => ({
  path: `/${p.name.toLowerCase()}`,
  name: p.name,
  component: PlanetView,
  props: { p },
}))

const routes = [
  {
    path: '/',
    redirect: `/${planetData[2]?.name.toLowerCase()}`,
  },
  ...planetRoutes,
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: NotFound,
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
