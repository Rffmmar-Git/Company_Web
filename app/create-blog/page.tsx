"use client"

import React from "react"

import { createClient } from "@/lib/supabase/client"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"
import { toast } from "sonner"
import { Loader2, PenTool } from "lucide-react"
import type { User } from "@supabase/supabase-js"

export default function CreateBlogPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [category, setCategory] = useState("Repair Tips")
  const [tags, setTags] = useState("")

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user)
    })
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return
    setIsSubmitting(true)

    try {
      const supabase = createClient()
      const excerpt = content.slice(0, 200).trim()
      const tagsArray = tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)

      const { error } = await supabase.from("blog_posts").insert({
        title,
        content,
        excerpt,
        category,
        tags: tagsArray,
        author_email: user.email!,
        user_id: user.id,
      })

      if (error) throw error

      toast.success("Blog post published successfully!")
      router.push("/blog")
    } catch (err: unknown) {
      toast.error(
        err instanceof Error ? err.message : "Failed to publish post"
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="bg-primary pt-32 pb-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/20">
              <PenTool className="h-6 w-6 text-accent" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-extrabold text-primary-foreground lg:text-3xl">
                Write a New Post
              </h1>
              <p className="text-sm text-primary-foreground/60">
                Share your knowledge with the community
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-3xl px-6">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-border bg-card p-8 shadow-sm lg:p-10"
          >
            <div className="flex flex-col gap-6">
              {/* Title */}
              <div className="flex flex-col gap-2">
                <Label htmlFor="title" className="font-semibold">
                  Title
                </Label>
                <Input
                  id="title"
                  placeholder="Enter your blog post title..."
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="text-lg"
                />
              </div>

              {/* Content */}
              <div className="flex flex-col gap-2">
                <Label htmlFor="content" className="font-semibold">
                  Content
                </Label>
                <textarea
                  id="content"
                  placeholder="Write your blog post content here. You can use plain text or Markdown formatting..."
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={16}
                  className="flex min-h-[200px] w-full rounded-lg border border-input bg-background px-4 py-3 text-sm leading-relaxed ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                />
              </div>

              {/* Category & Tags row */}
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="category" className="font-semibold">
                    Category
                  </Label>
                  <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Repair Tips">Repair Tips</SelectItem>
                      <SelectItem value="Company News">Company News</SelectItem>
                      <SelectItem value="Guides">Guides</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="tags" className="font-semibold">
                    Tags
                  </Label>
                  <Input
                    id="tags"
                    placeholder="e.g. repair, tips, smartphone"
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground">
                    Separate tags with commas
                  </p>
                </div>
              </div>

              {/* Submit */}
              <div className="flex justify-end border-t border-border pt-6">
                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Publishing...
                    </>
                  ) : (
                    "Publish Post"
                  )}
                </Button>
              </div>
            </div>
          </form>
        </div>
      </section>

      <Footer />
    </main>
  )
}
