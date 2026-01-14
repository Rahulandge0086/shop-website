import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star, Quote } from "lucide-react"

const stories = [
  {
    id: 1,
    name: "Rajesh Kumar",
    location: "Mumbai",
    rating: 5,
    story:
      "Morya Selection transformed my wardrobe completely. The quality and fit of their kurtas are exceptional. I've received so many compliments!",
    image: "/happy-indian-man-in-traditional-kurta.jpg",
    avatar: "/indian-man-profile.png",
  },
  {
    id: 2,
    name: "Amit Sharma",
    location: "Delhi",
    rating: 5,
    story:
      "Perfect for family functions! The fabric quality is amazing and the designs are so elegant. My whole family shops here now.",
    image: "/indian-family-in-traditional-wear.jpg",
    avatar: "/indian-man-smiling.png",
  },
  {
    id: 3,
    name: "Vikram Singh",
    location: "Jaipur",
    rating: 5,
    story:
      "The Book Now feature is so convenient! I can try everything at home and only keep what fits perfectly. Excellent service!",
    image: "/man-trying-on-traditional-indian-shirt.jpg",
    avatar: "/young-indian-man.png",
  },
]

export function CustomerStories() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">Customer Stories</h2>
          <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
            Real experiences from our community members who found their perfect style with Morya Selection.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stories.map((story) => (
            <Card key={story.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-square overflow-hidden">
                <img
                  src={story.image || "/placeholder.svg"}
                  alt={`${story.name}'s style`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="px-6">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={story.avatar || "/placeholder.svg"} alt={story.name} />
                    <AvatarFallback>
                      {story.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">{story.name}</h3>
                    <p className="text-sm text-muted-foreground">{story.location}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: story.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <div className="relative">
                  <Quote className="h-4 w-4 text-muted-foreground mb-2" />
                  <p className="text-sm text-muted-foreground italic">{story.story}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
