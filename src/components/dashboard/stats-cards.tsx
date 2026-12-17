"use client"

import { CheckSquare, Clock, AlertTriangle, MessageSquare, TrendingUp, TrendingDown } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/utils/cn"

interface StatCardProps {
  title: string
  value: number | string
  change?: number
  icon: React.ComponentType<{ className?: string }>
  iconColor: string
  description?: string
}

export function StatCard({ title, value, change, icon: Icon, iconColor, description }: StatCardProps) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-3xl font-bold mt-1">{value}</p>
            {description && <p className="text-xs text-muted-foreground mt-1">{description}</p>}
          </div>
          <div className={cn("p-3 rounded-xl", iconColor)}>
            <Icon className="h-6 w-6" />
          </div>
        </div>
        {change !== undefined && (
          <div className="mt-4 flex items-center gap-1">
            {change >= 0 ? (
              <TrendingUp className="h-4 w-4 text-green-500" />
            ) : (
              <TrendingDown className="h-4 w-4 text-red-500" />
            )}
            <span className={cn("text-sm font-medium", change >= 0 ? "text-green-500" : "text-red-500")}>
              {change >= 0 ? "+" : ""}{change}% from last week
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export function DashboardStats({ 
  totalTodos, 
  completedTodos, 
  pendingTodos, 
  highPriorityTodos,
  messagesToday,
  activeRooms 
}: {
  totalTodos: number
  completedTodos: number
  pendingTodos: number
  highPriorityTodos: number
  messagesToday: number
  activeRooms: number
}) {
  const completionRate = totalTodos > 0 ? Math.round((completedTodos / totalTodos) * 100) : 0

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      <StatCard
        title="Total Tasks"
        value={totalTodos}
        change={12}
        icon={CheckSquare}
        iconColor="bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
        description={`${completionRate}% completion rate`}
      />
      <StatCard
        title="Completed"
        value={completedTodos}
        change={8}
        icon={CheckSquare}
        iconColor="bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400"
        description={`${pendingTodos} remaining`}
      />
      <StatCard
        title="High Priority"
        value={highPriorityTodos}
        change={-5}
        icon={AlertTriangle}
        iconColor="bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
        description="Need attention"
      />
      <StatCard
        title="Messages Today"
        value={messagesToday}
        change={23}
        icon={MessageSquare}
        iconColor="bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400"
        description={`In ${activeRooms} rooms`}
      />
    </div>
  )
}