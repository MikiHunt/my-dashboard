"use client"

import { DashboardStats } from "@/components/dashboard/stats-cards"
import { RecentTodos } from "@/components/dashboard/recent-todos"
import { useTodoStore } from "@/store"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  const { todos, toggleComplete, deleteTodo } = useTodoStore()

  const stats = {
    totalTodos: todos.length,
    completedTodos: todos.filter(t => t.completed).length,
    pendingTodos: todos.filter(t => !t.completed).length,
    highPriorityTodos: todos.filter(t => t.priority === "high" && !t.completed).length,
    messagesToday: 12,
    activeRooms: 3,
  }

  const recentTodos = [...todos].sort((a, b) => 
    new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  ).slice(0, 5)

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stats Cards */}
      <DashboardStats {...stats} />

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Todos */}
        <RecentTodos
          todos={recentTodos}
          onToggleComplete={toggleComplete}
          onDelete={deleteTodo}
          onEdit={(todo) => {
            // Open edit dialog - would need state management
            console.log("Edit todo:", todo)
          }}
        />

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link href="/dashboard/todos">
              <Button variant="outline" className="w-full justify-start gap-3 h-12">
                <Plus className="h-5 w-5" />
                <span>Create New Task</span>
              </Button>
            </Link>
            <Button variant="outline" className="w-full justify-start gap-3 h-12">
              <span>📊</span>
              <span>View Analytics</span>
            </Button>
            <Button variant="outline" className="w-full justify-start gap-3 h-12">
              <span>⚙️</span>
              <span>Settings</span>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}