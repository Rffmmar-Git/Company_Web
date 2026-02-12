import { Quote, Star } from "lucide-react"

const testimonials = [
  {
    name: "Rina Susanti",
    city: "Jakarta",
    quote:
      "My laptop was overheating constantly and I was about to give up on it. Teknisigo's technician came to my office, fixed it in under an hour, and it runs like new. Absolutely amazing service.",
  },
  {
    name: "Budi Hartono",
    city: "Bandung",
    quote:
      "I dropped my phone in water and thought it was gone for good. These guys recovered everything -- data, functionality, the whole thing. Fair pricing too. Highly recommended!",
  },
  {
    name: "Dewi Lestari",
    city: "Surabaya",
    quote:
      "What sets Teknisigo apart is their honesty. They told me exactly what was wrong, gave a clear quote, and delivered on time. No hidden fees, no upselling. Just genuine service.",
  },
]

export function Testimonials() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent">
            Testimonials
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-foreground lg:text-4xl text-balance">
            What Our Customers Say
          </h2>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="group relative rounded-2xl border border-border bg-card p-8 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              <Quote className="mb-4 h-8 w-8 text-accent/30" />
              <div className="mb-4 flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-accent text-accent"
                  />
                ))}
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {`"${t.quote}"`}
              </p>
              <div className="mt-6 flex items-center gap-3 border-t border-border pt-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.city}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
