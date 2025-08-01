import { HeaderV2 as Header } from "@/components/header-v2"
import { HeroSectionV2 } from "@/components/hero-section-v2"
import { MovementSection } from "@/components/movement-section"
import { FeaturedProducts } from "@/components/featured-products"
import { TestimonySection } from "@/components/testimony-section"
import { MinistrySection } from "@/components/ministry-section"
import { Footer } from "@/components/footer"

export default function V2Page() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main>
        <HeroSectionV2 />
        <MovementSection />
        <FeaturedProducts />
        <TestimonySection />
        <MinistrySection />
      </main>
      <Footer />
    </div>
  )
}