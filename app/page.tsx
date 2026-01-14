import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/hero-section"
import { SeasonalCollections } from "@/components/seasonal-collections"
import { OffersSection } from "@/components/offers-section"
import { StylingTips } from "@/components/styling-tips"
import { FeaturedCategories } from "@/components/featured-categories"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <HeroSection />
        <FeaturedCategories />
        <SeasonalCollections />
        <OffersSection />
        <StylingTips />
      </main>
      <Footer />
    </div>
  )
}
