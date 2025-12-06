export interface ChatUser {
  id: number;
  name: string | null;
  image: string | null;
  [key: string]: any; // Allow additional user fields (e.g., email) from users: true
}

export interface ChatMessage {
  id: number;
  sessionId: number;
  senderId: number;
  text: string;
  createdAt: string; // ISO string, adjust if Prisma returns Date
}

export interface ChatSession {
  id: number;
  postId: number;
  updatedAt: string;
  users: ChatUser[];
  messages: ChatMessage[];
}