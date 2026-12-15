import { createRouter, createWebHistory } from 'vue-router'
import planetData from '../data/data.json'
import PlanetView from '@/views/PlanetView.vue'
import NotFound from '@/views/NotFound.vue'

const planetRoutes = planetData.map((p) => ({
  path: `/${p.name.toLowerCase()}`,
  name: p.name,
  component: PlanetView,
  meta: { title: p.name },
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
    meta: { title: 'Not Found' },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

router.beforeEach((to) => {
  const { title } = to.meta
  const defaultTitle = 'Planets Fact Site'

  document.title = typeof title === 'string' ? `${title} - ${defaultTitle}` : defaultTitle
})

export default router
