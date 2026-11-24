<script setup lang="ts">
import { ref, watch } from 'vue'
import { toast } from 'vue3-toastify'
import type { BoardColumn, BoardVersion, TaskCard } from '../types/kanban'

// --- 1. DIRECTIVE FOR AUTOFOCUS ---
const vFocus = {
  mounted: (el: HTMLInputElement) => el.focus()
}

// --- 2. REAKTIV HOLATLAR (STATE) ---
const currentVersion = ref<BoardVersion>('V1')
const isModalOpen = ref(false)
const selectedTask = ref<TaskCard | null>(null)

// Yangi karta qo'shish uchun inline-input holatlari
const activeInputColumn = ref<'todo' | 'inprogress' | 'completed' | null>(null)
const newTaskTitle = ref('')

// --- DRAG AND DROP HOLATI ---
// Qaysi karta sudrilayotgani va u qaysi ustundan olinganini eslab qolish uchun
const draggedTaskId = ref<string | null>(null)
const sourceColumnId = ref<'todo' | 'inprogress' | 'completed' | null>(null)

// Modal ichidagi interaktiv elementlar uchun soxta ma'lumotlar
interface Subtask { id: string; text: string; completed: boolean }
interface Attachment { id: string; name: string; size: string; type: 'png' | 'zip' }
interface Comment { id: string; user: string; text: string; time: string }

// ================= MENU STATES =================

const projects = ref([
  "Design Plan",
  "Website Redesign",
  "CRM Dashboard",
  "Mobile App"
])

const currentProject = ref(projects.value[0])

const projectOpen = ref(false)
const filterOpen = ref(false)
const addOpen = ref(false)

const activeColumnMenu = ref<string | null>(null)
const activeTaskMenu = ref<string | null>(null)

// ================= PROJECT =================

const toggleProject = () => {
  projectOpen.value = !projectOpen.value
}

const selectProject = (project: string) => {
  currentProject.value = project
  projectOpen.value = false
}

// ================= FILTER =================

const toggleFilter = () => {
  filterOpen.value = !filterOpen.value
}

const closeFilter = () => {
  filterOpen.value = false
}

// ================= ADD =================

const toggleAdd = () => {
  addOpen.value = !addOpen.value
}

const addTask = () => {
  showInputForm('todo')
  addOpen.value = false
}

const addBoard = () => {
  toast.info("Yangi doska qo'shish funksiyasi tez orada ishga tushadi 📋")
  addOpen.value = false
}

const addProject = () => {
  toast.info("Yangi loyiha qo'shish funksiyasi tez orada ishga tushadi 📁")
  addOpen.value = false
}

// ================= COLUMN MENU =================

const toggleColumnMenu = (id: string) => {
  activeColumnMenu.value =
    activeColumnMenu.value === id
      ? null
      : id
}

const sortColumn = (id: string) => {
  const column = columns.value.find(c => c.id === id)

  if (!column) return

  column.tasks.sort((a, b) =>
    a.title.localeCompare(b.title)
  )

  toast.info("Vazifalar alifbo bo'yicha saralandi 🔤")
  activeColumnMenu.value = null
}

const deleteCompletedColumn = (id: string) => {
  const column = columns.value.find(c => c.id === id)

  if (!column) return

  column.tasks = []
  toast.info("Tugallangan vazifalar tozalandi")
  activeColumnMenu.value = null
}

// ================= TASK MENU =================

const toggleTaskMenu = (id: string) => {
  activeTaskMenu.value =
    activeTaskMenu.value === id
      ? null
      : id
}

const deleteTask = (
  columnId: string,
  taskId: string
) => {

  const column = columns.value.find(
    c => c.id === columnId
  )

  if (!column) return

  column.tasks = column.tasks.filter(
    t => t.id !== taskId
  )

  toast.warning("Vazifa o'chirildi")
  activeTaskMenu.value = null
}

const duplicateTask = (
  columnId: string,
  task: TaskCard
) => {

  const column = columns.value.find(
    c => c.id === columnId
  )

  if (!column) return

  column.tasks.push({
    ...task,
    id: Date.now().toString(),
    title: task.title + " (nusxa)"
  })

  toast.success("Vazifa nusxalandi 📋")
  activeTaskMenu.value = null
}

