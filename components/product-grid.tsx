"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, Star, ChevronDown } from "lucide-react"
import { Popover, PopoverTrigger, PopoverContent } from "@radix-ui/react-popover"

// Mock product data
const products = [
  {
    id: "1",
    name: "Premium Cotton Kurta",
    category: "Traditional Wear",
    price: 2499,
    originalPrice: 3499,
    rating: 4.5,
    reviews: 128,
    image: "/premium-cotton-kurta-traditional-wear.jpg",
    badge: "Bestseller",
    colors: ["White", "Cream", "Light Blue"],
    sizes: ["S", "M", "L", "XL", "XXL"],
  },
  {
    id: "2",
    name: "Formal Blazer Set",
    category: "Formal Wear",
    price: 4999,
    originalPrice: 6999,
    rating: 4.7,
    reviews: 89,
    image: "/formal-blazer-set-men-s-clothing.jpg",
    badge: "New Arrival",
    colors: ["Navy", "Charcoal", "Black"],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "3",
    name: "Casual Polo T-Shirt",
    category: "Casual Wear",
    price: 899,
    originalPrice: 1299,
    rating: 4.3,
    reviews: 256,
    image: "/casual-polo-t-shirt-men-s-wear.jpg",
    badge: "Sale",
    colors: ["White", "Navy", "Green", "Maroon"],
    sizes: ["S", "M", "L", "XL", "XXL"],
  },
  {
    id: "4",
    name: "Wedding Sherwani",
    category: "Traditional Wear",
    price: 8999,
    originalPrice: 12999,
    rating: 4.8,
    reviews: 67,
    image: "/wedding-sherwani-traditional-indian.jpg",
    badge: "Premium",
    colors: ["Gold", "Maroon", "Cream"],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "5",
    name: "Kids Festive Kurta",
    category: "Kids Collection",
    price: 1299,
    originalPrice: 1899,
    rating: 4.6,
    reviews: 94,
    image: "/kids-festive-kurta-children-wear.jpg",
    badge: "Kids Special",
    colors: ["Orange", "Yellow", "Red"],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
  },
  {
    id: "6",
    name: "Denim Casual Shirt",
    category: "Casual Wear",
    price: 1599,
    originalPrice: 2299,
    rating: 4.4,
    reviews: 178,
    image: "/denim-casual-shirt-men-s-fashion.jpg",
    badge: "Trending",
    colors: ["Light Blue", "Dark Blue", "Black"],
    sizes: ["S", "M", "L", "XL", "XXL"],
  },
]

const moreLinks = [
  { name: "Casual Wear" },
  { name: "Formal Wear" },
  { name: "Traditional Wear"},
  { name: "Kids Collection"},
  { name: "Size Guide"},
]

export function ProductGrid() {
  const [favorites, setFavorites] = useState<string[]>([])

  const toggleFavorite = (productId: string) => {
    setFavorites((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        {/* <p className="text-muted-foreground">{products.length} products found</p> */}
        <Popover>
          <PopoverTrigger asChild>
            <button className="flex items-center text-sm font-medium text-muted-foreground hover:text-foreground">
              Sort by: Featured <ChevronDown className="h-4 w-4 ml-1" />
            </button>
          </PopoverTrigger>
          <PopoverContent className="mt-2 w-auto z-[1000] bg-white border border-gray-200 rounded-md shadow-lg">
            <div className="block px-4 py-2 hover:bg-gray-100">Price: Low to High</div>
            <div className="block px-4 py-2 hover:bg-gray-100">Price: High to Low</div>
            <div className="block px-4 py-2 hover:bg-gray-100">Newest First</div>
            <div className="block px-4 py-2 hover:bg-gray-100">Customer Rating</div>
          </PopoverContent>
        </Popover>
        {/* <select className="border rounded-md px-3 py-2 text-sm">
          <option>Sort by: Featured</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
          <option>Newest First</option>
          <option>Customer Rating</option>
        </select> */}
      </div>
          
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-6">
        {products.map((product) => (
          <Card
            key={product.id}
            className="h-[350px] m-0 py-2 sm:h-auto group overflow-hidden border-0 shadow-sm hover:shadow-lg transition-all duration-300"
          >
            <div className="relative overflow-hidden">
              <Link href={`/products/${product.id}`}>
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </Link>

              {/* Badge */}
              {product.badge && (
                <Badge variant="secondary" className="absolute top-3 left-3 bg-secondary text-secondary-foreground">
                  {product.badge}
                </Badge>
              )}

              {/* Favorite Button */}
              <button
                onClick={() => toggleFavorite(product.id)}
                className="absolute top-3 right-3 p-2 rounded-full bg-white/80 hover:bg-white transition-colors"
              >
                <Heart
                  className={`h-4 w-4 ${favorites.includes(product.id) ? "fill-red-500 text-red-500" : "text-gray-600"}`}
                />
              </button>

              {/* Quick View on Hover */}
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <Link href={`/products/${product.id}`}>
                  <Button variant="secondary" size="sm">
                    Quick View
                  </Button>
                </Link>
              </div>
            </div>

            <CardContent className="px-1 sm:px-4">
              <div className="sm:space-y-2">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <Badge variant="outline" className="text-xs">
                    {product.category}
                  </Badge>
                  <div className="flex items-center space-x-1">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs text-muted-foreground">
                      {product.rating} ({product.reviews})
                    </span>
                  </div>
                </div>

                <Link href={`/products/${product.id}`}>
                  <h3 className="font-semibold text-sm hover:text-primary transition-colors line-clamp-2">
                    {product.name}
                  </h3>
                </Link>

                <div className="flex items-center space-x-2 flex-wrap">
                  <span className="font-bold text-lg">₹{product.price}</span>
                  {product.originalPrice > product.price && (
                    <span className="text-sm text-muted-foreground line-through">₹{product.originalPrice}</span>
                  )}
                  {product.originalPrice > product.price && (
                    <Badge variant="destructive" className="bg-red-500 px-2 py-1 text-xs">
                      {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                    </Badge>
                  )}
                </div>

                <div className="flex items-center space-x-2 mt-1 text-xs text-muted-foreground">
                  <span>{product.colors.length} colors</span>
                  <span>•</span>
                  <span>{product.sizes.length} sizes</span>
                </div>

                <Link href={`/products/${product.id}`}>
                  <Button className="w-full h-[30px] lg:h-auto mt-3 bg-primary text-primary-foreground hover:bg-primary/95">
                    Book Now
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
