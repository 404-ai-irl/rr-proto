import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star } from "lucide-react"
import Image from "next/image"

export function FeaturedProducts() {
  const products = [
    {
      id: 1,
      name: "FAITH OVER FEAR TEE",
      price: 29.99,
      originalPrice: 39.99,
      image: "/placeholder.svg?height=400&width=400&text=Faith+Over+Fear+Tee",
      rating: 4.8,
      reviews: 124,
      badge: "🔥 FIRE",
      description: "Bold statement piece for the fearless believer",
    },
    {
      id: 2,
      name: "RIGHTEOUS KICKS",
      price: 89.99,
      originalPrice: 119.99,
      image: "/placeholder.svg?height=400&width=400&text=Righteous+Kicks",
      rating: 4.9,
      reviews: 89,
      badge: "NEW DROP",
      description: "Step into your purpose with holy drip",
    },
    {
      id: 3,
      name: "KINGDOM FIT HOODIE",
      price: 54.99,
      originalPrice: 69.99,
      image: "/placeholder.svg?height=400&width=400&text=Kingdom+Fit+Hoodie",
      rating: 4.7,
      reviews: 156,
      badge: "BESTSELLER",
      description: "Comfort meets conviction in this premium hoodie",
    },
    {
      id: 4,
      name: "HOLY DRIP CAP",
      price: 24.99,
      originalPrice: 29.99,
      image: "/placeholder.svg?height=400&width=400&text=Holy+Drip+Cap",
      rating: 4.6,
      reviews: 78,
      badge: "LIMITED",
      description: "Crown yourself with righteousness",
    },
  ]

  return (
    <section className="py-20 bg-gray-900 relative">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-black"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge className="bg-amber-600/20 text-amber-400 border-amber-600/50 mb-6 px-6 py-2 text-sm font-bold tracking-wider">
            THE COLLECTION
          </Badge>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">
            SANCTIFIED <span className="text-amber-400">&</span> DRIPPED
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Premium faith-inspired gear for the modern believer. Every piece tells a story, every design has purpose.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <Card
              key={product.id}
              className="group bg-black/50 border-amber-600/30 hover:border-amber-600 transition-all duration-300 overflow-hidden"
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    width={400}
                    height={256}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <Badge className="absolute top-3 left-3 bg-gradient-to-r from-amber-600 to-yellow-500 text-black font-bold">
                    {product.badge}
                  </Badge>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                <div className="p-6">
                  <h3 className="font-black text-amber-400 text-lg mb-2 tracking-wider group-hover:text-yellow-300 transition-colors">
                    {product.name}
                  </h3>

                  <p className="text-gray-400 text-sm mb-3">{product.description}</p>

                  <div className="flex items-center mb-4">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(product.rating) ? "text-amber-400 fill-current" : "text-gray-600"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-400 ml-2">({product.reviews})</span>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-xl font-bold text-white">${product.price}</span>
                      <span className="text-sm text-gray-500 line-through">${product.originalPrice}</span>
                    </div>
                  </div>

                  <Button className="w-full bg-gradient-to-r from-amber-600 to-yellow-500 hover:from-amber-700 hover:to-yellow-600 text-black font-bold tracking-wider">
                    ADD TO CART
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-amber-600 text-amber-400 hover:bg-amber-600 hover:text-black font-bold px-12 py-4 text-lg tracking-wider bg-transparent"
          >
            SHOP ALL GEAR
          </Button>
        </div>
      </div>
    </section>
  )
}
