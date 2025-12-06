'use client'

import { useEffect, useState } from "react"
import { PostType } from "../types/post"

export function usePosts(initialTake = 20, initialSkip = 0, currentUserId?: number) {
  const [posts, setPosts] = useState<PostType[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    async function fetchPosts() {
      setLoading(true)
      try {
        const res = await fetch(`/api/posts?take=${initialTake}&skip=${initialSkip}`)
        const data = await res.json()

        const normalized: PostType[] = (Array.isArray(data) ? data : []).map((p: any) => ({
          id: p.id,
          title: p.title || "Untitled",
          currentUserId,
          user: {
            id: p.user?.id || 0, // <--- added id
            name: p.user?.name || "Unknown",
            handle: (p.user?.name || "user").replace(/\s+/g, "").toLowerCase(),
            avatar: p.user?.image || `https://i.pravatar.cc/150?u=${p.id}`,
          },
          content: p.content,
          timestamp: new Date(p.createdAt || Date.now()).toLocaleString(),
          likes: Array.isArray(p.likes) ? p.likes.length : 0,
          likedByUser: currentUserId
            ? Array.isArray(p.likes) && p.likes.some((like: any) => like.userId === currentUserId)
            : false,
          retweets: p.retweets || 0,
          comments: p.comments || 0,
          image: p.image || `https://picsum.photos/seed/${p.id}/600/400`,
          subject: p.subject ? { id: p.subject.id, name: p.subject.name } : undefined,
          chapter: p.chapter ? { id: p.chapter.id, name: p.chapter.name } : undefined,
        }))

        setPosts(normalized)
      } catch (err) {
        console.error(err)
        setPosts([])
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [initialTake, initialSkip, currentUserId])

  return { posts, setPosts, loading }
}
