"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select"

interface User {
  id: number
  name: string
}

interface Subject {
  id: number
  name: string
}

interface Chapter {
  id: number
  name: string
  subjectId: number
}

interface Post {
  id?: number
  student?: User
  subject?: string
  chapter?: string
  status?: "PENDING" | "APPROVED" | "REJECTED"
}

export default function AdminPage() {
  const [users, setUsers] = useState<User[]>([])
  const [subjects, setSubjects] = useState<Subject[]>([])
  const [chapters, setChapters] = useState<Chapter[]>([])
  const [newPost, setNewPost] = useState<Post>({
    student: undefined,
    subject: "",
    chapter: "",
    status: "PENDING",
  })

  // Fetch all data
  useEffect(() => {
    fetch("/api/users").then(r => r.json()).then(data => setUsers(data || []))
    fetch("/api/subjects").then(r => r.json()).then(data => setSubjects(data || []))
    fetch("/api/chapters").then(r => r.json()).then(data => setChapters(data || []))
  }, [])

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Admin Page</h1>

      {/* Student Select */}
      <Select
        value={newPost.student?.id?.toString() || ""}
        onValueChange={(value) => {
          const student = users.find(u => u.id === Number(value))
          if (student) setNewPost({ ...newPost, student })
        }}
      >
        <SelectTrigger>
          <SelectValue placeholder="Select student" />
        </SelectTrigger>
        <SelectContent>
          {users?.map((u) => (
            <SelectItem key={u.id} value={u.id.toString()}>{u.name}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Subject Select */}
      <Select
        value={newPost.subject || ""}
        onValueChange={(value) => setNewPost({ ...newPost, subject: value, chapter: "" })}
      >
        <SelectTrigger>
          <SelectValue placeholder="Select subject" />
        </SelectTrigger>
        <SelectContent>
          {subjects?.map((s) => (
            <SelectItem key={s.id} value={s.name}>{s.name}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Chapter Select (filtered by subject) */}
      <Select
        value={newPost.chapter || ""}
        onValueChange={(value) => setNewPost({ ...newPost, chapter: value })}
        disabled={!newPost.subject}
      >
        <SelectTrigger>
          <SelectValue placeholder="Select chapter" />
        </SelectTrigger>
        <SelectContent>
          {chapters
            ?.filter(c => {
              const subject = subjects.find(s => s.name === newPost.subject)
              return subject && c.subjectId === subject.id
            })
            .map((c) => (
              <SelectItem key={c.id} value={c.name}>{c.name}</SelectItem>
            ))}
        </SelectContent>
      </Select>

      {/* Status Select */}
      <Select
        value={newPost.status || "PENDING"}
        onValueChange={(value) => setNewPost({ ...newPost, status: value as Post["status"] })}
      >
        <SelectTrigger>
          <SelectValue placeholder="Select status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="PENDING">Pending</SelectItem>
          <SelectItem value="APPROVED">Approved</SelectItem>
          <SelectItem value="REJECTED">Rejected</SelectItem>
        </SelectContent>
      </Select>

      {/* Dummy Submit */}
      <Button
        onClick={() => console.log("Submit post:", newPost)}
      >
        Save Post
      </Button>
    </div>
  )
}
