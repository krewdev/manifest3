"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { useRouter } from "next/navigation"

const INTRO_STEPS = [
  {
    id: 1,
    title: "Welcome to Mindfulness",
    content:
      "Mindfulness is the practice of being fully present in the moment, aware of where you are and what you're doing, without being overwhelmed by what's happening around you.",
    type: "info",
  },
  {
    id: 2,
    title: "The Power of Intention",
    content:
      "An intention is more than a goal—it's a guiding principle that aligns your thoughts, emotions, and actions. When we set intentions mindfully, we create space for transformation.",
    type: "info",
  },
  {
    id: 3,
    title: "Collective Manifestation",
    content:
      "Research shows that when groups focus on the same intention together, the collective energy amplifies individual results. You'll be joining others who share your vision.",
    type: "info",
  },
  {
    id: 4,
    title: "Let's Practice: Breathing",
    content:
      "We'll start with a simple breathing exercise. This will help you center yourself before setting your intention.",
    type: "breathing-exercise",
    duration: 60,
  },
  {
    id: 5,
    title: "Let's Practice: Body Scan",
    content:
      "Now we'll do a quick body scan to help you become more aware of your physical presence and release any tension.",
    type: "body-scan",
    duration: 90,
  },
  {
    id: 6,
    title: "Setting Your Intention",
    content:
      "You're now ready to set your first intention. Remember, this should come from your heart—what do you truly want to manifest in your life?",
    type: "info",
  },
]

