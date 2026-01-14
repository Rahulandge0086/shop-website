import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const measurements = [
  {
    title: "Chest",
    description: "Measure around the fullest part of your chest, keeping the tape horizontal.",
    tip: "Keep the tape snug but not tight, and breathe normally.",
  },
  {
    title: "Waist",
    description: "Measure around your natural waistline, which is typically the narrowest part of your torso.",
    tip: "Don't suck in your stomach - measure at your natural waist.",
  },
  {
    title: "Length",
    description: "Measure from the highest point of your shoulder down to where you want the garment to end.",
    tip: "For kurtas, this is typically mid-thigh or knee length.",
  },
  {
    title: "Shoulder",
    description: "Measure from one shoulder point to the other across your back.",
    tip: "Have someone help you with this measurement for accuracy.",
  },
]

export function MeasurementGuide() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">How to Measure</h2>
            <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
              Follow these simple steps to get accurate measurements for the perfect fit.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              {measurements.map((measurement, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <Badge className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm">
                        {index + 1}
                      </Badge>
                      <div>
                        <h3 className="text-lg font-semibold mb-2">{measurement.title}</h3>
                        <p className="text-muted-foreground mb-2">{measurement.description}</p>
                        <p className="text-sm text-primary font-medium">💡 {measurement.tip}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="flex items-center justify-center">
              <img
                src="/measurement-guide-illustration.jpg"
                alt="How to measure for traditional wear"
                className="w-full max-w-md h-auto rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
