import { Button } from "@/components/ui/button"
import { Users } from "lucide-react"

export function CommunityHero() {
  return (
    <section className="relative py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center items-center gap-2 mb-6">
            <Users className="h-8 w-8 text-primary" />
            <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Morya Community</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-balance mb-6">
            Join Our Style
            <span className="text-primary"> Community</span>
          </h1>

          <p className="text-xl text-muted-foreground text-balance mb-8 max-w-2xl mx-auto">
            Connect with fashion enthusiasts, share your style, and get inspired by thousands of customers who trust
            Morya Selection for their wardrobe needs.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="text-lg px-8">
              Share Your Style
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent">
              Browse Gallery
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">50K+</div>
              <div className="text-sm text-muted-foreground">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">10K+</div>
              <div className="text-sm text-muted-foreground">Style Photos</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">4.9</div>
              <div className="text-sm text-muted-foreground">Average Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
