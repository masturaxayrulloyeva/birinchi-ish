<script setup lang="ts">
import { ref } from 'vue'
import type { BoardColumn, BoardVersion, TaskCard } from '../types/kanban'

// --- 1. SKELET VA HOLATLAR (STATE) ---
const currentVersion = ref<BoardVersion>('V1')
const isModalOpen = ref(false)
const selectedTask = ref<TaskCard | null>(null)

// Figma dizayniga mos keladigan soxta ma'lumotlar (Mock Data)
const columns = ref<BoardColumn[]>([
  {
    id: 'todo',
    title: 'ToDo',
    color: 'bg-blue-500',
    tasks: [
      { 
        id: '1', 
        title: 'Brand Logo Design', 
        description: 'Make a redesign of the logo in corporate brand colors.', 
        dueDate: 'Jun 17', 
        tags: [{ text: 'Design', color: 'bg-emerald-500' }], 
        members: ['AT'], 
        subtasksCount: 4, 
        subtasksCompleted: 3, 
        attachmentsCount: 2, 
        commentsCount: 5 
      },
      { 
        id: '2', 
        title: 'Wireframe for App', 
        description: 'Create interactive prototype for dashboard.', 
        dueDate: 'Jun 17', 
        tags: [{ text: 'Design', color: 'bg-emerald-500' }, { text: 'Frontend', color: 'bg-cyan-500' }], 
        members: ['AT', 'SB'], 
        subtasksCount: 2, 
        subtasksCompleted: 0, 
        attachmentsCount: 1, 
        commentsCount: 1 
      }
    ]
  },
  {
    id: 'inprogress',
    title: 'In Progress',
    color: 'bg-amber-500',
    tasks: [
      { 
        id: '3', 
        title: 'Template Progress', 
        description: 'We need to develop several options for dashboard theme...', 
        dueDate: 'Jun 17', 
        tags: [{ text: 'Frontend', color: 'bg-cyan-500' }], 
        members: ['SB', 'HW'], 
        subtasksCount: 5, 
        subtasksCompleted: 4, 
        attachmentsCount: 3, 
        commentsCount: 8 
      }
    ]
  },
  {
    id: 'completed',
    title: 'Completed',
    color: 'bg-emerald-500',
    tasks: [
      { 
        id: '4', 
        title: 'Refresh Photo Slider', 
        description: 'Optimize animations and update core image assets.', 
        dueDate: 'Jun 17', 
        tags: [{ text: 'Frontend', color: 'bg-cyan-500' }], 
        members: ['AT'], 
        subtasksCount: 0, 
        subtasksCompleted: 0, 
        attachmentsCount: 0, 
        commentsCount: 0 
      }
    ]
  }
])

// --- 2. FUNKSIYALAR (FUNCTIONS) ---
const changeVersion = (version: BoardVersion) => {
  currentVersion.value = version
}

const openTaskModal = (task: TaskCard) => {
  selectedTask.value = task
  isModalOpen.value = true
}

// --- MODAL ICHIDAGI INTERAKTIV ELEMENTLAR ---
interface Subtask {
  id: string
  text: string
  completed: boolean
}

interface Attachment {
  id: string
  name: string
  size: string
  type: 'png' | 'zip'
}

interface Comment {
  id: string
  user: string
  text: string
  time: string
}

// Har bir vazifa uchun alohida ma'lumotlar (Figma asosida)
const activeSubtasks = ref<Subtask[]>([
  { id: 's1', text: 'Create initial sketches', completed: true },
  { id: 's2', text: 'Refine vector shapes', completed: true },
  { id: 's3', text: 'Select corporate typography', completed: true },
  { id: 's4', text: 'Prepare final export formats (SVG, PNG)', completed: false }
])

const activeAttachments = ref<Attachment[]>([
  { id: 'a1', name: 'brand-guidelines.zip', size: '14.2 MB', type: 'zip' },
  { id: 'a2', name: 'logo-draft-v2.png', size: '4.8 MB', type: 'png' }
])

