"use client";

import { ChatSession } from "@/lib/types/chat";

interface MessagesSidebarProps {
  sessions: ChatSession[];
  loadingSessions: boolean;
  selectedSessionId: number | null;
  onSelect: (id: number) => void;
  currentUserId: number;
}

export function MessagesSidebar({
  sessions,
  loadingSessions,
  selectedSessionId,
  onSelect,
  currentUserId,
}: MessagesSidebarProps) {
  return (
    <div className="w-80 bg-white text-gray-800 flex flex-col border-r border-gray-200 shadow-sm">
      <div className="p-4 font-bold text-lg border-b border-gray-200">Conversations</div>
      <div className="flex-1 overflow-y-auto">
        {loadingSessions ? (
          <p className="p-4 text-gray-500">Loading sessions...</p>
        ) : sessions.length === 0 ? (
          <p className="p-4 text-gray-500">No conversations yet.</p>
        ) : (
          sessions.map((s) => {
            const otherUsers = s.users.filter((u) => u.id !== currentUserId);
            const lastMessage = s.messages[s.messages.length - 1];
            return (
              <div
                key={s.id}
                onClick={() => onSelect(s.id)}
                className={`flex items-center gap-3 p-3 cursor-pointer rounded-lg transition-colors hover:bg-blue-50 ${
                  selectedSessionId === s.id ? "bg-blue-100 font-semibold" : ""
                }`}
              >
                <img
                  src={otherUsers[0]?.image ?? "/default-avatar.png"}
                  alt=""
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div className="flex-1 min-w-0">
                  <p className="truncate">{otherUsers.map((u) => u.name).join(", ")}</p>
                  <p className="text-sm text-gray-500 truncate">
                    {lastMessage?.text ?? "No messages yet"}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
