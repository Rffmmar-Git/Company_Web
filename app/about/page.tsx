import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Shield, Cpu, Eye, Heart, ArrowRight } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "About Us - Teknisigo",
  description: "Learn about Teknisigo's journey, our values, and the expert team behind Indonesia's most trusted tech repair service.",
}

const milestones = [
  { year: "2014", title: "The Beginning", description: "Teknisigo was founded in a small Jakarta garage by two passionate engineers with a shared vision: make quality tech repair accessible and affordable for everyone." },
  { year: "2016", title: "First Service Center", description: "Opened our first dedicated service center in South Jakarta, expanding our capacity to handle 50+ repairs daily with a team of 8 certified technicians." },
  { year: "2018", title: "On-site Service Launch", description: "Introduced our signature on-site technician service, bringing professional repairs directly to customers' homes and offices across Jabodetabek." },
  { year: "2020", title: "Multi-City Expansion", description: "Expanded operations to Bandung, Surabaya, and Yogyakarta, building a network of regional service hubs and growing to 40+ technicians." },
  { year: "2023", title: "5,000+ Milestone", description: "Surpassed 5,000 successful device repairs with a 98% customer satisfaction rate, establishing Teknisigo as a household name in Indonesian tech repair." },
]

const values = [
  { icon: Shield, title: "Integrity", description: "Transparent pricing, honest diagnostics, and no hidden fees. We tell you exactly what your device needs." },
  { icon: Cpu, title: "Technical Excellence", description: "Our technicians are certified and continuously trained on the latest hardware and repair techniques." },
  { icon: Eye, title: "Transparency", description: "Real-time repair tracking, detailed reports, and open communication throughout the entire process." },
  { icon: Heart, title: "Customer First", description: "Every decision we make starts with a simple question: what is best for the customer?" },
]

export default function AboutPage() {
  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="bg-primary pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-accent/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent">
              Our Story
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.1] text-primary-foreground lg:text-5xl text-balance">
              Built on Trust, Powered by Expertise
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-primary-foreground/70">
              From a small garage in Jakarta to a nationwide network of service
              centers -- Teknisigo has been Indonesia's go-to tech repair partner
              since 2014.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-center font-display text-3xl font-bold text-foreground lg:text-4xl">
            Our Journey
          </h2>

          <div className="relative mt-16">
            {/* Vertical line */}
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border md:left-1/2 md:-translate-x-px" />

            <div className="flex flex-col gap-12">
              {milestones.map((m, i) => (
                <div key={m.year} className={`relative flex flex-col gap-4 md:flex-row md:items-start ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                  {/* Dot */}
                  <div className="absolute left-4 top-1 z-10 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-accent bg-card md:left-1/2" />

                  {/* Content */}
                  <div className={`ml-10 md:ml-0 md:w-[calc(50%-2rem)] ${i % 2 === 0 ? "md:pr-8 md:text-right" : "md:pl-8"}`}>
                    <span className="inline-block rounded-full bg-accent/10 px-3 py-0.5 text-sm font-bold text-accent">
                      {m.year}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-bold text-foreground">
                      {m.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {m.description}
                    </p>
                  </div>

                  {/* Spacer for the other side */}
                  <div className="hidden md:block md:w-[calc(50%-2rem)]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Overview */}
      <section className="bg-muted py-20">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            Our People
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold text-foreground lg:text-4xl text-balance">
            A Team of Certified Experts
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            Our technicians bring diverse expertise across smartphones, laptops,
            PCs, and enterprise hardware. Each team member undergoes rigorous
            certification and continuous training to stay at the cutting edge of
            repair technology.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent">
              Our Values
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold text-foreground lg:text-4xl">
              What Drives Us
            </h2>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => {
              const Icon = v.icon
              return (
                <div key={v.title} className="flex flex-col items-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-foreground">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {v.description}
                  </p>
                </div>
              )
            })}
          </div>

          <div className="mt-16 text-center">
            <Link href="/teams">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 font-semibold">
                Meet the Team
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
