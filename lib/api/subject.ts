import { Subject } from "../types/chapSubject"

export async function getSubjects(): Promise<Subject[]> {
  try {
    const res = await fetch(`/api/subjects`, { cache: "no-store" })
    if (!res.ok) throw new Error("Failed to fetch subjects")
    return await res.json()
  } catch (err) {
    console.error("Error fetching subjects:", err)
    return []
  }
}

/**
 * Create a new subject
 */
export async function createSubject(name: string): Promise<Subject | null> {
  try {
    const res = await fetch(`/api/subjects`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    })
    if (!res.ok) throw new Error("Failed to create subject")
    return await res.json()
  } catch (err) {
    console.error("Error creating subject:", err)
    return null
  }
}