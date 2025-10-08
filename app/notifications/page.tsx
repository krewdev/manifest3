"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { BackButton } from "@/components/back-button"

// Mock notification data
const MOCK_NOTIFICATIONS = [
  {
    id: "1",
    type: "session-reminder",
    title: "Manifestation Session Starting Soon",
    message: "Your 'Career Success Visualization' session starts in 15 minutes. 47 people are joining!",
    timestamp: "2024-01-20T13:45:00Z",
    isRead: false,
    actionUrl: "/session/session-1",
    actionText: "Join Session",
  },
  {
    id: "2",
    type: "group-activity",
    title: "New Group Member",
    message: "Emma Davis joined your manifestation group for career success. Welcome them!",
    timestamp: "2024-01-20T12:30:00Z",
    isRead: false,
    actionUrl: "/timeline",
    actionText: "View Timeline",
  },
  {
    id: "3",
    type: "progress-reminder",
    title: "Daily Check-in Available",
    message: "How did your manifestation feel today? Complete your daily progress check-in.",
    timestamp: "2024-01-20T10:00:00Z",
    isRead: true,
    actionUrl: "/progress",
    actionText: "Complete Check-in",
  },
  {
    id: "4",
    type: "milestone",
    title: "Manifestation Milestone!",
    message: "Mike Johnson from your group achieved a major breakthrough! Check out their success story.",
    timestamp: "2024-01-20T08:15:00Z",
    isRead: true,
    actionUrl: "/timeline",
    actionText: "Read Story",
  },
  {
    id: "5",
    type: "session-complete",
    title: "Session Completed",
    message: "Great job completing your morning visualization! Your energy is now working with 46 others.",
    timestamp: "2024-01-20T08:00:00Z",
    isRead: true,
    actionUrl: "/dashboard",
    actionText: "View Dashboard",
  },
]

const NOTIFICATION_SETTINGS = {
  sessionReminders: true,
  groupActivity: true,
  progressReminders: true,
  milestones: true,
  emailNotifications: false,
  pushNotifications: true,
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS)
  const [settings, setSettings] = useState(NOTIFICATION_SETTINGS)

  const markAsRead = (notificationId: string) => {
    setNotifications((prev) => prev.map((notif) => (notif.id === notificationId ? { ...notif, isRead: true } : notif)))
  }

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((notif) => ({ ...notif, isRead: true })))
  }

  const updateSetting = (key: string, value: boolean) => {
    setSettings((prev) => ({ ...prev, [key]: value }))
  }

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date()
    const notifTime = new Date(timestamp)
    const diffHours = Math.abs(now.getTime() - notifTime.getTime()) / (1000 * 60 * 60)

    if (diffHours < 1) {
      return "Just now"
    } else if (diffHours < 24) {
      return `${Math.floor(diffHours)}h ago`
    } else {
      return `${Math.floor(diffHours / 24)}d ago`
    }
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "session-reminder":
        return (
          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
        )
      case "group-activity":
        return (
          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
            <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
          </div>
        )
      case "progress-reminder":
        return (
          <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
            <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
              />
            </svg>
          </div>
        )
      case "milestone":
        return (
          <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
            <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
              />
            </svg>
          </div>
        )
      default:
        return (
          <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 17h5l-5 5v-5zM9 7H4l5-5v5zm6 10V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2h6a2 2 0 002-2z"
              />
            </svg>
          </div>
        )
    }
  }

  const unreadCount = notifications.filter((n) => !n.isRead).length

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-4">
      <div className="container mx-auto max-w-4xl">
        <div className="mb-4">
          <BackButton href="/dashboard" />
        </div>
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Notifications</h1>
            <p className="text-gray-600">
              {unreadCount > 0 ? `${unreadCount} unread notifications` : "All caught up!"}
            </p>
          </div>
          {unreadCount > 0 && (
            <Button onClick={markAllAsRead} variant="outline">
              Mark All Read
            </Button>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Notifications List */}
          <div className="lg:col-span-2 space-y-4">
            {notifications.map((notification) => (
              <Card
                key={notification.id}
                className={`border-0 shadow-lg bg-white/90 backdrop-blur-sm cursor-pointer transition-all hover:shadow-xl ${
                  !notification.isRead ? "ring-2 ring-indigo-200" : ""
                }`}
                onClick={() => markAsRead(notification.id)}
              >
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    {getNotificationIcon(notification.type)}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 mb-1">{notification.title}</h3>
                          <p className="text-gray-700 text-sm leading-relaxed">{notification.message}</p>
                        </div>
                        <div className="flex items-center space-x-2 ml-4">
                          {!notification.isRead && <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>}
                          <span className="text-xs text-gray-500">{formatTimeAgo(notification.timestamp)}</span>
                        </div>
                      </div>
                      <div className="mt-3">
                        <Button asChild size="sm" className="bg-indigo-600 hover:bg-indigo-700">
                          <Link href={notification.actionUrl}>{notification.actionText}</Link>
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Notification Settings */}
          <div className="space-y-6">
            <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg">Notification Settings</CardTitle>
                <CardDescription>Customize what notifications you receive</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="session-reminders" className="text-sm font-medium">
                      Session Reminders
                    </Label>
                    <Switch
                      id="session-reminders"
                      checked={settings.sessionReminders}
                      onCheckedChange={(checked) => updateSetting("sessionReminders", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="group-activity" className="text-sm font-medium">
                      Group Activity
                    </Label>
                    <Switch
                      id="group-activity"
                      checked={settings.groupActivity}
                      onCheckedChange={(checked) => updateSetting("groupActivity", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="progress-reminders" className="text-sm font-medium">
                      Progress Reminders
                    </Label>
                    <Switch
                      id="progress-reminders"
                      checked={settings.progressReminders}
                      onCheckedChange={(checked) => updateSetting("progressReminders", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="milestones" className="text-sm font-medium">
                      Milestone Celebrations
                    </Label>
                    <Switch
                      id="milestones"
                      checked={settings.milestones}
                      onCheckedChange={(checked) => updateSetting("milestones", checked)}
                    />
                  </div>
                </div>

                <div className="border-t pt-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="push-notifications" className="text-sm font-medium">
                      Push Notifications
                    </Label>
                    <Switch
                      id="push-notifications"
                      checked={settings.pushNotifications}
                      onCheckedChange={(checked) => updateSetting("pushNotifications", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="email-notifications" className="text-sm font-medium">
                      Email Notifications
                    </Label>
                    <Switch
                      id="email-notifications"
                      checked={settings.emailNotifications}
                      onCheckedChange={(checked) => updateSetting("emailNotifications", checked)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg">Session Schedule</CardTitle>
                <CardDescription>Your next manifestation sessions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-sm">
                    <span>Next Session</span>
                    <Badge className="bg-blue-100 text-blue-800">In 2 hours</Badge>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span>Evening Session</span>
                    <Badge variant="secondary">In 8 hours</Badge>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span>Tomorrow Morning</span>
                    <Badge variant="secondary">In 18 hours</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
