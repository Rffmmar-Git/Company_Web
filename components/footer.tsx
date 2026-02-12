import Link from "next/link"
import { Wrench, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent">
                <Wrench className="h-5 w-5 text-accent-foreground" />
              </div>
              <div>
                <span className="block font-display text-lg font-bold leading-tight">
                  Teknisigo
                </span>
                <span className="block text-[10px] font-medium tracking-wider uppercase text-background/60">
                  Professional Repairs
                </span>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-background/60">
              Trusted by thousands across Indonesia for fast, reliable, and
              transparent tech repair services.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-accent">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2.5">
              {[
                { href: "/about", label: "About Us" },
                { href: "/services", label: "Services" },
                { href: "/teams", label: "Our Team" },
                { href: "/blog", label: "Blog" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/60 transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-accent">
              Services
            </h4>
            <ul className="flex flex-col gap-2.5">
              {[
                "Smartphone Repair",
                "Laptop Repair",
                "PC & Hardware",
                "On-site Technician",
              ].map((s) => (
                <li key={s}>
                  <span className="text-sm text-background/60">{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-accent">
              Contact
            </h4>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span className="text-sm text-background/60">info@teknisigo.id</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span className="text-sm text-background/60">+62 21 5678 1234</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span className="text-sm text-background/60">
                  Jl. Teknologi No. 42, Jakarta Selatan, Indonesia
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-background/10 pt-8 text-center">
          <p className="text-xs text-background/40">
            {'2024 Teknisigo. All rights reserved. Built with trust and precision.'}
          </p>
        </div>
      </div>
    </footer>
  )
}
