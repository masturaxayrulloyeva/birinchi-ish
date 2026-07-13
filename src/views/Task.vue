<template>
  <div class="p-6 max-w-4xl mx-auto">
    <h1 class="text-2xl font-bold text-gray-800 mb-6">Mening Vazifalarim</h1>

    <!-- Vazifalar ro'yxati -->
    <div class="flex flex-col gap-3">
      <div 
        v-for="task in myTasks" 
        :key="task.id"
        @click="openTaskDetails(task)"
        class="p-4 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-all cursor-pointer flex justify-between items-center group"
      >
        <div>
          <h3 class="font-medium text-gray-800 group-hover:text-emerald-600 transition-colors">{{ task.title }}</h3>
          <span class="text-xs text-gray-400">{{ task.project }}</span>
        </div>
        <span class="text-xs text-gray-400">Ko'rish ➔</span>
      </div>
    </div>

    <!-- O'NG PANELDAGI TAFSILOTLAR (DRAWER) -->
    <TaskDetails 
      :is-open="isDrawerOpen" 
      :task="selectedTask" 
      @close="closeTaskDetails"
      @complete="handleTaskComplete"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import TaskDetails from '../components/TaskDetails.vue' // Fayl yo'li to'g'ri ekanligini tekshiring

// Reaktiv o'zgaruvchilar
const isDrawerOpen = ref(false)
const selectedTask = ref<any>(null)

// Test rejimida ko'rishimiz uchun vazifalar ro'yxati
const myTasks = ref([
  { 
    id: 1, 
    title: 'Dashboard UI dizaynini yakunlash', 
    project: 'Flower App', 
    description: 'Figma-dagi barcha o\'zgarishlarni tekshirib, yakuniy dizaynni dasturchilarga topshirish kerak.', 
    date: '13.07.2026', 
    status: 'pending' 
  },
  { 
    id: 2, 
    title: 'Supabase ma\'lumotlar bazasini ulash', 
    project: 'Backend', 
    description: 'Admin panel uchun real-time databasedan foydalangan holda ulanish modullarini yozish.', 
    date: '12.07.2026', 
    status: 'pending' 
  },
])

// 1. Panelni ochish funksiyasi
const openTaskDetails = (task: any) => {
  selectedTask.value = task
  isDrawerOpen.value = true
}

// 2. PANELNI YOPISH FUNKSIYASI (Siz so'ragan to'liq qism)
const closeTaskDetails = () => {
  isDrawerOpen.value = false // Panelni berkitadi
  selectedTask.value = null  // Tanlangan vazifani xotiradan o'chiradi
}

// 3. Yakunlash tugmasi bosilganda ishlaydigan funksiya
const handleTaskComplete = (id: number | undefined) => {
  alert(`Vazifa #${id} muvaffaqiyatli yakunlandi!`)
  closeTaskDetails() // Vazifa yakunlangach ham panelni yopib yuboramiz
}
</script>