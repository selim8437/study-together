// lib/api/posts.ts
export async function createPost(formData: any) {
  const res = await fetch("/api/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  })

  if (!res.ok) {
    const err = await res.json()
    throw new Error(err.error || "Failed to create post")
  }

  return res.json()
}
// lib/api/posts.ts
export async function toggleLike(postId: number, userId: number) {
  const res = await fetch(`/api/posts/${postId}/like`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId }),
  })

  if (!res.ok) {
    throw new Error("Failed to toggle like")
  }

  return res.json() as Promise<{ likes: number; likedByUser: boolean }>
}


