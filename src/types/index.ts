export interface User {
  id: string
  email: string
  name?: string
  avatar_url?: string
  created_at: string
}

export interface Todo {
  id: string
  user_id: string
  title: string
  description?: string
  completed: boolean
  priority: 'low' | 'medium' | 'high'
  due_date?: string
  created_at: string
  updated_at: string
}

export interface ChatRoom {
  id: string
  name: string
  description?: string
  created_by: string
  created_at: string
  updated_at: string
}

export interface Message {
  id: string
  room_id: string
  user_id: string
  content: string
  created_at: string
  user?: User
}

export interface DashboardStats {
  total_todos: number
  completed_todos: number
  pending_todos: number
  high_priority_todos: number
  messages_today: number
  active_rooms: number
}

export type TodoFilter = 'all' | 'active' | 'completed'
export type TodoPriority = 'low' | 'medium' | 'high'