"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useRouter } from "next/navigation"
import { BackButton } from "@/components/back-button"
import { useUser } from "@/lib/user-context"
import { Footer } from "@/components/footer"

// Mock data - would come from database
const MOCK_INTENTION_MATCHES = {
  exactMatches: [
    {
      id: "1",
      title: "I am confident and successful in my career",
      category: "career",
      userCount: 47,
      users: [
        { id: "1", name: "Sarah Chen", avatar: "/placeholder.svg?key=user1", location: "San Francisco" },
        { id: "2", name: "Mike Johnson", avatar: "/placeholder.svg?key=user2", location: "New York" },
        { id: "3", name: "Emma Davis", avatar: "/placeholder.svg?key=user3", location: "London" },
      ],
      nextSession: "2024-01-20T14:00:00Z",
      isJoined: false,
    },
  ],
  similarMatches: [
    {
      id: "2",
      title: "I attract my dream job effortlessly",
      category: "career",
      userCount: 23,
      users: [
        { id: "4", name: "Alex Rivera", avatar: "/placeholder.svg?key=user4", location: "Austin" },
        { id: "5", name: "Lisa Wang", avatar: "/placeholder.svg?key=user5", location: "Seattle" },
      ],
      nextSession: "2024-01-20T16:00:00Z",
      isJoined: false,
    },
    {
      id: "3",
      title: "I am worthy of professional success",
      category: "career",
      userCount: 31,
      users: [
        { id: "6", name: "David Kim", avatar: "/placeholder.svg?key=user6", location: "Toronto" },
        { id: "7", name: "Maria Garcia", avatar: "/placeholder.svg?key=user7", location: "Madrid" },
      ],
      nextSession: "2024-01-20T18:00:00Z",
      isJoined: false,
    },
  ],
}

export default function IntentionMatchesPage() {
  const [selectedMatch, setSelectedMatch] = useState<string | null>(null)
  const [isJoining, setIsJoining] = useState(false)
  const router = useRouter()
  const { user } = useUser()

  const userIntention = user?.currentIntention || {
    title: "I am confident and successful in my career",
    category: "career",
    description: "I want to advance in my career and feel confident in my abilities.",
  }

  const handleJoinGroup = async (matchId: string) => {
    setIsJoining(true)
    // TODO: Join group in database
    console.log("[v0] Joining group:", matchId)
    setTimeout(() => {
      setIsJoining(false)
      router.push("/dashboard")
    }, 1500)
  }

  const formatNextSession = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    })
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <div className="flex-1 p-4">
        <div className="container mx-auto max-w-4xl">
          <div className="mb-4">
            <BackButton href="/set-intention" />
          </div>
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary via-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
              Find Your Manifestation Group
            </h1>
            <p className="text-muted-foreground">Connect with others who share your intention</p>
          </div>

          {/* User's Intention */}
          <Card className="mb-8 border border-border/50 bg-card/50 backdrop-blur-sm shadow-xl shadow-primary/10">
            <CardHeader>
              <CardTitle className="text-lg">Your Intention</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-start space-x-4">
                <Badge className="bg-primary/20 text-primary border-primary/30">
                  {userIntention.category.charAt(0).toUpperCase() + userIntention.category.slice(1)}
                </Badge>
                <div className="flex-1">
                  <p className="font-semibold text-foreground mb-2">"{userIntention.title}"</p>
                  <p className="text-muted-foreground text-sm">{userIntention.description}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Exact Matches */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">Perfect Matches</h2>
            <p className="text-muted-foreground mb-6">Groups with the exact same intention as yours</p>

            {MOCK_INTENTION_MATCHES.exactMatches.map((match) => (
              <Card
                key={match.id}
                className="mb-4 border border-border/50 bg-card/50 backdrop-blur-sm shadow-xl shadow-primary/10"
              >
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <CardTitle className="text-lg text-green-700">✨ Perfect Match</CardTitle>
                      <CardDescription className="text-base font-medium text-foreground mt-1">
                        "{match.title}"
                      </CardDescription>
                    </div>
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      {match.userCount} members
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm font-medium text-foreground mb-2">Recent members:</p>
                      <div className="flex -space-x-2">
                        {match.users.slice(0, 5).map((user) => (
                          <Avatar key={user.id} className="border-2 border-white w-8 h-8">
                            <AvatarImage src={user.avatar || "/placeholder.svg"} />
                            <AvatarFallback className="text-xs">
                              {user.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                        ))}
                        {match.userCount > 5 && (
                          <div className="w-8 h-8 bg-gray-100 border-2 border-white rounded-full flex items-center justify-center">
                            <span className="text-xs text-foreground">+{match.userCount - 5}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-sm text-muted-foreground">Next session:</p>
                        <p className="font-medium text-foreground">{formatNextSession(match.nextSession)}</p>
                      </div>
                      <Button
                        onClick={() => handleJoinGroup(match.id)}
                        disabled={isJoining}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        {isJoining ? "Joining..." : "Join This Group"}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Similar Matches */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">Similar Intentions</h2>
            <p className="text-muted-foreground mb-6">Groups with related intentions in the same category</p>

            <div className="grid gap-4">
              {MOCK_INTENTION_MATCHES.similarMatches.map((match) => (
                <Card
                  key={match.id}
                  className="border border-border/50 bg-card/50 backdrop-blur-sm shadow-xl shadow-primary/10"
                >
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <CardTitle className="text-lg text-blue-700">Similar Match</CardTitle>
                        <CardDescription className="text-base font-medium text-foreground mt-1">
                          "{match.title}"
                        </CardDescription>
                      </div>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                        {match.userCount} members
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm font-medium text-foreground mb-2">Recent members:</p>
                        <div className="flex -space-x-2">
                          {match.users.slice(0, 3).map((user) => (
                            <Avatar key={user.id} className="border-2 border-white w-8 h-8">
                              <AvatarImage src={user.avatar || "/placeholder.svg"} />
                              <AvatarFallback className="text-xs">
                                {user.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                          ))}
                          {match.userCount > 3 && (
                            <div className="w-8 h-8 bg-gray-100 border-2 border-white rounded-full flex items-center justify-center">
                              <span className="text-xs text-foreground">+{match.userCount - 3}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-sm text-muted-foreground">Next session:</p>
                          <p className="font-medium text-foreground">{formatNextSession(match.nextSession)}</p>
                        </div>
                        <Button
                          onClick={() => handleJoinGroup(match.id)}
                          disabled={isJoining}
                          variant="outline"
                          className="border-blue-200 text-blue-700 hover:bg-blue-50"
                        >
                          {isJoining ? "Joining..." : "Join Group"}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Create New Group Option */}
          <Card className="border border-border/50 bg-card/50 backdrop-blur-sm shadow-xl shadow-primary/10">
            <CardHeader>
              <CardTitle className="text-lg">Don't see a perfect match?</CardTitle>
              <CardDescription>Start your own manifestation group and invite others to join</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Your intention will be shared with the community</p>
                  <p className="font-medium text-foreground">"{userIntention.title}"</p>
                </div>
                <Button
                  variant="outline"
                  className="border-purple-200 text-purple-700 hover:bg-purple-50 bg-transparent"
                >
                  Create New Group
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      <Footer />
    </div>
  )
}
