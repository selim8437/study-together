"use client"

import { Button } from "@/components/ui/button"
import { MessageSquare } from "lucide-react"
import Link from "next/link"

export default function MessagesButton() {

  return (
    <Link href="/messages" className="relative inline-block">
      <Button
        variant="secondary"
        size="sm"
        className="flex items-center rounded-full shadow-sm px-2 sm:px-3 space-x-1 sm:space-x-2"
      >
        <MessageSquare className="h-4 w-4" />
        <span className="hidden sm:inline">Messages</span>
      </Button>
    </Link>
  )
}
