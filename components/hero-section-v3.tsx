import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Cross, Crown, Dumbbell } from "lucide-react"

export function HeroSectionV3() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 overflow-hidden">
      {/* Hero background image - properly sized */}
      <div
        className="absolute inset-0 bg-contain bg-center bg-no-repeat opacity-80"
        style={{
          backgroundImage: `url('/images/original-hero-banner.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-blue-900/40 to-slate-900/80"></div>
      </div>

      {/* Subtle pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23fbbf24' fillOpacity='0.4'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      ></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 flex flex-col items-center justify-center min-h-screen text-center">
        {/* Faith iconography */}
        <div className="flex items-center justify-center space-x-8 mb-8 opacity-60">
          <Cross className="h-8 w-8 text-amber-400" />
          <Crown className="h-10 w-10 text-amber-400" />
          <Dumbbell className="h-8 w-8 text-amber-400" />
        </div>

        {/* Badges */}
        <div className="flex flex-wrap gap-4 mb-8">
          <Badge className="bg-blue-900/30 text-amber-400 border-amber-400/50 px-6 py-2 text-sm font-bold tracking-widest backdrop-blur-sm">
            SANCTIFIED
          </Badge>
          <Badge className="bg-blue-900/30 text-amber-400 border-amber-400/50 px-6 py-2 text-sm font-bold tracking-widest backdrop-blur-sm">
            & DRIPPED
          </Badge>
        </div>

        {/* Main Title - Strong, confident typography */}
        <div className="mb-8">
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white mb-4 tracking-tight leading-none drop-shadow-2xl">
            THE
          </h1>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 mb-4 tracking-tight leading-none drop-shadow-2xl">
            RIGHTEOUS
          </h1>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white tracking-tight leading-none drop-shadow-2xl">
            RACK
          </h1>
        </div>

        {/* Tagline */}
        <div className="mb-8">
          <p className="text-2xl md:text-3xl font-bold text-white tracking-wider mb-2 drop-shadow-lg">
            WHERE KINGDOM FITS
          </p>
          <p className="text-2xl md:text-3xl font-bold text-amber-400 tracking-wider drop-shadow-lg">MEET HOLY DRIP</p>
        </div>

        {/* Description */}
        <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto mb-12 leading-relaxed drop-shadow-lg">
          THE OFFICIAL RIGHTEOUS REPETITIONS ONLINE STORE
          <br />
          <span className="text-amber-400 font-bold">Faith • Fitness • Fashion</span>
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 mb-16">
          <Button
            size="lg"
            className="bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-slate-900 font-black px-10 py-4 text-lg tracking-wider shadow-xl shadow-amber-500/25 border-2 border-amber-400"
          >
            SHOP THE MOVEMENT
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-white text-white hover:bg-white hover:text-slate-900 font-black px-10 py-4 text-lg tracking-wider bg-transparent backdrop-blur-sm"
          >
            JOIN THE MINISTRY
          </Button>
        </div>

        {/* Bottom tagline */}
        <div className="text-center">
          <p className="text-xl md:text-2xl font-black text-white mb-2 drop-shadow-lg">The Movement Starts Here!</p>
          <p className="text-lg text-amber-400 font-bold tracking-wider drop-shadow-lg">
            RIGHTEOUS REPETITIONS | FAITH AND FITNESS
          </p>
        </div>
      </div>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-transparent via-amber-500 to-transparent"></div>
    </section>
  )
}
