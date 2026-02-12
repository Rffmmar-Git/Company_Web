import Link from "next/link"
import { Smartphone, Laptop, Monitor, Truck, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const services = [
  {
    icon: Smartphone,
    title: "Smartphone Repair",
    description:
      "Screen replacements, battery swaps, water damage recovery -- your phone restored to peak performance.",
  },
  {
    icon: Laptop,
    title: "Laptop Repair",
    description:
      "Keyboard fixes, SSD upgrades, overheating solutions. We handle every brand and every problem.",
  },
  {
    icon: Monitor,
    title: "PC & Hardware Maintenance",
    description:
      "Full hardware troubleshooting, display repair, and performance optimization for desktops.",
  },
  {
    icon: Truck,
    title: "On-site Technician Service",
    description:
      "Can't come to us? We come to you. Fast scheduling, transparent pricing, professional results.",
  },
]

export function ServicesHighlight() {
  return (
    <section className="bg-primary py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <span className="inline-block rounded-full bg-accent/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent">
            What We Do
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-primary-foreground lg:text-4xl text-balance">
            Comprehensive Repair Services
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base text-primary-foreground/70">
            From cracked screens to complex hardware failures, our certified
            technicians have you covered.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <div
                key={service.title}
                className="group relative rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5 p-6 backdrop-blur-sm transition-all duration-300 hover:border-accent/40 hover:bg-primary-foreground/10"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/20 transition-colors group-hover:bg-accent/30">
                  <Icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-display text-lg font-bold text-primary-foreground">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-primary-foreground/60">
                  {service.description}
                </p>
                <Link
                  href="/services"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent transition-colors hover:text-accent/80"
                >
                  Learn more
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            )
          })}
        </div>

        <div className="mt-12 text-center">
          <Link href="/services">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold gap-2">
              View All Services
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
