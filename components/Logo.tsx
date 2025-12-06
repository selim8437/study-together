"use client"
import Link from "next/link"
import { BookOpen } from "lucide-react"

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition">
      <BookOpen className="h-7 w-7" />
      <h1 className="text-xl font-bold tracking-tight">StudyHelper</h1>
    </Link>
  )
}
