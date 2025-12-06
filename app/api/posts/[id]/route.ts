import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { safeHandler, toNumberId } from "@/lib/utils/routeHelpers";

interface Params {
  params: { id: string };
}

// GET /api/posts/:id
export async function GET(req: Request, { params }: Params) {
  return safeHandler(async () => {
    const id = toNumberId(params.id);

    const post = await prisma.post.findUnique({
      where: { id },
      include: {
        user: true,  // author of the post
        subject: true,
        chapter: true,
        comments: {
          include: { user: true },
          orderBy: { createdAt: "asc" },
        },
      },
    });

    if (!post) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    return NextResponse.json(post);
  });
}

// PATCH /api/posts/:id → update content
export async function PATCH(req: Request, { params }: Params) {
  return safeHandler(async () => {
    const id = toNumberId(params.id);
    const { content } = await req.json();

    const updatedPost = await prisma.post.update({
      where: { id },
      data: { content },
      include: {
        user: true,      // author
        subject: true,
        chapter: true,
      },
    });

    return NextResponse.json(updatedPost);
  });
}

// DELETE /api/posts/:id
export async function DELETE(req: Request, { params }: Params) {
  return safeHandler(async () => {
    const id = toNumberId(params.id);

    await prisma.post.delete({ where: { id } });

    return NextResponse.json({ message: "Post deleted" });
  });
}
