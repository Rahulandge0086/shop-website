import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Star } from "lucide-react"

const festivals = [
  {
    id: 1,
    name: "Diwali Collection",
    description: "Illuminate your style with our premium festive wear",
    image: "/elegant-diwali-men-s-traditional-wear-collection.jpg",
    discount: "40% OFF",
    items: "50+ Designs",
    color: "from-yellow-400 to-orange-500",
  },
  {
    id: 2,
    name: "Wedding Season",
    description: "Make every celebration memorable with our wedding collection",
    image: "/luxurious-wedding-wear-for-men-indian.jpg",
    discount: "35% OFF",
    items: "75+ Designs",
    color: "from-red-400 to-pink-500",
  },
  {
    id: 3,
    name: "Holi Special",
    description: "Vibrant colors and comfortable fits for the festival of colors",
    image: "/colorful-holi-festival-men-s-clothing.jpg",
    discount: "30% OFF",
    items: "40+ Designs",
    color: "from-green-400 to-blue-500",
  },
  {
    id: 4,
    name: "Summer Season",
    description: "Cool and Relax designs for the warm summer days",
    image: "",
    discount: "45% OFF",
    items: "60+ Designs",
    color: "from-purple-400 to-indigo-500",
  },
]

export function FestivalCollections() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">Festival Collections</h2>
          <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
            Specially curated collections for every festival and celebration throughout the year.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {festivals.map((festival) => (
            <Card key={festival.id} className="overflow-hidden group hover:shadow-xl transition-shadow">
              <div className="relative">
                <div className="aspect-[3/2] overflow-hidden">
                  <img
                    src={festival.image || "/placeholder.svg"}
                    alt={festival.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className={`absolute inset-0 bg-gradient-to-t ${festival.color} opacity-20`} />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-white text-black font-semibold">{festival.discount}</Badge>
                </div>
                <div className="absolute top-4 right-4">
                  <Badge variant="secondary" className="bg-white/90">
                    <Star className="h-3 w-3 mr-1 fill-yellow-400 text-yellow-400" />
                    {festival.items}
                  </Badge>
                </div>
              </div>

              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-2">{festival.name}</h3>
                <p className="text-muted-foreground mb-4">{festival.description}</p>

                <Button className="w-full group">
                  Explore Collection
                  <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
