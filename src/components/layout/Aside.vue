<template>
  <aside class="w-64 h-screen bg-white border-r border-gray-100 p-6 flex flex-col gap-6 select-none">
    
    <div class="flex items-center gap-3 px-2 py-1">
      <div class="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-white font-bold text-lg shadow-sm">
        F
      </div>
      <span class="text-xl font-bold tracking-wider text-gray-800">FLOWER</span>
    </div>

    <div class="relative px-1">
      <span class="absolute inset-y-0 left-4 flex items-center text-gray-400">
        🔍
      </span>
      <input 
        type="text" 
        placeholder="Search anything" 
        class="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-transparent rounded-xl text-sm placeholder-gray-400 focus:outline-none focus:bg-white focus:border-emerald-500 transition-all duration-200"
      />
    </div>

    <div class="flex flex-col gap-6 flex-1 overflow-y-auto mt-2">
      <div>
        <span class="text-[11px] font-bold tracking-widest text-gray-400 uppercase px-3 block mb-3">
          Main Menu
        </span>

        <nav class="flex flex-col gap-1">
          <button 
            v-for="item in menuItems" 
            :key="item.name"
            :class="[
              'w-full flex items-center justify-between px-3 py-3 rounded-xl text-sm font-medium transition-all duration-200 group focus:outline-none',
              item.isActive 
                ? 'bg-emerald-50 text-emerald-600 font-semibold' 
                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-800'
            ]"
          >
            <div class="flex items-center gap-3">
              <span class="text-base filter grayscale group-hover:grayscale-0 transition-all" :class="{ 'grayscale-0': item.isActive }">
                {{ item.icon }}
              </span>
              <span>{{ item.name }}</span>
            </div>

            <span 
              v-if="item.badge" 
              class="px-2 py-0.5 text-xxs font-bold text-white bg-rose-500 rounded-full min-w-[18px] text-center"
            >
              {{ item.badge }}
            </span>
          </button>
        </nav>
      </div>
    </div>

  </aside>
</template>

<script setup lang="ts">
import { ref } from 'vue';

// Menyuning har bir elementi uchun qat'iy ma'lumot turi (Interface)
interface MenuItem {
  name: string;
  icon: string;
  isActive: boolean;
  badge?: number; // Ixtiyoriy qizil raqamlar uchun
}

// Figma dizaynidagi menyular ro'yxati
const menuItems = ref<MenuItem[]>([
  { name: 'Dashboard', icon: '📊', isActive: false },
  { name: 'E-Commerce', icon: '🛒', isActive: false },
  { name: 'Calendar', icon: '📅', isActive: false },
  { name: 'Mail', icon: '✉️', isActive: false, badge: 8 },
  { name: 'Task', icon: '📝', isActive: true }, // Dizaynda yashil rangda aktiv turibdi
  { name: 'Projects', icon: '📂', isActive: false },
  { name: 'File Manager', icon: '🗂️', isActive: false },
  { name: 'Notes', icon: '📓', isActive: false },
  { name: 'Contacts', icon: '📇', isActive: false },
]);
</script>