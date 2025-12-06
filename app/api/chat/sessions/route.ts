import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUserId, safeHandler } from "@/lib/utils/routeHelpers";

export async function GET() {
  return safeHandler(async () => {
    const userId = await requireUserId();
    if (userId instanceof NextResponse) return userId; // not authenticated

    // Fetch all sessions where the current user is a participant
    const sessions = await prisma.chatSession.findMany({
      where: {
        users: {
          some: {
            id: userId,
          },
        },
      },
      include: {
        users: {
          select: {
            id: true,
            name: true,
            image: true,
          },
        },
        messages: {
          orderBy: { createdAt: "desc" },
          take: 1, // last message preview
        },
      },
      orderBy: { updatedAt: "desc" },
    });

    return NextResponse.json(sessions);
  });
}
