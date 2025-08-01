import { HeaderV1 as Header } from "@/components/header-v1"
import { HeroSection } from "@/components/hero-section"
import { MovementSection } from "@/components/movement-section"
import { FeaturedProducts } from "@/components/featured-products"
import { TestimonySection } from "@/components/testimony-section"
import { MinistrySection } from "@/components/ministry-section"
import { Footer } from "@/components/footer"

export default function V1Page() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main>
        <HeroSection />
        <MovementSection />
        <FeaturedProducts />
        <TestimonySection />
        <MinistrySection />
      </main>
      <Footer />
    </div>
  )
}