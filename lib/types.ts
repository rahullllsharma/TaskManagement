export enum Priority {
  LOW = "LOW",
  MEDIUM = "MEDIUM", 
  HIGH = "HIGH",
  URGENT = "URGENT"
}

export interface Todo {
  id: string
  title: string
  description?: string
  completed: boolean
  priority: Priority
  dueDate?: string
  userId: string
  createdAt: string
  updatedAt: string
}