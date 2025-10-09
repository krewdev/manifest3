"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BackButton } from "@/components/back-button"
import { Footer } from "@/components/footer"

// Mock data
const MOCK_TIMELINE_POSTS = [
  {
    id: "1",
    user: {
      id: "1",
      name: "Sarah Chen",
      avatar: "/placeholder.svg?key=sarah",
      location: "San Francisco",
    },
    intention: {
      title: "I am confident and successful in my career",
      category: "career",
    },
    type: "progress",
    content:
      "Had an amazing breakthrough today! Finally felt confident enough to speak up in the team meeting and share my ideas. The visualization sessions are really working! 🌟",
    progressRating: 8,
    timestamp: "2024-01-20T10:30:00Z",
    likes: 12,
    comments: 3,
    isLiked: false,
    tags: ["breakthrough", "confidence"],
  },
  {
    id: "2",
    user: {
      id: "2",
      name: "Mike Johnson",
      avatar: "/placeholder.svg?key=mike",
      location: "New York",
    },
    intention: {
      title: "I am confident and successful in my career",
      category: "career",
    },
    type: "milestone",
    content:
      "🎉 Major milestone! Just got promoted to Senior Developer! This manifestation journey has been incredible. Thank you to everyone in our group for the support and energy!",
    timestamp: "2024-01-20T08:15:00Z",
    likes: 24,
    comments: 8,
    isLiked: true,
    tags: ["promotion", "milestone", "gratitude"],
  },
  {
    id: "3",
    user: {
      id: "3",
      name: "Emma Davis",
      avatar: "/placeholder.svg?key=emma",
      location: "London",
    },
    intention: {
      title: "I attract loving, supportive relationships",
      category: "relationships",
    },
    type: "reflection",
    content:
      "Today's meditation helped me realize I need to work on self-love first. It's challenging but I can feel the shift happening. Grateful for this community! 💜",
    progressRating: 6,
    timestamp: "2024-01-20T06:45:00Z",
    likes: 8,
    comments: 5,
    isLiked: false,
    tags: ["self-love", "reflection"],
  },
  {
    id: "4",
    user: {
      id: "4",
      name: "Alex Rivera",
      avatar: "/placeholder.svg?key=alex",
      location: "Austin",
    },
    intention: {
      title: "I am vibrant and full of energy",
      category: "health",
    },
    type: "daily-check",
    content:
      "Week 2 complete! Energy levels are definitely improving. Started my day with the morning visualization and felt so motivated. Small steps, big changes! 💪",
    progressRating: 7,
    timestamp: "2024-01-19T22:20:00Z",
    likes: 15,
    comments: 2,
    isLiked: true,
    tags: ["energy", "consistency"],
  },
]

const POST_TYPES = [
  { value: "progress", label: "Progress Update", color: "bg-blue-100 text-blue-800" },
  { value: "milestone", label: "Milestone", color: "bg-green-100 text-green-800" },
  { value: "reflection", label: "Reflection", color: "bg-purple-100 text-purple-800" },
  { value: "daily-check", label: "Daily Check-in", color: "bg-orange-100 text-orange-800" },
  { value: "support", label: "Support Request", color: "bg-pink-100 text-pink-800" },
]

