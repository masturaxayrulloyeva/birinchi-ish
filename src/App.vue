<template>
  <div class="flex bg-gray-50 min-h-screen font-sans antialiased text-gray-600">
    <Aside />

    <main class="flex-1 p-8">
      <p class="text-sm text-gray-400">Asosiy sahifa yuklanmoqda...</p>
    </main>
  </div>
</template>

<script setup lang="ts">
// Aside komponentini layout papkasidan chaqirib olamiz
import Aside from './components/layout/Aside.vue';
</script>