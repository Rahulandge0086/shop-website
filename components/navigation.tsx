"use client"

import { useState } from "react"
import Link from "next/link"
import { Popover, PopoverTrigger, PopoverContent } from "@radix-ui/react-popover"
import { Search, Menu, X, ShoppingBag, User, Heart, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
// import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const categories = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Community", href: "/community" },
  { name: "Campaigns", href: "/campaigns" },
  { name: "Contact", href: "/contact" },
  { name: "Festive Specials", href: "/products?category=festive" },
]

const moreLinks = [
  { name: "Casual Wear", href: "/products?category=casual" },
  { name: "Formal Wear", href: "/products?category=formal" },
  { name: "Traditional Wear", href: "/products?category=traditional" },
  { name: "Kids Collection", href: "/products?category=kids" },
  { name: "Size Guide", href: "/size-guide" },
]

export function Navigation() {
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  return (
    <header className="fixed top-0 z-50 w-screen border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="flex items-center">
              <img src="/images/morya-logo-1.png" alt="Morya Selection Logo" className="h-15 w-15 sm:h-20 sm:w-20" />
              <div className="hidden sm:block lg:text-2xl font-bold text-foreground">Morya Selection</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            {categories.map((category) => (
              <Link
                key={category.name}
                href={category.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {category.name}
              </Link>
            ))}

            {/* Dropdown Menu */}
            <Popover>
              <PopoverTrigger asChild>
                <button className="flex items-center text-sm font-medium text-muted-foreground hover:text-foreground">
                  Shop <ChevronDown className="h-4 w-4 ml-1" />
                </button>
              </PopoverTrigger>
              <PopoverContent className="mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg">
                {moreLinks.map((link) => (
                  <Link key={link.name} href={link.href} className="block px-4 py-2 hover:bg-gray-100">
                    {link.name}
                  </Link>
                ))}
              </PopoverContent>
            </Popover>
          </nav>

          {/* Search and Actions */}
          <div className="flex items-center space-x-4">
            {/* Search */}
            <div className="hidden md:flex items-center">
              {isSearchOpen ? (
                <div className="flex items-center space-x-2">
                  <Input placeholder="Search for clothes..." className="w-64" autoFocus />
                  <Button variant="ghost" size="sm" onClick={() => setIsSearchOpen(false)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <Button variant="ghost" size="sm" onClick={() => setIsSearchOpen(true)}>
                  <Search className="h-4 w-4" />
                </Button>
              )}
            </div>

            {/* Action Buttons */}
            <Button variant="ghost" size="sm">
              <Heart className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <User className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <ShoppingBag className="h-4 w-4" />
            </Button>

            {/* Mobile Menu */}
            <div>
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="sm" className="lg:hidden">
                    <Menu className="h-4 w-4" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-80 py-6 pl-6">
                  <div className="flex flex-col space-y-4 mt-8 overflow-auto">
                    <div className="flex items-center space-x-2 mb-6 p-6">
                      <Input placeholder="Search for clothes..." />
                      <Button size="sm">
                        <Search className="h-4 w-4" />
                      </Button>
                    </div>
                    {categories.map((category) => (
                      <Link
                        key={category.name}
                        href={category.href}
                        className="text-lg font-medium text-foreground hover:text-primary transition-colors py-2"
                      >
                        {category.name}
                      </Link>
                    ))}

                    <div className="border-t pt-4 mt-4">
                      {moreLinks.map((link) => (
                        <Link
                          key={link.name}
                          href={link.href}
                          className="text-lg font-medium text-foreground hover:text-primary transition-colors py-2 block"
                        >
                          {link.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>

          </div>
        </div>
      </div>
    </header>
  )
}
