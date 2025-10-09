"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { useRouter } from "next/navigation"
import { useUser } from "@/lib/user-context"

// Mock session data
const MOCK_SESSION = {
  id: "session-1",
  title: "Career Success Visualization",
  type: "visualization",
  intention: "I am confident and successful in my career",
  category: "career",
  duration: 300, // 5 minutes
  participants: 47,
  content: {
    introduction:
      "Welcome to your collective manifestation session. You're joining 46 other people who share your intention for career success. Take a moment to feel connected to this powerful group energy.",
    phases: [
      {
        title: "Centering",
        duration: 60,
        instruction:
          "Close your eyes and take three deep breaths. Feel yourself settling into this moment, knowing you're supported by your manifestation community.",
      },
      {
        title: "Intention Setting",
        duration: 60,
        instruction:
          "Bring your career intention to mind: 'I am confident and successful in my career.' Feel the truth of these words resonating in your body.",
      },
      {
        title: "Visualization",
        duration: 120,
        instruction:
          "Visualize yourself in your ideal career situation. See yourself confident, successful, and fulfilled. Notice the details - where you are, what you're doing, how you feel. The energy of 47 people is amplifying this vision.",
      },
      {
        title: "Gratitude & Integration",
        duration: 60,
        instruction:
          "Feel deep gratitude for this manifestation already coming to pass. Send appreciation to your group members. When ready, slowly open your eyes, carrying this energy with you.",
      },
    ],
  },
  activeParticipants: [
    { id: "1", name: "Sarah Chen", avatar: "/placeholder.svg?key=sarah" },
    { id: "2", name: "Mike Johnson", avatar: "/placeholder.svg?key=mike" },
    { id: "3", name: "Emma Davis", avatar: "/placeholder.svg?key=emma" },
    { id: "4", name: "Alex Rivera", avatar: "/placeholder.svg?key=alex" },
  ],
}

