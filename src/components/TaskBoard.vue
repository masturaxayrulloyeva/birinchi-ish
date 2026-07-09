<template>
  <div class="relative min-h-screen">
    
    <div class="flex justify-between items-center mb-6">
      <div class="flex items-center gap-2">
        <h2 class="text-2xl font-bold text-gray-800">Design Plan</h2>
        <span class="text-gray-400 text-xs">▼</span>
      </div>
      
      <button 
        @click="isFilterOpen = true"
        class="p-2 bg-white rounded-xl border border-gray-200 shadow-sm hover:bg-gray-50 transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
        </svg>
      </button>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
      
      <div 
        v-for="column in columns" 
        :key="column.id" 
        class="bg-[#f8fafc] p-4 rounded-2xl border border-gray-100 space-y-4"
      >
        <div class="flex justify-between items-center px-1">
          <div class="flex items-center gap-2">
            <span :class="['w-2 h-2 rounded-full', column.dotColor]"></span>
            <span class="font-bold text-sm tracking-wide text-gray-700 uppercase">{{ column.title }}</span>
            <span class="bg-gray-200/60 text-gray-500 px-2 py-0.5 rounded-full text-xs font-bold">
              {{ filteredTasks.filter(t => t.status === column.id).length }}
            </span>
          </div>
          <span class="text-gray-400 font-bold cursor-pointer hover:text-gray-600">...</span>
        </div>

        <div class="space-y-3 min-h-[150px]">
          <div 
            v-for="task in filteredTasks.filter(t => t.status === column.id)" 
            :key="task.id"
            @click="openTaskDetails(task)"
            class="bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer space-y-3 relative group"
          >
            <button 
              @click.stop="deleteTask(task.id)"
              class="absolute top-3 right-3 text-gray-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>

            <div class="flex gap-1.5">
              <span 
                v-for="label in task.labels" 
                :key="label"
                :class="['w-6 h-1.5 rounded-full', getLabelColor(label)]"
              ></span>
            </div>

            <div>
              <h4 class="font-bold text-gray-800 text-[15px]">{{ task.title }}</h4>
              <p class="text-xs text-gray-400 line-clamp-2 mt-1">{{ task.description }}</p>
            </div>

            <div v-if="task.subTasks && task.subTasks.length > 0" class="space-y-1">
              <div class="flex justify-between text-[11px] font-bold text-gray-400">
                <span>SUB-TASKS: {{ task.subTasks.length }}</span>
                <span>{{ getProgressPercentage(task) }}%</span>
              </div>
              <div class="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                <div class="bg-emerald-500 h-full transition-all duration-300" :style="{ width: getProgressPercentage(task) + '%' }"></div>
              </div>
            </div>

            <div class="flex justify-between items-center pt-2 border-t border-gray-50 text-xs text-gray-400">
              <div class="flex items-center gap-3">
                <span v-if="task.attachmentsCount > 0" class="flex items-center gap-1">
                  📎 {{ task.attachmentsCount }}
                </span>
                <span class="flex items-center gap-1">
                  💬 {{ task.comments ? task.comments.length : 0 }}
                </span>
              </div>
              
              <div class="flex -space-x-1.5">
                <div 
                  v-for="member in task.members" 
                  :key="member"
                  class="w-5 h-5 rounded-full bg-indigo-500 border border-white flex items-center justify-center text-[10px] text-white font-bold uppercase"
                >
                  {{ member[0] }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <button 
          @click="addNewTask(column.id)"
          class="w-full py-2.5 bg-white border border-dashed border-gray-200 text-gray-400 rounded-xl hover:text-emerald-500 hover:border-emerald-200 transition-all text-sm font-medium flex justify-center items-center gap-1"
        >
          <span>+</span> Yangi vazifa
        </button>
      </div>

    </div>

    <div v-if="isDetailsOpen && selectedTask" class="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex justify-center items-center p-4">
      <div class="bg-white rounded-2xl max-w-xl w-full max-h-[85vh] overflow-y-auto p-6 space-y-6 shadow-2xl relative">
        
        <button @click="isDetailsOpen = false" class="absolute top-4 right-4 text-gray-400 hover:text-gray-600 font-bold text-lg">×</button>

        <div class="space-y-2">
          <div class="flex items-center gap-2">
            <span class="bg-emerald-100 text-emerald-700 text-xs px-2.5 py-1 rounded-md font-bold">✓ Active</span>
          </div>
          <h3 class="text-xl font-bold text-gray-800">{{ selectedTask.title }}</h3>
        </div>

        <div class="grid grid-cols-2 gap-4 text-xs">
          <div>
            <span class="text-gray-400 block font-semibold uppercase tracking-wider mb-1">Assigned To</span>
            <div class="flex gap-1.5">
              <div v-for="m in selectedTask.members" :key="m" class="w-7 h-7 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold uppercase">
                {{ m[0] }}
              </div>
            </div>
          </div>
          <div>
            <span class="text-gray-400 block font-semibold uppercase tracking-wider mb-1">Created By</span>
            <span class="font-bold text-gray-700">Shane Black</span>
          </div>
        </div>

        <div class="space-y-2" v-if="selectedTask.subTasks && selectedTask.subTasks.length > 0">
          <h4 class="text-sm font-bold text-gray-700">CHECKLIST ({{ getProgressPercentage(selectedTask) }}%)</h4>
          <div class="space-y-2">
            <label 
              v-for="sub in selectedTask.subTasks" 
              :key="sub.id" 
              class="flex items-center gap-3 p-2 bg-gray-50 rounded-xl cursor-pointer hover:bg-gray-100/70 transition-colors"
            >
              <input type="checkbox" v-model="sub.done" class="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500 w-4 h-4">
              <span :class="['text-xs font-medium', sub.done ? 'line-through text-gray-400' : 'text-gray-700']">{{ sub.title }}</span>
            </label>
          </div>
        </div>

        <div class="space-y-4 pt-4 border-t border-gray-100">
          <h4 class="text-sm font-bold text-gray-700">COMMENTS</h4>
          
          <div class="flex gap-3">
            <input 
              v-model="newCommentText" 
              @keyup.enter="addComment"
              type="text" 
              placeholder="Add Comment..." 
              class="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
            <button @click="addComment" class="bg-emerald-600 text-white text-xs px-4 py-2 rounded-xl font-bold hover:bg-emerald-700 transition-colors">
              Comment
            </button>
          </div>

          <div class="space-y-3 max-h-48 overflow-y-auto pr-1">
            <div v-for="c in selectedTask.comments" :key="c.id" class="bg-slate-50 p-3 rounded-xl space-y-1">
              <div class="flex justify-between text-[11px]">
                <span class="font-bold text-gray-700">{{ c.author }}</span>
                <span class="text-gray-400">{{ c.time }}</span>
              </div>
              <p class="text-xs text-gray-600">{{ c.text }}</p>
            </div>
          </div>
        </div>

      </div>
    </div>

    <div v-if="isFilterOpen" class="fixed inset-0 z-50 flex justify-end">
      <div @click="isFilterOpen = false" class="absolute inset-0 bg-black/20 backdrop-blur-xs"></div>
      
      <div class="relative w-80 bg-white h-full shadow-2xl p-6 space-y-6 flex flex-col z-10">
        <div class="flex justify-between items-center">
          <h3 class="text-xl font-bold text-gray-800">Filter</h3>
          <button @click="isFilterOpen = false" class="text-gray-400 hover:text-gray-600 font-bold text-lg">×</button>
        </div>

        <div class="space-y-1">
          <input 
            v-model="searchQuery" 
            type="text" 
            placeholder="Search Tasks..." 
            class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
        </div>

        <div class="space-y-2">
          <span class="text-xs font-bold text-gray-400 uppercase tracking-wider block">Status</span>
          <div class="flex flex-wrap gap-2">
            <button 
              v-for="c in columns" 
              :key="c.id"
              @click="filterStatus = (filterStatus === c.id ? '' : c.id)"
              :class="['text-xs px-3 py-1.5 rounded-lg font-semibold transition-colors', filterStatus === c.id ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200']"
            >
              {{ c.title }}
            </button>
          </div>
        </div>

        <div class="pt-4 border-t border-gray-100 flex items-center justify-between mt-auto">
          <button @click="resetFilters" class="text-xs font-bold text-gray-400 hover:text-gray-600 underline">
            Reset All
          </button>
          <button @click="isFilterOpen = false" class="bg-emerald-600 text-white text-xs px-5 py-2.5 rounded-xl font-bold hover:bg-emerald-700 transition-colors">
            Apply
          </button>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface SubTask { id: number; title: string; done: boolean }
interface Comment { id: number; author: string; text: string; time: string }
interface Task {
  id: number;
  title: string;
  description: string;
  status: 'todo' | 'inprogress' | 'completed';
  labels: string[];
  members: string[];
  attachmentsCount: number;
  subTasks: SubTask[];
  comments: Comment[];
}

const columns = [
  { id: 'todo', title: 'Todo', dotColor: 'bg-amber-400' },
  { id: 'inprogress', title: 'In Progress', dotColor: 'bg-sky-500' },
  { id: 'completed', title: 'Completed', dotColor: 'bg-emerald-500' }
] as const

const isDetailsOpen = ref(false)
const isFilterOpen = ref(false)
const selectedTask = ref<Task | null>(null)

const searchQuery = ref('')
const filterStatus = ref('')
const newCommentText = ref('')

const tasks = ref<Task[]>([
  {
    id: 1,
    title: 'Updating Modules',
    description: 'Step-by-step update of modules and fixing bundler configurations.',
    status: 'inprogress',
    labels: ['design', 'frontend'],
    members: ['Shane', 'Black'],
    attachmentsCount: 2,
    subTasks: [
      { id: 101, title: 'Inbox Template', done: true },
      { id: 102, title: 'Chat Template', done: true },
      { id: 103, title: 'Tasks Template', done: false },
      { id: 104, title: 'Projects Template', done: false }
    ],
    comments: [
      { id: 1, author: 'Jane Wilson', text: 'Hi Cody, any progress on the project? 🤔', time: '5 min ago' },
      { id: 2, author: 'Jacob Hawkins', text: 'Yes, I just finished developing the Chat template.', time: '1 day ago' }
    ]
  },
  {
    id: 2,
    title: 'Server Startup',
    description: 'Running the server in test mode and configuring routing algorithms.',
    status: 'completed',
    labels: ['backend'],
    members: ['Alex', 'Bob'],
    attachmentsCount: 0,
    subTasks: [],
    comments: []
  },
  {
    id: 3,
    title: 'Brand Logo Design',
    description: 'Make a redesign of the logo in corporate brand identities.',
    status: 'todo',
    labels: ['design'],
    members: ['Cody'],
    attachmentsCount: 1,
    subTasks: [],
    comments: []
  }
])

const filteredTasks = computed(() => {
  return tasks.value.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                          task.description.toLowerCase().includes(searchQuery.value.toLowerCase())
    const matchesStatus = filterStatus.value ? task.status === filterStatus.value : true
    return matchesSearch && matchesStatus
  })
})

