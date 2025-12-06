import { Comment } from "@/lib/types/post"

// ✅ Fetch comments for a post
export async function fetchCommentsAPI(postId: number): Promise<Comment[]> {
  try {
    const res = await fetch(`/api/posts/${postId}/comments`)
    if (!res.ok) throw new Error("Failed to fetch comments")
    const data = await res.json()
    return Array.isArray(data) ? data : []
  } catch (err) {
    console.error("Failed to fetch comments", err)
    return []
  }
}

// ✅ Add a new comment
export async function addCommentAPI(
  postId: number,
  userId: number,
  content: string
): Promise<Comment | null> {
  try {
    const res = await fetch(`/api/posts/${postId}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, content }),
    })

    if (!res.ok) throw new Error("Failed to post comment")
    return await res.json()
  } catch (err) {
    console.error(err)
    return null
  }
}

// ✅ Like / Unlike a comment
export async function toggleLikeAPI(
  postId: number,
  commentId: number,
  userId: number,
  likedByCurrentUser: boolean
) {
  const value = likedByCurrentUser ? -1 : 1

  const res = await fetch(`/api/posts/${postId}/comments/${commentId}/like`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, value }),
  })

  if (!res.ok) throw new Error("Failed to toggle like")
  return await res.json()
}
