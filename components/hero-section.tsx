"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

const heroSlides = [
  {
    id: 1,
    title: "Festive Collection 2025",
    subtitle: "Celebrate in Style",
    description: "Discover our exclusive festive wear collection featuring traditional and contemporary designs",
    image: "/indian-festive-men-s-clothing-collection-banner.jpg",
    cta: "Explore Festive Wear",
    href: "/festive",
  },
  {
    id: 2,
    title: "Casual Comfort",
    subtitle: "Everyday Essentials",
    description: "Premium casual wear that combines comfort with contemporary style",
    image: "/modern-casual-men-s-clothing-collection-banner.jpg",
    cta: "Shop Casual",
    href: "/casual",
  },
  {
    id: 3,
    title: "Wedding Season",
    subtitle: "Look Your Best",
    description: "Elegant formal and traditional wear for your special occasions",
    image: "/wedding-formal-men-s-clothing-collection-banner.jpg",
    cta: "Book Now",
    href: "/formal",
  },
]

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
  }

  return (
    <section className="relative h-[70vh] md:h-[80vh] overflow-hidden">
      {heroSlides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="absolute inset-0 bg-black/30" />
          </div>
          <div className="relative h-full flex items-center justify-center text-center text-white">
            <div className="max-w-4xl mx-auto px-4">
              <h2 className="text-sm md:text-base font-medium mb-2 text-secondary">{slide.subtitle}</h2>
              <h1 className="text-4xl md:text-6xl font-bold mb-4 text-balance">{slide.title}</h1>
              <p className="text-lg md:text-xl mb-8 text-pretty max-w-2xl mx-auto opacity-90">{slide.description}</p>
              <Button size="lg" className="bg-primary cursor-pointer text-primary-foreground hover:bg-primary/90">
                {slide.cta}
              </Button>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
      >
        <ChevronLeft className="h-6 w-6 text-white" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
      >
        <ChevronRight className="h-6 w-6 text-white" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors ${index === currentSlide ? "bg-white" : "bg-white/50"}`}
          />
        ))}
      </div>
    </section>
  )
}
