import { NEXTAUTH_SECRET, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET } from "@/config/constants"
import { NextAuthOptions } from "next-auth"
import GoogleProvider from "next-auth/providers/google"
import { PrismaAdapter } from "@next-auth/prisma-adapter"
import { prisma } from "@/lib/prisma"

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    GoogleProvider({
      clientId: GOOGLE_CLIENT_ID,
      clientSecret: GOOGLE_CLIENT_SECRET,
    }),
  ],
  secret: NEXTAUTH_SECRET,
  session: {
    strategy: "database", // or "jwt" depending on what you want
  },
  callbacks: {
    async session({ session, user }) {
      if (session.user) {
        session.user.id = Number(user.id)
        session.user.points = user.points
        session.user.image = user.image ?? undefined
      }
      return session
    },
  },
  pages: {
    signIn: "/auth/signin",
  },
}
