import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function POST(req: Request, context: { params: { id: string; commentId: string } }) {
  const { params } = context
  const postId = Number(params.id)
  const commentId = Number(params.commentId)

  if (isNaN(postId) || isNaN(commentId)) {
    return NextResponse.json({ error: "Invalid post or comment id" }, { status: 400 })
  }

  const { userId, value } = await req.json() // value = 1 (like), -1 (dislike)
  if (!userId || ![1, -1].includes(value)) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 })
  }

  try {
    const like = await prisma.commentLike.upsert({
      where: { commentId_userId: { commentId, userId } },
      update: { value },
      create: { commentId, userId, value },
    })

    const totalLikes = await prisma.commentLike.count({
      where: { commentId, value: 1 },
    })

    const totalDislikes = await prisma.commentLike.count({
      where: { commentId, value: -1 },
    })

    return NextResponse.json({
      likes: totalLikes,
      dislikes: totalDislikes,
      userValue: like.value,
    })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: "Failed to update like" }, { status: 500 })
  }
}
