"use client"

import { useState, useEffect, useRef } from "react"

interface MeditationStep {
  text: string
  duration: number // in seconds
  type?: "breathing" | "body-scan" | "visualization"
}

interface MeditationFullscreenProps {
  steps: MeditationStep[]
  onComplete: () => void
  title: string
}

export function MeditationFullscreen({ steps, onComplete, title }: MeditationFullscreenProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(true)
  const [breathingPhase, setBreathingPhase] = useState<"inhale" | "hold" | "exhale">("inhale")
  const [timeLeft, setTimeLeft] = useState(steps[0]?.duration || 0)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const currentStep = steps[currentStepIndex]

  useEffect(() => {
    // Create 432 Hz healing frequency using Web Audio API
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)

    oscillator.frequency.value = 432 // 432 Hz healing frequency
    oscillator.type = "sine"
    gainNode.gain.value = 0.1 // Low volume for ambient sound

    oscillator.start()

    return () => {
      oscillator.stop()
      audioContext.close()
    }
  }, [])

  // Timer countdown
  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else if (currentStepIndex < steps.length - 1) {
      // Move to next step
      setIsVisible(false)
      setTimeout(() => {
        setCurrentStepIndex(currentStepIndex + 1)
        setTimeLeft(steps[currentStepIndex + 1].duration)
        setIsVisible(true)
      }, 1000)
    } else {
      // Complete meditation
      setTimeout(onComplete, 2000)
    }
  }, [timeLeft, currentStepIndex, steps, onComplete])

  // Breathing animation cycle
  useEffect(() => {
    if (currentStep?.type === "breathing") {
      const breathingCycle = setInterval(() => {
        setBreathingPhase((prev) => {
          if (prev === "inhale") return "hold"
          if (prev === "hold") return "exhale"
          return "inhale"
        })
      }, 4000)
      return () => clearInterval(breathingCycle)
    }
  }, [currentStep])

  return (
    <div className="fixed inset-0 z-50 bg-black flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-black to-accent/20">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {currentStep?.type === "breathing" && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className={`w-96 h-96 rounded-full bg-gradient-to-br from-primary/40 via-accent/40 to-primary/40 transition-all duration-4000 ease-in-out ${
              breathingPhase === "inhale"
                ? "scale-100 opacity-100"
                : breathingPhase === "hold"
                  ? "scale-125 opacity-90"
                  : "scale-75 opacity-70"
            }`}
            style={{
              boxShadow: "0 0 120px rgba(139, 92, 246, 0.6), inset 0 0 80px rgba(255, 255, 255, 0.2)",
              filter: "blur(2px)",
            }}
          />
          {/* Rotating rings */}
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full border-2 border-primary/30"
              style={{
                width: `${300 + i * 100}px`,
                height: `${300 + i * 100}px`,
                animation: `spin ${10 + i * 5}s linear infinite`,
              }}
            />
          ))}
        </div>
      )}

      {currentStep?.type === "body-scan" && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-64 h-96">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="absolute w-full h-12 bg-gradient-to-r from-transparent via-accent/40 to-transparent animate-pulse"
                style={{
                  top: `${i * 12.5}%`,
                  animationDelay: `${i * 0.5}s`,
                  animationDuration: "3s",
                }}
              />
            ))}
          </div>
        </div>
      )}

      <div className="relative z-10 text-center px-8 max-w-4xl">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-8"
          }`}
        >
          <h2 className="text-5xl font-bold text-white mb-8 drop-shadow-2xl font-[family-name:var(--font-playfair)]">
            {title}
          </h2>
          <p className="text-3xl text-white/90 mb-12 leading-relaxed drop-shadow-lg">{currentStep?.text}</p>

          {currentStep?.type === "breathing" && (
            <p className="text-2xl text-primary font-semibold animate-pulse">
              {breathingPhase === "inhale" && "Breathe In..."}
              {breathingPhase === "hold" && "Hold..."}
              {breathingPhase === "exhale" && "Breathe Out..."}
            </p>
          )}

          <div className="mt-12 text-white/60 text-xl">
            {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, "0")}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  )
}
