import { createRouter, createWebHistory } from 'vue-router'
import Button from '@/components/Button/Button.vue'
import Card from '@/components/Card/Card.vue'
import Dialog from '@/components/Dialog/Dialog.vue'
import Pager from '@/components/Pager/Pager.vue'
import Collapse from '@/components/Collapse/Collapse.vue'
import Tooltip from '@/components/Tooltip/Tooltip.vue'
import Dropdown from '@/components/Dropdown/Dropdown.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      redirect: '/icon',
      children: [
        {
          path: "/icon",
          name: "icon",
          component: () => import("@/views/IconView.vue")
        }, {
          path: "/button",
          name: "button",
          component: () => Button
        }, {
          path: "/card",
          name: "card",
          component: () => Card
        }, {
          path: "/dialog",
          name: "dialog",
          component: () => Dialog
        }, {
          path: "/pager",
          name: "pager",
          component: () => Pager
        }, {
          path: "/collapse",
          name: "collapse",
          component: () => Collapse
        }, {
          path: "/tooltip",
          name: "tooltip",
          component: () => Tooltip
        }, {
          path: "/dropdown",
          name: "dropdown",
          component: () => Dropdown
        }
      ],
    }
  ],
  linkActiveClass: 'active'
})

export default router
