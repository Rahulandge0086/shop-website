import { Badge } from "@/components/ui/badge"
import { Calendar, Clock } from "lucide-react"

const timeline = [
  {
    id: 1,
    festival: "Karva Chauth",
    date: "Nov 1, 2024",
    status: "upcoming",
    description: "Elegant traditional wear for the special day",
  },
  {
    id: 2,
    festival: "Diwali",
    date: "Nov 12, 2024",
    status: "upcoming",
    description: "Premium festive collection with exclusive designs",
  },
  {
    id: 3,
    festival: "Bhai Dooj",
    date: "Nov 15, 2024",
    status: "upcoming",
    description: "Comfortable yet stylish outfits for family celebrations",
  },
  {
    id: 4,
    festival: "Christmas",
    date: "Dec 25, 2024",
    status: "upcoming",
    description: "Fusion wear perfect for Christmas parties",
  },
  {
    id: 5,
    festival: "New Year",
    date: "Jan 1, 2025",
    status: "upcoming",
    description: "Party-ready outfits to welcome the new year",
  },
]

export function CampaignTimeline() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">Festival Calendar</h2>
          <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
            Plan ahead for all upcoming festivals and celebrations with our curated collections.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border" />

            <div className="space-y-8">
              {timeline.map((event, index) => (
                <div key={event.id} className="relative flex items-start gap-6">
                  {/* Timeline dot */}
                  <div className="flex-shrink-0 w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white font-bold relative z-10">
                    <Calendar className="h-6 w-6" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 bg-card rounded-lg p-6 shadow-sm border">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-bold">{event.festival}</h3>
                      <Badge variant="outline" className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {event.date}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground">{event.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
