"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { useRouter } from "next/navigation"
import { BackButton } from "@/components/back-button"
import { Footer } from "@/components/footer"
import { useUser } from "@/lib/user-context"

const INTENTION_CATEGORIES = [
  { id: "health", name: "Health & Wellness", color: "bg-green-100 text-green-800" },
  { id: "career", name: "Career & Success", color: "bg-blue-100 text-blue-800" },
  { id: "relationships", name: "Love & Relationships", color: "bg-pink-100 text-pink-800" },
  { id: "abundance", name: "Abundance & Prosperity", color: "bg-yellow-100 text-yellow-800" },
  { id: "personal-growth", name: "Personal Growth", color: "bg-purple-100 text-purple-800" },
  { id: "creativity", name: "Creativity & Expression", color: "bg-orange-100 text-orange-800" },
  { id: "peace", name: "Inner Peace & Spirituality", color: "bg-indigo-100 text-indigo-800" },
  { id: "other", name: "Other", color: "bg-gray-100 text-gray-800" },
]

const EXAMPLE_INTENTIONS = {
  health: [
    "I am vibrant and full of energy",
    "My body heals naturally and completely",
    "I make healthy choices with ease",
  ],
  career: [
    "I attract my dream job effortlessly",
    "I am confident and successful in my career",
    "Opportunities flow to me abundantly",
  ],
  relationships: [
    "I attract loving, supportive relationships",
    "I communicate with love and understanding",
    "My soulmate and I find each other",
  ],
  abundance: [
    "Money flows to me easily and ethically",
    "I am worthy of financial abundance",
    "I create multiple streams of income",
  ],
  "personal-growth": [
    "I embrace change and grow stronger",
    "I trust my intuition completely",
    "I am becoming my best self",
  ],
  creativity: [
    "My creativity flows freely and abundantly",
    "I express myself authentically",
    "My creative work inspires others",
  ],
  peace: [
    "I am at peace with myself and the world",
    "I trust the universe's perfect timing",
    "I radiate love and compassion",
  ],
  other: ["I manifest my deepest desires", "Everything works out for my highest good", "I am aligned with my purpose"],
}

export default function SetIntentionPage() {
  const [intentionData, setIntentionData] = useState({
    title: "",
    description: "",
    category: "",
    isPublic: true,
  })
  const [showExamples, setShowExamples] = useState(false)
  const router = useRouter()
  const { user, setUser } = useUser()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Saving intention:", intentionData)

    if (user) {
      setUser({
        ...user,
        currentIntention: {
          ...intentionData,
          createdAt: new Date().toISOString(),
        },
        activeIntentions: (user.activeIntentions || 0) + 1,
      })
    }

    router.push("/intention-matches")
  }

  const selectedCategory = INTENTION_CATEGORIES.find((cat) => cat.id === intentionData.category)
  const examples = intentionData.category
    ? EXAMPLE_INTENTIONS[intentionData.category as keyof typeof EXAMPLE_INTENTIONS]
    : []

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <div className="flex-1 p-4">
        <div className="container mx-auto max-w-2xl">
          <div className="mb-4">
            <BackButton href="/dashboard" />
          </div>
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Set Your Intention</h1>
            <p className="text-muted-foreground">What do you want to manifest in your life?</p>
          </div>

          <Card className="border border-border/50 bg-card/50 backdrop-blur-sm shadow-xl shadow-primary/10 will-change-transform">
            <CardHeader>
              <CardTitle>Create Your Intention</CardTitle>
              <CardDescription>
                Be specific and positive. Write in present tense as if it's already happening.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select
                    value={intentionData.category}
                    onValueChange={(value) => setIntentionData((prev) => ({ ...prev, category: value }))}
                    required
                  >
                    <SelectTrigger className="bg-background/50 border-border/50">
                      <SelectValue placeholder="Choose a category for your intention" />
                    </SelectTrigger>
                    <SelectContent>
                      {INTENTION_CATEGORIES.map((category) => (
                        <SelectItem key={category.id} value={category.id}>
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {selectedCategory && (
                    <Badge className="bg-primary/20 text-primary border-primary/30">{selectedCategory.name}</Badge>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="title">Intention Statement</Label>
                  <Input
                    id="title"
                    value={intentionData.title}
                    onChange={(e) => setIntentionData((prev) => ({ ...prev, title: e.target.value }))}
                    placeholder="I am..."
                    required
                    className="bg-background/50 border-border/50 focus:border-primary/50"
                  />
                  <p className="text-sm text-muted-foreground">
                    Keep it positive and in present tense (e.g., "I am confident and successful")
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description (Optional)</Label>
                  <Textarea
                    id="description"
                    value={intentionData.description}
                    onChange={(e) => setIntentionData((prev) => ({ ...prev, description: e.target.value }))}
                    placeholder="Add more details about what this means to you..."
                    rows={3}
                    className="bg-background/50 border-border/50 focus:border-primary/50"
                  />
                </div>

                {intentionData.category && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label>Need inspiration?</Label>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setShowExamples(!showExamples)}
                        className="hover:bg-primary/10 transition-colors duration-200"
                      >
                        {showExamples ? "Hide" : "Show"} Examples
                      </Button>
                    </div>

                    {showExamples && (
                      <div className="bg-muted/30 p-4 rounded-lg space-y-2 border border-border/30 animate-in fade-in duration-200">
                        <p className="text-sm font-medium text-foreground">
                          Example intentions for {selectedCategory?.name}:
                        </p>
                        {examples.map((example, index) => (
                          <div
                            key={index}
                            className="text-sm text-muted-foreground cursor-pointer hover:text-primary hover:bg-primary/10 p-2 rounded transition-colors duration-200 will-change-transform"
                            onClick={() => setIntentionData((prev) => ({ ...prev, title: example }))}
                          >
                            "{example}"
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                <div className="bg-primary/10 p-4 rounded-lg border border-primary/20">
                  <h3 className="font-semibold text-foreground mb-2">What happens next?</h3>
                  <ul className="text-sm text-muted-foreground space-y-1 leading-relaxed">
                    <li>• We'll find others with the same or similar intentions</li>
                    <li>• You'll join a group for collective manifestation</li>
                    <li>• Receive guided sessions every 6 hours</li>
                    <li>• Track your progress and support others</li>
                  </ul>
                </div>

                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 shadow-lg shadow-primary/30">
                  Create My Intention
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
      <Footer />
    </div>
  )
}
