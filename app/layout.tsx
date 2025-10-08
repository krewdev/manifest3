import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Suspense } from "react"
import { UserProvider } from "@/lib/user-context"
import "./globals.css"

export const metadata: Metadata = {
  title: "mani-Dex - Collective Intention Setting",
  description: "Join a community to set intentions, practice mindfulness, and manifest your goals together",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} min-h-screen flex flex-col`}>
        <UserProvider>
          <Suspense fallback={null}>{children}</Suspense>
        </UserProvider>
      </body>
    </html>
  )
}
