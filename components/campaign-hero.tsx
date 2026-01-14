import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Gift, Sparkles } from "lucide-react"

export function CampaignHero() {
  return (
    <section className="relative py-20 bg-gradient-to-br from-orange-50 to-red-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Badge variant="secondary" className="mb-6 text-sm px-4 py-2">
            <Sparkles className="h-4 w-4 mr-2" />
            Festival Season 2025
          </Badge>

          <h1 className="text-4xl md:text-6xl font-bold text-balance mb-6">
            Festival
            <span className="text-orange-600"> Campaigns</span>
          </h1>

          <p className="text-xl text-muted-foreground text-balance mb-8 max-w-2xl mx-auto">
            Celebrate every festival in style with our exclusive collections and special offers. From Diwali to Holi,
            we've got your festive wardrobe covered.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="text-lg text-white px-8 bg-orange-600 hover:bg-orange-700">
              <Gift className="h-5 w-5 mr-2" />
              View Offers
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent">
              <Calendar className="h-5 w-5 mr-2" />
              Festival Calendar
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600 mb-2">Up to 50%</div>
              <div className="text-sm text-muted-foreground">Festival Discounts</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600 mb-2">100+</div>
              <div className="text-sm text-muted-foreground">Festive Designs</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600 mb-2">Free</div>
              <div className="text-sm text-muted-foreground">Express Delivery</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
