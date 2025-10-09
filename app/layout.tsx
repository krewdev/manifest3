import type React from "react"
import type { Metadata } from "next"import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Suspense } from "react"
import { UserProvider } from "@/lib/user-context"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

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
    <html lang="en" className="dark bg-background">
      <body
        className={`font-sans $dark shadow-xl shadow-xl shadow-sm shadow-sm shadow-xs shadow-sm shadow-xl text-card text-foreground text-chart-4 text-input text-primary-foreground text-popover text-card text-foreground text-card text-background bg-popover bg-card-foreground bg-card-foreground bg-cardstSans.variable} ${GeistMono.variable} ${playfair.variable} min-h-screen flex flex-col`}
      >
        <UserProvider>
          <Suspense fallback={null}>{children}</Suspense>
        </UserProvider>
      </body>
    </html>
  )
}
