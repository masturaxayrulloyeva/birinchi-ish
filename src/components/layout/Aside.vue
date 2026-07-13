<template>
  <aside 
    :class="[
      'h-screen bg-white border-r border-gray-100 p-4 flex flex-col gap-6 select-none transition-all duration-300',
      isCollapsed ? 'w-20' : 'w-64'
    ]"
  >
    <!-- LOGO QISMI -->
    <div :class="['flex items-center gap-3 py-1', isCollapsed ? 'justify-center' : 'px-2']">
      <img src="/logo.svg" alt="Flower Logo" class="w-9 h-9 rounded-full object-cover aspect-square flex-shrink-0" />
      <span v-if="!isCollapsed" class="text-xl font-bold tracking-wider text-gray-800 transition-all duration-200">FLOWER</span>
    </div>

    <!-- QIDIRUV PANEL (Faqat to'liq ochiqligida ko'rinadi) -->
    <div v-if="!isCollapsed" class="relative px-1 transition-all duration-200">
      <span class="absolute inset-y-0 left-4 flex items-center text-gray-400">🔍</span>
      <input 
        v-model="searchQuery"
        type="text" 
        placeholder="Search anything" 
        class="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-transparent rounded-xl text-sm placeholder-gray-400 focus:outline-none focus:bg-white focus:border-emerald-500 transition-all duration-200"
      />
    </div>
    <!-- Kichrayganda shunchaki qidiruv belgisi (vizual chiroyli turishi uchun) -->
    <div v-else class="flex justify-center text-gray-400 py-1 cursor-pointer" @click="$emit('toggle-sidebar')" title="Qidirish">
      🔍
    </div>

    <!-- MENYU RO'YXATI -->
    <div class="flex flex-col gap-6 flex-1 overflow-y-auto mt-2">
      <div>
        <span 
          v-if="!isCollapsed" 
          class="text-[11px] font-bold tracking-widest text-gray-400 uppercase px-3 block mb-3 transition-all duration-200"
        >
          Main Menu
        </span>

        <nav class="flex flex-col gap-1">
          <router-link 
            v-for="item in filteredMenuItems" 
            :key="item.name"
            :to="item.path"
            :title="isCollapsed ? item.name : ''"
            :class="[
              'w-full flex items-center rounded-xl text-sm font-medium transition-all duration-200 group focus:outline-none text-gray-500 hover:bg-gray-50 hover:text-gray-800 py-3',
              isCollapsed ? 'justify-center px-0' : 'justify-between px-3'
            ]"
            exact-active-class="bg-emerald-50 text-emerald-600 font-semibold"
          >
            <div class="flex items-center gap-3">
              <span class="text-base filter grayscale group-hover:grayscale-0 transition-all">
                {{ item.icon }}
              </span>
              <span v-if="!isCollapsed" class="transition-all duration-200">{{ item.name }}</span>
            </div>

            <span 
              v-if="item.badge && !isCollapsed" 
              class="px-2 py-0.5 text-xxs font-bold text-white bg-rose-500 rounded-full min-w-[18px] text-center"
            >
              {{ item.badge }}
            </span>
            <!-- Kichrayganda bildirishnoma belgisi (kichik nuqta) -->
            <span 
              v-if="item.badge && isCollapsed" 
              class="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full"
            ></span>
          </router-link>
        </nav>

        <div v-if="filteredMenuItems.length === 0 && !isCollapsed" class="text-center py-8 text-xs text-gray-400">
          Natija topilmadi 😕
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

// Ota-onadan keladigan holat: isCollapsed true bo'lsa - rasmda ko'ringan ixcham holat bo'ladi
defineProps<{
  isCollapsed: boolean
}>()

defineEmits<{
  (e: 'toggle-sidebar'): void
}>()

interface MenuItem {
  name: string
  icon: string
  path: string
  badge?: number
}

const searchQuery = ref('')

const menuItems = ref<MenuItem[]>([
  { name: 'Dashboard', icon: '📊', path: '/' },
  { name: 'E-Commerce', icon: '🛒', path: '/ecommerce' },
  { name: 'Calendar', icon: '📅', path: '/calendar' },
  { name: 'Mail', icon: '✉️', path: '/mail', badge: 8 },
  { name: 'Task', icon: '📝', path: '/task' },
  { name: 'Projects', icon: '📂', path: '/projects' },
  { name: 'File Manager', icon: '🗂️', path: '/files' },
  { name: 'Notes', icon: '📓', path: '/notes' },
  { name: 'Contacts', icon: '📇', path: '/contacts' },
])

const filteredMenuItems = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  if (!query) return menuItems.value
  return menuItems.value.filter(item => item.name.toLowerCase().includes(query))
})
</script>