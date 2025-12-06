export interface User {
  name: string
  handle: string
  avatar?: string
}

export type PostType = {
  id: number
  title?: string
  content: string
  image?: string
  user: {
    id: number
    name: string
    handle: string
    avatar?: string
  }
  subject?: { id: number; name: string }
  chapter?: { id: number; name: string }
  comments: number
  likes: number
  retweets: number
  currentUserId?: number
  likedByUser?: boolean
  timestamp: string
}

export interface Comment {
  id: number
  user: User
  content: string
  createdAt: string
  likes: number
  likedByCurrentUser: boolean // <-- make it required
}
export interface CommentsProps {
  postId: number
  userId?: number
}