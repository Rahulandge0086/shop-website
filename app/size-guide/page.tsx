import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { SizeGuideHero } from "@/components/size-guide-hero"
import { SizeChart } from "@/components/size-chart"
import { MeasurementGuide } from "@/components/measurement-guide"
import { SizingTips } from "@/components/sizing-tips"

export default function SizeGuidePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <SizeGuideHero />
        <SizeChart />
        <MeasurementGuide />
        <SizingTips />
      </main>
      <Footer />
    </div>
  )
}
