import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const collections = [
  {
    id: 1,
    name: "Diwali Special",
    description: "Illuminate your celebrations with our exclusive Diwali collection",
    image: "/diwali-festival-men-s-clothing-collection.jpg",
    badge: "Festival",
    items: "50+ Items",
    href: "/collections/diwali",
  },
  {
    id: 2,
    name: "Wedding Season",
    description: "Elegant sherwanis and suits for your special day",
    image: "/indian-wedding-men-s-clothing-collection.jpg",
    badge: "Wedding",
    items: "75+ Items",
    href: "/collections/wedding",
  },
  {
    id: 3,
    name: "Navratri Collection",
    description: "Vibrant traditional wear for the festive season",
    image: "/navratri-traditional-men-s-clothing.jpg",
    badge: "Traditional",
    items: "40+ Items",
    href: "/collections/navratri",
  },
  {
    id: 4,
    name: "Kids Festive",
    description: "Adorable festive wear for your little ones",
    image: "/kids-festive-indian-clothing-collection.jpg",
    badge: "Kids",
    items: "30+ Items",
    href: "/collections/kids-festive",
  },
]

export function SeasonalCollections() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Seasonal Collections</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Celebrate every occasion with our specially curated seasonal collections
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {collections.map((collection) => (
            <Card
              key={collection.id}
              className="overflow-hidden border-0 shadow-sm hover:shadow-lg transition-all duration-300 group"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={collection.image || "/placeholder.svg"}
                  alt={collection.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                    {collection.badge}
                  </Badge>
                </div>
                <div className="absolute top-4 right-4">
                  <Badge variant="outline" className="bg-white/90 text-foreground">
                    {collection.items}
                  </Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="font-bold text-xl mb-2">{collection.name}</h3>
                <p className="text-muted-foreground mb-4 text-pretty">{collection.description}</p>
                <Link href={collection.href}>
                  <Button variant="outline" className="w-full bg-transparent">
                    Explore Collection
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
