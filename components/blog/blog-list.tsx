"use client"

import { createClient } from "@/lib/supabase/client"
import useSWR from "swr"
import { useState } from "react"
import { CalendarDays, User, ArrowRight, Search, Loader2, FileText } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

interface BlogPost {
  id: string
  title: string
  excerpt: string | null
  content: string
  category: string
  author_email: string
  published_at: string
}

const categories = ["All", "Repair Tips", "Company News", "Guides"]

async function fetchPosts() {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .order("published_at", { ascending: false })

  if (error) throw error
  return data as BlogPost[]
}

export function BlogList() {
  const { data: posts, error, isLoading } = useSWR("blog-posts", fetchPosts, {
    revalidateOnFocus: false,
  })
  const [search, setSearch] = useState("")
  const [activeCategory, setActiveCategory] = useState("All")

  const filtered = (posts ?? []).filter((post) => {
    const matchesSearch =
      !search ||
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      (post.excerpt ?? "").toLowerCase().includes(search.toLowerCase())
    const matchesCategory =
      activeCategory === "All" || post.category === activeCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search posts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="mt-8 rounded-2xl border border-border bg-card p-12 text-center">
          <p className="text-muted-foreground">
            Unable to load blog posts. Please try again later.
          </p>
        </div>
      )}

      {/* Empty */}
      {!isLoading && !error && filtered.length === 0 && (
        <div className="mt-8 flex flex-col items-center rounded-2xl border border-border bg-card p-16 text-center">
          <FileText className="h-12 w-12 text-muted-foreground/40" />
          <h3 className="mt-4 font-display text-lg font-bold text-foreground">
            No Posts Yet
          </h3>
          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            {search || activeCategory !== "All"
              ? "No posts match your current filters. Try adjusting your search or category."
              : "Be the first to write a blog post! Log in and click \"Write Post\" to get started."}
          </p>
        </div>
      )}

      {/* Grid */}
      {!isLoading && filtered.length > 0 && (
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <article
              key={post.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              {/* Category stripe */}
              <div className="h-1.5 bg-accent" />

              <div className="flex flex-1 flex-col p-6">
                <span className="mb-3 inline-block self-start rounded-full bg-primary/10 px-3 py-0.5 text-xs font-semibold text-primary">
                  {post.category}
                </span>

                <h3 className="font-display text-lg font-bold leading-snug text-foreground line-clamp-2">
                  {post.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground line-clamp-3">
                  {post.excerpt || post.content.slice(0, 150)}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <User className="h-3.5 w-3.5" />
                      {post.author_email.split("@")[0]}
                    </span>
                    <span className="flex items-center gap-1">
                      <CalendarDays className="h-3.5 w-3.5" />
                      {new Date(post.published_at).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-auto p-0 text-xs font-semibold text-accent hover:text-accent/80 bg-transparent"
                  >
                    Read More
                    <ArrowRight className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
