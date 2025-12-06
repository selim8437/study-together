import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

// GET all subjects
export async function GET() {
  try {
    const subjects = await prisma.subject.findMany({
      include: { chapters: true },
      orderBy: { name: "asc" },
    })

    const formatted = subjects.map((s) => ({
      id: s.id,
      name: s.name,
      chapters: s.chapters.map((c) => ({ id: c.id, name: c.name })),
    }))

    return NextResponse.json(formatted)
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: "Failed to fetch subjects" }, { status: 500 })
  }
}

// POST create a new subject
export async function POST(req: Request) {
  try {
    const { name } = await req.json()
    if (!name) return NextResponse.json({ error: "Name required" }, { status: 400 })

    const subject = await prisma.subject.create({ data: { name } })
    return NextResponse.json(subject, { status: 201 })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: "Failed to create subject" }, { status: 500 })
  }
}
