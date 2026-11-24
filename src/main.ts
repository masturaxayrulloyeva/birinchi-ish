import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './style.css'

// Toastify CSS
import 'vue3-toastify/dist/index.css'

// ApexCharts ni import qilamiz
import VueApexCharts from 'vue3-apexcharts'

const app = createApp(App)

app.use(router)
// Loyihaga global miqyosda qo'shamiz
app.use(VueApexCharts)

app.mount('#app')
