<script setup lang="ts">
import { ref } from 'vue'
// Agarda komponentlar boshqa papkada bo'lsa, yo'lini tekshiring (masalan: '../components/Aside.vue')
import Aside from './components/layout/Aside.vue' 
import Header from './components/layout/Header.vue'

const isSidebarCollapsed = ref(true) 
</script>

<template>
  <div class="flex h-screen bg-[#FAFAFA] overflow-hidden">
    
    <!-- SIDEBAR -->
    <Aside 
      :is-collapsed="isSidebarCollapsed" 
      @toggle-sidebar="isSidebarCollapsed = !isSidebarCollapsed" 
    />

    <!-- ASOSIY KONTENT -->
    <div class="flex-1 flex flex-col overflow-hidden">
      
      <!-- HEADER -->
      <Header @toggle-sidebar="isSidebarCollapsed = !isSidebarCollapsed" />
      
      <!-- SAHIFALAR VIEW QISMI -->
      <main class="flex-1 overflow-x-hidden overflow-y-auto">
        <router-view />
      </main>

    </div>
  </div>
</template>