// components/Post.tsx
'use client'

import { useEffect, useState } from "react"
import { Card, CardContent, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Heart, MessageCircle, Repeat2, Share, MoreHorizontal, BookOpen, Hash } from "lucide-react"
import { Comments } from "./comments"
import { PostType } from "@/lib/types/post"
import { toggleLike } from "@/lib/api/posts"

interface PostProps {
  post: PostType
}


export function Post({ post }: PostProps) {
  const [showComments, setShowComments] = useState(false)
  const [likes, setLikes] = useState(post.likes)
  const [liked, setLiked] = useState(false)
  const [processing, setProcessing] = useState(false)
  
useEffect(() => {
  setLiked(post.likedByUser || false)
}, [post.likedByUser])
const handleLikePost = async () => {
    if (!post.currentUserId || processing) return
    setProcessing(true)

    try {
      const updated = await toggleLike(post.id, post.currentUserId)
      setLikes(updated.likes)
      setLiked(updated.likedByUser)
    } catch (err) {
      console.error(err)
    } finally {
      setProcessing(false)
    }
  }

  return (
    <Card className="border border-gray-300 bg-white hover:bg-gray-50 transition-colors duration-200">
      <CardContent className="p-4">

        {/* Title */}
        {post.title && (
          <CardTitle className="text-green-600 font-bold text-lg mb-2 truncate">
            {post.title}
          </CardTitle>
        )}

        {/* User Info */}
        <div className="flex items-start gap-3 mb-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src={post.user.avatar || "/placeholder.svg"} alt={post.user.name} />
            <AvatarFallback className="bg-black text-white">
              {post.user.name.split(" ").map((n) => n[0]).join("")}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-semibold text-black truncate">{post.user.name}</h3>
              <span className="text-gray-500 text-sm">@{post.user.handle}</span>
              <span className="text-gray-500 text-sm">·</span>
              <span className="text-gray-500 text-sm">{post.timestamp}</span>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-gray-500 hover:text-black">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>

       {/* Tags */}
<div className="flex items-center gap-2 mb-3">
  {post.subject && (
    <div className="flex items-center gap-1 px-2 py-1 bg-gray-200 text-black rounded-full text-xs font-medium">
      <BookOpen className="h-3 w-3" />
      <span>{post.subject.name}</span>
    </div>
  )}
  {post.chapter && (
    <div className="flex items-center gap-1 px-2 py-1 bg-gray-200 text-black rounded-full text-xs font-medium">
      <Hash className="h-3 w-3" />
      <span>{post.chapter.name}</span>
    </div>
  )}
</div>

        {/* Content */}
        <div className="mb-3">
          <p className="text-black leading-relaxed whitespace-pre-wrap">{post.content}</p>
          {post.image && (
            <div className="mt-3 rounded-lg overflow-hidden border border-gray-300">
              <img src={post.image} alt="Post image" className="w-full h-auto object-cover" />
            </div>
          )}
        </div>

        {/* Engagement */}
        <div className="flex items-center justify-between max-w-md">
          <Button
            variant="ghost"
            size="sm"
            className="flex items-center gap-2 text-gray-500 hover:text-black hover:bg-gray-100 transition-colors group"
            onClick={() => setShowComments(!showComments)}
          >
            <MessageCircle className="h-4 w-4 group-hover:fill-current" />
            <span className="text-sm">{post.comments}</span>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            className="flex items-center gap-2 text-gray-500 hover:text-black hover:bg-gray-100 transition-colors group"
          >
            <Repeat2 className="h-4 w-4 group-hover:fill-current" />
            <span className="text-sm">{post.retweets}</span>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            className={`flex items-center gap-2 transition-colors ${processing ? "opacity-50 cursor-not-allowed" : ""}`}
            onClick={handleLikePost}
            disabled={processing}
          >
            <Heart
              className={`h-4 w-4 transition-colors ${liked ? "text-red-500 fill-current " : "text-gray-500"}`}
            />
            <span className="text-sm">{likes}</span>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            className="flex items-center gap-2 text-gray-500 hover:text-black hover:bg-gray-100 transition-colors"
          >
            <Share className="h-4 w-4" />
          </Button>
        </div>

        {/* Comments Section */}
        {showComments && <Comments postId={post.id} userId={post.currentUserId} />}
      </CardContent>
    </Card>
  )
}
