import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUserId, safeHandler, toNumberId } from "@/lib/utils/routeHelpers";

export const GET = async (
  req: Request,
  { params }: { params: Promise<{ id: string }> } // 👈 params is a Promise
) => {
  return safeHandler(async () => {
    const userId = await requireUserId();
    if (userId instanceof NextResponse) return userId;

    const { id } = await params;             // 👈 must await
    const sessionId = toNumberId(id);

    // Fetch session including users and messages
    const chatSession = await prisma.chatSession.findUnique({
      where: { id: sessionId },
      include: { users: true, messages: true },
    });

    if (!chatSession)
      return NextResponse.json({ error: "Chat not found" }, { status: 404 });

    if (!chatSession.users.some(u => u.id === userId)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    return NextResponse.json(chatSession);
  });
};

export const POST = async (
  req: Request,
  { params }: { params: Promise<{ id: string }> } // 👈 Promise too
) => {
  return safeHandler(async () => {
    const userId = await requireUserId();
    if (userId instanceof NextResponse) return userId;

    const { id } = await params;             // 👈 must await
    const sessionId = toNumberId(id);
    const { text } = await req.json();

    const message = await prisma.message.create({
      data: { sessionId, senderId: userId, text },
    });

    await prisma.chatSession.update({
      where: { id: sessionId },
      data: { updatedAt: new Date() },
    });

    return NextResponse.json(message);
  });
};
