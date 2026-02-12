"use client"

import { useEffect, useRef, useState } from "react"
import { Shield, Award, Clock } from "lucide-react"

const stats = [
  { value: 5000, suffix: "+", label: "Devices Repaired", icon: Shield },
  { value: 98, suffix: "%", label: "Customer Satisfaction", icon: Award },
  { value: 24, suffix: "h", label: "Response Time", icon: Clock },
]

function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const duration = 2000
          const step = target / (duration / 16)
          let current = 0
          const timer = setInterval(() => {
            current += step
            if (current >= target) {
              setCount(target)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, 16)
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return (
    <div ref={ref} className="font-display text-3xl font-extrabold text-primary sm:text-4xl whitespace-nowrap">
      {count.toLocaleString()}
      <span className="text-accent">{suffix}</span>
    </div>
  )
}

export function CompanyOverview() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          {/* Text */}
          <div>
            <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              About Teknisigo
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-foreground lg:text-4xl text-balance">
              A Decade of Trust in Tech Repair
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              Founded with a simple mission: make professional tech repair
              accessible to everyone. Over the years, Teknisigo has grown
              from a small Jakarta workshop into a nationwide service network
              with certified technicians ready to help.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Our team combines deep technical expertise with genuine care.
              Every device we touch is treated with precision, and every
              customer interaction is guided by transparency and honesty.
            </p>
          </div>

          {/* Stats */}
          <div className="grid gap-6 sm:grid-cols-3">
            {stats.map((stat) => {
              const Icon = stat.icon
              return (
                <div
                  key={stat.label}
                  className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 text-center shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <AnimatedNumber target={stat.value} suffix={stat.suffix} />
                  <p className="mt-2 text-sm font-medium text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
