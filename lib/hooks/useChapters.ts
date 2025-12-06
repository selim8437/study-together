// lib/hooks/useChapters.ts
'use client'

import { useState } from "react"
import { Chapter } from "@prisma/client"
import { getChapters } from "../api/chapter"

export function useChapters() {
  const [chapters, setChapters] = useState<Chapter[]>([])
  const [loading, setLoading] = useState(false)

  const fetchChapters = async (subjectId?: number | "other") => {
    if (subjectId === "other") {
      setChapters([])
      return
    }

    try {
      setLoading(true)
      const data = await getChapters(subjectId as number | undefined)
      setChapters(data)
    } catch (err) {
      console.error("Error fetching chapters:", err)
      setChapters([])
    } finally {
      setLoading(false)
    }
  }

  return { chapters, loading, fetchChapters }
}
