"use client"

import { ChatRoomList } from "./chat-room-list"
import { ChatMessages } from "./chat-messages"
import { useUIStore } from "@/store"
import { cn } from "@/utils/cn"

export function Chat() {
  const { sidebarOpen } = useUIStore()

  return (
    <div className="flex h-full bg-background">
      <div className={cn("w-80 flex-shrink-0 border-r bg-card hidden lg:block", !sidebarOpen && "w-20")}>
        <ChatRoomList />
      </div>
      <div className="flex-1 flex flex-col min-w-0">
        <ChatMessages />
      </div>
    </div>
  )
}