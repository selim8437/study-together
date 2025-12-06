'use client'

import { useState, useEffect, useRef } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { getChapters } from "@/lib/api/chapter"
import { Chapter, Subject } from "@/lib/types/chapSubject"

interface CreatePostModalProps {
  subjects: Subject[]
  onSubmit: (data: {
    title: string
    content: string
    subjectId?: number
    chapterId?: number
    customSubject?: string
    customChapter?: string
    userId: string | number
  }) => void
  loading: boolean
  session: any
}

export default function CreatePostModal({
  subjects,
  onSubmit,
  loading,
  session,
}: CreatePostModalProps) {
  const [form, setForm] = useState({
    title: "",
    content: "",
    subjectId: "",
    chapterId: "",
    customSubject: "",
    customChapter: "",
  })
  const [expanded, setExpanded] = useState(false)
  const [chapters, setChapters] = useState<Chapter[]>([])
  const contentRef = useRef<HTMLTextAreaElement>(null)

  // Focus content whenever expanded
  useEffect(() => {
    if (expanded) contentRef.current?.focus()
  }, [expanded])

  // Fetch chapters when subject changes
  useEffect(() => {
    if (!form.subjectId || form.subjectId === "other") {
      setChapters([])
      setForm(prev => ({ ...prev, chapterId: "" }))
      return
    }

    const fetchChapters = async () => {
      const data = await getChapters(Number(form.subjectId))
      setChapters(data)
    }
    fetchChapters()
    setForm(prev => ({ ...prev, chapterId: "" }))
  }, [form.subjectId])

  const handleSubmit = () => {
    if (!form.content) return alert("Content is required")

    onSubmit({
      title: form.title,
      content: form.content,
      subjectId: form.subjectId !== "other" ? Number(form.subjectId) : undefined,
      chapterId: form.chapterId !== "other" ? Number(form.chapterId) : undefined,
      customSubject: form.subjectId === "other" ? form.customSubject : undefined,
      customChapter: form.chapterId === "other" ? form.customChapter : undefined,
      userId: session?.user?.id,
    })

    setForm({
      title: "",
      content: "",
      subjectId: "",
      chapterId: "",
      customSubject: "",
      customChapter: "",
    })
    setExpanded(false)
  }

  return (
    <Card className={`p-4 ${expanded ? "p-5 space-y-4" : ""} bg-white rounded-xl shadow-md hover:shadow-lg transition`}>
      {/* Title (only show when expanded) */}
      {expanded && (
        <Input
          placeholder="Title Hook"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="rounded-lg border-gray-300 focus:border-green-500 focus:ring focus:ring-green-200"
        />
      )}

      {/* Subject & Chapter (only show when expanded) */}
      {expanded && (
        <div className="flex flex-col sm:flex-row sm:gap-3 gap-2">
          {/* Subject */}
          <div className="flex-1">
            <Select
              value={form.subjectId}
              onValueChange={(value) => setForm({ ...form, subjectId: value, customSubject: "" })}
            >
              <SelectTrigger className="min-w-[150px] rounded-lg border-gray-300 focus:border-green-500 focus:ring focus:ring-green-200">
                <SelectValue placeholder="Select Subject" />
              </SelectTrigger>
              <SelectContent>
                {subjects.map((s) => (
                  <SelectItem key={s.id} value={String(s.id)}>
                    {s.name}
                  </SelectItem>
                ))}
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
            {form.subjectId === "other" && (
              <Input
                placeholder="Enter your subject"
                value={form.customSubject}
                onChange={(e) => setForm({ ...form, customSubject: e.target.value })}
                className="mt-2 rounded-lg border-gray-300 focus:border-green-500 focus:ring focus:ring-green-200"
              />
            )}
          </div>

          {/* Chapter */}
          <div className="flex-1">
            <Select
              value={form.chapterId}
              onValueChange={(value) => setForm({ ...form, chapterId: value, customChapter: "" })}
            >
              <SelectTrigger className="min-w-[150px] rounded-lg border-gray-300 focus:border-green-500 focus:ring focus:ring-green-200">
                <SelectValue placeholder="Select Chapter" />
              </SelectTrigger>
              <SelectContent>
                {chapters.map((c) => (
                  <SelectItem key={c.id} value={String(c.id)}>
                    {c.name}
                  </SelectItem>
                ))}
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
            {form.chapterId === "other" && (
              <Input
                placeholder="Enter your chapter"
                value={form.customChapter}
                onChange={(e) => setForm({ ...form, customChapter: e.target.value })}
                className="mt-2 rounded-lg border-gray-300 focus:border-green-500 focus:ring focus:ring-green-200"
              />
            )}
          </div>
        </div>
      )}

      {/* Content always rendered */}
      <Textarea
        ref={contentRef}
        placeholder={`What's your question, ${session?.user?.name ?? "student"}?`}
        value={form.content}
        onChange={(e) => {
          setForm(prev => ({ ...prev, content: e.target.value }))
          if (e.target.value.trim() && !expanded) setExpanded(true)
        }}
        rows={expanded ? 3 : 1}
        className="cursor-text rounded-lg border-gray-300 focus:border-green-500 focus:ring focus:ring-green-200 transition-all w-full"
      />

      {/* Actions (only show when expanded) */}
      {expanded && (
        <div className="flex justify-end gap-3">
          <Button
            variant="outline"
            onClick={() => setExpanded(false)}
            className="rounded-lg text-sm border-gray-300 hover:border-green-500 hover:bg-green-50"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-green-600 text-white hover:bg-green-700 rounded-lg text-sm"
          >
            {loading ? "Posting..." : "Post"}
          </Button>
        </div>
      )}
    </Card>
  )
}
