// lib/chapters.ts

import { Chapter } from "../types/chapSubject"



/**
 * Fetch chapters for a given subject
 * @param subjectId number | null
 */
export async function getChapters(subjectId?: number): Promise<Chapter[]> {
  try {
    const url = subjectId
      ? `/api/chapters?subjectId=${subjectId}`
      : `/api/chapters`

    const res = await fetch(url, { cache: "no-store" })
    if (!res.ok) throw new Error("Failed to fetch chapters")

    return await res.json()
  } catch (err) {
    console.error("Error fetching chapters:", err)
    return []
  }
}
