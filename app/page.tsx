'use client'

import { StudyFeed } from "@/components/study-feed"
import Chat from "@/components/chat"
import { useSession } from "next-auth/react"

export default function Page() {
  const { data: session } = useSession()

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8 space-y-8">
        <StudyFeed session={session} />

        {/* AI Chat Section */}
        <Chat />
      </main>
    </div>
  )
}
