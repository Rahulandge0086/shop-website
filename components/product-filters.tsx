"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { X } from "lucide-react"

const categories = [
  { id: "casual", name: "Casual Wear", count: 45 },
  { id: "formal", name: "Formal Wear", count: 32 },
  { id: "traditional", name: "Traditional Wear", count: 28 },
  { id: "kids", name: "Kids Collection", count: 19 },
  { id: "festive", name: "Festive Specials", count: 23 },
]

const sizes = ["XS", "S", "M", "L", "XL", "XXL", "3XL"]
const colors = [
  { name: "White", value: "#FFFFFF" },
  { name: "Black", value: "#000000" },
  { name: "Navy", value: "#1E3A8A" },
  { name: "Maroon", value: "#7C2D12" },
  { name: "Green", value: "#15803D" },
  { name: "Cream", value: "#FEF3C7" },
]

export function ProductFilters() {
  const [priceRange, setPriceRange] = useState([500, 10000])
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedSizes, setSelectedSizes] = useState<string[]>([])
  const [selectedColors, setSelectedColors] = useState<string[]>([])

  const clearAllFilters = () => {
    setPriceRange([500, 10000])
    setSelectedCategories([])
    setSelectedSizes([])
    setSelectedColors([])
  }

  const activeFiltersCount = selectedCategories.length + selectedSizes.length + selectedColors.length

  return (
    <div className="space-y-6">
      {/* Active Filters */}
      {/* {activeFiltersCount > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm">Active Filters</CardTitle>
              <Button variant="ghost" size="sm" onClick={clearAllFilters}>
                Clear All
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex flex-wrap gap-2">
              {selectedCategories.map((category) => (
                <Badge key={category} variant="secondary" className="text-xs">
                  {categories.find((c) => c.id === category)?.name}
                  <X className="h-3 w-3 ml-1 cursor-pointer" />
                </Badge>
              ))}
              {selectedSizes.map((size) => (
                <Badge key={size} variant="secondary" className="text-xs">
                  Size {size}
                  <X className="h-3 w-3 ml-1 cursor-pointer" />
                </Badge>
              ))}
              {selectedColors.map((color) => (
                <Badge key={color} variant="secondary" className="text-xs">
                  {color}
                  <X className="h-3 w-3 ml-1 cursor-pointer" />
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )} */}

      {/* Price Range */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Price Range</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 ">
            <Slider
              value={priceRange}
              onValueChange={setPriceRange}
              max={15000}
              min={100}
              step={100}
              className="w-full"
            />
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>₹{priceRange[0]}</span>
              <span>₹{priceRange[1]}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Categories */}
      {/* <Card>
        <CardHeader>
          <CardTitle className="text-sm">Categories</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {categories.map((category) => (
              <div key={category.id} className="flex items-center space-x-2">
                <Checkbox
                  className="bg-gray-300"
                  id={category.id}
                  checked={selectedCategories.includes(category.id)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setSelectedCategories([...selectedCategories, category.id])
                    } else {
                      setSelectedCategories(selectedCategories.filter((id) => id !== category.id))
                    }
                  }}
                />
                <label htmlFor={category.id} className="text-sm flex-1 cursor-pointer">
                  {category.name}
                </label>
                <span className="text-xs text-muted-foreground">({category.count})</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card> */}

      {/* Sizes */}
      {/* <Card>
        <CardHeader>
          <CardTitle className="text-sm">Sizes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-2">
            {sizes.map((size) => (
              <Button
                key={size}
                variant={selectedSizes.includes(size) ? "default" : "outline"}
                size="sm"
                className="h-8 text-xs"
                onClick={() => {
                  if (selectedSizes.includes(size)) {
                    setSelectedSizes(selectedSizes.filter((s) => s !== size))
                  } else {
                    setSelectedSizes([...selectedSizes, size])
                  }
                }}
              >
                {size}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card> */}

      {/* Colors */}
      {/* <Card>
        <CardHeader>
          <CardTitle className="text-sm">Colors</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-3">
            {colors.map((color) => (
              <button
                key={color.name}
                className={`w-8 h-8 rounded-full border-2 ${
                  selectedColors.includes(color.name) ? "border-primary ring-2 ring-primary/20" : "border-gray-300"
                }`}
                style={{ backgroundColor: color.value }}
                onClick={() => {
                  if (selectedColors.includes(color.name)) {
                    setSelectedColors(selectedColors.filter((c) => c !== color.name))
                  } else {
                    setSelectedColors([...selectedColors, color.name])
                  }
                }}
                title={color.name}
              />
            ))}
          </div>
        </CardContent>
      </Card> */}
    </div>
  )
}
