"use client"

import type React from "react"
import { Suspense, useEffect } from "react"
import { UserProvider } from "@/lib/user-context"

// <CHANGE> Add error boundary component to suppress ResizeObserver errors
function ErrorBoundary({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Suppress ResizeObserver errors - they're harmless browser quirks
    const handleError = (e: ErrorEvent) => {
      if (e.message.includes("ResizeObserver loop")) {
        e.stopImmediatePropagation()
        return true
      }
    }

    window.addEventListener("error", handleError)
    return () => window.removeEventListener("error", handleError)
  }, [])

  return <>{children}</>
}

export function LayoutClient({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <UserProvider>
      <ErrorBoundary>
        <Suspense fallback={null}>{children}</Suspense>
      </ErrorBoundary>
    </UserProvider>
  )
}
