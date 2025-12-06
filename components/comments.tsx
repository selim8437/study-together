"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { MoreHorizontal, Heart } from "lucide-react"
import { useEffect, useState } from "react"
import { Comment, CommentsProps } from "@/lib/types/post"
import {
  fetchCommentsAPI,
  addCommentAPI,
  toggleLikeAPI,
} from "@/lib/api/comments"

export function Comments({ postId, userId }: CommentsProps) {
  const [comments, setComments] = useState<Comment[]>([])
  const [newComment, setNewComment] = useState("")
  const [loading, setLoading] = useState(false)

  // Load comments when postId changes
  useEffect(() => {
    fetchCommentsAPI(postId).then(setComments)
  }, [postId])

  const handleAddComment = async () => {
    if (!newComment.trim() || !userId) return

    setLoading(true)
    const created = await addCommentAPI(postId, userId, newComment.trim())
    if (created) {
      setComments((prev) => [...prev, created])
      setNewComment("")
    } else {
      alert("Error posting comment")
    }
    setLoading(false)
  }

  const handleLike = async (commentId: number, likedByCurrentUser: boolean) => {
    if (!userId) return
    try {
      const updated = await toggleLikeAPI(postId, commentId, userId, likedByCurrentUser)
      setComments((prev) =>
        prev.map((c) =>
          c.id === commentId
            ? {
                ...c,
                likes: updated.likes,
                dislikes: updated.dislikes,
                likedByCurrentUser: updated.userValue === 1,
              }
            : c
        )
      )
    } catch (err) {
      console.error(err)
      // rollback if error
      const fresh = await fetchCommentsAPI(postId)
      setComments(fresh)
    }
  }

  return (
    <div className="border-t border-border mt-4 pt-4">
      {/* Comment Input */}
      {userId && (
        <div className="flex gap-3 mb-4">
          <Avatar className="h-8 w-8">
            <AvatarImage src="/diverse-user-avatars.png" alt="Your avatar" />
            <AvatarFallback className="bg-primary text-primary-foreground text-xs">You</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <Textarea
              placeholder="Post your reply"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="min-h-[80px] resize-none border-border bg-background text-sm"
            />
            <div className="flex justify-end mt-2">
              <Button
                onClick={handleAddComment}
                disabled={!newComment.trim() || loading}
                size="sm"
                className="bg-primary hover:bg-primary/90"
              >
                Reply
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Comments List */}
      <div className="space-y-4">
        {comments.length === 0 ? (
          <p className="text-gray-500 text-sm">No comments yet.</p>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="flex gap-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src={comment.user?.avatar || "/placeholder.svg"} alt={comment.user?.name || "Unknown"} />
                <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                  {(comment.user?.name || "U")
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-medium text-sm text-card-foreground">{comment.user?.name || "Unknown"}</h4>
                  <span className="text-muted-foreground text-xs">@{comment.user?.handle || "unknown"}</span>
                  <span className="text-muted-foreground text-xs">·</span>
                  <span className="text-muted-foreground text-xs">{new Date(comment.createdAt).toLocaleString()}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 w-6 p-0 ml-auto text-muted-foreground hover:text-card-foreground"
                  >
                    <MoreHorizontal className="h-3 w-3" />
                  </Button>
                </div>

                <p className="text-sm text-card-foreground leading-relaxed mb-2">{comment.content}</p>

                <div className="flex items-center gap-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`flex items-center gap-1 h-6 px-2 transition-colors ${
                      comment.likedByCurrentUser
                        ? "text-red-500 hover:text-red-600"
                        : "text-muted-foreground hover:text-red-500"
                    }`}
                    onClick={() => handleLike(comment.id, comment.likedByCurrentUser)}
                  >
                    <Heart
                      className={`h-3 w-3 ${
                        comment.likedByCurrentUser ? "fill-current text-red-500" : "group-hover:fill-current"
                      }`}
                    />
                    <span className="text-xs">{comment.likes || 0}</span>
                  </Button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
