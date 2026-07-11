export interface TaskCard {
  id: string
  title: string
  description?: string
  dueDate: string
  tags: { text: string; color: string }[]
  members: string[] // Avatar rasmlari yoki ismlar
  subtasksCount: number
  subtasksCompleted: number
  attachmentsCount: number
  commentsCount: number
}

export interface BoardColumn {
  id: 'todo' | 'inprogress' | 'completed'
  title: string
  tasks: TaskCard[]
  color: string // Masalan: 'indigo', 'amber', 'emerald'
}

export type BoardVersion = 'V1' | 'V2' | 'V3'