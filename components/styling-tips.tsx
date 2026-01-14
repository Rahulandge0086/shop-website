import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Lightbulb, Palette, Shirt } from "lucide-react"

const tips = [
  {
    icon: Shirt,
    title: "Perfect Fit Guide",
    description: "Learn how to choose the right size and fit for different occasions",
    image: "/men-s-clothing-fit-guide-styling.jpg",
    tip: "Always consider your body type when selecting formal wear",
  },
  {
    icon: Palette,
    title: "Color Coordination",
    description: "Master the art of mixing and matching colors for a polished look",
    image: "/men-s-clothing-color-coordination-styling.jpg",
    tip: "Neutral colors are your best friend for versatile styling",
  },
  {
    icon: Lightbulb,
    title: "Occasion Styling",
    description: "Dress appropriately for every event with our styling suggestions",
    image: "/men-s-occasion-styling-guide.jpg",
    tip: "When in doubt, slightly overdressed is better than underdressed",
  },
]

export function StylingTips() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Styling Tips</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Expert advice to help you look your best for every occasion
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tips.map((tip, index) => (
            <Card
              key={index}
              className="overflow-hidden border-0 shadow-sm hover:shadow-lg transition-all duration-300 group"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={tip.image || "/placeholder.svg"}
                  alt={tip.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center">
                    <tip.icon className="h-5 w-5 text-foreground" />
                  </div>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-2">{tip.title}</h3>
                <p className="text-muted-foreground mb-4 text-sm">{tip.description}</p>
                <div className="bg-primary/10 p-3 rounded-lg mb-4">
                  <p className="text-sm font-medium text-primary-foreground">💡 Pro Tip: {tip.tip}</p>
                </div>
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  Read More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
