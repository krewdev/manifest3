"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { useRouter } from "next/navigation"
import { BackButton } from "@/components/back-button"
import { Footer } from "@/components/footer"

const DAILY_QUESTIONS = [
  {
    id: "manifestation-feeling",
    question: "How strongly do you feel your intention manifesting today?",
    type: "scale",
    scale: { min: 1, max: 10, labels: ["Not at all", "Completely"] },
  },
  {
    id: "alignment",
    question: "How aligned did you feel with your intention today?",
    type: "scale",
    scale: { min: 1, max: 10, labels: ["Out of alignment", "Perfectly aligned"] },
  },
  {
    id: "synchronicities",
    question: "Did you notice any signs, synchronicities, or opportunities related to your intention?",
    type: "select",
    options: [
      { value: "many", label: "Yes, many!" },
      { value: "some", label: "A few" },
      { value: "one", label: "One clear sign" },
      { value: "none", label: "Not today" },
    ],
  },
  {
    id: "actions",
    question: "What actions did you take today that support your intention?",
    type: "textarea",
    placeholder: "Describe any steps you took, no matter how small...",
  },
  {
    id: "gratitude",
    question: "What are you most grateful for regarding your manifestation journey today?",
    type: "textarea",
    placeholder: "Express your gratitude...",
  },
]

const MOCK_USER_INTENTION = {
  id: "1",
  title: "I am confident and successful in my career",
  category: "career",
}

export default function ProgressPage() {
  const [responses, setResponses] = useState<Record<string, any>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()

  const handleResponseChange = (questionId: string, value: any) => {
    setResponses((prev) => ({ ...prev, [questionId]: value }))
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    // TODO: Save responses to database
    console.log("Daily progress responses:", responses)

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      router.push("/dashboard")
    }, 1500)
  }

  const isComplete = DAILY_QUESTIONS.every((q) => responses[q.id] !== undefined && responses[q.id] !== "")

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <div className="flex-1 p-4">
        <div className="container mx-auto max-w-2xl">
          <div className="mb-4">
            <BackButton href="/dashboard" />
          </div>
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary via-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
              Daily Progress Check
            </h1>
            <p className="text-muted-foreground">Reflect on your manifestation journey today</p>
          </div>

          {/* Current Intention */}
          <Card className="mb-8 border border-border/50 bg-card/50 backdrop-blur-sm shadow-xl shadow-primary/10">
            <CardHeader>
              <CardTitle className="text-lg">Your Active Intention</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-3">
                <Badge className="bg-blue-100 text-blue-800">Career & Success</Badge>
                <p className="font-semibold text-gray-900">"{MOCK_USER_INTENTION.title}"</p>
              </div>
            </CardContent>
          </Card>

          {/* Daily Questions */}
          <div className="space-y-6">
            {DAILY_QUESTIONS.map((question, index) => (
              <Card
                key={question.id}
                className="border border-border/50 bg-card/50 backdrop-blur-sm shadow-xl shadow-primary/10"
              >
                <CardHeader>
                  <CardTitle className="text-lg flex items-center space-x-2">
                    <span className="w-8 h-8 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </span>
                    <span>{question.question}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {question.type === "scale" && (
                    <div className="space-y-4">
                      <div className="px-4">
                        <Slider
                          value={[responses[question.id] || question.scale.min]}
                          onValueChange={(value) => handleResponseChange(question.id, value[0])}
                          min={question.scale.min}
                          max={question.scale.max}
                          step={1}
                          className="w-full"
                        />
                      </div>
                      <div className="flex justify-between text-sm text-gray-600">
                        <span>{question.scale.labels[0]}</span>
                        <span className="font-semibold text-indigo-600">
                          {responses[question.id] || question.scale.min}/{question.scale.max}
                        </span>
                        <span>{question.scale.labels[1]}</span>
                      </div>
                    </div>
                  )}

                  {question.type === "select" && (
                    <Select
                      value={responses[question.id] || ""}
                      onValueChange={(value) => handleResponseChange(question.id, value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Choose your answer..." />
                      </SelectTrigger>
                      <SelectContent>
                        {question.options?.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}

                  {question.type === "textarea" && (
                    <Textarea
                      value={responses[question.id] || ""}
                      onChange={(e) => handleResponseChange(question.id, e.target.value)}
                      placeholder={question.placeholder}
                      rows={4}
                    />
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Submit */}
          <Card className="mt-8 border border-border/50 bg-card/50 backdrop-blur-sm shadow-xl shadow-primary/10">
            <CardContent className="pt-6">
              <div className="text-center space-y-4">
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">
                    {Object.keys(responses).length} of {DAILY_QUESTIONS.length} questions completed
                  </span>
                </div>
                <Button
                  onClick={handleSubmit}
                  disabled={!isComplete || isSubmitting}
                  className="w-full bg-indigo-600 hover:bg-indigo-700"
                >
                  {isSubmitting ? "Saving Progress..." : "Complete Daily Check-in"}
                </Button>
                {!isComplete && (
                  <p className="text-sm text-gray-500">Please answer all questions to complete your daily check-in</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      <Footer />
    </div>
  )
}
