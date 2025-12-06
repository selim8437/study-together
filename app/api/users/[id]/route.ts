import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { safeHandler, toNumberId } from "@/lib/utils/routeHelpers";

// GET /api/users/:id
export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  return safeHandler(async () => {
    const id = toNumberId(params.id);

    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

    return NextResponse.json(user);
  });
}

// PUT /api/users/:id
export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  return safeHandler(async () => {
    const id = toNumberId(params.id);
    const body = await req.json();

    const updatedUser = await prisma.user.update({
      where: { id },
      data: body,
    });

    return NextResponse.json(updatedUser);
  });
}

// DELETE /api/users/:id
export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  return safeHandler(async () => {
    const id = toNumberId(params.id);

    await prisma.user.delete({ where: { id } });

    return NextResponse.json({ message: "Deleted successfully" });
  });
}
