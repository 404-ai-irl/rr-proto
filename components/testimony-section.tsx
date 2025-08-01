import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Quote } from "lucide-react"

export function TestimonySection() {
  const testimonies = [
    {
      name: "Marcus J.",
      location: "Dallas, Texas",
      testimony:
        "RR changed my whole perspective on fitness. Now every workout is worship, every rep is for His glory. This gear reminds me who I'm really working for.",
      product: "Kingdom Fit Collection",
    },
    {
      name: "Sarah M.",
      location: "Houston, TX",
      testimony:
        "I've never felt more confident wearing my faith. The quality is incredible and the message is powerful. People ask me about my shirt everywhere I go.",
      product: "Faith Over Fear Tee",
    },
    {
      name: "David L.",
      location: "Phoenix, AZ",
      testimony:
        "This isn't just clothing - it's armor. When I put on my RR gear, I'm reminded that I'm part of something bigger. The movement is real.",
      product: "Righteous Kicks",
    },
  ]

  return (
    <section className="py-20 bg-black relative">
      <div className="absolute inset-0 bg-gradient-to-r from-amber-900/10 via-transparent to-amber-900/10"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge className="bg-amber-600/20 text-amber-400 border-amber-600/50 mb-6 px-6 py-2 text-sm font-bold tracking-wider">
            TESTIMONIES
          </Badge>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">
            LIVES <span className="text-amber-400">TRANSFORMED</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Real stories from real people living out their faith through fitness and fashion.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonies.map((testimony, index) => (
            <Card
              key={index}
              className="bg-gray-900/50 border-amber-600/30 hover:border-amber-600/60 transition-all duration-300"
            >
              <CardContent className="p-8">
                <Quote className="h-8 w-8 text-amber-400 mb-4" />
                <p className="text-gray-300 leading-relaxed mb-6 italic">&ldquo;{testimony.testimony}&rdquo;</p>
                <div className="border-t border-amber-600/30 pt-4">
                  <p className="font-bold text-amber-400 text-lg">{testimony.name}</p>
                  <p className="text-gray-400 text-sm mb-2">{testimony.location}</p>
                  <Badge variant="outline" className="border-amber-600/50 text-amber-400 text-xs">
                    {testimony.product}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
