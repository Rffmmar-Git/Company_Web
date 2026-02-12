import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { TeamGrid } from "@/components/teams/team-grid"

export const metadata: Metadata = {
  title: "Our Team - Teknisigo",
  description:
    "Meet the certified experts behind Teknisigo's professional tech repair services.",
}

export default function TeamsPage() {
  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="bg-primary pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-accent/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent">
              Our Team
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.1] text-primary-foreground lg:text-5xl text-balance">
              Meet the Experts Behind Every Fix
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-primary-foreground/70">
              Our team of certified technicians combines deep technical knowledge
              with a genuine passion for helping people. Get to know the faces
              behind Teknisigo.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <TeamGrid />
        </div>
      </section>

      <Footer />
    </main>
  )
}
