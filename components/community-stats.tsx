import { Card, CardContent } from "@/components/ui/card"
import { Users, Heart, Star, Camera } from "lucide-react"

const stats = [
  {
    icon: Users,
    value: "50,000+",
    label: "Community Members",
    description: "Fashion enthusiasts trust us",
  },
  {
    icon: Camera,
    value: "10,000+",
    label: "Style Photos",
    description: "Shared by our customers",
  },
  {
    icon: Heart,
    value: "95%",
    label: "Satisfaction Rate",
    description: "Happy customers recommend us",
  },
  {
    icon: Star,
    value: "4.9/5",
    label: "Average Rating",
    description: "Based on customer reviews",
  },
]

export function CommunityStats() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                  <stat.icon className="h-8 w-8" />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="font-semibold mb-1">{stat.label}</div>
                <div className="text-sm text-muted-foreground">{stat.description}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