export default function SessionPage() {
  const [isActive, setIsActive] = useState(false)
  const [currentPhase, setCurrentPhase] = useState(0)
  const [timeLeft, setTimeLeft] = useState(0)
  const [totalElapsed, setTotalElapsed] = useState(0)
  const [isCompleted, setIsCompleted] = useState(false)
  const [pulseIntensity, setPulseIntensity] = useState(1)
  const [showInstruction, setShowInstruction] = useState(true)
  const router = useRouter()
  const { user } = useUser()

  const userIntention = user?.currentIntention || MOCK_SESSION.intention

  const currentPhaseData = MOCK_SESSION.content.phases[currentPhase]
  const totalDuration = MOCK_SESSION.content.phases.reduce((sum, phase) => sum + phase.duration, 0)
  const progress = (totalElapsed / totalDuration) * 100

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1)
        setTotalElapsed((prev) => prev + 1)
      }, 1000)
    } else if (timeLeft === 0 && isActive) {
      if (currentPhase < MOCK_SESSION.content.phases.length - 1) {
        setCurrentPhase((prev) => prev + 1)
        setTimeLeft(MOCK_SESSION.content.phases[currentPhase + 1].duration)
      } else {
        setIsActive(false)
        setIsCompleted(true)
      }
    }
    return () => clearInterval(interval)
  }, [isActive, timeLeft, currentPhase])

  useEffect(() => {
    if (isActive) {
      const pulseInterval = setInterval(() => {
        setPulseIntensity((prev) => (prev === 1 ? 1.1 : 1))
      }, 2000)
      return () => clearInterval(pulseInterval)
    }
  }, [isActive])

  useEffect(() => {
    if (isActive) {
      setShowInstruction(true)
      const timer = setTimeout(() => {
        setShowInstruction(false)
      }, 5000) // Show for 5 seconds then fade
      return () => clearTimeout(timer)
    }
  }, [currentPhase, isActive])

  const startSession = () => {
    setIsActive(true)
    setTimeLeft(MOCK_SESSION.content.phases[0].duration)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const handleComplete = () => {
    // TODO: Save session completion to database
    console.log("Session completed")
    router.push("/progress")
  }

  if (isCompleted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl border border-border/50 bg-card/50 backdrop-blur-sm shadow-2xl shadow-primary/20">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <CardTitle className="text-2xl bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              Session Complete!
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-6">
            <p className="text-foreground leading-relaxed">
              Wonderful! You've completed your manifestation session alongside {MOCK_SESSION.participants} other people.
              Your collective energy is now working to manifest your shared intentions.
            </p>
            <div className="bg-green-500/10 p-4 rounded-lg border border-green-500/20">
              <h3 className="font-semibold text-green-400 mb-2">What happens next?</h3>
              <ul className="text-muted-foreground text-sm space-y-1">
                <li>• Your session energy continues working for you</li>
                <li>• Complete your daily progress check-in</li>
                <li>• Next group session in 6 hours</li>
                <li>• Share your experience on the timeline</li>
              </ul>
            </div>
            <Button
              onClick={handleComplete}
              className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 shadow-lg shadow-green-500/30"
            >
              Complete Daily Check-in
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto max-w-2xl p-4">
        {!isActive ? (
          <div className="space-y-6">
            <Card className="border border-border/50 bg-card/50 backdrop-blur-sm shadow-2xl shadow-primary/20">
              <CardHeader className="text-center">
                <Badge className="bg-primary/20 text-primary border-primary/30 mb-2">Visualization Session</Badge>
                <CardTitle className="text-2xl bg-gradient-to-r from-primary via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  {MOCK_SESSION.title}
                </CardTitle>
                <p className="text-muted-foreground mt-2">Duration: {Math.floor(totalDuration / 60)} minutes</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <p className="text-lg font-semibold text-foreground mb-2">Your Intention</p>
                  <p className="text-primary font-medium">"{userIntention}"</p>
                </div>

                <div className="bg-primary/10 p-4 rounded-lg border border-primary/20">
                  <p className="text-foreground font-semibold mb-2">You're joining a powerful group!</p>
                  <div className="flex items-center justify-between">
                    <div className="flex -space-x-2">
                      {MOCK_SESSION.activeParticipants.slice(0, 4).map((participant) => (
                        <Avatar key={participant.id} className="border-2 border-background w-8 h-8">
                          <AvatarImage src={participant.avatar || "/placeholder.svg"} />
                          <AvatarFallback className="text-xs bg-primary/20 text-primary">
                            {participant.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                      ))}
                      <div className="w-8 h-8 bg-primary/20 border-2 border-background rounded-full flex items-center justify-center">
                        <span className="text-xs text-primary">+{MOCK_SESSION.participants - 4}</span>
                      </div>
                    </div>
                    <span className="text-primary font-medium">{MOCK_SESSION.participants} people online</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="font-semibold text-foreground">Session Overview:</p>
                  {MOCK_SESSION.content.phases.map((phase, index) => (
                    <div key={index} className="flex items-center space-x-3 text-sm">
                      <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center text-xs font-medium text-primary">
                        {index + 1}
                      </div>
                      <span className="font-medium text-foreground">{phase.title}</span>
                      <span className="text-muted-foreground">({Math.floor(phase.duration / 60)} min)</span>
                    </div>
                  ))}
                </div>

                <Button
                  onClick={startSession}
                  className="w-full bg-gradient-to-r from-primary via-purple-500 to-pink-500 hover:from-primary/90 hover:via-purple-600 hover:to-pink-600 text-lg py-6 shadow-lg shadow-primary/30"
                >
                  Begin Session
                </Button>
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="fixed inset-0 bg-background flex items-center justify-center z-50">
            <div className="w-full max-w-2xl p-4 space-y-8">
              <div className="space-y-2">
                <Progress value={progress} className="w-full h-2 bg-border/30" />
                <p className="text-sm text-muted-foreground text-center">
                  Phase {currentPhase + 1} of {MOCK_SESSION.content.phases.length}
                </p>
              </div>

              <h2 className="text-2xl font-bold text-center bg-gradient-to-r from-primary via-purple-400 to-pink-400 bg-clip-text text-transparent">
                {currentPhaseData.title}
              </h2>

              <div className="relative w-64 h-64 mx-auto">
                <div
                  className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/30 via-purple-500/30 to-pink-500/30 opacity-50 blur-3xl animate-pulse"
                  style={{ transform: `scale(${pulseIntensity})` }}
                />
                <div
                  className="absolute inset-4 rounded-full bg-gradient-to-br from-primary via-purple-500 to-pink-500 transition-transform duration-2000"
                  style={{
                    boxShadow:
                      "0 0 80px rgba(139, 92, 246, 0.8), inset 0 0 60px rgba(255, 255, 255, 0.1), 0 20px 40px rgba(0, 0, 0, 0.3)",
                    transform: `scale(${pulseIntensity})`,
                  }}
                />
                <div
                  className="absolute inset-8 rounded-full border-4 border-white/20 animate-spin"
                  style={{ animationDuration: "8s" }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-white text-5xl font-bold drop-shadow-2xl">{formatTime(timeLeft)}</div>
                </div>
                <div className="absolute inset-0 overflow-visible">
                  {[...Array(12)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-3 h-3 bg-gradient-to-br from-white/80 to-purple-200/80 rounded-full animate-pulse"
                      style={{
                        top: `${50 + 45 * Math.sin((i * Math.PI * 2) / 12)}%`,
                        left: `${50 + 45 * Math.cos((i * Math.PI * 2) / 12)}%`,
                        animationDelay: `${i * 0.2}s`,
                        opacity: 0.7,
                        boxShadow: "0 0 15px rgba(255, 255, 255, 0.8)",
                      }}
                    />
                  ))}
                </div>
              </div>

              <div
                className={`max-w-md mx-auto text-center transition-opacity duration-1000 ${
                  showInstruction ? "opacity-100" : "opacity-0"
                }`}
              >
                <p className="text-foreground leading-relaxed text-lg">{currentPhaseData.instruction}</p>
              </div>

              <div className="bg-primary/10 p-4 rounded-lg border border-primary/20 text-center">
                <p className="text-primary text-sm">
                  <span className="font-semibold">{MOCK_SESSION.participants} people</span> are practicing with you
                  right now
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
