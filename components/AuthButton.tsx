"use client"

import { signIn, signOut } from "next-auth/react"
import { Button } from "@/components/ui/button"

interface AuthButtonProps {
  session: any
}

export default function AuthButton({ session }: AuthButtonProps) {
  if (session?.user) {
    return (
      <Button
        variant="secondary"
        size="sm"
        className="rounded-full shadow-sm"
        onClick={() => signOut()}
      >
        Sign out
      </Button>
    )
  }

  return (
    <Button
      variant="secondary"
      size="sm"
      className="rounded-full shadow-sm"
      onClick={() => signIn("google")}
    >
      Sign in
    </Button>
  )
}