export default function TimelinePage() {
  const [posts, setPosts] = useState(MOCK_TIMELINE_POSTS)
  const [isCreatingPost, setIsCreatingPost] = useState(false)
  const [newPost, setNewPost] = useState({
    type: "",
    content: "",
    progressRating: 5,
    tags: "",
  })

  const handleCreatePost = () => {
    // TODO: Save to database
    const post = {
      id: Date.now().toString(),
      user: {
        id: "current-user",
        name: "You",
        avatar: "/placeholder.svg?key=you",
        location: "Your Location",
      },
      intention: {
        title: "I am confident and successful in my career",
        category: "career",
      },
      type: newPost.type,
      content: newPost.content,
      progressRating: newPost.progressRating,
      timestamp: new Date().toISOString(),
      likes: 0,
      comments: 0,
      isLiked: false,
      tags: newPost.tags.split(",").map((tag) => tag.trim()),
    }

    setPosts([post, ...posts])
    setNewPost({ type: "", content: "", progressRating: 5, tags: "" })
    setIsCreatingPost(false)
  }

  const handleLike = (postId: string) => {
    setPosts(
      posts.map((post) =>
        post.id === postId
          ? {
              ...post,
              isLiked: !post.isLiked,
              likes: post.isLiked ? post.likes - 1 : post.likes + 1,
            }
          : post,
      ),
    )
  }

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date()
    const postTime = new Date(timestamp)
    const diffHours = Math.abs(now.getTime() - postTime.getTime()) / (1000 * 60 * 60)

    if (diffHours < 1) {
      return "Just now"
    } else if (diffHours < 24) {
      return `${Math.floor(diffHours)}h ago`
    } else {
      return `${Math.floor(diffHours / 24)}d ago`
    }
  }

  const getPostTypeInfo = (type: string) => {
    return POST_TYPES.find((t) => t.value === type) || POST_TYPES[0]
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <div className="flex-1 p-4">
        <div className="container mx-auto max-w-2xl">
          <div className="mb-4">
            <BackButton href="/dashboard" />
          </div>
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary via-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
              Community Timeline
            </h1>
            <p className="text-muted-foreground">Share your journey and support others</p>
          </div>

          {/* Create Post */}
          <Card className="mb-8 border border-border/50 bg-card/50 backdrop-blur-sm shadow-xl shadow-primary/10">
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-lg">Share Your Progress</CardTitle>
                <Button
                  onClick={() => setIsCreatingPost(!isCreatingPost)}
                  className="bg-indigo-600 hover:bg-indigo-700"
                >
                  {isCreatingPost ? "Cancel" : "Create Post"}
                </Button>
              </div>
            </CardHeader>
            {isCreatingPost && (
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="postType">Post Type</Label>
                  <Select
                    value={newPost.type}
                    onValueChange={(value) => setNewPost((prev) => ({ ...prev, type: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="What kind of update is this?" />
                    </SelectTrigger>
                    <SelectContent>
                      {POST_TYPES.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="content">Share your thoughts</Label>
                  <Textarea
                    id="content"
                    value={newPost.content}
                    onChange={(e) => setNewPost((prev) => ({ ...prev, content: e.target.value }))}
                    placeholder="How are you feeling about your manifestation journey today?"
                    rows={4}
                  />
                </div>

                {(newPost.type === "progress" || newPost.type === "daily-check") && (
                  <div className="space-y-2">
                    <Label htmlFor="rating">Progress Rating (1-10)</Label>
                    <Input
                      id="rating"
                      type="number"
                      min="1"
                      max="10"
                      value={newPost.progressRating}
                      onChange={(e) =>
                        setNewPost((prev) => ({ ...prev, progressRating: Number.parseInt(e.target.value) }))
                      }
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="tags">Tags (optional)</Label>
                  <Input
                    id="tags"
                    value={newPost.tags}
                    onChange={(e) => setNewPost((prev) => ({ ...prev, tags: e.target.value }))}
                    placeholder="breakthrough, confidence, gratitude (comma separated)"
                  />
                </div>

                <Button onClick={handleCreatePost} className="w-full bg-indigo-600 hover:bg-indigo-700">
                  Share Post
                </Button>
              </CardContent>
            )}
          </Card>

          {/* Timeline Posts */}
          <div className="space-y-6">
            {posts.map((post) => {
              const postTypeInfo = getPostTypeInfo(post.type)
              return (
                <Card
                  key={post.id}
                  className="border border-border/50 bg-card/50 backdrop-blur-sm shadow-xl shadow-primary/10"
                >
                  <CardHeader>
                    <div className="flex items-start space-x-4">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={post.user.avatar || "/placeholder.svg"} />
                        <AvatarFallback>
                          {post.user.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-semibold text-foreground">{post.user.name}</h3>
                          <Badge className={postTypeInfo.color}>{postTypeInfo.label}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          {post.user.location} • {formatTimeAgo(post.timestamp)}
                        </p>
                        <div className="text-sm text-foreground bg-background px-3 py-2 rounded-lg">
                          <span className="font-medium">Intention:</span> "{post.intention.title}"
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <p className="text-foreground leading-relaxed">{post.content}</p>

                      {post.progressRating && (
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-muted-foreground">Progress feeling:</span>
                          <div className="flex items-center space-x-1">
                            {[...Array(10)].map((_, i) => (
                              <div
                                key={i}
                                className={`w-2 h-2 rounded-full ${
                                  i < post.progressRating ? "bg-indigo-500" : "bg-gray-200"
                                }`}
                              />
                            ))}
                            <span className="text-sm font-medium text-indigo-600 ml-2">{post.progressRating}/10</span>
                          </div>
                        </div>
                      )}

                      {post.tags && post.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {post.tags.map((tag, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              #{tag}
                            </Badge>
                          ))}
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-4 border-t">
                        <div className="flex items-center space-x-4">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleLike(post.id)}
                            className={`flex items-center space-x-1 ${post.isLiked ? "text-red-600" : "text-gray-600"}`}
                          >
                            <svg
                              className={`w-4 h-4 ${post.isLiked ? "fill-current" : ""}`}
                              fill={post.isLiked ? "currentColor" : "none"}
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                              />
                            </svg>
                            <span>{post.likes}</span>
                          </Button>
                          <Button variant="ghost" size="sm" className="flex items-center space-x-1 text-gray-600">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                              />
                            </svg>
                            <span>{post.comments}</span>
                          </Button>
                        </div>
                        <Button variant="ghost" size="sm" className="text-gray-600">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"
                            />
                          </svg>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Load More */}
          <div className="text-center mt-8">
            <Button variant="outline" className="bg-transparent">
              Load More Posts
            </Button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
