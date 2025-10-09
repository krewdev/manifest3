"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

interface User {
  id: string
  displayName: string
  email: string
  bio?: string
  location?: string
  timezone?: string
  mindfulnessExperience?: string
  primaryGoals?: string
  preferredPracticeTime?: string
  joinedDate: string
  activeIntentions: number
  completedSessions: number
  currentIntention?: {
    title: string
    description: string
    category: string
    isPublic: boolean
    createdAt: string
  }
}

interface UserContextType {
  user: User | null
  setUser: (user: User | null) => void
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const storedUser = localStorage.getItem("manidex_user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
  }, [])

  useEffect(() => {
    if (user) {
      localStorage.setItem("manidex_user", JSON.stringify(user))
    }
  }, [user])

  return <UserContext.Provider value={{ user, setUser }}>{children}</UserContext.Provider>
}

export function useUser() {
  const context = useContext(UserContext)
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider")
  }
  return context
}
