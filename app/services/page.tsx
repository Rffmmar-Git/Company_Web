import React from "react"
import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import {
  Smartphone,
  Laptop,
  Monitor,
  Truck,
  CheckCircle2,
  Quote,
  Star,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Services - Teknisigo",
  description:
    "Professional smartphone repair, laptop repair, PC maintenance, and on-site technician services across Indonesia.",
}

interface ServiceSectionProps {
  icon: React.ReactNode
  title: string
  items: string[]
  pricing: string
  testimonial: { name: string; city: string; quote: string }
  reversed?: boolean
  accentBg?: boolean
}

function ServiceSection({
  icon,
  title,
  items,
  pricing,
  testimonial,
  reversed,
  accentBg,
}: ServiceSectionProps) {
  return (
    <section className={accentBg ? "bg-muted" : ""}>
      <div className="mx-auto max-w-7xl px-6 py-24 lg:py-28">
        <div
          className={`grid gap-12 lg:grid-cols-2 lg:items-start ${
            reversed ? "lg:[&>*:first-child]:order-2" : ""
          }`}
        >
          {/* Info */}
          <div>
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
              {icon}
            </div>
            <h2 className="font-display text-3xl font-bold text-foreground">
              {title}
            </h2>

            <ul className="mt-8 flex flex-col gap-3">
              {items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <span className="text-base text-foreground/80">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 inline-flex items-center gap-2 rounded-xl border border-accent/20 bg-accent/5 px-5 py-3">
              <span className="text-sm font-medium text-muted-foreground">
                Pricing range:
              </span>
              <span className="font-display text-lg font-bold text-accent">
                {pricing}
              </span>
            </div>
          </div>

          {/* Testimonial */}
          <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
            <Quote className="mb-4 h-8 w-8 text-accent/30" />
            <div className="mb-3 flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-accent text-accent" />
              ))}
            </div>
            <p className="text-base leading-relaxed text-muted-foreground italic">
              {`"${testimonial.quote}"`}
            </p>
            <div className="mt-6 flex items-center gap-3 border-t border-border pt-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                {testimonial.name.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {testimonial.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {testimonial.city}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const services = [
  {
    icon: <Smartphone className="h-7 w-7 text-primary" />,
    title: "Smartphone Repair",
    items: [
      "Screen replacement for all major brands (Samsung, iPhone, Xiaomi, OPPO)",
      "Battery replacement with genuine parts and warranty",
      "Water damage recovery and data restoration",
      "Charging port and speaker repair",
    ],
    pricing: "Rp 150K - Rp 2.5M",
    testimonial: {
      name: "Andi Prasetyo",
      city: "Jakarta",
      quote:
        "My iPhone screen was shattered into pieces. Teknisigo replaced it within an hour and it looks factory-new. The price was exactly what they quoted -- no surprises.",
    },
  },
  {
    icon: <Laptop className="h-7 w-7 text-primary" />,
    title: "Laptop Repair",
    items: [
      "Keyboard replacement for all laptop models",
      "SSD and RAM upgrades for faster performance",
      "Overheating diagnosis and thermal paste replacement",
      "Screen hinge repair and display replacement",
    ],
    pricing: "Rp 200K - Rp 4M",
    testimonial: {
      name: "Sarah Wijaya",
      city: "Bandung",
      quote:
        "My work laptop was unbearably slow. They upgraded the SSD and RAM, and now it boots in seconds. The technician even backed up all my files first. Outstanding care!",
    },
  },
  {
    icon: <Monitor className="h-7 w-7 text-primary" />,
    title: "PC & Monitor Repair",
    items: [
      "Full hardware troubleshooting and component testing",
      "Display calibration and panel replacement",
      "System optimization and clean installation",
      "Custom build assembly and cable management",
    ],
    pricing: "Rp 250K - Rp 5M",
    testimonial: {
      name: "Reza Firmansyah",
      city: "Surabaya",
      quote:
        "Had a mysterious PC issue no one else could figure out. Teknisigo diagnosed a failing PSU in 30 minutes. They replaced it and even cleaned out all the dust. Professional work.",
    },
  },
  {
    icon: <Truck className="h-7 w-7 text-primary" />,
    title: "On-site Technician Service",
    items: [
      "Technician visits your home or office at a scheduled time",
      "Fast scheduling -- same-day or next-day appointments available",
      "Transparent, upfront pricing with no hidden travel fees",
      "Full toolkit and spare parts brought to your location",
    ],
    pricing: "Rp 100K service fee + parts",
    testimonial: {
      name: "Maya Anggraini",
      city: "Yogyakarta",
      quote:
        "I couldn't leave my office, so Teknisigo sent a technician directly to my desk. He fixed my laptop charger issue in 20 minutes. Incredibly convenient and professional.",
    },
  },
]

export default function ServicesPage() {
  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="bg-primary pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-accent/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent">
              Our Services
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.1] text-primary-foreground lg:text-5xl text-balance">
              Expert Repair for Every Device
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-primary-foreground/70">
              Detailed, transparent, and professional. Explore our full range of
              repair services below.
            </p>
          </div>
        </div>
      </section>

      {/* Service Sections */}
      {services.map((s, i) => (
        <ServiceSection
          key={s.title}
          icon={s.icon}
          title={s.title}
          items={s.items}
          pricing={s.pricing}
          testimonial={s.testimonial}
          reversed={i % 2 !== 0}
          accentBg={i % 2 !== 0}
        />
      ))}

      <Footer />
    </main>
  )
}
