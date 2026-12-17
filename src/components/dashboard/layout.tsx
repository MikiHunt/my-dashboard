"use client"

import { ReactNode, useEffect } from "react"
import { Sidebar } from "./sidebar"
import { Header } from "./header"
import { useUIStore } from "@/store"
import { cn } from "@/utils/cn"

interface DashboardLayoutProps {
  children: ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const { sidebarOpen, theme } = useUIStore()

  useEffect(() => {
    const root = window.document.documentElement
    root.classList.remove("light", "dark")
    
    if (theme === "system") {
      const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
      root.classList.add(systemTheme)
    } else {
      root.classList.add(theme)
    }
  }, [theme])

  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <Sidebar />
      <div className={cn("transition-all duration-300 lg:pl-64", sidebarOpen ? "pl-64" : "pl-20")}>
        <Header />
        <main className="p-4 lg:p-6" id="main-content" tabIndex={-1}>
          {children}
        </main>
      </div>
    </div>
  )
}