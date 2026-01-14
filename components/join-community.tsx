import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { FaInstagram,FaFacebook,FaWhatsapp,FaTwitter } from "react-icons/fa";

export function JoinCommunity() {
  return (
    <section className="py-20 bg-primary/5">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">Join Our Community</h2>
            <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
              Stay connected with the latest trends, styling tips, and exclusive offers from Morya Selection.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Newsletter Signup */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">Get Style Updates</h3>
                <p className="text-muted-foreground mb-6">
                  Subscribe to our newsletter for styling tips, new arrivals, and exclusive offers.
                </p>
                <div className="flex gap-2">
                  <Input placeholder="Enter your email" className="flex-1" />
                  <Button>Subscribe</Button>
                </div>
              </CardContent>
            </Card>

            {/* Social Media */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">Follow Us</h3>
                <p className="text-muted-foreground mb-6">
                  Connect with us on social media for daily style inspiration and community updates.
                </p>
                <div className="flex gap-3">
                  <Button variant="outline" size="icon">
                    <FaInstagram className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <FaFacebook className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <FaTwitter className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <FaWhatsapp className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
