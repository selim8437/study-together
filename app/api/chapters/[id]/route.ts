// app/api/chat/sessions/[id]/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUserId, toNumberId, safeHandler } from "@/lib/utils/routeHelpers";

export const GET = async ({ params }: { params: { id?: string } }) => {
  return safeHandler(async () => {
    const userId = await requireUserId();
    if (userId instanceof NextResponse) return userId;

    // Validate params.id
    if (!params.id || typeof params.id !== "string" || params.id.trim() === "") {
      console.log("Invalid params.id:", params.id); // Debug log
      return NextResponse.json({ error: "Invalid or missing session ID" }, { status: 400 });
    }

    let sessionId: number;
    try {
      console.log("params.id:", params.id, "type:", typeof params.id); // Debug log
      sessionId = toNumberId(params.id);
    } catch (error) {
      console.error("toNumberId error:", error); // Log the error
      return NextResponse.json({ error: "Invalid session ID format" }, { status: 400 });
    }

    const chatSession = await prisma.chatSession.findUnique({
      where: { id: sessionId },
      include: {
        users: true,
        messages: { orderBy: { createdAt: "asc" } },
      },
    });

    if (!chatSession) return NextResponse.json({ error: "Chat not found" }, { status: 404 });

    if (!chatSession.users.some((u) => u.id === userId)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    return NextResponse.json(chatSession);
  });
};

export const POST = async ({ params, request }: { params: { id?: string }, request: Request }) => {
  return safeHandler(async () => {
    const userId = await requireUserId();
    if (userId instanceof NextResponse) return userId;

    // Validate params.id
    if (!params.id || typeof params.id !== "string" || params.id.trim() === "") {
      console.log("Invalid params.id:", params.id); // Debug log
      return NextResponse.json({ error: "Invalid or missing session ID" }, { status: 400 });
    }

    let sessionId: number;
    try {
      console.log("params.id:", params.id, "type:", typeof params.id); // Debug log
      sessionId = toNumberId(params.id);
    } catch (error) {
      console.error("toNumberId error:", error); // Log the error
      return NextResponse.json({ error: "Invalid session ID format" }, { status: 400 });
    }

    const { text } = await request.json();
    if (!text || typeof text !== "string" || !text.trim()) {
      return NextResponse.json({ error: "Invalid message text" }, { status: 400 });
    }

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