import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const relatedProducts = [
  {
    id: "2",
    name: "Matching Pajama Set",
    price: 1299,
    originalPrice: 1899,
    image: "/matching-pajama-set-traditional.jpg",
    badge: "Perfect Match",
  },
  {
    id: "3",
    name: "Nehru Jacket",
    price: 1999,
    originalPrice: 2999,
    image: "/nehru-jacket-traditional-wear.jpg",
    badge: "Complete Look",
  },
  {
    id: "4",
    name: "Traditional Footwear",
    price: 899,
    originalPrice: 1299,
    image: "/traditional-indian-footwear.jpg",
    badge: "Accessory",
  },
  {
    id: "5",
    name: "Silk Kurta Premium",
    price: 3499,
    originalPrice: 4999,
    image: "/silk-kurta-premium-traditional.jpg",
    badge: "Premium",
  },
]

export function RelatedProducts() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Complete Your Look</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Discover matching items and accessories to create the perfect ensemble
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedProducts.map((product) => (
            <Card
              key={product.id}
              className="group overflow-hidden border-0 shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div className="relative overflow-hidden">
                <Link href={`/products/${product.id}`}>
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </Link>

                <Badge variant="secondary" className="absolute top-3 left-3 bg-secondary text-secondary-foreground">
                  {product.badge}
                </Badge>
              </div>

              <CardContent className="p-4">
                <Link href={`/products/${product.id}`}>
                  <h3 className="font-semibold text-sm hover:text-primary transition-colors line-clamp-2 mb-2">
                    {product.name}
                  </h3>
                </Link>

                <div className="flex items-center space-x-2 mb-3">
                  <span className="font-bold">₹{product.price}</span>
                  {product.originalPrice > product.price && (
                    <span className="text-sm text-muted-foreground line-through">₹{product.originalPrice}</span>
                  )}
                </div>

                <Link href={`/products/${product.id}`}>
                  <Button size="sm" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    Book Now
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
