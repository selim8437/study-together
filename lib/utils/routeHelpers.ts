import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { NextResponse } from "next/server";

// Check authentication and return userId
export async function requireUserId() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }
    return Number(session.user.id);
  } catch (err) {
    console.error("Auth check failed:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// Convert string ID to number and validate
export function toNumberId(id: string): number {
  if (!id || typeof id !== "string" || id.trim() === "") {
    throw new Error("Session ID must be a non-empty string");
  }
  const num = Number(id);
  if (isNaN(num) || !Number.isInteger(num) || num <= 0) {
    throw new Error("Session ID must be a positive integer");
  }
  return num;
}

// Wrap a route handler with try/catch
export async function safeHandler(fn: () => Promise<NextResponse>) {
  try {
    return await fn();
  } catch (err) {
    console.error("Route error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
