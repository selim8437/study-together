// src/types/user.ts
export interface UserProfile {
  name?: string | null
  image?: string | null
  email?: string | null
}
export interface ProfileButtonProps {
  user: UserProfile
}
