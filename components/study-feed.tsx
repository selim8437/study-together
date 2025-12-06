// components/StudyFeed.tsx
'use client'

import { useEffect, useState } from "react"
import { signIn } from "next-auth/react"
import CreatePostModal from "./CreatePostModal"
import { Post } from "./post"
import { usePosts } from "@/lib/hooks/usePosts"
import { createPost } from "@/lib/api/posts"
import { PostType } from "@/lib/types/post"
import { Subject } from "@/lib/types/chapSubject"
import { useChapters } from "@/lib/hooks/useChapters"
import { getSubjects } from "@/lib/api/subject"

interface StudyFeedProps {
  session: any
  userId?: number   // 👈 add this
}

export function StudyFeed({ session, userId }: StudyFeedProps) {
  // use `userId` if provided, otherwise fallback to logged in user
  const { posts, setPosts, loading: loadingPosts } = usePosts(20, 0, userId ?? session?.user?.id)
  const { chapters, loading: loadingChapters, fetchChapters } = useChapters()

  const [subjects, setSubjects] = useState<Subject[]>([])
  const [loadingSubjects, setLoadingSubjects] = useState(false)

  useEffect(() => {
    const loadSubjects = async () => {
      setLoadingSubjects(true)
      const subs = await getSubjects()
      setSubjects(subs)
      setLoadingSubjects(false)
    }
    loadSubjects()
  }, [])

  const submitPost = async (formData: any) => {
    if (!session) return signIn("google")

    try {
      const newPost: PostType = await createPost(formData)
      setPosts(prev => [newPost, ...prev])
    } catch (err: any) {
      alert(err.message || "Error creating post")
    }
  }

  const loading = loadingPosts || loadingSubjects || loadingChapters

  return (
    <div className="max-w-1xl mx-auto space-y-4">
      {/* Only show create post modal if it's the owner's profile */}
      {(!userId || userId === session?.user?.id) && (
        <CreatePostModal
          subjects={subjects}
          session={session}
          loading={loading}
          onSubmit={submitPost}
        />
      )}

      <div className="space-y-6">
        {posts.length === 0 ? (
          <p className="text-center text-gray-500">No posts yet.</p>
        ) : (
          posts.map(post => <Post key={post.id} post={post} />)
        )}
      </div>
    </div>
  )
}
