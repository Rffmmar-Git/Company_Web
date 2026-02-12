import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/home/hero-section"
import { CompanyOverview } from "@/components/home/company-overview"
import { ServicesHighlight } from "@/components/home/services-highlight"
import { Testimonials } from "@/components/home/testimonials"

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <CompanyOverview />
      <ServicesHighlight />
      <Testimonials />
      <Footer />
    </main>
  )
}