const completeTask = (
  columnId: string,
  taskId: string
) => {

  if (columnId === "completed") return

  const from = columns.value.find(
    c => c.id === columnId
  )

  const completed = columns.value.find(
    c => c.id === "completed"
  )

  if (!from || !completed) return

  const index = from.tasks.findIndex(
    t => t.id === taskId
  )

  if (index === -1) return

  completed.tasks.push(
    from.tasks[index]
  )

  from.tasks.splice(index, 1)

  toast.success("Vazifa 'COMPLETED' ga o'tkazildi! ✅")
  activeTaskMenu.value = null
}

// ================= CLOSE MENUS =================

const closeAllMenus = () => {

  projectOpen.value = false

  filterOpen.value = false

  addOpen.value = false

  activeColumnMenu.value = null

  activeTaskMenu.value = null

}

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

// --- 3. INITIAL MOCK DATA ---
const defaultColumns: BoardColumn[] = [
  {
    id: 'todo',
    title: 'TODO',
    color: 'bg-[#4EA5D9]',
    tasks: [
      {
        id: '1', title: 'Brand Logo Design', description: 'Make a redesign of the logo in corporate brand colors.',
        dueDate: 'Jun 17', tags: [{ text: 'Design', color: 'bg-[#2EC4B6]' }], members: ['AT', 'SB'],
        subtasksCount: 2, subtasksCompleted: 0, attachmentsCount: 2, commentsCount: 5
      },
      {
        id: '2', title: 'New Header Image', description: 'Create illustrative header image concept artwork.',
        dueDate: 'Jun 17', tags: [{ text: 'Design', color: 'bg-[#2EC4B6]' }], members: ['SB'],
        subtasksCount: 0, subtasksCompleted: 0, attachmentsCount: 0, commentsCount: 0
      }
    ]
  },
  {
    id: 'inprogress',
    title: 'IN PROGRESS',
    color: 'bg-[#FF9F1C]',
    tasks: [
      {
        id: '3', title: 'Updating Modules', description: 'Step-by-step update of modules.',
        dueDate: 'Jun 17', tags: [{ text: 'Frontend', color: 'bg-[#00B4D8]' }], members: ['AT', 'SB'],
        subtasksCount: 4, subtasksCompleted: 2, attachmentsCount: 2, commentsCount: 5
      },
      {
        id: '4', title: 'Template Progress', description: 'Designing cool UI design templates.',
        dueDate: 'Jun 17', tags: [{ text: 'Design', color: 'bg-[#2EC4B6]' }], members: ['HW'],
        subtasksCount: 4, subtasksCompleted: 3, attachmentsCount: 1, commentsCount: 3
      }
    ]
  },
  {
    id: 'completed',
    title: 'COMPLETED',
    color: 'bg-[#2EC4B6]',
    tasks: [
      {
        id: '5', title: 'Refresh Photo Slider', description: 'Update banner photos for home slider screen layout.',
        dueDate: 'Jun 17', tags: [{ text: 'Frontend', color: 'bg-[#00B4D8]' }], members: ['AT', 'SB', 'HW'],
        subtasksCount: 3, subtasksCompleted: 3, attachmentsCount: 3, commentsCount: 2
      }
    ]
  }
]

const getInitialColumns = (): BoardColumn[] => {
  try {
    const saved = localStorage.getItem('flower_kanban_columns')
    if (saved) return JSON.parse(saved)
  } catch (e) {
    console.error(e)
  }
  return defaultColumns
}

const columns = ref<BoardColumn[]>(getInitialColumns())

watch(columns, (newVal) => {
  try {
    localStorage.setItem('flower_kanban_columns', JSON.stringify(newVal))
  } catch (e) {
    console.error(e)
  }
}, { deep: true })

// --- 4. FUNKSIYALAR (FUNCTIONS) ---
const handleTaskClick = (task: TaskCard) => {
  selectedTask.value = task
  isModalOpen.value = true
}

const closeModal = () => {
  isModalOpen.value = false
  selectedTask.value = null
  newCommentText.value = ''
}

const toggleSubtask = (subtask: Subtask) => {
  subtask.completed = !subtask.completed
  if (selectedTask.value) {
    selectedTask.value.subtasksCompleted = activeSubtasks.value.filter(s => s.completed).length
  }
}

const deleteSubtask = (id: string) => {
  activeSubtasks.value = activeSubtasks.value.filter(s => s.id !== id)
  if (selectedTask.value) {
    selectedTask.value.subtasksCount = activeSubtasks.value.length
    selectedTask.value.subtasksCompleted = activeSubtasks.value.filter(s => s.completed).length
  }
}

const deleteAttachment = (id: string) => {
  activeAttachments.value = activeAttachments.value.filter(a => a.id !== id)
  if (selectedTask.value) {
    selectedTask.value.attachmentsCount = activeAttachments.value.length
  }
}

