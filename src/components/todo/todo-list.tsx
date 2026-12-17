"use client"

import { useState } from "react"
import { Check, Flag, Calendar, MoreVertical, Trash2, Edit, Search, Filter, X, CheckSquare } from "lucide-react"
import { formatDistanceToNow, parseISO } from "date-fns"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "@/components/ui/dropdown-menu"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/utils/cn"
import { Todo, TodoFilter, TodoPriority } from "@/types"
import { TodoForm } from "./todo-form"
import { useTodoStore, useFilteredTodos } from "@/store"

const priorityStyles = {
  high: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800",
  medium: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800",
  low: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800",
}

const filterOptions: { value: TodoFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "completed", label: "Completed" },
]

export function TodoList() {
  const { todos, filter, searchQuery, isLoading, setFilter, setSearchQuery, toggleComplete, deleteTodo, reorderTodos } = useTodoStore()
  const filteredTodos = useFilteredTodos()
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null)
  const [isFormOpen, setIsFormOpen] = useState(false)

  const handleToggleComplete = (id: string) => {
    toggleComplete(id)
  }

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this task?")) {
      deleteTodo(id)
    }
  }

  const handleEdit = (todo: Todo) => {
    setEditingTodo(todo)
    setIsFormOpen(true)
  }

  const handleSubmit = async (data: Partial<Todo>) => {
    if (editingTodo) {
      // Update existing todo
      // This would typically call an API
      // For now, update local store
      const { updateTodo } = useTodoStore.getState()
      updateTodo(editingTodo.id, data)
    } else {
      // Create new todo
      const { addTodo } = useTodoStore.getState()
      const newTodo: Todo = {
        id: crypto.randomUUID(),
        user_id: "", // Will be set by server
        title: data.title!,
        description: data.description,
        completed: false,
        priority: data.priority || "medium",
        due_date: data.due_date,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }
      addTodo(newTodo)
    }
  }

  const handleDragEnd = (result: any) => {
    if (!result.destination) return
    
    const items = Array.from(filteredTodos)
    const [reorderedItem] = items.splice(result.source.index, 1)
    items.splice(result.destination.index, 0, reorderedItem)
    
    reorderTodos(items)
  }

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-4 mb-4 p-4 bg-card border rounded-lg">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex items-center gap-2">
          <Label htmlFor="filter" className="text-sm font-medium">Filter:</Label>
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger id="filter" className="w-[160px]">
              <SelectValue placeholder="All" />
            </SelectTrigger>
            <SelectContent>
              {filterOptions.map((f) => (
                <SelectItem key={f.value} value={f.value}>
                  {f.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Button onClick={() => setIsFormOpen(true)} className="ml-auto">
          <span className="mr-2">+</span> New Task
        </Button>
      </div>

      {/* Todo List */}
      <Card className="flex-1 flex flex-col overflow-hidden">
        <CardContent className="flex-1 p-0">
          {isLoading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
            </div>
          ) : filteredTodos.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-center text-muted-foreground">
              <CheckSquare className="h-12 w-12 mb-4 opacity-50" />
              <p className="text-lg">No tasks found</p>
              <p className="text-sm">Create a new task to get started</p>
            </div>
          ) : (
            <ScrollArea className="h-full">
              <div className="divide-y p-2">
                {filteredTodos.map((todo) => (
                  <div
                    key={todo.id}
                    className={cn(
                      "flex items-center gap-3 p-3 hover:bg-accent/50 transition-colors group",
                      todo.completed ? "opacity-60" : ""
                    )}
                  >
                    <Checkbox
                      checked={todo.completed}
                      onCheckedChange={() => handleToggleComplete(todo.id)}
                      aria-label={todo.completed ? "Mark as incomplete" : "Mark as complete"}
                    />
                    
                    <div className="flex-1 min-w-0">
                      <p className={cn(
                        "font-medium truncate",
                        todo.completed ? "line-through text-muted-foreground" : ""
                      )}>
                        {todo.title}
                      </p>
                      {todo.description && (
                        <p className={cn(
                          "text-sm truncate mt-0.5",
                          todo.completed ? "text-muted-foreground line-through" : "text-muted-foreground"
                        )}>
                          {todo.description}
                        </p>
                      )}
                      <div className="flex flex-wrap items-center gap-2 mt-1.5">
                        <Badge variant="outline" className={cn(priorityStyles[todo.priority])}>
                          <Flag className="h-3 w-3 mr-1" />
                          {todo.priority.charAt(0).toUpperCase() + todo.priority.slice(1)}
                        </Badge>
                        {todo.due_date && (
                          <Badge variant="outline" className={cn(
                            new Date(todo.due_date) < new Date() && !todo.completed
                              ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800"
                              : ""
                          )}>
                            <Calendar className="h-3 w-3 mr-1" />
                            {formatDistanceToNow(parseISO(todo.due_date), { addSuffix: true })}
                          </Badge>
                        )}
                      </div>
                    </div>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleEdit(todo)}>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => handleDelete(todo.id)} className="text-destructive">
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                ))}
              </div>
            </ScrollArea>
          )}
        </CardContent>
      </Card>

      {/* Forms */}
      <TodoForm
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        onSubmit={handleSubmit}
        initialData={editingTodo}
      />
    </div>
  )
}