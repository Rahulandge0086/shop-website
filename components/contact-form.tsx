import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Send } from "lucide-react"

export function ContactForm() {
  return (
    <div className="bg-background p-8 lg:p-12">
      <Card className="border-0 shadow-none">
        <CardHeader>
          <CardTitle className="text-2xl">Send us a Message</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">First Name</label>
              <Input placeholder="Enter your first name" />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Last Name</label>
              <Input placeholder="Enter your last name" />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Email</label>
            <Input type="email" placeholder="Enter your email" />
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Phone Number</label>
            <Input type="tel" placeholder="Enter your phone number" />
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Subject</label>
            <Input placeholder="What is this regarding?" />
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Message</label>
            <Textarea placeholder="Tell us more about your inquiry..." className="min-h-32" />
          </div>

          <Button className="w-full" size="lg">
            <Send className="h-4 w-4 mr-2" />
            Send Message
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
