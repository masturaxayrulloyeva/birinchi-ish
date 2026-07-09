import { createRouter, createWebHistory } from 'vue-router'
import DashboardHome from '../components/DashboardHome.vue'
import TaskBoard from '../components/TaskBoard.vue' // <--- Yangi faylni olib keldik

const routes = [
  {
    path: '/',
    name: 'dashboard',
    component: DashboardHome
  },
  {
    path: '/task',
    name: 'task',
    component: TaskBoard // <--- Uni shu yerga ulaymiz
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router