"use client";

import { useRef } from "react";
import { ChatSession, ChatMessage } from "@/lib/types/chat";
import { ArrowLeft } from "lucide-react";

interface ChatWindowProps {
  session: ChatSession | null;
  currentUserId: number;
  newMessage: string;
  setNewMessage: (val: string) => void;
  onSend: () => void;
  onBack: () => void;
  error: string | null;
}

export function ChatWindow({
  session,
  currentUserId,
  newMessage,
  setNewMessage,
  onSend,
  onBack,
  error,
}: ChatWindowProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  if (!session) {
    return (
      <div className="flex-1 hidden md:flex items-center justify-center text-gray-400">
        Select a conversation to start chatting
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 flex items-center gap-3 bg-white shadow-sm">
        <button className="md:hidden mr-2" onClick={onBack}>
          <ArrowLeft className="h-5 w-5 text-gray-600" />
        </button>
        {session.users
          .filter((u) => u.id !== currentUserId)
          .map((u) => (
            <img
              key={u.id}
              src={u.image ?? "/default-avatar.png"}
              alt=""
              className="h-10 w-10 rounded-full object-cover"
            />
          ))}
        <div className="min-w-0">
          <p className="font-bold truncate">
            {session.users.filter((u) => u.id !== currentUserId).map((u) => u.name).join(", ")}
          </p>
          <p className="text-sm text-gray-500 truncate">Post ID: {session.postId}</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-3 bg-gray-50 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
        {session.messages.map((msg: ChatMessage) => (
          <div
            key={msg.id}
            className={`max-w-[70%] break-words p-3 rounded-2xl shadow-sm ${
              msg.senderId === currentUserId
                ? "self-end bg-blue-500 text-white"
                : "self-start bg-white text-gray-800"
            }`}
          >
            {msg.text}
            <div className="text-xs text-gray-400 text-right mt-1">
              {new Date(msg.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-200 bg-white flex gap-2">
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          onKeyDown={(e) => e.key === "Enter" && onSend()}
        />
        <button
          onClick={onSend}
          disabled={!newMessage.trim()}
          className="bg-blue-500 text-white px-4 py-2 rounded-full hover:bg-blue-600 transition disabled:opacity-50"
        >
          Send
        </button>
      </div>
      {error && <p className="text-red-500 text-center p-4">{error}</p>}
    </div>
  );
}
