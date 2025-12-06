"use client"

import { useSession } from "next-auth/react"
import { Menu } from "lucide-react"
import { useState } from "react"

import Logo from "./Logo"
import SearchBar from "./SearchBar"
import MessagesButton from "./MessagesButton"
import PointsBadge from "./PointsBadge"
import ProfileButton from "./ProfileButton"
import AuthButton from "./AuthButton"
import MobileMenu from "./MobileMenu"



export function StudyHeader() {
  const { data: session } = useSession()
  const [menuOpen, setMenuOpen] = useState(false)

  return (

    <header className="  shadow-md">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        
        <Logo />
        <SearchBar />

        {/* Right side */}
        <div className="hidden md:flex items-center gap-3">
          {session?.user && <PointsBadge points={session.user.points ?? 0} />}
          {session && <MessagesButton />}
         {session ? (
  <ProfileButton user={session.user} />
) : (
  <AuthButton session={null} />
)}
        </div>

        {/* Mobile menu button */}
        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          <Menu className="h-6 w-6" />
        </button>
      </div>

      {menuOpen && <MobileMenu />}
    </header>
  )
}
