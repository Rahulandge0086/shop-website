import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

const contactDetails = [
  {
    icon: MapPin,
    title: "Visit Our Store",
    details: ["123 Fashion Street", "Mumbai, Maharashtra 400001", "India"],
  },
  {
    icon: Phone,
    title: "Call Us",
    details: ["+91 98765 43210", "+91 87654 32109", "Mon-Sat: 10 AM - 8 PM"],
  },
  {
    icon: Mail,
    title: "Email Us",
    details: ["info@moryaselection.com", "support@moryaselection.com", "We reply within 24 hours"],
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: ["Monday - Saturday: 10 AM - 8 PM", "Sunday: 11 AM - 6 PM", "Closed on public holidays"],
  },
]

export function ContactInfo() {
  return (
    <div className="bg-muted/30 p-8 lg:p-12">
      <div className="space-y-8">
        <div>
          <h2 className="text-2xl font-bold mb-4">Get in Touch</h2>
          <p className="text-muted-foreground">
            We're here to help you find the perfect outfit for any occasion. Visit our store or reach out to us through
            any of the following channels.
          </p>
        </div>

        <div className="space-y-6">
          {contactDetails.map((item, index) => (
            <Card key={index} className="border-0 shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">{item.title}</h3>
                    <div className="space-y-1">
                      {item.details.map((detail, idx) => (
                        <p key={idx} className="text-sm text-muted-foreground">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
