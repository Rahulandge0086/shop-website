import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { CommunityHero } from "@/components/community-hero"
import { CustomerStories } from "@/components/customer-stories"
import { StyleGallery } from "@/components/style-gallery"
import { CommunityStats } from "@/components/community-stats"
import { JoinCommunity } from "@/components/join-community"

export default function CommunityPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <CommunityHero />
        <CommunityStats />
        <CustomerStories />
        <StyleGallery />
        <JoinCommunity />
      </main>
      <Footer />
    </div>
  )
}
