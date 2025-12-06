import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MessageCircle, MoreHorizontal, UserPlus } from "lucide-react"

interface ProfileHeaderProps {
  user: {
    id: number
    name: string
    handle: string
    image?: string
    bio?: string
    stats?: {
      following: number
      followers: number
      posts: number
    }
  }
}

export function ProfileHeader({ user }: ProfileHeaderProps) {
  return (
    <Card className="border-0 rounded-none bg-background">
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Profile Picture */}
          <div className="flex-shrink-0">
            <Avatar className="w-32 h-32 md:w-40 md:h-40">
              <AvatarImage src={user.image || "/professional-profile.png"} alt={user.name} />
              <AvatarFallback className="text-2xl font-semibold bg-muted">
                {user.name?.[0] ?? "?"}
              </AvatarFallback>
            </Avatar>
          </div>

          {/* User Info */}
          <div className="flex-1 space-y-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">{user.name}</h1>
              <p className="text-lg text-muted-foreground mb-3">@{user.handle}</p>
              {user.bio && (
                <p className="text-foreground leading-relaxed max-w-2xl">
                  {user.bio}
                </p>
              )}
            </div>

            {/* Stats */}
            {user.stats && (
              <div className="flex gap-6 text-sm">
                <div className="text-center">
                  <div className="font-semibold text-foreground">{user.stats.following}</div>
                  <div className="text-muted-foreground">Following</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold text-foreground">{user.stats.followers}</div>
                  <div className="text-muted-foreground">Followers</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold text-foreground">{user.stats.posts}</div>
                  <div className="text-muted-foreground">Posts</div>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3 pt-2">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <UserPlus className="w-4 h-4 mr-2" />
                Follow
              </Button>
              <Button variant="outline" className="border-border bg-transparent">
                <MessageCircle className="w-4 h-4 mr-2" />
                Message
              </Button>
              <Button variant="outline" size="icon" className="border-border bg-transparent">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
