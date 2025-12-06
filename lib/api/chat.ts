// lib/api/chat.ts

import { ChatMessage, ChatSession } from "../types/chat";

// Starts a chat session by calling POST /api/chat/start
export async function startChatSession(
  otherUserId: number,
  postId: number
): Promise<ChatSession> {
  if (!Number.isInteger(otherUserId) || otherUserId <= 0 || !Number.isInteger(postId) || postId <= 0) {
    throw new Error("Invalid user ID or post ID");
  }
  try {
    const response = await fetch("/api/chat/start", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ otherUserId, postId }),
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error(`Failed to start chat session: ${response.statusText}`);
    }

    const data: ChatSession = await response.json();
    return data;
  } catch (error) {
    console.error("Error starting chat session:", error);
    throw error;
  }
}

// Fetches all chat sessions for the authenticated user
export async function getChatSessions(): Promise<ChatSession[]> {
  try {
    const response = await fetch("/api/chat/sessions", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch chat sessions: ${response.statusText}`);
    }

    const data: ChatSession[] = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching chat sessions:", error);
    throw error;
  }
}

// Fetches a specific chat session by ID
export async function getChatSession(sessionId: number): Promise<ChatSession> {
  if (!Number.isInteger(sessionId) || sessionId <= 0) {
    throw new Error("Invalid session ID");
  }
  try {
    const response = await fetch(`/api/chat/sessions/${sessionId}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    });

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("Chat session not found");
      }
      if (response.status === 403) {
        throw new Error("Unauthorized access to chat session");
      }
      throw new Error(`Failed to fetch chat session: ${response.statusText}`);
    }

    const data: ChatSession = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching chat session:", error);
    throw error;
  }
}

// Sends a new message to a chat session
export async function sendChatMessage(
  sessionId: number,
  text: string
): Promise<ChatMessage> {
  if (!Number.isInteger(sessionId) || sessionId <= 0) {
    throw new Error("Invalid session ID");
  }
  if (!text || typeof text !== "string" || !text.trim()) {
    throw new Error("Invalid message text");
  }
  try {
    const response = await fetch(`/api/chat/sessions/${sessionId}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text }),
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error(`Failed to send message: ${response.statusText}`);
    }

    const data: ChatMessage = await response.json();
    return data;
  } catch (error) {
    console.error("Error sending chat message:", error);
    throw error;
  }
}