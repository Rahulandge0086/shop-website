import { Card, CardContent } from "@/components/ui/card"
import { Shield, Heart, Truck, Users } from "lucide-react"

const values = [
  {
    icon: Shield,
    title: "Quality Assurance",
    description: "Every piece is carefully inspected to ensure the highest quality standards and durability.",
  },
  {
    icon: Heart,
    title: "Customer First",
    description: "Your satisfaction is our priority. We go above and beyond to exceed your expectations.",
  },
  {
    icon: Truck,
    title: "Convenient Service",
    description: "Our Book Now service brings the store experience to your home for ultimate convenience.",
  },
  {
    icon: Users,
    title: "Community Focus",
    description: "We're building a community of style-conscious individuals who appreciate quality fashion.",
  },
]

export function ValuesSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">Our Values</h2>
          <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
            The principles that guide everything we do at Morya Selection.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                  <value.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
