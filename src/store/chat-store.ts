import { create } from "zustand"
import { Message, ChatRoom, User } from "@/types"

interface ChatState {
  rooms: ChatRoom[]
  currentRoomId: string | null
  messages: Record<string, Message[]>
  users: Record<string, User>
  isLoading: boolean
  error: string | null
  
  // Actions
  setRooms: (rooms: ChatRoom[]) => void
  addRoom: (room: ChatRoom) => void
  setCurrentRoom: (roomId: string | null) => void
  setMessages: (roomId: string, messages: Message[]) => void
  addMessage: (roomId: string, message: Message) => void
  setUser: (user: User) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
}

export const useChatStore = create<ChatState>((set) => ({
  rooms: [],
  currentRoomId: null,
  messages: {},
  users: {},
  isLoading: false,
  error: null,

  setRooms: (rooms) => set({ rooms }),
  addRoom: (room) => set((state) => ({ rooms: [...state.rooms, room] })),
  setCurrentRoom: (currentRoomId) => set({ currentRoomId }),
  setMessages: (roomId, messages) => set((state) => ({
    messages: { ...state.messages, [roomId]: messages }
  })),
  addMessage: (roomId, message) => set((state) => ({
    messages: {
      ...state.messages,
      [roomId]: [...(state.messages[roomId] || []), message]
    }
  })),
  setUser: (user) => set((state) => ({
    users: { ...state.users, [user.id]: user }
  })),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
}))

export const useCurrentRoom = () => {
  const { currentRoomId, rooms, messages } = useChatStore()
  const room = rooms.find(r => r.id === currentRoomId)
  const roomMessages = currentRoomId ? messages[currentRoomId] || [] : []
  return { room, messages: roomMessages }
}