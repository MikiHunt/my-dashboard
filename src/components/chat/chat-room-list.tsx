"use client"

import { useState } from "react"
import { Plus, Hash, MessageSquare, MoreVertical, Trash2, Edit, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "@/components/ui/dropdown-menu"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/utils/cn"
import { ChatRoom } from "@/types"
import { useChatStore } from "@/store"

export function ChatRoomList() {
  const { rooms, currentRoomId, setCurrentRoom, addRoom } = useChatStore()
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [newRoomName, setNewRoomName] = useState("")
  const [newRoomDescription, setNewRoomDescription] = useState("")

  const handleCreateRoom = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newRoomName.trim()) return

    const newRoom: ChatRoom = {
      id: crypto.randomUUID(),
      name: newRoomName.trim(),
      description: newRoomDescription.trim() || undefined,
      created_by: "", // Will be set by server
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }
    
    addRoom(newRoom)
    setCurrentRoom(newRoom.id)
    setIsCreateOpen(false)
    setNewRoomName("")
    setNewRoomDescription("")
  }

  return (
    <div className="flex flex-col h-full border-r bg-card">
      {/* Header */}
      <div className="p-4 border-b">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Chat Rooms</h2>
          <Button variant="ghost" size="icon" onClick={() => setIsCreateOpen(true)}>
            <Plus className="h-5 w-5" />
          </Button>
        </div>
        <Input
          placeholder="Search rooms..."
          className="mt-3"
          onChange={(e) => {
            // Filter logic would go here
          }}
        />
      </div>

      {/* Room List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-1">
        {rooms.length === 0 ? (
          <div className="text-center text-muted-foreground py-8">
            <MessageSquare className="h-10 w-10 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No chat rooms yet</p>
            <p className="text-xs">Create a room to start chatting</p>
          </div>
        ) : (
          rooms.map((room) => (
            <div
              key={room.id}
              className={cn(
                "flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors",
                currentRoomId === room.id
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-accent text-muted-foreground"
              )}
              onClick={() => setCurrentRoom(room.id)}
            >
              <div className={cn(
                "flex items-center justify-center h-10 w-10 rounded-lg flex-shrink-0",
                currentRoomId === room.id
                  ? "bg-primary-foreground/20"
                  : "bg-muted"
              )}>
                <Hash className={cn("h-5 w-5", currentRoomId === room.id ? "text-primary-foreground" : "text-muted-foreground")} />
              </div>
              <div className="flex-1 min-w-0">
                <p className={cn(
                  "font-medium truncate",
                  currentRoomId === room.id ? "text-primary-foreground" : ""
                )}>
                  {room.name}
                </p>
                {room.description && (
                  <p className={cn(
                    "text-xs truncate",
                    currentRoomId === room.id ? "text-primary-foreground/80" : "text-muted-foreground"
                  )}>
                    {room.description}
                  </p>
                )}
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className={cn(
                    "h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity",
                    currentRoomId === room.id ? "opacity-100" : ""
                  )}>
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={(e) => { e.stopPropagation(); setCurrentRoom(room.id); }}>
                    Open
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={(e) => { e.stopPropagation(); /* edit */ }}>
                    <Edit className="mr-2 h-4 w-4" />
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={(e) => { e.stopPropagation(); /* delete */ }} className="text-destructive">
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ))
        )}
      </div>

      {/* Create Room Dialog */}
      <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create Chat Room</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleCreateRoom}>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="room-name">Room Name *</Label>
                <Input
                  id="room-name"
                  value={newRoomName}
                  onChange={(e) => setNewRoomName(e.target.value)}
                  placeholder="Enter room name"
                  autoFocus
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="room-description">Description</Label>
                <Textarea
                  id="room-description"
                  value={newRoomDescription}
                  onChange={(e) => setNewRoomDescription(e.target.value)}
                  placeholder="Optional description"
                  rows={3}
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsCreateOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={!newRoomName.trim()}>
                Create Room
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}