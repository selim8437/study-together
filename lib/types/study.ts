// src/types/study.ts
import { Chapter, Post } from "@prisma/client"

export interface StudyFeedProps {
  session: any
}

export interface Subject {
  id: number
  name: string
}

export type ChapterType = Chapter
