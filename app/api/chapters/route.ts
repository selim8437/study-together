import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

// GET chapters, optional subject filter
export async function GET(req: Request) {
  try {
    const url = new URL(req.url)
    const subjectId = url.searchParams.get("subjectId")

    const whereClause = subjectId ? { subjectId: Number(subjectId) } : {}

    const chapters = await prisma.chapter.findMany({
      where: whereClause,
      orderBy: { name: "asc" },
    })

    return NextResponse.json(chapters)
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: "Failed to fetch chapters" }, { status: 500 })
  }
}

// POST create new chapter
export async function POST(req: Request) {
  try {
    const { name, subjectId } = await req.json()
    if (!name || !subjectId) return NextResponse.json({ error: "Missing fields" }, { status: 400 })

    const chapter = await prisma.chapter.create({
      data: { name, subjectId },
    })
    return NextResponse.json(chapter, { status: 201 })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: "Failed to create chapter" }, { status: 500 })
  }
}