const activeComments = ref<Comment[]>([
  { id: 'c1', user: 'Sardor Bakayev', text: 'Znak zo‘r chiqibdi, lekin shriftini biroz qalinlashtirsakmikin?', time: '2 hours ago' },
  { id: 'c2', user: 'Hasan Vohidov', text: 'Ranglar kombinatsiyasi ajoyib tanlangan.', time: '1 hour ago' }
])

const newCommentText = ref('')

// --- INTERAKTIV FUNKSIYALAR ---

// Subtask holatini o'zgartirish va asosiy kartadagi hisoblagichni yangilash
const toggleSubtask = (subtask: Subtask) => {
  subtask.completed = !subtask.completed
  if (selectedTask.value) {
    const total = activeSubtasks.value.length
    const completed = activeSubtasks.value.filter(s => s.completed).length
    selectedTask.value.subtasksCount = total
    selectedTask.value.subtasksCompleted = completed
  }
}

// Subtaskni butunlay o'chirish (Trash icon orqali)
const deleteSubtask = (id: string) => {
  activeSubtasks.value = activeSubtasks.value.filter(s => s.id !== id)
  if (selectedTask.value) {
    selectedTask.value.subtasksCount = activeSubtasks.value.length
    selectedTask.value.subtasksCompleted = activeSubtasks.value.filter(s => s.completed).length
  }
}

// Biriktirilgan faylni o'chirish (Trash icon orqali)
const deleteAttachment = (id: string) => {
  activeAttachments.value = activeAttachments.value.filter(a => a.id !== id)
  if (selectedTask.value) {
    selectedTask.value.attachmentsCount = activeAttachments.value.length
  }
}

// Yangi kommentariya yozish
const submitComment = () => {
  if (!newCommentText.value.trim()) return
  
  activeComments.value.push({
    id: 'c_' + Date.now(),
    user: 'ArtTemplate',
    text: newCommentText.value.trim(),
    time: 'Just now'
  })
  
  if (selectedTask.value) {
    selectedTask.value.commentsCount = activeComments.value.length
  }
  newCommentText.value = ''
}

const closeModal = () => {
  isModalOpen.value = false
  selectedTask.value = null
  newCommentText.value = ''
}
</script>

