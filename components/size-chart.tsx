import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const sizeData = [
  { size: "S", chest: "36-38", waist: "30-32", length: "27-28", shoulder: "16-17" },
  { size: "M", chest: "38-40", waist: "32-34", length: "28-29", shoulder: "17-18" },
  { size: "L", chest: "40-42", waist: "34-36", length: "29-30", shoulder: "18-19" },
  { size: "XL", chest: "42-44", waist: "36-38", length: "30-31", shoulder: "19-20" },
  { size: "XXL", chest: "44-46", waist: "38-40", length: "31-32", shoulder: "20-21" },
  { size: "XXXL", chest: "46-48", waist: "40-42", length: "32-33", shoulder: "21-22" },
]

export function SizeChart() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">Size Chart</h2>
            <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
              All measurements are in inches. For the best fit, we recommend measuring yourself and comparing with our
              size chart.
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                Men's Traditional Wear Size Chart
                <Badge variant="secondary">Inches</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-semibold">Size</th>
                      <th className="text-left py-3 px-4 font-semibold">Chest</th>
                      <th className="text-left py-3 px-4 font-semibold">Waist</th>
                      <th className="text-left py-3 px-4 font-semibold">Length</th>
                      <th className="text-left py-3 px-4 font-semibold">Shoulder</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sizeData.map((row, index) => (
                      <tr key={index} className="border-b hover:bg-muted/50">
                        <td className="py-3 px-4">
                          <Badge variant="outline" className="font-semibold">
                            {row.size}
                          </Badge>
                        </td>
                        <td className="py-3 px-4">{row.chest}</td>
                        <td className="py-3 px-4">{row.waist}</td>
                        <td className="py-3 px-4">{row.length}</td>
                        <td className="py-3 px-4">{row.shoulder}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
