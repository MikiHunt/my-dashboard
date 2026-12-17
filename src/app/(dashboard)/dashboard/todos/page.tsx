"use client"

import { TodoList } from "@/components/todo/todo-list"

export default function TodosPage() {
  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Tasks</h1>
        <p className="text-muted-foreground mt-1">Manage your tasks and stay organized.</p>
      </div>
      <TodoList />
    </div>
  )
}