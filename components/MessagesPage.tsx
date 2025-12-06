"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { getChatSessions, getChatSession, sendChatMessage } from "@/lib/api/chat";
import { ChatSession } from "@/lib/types/chat";
import { MessagesSidebar } from "./MessagesSidebar";
import { ChatWindow } from "./ChatWindow";

export default function MessagesPage() {
  const { data: session, status } = useSession();
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [selectedSession, setSelectedSession] = useState<ChatSession | null>(null);
  const [newMessage, setNewMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loadingSessions, setLoadingSessions] = useState(true);

  const fetchSessions = async () => {
    if (status !== "authenticated") return;
    try {
      setLoadingSessions(true);
      setError(null);
      const data = await getChatSessions();
      setSessions(data);
      if (data.length) {
        await fetchSessionMessages(data[0].id);
      }
    } catch (err: any) {
      setError("Failed to load chat sessions. Please try again.");
    } finally {
      setLoadingSessions(false);
    }
  };

  const fetchSessionMessages = async (sessionId: number) => {
    try {
      setError(null);
      const sessionData = await getChatSession(sessionId);
      setSelectedSession(sessionData);
    } catch (err: any) {
      setError(err.message || "Failed to load session. Please try again.");
    }
  };

  const sendMessage = async () => {
    if (!newMessage.trim() || !selectedSession || status !== "authenticated") return;
    try {
      setError(null);
      const msg = await sendChatMessage(selectedSession.id, newMessage);
      setSelectedSession((prev) =>
        prev ? { ...prev, messages: [...prev.messages, msg] } : null
      );
      setNewMessage("");
    } catch (err: any) {
      setError("Failed to send message. Please try again.");
    }
  };

  useEffect(() => {
    if (status === "authenticated") {
      fetchSessions();
    }
  }, [status]);

  if (status === "loading") {
    return <div className="min-h-screen flex items-center justify-center bg-gray-50">Loading...</div>;
  }

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-lg">
          Please <Link href="/api/auth/signin" className="text-blue-500 underline">sign in</Link> to see your messages.
        </p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <MessagesSidebar
        sessions={sessions}
        loadingSessions={loadingSessions}
        selectedSessionId={selectedSession?.id ?? null}
        onSelect={fetchSessionMessages}
        currentUserId={session.user.id}
      />
      <ChatWindow
        session={selectedSession}
        currentUserId={session.user.id}
        newMessage={newMessage}
        setNewMessage={setNewMessage}
        onSend={sendMessage}
        onBack={() => setSelectedSession(null)}
        error={error}
      />
    </div>
  );
}
