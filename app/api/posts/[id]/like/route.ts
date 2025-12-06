import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function POST(
  req: Request,
  context: { params: Promise<{ id: string }> } // 👈 params is a Promise now
) {
  const { id } = await context.params           // 👈 must await
  const postId = Number(id)

  if (isNaN(postId)) {
    return NextResponse.json({ error: "Invalid post id" }, { status: 400 })
  }

  const body = await req.json()
  const userId = Number(body.userId)

  if (isNaN(userId)) {
    return NextResponse.json({ error: "Invalid userId" }, { status: 400 })
  }

  try {
    const existing = await prisma.postLike.findUnique({
      where: { postId_userId: { postId, userId } },
    })

    if (existing) {
      await prisma.postLike.delete({
        where: { postId_userId: { postId, userId } },
      })
    } else {
      await prisma.postLike.create({
        data: { postId, userId, value: 1 },
      })
    }

    const totalLikes = await prisma.postLike.count({ where: { postId } })

    return NextResponse.json({
      likes: totalLikes,
      likedByUser: !existing,
    })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: "Failed to toggle like" }, { status: 500 })
  }
}
