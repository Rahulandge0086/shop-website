"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Star, Heart, Share2, Truck, Shield, RotateCcw, Calendar } from "lucide-react"
import { BookingModal } from "@/components/booking-modal"

interface ProductDetailsProps {
  productId: string
}

// Mock product data
const productData = {
  id: "1",
  name: "Premium Cotton Kurta",
  category: "Traditional Wear",
  price: 2499,
  originalPrice: 3499,
  rating: 4.5,
  reviews: 128,
  description:
    "Crafted from premium cotton fabric, this kurta offers comfort and style for festive occasions. Features intricate embroidery and a modern fit.",
  fabric: "100% Premium Cotton",
  care: "Machine wash cold, tumble dry low",
  images: [
    "/premium-cotton-kurta-traditional-wear.jpg",
    "/premium-cotton-kurta-detail-1.jpg",
    "/premium-cotton-kurta-detail-2.jpg",
    "/premium-cotton-kurta-styling.jpg",
  ],
  colors: [
    { name: "White", value: "#FFFFFF", available: true },
    { name: "Cream", value: "#FEF3C7", available: true },
    { name: "Light Blue", value: "#DBEAFE", available: false },
  ],
  sizes: [
    { name: "S", available: true },
    { name: "M", available: true },
    { name: "L", available: true },
    { name: "XL", available: true },
    { name: "XXL", available: false },
  ],
  features: [
    "Premium cotton fabric",
    "Comfortable regular fit",
    "Machine washable",
    "Intricate embroidery details",
    "Perfect for festivals and occasions",
  ],
  stylingTips: [
    "Pair with matching pajama or churidar",
    "Add a Nehru jacket for formal occasions",
    "Complete the look with traditional footwear",
  ],
}

export function ProductDetails({ productId }: ProductDetailsProps) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedColor, setSelectedColor] = useState(productData.colors[0].name)
  const [selectedSize, setSelectedSize] = useState("")
  const [isFavorite, setIsFavorite] = useState(false)
  const [showBookingModal, setShowBookingModal] = useState(false)

  const handleBookNow = () => {
    if (!selectedSize) {
      alert("Please select a size")
      return
    }
    setShowBookingModal(true)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="aspect-square overflow-hidden rounded-lg bg-muted">
            <img
              src={productData.images[selectedImage] || "/placeholder.svg"}
              alt={productData.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {productData.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`aspect-square overflow-hidden rounded-lg border-2 ${
                  selectedImage === index ? "border-primary" : "border-transparent"
                }`}
              >
                <img
                  src={image || "/placeholder.svg"}
                  alt={`${productData.name} ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <Badge variant="outline" className="mb-2">
              {productData.category}
            </Badge>
            <h1 className="text-3xl font-bold mb-2 text-balance">{productData.name}</h1>
            <div className="flex items-center space-x-4 mb-4">
              <div className="flex items-center space-x-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="font-medium">{productData.rating}</span>
                <span className="text-muted-foreground">({productData.reviews} reviews)</span>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="sm" onClick={() => setIsFavorite(!isFavorite)}>
                  <Heart className={`h-4 w-4 ${isFavorite ? "fill-red-500 text-red-500" : ""}`} />
                </Button>
                <Button variant="ghost" size="sm">
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="flex items-center space-x-4 mb-6">
              <span className="text-3xl font-bold">₹{productData.price}</span>
              {productData.originalPrice > productData.price && (
                <>
                  <span className="text-xl text-muted-foreground line-through">₹{productData.originalPrice}</span>
                  <Badge variant="destructive">
                    {Math.round(((productData.originalPrice - productData.price) / productData.originalPrice) * 100)}%
                    OFF
                  </Badge>
                </>
              )}
            </div>
          </div>

          {/* Color Selection */}
          <div>
            <h3 className="font-semibold mb-3">Color: {selectedColor}</h3>
            <div className="flex space-x-3">
              {productData.colors.map((color) => (
                <button
                  key={color.name}
                  disabled={!color.available}
                  onClick={() => setSelectedColor(color.name)}
                  className={`w-10 h-10 rounded-full border-2 ${
                    selectedColor === color.name ? "border-primary ring-2 ring-primary/20" : "border-gray-300"
                  } ${!color.available ? "opacity-50 cursor-not-allowed" : ""}`}
                  style={{ backgroundColor: color.value }}
                  title={color.name}
                />
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div>
            <h3 className="font-semibold mb-3">Size</h3>
            <div className="grid grid-cols-5 gap-2">
              {productData.sizes.map((size) => (
                <Button
                  key={size.name}
                  variant={selectedSize === size.name ? "default" : "outline"}
                  disabled={!size.available}
                  onClick={() => setSelectedSize(size.name)}
                  className="h-12"
                >
                  {size.name}
                </Button>
              ))}
            </div>
          </div>

          {/* Book Now Button */}
          <div className="space-y-4">
            <Button
              size="lg"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={handleBookNow}
            >
              <Calendar className="h-4 w-4 mr-2" />
              Book Now for Try-On
            </Button>
            <p className="text-sm text-muted-foreground text-center">
              Reserve this item for in-store try-on or pickup. No payment required upfront.
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-2 text-sm">
              <Truck className="h-4 w-4 text-primary" />
              <span>Free pickup available</span>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <Shield className="h-4 w-4 text-primary" />
              <span>Quality guaranteed</span>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <RotateCcw className="h-4 w-4 text-primary" />
              <span>Easy returns</span>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <Calendar className="h-4 w-4 text-primary" />
              <span>Book & try later</span>
            </div>
          </div>
        </div>
      </div>

      {/* Product Details Tabs */}
      <div className="mt-16">
        <Tabs defaultValue="description" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="features">Features & Care</TabsTrigger>
            <TabsTrigger value="styling">Styling Tips</TabsTrigger>
          </TabsList>

          <TabsContent value="description" className="mt-6">
            <Card>
              <CardContent className="p-6">
                <p className="text-muted-foreground leading-relaxed">{productData.description}</p>
                <div className="mt-4 space-y-2">
                  <p>
                    <strong>Fabric:</strong> {productData.fabric}
                  </p>
                  <p>
                    <strong>Care Instructions:</strong> {productData.care}
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="features" className="mt-6">
            <Card>
              <CardContent className="p-6">
                <ul className="space-y-2">
                  {productData.features.map((feature, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="styling" className="mt-6">
            <Card>
              <CardContent className="p-6">
                <h4 className="font-semibold mb-4">How to Style This Kurta</h4>
                <ul className="space-y-2">
                  {productData.stylingTips.map((tip, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-secondary rounded-full" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Booking Modal */}
      <BookingModal
        isOpen={showBookingModal}
        onClose={() => setShowBookingModal(false)}
        product={{
          name: productData.name,
          price: productData.price,
          color: selectedColor,
          size: selectedSize,
          image: productData.images[0],
        }}
      />
    </div>
  )
}
