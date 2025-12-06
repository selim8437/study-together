import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { safeHandler } from "@/lib/utils/routeHelpers";

// GET /api/users
export async function GET() {
  return safeHandler(async () => {
    const users = await prisma.user.findMany({ orderBy: { id: "asc" } });
    return NextResponse.json(users);
  });
}

// POST /api/users (optional, for creating a user manually)
export async function POST(req: Request) {
  return safeHandler(async () => {
    const { name, email, points } = await req.json();

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    const user = await prisma.user.create({
      data: { name, email, points: points || 0 },
    });

    return NextResponse.json(user);
  });
}
