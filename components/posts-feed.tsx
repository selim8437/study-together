import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Heart, MessageCircle, Repeat2, Share } from "lucide-react"

const posts = [
  {
    id: 1,
    content:
      "Just shipped a new feature that I'm really excited about! The team worked incredibly hard to make this happen. Can't wait to see how users respond to it. 🎉",
    timestamp: "2 hours ago",
    likes: 42,
    comments: 8,
    shares: 3,
    image: "/software-development-workspace.png",
  },
  {
    id: 2,
    content:
      "Beautiful sunset from my office window today. Sometimes it's important to pause and appreciate the simple moments in life. Hope everyone is having a great day! ☀️",
    timestamp: "1 day ago",
    likes: 128,
    comments: 15,
    shares: 7,
    image: "/beautiful-sunset-office-window.jpg",
  },
  {
    id: 3,
    content:
      "Thoughts on the latest React updates? The new concurrent features are game-changing for performance. Would love to hear what everyone else thinks about the direction they're taking.",
    timestamp: "3 days ago",
    likes: 89,
    comments: 23,
    shares: 12,
  },
]

export function PostsFeed() {
  return (
    <div className="space-y-4 p-4">
      <h2 className="text-xl font-semibold text-foreground mb-4">Posts</h2>

      {posts.map((post) => (
        <Card key={post.id} className="bg-card border-border">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-3">
              <Avatar className="w-10 h-10">
                <AvatarImage src="/diverse-profile-avatars.png" alt="User avatar" />
                <AvatarFallback className="bg-muted text-sm">JD</AvatarFallback>
              </Avatar>
              <div>
                <div className="font-semibold text-card-foreground">John Doe</div>
                <div className="text-sm text-muted-foreground">{post.timestamp}</div>
              </div>
            </div>
          </CardHeader>

          <CardContent className="pt-0">
            <p className="text-card-foreground leading-relaxed mb-4">{post.content}</p>

            {post.image && (
              <div className="mb-4 rounded-lg overflow-hidden">
                <img src={post.image || "/placeholder.svg"} alt="Post content" className="w-full h-auto object-cover" />
              </div>
            )}

            {/* Interaction Buttons */}
            <div className="flex items-center justify-between pt-3 border-t border-border">
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-accent">
                <Heart className="w-4 h-4 mr-2" />
                {post.likes}
              </Button>
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-accent">
                <MessageCircle className="w-4 h-4 mr-2" />
                {post.comments}
              </Button>
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-accent">
                <Repeat2 className="w-4 h-4 mr-2" />
                {post.shares}
              </Button>
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-accent">
                <Share className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
