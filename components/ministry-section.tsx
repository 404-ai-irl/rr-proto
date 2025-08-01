import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Calendar, Users, Heart } from "lucide-react"

export function MinistrySection() {
  const events = [
    {
      title: "STREET MINISTRY OUTREACH",
      date: "Every Saturday",
      location: "Downtown Dallas, Texas",
      description:
        "Join us as we take the Gospel to the streets, sharing love through action and authentic relationships.",
      icon: Heart,
    },
    {
      title: "FITNESS & FAITH BOOTCAMP",
      date: "Wednesdays 6PM",
      location: "Community Center",
      description: "High-intensity workouts combined with biblical encouragement. Iron sharpens iron.",
      icon: Users,
    },
    {
      title: "YOUTH MENTORSHIP",
      date: "Ongoing",
      location: "Various Locations",
      description: "Investing in the next generation through sports, fitness, and discipleship programs.",
      icon: MapPin,
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-black to-gray-900 relative">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-600/20 via-transparent to-transparent"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge className="bg-amber-600/20 text-amber-400 border-amber-600/50 mb-6 px-6 py-2 text-sm font-bold tracking-wider">
            THE MINISTRY
          </Badge>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">
            MORE THAN <span className="text-amber-400">MERCHANDISE</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed mb-8">
            Righteous Repetitions started as a grassroots ministry movement. Every purchase supports real ministry work
            happening in communities across the nation. We&apos;re not just selling products - we&apos;re funding purpose.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-3xl md:text-4xl font-black text-amber-400 mb-6 tracking-tight">GRASSROOTS MINISTRY</h3>
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              We started in the streets, sharing the Gospel one conversation at a time. Today, we&apos;re still there - but
              now we&apos;re equipped with resources to make an even bigger impact.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed mb-8">
              Every shirt sold feeds a family. Every pair of shoes provides school supplies. Every hoodie funds a youth
              program. This is ministry in action.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-gradient-to-r from-amber-600 to-yellow-500 hover:from-amber-700 hover:to-yellow-600 text-black font-bold px-8 py-3 tracking-wider">
                SUPPORT THE MISSION
              </Button>
              <Button
                variant="outline"
                className="border-amber-600 text-amber-400 hover:bg-amber-600 hover:text-black font-bold px-8 py-3 tracking-wider bg-transparent"
              >
                VOLUNTEER WITH US
              </Button>
            </div>
          </div>

          <div className="space-y-6">
            {events.map((event, index) => (
              <Card
                key={index}
                className="bg-gray-900/50 border-amber-600/30 hover:border-amber-600/60 transition-all duration-300"
              >
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-gradient-to-br from-amber-600 to-yellow-500 p-3 rounded-lg">
                      <event.icon className="h-6 w-6 text-black" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-black text-amber-400 text-lg mb-2 tracking-wider">{event.title}</h4>
                      <div className="flex items-center space-x-4 mb-3 text-sm text-gray-400">
                        <span className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {event.date}
                        </span>
                        <span className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {event.location}
                        </span>
                      </div>
                      <p className="text-gray-300 leading-relaxed">{event.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="text-center">
          <div className="bg-gradient-to-r from-amber-600/20 to-yellow-500/20 border border-amber-600/30 rounded-lg p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-black text-white mb-4">
              &ldquo;We&apos;re not building a brand - we&apos;re building the Kingdom.&rdquo;
            </h3>
            <p className="text-amber-400 font-bold text-lg tracking-wider mb-6">- FOUNDER&apos;S HEART</p>
            <Button className="bg-gradient-to-r from-amber-600 to-yellow-500 hover:from-amber-700 hover:to-yellow-600 text-black font-bold px-8 py-3 tracking-wider">
              JOIN THE MOVEMENT
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
