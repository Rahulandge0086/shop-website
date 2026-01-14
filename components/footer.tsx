import Link from "next/link"
import { MessageCircle, MapPin, Phone, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FaInstagram,FaFacebook,FaWhatsapp,FaTwitter } from "react-icons/fa";

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Morya Selection</h3>
            <p className="text-sm text-muted-foreground">
              Your trusted destination for men's and family fashion. Quality clothing for every occasion.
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
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold">Quick Links</h4>
            <div className="space-y-2 text-sm">
              <Link href="/about" className="block text-muted-foreground hover:text-foreground">
                About Us
              </Link>
              <Link href="/contact" className="block text-muted-foreground hover:text-foreground">
                Contact
              </Link>
              <Link href="/community" className="block text-muted-foreground hover:text-foreground">
                Join Community
              </Link>
              <Link href="/size-guide" className="block text-muted-foreground hover:text-foreground">
                Size Guide
              </Link>
            </div>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h4 className="font-semibold">Categories</h4>
            <div className="space-y-2 text-sm">
              <Link href="/casual" className="block text-muted-foreground hover:text-foreground">
                Casual Wear
              </Link>
              <Link href="/formal" className="block text-muted-foreground hover:text-foreground">
                Formal Wear
              </Link>
              <Link href="/traditional" className="block text-muted-foreground hover:text-foreground">
                Traditional Wear
              </Link>
              <Link href="/kids" className="block text-muted-foreground hover:text-foreground">
                Kids Collection
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold">Contact Us</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>Fashion Street, Mumbai</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>hello@moryaselection.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Morya Selection. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
