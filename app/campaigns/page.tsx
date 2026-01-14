import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { CampaignHero } from "@/components/campaign-hero"
import { FestivalCollections } from "@/components/festival-collections"
import { CampaignOffers } from "@/components/campaign-offers"
import { CampaignTimeline } from "@/components/campaign-timeline"

export default function CampaignsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <CampaignHero />
        <FestivalCollections />
        <CampaignOffers />
        <CampaignTimeline />
      </main>
      <Footer />
    </div>
  )
}
