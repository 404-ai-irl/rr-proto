import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export function HeroSectionV2() {
  return (
    <section className="relative min-h-screen bg-black overflow-hidden">
      {/* Use the actual hero banner as background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/images/original-hero-banner.jpg')`,
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Grunge texture overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23d97706' fillOpacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      ></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 flex flex-col items-center justify-center min-h-screen text-center">
        {/* Badges */}
        <div className="flex flex-wrap gap-4 mb-8">
          <Badge className="bg-amber-600/20 text-amber-400 border-amber-600/50 px-4 py-2 text-sm font-bold tracking-wider">
            SANCTIFIED
          </Badge>
          <Badge className="bg-amber-600/20 text-amber-400 border-amber-600/50 px-4 py-2 text-sm font-bold tracking-wider">
            & DRIPPED
          </Badge>
        </div>

        {/* Main Title - matching the dripping style from the original */}
        <div className="mb-8">
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-b from-red-500 via-amber-400 to-amber-600 mb-4 tracking-tight leading-none drop-shadow-2xl">
            THE
          </h1>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-b from-red-500 via-amber-400 to-amber-600 mb-4 tracking-tight leading-none drop-shadow-2xl">
            RIGHTEOUS
          </h1>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-b from-red-500 via-amber-400 to-amber-600 tracking-tight leading-none drop-shadow-2xl">
            RACK
          </h1>
        </div>

        {/* Tagline */}
        <div className="mb-8">
          <p className="text-2xl md:text-3xl font-bold text-gray-200 tracking-wider mb-2 drop-shadow-lg">
            WHERE KINGDOM FITS
          </p>
          <p className="text-2xl md:text-3xl font-bold text-gray-200 tracking-wider drop-shadow-lg">MEET HOLY DRIP</p>
        </div>

        {/* Description */}
        <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed drop-shadow-lg">
          THE OFFICIAL RIGHTEOUS REPETITIONS ONLINE STORE
          <br />
          <span className="text-amber-400 font-bold">Faith • Fitness • Fashion</span>
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 mb-16">
          <Button
            size="lg"
            className="bg-gradient-to-r from-amber-600 to-yellow-500 hover:from-amber-700 hover:to-yellow-600 text-black font-bold px-8 py-4 text-lg tracking-wider shadow-lg shadow-amber-600/25"
          >
            SHOP THE MOVEMENT
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-amber-600 text-amber-400 hover:bg-amber-600 hover:text-black font-bold px-8 py-4 text-lg tracking-wider bg-black/50 backdrop-blur-sm"
          >
            JOIN THE MINISTRY
          </Button>
        </div>

        {/* Bottom tagline */}
        <div className="text-center">
          <p className="text-xl md:text-2xl font-bold text-white mb-2 drop-shadow-lg">The Movement Starts Here!</p>
          <p className="text-lg text-amber-400 font-bold tracking-wider drop-shadow-lg">
            RIGHTEOUS REPETITIONS | FAITH AND FITNESS
          </p>
        </div>
      </div>

      {/* Bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-600 to-transparent"></div>
    </section>
  )
}
