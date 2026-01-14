import { Badge } from "@/components/ui/badge"
import { Ruler } from "lucide-react"

export function SizeGuideHero() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Badge variant="secondary" className="mb-6 text-sm px-4 py-2">
            <Ruler className="h-4 w-4 mr-2" />
            Perfect Fit Guide
          </Badge>

          <h1 className="text-4xl md:text-6xl font-bold text-balance mb-6">
            Size
            <span className="text-primary"> Guide</span>
          </h1>

          <p className="text-xl text-muted-foreground text-balance mb-8 max-w-2xl mx-auto">
            Find your perfect fit with our comprehensive size guide. Learn how to measure yourself and choose the right
            size for maximum comfort and style.
          </p>
        </div>
      </div>
    </section>
  )
}
