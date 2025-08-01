import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, Dumbbell, Users } from "lucide-react"

export function AboutSection() {
  const values = [
    {
      icon: Heart,
      title: "Faith First",
      description: "Every design is inspired by our commitment to faith and spreading God's love through fashion.",
    },
    {
      icon: Dumbbell,
      title: "Fitness Focus",
      description: "High-quality athletic wear designed for believers who want to honor God with their bodies.",
    },
    {
      icon: Users,
      title: "Community",
      description:
        "Building a community of faith-driven individuals who support each other's spiritual and physical journey.",
    },
  ]

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge variant="secondary" className="mb-4 bg-amber-100 text-amber-800">
              Our Mission
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">The Movement Starts Here!</h2>
            <p className="text-lg text-gray-600 mb-8">
              Righteous Repetitions is more than just a clothing brand - we&apos;re a movement. We believe that faith and
              fitness go hand in hand, and our mission is to create premium apparel that allows you to express your
              beliefs while pursuing your fitness goals.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              From our signature &ldquo;Holy Drip&rdquo; collection to our performance athletic wear, every piece is designed with
              purpose, quality, and faith at the forefront.
            </p>
          </div>

          <div className="grid gap-6">
            {values.map((value, index) => (
              <Card key={index} className="border-l-4 border-l-amber-600">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-amber-100 p-3 rounded-lg">
                      <value.icon className="h-6 w-6 text-amber-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">{value.title}</h3>
                      <p className="text-gray-600">{value.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
