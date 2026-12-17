"use client"

import { Chat } from "@/components/chat/chat"

export default function ChatPage() {
  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col">
      <div className="mb-4">
        <h1 className="text-3xl font-bold tracking-tight">Chat</h1>
        <p className="text-muted-foreground mt-1">Real-time messaging with your team.</p>
      </div>
      <div className="flex-1">
        <Chat />
      </div>
    </div>
  )
}