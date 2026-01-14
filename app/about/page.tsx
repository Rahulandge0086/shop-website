import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { AboutHero } from "@/components/about-hero"
import { OurStory } from "@/components/our-story"
import { TeamSection } from "@/components/team-section"
import { ValuesSection } from "@/components/values-section"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <AboutHero />
        <OurStory />
        <ValuesSection />
        {/* <TeamSection /> */}
      </main>
      <Footer />
    </div>
  )
}