<template>
  <div class="p-6 max-w-[1600px] mx-auto mt-16 relative font-sans">
    
    <!-- --- HEADER (Versiyalar tugmasi bilan) --- -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
      <div>
        <h1 class="text-2xl font-bold text-slate-800 tracking-tight">Design Plan</h1>
        <p class="text-sm text-slate-500">Loyihangiz ustida vizual ishlang</p>
      </div>

      <!-- V1, V2, V3 o'tkazgich -->
      <div class="bg-slate-100 p-1 rounded-xl flex items-center gap-1 shadow-inner self-start sm:self-auto">
        <button 
          v-for="v in ['V1', 'V2', 'V3'] as BoardVersion[]" 
          :key="v"
          @click="changeVersion(v)"
          :class="[
            'px-4 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200',
            currentVersion === v ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-800'
          ]"
        >
          {{ v }}
        </button>
      </div>
    </div>

    <!-- --- KANBAN DOSTALARI (GRID) --- -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
      <div 
        v-for="column in columns" 
        :key="column.id"
        class="bg-slate-50/80 border border-slate-100 rounded-2xl p-4 flex flex-col gap-4"
        :class="currentVersion === 'V3' ? 'border-t-4 ' + column.color.replace('bg-', 'border-') : ''"
      >
        <!-- Ustun sarlavhasi -->
        <div class="flex items-center justify-between px-1">
          <div class="flex items-center gap-2">
            <span v-if="currentVersion !== 'V3'" :class="['w-2.5 h-2.5 rounded-full', column.color]"></span>
            <h3 class="font-bold text-slate-800 text-sm tracking-wide">
              {{ column.title }} 
              <span class="text-xs font-normal text-slate-400 ml-1">({{ column.tasks.length }})</span>
            </h3>
          </div>
        </div>

        <!-- Kartochkalar ro'yxati -->
        <div class="flex flex-col gap-3 min-h-[200px]">
          <div 
            v-for="task in column.tasks" 
            :key="task.id"
            @click="openTaskModal(task)"
            class="bg-white border border-slate-100 rounded-xl p-4 shadow-sm hover:shadow-md hover:border-indigo-100 transition-all duration-200 cursor-pointer group"
          >
            <!-- Taglar -->
            <div class="flex flex-wrap gap-1.5 mb-3">
              <span v-for="tag in task.tags" :key="tag.text" :class="['px-2 py-0.5 rounded-md text-[10px] font-bold text-white shadow-sm', tag.color]">
                {{ tag.text }}
              </span>
            </div>

            <!-- Sarlavha va tavsif -->
            <h4 class="font-semibold text-slate-800 text-sm group-hover:text-indigo-600 transition-colors mb-1">
              {{ task.title }}
            </h4>
            <p v-if="task.description" class="text-xs text-slate-400 line-clamp-1 mb-3">
              {{ task.description }}
            </p>

            <!-- Pastki qism: Sana, Hisoblagichlar va Avatarlar -->
            <div class="flex items-center justify-between pt-2 border-t border-slate-50 text-slate-400 text-[11px]">
              
              <!-- Chap tomon: Sana va Ikonkalar -->
              <div class="flex items-center gap-3">
                <span class="flex items-center gap-1 text-slate-500 font-medium">
                  <svg class="w-3.5 h-3.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                  {{ task.dueDate }}
                </span>

                <!-- Subtasklar hisoblagichi (faqat mavjud bo'lsa) -->
                <span v-if="task.subtasksCount > 0" class="flex items-center gap-0.5" title="Subtasks">
                  <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>
                  {{ task.subtasksCompleted }}/{{ task.subtasksCount }}
                </span>

                <!-- Kommentlar hisoblagichi -->
                <span v-if="task.commentsCount > 0" class="flex items-center gap-0.5" title="Comments">
                  <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                  {{ task.commentsCount }}
                </span>
              </div>

              <!-- O'ng tomon: Avatarlar -->
              <div class="flex -space-x-1.5 overflow-hidden">
                <div v-for="member in task.members" :key="member" class="w-5 h-5 rounded-full bg-slate-200 border border-white flex items-center justify-center text-[9px] font-bold text-slate-600 shadow-sm">
                  {{ member }}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- --- 3. DYNAMIC TASK DETAILS MODAL (Figma dizayndagi oyna) --- -->
    <div v-if="isModalOpen && selectedTask" class="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <!-- Orqa fon xiralashishi (Backdrop) -->
      <div @click="closeModal" class="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"></div>
      
      <!-- Oynaning markaziy bloki (Balandligi moslashuvchan, ichi skrol bo'ladi) -->
      <div class="bg-white rounded-2xl w-full max-w-2xl shadow-2xl relative z-10 border border-slate-100 flex flex-col max-h-[90vh] overflow-hidden transform transition-all animate-in fade-in zoom-in-95 duration-200">
        
        <!-- Modal Header -->
        <div class="p-6 border-b border-slate-100 flex items-start justify-between bg-slate-50/50">
          <div>
            <div class="flex flex-wrap gap-1.5 mb-2">
              <span v-for="tag in selectedTask.tags" :key="tag.text" :class="['px-2 py-0.5 rounded-md text-[10px] font-bold text-white tracking-wide shadow-sm', tag.color]">
                {{ tag.text }}
              </span>
            </div>
            <h2 class="text-xl font-bold text-slate-900 tracking-tight pr-8">
              {{ selectedTask.title }}
            </h2>
          </div>
          <!-- Yopish 'x' tugmasi -->
          <button @click="closeModal" class="text-slate-400 hover:text-slate-600 p-1.5 rounded-xl hover:bg-slate-100 transition-colors">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <!-- Scroll bo'ladigan asosiy qism -->
        <div class="p-6 overflow-y-auto space-y-6 flex-1">
          
          <!-- 1. Tavsif (Description) -->
          <div>
            <h3 class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Description</h3>
            <p class="text-sm text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100/80">
              {{ selectedTask.description || 'Bu topshiriq uchun qo\'shmcha tavsif kiritilmagan.' }}
            </p>
          </div>

          <!-- 2. Cheklist (Subtasks) -->
          <div>
            <div class="flex items-center justify-between mb-3">
              <h3 class="text-xs font-bold text-slate-400 uppercase tracking-wider">Checklist (Subtasks)</h3>
              <span class="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">
                {{ selectedTask.subtasksCompleted }}/{{ selectedTask.subtasksCount }}
              </span>
            </div>
            <div class="space-y-2">
              <div v-for="subtask in activeSubtasks" :key="subtask.id" class="flex items-center justify-between p-2.5 rounded-xl bg-white border border-slate-100 shadow-sm group/item">
                <label class="flex items-center gap-3 cursor-pointer select-none flex-1">
                  <input type="checkbox" :checked="subtask.completed" @change="toggleSubtask(subtask)" class="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500 transition-all cursor-pointer" />
                  <span :class="['text-sm font-medium transition-all', subtask.completed ? 'line-through text-slate-400 font-normal' : 'text-slate-700']">
                    {{ subtask.text }}
                  </span>
                </label>
                <!-- O'chirish tugmasi (Doim ko'rinib turadi) -->
                <button @click="deleteSubtask(subtask.id)" class="text-slate-400 hover:text-rose-600 p-1 rounded-lg hover:bg-rose-50 transition-colors" title="Delete subtask">
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
              </div>
            </div>
          </div>

          <!-- 3. Biriktirilgan fayllar (Attachments) -->
          <div>
            <h3 class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Attachments</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div v-for="file in activeAttachments" :key="file.id" class="flex items-center justify-between p-3 rounded-xl border border-slate-100 bg-white shadow-sm">
                <div class="flex items-center gap-3 overflow-hidden">
                  <div class="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-xs flex-shrink-0" :class="file.type === 'zip' ? 'bg-amber-100 text-amber-700' : 'bg-cyan-100 text-cyan-700'">
                    {{ file.type.toUpperCase() }}
                  </div>
                  <div class="overflow-hidden">
                    <p class="text-sm font-semibold text-slate-700 truncate">{{ file.name }}</p>
                    <p class="text-xs text-slate-400">{{ file.size }}</p>
                  </div>
                </div>
                <!-- O'chirish tugmasi (Doim ko'rinib turadi) -->
                <button @click="deleteAttachment(file.id)" class="text-slate-400 hover:text-rose-600 p-1 rounded-lg hover:bg-rose-50 transition-colors ml-2 flex-shrink-0" title="Remove file">
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
              </div>
            </div>
          </div>

          <!-- 4. Izohlar qismi (Comments) -->
          <div>
            <h3 class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Comments</h3>
            <div class="space-y-3 max-h-44 overflow-y-auto pr-1">
              <div v-for="comment in activeComments" :key="comment.id" class="p-3 bg-slate-50 rounded-xl border border-slate-100/70">
                <div class="flex items-center justify-between mb-1">
                  <span class="text-xs font-bold text-slate-700">{{ comment.user }}</span>
                  <span class="text-[10px] text-slate-400">{{ comment.time }}</span>
                </div>
                <p class="text-sm text-slate-600 font-normal leading-relaxed">{{ comment.text }}</p>
              </div>
            </div>

            <!-- Yangi izoh qoldirish formasi -->
            <div class="flex gap-2 mt-4">
              <input 
                v-model="newCommentText" 
                type="text" 
                placeholder="Write a comment..." 
                @keyup.enter="submitComment" 
                class="flex-1 bg-slate-50 text-sm border border-slate-200 rounded-xl px-4 py-2.5 focus:bg-white focus:border-indigo-500 focus:outline-none transition-all duration-200" 
              />
              <button @click="submitComment" class="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm px-4 py-2.5 rounded-xl shadow-sm transition-colors flex-shrink-0">
                Send
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>

  </div>
</template>