export default function MindfulnessIntroPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [isExerciseActive, setIsExerciseActive] = useState(false)
  const [exerciseTimeLeft, setExerciseTimeLeft] = useState(0)
  const [exercisePhase, setExercisePhase] = useState("")
  const [breathingPhase, setBreathingPhase] = useState<"inhale" | "hold" | "exhale">("inhale")
  const router = useRouter()

  const currentStepData = INTRO_STEPS[currentStep - 1]
  const progress = (currentStep / INTRO_STEPS.length) * 100

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isExerciseActive && exerciseTimeLeft > 0) {
      interval = setInterval(() => {
        setExerciseTimeLeft((prev) => prev - 1)
      }, 1000)
    } else if (exerciseTimeLeft === 0 && isExerciseActive) {
      setIsExerciseActive(false)
      setExercisePhase("complete")
    }
    return () => clearInterval(interval)
  }, [isExerciseActive, exerciseTimeLeft])

  useEffect(() => {
    if (isExerciseActive && currentStepData.type === "breathing-exercise") {
      const breathingCycle = setInterval(() => {
        setBreathingPhase((prev) => {
          if (prev === "inhale") return "hold"
          if (prev === "hold") return "exhale"
          return "inhale"
        })
      }, 4000)
      return () => clearInterval(breathingCycle)
    }
  }, [isExerciseActive, currentStepData.type])

  const startExercise = () => {
    setIsExerciseActive(true)
    setExerciseTimeLeft(currentStepData.duration || 60)
    setExercisePhase("active")
  }

  const handleNext = () => {
    if (currentStep < INTRO_STEPS.length) {
      setCurrentStep(currentStep + 1)
      setExercisePhase("")
    } else {
      router.push("/set-intention")
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
      setExercisePhase("")
      setIsExerciseActive(false)
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl border-0 shadow-2xl bg-white/95 backdrop-blur-md">
        <CardHeader className="text-center">
          <div className="mb-4">
            <Progress value={progress} className="w-full" />
            <p className="text-sm text-gray-500 mt-2">
              Step {currentStep} of {INTRO_STEPS.length}
            </p>
          </div>
          <CardTitle className="text-2xl font-bold text-gray-900">{currentStepData.title}</CardTitle>
        </CardHeader>
        <CardContent>
          {currentStepData.type === "info" && (
            <div className="space-y-6">
              <p className="text-gray-700 leading-relaxed text-lg">{currentStepData.content}</p>
              {currentStep === 3 && (
                <div className="bg-purple-50 p-6 rounded-lg">
                  <h3 className="font-semibold text-purple-900 mb-3">What makes collective manifestation powerful?</h3>
                  <ul className="text-purple-700 space-y-2">
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-purple-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span>Shared energy amplifies individual focus</span>
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-purple-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span>Community support keeps you accountable</span>
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-purple-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span>Regular practice sessions maintain momentum</span>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          )}

          {currentStepData.type === "breathing-exercise" && (
            <div className="space-y-6">
              <p className="text-gray-700 leading-relaxed">{currentStepData.content}</p>

              {!isExerciseActive && exercisePhase !== "complete" && (
                <div className="text-center space-y-4">
                  <div className="bg-blue-50 p-6 rounded-lg">
                    <h3 className="font-semibold text-blue-900 mb-3">Breathing Exercise Instructions</h3>
                    <ul className="text-blue-700 space-y-2 text-left">
                      <li>• Find a comfortable position</li>
                      <li>• Close your eyes or soften your gaze</li>
                      <li>• Breathe in slowly for 4 counts</li>
                      <li>• Hold for 4 counts</li>
                      <li>• Breathe out slowly for 6 counts</li>
                      <li>• Repeat this cycle</li>
                    </ul>
                  </div>
                  <Button onClick={startExercise} className="bg-blue-600 hover:bg-blue-700">
                    Start Breathing Exercise ({formatTime(currentStepData.duration || 60)})
                  </Button>
                </div>
              )}

              {isExerciseActive && (
                <div className="text-center space-y-6">
                  <div className="relative w-48 h-48 mx-auto">
                    <div
                      className={`absolute inset-0 rounded-full bg-gradient-to-br from-blue-400 via-cyan-400 to-blue-600 transition-all duration-1000 ${
                        breathingPhase === "inhale"
                          ? "scale-100 opacity-100"
                          : breathingPhase === "hold"
                            ? "scale-110 opacity-90"
                            : "scale-90 opacity-80"
                      }`}
                      style={{
                        boxShadow: "0 0 60px rgba(59, 130, 246, 0.6), inset 0 0 40px rgba(255, 255, 255, 0.3)",
                      }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-white text-4xl font-bold drop-shadow-lg">{formatTime(exerciseTimeLeft)}</div>
                    </div>
                    <div className="absolute inset-0 overflow-hidden rounded-full">
                      {[...Array(6)].map((_, i) => (
                        <div
                          key={i}
                          className="absolute w-2 h-2 bg-white/40 rounded-full animate-pulse"
                          style={{
                            top: `${20 + i * 10}%`,
                            left: `${15 + i * 12}%`,
                            animationDelay: `${i * 0.3}s`,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-lg font-semibold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                      {breathingPhase === "inhale" && "Breathe In..."}
                      {breathingPhase === "hold" && "Hold..."}
                      {breathingPhase === "exhale" && "Breathe Out..."}
                    </p>
                    <p className="text-gray-600">In for 4... Hold for 4... Out for 6...</p>
                  </div>
                </div>
              )}

              {exercisePhase === "complete" && (
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-lg font-semibold text-green-700">Great job!</p>
                  <p className="text-gray-600">Notice how you feel more centered and present.</p>
                </div>
              )}
            </div>
          )}

          {currentStepData.type === "body-scan" && (
            <div className="space-y-6">
              <p className="text-gray-700 leading-relaxed">{currentStepData.content}</p>

              {!isExerciseActive && exercisePhase !== "complete" && (
                <div className="text-center space-y-4">
                  <div className="bg-purple-50 p-6 rounded-lg">
                    <h3 className="font-semibold text-purple-900 mb-3">Body Scan Instructions</h3>
                    <ul className="text-purple-700 space-y-2 text-left">
                      <li>• Sit or lie down comfortably</li>
                      <li>• Close your eyes</li>
                      <li>• Start at the top of your head</li>
                      <li>• Slowly move your attention down your body</li>
                      <li>• Notice any tension and let it go</li>
                      <li>• End at your toes</li>
                    </ul>
                  </div>
                  <Button onClick={startExercise} className="bg-purple-600 hover:bg-purple-700">
                    Start Body Scan ({formatTime(currentStepData.duration || 90)})
                  </Button>
                </div>
              )}

              {isExerciseActive && (
                <div className="text-center space-y-6">
                  <div className="relative w-48 h-48 mx-auto">
                    <div
                      className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-400 via-pink-400 to-purple-600 animate-pulse"
                      style={{
                        boxShadow: "0 0 60px rgba(168, 85, 247, 0.6), inset 0 0 40px rgba(255, 255, 255, 0.3)",
                      }}
                    />
                    <div className="absolute inset-0 rounded-full border-4 border-purple-300/50 animate-ping" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-white text-4xl font-bold drop-shadow-lg">{formatTime(exerciseTimeLeft)}</div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-lg font-semibold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                      Scan your body slowly
                    </p>
                    <p className="text-gray-600">Notice... Release... Move down...</p>
                  </div>
                </div>
              )}

              {exercisePhase === "complete" && (
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-lg font-semibold text-green-700">Excellent!</p>
                  <p className="text-gray-600">You're now more connected to your body and present moment.</p>
                </div>
              )}
            </div>
          )}

          <div className="flex justify-between mt-8">
            <Button variant="outline" onClick={handleBack} disabled={currentStep === 1}>
              Back
            </Button>
            <Button
              onClick={handleNext}
              className="bg-indigo-600 hover:bg-indigo-700"
              disabled={
                (currentStepData.type === "breathing-exercise" || currentStepData.type === "body-scan") &&
                exercisePhase !== "complete"
              }
            >
              {currentStep === INTRO_STEPS.length ? "Set My Intention" : "Next"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