const submitComment = () => {
  if (!newCommentText.value.trim()) return
  activeComments.value.push({
    id: 'c_' + Date.now(), user: 'Admin', text: newCommentText.value.trim(), time: 'Just now'
  })
  if (selectedTask.value) selectedTask.value.commentsCount = activeComments.value.length
  newCommentText.value = ''
}

// ZAMONAVIY KARTA QO'SHISH FUNKSIYALARI
const showInputForm = (columnId: 'todo' | 'inprogress' | 'completed') => {
  activeInputColumn.value = columnId
  newTaskTitle.value = ''
}

const confirmAddTask = (columnId: 'todo' | 'inprogress' | 'completed') => {
  if (!newTaskTitle.value.trim()) {
    activeInputColumn.value = null
    return
  }

  const targetCol = columns.value.find(c => c.id === columnId)
  if (targetCol) {
    const newId = String(Date.now())

    // Bugungi real sanani "Jun 18" formatiga keltirish
    const today = new Date()
    const formattedDate = today.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })

    const taskTitle = newTaskTitle.value.trim()
    targetCol.tasks.push({
      id: newId,
      title: taskTitle,
      description: 'Vazifa tavsifini ko\'rish uchun ustiga bosing.',
      dueDate: formattedDate, // Dinamik sana
      tags: [{ text: 'New', color: 'bg-[#2EC4B6]' }],
      members: ['Admin'],
      subtasksCount: 0,
      subtasksCompleted: 0,
      attachmentsCount: 0,
      commentsCount: 0
    })
    toast.success(`"${taskTitle}" vazifasi qo'shildi! 🚀`)
  }

  activeInputColumn.value = null
  newTaskTitle.value = ''
}

// --- DRAG AND DROP FUNCTIONS ---
const onDragStart = (columnId: 'todo' | 'inprogress' | 'completed', taskId: string) => {
  draggedTaskId.value = taskId
  sourceColumnId.value = columnId
}

const onDrop = (targetColumnId: 'todo' | 'inprogress' | 'completed') => {
  if (!draggedTaskId.value || !sourceColumnId.value) return
  if (sourceColumnId.value === targetColumnId) return // O'z ustuniga tashlasa hech narsa qilmaydi

  const sourceCol = columns.value.find(c => c.id === sourceColumnId.value)
  const targetCol = columns.value.find(c => c.id === targetColumnId)

  if (sourceCol && targetCol) {
    // Kartani eski ustundan topish va sug'urib olish
    const taskIndex = sourceCol.tasks.findIndex(t => t.id === draggedTaskId.value)
    if (taskIndex !== -1) {
      const [movedTask] = sourceCol.tasks.splice(taskIndex, 1)
      // Yangi ustunga qo'shish
      targetCol.tasks.push(movedTask)
    }
  }

  // Holatlarni tozalash
  draggedTaskId.value = null
  sourceColumnId.value = null
}
</script>

