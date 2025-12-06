'use client'

import { ProfileHeader } from "@/components/profile-header"
import { StudyFeed } from "@/components/study-feed"
import { useSession } from "next-auth/react"

export default function ProfilePage() {
  const { data: session } = useSession()  // ✅ get session from next-auth

  const profileUser = {
    id: 1,
    name: "John Doe",
    handle: "johndoe",
    image: "/professional-profile.png",
    bio: "Software engineer passionate about building amazing user experiences 🚀",
    stats: {
      following: 1234,
      followers: 5678,
      posts: 892,
    },
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto">
        <ProfileHeader user={profileUser} />
        <StudyFeed userId={profileUser.id} session={session} />
      </div>
    </div>
  )
}
