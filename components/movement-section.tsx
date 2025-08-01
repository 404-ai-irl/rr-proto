import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Crown, Flame, Users, Heart } from "lucide-react"

export function MovementSection() {
  const pillars = [
    {
      icon: Crown,
      title: "KINGDOM FIRST",
      description:
        "Every rep, every step, every breath - we do it all for His glory. Our fitness journey is worship in motion.",
    },
    {
      icon: Flame,
      title: "HOLY FIRE",
      description:
        "Igniting passion for Christ through fitness. We're not just building bodies, we're building disciples.",
    },
    {
      icon: Users,
      title: "COMMUNITY",
      description: "Iron sharpens iron. We lift each other up in faith, fitness, and life. No one walks alone.",
    },
    {
      icon: Heart,
      title: "AUTHENTIC LOVE",
      description: "Real ministry happens in real relationships. We meet people where they are with genuine love.",
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-black to-gray-900 relative">
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23d97706' fillOpacity='0.1'%3E%3Cpath d='M20 20c0-11.046-8.954-20-20-20v40c11.046 0 20-8.954 20-20z'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      ></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge className="bg-amber-600/20 text-amber-400 border-amber-600/50 mb-6 px-6 py-2 text-sm font-bold tracking-wider">
            THE MOVEMENT
          </Badge>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">
            BUILT ON <span className="text-amber-400">FOUR PILLARS</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            This isn&apos;t just about clothes or workouts. This is about a lifestyle transformation rooted in faith, powered
            by community, and expressed through authentic living.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar, index) => (
            <Card
              key={index}
              className="bg-gray-900/50 border-amber-600/30 hover:border-amber-600/60 transition-all duration-300 group"
            >
              <CardContent className="p-8 text-center">
                <div className="bg-gradient-to-br from-amber-600 to-yellow-500 p-4 rounded-full w-16 h-16 mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <pillar.icon className="h-8 w-8 text-black" />
                </div>
                <h3 className="font-black text-amber-400 text-lg mb-4 tracking-wider">{pillar.title}</h3>
                <p className="text-gray-300 leading-relaxed">{pillar.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-amber-600/20 to-yellow-500/20 border border-amber-600/30 rounded-lg p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-black text-white mb-4">
              &ldquo;We&apos;re not just selling clothes - we&apos;re building a movement.&rdquo;
            </h3>
            <p className="text-amber-400 font-bold text-lg tracking-wider">- THE RR TEAM</p>
          </div>
        </div>
      </div>
    </section>
  )
}
