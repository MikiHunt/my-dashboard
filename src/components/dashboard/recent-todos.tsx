"use client"

import { useRouter } from "next/navigation"
import { MoreVertical, Check, Flag, Calendar } from "lucide-react"
import { formatDistanceToNow, parseISO } from "date-fns"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/utils/cn"
import { Todo } from "@/types"

interface RecentTodosProps {
  todos: Todo[]
  onToggleComplete: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (todo: Todo) => void
}

const priorityStyles = {
  high: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  medium: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  low: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
}

export function RecentTodos({ todos, onToggleComplete, onDelete, onEdit }: RecentTodosProps) {
  const router = useRouter()

  const handleViewAll = () => {
    router.push("/dashboard/todos")
  }

  if (todos.length === 0) {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <p className="text-muted-foreground">No tasks yet. Create your first task!</p>
          <Button onClick={handleViewAll} className="mt-4">
            View All Tasks
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg">Recent Tasks</CardTitle>
        <Button variant="ghost" size="sm" onClick={handleViewAll}>
          View all
        </Button>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y">
          {todos.slice(0, 5).map((todo) => (
            <div key={todo.id} className="flex items-center justify-between p-4 hover:bg-accent/50 transition-colors">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onToggleComplete(todo.id)}
                  className="h-8 w-8 p-0"
                  aria-label={todo.completed ? "Mark as incomplete" : "Mark as complete"}
                >
                  <Check className={cn("h-4 w-4", todo.completed ? "text-green-500" : "text-muted-foreground")} />
                </Button>
                <div className="min-w-0">
                  <p className={cn("font-medium truncate", todo.completed ? "line-through text-muted-foreground" : "")}>
                    {todo.title}
                  </p>
                  {todo.due_date && (
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                      <Calendar className="h-3 w-3" />
                      <span>
                        {new Date(todo.due_date) < new Date() && !todo.completed ? "Overdue: " : "Due: "}
                        {formatDistanceToNow(parseISO(todo.due_date), { addSuffix: true })}
                      </span>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className={cn(priorityStyles[todo.priority])}>
                  {todo.priority.charAt(0).toUpperCase() + todo.priority.slice(1)}
                </Badge>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => onEdit(todo)}>
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => onDelete(todo.id)} className="text-destructive">
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}