const openTaskDetails = (task: Task) => {
  selectedTask.value = task
  isDetailsOpen.value = true
}

const addNewTask = (status: 'todo' | 'inprogress' | 'completed') => {
  const newTitle = prompt('Yangi vazifa nomini kiriting:')
  if (!newTitle) return
  
  tasks.value.push({
    id: Date.now(),
    title: newTitle,
    description: 'Batafsil tavsif yozilmagan.',
    status: status,
    labels: ['frontend'],
    members: ['Admin'],
    attachmentsCount: 0,
    subTasks: [],
    comments: []
  })
}

const deleteTask = (id: number) => {
  tasks.value = tasks.value.filter(t => t.id !== id)
  if (selectedTask.value?.id === id) isDetailsOpen.value = false
}

const addComment = () => {
  if (!newCommentText.value.trim() || !selectedTask.value) return
  selectedTask.value.comments.unshift({
    id: Date.now(),
    author: 'Admin',
    text: newCommentText.value,
    time: 'Just now'
  })
  newCommentText.value = ''
}

const getProgressPercentage = (task: Task) => {
  if (!task.subTasks || task.subTasks.length === 0) return 0
  const doneCount = task.subTasks.filter(s => s.done).length
  return Math.round((doneCount / task.subTasks.length) * 100)
}

const getLabelColor = (label: string) => {
  switch (label) {
    case 'design': return 'bg-emerald-500'
    case 'frontend': return 'bg-sky-400'
    case 'backend': return 'bg-rose-400'
    default: return 'bg-gray-400'
  }
}

const resetFilters = () => {
  searchQuery.value = ''
  filterStatus.value = ''
}
</script>