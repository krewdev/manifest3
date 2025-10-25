"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { useUser } from "@/lib/user-context"
import { BackButton } from "@/components/back-button"

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const { user, setUser } = useUser()
  const [profileData, setProfileData] = useState({
    displayName: user?.displayName || "",
    bio: user?.bio || "",
    location: user?.location || "",
    timezone: user?.timezone || "",
    mindfulnessExperience: user?.mindfulnessExperience || "",
    primaryGoals: user?.primaryGoals || "",
    preferredPracticeTime: user?.preferredPracticeTime || "",
    joinedDate: user?.joinedDate || new Date().toISOString(),
    activeIntentions: user?.activeIntentions || 0,
    completedSessions: user?.completedSessions || 0,
  })

  const handleSave = () => {
    if (user) {
      setUser({
        ...user,
        ...profileData,
      })
    }
    setIsEditing(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-4">
      <div className="container mx-auto max-w-4xl">
        <div className="mb-4">
          <BackButton href="/dashboard" />
        </div>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Profile</h1>
          <p className="text-gray-600">Manage your account and manifestation preferences</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile Overview */}
          <Card className="lg:col-span-1 border-0 shadow-lg bg-white/90 backdrop-blur-sm">
            <CardHeader className="text-center">
              <Avatar className="w-24 h-24 mx-auto mb-4">
                <AvatarImage src="/diverse-group.png" />
                <AvatarFallback className="text-2xl bg-indigo-100 text-indigo-700">
                  {profileData.displayName
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <CardTitle className="text-xl">{profileData.displayName}</CardTitle>
              <CardDescription>{profileData.location}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-2">Member since</p>
                <p className="font-semibold">
                  {new Date(profileData.joinedDate).toLocaleDateString("en-US", {
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-indigo-600">{profileData.activeIntentions}</p>
                  <p className="text-xs text-gray-600">Active Intentions</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-purple-600">{profileData.completedSessions}</p>
                  <p className="text-xs text-gray-600">Sessions Completed</p>
                </div>
              </div>
              <div className="space-y-2">
                <Badge variant="secondary" className="w-full justify-center">
                  {profileData.mindfulnessExperience === "beginner" && "Beginner"}
                  {profileData.mindfulnessExperience === "some-experience" && "Some Experience"}
                  {profileData.mindfulnessExperience === "regular-practice" && "Regular Practice"}
                  {profileData.mindfulnessExperience === "experienced" && "Experienced"}
                  {profileData.mindfulnessExperience === "advanced" && "Advanced"}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Profile Details */}
          <Card className="lg:col-span-2 border-0 shadow-lg bg-white/90 backdrop-blur-sm">
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Profile Details</CardTitle>
                  <CardDescription>Your personal information and preferences</CardDescription>
                </div>
                <Button
                  variant={isEditing ? "default" : "outline"}
                  onClick={isEditing ? handleSave : () => setIsEditing(true)}
                  className={isEditing ? "bg-indigo-600 hover:bg-indigo-700" : ""}
                >
                  {isEditing ? "Save Changes" : "Edit Profile"}
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="displayName">Display Name</Label>
                  <Input
                    id="displayName"
                    value={profileData.displayName}
                    onChange={(e) => setProfileData((prev) => ({ ...prev, displayName: e.target.value }))}
                    disabled={!isEditing}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    value={profileData.location}
                    onChange={(e) => setProfileData((prev) => ({ ...prev, location: e.target.value }))}
                    disabled={!isEditing}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  value={profileData.bio}
                  onChange={(e) => setProfileData((prev) => ({ ...prev, bio: e.target.value }))}
                  disabled={!isEditing}
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="primaryGoals">Primary Goals</Label>
                <Textarea
                  id="primaryGoals"
                  value={profileData.primaryGoals}
                  onChange={(e) => setProfileData((prev) => ({ ...prev, primaryGoals: e.target.value }))}
                  disabled={!isEditing}
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="timezone">Timezone</Label>
                  <Select
                    value={profileData.timezone}
                    onValueChange={(value) => setProfileData((prev) => ({ ...prev, timezone: value }))}
                    disabled={!isEditing}
                  >
                    <SelectTrigger>
                      <SelectValue />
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
                <div className="space-y-2">
                  <Label htmlFor="preferredPracticeTime">Preferred Practice Time</Label>
                  <Select
                    value={profileData.preferredPracticeTime}
                    onValueChange={(value) => setProfileData((prev) => ({ ...prev, preferredPracticeTime: value }))}
                    disabled={!isEditing}
                  >
                    <SelectTrigger>
                      <SelectValue />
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

              {isEditing && (
                <div className="flex justify-end space-x-2 pt-4 border-t">
                  <Button variant="outline" onClick={() => setIsEditing(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleSave} className="bg-indigo-600 hover:bg-indigo-700">
                    Save Changes
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
