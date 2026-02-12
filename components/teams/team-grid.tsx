"use client"

import Image from "next/image"
import useSWR from "swr"
import { Loader2 } from "lucide-react"

const roles = [
  "Senior Technician",
  "Hardware Specialist",
  "Mobile Repair Expert",
  "IT Support Lead",
  "Quality Control Engineer",
  "Customer Service Manager",
]

const bios = [
  "Over 8 years repairing everything from flagship smartphones to vintage mainboards. Specializes in micro-soldering and board-level diagnostics.",
  "Deep expertise in laptop and PC hardware. Known for diagnosing complex hardware failures that others miss.",
  "Certified by Samsung and Apple for mobile device repair. Handles 20+ device repairs per day with a 99% success rate.",
  "Leads our remote support team and on-site service operations. Ensures every customer interaction is smooth and professional.",
  "Runs final quality checks on every repaired device. Meticulous about performance benchmarks and cosmetic standards.",
  "First point of contact for all customers. Manages scheduling, pricing quotes, and after-service follow-ups with care.",
]

interface RandomUser {
  name: { first: string; last: string }
  picture: { large: string }
}

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export function TeamGrid() {
  const { data, error, isLoading } = useSWR<{ results: RandomUser[] }>(
    "https://randomuser.me/api/?results=6&seed=teknisigo",
    fetcher,
    { revalidateOnFocus: false }
  )

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="rounded-2xl border border-border bg-card p-12 text-center">
        <p className="text-muted-foreground">Unable to load team data. Please try again later.</p>
      </div>
    )
  }

  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {data.results.map((user, i) => (
        <div
          key={`${user.name.first}-${user.name.last}`}
          className="group relative overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
        >
          <div className="relative h-64 overflow-hidden">
            <Image
              src={user.picture.large || "/placeholder.svg"}
              alt={`${user.name.first} ${user.name.last}`}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-5 right-5">
              <h3 className="font-display text-xl font-bold text-background">
                {user.name.first} {user.name.last}
              </h3>
              <span className="inline-block mt-1 rounded-full bg-accent px-3 py-0.5 text-xs font-semibold text-accent-foreground">
                {roles[i]}
              </span>
            </div>
          </div>
          <div className="p-5">
            <p className="text-sm leading-relaxed text-muted-foreground">
              {bios[i]}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
