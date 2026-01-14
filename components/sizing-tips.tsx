import { Card, CardContent } from "@/components/ui/card"
import { AlertCircle, CheckCircle, XCircle } from "lucide-react"

const tips = [
  {
    icon: CheckCircle,
    type: "success",
    title: "Do",
    items: [
      "Measure over light clothing or undergarments",
      "Use a flexible measuring tape",
      "Have someone help you measure",
      "Stand straight and relax your arms",
      "Take measurements in the morning when you're less bloated",
    ],
  },
  {
    icon: XCircle,
    type: "error",
    title: "Don't",
    items: [
      "Measure over thick clothing",
      "Pull the tape too tight or leave it too loose",
      "Measure when you're bloated or after a large meal",
      "Guess your measurements",
      "Use an old or stretched measuring tape",
    ],
  },
]

export function SizingTips() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">Sizing Tips</h2>
            <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
              Follow these dos and don'ts to ensure you get the most accurate measurements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {tips.map((tip, index) => (
              <Card
                key={index}
                className={`border-l-4 ${tip.type === "success" ? "border-l-green-500" : "border-l-red-500"}`}
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <tip.icon className={`h-6 w-6 ${tip.type === "success" ? "text-green-500" : "text-red-500"}`} />
                    <h3 className="text-xl font-bold">{tip.title}</h3>
                  </div>
                  <ul className="space-y-2">
                    {tip.items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm">
                        <span
                          className={`w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 ${
                            tip.type === "success" ? "bg-green-500" : "bg-red-500"
                          }`}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="mt-8 bg-blue-50 border-blue-200">
            <CardContent className="p-6">
              <div className="flex items-start gap-3">
                <AlertCircle className="h-6 w-6 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-blue-900 mb-2">Still Unsure About Your Size?</h3>
                  <p className="text-blue-800 text-sm mb-3">
                    Don't worry! Our "Book Now" service allows you to try items at home before purchasing. You can book
                    multiple sizes and keep only what fits perfectly.
                  </p>
                  <p className="text-blue-800 text-sm">
                    You can also contact our customer service team for personalized sizing assistance.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
