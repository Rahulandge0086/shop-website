import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Gift, Percent, Clock } from "lucide-react"

const offers = [
  {
    icon: Percent,
    title: "Flat 30% Off",
    description: "On all festive wear collection",
    code: "FESTIVE30",
    validUntil: "Valid till 31st Dec",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Gift,
    title: "Buy 2 Get 1 Free",
    description: "On casual wear collection",
    code: "CASUAL3",
    validUntil: "Limited time offer",
    color: "bg-secondary/10 text-secondary-foreground",
  },
  {
    icon: Clock,
    title: "Early Bird Special",
    description: "20% off on pre-bookings",
    code: "EARLY20",
    validUntil: "Book 7 days in advance",
    color: "bg-accent/10 text-accent-foreground",
  },
]

export function OffersSection() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Special Offers</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Don't miss out on these amazing deals and exclusive offers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {offers.map((offer, index) => (
            <Card key={index} className="border-0 shadow-sm hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6 text-center">
                <div className={`w-16 h-16 rounded-full ${offer.color} flex items-center justify-center mx-auto mb-4`}>
                  <offer.icon className="h-8 w-8" />
                </div>
                <h3 className="font-bold text-xl mb-2">{offer.title}</h3>
                <p className="text-muted-foreground mb-4">{offer.description}</p>
                <Badge variant="outline" className="mb-4">
                  Code: {offer.code}
                </Badge>
                <p className="text-sm text-muted-foreground mb-4">{offer.validUntil}</p>
                <Button className="w-full">Claim Offer</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
