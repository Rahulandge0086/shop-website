import { Badge } from "@/components/ui/badge"
import { MessageCircle } from "lucide-react"

export function ContactHero() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Badge variant="secondary" className="mb-6 text-sm px-4 py-2">
            <MessageCircle className="h-4 w-4 mr-2" />
            Get in Touch
          </Badge>

          <h1 className="text-4xl md:text-6xl font-bold text-balance mb-6">
            Contact
            <span className="text-primary"> Us</span>
          </h1>

          <p className="text-xl text-muted-foreground text-balance mb-8 max-w-2xl mx-auto">
            Have questions about our products or services? We'd love to hear from you. Reach out to us and we'll get
            back to you as soon as possible.
          </p>
        </div>
      </div>
    </section>
  )
}
