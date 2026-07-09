<template>
  <div class="space-y-6">
    
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      <div class="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
        <div class="flex justify-between items-start">
          <div>
            <span class="text-xs font-semibold text-gray-400 uppercase">Monthly Flower Sales</span>
            <h3 class="text-xl font-bold text-gray-800">Sales Overview</h3>
          </div>
          <div class="text-right">
            <span class="text-xs font-semibold text-gray-400 block">Stock Level: Roses</span>
            <span class="text-sm font-bold text-emerald-500">85% Available</span>
          </div>
        </div>
        
        <div class="h-64">
          <apexchart 
            type="bar" 
            height="100%" 
            :options="salesChartOptions" 
            :series="salesChartSeries"
          ></apexchart>
        </div>
      </div>

      <div class="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
        <div>
          <span class="text-xs font-semibold text-gray-400 uppercase">Trends</span>
          <h3 class="text-xl font-bold text-gray-800">Customer Feedback</h3>
        </div>

        <div class="h-64">
          <apexchart 
            type="line" 
            height="100%" 
            :options="feedbackChartOptions" 
            :series="feedbackChartSeries"
          ></apexchart>
        </div>
      </div>

    </div>

    <div class="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
      <h3 class="text-lg font-bold text-gray-800">Recent Orders</h3>
      
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="border-b border-gray-100 text-xs font-bold text-gray-400 uppercase tracking-wider">
              <th class="pb-3 font-semibold">Profile</th>
              <th class="pb-3 font-semibold">Sales</th>
              <th class="pb-3 font-semibold">Order Date</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-50 text-sm text-gray-700 font-medium">
            <tr v-for="order in recentOrders" :key="order.name" class="hover:bg-gray-50/50 transition-colors">
              <td class="py-3.5 flex items-center gap-3">
                <div :class="['w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white', order.bgColor]">
                  {{ order.name[0] }}
                </div>
                <span class="text-gray-800 font-semibold">{{ order.name }}</span>
              </td>
              <td class="py-3.5 text-gray-500">Sales: {{ order.sales }}</td>
              <td class="py-3.5 text-gray-400">{{ order.date }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// --- 1. Sales Overview Grafik Sozlamalari ---
const salesChartSeries = ref([
  {
    name: 'Sales',
    data: [44, 55, 57, 56, 61, 58, 63, 60, 66]
  }
])

const salesChartOptions = ref({
  chart: {
    toolbar: { show: false },
    fontFamily: 'Plus Jakarta Sans, Inter, sans-serif'
  },
  colors: ['#059669'], // Esmerald yashil rang (Figmadagidek)
  plotOptions: {
    bar: {
      horizontal: false,
      columnWidth: '45%',
      borderRadius: 6
    }
  },
  dataLabels: { enabled: false },
  grid: {
    borderColor: '#f1f5f9',
    strokeDashArray: 4
  },
  xaxis: {
    categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
    axisBorder: { show: false },
    axisTicks: { show: false }
  }
})

// --- 2. Customer Feedback Grafik Sozlamalari ---
const feedbackChartSeries = ref([
  {
    name: 'Feedback Score',
    data: [10, 41, 35, 51, 49, 62, 69, 91, 148]
  }
])

const feedbackChartOptions = ref({
  chart: {
    toolbar: { show: false },
    fontFamily: 'Plus Jakarta Sans, Inter, sans-serif'
  },
  colors: ['#0284c7'], // Sky ko'k rang
  stroke: {
    curve: 'smooth',
    width: 3
  },
  grid: {
    borderColor: '#f1f5f9',
    strokeDashArray: 4
  },
  xaxis: {
    categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
    axisBorder: { show: false },
    axisTicks: { show: false }
  }
})

// --- 3. Recent Orders Ma'lumotlari ---
const recentOrders = ref([
  { name: 'Marila', sales: '15k', date: 'Feb 2026', bgColor: 'bg-purple-500' },
  { name: 'Rantra Mannon', sales: '15k', date: 'Feb 2026', bgColor: 'bg-teal-500' }
])
</script>