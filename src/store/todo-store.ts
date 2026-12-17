import { create } from "zustand"
import { Todo, TodoFilter, TodoPriority } from "@/types"

interface TodoState {
  todos: Todo[]
  filter: TodoFilter
  searchQuery: string
  isLoading: boolean
  error: string | null
  
  // Actions
  setTodos: (todos: Todo[]) => void
  addTodo: (todo: Todo) => void
  updateTodo: (id: string, updates: Partial<Todo>) => void
  deleteTodo: (id: string) => void
  toggleComplete: (id: string) => void
  setFilter: (filter: TodoFilter) => void
  setSearchQuery: (query: string) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  reorderTodos: (todos: Todo[]) => void
}

export const useTodoStore = create<TodoState>((set) => ({
  todos: [],
  filter: "all",
  searchQuery: "",
  isLoading: false,
  error: null,

  setTodos: (todos) => set({ todos }),
  addTodo: (todo) => set((state) => ({ todos: [todo, ...state.todos] })),
  updateTodo: (id, updates) => set((state) => ({
    todos: state.todos.map((t) => t.id === id ? { ...t, ...updates } : t)
  })),
  deleteTodo: (id) => set((state) => ({
    todos: state.todos.filter((t) => t.id !== id)
  })),
  toggleComplete: (id) => set((state) => ({
    todos: state.todos.map((t) => t.id === id ? { ...t, completed: !t.completed } : t)
  })),
  setFilter: (filter) => set({ filter }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  reorderTodos: (todos) => set({ todos }),
}))

export const useFilteredTodos = () => {
  const { todos, filter, searchQuery } = useTodoStore()
  
  return todos.filter((todo) => {
    const matchesFilter = 
      filter === "all" ||
      (filter === "active" && !todo.completed) ||
      (filter === "completed" && todo.completed)
    
    const matchesSearch = todo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      todo.description?.toLowerCase().includes(searchQuery.toLowerCase())
    
    return matchesFilter && matchesSearch
  }).sort((a, b) => {
    // Sort by priority first (high > medium > low), then by created_at
    const priorityOrder = { high: 3, medium: 2, low: 1 }
    const priorityDiff = priorityOrder[b.priority] - priorityOrder[a.priority]
    if (priorityDiff !== 0) return priorityDiff
    return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  })
}