<script setup lang="ts">
// Hodisalarni (emits) TypeScript uchun to'g'ri e'lon qilamiz
const emit = defineEmits<{
  (e: 'toggle-sidebar'): void
}>()
</script>

<template>
  <header class="h-20 bg-white border-b border-gray-100 flex items-center px-6 justify-between">
    
    <div class="flex items-center gap-4">
      <button 
        @click="$emit('toggle-sidebar')" 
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

    <div class="flex items-center gap-4">
      
      <button class="p-2 text-gray-500 hover:bg-gray-100 rounded-full relative">
        <span class="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 text-[10px] font-bold text-white rounded-full flex items-center justify-center">1</span>
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
      </button>

      <div class="flex items-center gap-3 border-l pl-4 border-gray-100">
        <img src="/logo.svg" alt="Admin Avatar" class="w-9 h-9 rounded-full object-cover aspect-square" />
        <div class="hidden sm:block text-left">
          <p class="text-sm font-semibold text-gray-800 leading-tight">Admin</p>
          <p class="text-xs text-gray-400">Users Namemoma</p>
        </div>
        <svg class="w-4 h-4 text-gray-400 hidden sm:block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
        </svg>
      </div>

    </div>
  </header>
</template>