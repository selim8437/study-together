'use client'
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SessionProvider } from "next-auth/react";
import { StudyHeader } from "@/components/study-header";
import { ChatProvider } from "@/context/ChatContext"; // 👈 import ChatProvider

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <SessionProvider>
          <ChatProvider>  {/* 👈 wrap everything in ChatProvider */}
            <div className="flex flex-col h-screen">

            <StudyHeader />
            {children}
            </div>
          </ChatProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
