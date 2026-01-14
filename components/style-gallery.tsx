import { Button } from "@/components/ui/button"
import { Heart, Share2, MessageCircle } from "lucide-react"

const galleryItems = [
  {
    id: 1,
    image: "/man-in-elegant-kurta-for-wedding.jpg",
    likes: 234,
    comments: 12,
    user: "Arjun M.",
    caption: "Perfect for my cousin's wedding! 🎉",
  },
  {
    id: 2,
    image: "/casual-indian-shirt-styling.jpg",
    likes: 189,
    comments: 8,
    user: "Rohit K.",
    caption: "Casual Friday vibes with Morya Selection",
  },
  {
    id: 3,
    image: "/festive-indian-wear-for-men.jpg",
    likes: 312,
    comments: 15,
    user: "Karan S.",
    caption: "Diwali ready! ✨",
  },
  {
    id: 4,
    image: "/formal-indian-attire.jpg",
    likes: 156,
    comments: 6,
    user: "Deepak R.",
    caption: "Office party look sorted",
  },
  {
    id: 5,
    image: "/traditional-indian-family-wear.jpg",
    likes: 278,
    comments: 18,
    user: "Suresh P.",
    caption: "Family function ready with the whole squad!",
  },
  {
    id: 6,
    image: "/modern-indian-fusion-wear.jpg",
    likes: 203,
    comments: 9,
    user: "Nikhil T.",
    caption: "Fusion fashion at its best",
  },
]

export function StyleGallery() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">Style Gallery</h2>
          <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
            Get inspired by how our community styles their Morya Selection pieces for every occasion.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-lg bg-white shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={`Style by ${item.user}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-sm">{item.user}</span>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Heart className="h-4 w-4" />
                      {item.likes}
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageCircle className="h-4 w-4" />
                      {item.comments}
                    </div>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{item.caption}</p>
              </div>

              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" variant="outline">
            View More Styles
          </Button>
        </div>
      </div>
    </section>
  )
}
