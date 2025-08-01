import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Footer() {
  const footerLinks = {
    "THE STORE": ["All Products", "New Drops", "Sale Items", "Gift Cards"],
    "THE MOVEMENT": ["Our Story", "Ministry Work", "Events", "Volunteer"],
    SUPPORT: ["Contact Us", "Size Guide", "Shipping", "Returns"],
    CONNECT: ["Newsletter", "Community", "Testimonies", "Prayer Requests"],
  }

  return (
    <footer className="bg-black border-t border-amber-600/30">
      {/* Newsletter Section */}
      <div className="bg-gradient-to-r from-amber-600/10 to-yellow-500/10 border-b border-amber-600/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h3 className="text-2xl md:text-3xl font-black text-white mb-4">
              STAY CONNECTED TO THE <span className="text-amber-400">MOVEMENT</span>
            </h3>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              Get exclusive drops, ministry updates, and faith-filled content delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-gray-900 border-amber-600/50 text-white placeholder:text-gray-400"
              />
              <Button className="bg-gradient-to-r from-amber-600 to-yellow-500 hover:from-amber-700 hover:to-yellow-600 text-black font-bold tracking-wider whitespace-nowrap">
                JOIN NOW
              </Button>
            </div>
            <p className="text-sm text-gray-400 mt-4">No spam, just righteous updates. Unsubscribe anytime.</p>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="text-3xl font-black mb-4">
              <span className="text-amber-400">RIGHTEOUS</span>
              <br />
              <span className="text-white">REPETITIONS</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md leading-relaxed">
              Where Kingdom fits meet Holy drip. A grassroots ministry movement using faith-inspired gear to fund real
              ministry work in communities nationwide.
            </p>

            {/* Contact Info */}
            <div className="space-y-2 mb-6">
              <div className="flex items-center text-gray-400">
                <Mail className="h-4 w-4 mr-2 text-amber-400" />
                <span className="text-sm">info@righteousrepetitions.com</span>
              </div>
              <div className="flex items-center text-gray-400">
                <Phone className="h-4 w-4 mr-2 text-amber-400" />
                <span className="text-sm">1-800-RR-FAITH</span>
              </div>
              <div className="flex items-center text-gray-400">
                <MapPin className="h-4 w-4 mr-2 text-amber-400" />
                <span className="text-sm">Dallas, Texas</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              <Facebook className="h-6 w-6 text-gray-400 hover:text-amber-400 cursor-pointer transition-colors" />
              <Instagram className="h-6 w-6 text-gray-400 hover:text-amber-400 cursor-pointer transition-colors" />
              <Twitter className="h-6 w-6 text-gray-400 hover:text-amber-400 cursor-pointer transition-colors" />
              <Youtube className="h-6 w-6 text-gray-400 hover:text-amber-400 cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-black text-amber-400 mb-4 tracking-wider">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-amber-600/30 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 Righteous Repetitions. All rights reserved. | Ministry-funded movement.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-amber-400 text-sm transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-400 text-sm transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-400 text-sm transition-colors">
                Ministry Impact
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
