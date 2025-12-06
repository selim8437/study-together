import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(req: Request, { params }: { params: { id: string } }) {
  const subjectId = Number(params.id)
  if (isNaN(subjectId)) return NextResponse.json({ error: "Invalid id" }, { status: 400 })

  try {
    const subject = await prisma.subject.findUnique({
      where: { id: subjectId },
      include: { chapters: true },
    })
    if (!subject) return NextResponse.json({ error: "Not found" }, { status: 404 })

    return NextResponse.json(subject)
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: "Failed to fetch subject" }, { status: 500 })
  }
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const subjectId = Number(params.id)
  const { name } = await req.json()
  if (!name) return NextResponse.json({ error: "Name required" }, { status: 400 })

  try {
    const updated = await prisma.subject.update({
      where: { id: subjectId },
      data: { name },
    })
    return NextResponse.json(updated)
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: "Failed to update subject" }, { status: 500 })
  }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const subjectId = Number(params.id)
  try {
    await prisma.subject.delete({ where: { id: subjectId } })
    return NextResponse.json({ success: true })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: "Failed to delete subject" }, { status: 500 })
  }
}
