'use client'

import { createContext, useContext, useState, ReactNode } from 'react'

interface Message {
  id: number
  senderId: number
  text: string
  createdAt: string
}

interface ChatSession {
  id: number
  title: string
  helper: { id: number; name: string; image?: string }
  student: { id: number; name: string; image?: string }
  messages: Message[]
}

interface ChatContextType {
  sessions: ChatSession[]
  createSession: (
    student: { id: number; name: string; image?: string },
    helper: { id: number; name: string; image?: string }
  ) => void
}

const ChatContext = createContext<ChatContextType | undefined>(undefined)

export function ChatProvider({ children }: { children: ReactNode }) {
  const [sessions, setSessions] = useState<ChatSession[]>([])

  const createSession = (
    student: { id: number; name: string; image?: string },
    helper: { id: number; name: string; image?: string }
  ) => {
    const newSession: ChatSession = {
      id: Date.now(),
      title: `Help with ${student.name}`,
      student,
      helper,
      messages: [
        {
          id: Date.now(),
          senderId: helper.id,
          text: "Hey, I can help you!",
          createdAt: new Date().toISOString(),
        },
      ],
    }

    setSessions((prev) => [...prev, newSession])
  }

  return (
    <ChatContext.Provider value={{ sessions, createSession }}>
      {children}
    </ChatContext.Provider>
  )
}

export function useChat() {
  const ctx = useContext(ChatContext)
  if (!ctx) throw new Error('useChat must be used inside ChatProvider')
  return ctx
}
