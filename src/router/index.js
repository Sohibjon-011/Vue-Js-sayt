import { createMemoryHistory, createRouter } from 'vue-router'

import VueJs from '../pages/VueJs.vue'
import Router from '../pages/Router.vue'
import Renderings from '../pages/Renderings.vue'
import EventListener from '../pages/EventListener.vue'
import AtributeBind from '../pages/AtributeBind.vue'

const routes = [
  { path: '/', component: VueJs },
  { path: '/router', component: Router },
  { path: '/renderings', component: Renderings },
  { path: '/event-listener', component: EventListener },
  { path: '/atribute-bind', component: AtributeBind },
]

const router = createRouter({
  history: createMemoryHistory(),
  routes,
})

export default router
