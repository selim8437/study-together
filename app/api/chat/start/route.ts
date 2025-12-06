import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUserId, safeHandler, toNumberId } from "@/lib/utils/routeHelpers";

export async function POST(req: Request) {
  return safeHandler(async () => {
    const userId = await requireUserId(); // logged-in user
    if (userId instanceof NextResponse) return userId;

    const { otherUserId, postId } = await req.json();
    const oId = toNumberId(otherUserId);
    const pId = toNumberId(postId);

    // Check if a session already exists containing both users for this post
    let chatSession = await prisma.chatSession.findFirst({
      where: {
        postId: pId,
        users: {
          every: { id: { in: [userId, oId] } }, // both users must be in the session
        },
      },
      include: {
        users: { select: { id: true, name: true, image: true } },
        messages: { orderBy: { createdAt: "asc" } }, // all messages
      },
    });

    // Create new session if none exists
    if (!chatSession) {
      chatSession = await prisma.chatSession.create({
        data: {
          postId: pId,
          users: {
            connect: [{ id: userId }, { id: oId }],
          },
        },
        include: {
          users: { select: { id: true, name: true, image: true } },
          messages: { orderBy: { createdAt: "asc" } },
        },
      });
    }

    return NextResponse.json(chatSession);
  });
}
