import { HeaderV3 as Header } from "@/components/header-v3"
import { HeroSectionV3 } from "@/components/hero-section-v3"
import { MovementSection } from "@/components/movement-section"
import { FeaturedProducts } from "@/components/featured-products"
import { TestimonySection } from "@/components/testimony-section"
import { MinistrySection } from "@/components/ministry-section"
import { Footer } from "@/components/footer"

export default function V3Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
      <Header />
      <main>
        <HeroSectionV3 />
        <MovementSection />
        <FeaturedProducts />
        <TestimonySection />
        <MinistrySection />
      </main>
      <Footer />
    </div>
  )
}