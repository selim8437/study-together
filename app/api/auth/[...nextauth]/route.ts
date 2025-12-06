import NextAuth from "next-auth"
import GoogleProvider from "next-auth/providers/google"
import { PrismaAdapter } from "@next-auth/prisma-adapter"
import { prisma } from "@/lib/prisma"
import { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, NEXTAUTH_SECRET } from "@/config/constants"
import type { Session } from "next-auth"
import type { User as NextAuthUser } from "next-auth"

// Define options only in module scope, don't export
const authOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    GoogleProvider({
      clientId: GOOGLE_CLIENT_ID,
      clientSecret: GOOGLE_CLIENT_SECRET,
    }),
  ],
  secret: NEXTAUTH_SECRET,
  callbacks: {
    async session({ session, user }: { session: Session; user: NextAuthUser }) {
      if (session.user) {
        session.user.id = Number(user.id)
        session.user.points = user.points
        session.user.image = user.image
      }
      return session
    },
  },
}

// Export only GET and POST as the Next.js handler
const handler = NextAuth(authOptions)
export { handler as GET, handler as POST }
