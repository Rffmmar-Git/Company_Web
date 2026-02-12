import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { BlogList } from "@/components/blog/blog-list"

export const metadata: Metadata = {
  title: "Blog - Teknisigo",
  description:
    "Read expert repair tips, company news, and tech guides from the Teknisigo team.",
}

export default function BlogPage() {
  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="bg-primary pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-accent/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent">
              Blog
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.1] text-primary-foreground lg:text-5xl text-balance">
              Tips, News & Repair Guides
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-primary-foreground/70">
              Stay informed with expert repair advice, company updates, and
              helpful tech guides from our team of certified technicians.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <BlogList />
        </div>
      </section>

      <Footer />
    </main>
  )
}
