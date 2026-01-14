import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const team = [
  {
    name: "Rajesh Morya",
    role: "Founder & CEO",
    image: "/team-rajesh-morya.jpg",
    description: "Visionary leader with 15+ years in fashion retail",
  },
  {
    name: "Priya Sharma",
    role: "Head of Design",
    image: "/team-priya-sharma.jpg",
    description: "Creative director ensuring authentic traditional designs",
  },
  {
    name: "Amit Kumar",
    role: "Operations Manager",
    image: "/team-amit-kumar.jpg",
    description: "Ensuring smooth operations and customer satisfaction",
  },
  {
    name: "Neha Patel",
    role: "Customer Experience",
    image: "/team-neha-patel.jpg",
    description: "Dedicated to providing exceptional customer service",
  },
]

export function TeamSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">Meet Our Team</h2>
          <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
            The passionate individuals behind Morya Selection who make it all possible.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <Avatar className="w-24 h-24 mx-auto mb-4">
                  <AvatarImage src={member.image || "/placeholder.svg"} alt={member.name} />
                  <AvatarFallback className="text-lg">
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                <p className="text-primary font-medium mb-3">{member.role}</p>
                <p className="text-sm text-muted-foreground">{member.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
