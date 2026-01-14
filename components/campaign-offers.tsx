import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, Gift, Truck, CreditCard } from "lucide-react"

const offers = [
  {
    id: 1,
    title: "Early Bird Special",
    description: "Book your festival outfits 15 days in advance",
    discount: "Extra 15% OFF",
    icon: Clock,
    color: "bg-blue-50 text-blue-600",
    validity: "Valid till Oct 15",
  },
  {
    id: 2,
    title: "Bundle Offer",
    description: "Book 3 or more items together",
    discount: "Flat 25% OFF",
    icon: Gift,
    color: "bg-green-50 text-green-600",
    validity: "Limited time",
  },
  {
    id: 3,
    title: "Free Express Delivery",
    description: "On all festival bookings above ₹2999",
    discount: "Worth ₹299",
    icon: Truck,
    color: "bg-orange-50 text-orange-600",
    validity: "Festival season",
  },
  {
    id: 4,
    title: "No Cost EMI",
    description: "Convert your booking to easy EMIs",
    discount: "0% Interest",
    icon: CreditCard,
    color: "bg-purple-50 text-purple-600",
    validity: "All bookings",
  },
]

export function CampaignOffers() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">Special Offers</h2>
          <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
            Make the most of our festival campaigns with these exclusive offers and benefits.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {offers.map((offer) => (
            <Card key={offer.id} className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${offer.color} mb-4`}>
                  <offer.icon className="h-8 w-8" />
                </div>

                <h3 className="text-xl font-bold mb-2">{offer.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{offer.description}</p>

                <Badge variant="secondary" className="mb-4 text-lg font-bold px-3 py-1">
                  {offer.discount}
                </Badge>

                <p className="text-xs text-muted-foreground mb-4">{offer.validity}</p>

                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" className="bg-orange-600 hover:bg-orange-700">
            View All Offers
          </Button>
        </div>
      </div>
    </section>
  )
}