<template>
  <div class="p-6 max-w-[1600px] mx-auto bg-[#FAFAFA] min-h-screen font-sans">

    <!-- Title & Filters (Figma Style) -->
    <div class="flex justify-between items-center mb-8">
      <!-- Sarlavha Dropdown qismi -->
      <div class="flex items-center gap-2 group cursor-pointer select-none">
        <h1 class="text-[22px] font-bold text-[#0F172A] tracking-tight">Design Plan</h1>
        <div class="pt-1">
          <svg class="w-3 h-3 text-[#94A3B8] group-hover:text-slate-600 transition-colors duration-150"
            viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 15.25L6 8.75H18L12 15.25Z" />
          </svg>
        </div>
      </div>

      <!-- O'ng tomondagi Filtr va Qo'shish tugmalari -->
      <div class="flex items-center gap-3">
        <button
          class="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 shadow-sm flex items-center gap-2">
          <span>⚙</span> Filter
        </button>
        <button @click="showInputForm('todo')"
          class="px-4 py-2 bg-[#00B4D8] hover:bg-[#0096B4] text-white rounded-xl text-sm font-semibold shadow-sm flex items-center gap-1 transition-colors">
          Add <span class="text-xs">▼</span>
        </button>
      </div>
    </div>

    <!-- Kanban Grid -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">

      <!-- Har bir ustun drop zonasi hisoblanadi -->
      <div v-for="column in columns" :key="column.id" @dragover.prevent @drop="onDrop(column.id)"
        class="bg-[#F8FAFC] rounded-2xl p-5 flex flex-col gap-4 border border-slate-100/50 min-h-[500px] transition-colors duration-200">

        <!-- Column Header -->
        <div class="flex items-center justify-between mb-2">
          <div class="flex items-center gap-2">
            <span :class="['w-2.5 h-2.5 rounded-full', column.color]"></span>
            <span class="font-bold text-xs uppercase tracking-wider text-slate-700">{{ column.title }}</span>
            <span class="bg-slate-200 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded-full">{{
              column.tasks.length }}</span>
          </div>
          <span class="text-slate-400 cursor-pointer hover:text-slate-600">•••</span>
        </div>

        <!-- Task Cards Container -->
        <div class="flex flex-col gap-4 flex-1">
          <!-- draggable="true" kartani sudriladigan qiladi -->
          <div v-for="task in column.tasks" :key="task.id" draggable="true" @dragstart="onDragStart(column.id, task.id)"
            @click="handleTaskClick(task)"
            class="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-all duration-200 cursor-grab active:cursor-grabbing select-none">
            <!-- Badge Tags -->
            <div class="flex gap-1.5 mb-3">
              <span v-for="tag in task.tags" :key="tag.text"
                :class="['px-2.5 py-1 rounded-lg text-[10px] font-bold text-white', tag.color]">
                {{ tag.text }}
              </span>
            </div>

            <!-- Title & Desc -->
            <h4 class="font-bold text-[#1E293B] text-sm mb-1 text-left">{{ task.title }}</h4>
            <p class="text-xs text-slate-400 font-normal leading-relaxed mb-4 text-left">{{ task.description }}</p>

            <!-- Progress Bar -->
            <div v-if="task.subtasksCount > 0" class="mb-4">
              <div class="flex justify-between items-center text-[10px] font-bold text-slate-400 mb-1">
                <span class="uppercase tracking-wider">Sub-Tasks: {{ task.subtasksCount }}</span>
                <span class="text-slate-600">{{ Math.round((task.subtasksCompleted / task.subtasksCount) * 100)
                  }}%</span>
              </div>
              <div class="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div class="h-full bg-[#2EC4B6] transition-all duration-300"
                  :style="{ width: (task.subtasksCompleted / task.subtasksCount) * 100 + '%' }"></div>
              </div>
            </div>

            <!-- Card Footer -->
            <div
              class="flex justify-between items-center pt-3 border-t border-slate-50 text-slate-400 text-[11px] font-medium">
              <div class="flex items-center gap-3">

                <!-- Chiroyli va Interaktiv Date Picker -->
                <label class="flex items-center gap-1 text-[#4EA5D9] cursor-pointer relative" @click.stop>
                  <span>📅</span>
                  <span class="hover:underline font-semibold">{{ task.dueDate }}</span>
                  <input type="date" @change="(e) => {
                    const target = e.target as HTMLInputElement;
                    if (target.value) {
                      const d = new Date(target.value);
                      task.dueDate = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                    }
                  }" class="absolute inset-0 opacity-0 cursor-pointer w-full h-full" />
                </label>

                <span v-if="task.attachmentsCount > 0" class="flex items-center gap-0.5">📎 {{ task.attachmentsCount
                  }}</span>
                <span v-if="task.commentsCount > 0" class="flex items-center gap-0.5">💬 {{ task.commentsCount }}</span>
              </div>

              <!-- Avatars -->
              <div class="flex -space-x-1">
                <div v-for="m in task.members" :key="m"
                  class="w-5 h-5 rounded-full bg-slate-100 border border-white flex items-center justify-center text-[9px] font-bold text-slate-600">
                  {{ m }}
                </div>
              </div>
            </div>
          </div>

          <!-- KATTA VA ZAMONAVIY YANGI QO'SHISH FORMALARI -->
          <div v-if="activeInputColumn === column.id"
            class="bg-white rounded-2xl p-4 shadow-sm border border-indigo-200 animate-in fade-in duration-200">
            <input v-model="newTaskTitle" v-focus type="text" placeholder="Vazifa nomini yozing..."
              @keyup.enter="confirmAddTask(column.id)" @keyup.esc="activeInputColumn = null"
              @blur="confirmAddTask(column.id)"
              class="w-full bg-slate-50 text-sm border border-slate-200 rounded-xl px-4 py-3 focus:bg-white focus:outline-none focus:border-indigo-500 font-semibold text-slate-800 transition-all" />
            <div class="flex justify-end gap-2 mt-2 text-[10px] text-slate-400 font-medium px-1">
              <span>Enter ↵ saqlash</span>
              <span>•</span>
              <span>Esc yopish</span>
            </div>
          </div>

          <button v-else @click="showInputForm(column.id)"
            class="w-full py-4 bg-white hover:bg-emerald-50/50 border-2 border-dashed border-slate-200 hover:border-emerald-300 rounded-2xl flex items-center justify-center text-slate-400 hover:text-emerald-600 transition-all duration-200 shadow-sm font-bold text-xl group"
            title="Yangi vazifa qo'shish">
            <span class="transform group-hover:scale-125 transition-transform">+</span>
          </button>
        </div>

      </div>
    </div>

    <!-- --- ZAMONAVIY MODAL OYNA --- -->
    <div v-if="isModalOpen && selectedTask" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div @click="closeModal" class="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"></div>

      <div
        class="bg-white rounded-2xl w-full max-w-xl shadow-2xl relative z-10 border border-slate-100 flex flex-col max-h-[85vh] overflow-hidden transform transition-all duration-200">
        <!-- Header -->
        <div class="p-6 border-b border-slate-100 flex justify-between items-start">
          <div class="text-left">
            <div class="flex gap-1 mb-2">
              <span v-for="tag in selectedTask.tags" :key="tag.text"
                :class="['px-2 py-0.5 rounded-md text-[10px] font-bold text-white', tag.color]">
                {{ tag.text }}
              </span>
            </div>
            <h2 class="text-lg font-bold text-slate-900">{{ selectedTask.title }}</h2>
          </div>
          <button @click="closeModal" class="text-slate-400 hover:text-slate-600 text-xl font-bold p-1">×</button>
        </div>

        <!-- Body Scroll -->
        <div class="p-6 overflow-y-auto space-y-5 flex-1 text-left">
          <!-- Desc -->
          <div>
            <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Description</h4>
            <p class="text-sm text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">{{
              selectedTask.description }}</p>
          </div>

          <!-- Checklist -->
          <div>
            <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Checklist</h4>
            <div class="space-y-1.5">
              <div v-for="subtask in activeSubtasks" :key="subtask.id"
                class="flex items-center justify-between p-2 rounded-lg bg-white border border-slate-100 shadow-sm">
                <label class="flex items-center gap-2 cursor-pointer flex-1">
                  <input type="checkbox" :checked="subtask.completed" @change="toggleSubtask(subtask)"
                    class="w-4 h-4 text-[#2EC4B6] rounded border-slate-300 focus:ring-[#2EC4B6]" />
                  <span
                    :class="['text-xs font-medium', subtask.completed ? 'line-through text-slate-400' : 'text-slate-700']">{{
                    subtask.text }}</span>
                </label>
                <button @click="deleteSubtask(subtask.id)"
                  class="text-rose-500 hover:text-rose-700 text-xs px-1">🗑</button>
              </div>
            </div>
          </div>

          <!-- Attachments -->
          <div>
            <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Attachments</h4>
            <div class="grid grid-cols-2 gap-2">
              <div v-for="file in activeAttachments" :key="file.id"
                class="flex items-center justify-between p-2 rounded-lg border border-slate-100 bg-slate-50">
                <span class="text-xs font-medium text-slate-700 truncate pr-2">📎 {{ file.name }}</span>
                <button @click="deleteAttachment(file.id)" class="text-rose-500 text-xs">🗑</button>
              </div>
            </div>
          </div>

          <!-- Comments -->
          <div>
            <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Comments</h4>
            <div class="space-y-2 max-h-32 overflow-y-auto pr-1">
              <div v-for="comment in activeComments" :key="comment.id"
                class="p-2.5 bg-slate-50 rounded-xl border border-slate-100 text-xs">
                <div class="flex justify-between mb-0.5 font-bold text-slate-700">
                  <span>{{ comment.user }}</span>
                  <span class="text-[10px] text-slate-400 font-normal">{{ comment.time }}</span>
                </div>
                <p class="text-slate-600">{{ comment.text }}</p>
              </div>
            </div>

            <!-- Input Form -->
            <div class="flex gap-2 mt-3">
              <input v-model="newCommentText" type="text" placeholder="Write a comment..." @keyup.enter="submitComment"
                class="flex-1 bg-slate-50 text-xs border border-slate-200 rounded-xl px-3 py-2 focus:bg-white focus:outline-none focus:border-indigo-500" />
              <button @click="submitComment"
                class="bg-[#2EC4B6] text-white font-bold text-xs px-4 py-2 rounded-xl shadow-sm">Send</button>
            </div>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>