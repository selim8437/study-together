"use client"

import MessagesButton from "./MessagesButton"
import ProfileButton from "./ProfileButton"
import PointsBadge from "./PointsBadge"
import { useSession } from "next-auth/react"

export default function MobileMenu() {
  const { data: session } = useSession()

  return (
    <div className="md:hidden bg-primary text-primary-foreground px-4 py-3 space-y-3">
      {session?.user && <PointsBadge points={session.user.points ?? 0} />}
      {session && <MessagesButton />}
      {session && <ProfileButton user={session.user} />}
    </div>
  )
}
