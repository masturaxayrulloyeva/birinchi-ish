import { createRouter, createWebHistory } from 'vue-router'
import DashboardHome from '../components/DashboardHome.vue'
import TaskBoard from '../components/TaskBoard.vue'

const routes = [
  {
    path: '/',
    name: 'dashboard',
    component: DashboardHome
  },
  {
    path: '/task',
    name: 'task',
    component: TaskBoard
  },
  {
    path: '/projects',
    redirect: '/task'
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
