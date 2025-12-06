import NextAuth, { DefaultSession, DefaultUser } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: number;
      points?: number;
    } & DefaultSession["user"];
  }

  interface User extends DefaultUser {
    points?: number;
  }
}
