import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"

const categories = [
  {
    name: "Casual Wear",
    description: "Comfortable everyday essentials",
    image: "/casual-men-s-clothing-category.jpg",
    href: "/casual",
    color: "bg-primary/10",
  },
  {
    name: "Formal Wear",
    description: "Professional and elegant attire",
    image: "/formal-men-s-clothing-category.jpg",
    href: "/formal",
    color: "bg-secondary/10",
  },
  {
    name: "Traditional Wear",
    description: "Cultural and festive clothing",
    image: "/traditional-indian-men-s-clothing.jpg",
    href: "/traditional",
    color: "bg-accent/10",
  },
  {
    name: "Kids Collection",
    description: "Stylish clothes for little ones",
    image: "/kids-children-s-clothing-collection.jpg",
    href: "/kids",
    color: "bg-muted",
  },
]

export function FeaturedCategories() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Shop by Category</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Discover our curated collections designed for every occasion and style preference
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link key={category.name} href={category.href} className="group">
              <Card className="overflow-hidden border-0 shadow-sm hover:shadow-lg hover:shadow-orange-200/80 transition-all duration-300 group-hover:scale-102">
                <div className={`h-48 ${category.color} relative overflow-hidden`}>
                  <img
                    src={category.image || "/placeholder.svg"}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-2">{category.name}</h3>
                  <p className="text-muted-foreground text-sm">{category.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
