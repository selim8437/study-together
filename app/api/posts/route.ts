import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

// GET /api/posts?skip=0&take=20
export async function GET(req: Request) {
  try {
    const url = new URL(req.url)
    const take = Number(url.searchParams.get("take") || 20)
    const skip = Number(url.searchParams.get("skip") || 0)

    const posts = await prisma.post.findMany({
      take,
      skip,
      include: {
        user: true,
        subject: true,
        chapter: true,
        likes: true,
        _count: { select: { comments: true } }, // ← count comments
      },
      orderBy: { createdAt: "desc" },
    })

    // normalize to include comment count
    const normalized = posts.map((p) => ({
      ...p,
      comments: p._count.comments, // add comments number
    }))

    return NextResponse.json(normalized)
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: "Failed to fetch posts" }, { status: 500 })
  }
}

// POST /api/posts
export async function POST(req: Request) {
  try {
    const { title, content, userId, subjectId, subjectName, chapterId, chapterName } =
      await req.json()

    if (!content || !userId) {
      return NextResponse.json({ error: "Missing required data" }, { status: 400 })
    }

    // Resolve Subject
    let resolvedSubjectId: number | undefined = subjectId
    if (!resolvedSubjectId && subjectName?.trim()) {
      const subject = await prisma.subject.upsert({
        where: { name: subjectName.trim() },
        update: {},
        create: { name: subjectName.trim() },
      })
      resolvedSubjectId = subject.id
    }

    // Resolve Chapter
    let resolvedChapterId: number | undefined = chapterId
    if (!resolvedChapterId && chapterName?.trim() && resolvedSubjectId) {
      const chapter = await prisma.chapter.upsert({
        where: {
          name_subjectId: {
            name: chapterName.trim(),
            subjectId: resolvedSubjectId,
          },
        },
        update: {},
        create: { name: chapterName.trim(), subjectId: resolvedSubjectId },
      })
      resolvedChapterId = chapter.id
    }

    // Create Post with fallback title
    const post = await prisma.post.create({
      data: {
        title: title?.trim() || "Untitled",
        content: content.trim(),
        userId,
        subjectId: resolvedSubjectId,
        chapterId: resolvedChapterId,
      },
      include: {
        user: true,
        subject: true,
        chapter: true,
        likes: true,
        _count: { select: { comments: true } }, // ← also here
      },
    })

    return NextResponse.json({
      ...post,
      comments: post._count.comments, // include count in response
    })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: "Failed to create post" }, { status: 500 })
  }
}
