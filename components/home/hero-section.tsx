import Link from "next/link"
import Image from "next/image"
import { ArrowRight, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden pt-24">
      {/* Background image */}
      <Image
        src="https://img77.uenicdn.com/image/upload/v1561567236/business/a45905a9-01c1-4691-96a6-9e06d0d185c6.jpg"
        alt="Technician repairing device"
        fill
        className="object-cover"
        priority
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[hsl(215,80%,14%)/0.92] via-[hsl(215,80%,20%)/0.78] to-[hsl(215,80%,28%)/0.55]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-32">
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Trusted by 5,000+ Customers Across Indonesia
          </div>

          <h1 className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl text-balance">
            Fast, Reliable Tech Repair at Your{" "}
            <span className="text-accent">Doorstep</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-white sm:text-lg bg-black/40 backdrop-blur-[2px] p-4 rounded-lg">
            We are your certified, transparent repair partner. From cracked screens
            to full hardware overhauls, our skilled technicians bring the fix to
            you -- on-time, every time.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link href="/services">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2 font-semibold shadow-lg shadow-accent/20">
                View Services
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/blog">
              <Button size="lg" variant="outline" className="gap-2 border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white font-semibold">
                <BookOpen className="h-4 w-4" />
                Read Our Blog
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  )
}
