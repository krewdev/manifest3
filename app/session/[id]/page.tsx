"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { useRouter } from "next/navigation"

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
  const router = useRouter()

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
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl border-0 shadow-xl bg-white/90 backdrop-blur-sm">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <CardTitle className="text-2xl text-green-700">Session Complete!</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-6">
            <p className="text-gray-700 leading-relaxed">
              Wonderful! You've completed your manifestation session alongside {MOCK_SESSION.participants} other people.
              Your collective energy is now working to manifest your shared intentions.
            </p>
            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="font-semibold text-green-900 mb-2">What happens next?</h3>
              <ul className="text-green-700 text-sm space-y-1">
                <li>• Your session energy continues working for you</li>
                <li>• Complete your daily progress check-in</li>
                <li>• Next group session in 6 hours</li>
                <li>• Share your experience on the timeline</li>
              </ul>
            </div>
            <Button onClick={handleComplete} className="w-full bg-green-600 hover:bg-green-700">
              Complete Daily Check-in
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-4">
      <div className="container mx-auto max-w-2xl">
        {!isActive ? (
          <div className="space-y-6">
            <Card className="border-0 shadow-2xl bg-white/95 backdrop-blur-md">
              <CardHeader className="text-center">
                <Badge className="bg-blue-100 text-blue-800 mb-2">Visualization Session</Badge>
                <CardTitle className="text-2xl">{MOCK_SESSION.title}</CardTitle>
                <p className="text-gray-600 mt-2">Duration: {Math.floor(totalDuration / 60)} minutes</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <p className="text-lg font-semibold text-gray-900 mb-2">Your Intention</p>
                  <p className="text-indigo-700 font-medium">"{MOCK_SESSION.intention}"</p>
                </div>

                <div className="bg-indigo-50 p-4 rounded-lg">
                  <p className="text-indigo-900 font-semibold mb-2">You're joining a powerful group!</p>
                  <div className="flex items-center justify-between">
                    <div className="flex -space-x-2">
                      {MOCK_SESSION.activeParticipants.slice(0, 4).map((participant) => (
                        <Avatar key={participant.id} className="border-2 border-white w-8 h-8">
                          <AvatarImage src={participant.avatar || "/placeholder.svg"} />
                          <AvatarFallback className="text-xs">
                            {participant.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                      ))}
                      <div className="w-8 h-8 bg-indigo-200 border-2 border-white rounded-full flex items-center justify-center">
                        <span className="text-xs text-indigo-700">+{MOCK_SESSION.participants - 4}</span>
                      </div>
                    </div>
                    <span className="text-indigo-700 font-medium">{MOCK_SESSION.participants} people online</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="font-semibold text-gray-900">Session Overview:</p>
                  {MOCK_SESSION.content.phases.map((phase, index) => (
                    <div key={index} className="flex items-center space-x-3 text-sm">
                      <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center text-xs font-medium">
                        {index + 1}
                      </div>
                      <span className="font-medium">{phase.title}</span>
                      <span className="text-gray-500">({Math.floor(phase.duration / 60)} min)</span>
                    </div>
                  ))}
                </div>

                <Button onClick={startSession} className="w-full bg-indigo-600 hover:bg-indigo-700 text-lg py-6">
                  Begin Session
                </Button>
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="space-y-6">
            <Card className="border-0 shadow-2xl bg-white/95 backdrop-blur-md">
              <CardHeader className="text-center">
                <div className="mb-4">
                  <Progress value={progress} className="w-full h-2" />
                  <p className="text-sm text-gray-500 mt-2">
                    Phase {currentPhase + 1} of {MOCK_SESSION.content.phases.length}
                  </p>
                </div>
                <CardTitle className="text-xl bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  {currentPhaseData.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-8">
                <div className="relative w-56 h-56 mx-auto">
                  <div
                    className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-400 via-purple-500 to-pink-500 opacity-30 blur-2xl animate-pulse"
                    style={{ transform: `scale(${pulseIntensity})` }}
                  />
                  <div
                    className="absolute inset-4 rounded-full bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-600 transition-transform duration-2000"
                    style={{
                      boxShadow:
                        "0 0 80px rgba(139, 92, 246, 0.8), inset 0 0 60px rgba(255, 255, 255, 0.2), 0 20px 40px rgba(0, 0, 0, 0.2)",
                      transform: `scale(${pulseIntensity})`,
                    }}
                  />
                  <div
                    className="absolute inset-8 rounded-full border-4 border-white/30 animate-spin"
                    style={{ animationDuration: "8s" }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-white text-5xl font-bold drop-shadow-2xl">{formatTime(timeLeft)}</div>
                  </div>
                  <div className="absolute inset-0 overflow-visible">
                    {[...Array(12)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute w-3 h-3 bg-gradient-to-br from-white to-purple-200 rounded-full animate-pulse"
                        style={{
                          top: `${50 + 40 * Math.sin((i * Math.PI * 2) / 12)}%`,
                          left: `${50 + 40 * Math.cos((i * Math.PI * 2) / 12)}%`,
                          animationDelay: `${i * 0.2}s`,
                          opacity: 0.6,
                          boxShadow: "0 0 10px rgba(255, 255, 255, 0.8)",
                        }}
                      />
                    ))}
                  </div>
                </div>

                <div className="max-w-md mx-auto">
                  <p className="text-gray-700 leading-relaxed text-lg">{currentPhaseData.instruction}</p>
                </div>

                <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border border-purple-100">
                  <p className="text-purple-700 text-sm">
                    <span className="font-semibold">{MOCK_SESSION.participants} people</span> are practicing with you
                    right now
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
