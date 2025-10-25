export interface User {
  id: string
  name: string
  email: string
  createdAt: Date
  profileComplete: boolean
}

export interface Intention {
  id: string
  userId: string
  title: string
  description: string
  category: string
  createdAt: Date
  isActive: boolean
}

export interface IntentionMatch {
  intentionId: string
  userCount: number
  users: User[]
}

export interface ProgressEntry {
  id: string
  userId: string
  intentionId: string
  date: Date
  rating: number
  notes: string
  isPublic: boolean
}

export interface MindfulnessSession {
  id: string
  intentionId: string
  type: "visualization" | "meditation" | "affirmation"
  title: string
  content: string
  duration: number
  scheduledAt: Date
}
