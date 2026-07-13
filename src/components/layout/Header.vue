<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

// Hodisalarni (emits) TypeScript uchun e'lon qilamiz
const emit = defineEmits<{
  (e: 'toggle-sidebar'): void
}>()

// Ochilib yopilish holatlari (State)
const isNotificationOpen = ref(false)
const isProfileOpen = ref(false)

// Tashqariga bosilganda dropdownlarni yopish funksiyasi
const closeDropdowns = () => {
  isNotificationOpen.value = false
  isProfileOpen.value = false
}

// Tashqi bosishni kuzatish
onMounted(() => {
  window.addEventListener('click', closeDropdowns)
})

onUnmounted(() => {
  window.removeEventListener('click', closeDropdowns)
})
</script>

<template>
  <header class="h-20 bg-white border-b border-gray-100 flex items-center px-6 justify-between relative z-50">
    
    <!-- CHAP QISM: LOGO/TITLE -->
    <div class="flex items-center gap-4">
      <button 
        @click.stop="$emit('toggle-sidebar')" 
        class="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-lg md:hidden"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
      
      <div>
        <p class="text-xs text-gray-400 font-medium uppercase tracking-wider hidden md:block">Project</p>
        <h1 class="text-xl font-bold text-gray-800">FLOWER Dashboard</h1>
      </div>
    </div>

    <!-- O'NG QISM: BILDIRISHNOMALAR VA PROFIL -->
    <div class="flex items-center gap-4">
      
      <!-- BILDIRISHNOMA (QO'NG'IROQCHA) -->
      <div class="relative">
        <button 
          @click.stop="isNotificationOpen = !isNotificationOpen; isProfileOpen = false"
          class="p-2 text-gray-500 hover:bg-gray-100 rounded-full relative transition-colors"
        >
          <span class="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 text-[10px] font-bold text-white rounded-full flex items-center justify-center">1</span>
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
        </button>

        <!-- Bildirishnomalar Oynasi (Dropdown) -->
        <div 
          v-if="isNotificationOpen" 
          @click.stop
          class="absolute right-0 mt-2 w-80 bg-white border border-gray-100 rounded-2xl shadow-xl py-2 z-50 text-left"
        >
          <div class="px-4 py-2 border-b border-gray-50 flex justify-between items-center">
            <span class="font-bold text-sm text-gray-800">Bildirishnomalar</span>
            <span class="text-[10px] bg-red-50 text-red-500 font-bold px-2 py-0.5 rounded-full">Yangi 1 ta</span>
          </div>
          <div class="divide-y divide-gray-50 max-h-60 overflow-y-auto">
            <div class="p-4 hover:bg-slate-50 transition-colors cursor-pointer flex gap-3 items-start">
              <div class="w-2 h-2 rounded-full bg-blue-500 mt-1.5 shrink-0"></div>
              <div>
                <p class="text-xs font-semibold text-gray-700">Yangi vazifa biriktirildi!</p>
                <p class="text-[11px] text-gray-400 mt-0.5">"Brand Logo Design" vazifasi sizga yuklatildi.</p>
                <span class="text-[10px] text-gray-400 block mt-1">Hozirginja</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- FOYDALANUVCHI PROFILI (USER) -->
      <div class="relative">
        <div 
          @click.stop="isProfileOpen = !isProfileOpen; isNotificationOpen = false"
          class="flex items-center gap-3 border-l pl-4 border-gray-100 cursor-pointer select-none group"
        >
          <img src="/logo.svg" alt="Admin Avatar" class="w-9 h-9 rounded-full object-cover aspect-square border border-gray-100" />
          <div class="hidden sm:block text-left">
            <p class="text-sm font-semibold text-gray-800 leading-tight group-hover:text-gray-600 transition-colors">Admin</p>
            <p class="text-xs text-gray-400">Users Namemoma</p>
          </div>
          <svg 
            class="w-4 h-4 text-gray-400 hidden sm:block transition-transform duration-200" 
            :class="{ 'rotate-180': isProfileOpen }"
            fill="none" stroke="currentColor" viewBox="0 0 24 24"
          >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>

        <!-- Profil Ma'lumotlari Oynasi (Dropdown) -->
        <div 
          v-if="isProfileOpen" 
          @click.stop
          class="absolute right-0 mt-2 w-72 bg-white border border-gray-100 rounded-2xl shadow-xl p-4 z-50 text-left space-y-3"
        >
          <!-- User Haqida Qisqacha -->
          <div class="flex items-center gap-3 pb-3 border-b border-gray-50">
            <div class="w-12 h-12 rounded-xl bg-gradient-to-tr from-amber-400 to-rose-400 flex items-center justify-center text-white font-bold text-lg shadow-sm">
              AD
            </div>
            <div>
              <h4 class="font-bold text-sm text-gray-800">Admin</h4>
              <p class="text-xs text-gray-400">admin@flower.com</p>
            </div>
          </div>

          <!-- To'liq ma'lumotlar ro'yxati -->
          <div class="space-y-2 text-xs text-gray-600">
            <div class="flex justify-between py-1">
              <span class="text-gray-400 font-medium">Foydalanuvchi:</span>
              <span class="font-semibold text-gray-800">Namemoma</span>
            </div>
            <div class="flex justify-between py-1">
              <span class="text-gray-400 font-medium">Rol:</span>
              <span class="px-2 py-0.5 bg-purple-50 text-purple-600 font-bold rounded-md text-[10px]">Super Admin</span>
            </div>
            <div class="flex justify-between py-1">
              <span class="text-gray-400 font-medium">Bo'lim:</span>
              <span class="font-semibold text-gray-800">Design & Dev</span>
            </div>
          </div>

          <!-- Harakatlar tugmasi -->
          <div class="pt-2 border-t border-gray-50 flex flex-col gap-1">
            <button class="w-full text-left px-3 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-50 rounded-xl transition-colors">
              ⚙ Sozlamalar
            </button>
            <button class="w-full text-left px-3 py-2 text-xs font-semibold text-red-500 hover:bg-red-50 rounded-xl transition-colors">
              🚪 Chiqish
            </button>
          </div>
        </div>
      </div>

    </div>
  </header>
</template>