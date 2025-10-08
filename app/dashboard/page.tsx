"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"
import { useUser } from "@/lib/user-context"
import { BackButton } from "@/components/back-button"
import { Footer } from "@/components/footer"

// Mock data - removed hardcoded user name
const MOCK_USER_DATA = {
  activeIntentions: [
    {
      id: "1",
      title: "I am confident and successful in my career",
      category: "career",
      groupSize: 47,
      progress: 65,
      daysActive: 12,
      nextSession: "2024-01-20T14:00:00Z",
      lastSession: "2024-01-20T08:00:00Z",
      completedToday: true,
    },
  ],
  upcomingSessions: [
    {
      id: "1",
      title: "Career Success Visualization",
      time: "2024-01-20T14:00:00Z",
      type: "visualization",
      groupSize: 47,
    },
    {
      id: "2",
      title: "Confidence Affirmations",
      time: "2024-01-20T20:00:00Z",
      type: "affirmation",
      groupSize: 47,
    },
  ],
  recentActivity: [
    {
      id: "1",
      user: "Sarah Chen",
      action: "completed a visualization session",
      time: "2 hours ago",
      avatar: "/placeholder.svg?key=sarah",
    },
    {
      id: "2",
      user: "Mike Johnson",
      action: "shared progress on their intention",
      time: "4 hours ago",
      avatar: "/placeholder.svg?key=mike",
    },
    {
      id: "3",
      user: "Emma Davis",
      action: "joined your manifestation group",
      time: "6 hours ago",
      avatar: "/placeholder.svg?key=emma",
    },
  ],
}

export default function DashboardPage() {
  const [selectedIntention, setSelectedIntention] = useState(MOCK_USER_DATA.activeIntentions[0])
  const { user } = useUser()

  const formatTime = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffHours = Math.abs(date.getTime() - now.getTime()) / (1000 * 60 * 60)

    if (diffHours < 1) {
      return "Starting soon"
    } else if (diffHours < 24) {
      return `In ${Math.round(diffHours)} hours`
    } else {
      return date.toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <div className="flex-1 p-4">
        <div className="container mx-auto max-w-6xl mb-4">
          <BackButton href="/" label="Home" />
        </div>
        <div className="container mx-auto max-w-6xl">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Welcome back, {user?.displayName || "Friend"}!
              </h1>
              <p className="text-muted-foreground">Continue your manifestation journey</p>
            </div>
            <div className="flex gap-2">
              <Button asChild variant="outline" className="hover:bg-primary/10 hover:border-primary/50 bg-transparent">
                <Link href="/profile">Profile</Link>
              </Button>
              <Button asChild className="bg-primary hover:bg-primary/90 shadow-lg shadow-primary/30">
                <Link href="/timeline">View Timeline</Link>
              </Button>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="border border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all">
                <CardHeader>
                  <CardTitle>Your Active Intentions</CardTitle>
                  <CardDescription>Track your manifestation progress</CardDescription>
                </CardHeader>
                <CardContent>
                  {MOCK_USER_DATA.activeIntentions.map((intention) => (
                    <div key={intention.id} className="space-y-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <Badge className="bg-primary/20 text-primary border-primary/30 mb-2">Career & Success</Badge>
                          <h3 className="font-semibold text-foreground mb-1">"{intention.title}"</h3>
                          <p className="text-sm text-muted-foreground">
                            {intention.groupSize} people • {intention.daysActive} days active
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-primary">{intention.progress}%</div>
                          <div className="text-xs text-muted-foreground">Progress</div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm text-muted-foreground">
                          <span>Manifestation Progress</span>
                          <span>{intention.progress}%</span>
                        </div>
                        <Progress value={intention.progress} className="h-2" />
                      </div>

                      <div className="flex justify-between items-center pt-2">
                        <div className="flex items-center space-x-2">
                          {intention.completedToday ? (
                            <div className="flex items-center text-green-400">
                              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                <path
                                  fillRule="evenodd"
                                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                  clipRule="evenodd"
                                />
                              </svg>
                              <span className="text-sm">Today's session completed</span>
                            </div>
                          ) : (
                            <div className="text-sm text-muted-foreground">
                              Next session: {formatTime(intention.nextSession)}
                            </div>
                          )}
                        </div>
                        <Button size="sm" variant="outline" className="hover:bg-primary/10 bg-transparent">
                          View Details
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="border border-border/50 bg-card/50 backdrop-blur-sm hover:border-accent/30 transition-all">
                <CardHeader>
                  <CardTitle>Upcoming Sessions</CardTitle>
                  <CardDescription>Your scheduled mindfulness practices</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {MOCK_USER_DATA.upcomingSessions.map((session) => (
                      <div
                        key={session.id}
                        className="flex justify-between items-center p-4 bg-muted/30 rounded-lg border border-border/30 hover:bg-muted/50 hover:border-primary/30 transition-all"
                      >
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center border border-primary/30">
                            {session.type === "visualization" && (
                              <svg
                                className="w-6 h-6 text-primary"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                />
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                                />
                              </svg>
                            )}
                            {session.type === "affirmation" && (
                              <svg
                                className="w-6 h-6 text-primary"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"
                                />
                              </svg>
                            )}
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground">{session.title}</h4>
                            <p className="text-sm text-muted-foreground">
                              {session.groupSize} participants • {formatTime(session.time)}
                            </p>
                          </div>
                        </div>
                        <Button size="sm" className="bg-primary hover:bg-primary/90 shadow-lg shadow-primary/30">
                          Join Session
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Card className="border border-border/50 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-lg">Your Stats</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-primary">12</div>
                      <div className="text-sm text-muted-foreground">Days Active</div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <div className="text-xl font-bold text-green-400">24</div>
                        <div className="text-xs text-muted-foreground">Sessions Completed</div>
                      </div>
                      <div>
                        <div className="text-xl font-bold text-accent">47</div>
                        <div className="text-xs text-muted-foreground">Group Members</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border border-border/50 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-lg">Group Activity</CardTitle>
                  <CardDescription>What your manifestation group is up to</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {MOCK_USER_DATA.recentActivity.map((activity) => (
                      <div key={activity.id} className="flex items-start space-x-3">
                        <Avatar className="w-8 h-8 border border-primary/30">
                          <AvatarImage src={activity.avatar || "/placeholder.svg"} />
                          <AvatarFallback className="text-xs bg-primary/20 text-primary">
                            {activity.user
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-foreground">
                            <span className="font-medium">{activity.user}</span> {activity.action}
                          </p>
                          <p className="text-xs text-muted-foreground">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border border-border/50 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-lg">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button
                    asChild
                    variant="outline"
                    className="w-full justify-start hover:bg-primary/10 hover:border-primary/50 bg-transparent"
                  >
                    <Link href="/set-intention">Add New Intention</Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="w-full justify-start hover:bg-primary/10 hover:border-primary/50 bg-transparent"
                  >
                    <Link href="/progress">Log Progress</Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="w-full justify-start hover:bg-primary/10 hover:border-primary/50 bg-transparent"
                  >
                    <Link href="/timeline">Share Update</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
