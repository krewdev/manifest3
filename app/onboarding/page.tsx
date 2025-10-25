"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { useRouter } from "next/navigation"
import { useUser } from "@/lib/user-context"

const ONBOARDING_STEPS = [
  { id: 1, title: "Welcome", description: "Let's get to know you" },
  { id: 2, title: "Your Journey", description: "Tell us about your goals" },
  { id: 3, title: "Experience", description: "Your mindfulness background" },
  { id: 4, title: "Complete", description: "You're all set!" },
]

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const { user, setUser } = useUser()
  const [profileData, setProfileData] = useState({
    displayName: user?.displayName || "",
    bio: "",
    location: "",
    timezone: "",
    mindfulnessExperience: "",
    primaryGoals: "",
    preferredPracticeTime: "",
  })
  const router = useRouter()

  const handleNext = () => {
    if (currentStep < ONBOARDING_STEPS.length) {
      setCurrentStep(currentStep + 1)
    } else {
      if (user) {
        setUser({
          ...user,
          displayName: profileData.displayName || user.displayName,
          bio: profileData.bio,
          location: profileData.location,
          timezone: profileData.timezone,
          mindfulnessExperience: profileData.mindfulnessExperience,
          primaryGoals: profileData.primaryGoals,
          preferredPracticeTime: profileData.preferredPracticeTime,
          activeIntentions: 0,
          completedSessions: 0,
        })
      }
      router.push("/mindfulness-intro")
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const progress = (currentStep / ONBOARDING_STEPS.length) * 100

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl border border-border/50 bg-card/50 backdrop-blur-sm shadow-2xl">
        <CardHeader className="text-center">
          <div className="mb-4">
            <Progress value={progress} className="w-full" />
            <p className="text-sm text-muted-foreground mt-2">
              Step {currentStep} of {ONBOARDING_STEPS.length}
            </p>
          </div>
          <CardTitle className="text-3xl font-bold text-foreground font-[family-name:var(--font-playfair)]">
            {ONBOARDING_STEPS[currentStep - 1].title}
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            {ONBOARDING_STEPS[currentStep - 1].description}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {currentStep === 1 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="displayName">Display Name</Label>
                <Input
                  id="displayName"
                  value={profileData.displayName}
                  onChange={(e) => setProfileData((prev) => ({ ...prev, displayName: e.target.value }))}
                  placeholder="How would you like others to see you?"
                  className="bg-input border-border/50 focus:border-primary/50"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bio">Bio (Optional)</Label>
                <Textarea
                  id="bio"
                  value={profileData.bio}
                  onChange={(e) => setProfileData((prev) => ({ ...prev, bio: e.target.value }))}
                  placeholder="Tell us a bit about yourself..."
                  rows={3}
                  className="bg-input border-border/50 focus:border-primary/50"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="location">Location (Optional)</Label>
                  <Input
                    id="location"
                    value={profileData.location}
                    onChange={(e) => setProfileData((prev) => ({ ...prev, location: e.target.value }))}
                    placeholder="City, Country"
                    className="bg-input border-border/50 focus:border-primary/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timezone">Timezone</Label>
                  <Select
                    value={profileData.timezone}
                    onValueChange={(value) => setProfileData((prev) => ({ ...prev, timezone: value }))}
                  >
                    <SelectTrigger className="bg-input border-border/50">
                      <SelectValue placeholder="Select timezone" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="UTC-8">Pacific Time (UTC-8)</SelectItem>
                      <SelectItem value="UTC-7">Mountain Time (UTC-7)</SelectItem>
                      <SelectItem value="UTC-6">Central Time (UTC-6)</SelectItem>
                      <SelectItem value="UTC-5">Eastern Time (UTC-5)</SelectItem>
                      <SelectItem value="UTC+0">GMT (UTC+0)</SelectItem>
                      <SelectItem value="UTC+1">Central European Time (UTC+1)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="primaryGoals">What are your primary goals?</Label>
                <Textarea
                  id="primaryGoals"
                  value={profileData.primaryGoals}
                  onChange={(e) => setProfileData((prev) => ({ ...prev, primaryGoals: e.target.value }))}
                  placeholder="What do you hope to manifest or achieve?"
                  rows={4}
                  className="bg-input border-border/50 focus:border-primary/50"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="preferredPracticeTime">When do you prefer to practice?</Label>
                <Select
                  value={profileData.preferredPracticeTime}
                  onValueChange={(value) => setProfileData((prev) => ({ ...prev, preferredPracticeTime: value }))}
                >
                  <SelectTrigger className="bg-input border-border/50">
                    <SelectValue placeholder="Select your preferred time" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="early-morning">Early Morning (6-8 AM)</SelectItem>
                    <SelectItem value="morning">Morning (8-10 AM)</SelectItem>
                    <SelectItem value="midday">Midday (12-2 PM)</SelectItem>
                    <SelectItem value="afternoon">Afternoon (2-5 PM)</SelectItem>
                    <SelectItem value="evening">Evening (6-8 PM)</SelectItem>
                    <SelectItem value="night">Night (8-10 PM)</SelectItem>
                    <SelectItem value="flexible">I'm flexible</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="mindfulnessExperience">Your mindfulness experience</Label>
                <Select
                  value={profileData.mindfulnessExperience}
                  onValueChange={(value) => setProfileData((prev) => ({ ...prev, mindfulnessExperience: value }))}
                >
                  <SelectTrigger className="bg-input border-border/50">
                    <SelectValue placeholder="Select your experience level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="beginner">Complete beginner</SelectItem>
                    <SelectItem value="some-experience">Some experience (tried a few times)</SelectItem>
                    <SelectItem value="regular-practice">Regular practice (weekly)</SelectItem>
                    <SelectItem value="experienced">Experienced (daily practice)</SelectItem>
                    <SelectItem value="advanced">Advanced practitioner</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="bg-primary/10 border border-primary/20 p-4 rounded-lg">
                <h3 className="font-semibold text-foreground mb-2">What to expect next:</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• A brief introduction to mindfulness practices</li>
                  <li>• Setting your first intention</li>
                  <li>• Connecting with others who share your goals</li>
                  <li>• Regular guided sessions every 6 hours</li>
                </ul>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-foreground">Welcome to mani-Dex!</h3>
              <p className="text-muted-foreground">
                Your profile is complete. You're ready to begin your mindfulness journey and start manifesting your
                intentions with our community.
              </p>
            </div>
          )}

          <div className="flex justify-between mt-8">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={currentStep === 1}
              className="border-border/50 bg-transparent"
            >
              Back
            </Button>
            <Button onClick={handleNext} className="bg-primary hover:bg-primary/90 shadow-lg shadow-primary/30">
              {currentStep === ONBOARDING_STEPS.length ? "Get Started" : "Next"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
