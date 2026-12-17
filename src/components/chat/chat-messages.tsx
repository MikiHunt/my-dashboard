"use client"

import { useEffect, useRef, useState } from "react"
import { Send, Paperclip, MoreVertical, Smile, MessageSquare } from "lucide-react"
import { formatDistanceToNow, parseISO } from "date-fns"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/utils/cn"
import { Message, User } from "@/types"
import { useChatStore, useCurrentRoom } from "@/store"

export function ChatMessages() {
  const { room, messages } = useCurrentRoom()
  const { addMessage } = useChatStore()
  const [newMessage, setNewMessage] = useState("")
  const [isSending, setIsSending] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const scrollAreaRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim() || !room || isSending) return

    setIsSending(true)
    const message = newMessage.trim()
    setNewMessage("")

    try {
      // In a real app, this would call an API or Supabase realtime
      const newMsg: Message = {
        id: crypto.randomUUID(),
        room_id: room.id,
        user_id: "current-user", // Would come from auth
        content: message,
        created_at: new Date().toISOString(),
      }
      addMessage(room.id, newMsg)
    } catch (error) {
      console.error("Failed to send message:", error)
      setNewMessage(message) // Restore on error
    } finally {
      setIsSending(false)
    }
  }

  if (!room) {
    return (
      <div className="flex flex-col h-full bg-card">
        <div className="flex-1 flex items-center justify-center text-muted-foreground">
          <div className="text-center">
            <Paperclip className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p className="text-lg">Select a chat room</p>
            <p className="text-sm">Or create a new one to start chatting</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full bg-card flex-1">
      {/* Room Header */}
      <div className="border-b p-4">
        <h2 className="font-semibold">{room.name}</h2>
        {room.description && (
          <p className="text-sm text-muted-foreground">{room.description}</p>
        )}
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1" ref={scrollAreaRef}>
        <div className="p-4 space-y-4" ref={(el) => { scrollAreaRef.current = el as HTMLDivElement | null }}>
          {messages.length === 0 ? (
            <div className="text-center text-muted-foreground py-8">
              <MessageSquare className="h-10 w-10 mx-auto mb-2 opacity-50" />
              <p className="text-sm">No messages yet</p>
              <p className="text-xs">Be the first to say hello!</p>
            </div>
          ) : (
            messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))
          )}
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>

      {/* Message Input */}
      <form onSubmit={handleSendMessage} className="border-t p-4">
        <div className="flex items-end gap-2">
          <Button variant="ghost" size="icon" type="button" className="h-10 w-10 shrink-0">
            <Paperclip className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" type="button" className="h-10 w-10 shrink-0">
            <Smile className="h-5 w-5" />
          </Button>
          <div className="flex-1 relative">
            <Input
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type a message..."
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault()
                  handleSendMessage(e)
                }
              }}
              disabled={isSending}
              className="pr-12"
            />
          </div>
          <Button type="submit" disabled={!newMessage.trim() || isSending} size="icon" className="h-10 w-10 shrink-0 ml-2">
            <Send className="h-5 w-5" />
          </Button>
        </div>
      </form>
    </div>
  )
}

interface MessageBubbleProps {
  message: Message
}

function MessageBubble({ message }: MessageBubbleProps) {
  const isOwn = message.user_id === "current-user" // Would come from auth context
  
  return (
    <div className={cn("flex gap-3", isOwn && "flex-row-reverse")}>
      {!isOwn && (
        <Avatar className="h-8 w-8 shrink-0">
          <AvatarFallback>
            {message.user?.name?.charAt(0).toUpperCase() || message.user?.email?.charAt(0).toUpperCase() || "U"}
          </AvatarFallback>
        </Avatar>
      )}
      <div className={cn(
        "max-w-[70%] rounded-2xl px-4 py-2",
        isOwn 
          ? "bg-primary text-primary-foreground rounded-br-md" 
          : "bg-muted rounded-bl-md"
      )}>
        {!isOwn && message.user && (
          <p className="text-xs font-medium mb-1 text-muted-foreground">
            {message.user.name || message.user.email?.split("@")[0] || "Unknown"}
          </p>
        )}
        <p className="whitespace-pre-wrap">{message.content}</p>
        <p className={cn(
          "text-xs mt-1 text-right",
          isOwn ? "text-primary-foreground/70" : "text-muted-foreground"
        )}>
          {formatDistanceToNow(parseISO(message.created_at), { addSuffix: true })}
        </p>
      </div>
      {isOwn && (
        <Avatar className="h-8 w-8 shrink-0">
          <AvatarFallback>U</AvatarFallback>
        </Avatar>
      )}
    </div>
  )
}