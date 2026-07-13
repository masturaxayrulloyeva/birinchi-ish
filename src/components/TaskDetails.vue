<template>
  <!-- Orqa fonni xiralashtiruvchi qatlam (Overlay) -->
  <div 
    v-if="isOpen" 
    class="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 transition-opacity"
    @click="$emit('close')"
  ></div>

  <!-- O'ng tarafdagi Panel -->
  <aside 
    :class="[
      'fixed top-0 right-0 h-screen w-full sm:w-[450px] bg-white shadow-2xl z-50 transition-transform duration-300 ease-in-out flex flex-col',
      isOpen ? 'translate-x-0' : 'translate-x-full'
    ]"
  >
    <!-- Yuqori qism (Header) -->
    <div class="p-6 border-b border-gray-100 flex items-center justify-between">
      <div class="flex items-center gap-2">
        <span class="px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-50 text-emerald-700">
          {{ task?.project || 'Project' }}
        </span>
      </div>
      <button 
        @click="$emit('close')" 
        class="p-2 hover:bg-gray-50 rounded-lg text-gray-400 hover:text-gray-600 transition-colors"
      >
        ✕
      </button>
    </div>

    <!-- Markaziy qism (Kontent) -->
    <div class="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
      <!-- Vazifa nomi -->
      <div>
        <h2 class="text-xl font-bold text-gray-800">{{ task?.title || 'Vazifa tanlanmagan' }}</h2>
        <p class="text-sm text-gray-400 mt-1">Yaratilgan sana: {{ task?.date || 'Bugun' }}</p>
      </div>

      <!-- Tavsif (Description) -->
      <div class="flex flex-col gap-2">
        <span class="text-xs font-bold uppercase tracking-wider text-gray-400">Tavsif</span>
        <p class="text-sm text-gray-600 leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-100">
          {{ task?.description || 'Bu vazifa uchun qo\'shimcha ma\'lumot kiritilmagan.' }}
        </p>
      </div>

      <!-- Mas'ul shaxslar (Assignees) -->
      <div class="flex flex-col gap-2">
        <span class="text-xs font-bold uppercase tracking-wider text-gray-400">Mas'ullar</span>
        <div class="flex items-center gap-3">
          <div class="flex -space-x-2">
            <div class="w-8 h-8 rounded-full bg-indigo-500 text-white flex items-center justify-center text-xs font-semibold border-2 border-white">A</div>
            <div class="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-semibold border-2 border-white">B</div>
          </div>
          <span class="text-sm text-gray-600">Alisher v.b.</span>
        </div>
      </div>
    </div>

    <!-- Pastki qism (Actions) -->
    <div class="p-6 border-t border-gray-100 bg-gray-50/50 flex gap-3">
      <button 
        @click="$emit('complete', task?.id)"
        class="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-xl text-sm transition-colors shadow-sm shadow-emerald-200"
      >
        ✓ Yakunlash
      </button>
      <button 
        @click="$emit('close')"
        class="px-5 py-3 border border-gray-200 hover:bg-gray-100 text-gray-600 font-medium rounded-xl text-sm transition-colors"
      >
        Yopish
      </button>
    </div>
  </aside>
</template>

<script setup lang="ts">
interface Task {
  id: number
  title: string
  project: string
  description: string
  date: string
  status: string
}

defineProps<{
  isOpen: boolean
  task: Task | null
}>()

defineEmits<{
  (e: 'close'): void
  (e: 'complete', id: number | undefined): void
}>()
</script>