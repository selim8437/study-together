import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request, context: { params: { id: string } }) {
  // Await params before using
  const params = await context.params;
  const postId = Number(params.id);

  if (isNaN(postId)) {
    return NextResponse.json({ error: "Invalid post id" }, { status: 400 });
  }

  try {
    const comments = await prisma.comment.findMany({
      where: { postId },
      include: { user: true },
      orderBy: { createdAt: "asc" },
    });

    return NextResponse.json(comments);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to fetch comments" }, { status: 500 });
  }
}


export async function POST(req: Request, context: { params: { id: string } }) {
  const { params } = context
  const postId = Number(params.id)
  if (isNaN(postId)) {
    return NextResponse.json({ error: "Invalid post id" }, { status: 400 })
  }

  const { userId, content } = await req.json()
  if (!userId || !content) {
    return NextResponse.json({ error: "Missing data" }, { status: 400 })
  }

  try {
    const comment = await prisma.comment.create({
      data: { postId, userId, content },
      include: { user: true, likes: true },
    })

    return NextResponse.json({
      id: comment.id,
      user: {
        name: comment.user.name,
        handle: comment.user.email?.split("@")[0] || "unknown",
        avatar: comment.user.image || "/placeholder.svg",
      },
      content: comment.content,
      createdAt: comment.createdAt.toISOString(),
      likes: comment.likes.filter(l => l.value === 1).length,
      dislikes: comment.likes.filter(l => l.value === -1).length,
      likedByCurrentUser: false,
    })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: "Failed to create comment" }, { status: 500 })
  }
}
