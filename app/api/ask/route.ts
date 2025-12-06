import { NextRequest, NextResponse } from "next/server";
import { AI_SERVER_URL, DEFAULT_HEADERS } from "@/config/constants";
import { sendRequest } from "@/lib/utils/apiClient";

export async function POST(req: NextRequest) {
  const { question } = await req.json();

  const data = await sendRequest<{ answer: string; error?: string }>(
    AI_SERVER_URL,
    "POST",
    { question },
    DEFAULT_HEADERS
  );

  return NextResponse.json({
    answer: data.answer || "Error: Could not reach AI server.",
  });
}
