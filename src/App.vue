<script setup lang="ts">
import { ref } from 'vue'
import Aside from './components/layout/Aside.vue'
import Header from './components/layout/Header.vue'

const isSidebarOpen = ref(false)
</script>

<template>
  <div class="flex min-h-screen bg-gray-50 overflow-x-hidden">
    
    <Aside 
      :class="[
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full',
        'fixed md:static inset-y-0 left-0 z-40 w-64 bg-white border-r border-gray-100 transition-transform duration-300 ease-in-out md:translate-x-0'
      ]" 
    />

    <div v-if="isSidebarOpen" @click="isSidebarOpen = false" class="fixed inset-0 bg-black/40 z-30 md:hidden"></div>

    <div class="flex-1 flex flex-col min-w-0">
      <Header @toggle-sidebar="isSidebarOpen = true" />

      <!-- Asosiy maydon ichiga komponentni joylaymiz -->
      <main class="flex-1 p-4 md:p-8 overflow-y-auto">
         <router-view />
      </main>
    </div>

  </div>
</template>