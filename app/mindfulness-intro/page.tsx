"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { MeditationFullscreen } from "@/components/meditation-fullscreen"

const MEDITATION_STEPS = [
  {
    text: "Welcome. Find a comfortable position and close your eyes.",
    duration: 8,
    type: "breathing" as const,
  },
  {
    text: "Let's begin with your breath. Breathe in slowly through your nose...",
    duration: 20,
    type: "breathing" as const,
  },
  {
    text: "Hold the breath gently... Feel the stillness...",
    duration: 15,
    type: "breathing" as const,
  },
  {
    text: "Now exhale slowly... Release all tension...",
    duration: 20,
    type: "breathing" as const,
  },
  {
    text: "Continue breathing naturally. Now bring awareness to the top of your head...",
    duration: 15,
    type: "body-scan" as const,
  },
  {
    text: "Scan down through your face... your neck... your shoulders...",
    duration: 20,
    type: "body-scan" as const,
  },
  {
    text: "Notice your chest rising and falling... your arms... your hands...",
    duration: 20,
    type: "body-scan" as const,
  },
  {
    text: "Feel your core... your hips... your legs...",
    duration: 20,
    type: "body-scan" as const,
  },
  {
    text: "All the way down to your feet and toes... You are fully present.",
    duration: 15,
    type: "body-scan" as const,
  },
  {
    text: "Take one more deep breath... You are centered and ready.",
    duration: 12,
    type: "breathing" as const,
  },
]

export default function MindfulnessIntroPage() {
  const [showMeditation, setShowMeditation] = useState(false)
  const router = useRouter()

  const handleComplete = () => {
    router.push("/set-intention")
  }

  if (showMeditation) {
    return <MeditationFullscreen steps={MEDITATION_STEPS} onComplete={handleComplete} title="Guided Meditation" />
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="max-w-2xl text-center space-y-8">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent font-[family-name:var(--font-playfair)]">
          Begin Your Journey
        </h1>
        <p className="text-xl text-muted-foreground leading-relaxed">
          Before setting your intention, let's center ourselves with a guided meditation combining breathwork and body
          awareness.
        </p>
        <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-lg p-8 space-y-4">
          <h3 className="text-lg font-semibold text-foreground">What to expect:</h3>
          <ul className="text-muted-foreground space-y-2 text-left max-w-md mx-auto">
            <li className="flex items-start gap-3">
              <span className="text-primary mt-1">•</span>
              <span>A 3-minute guided meditation</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary mt-1">•</span>
              <span>Breathing exercises with visual guidance</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary mt-1">•</span>
              <span>Body scan to release tension</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary mt-1">•</span>
              <span>Healing 432 Hz frequency background tone</span>
            </li>
          </ul>
        </div>
        <button
          onClick={() => setShowMeditation(true)}
          className="px-8 py-4 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg text-lg font-semibold shadow-lg shadow-primary/50 hover:shadow-xl hover:shadow-primary/60 transition-all hover:scale-105"
        >
          Begin Meditation
        </button>
      </div>
    </div>
  )
}
