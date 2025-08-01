"use client"

import { useState } from "react"
import { Search, ShoppingCart, User, Menu, X, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

export function HeaderV3() {
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  const navItems = [
    { name: "Home", href: "/" },
    {
      name: "Shop",
      href: "/store",
      dropdown: [
        { name: "All Products", href: "/store" },
        { name: "Apparel", href: "/store/apparel" },
        { name: "Kicks", href: "/kicks" },
        { name: "Accessories", href: "/store/accessories" },
      ],
    },
    { name: "The Movement", href: "/movement" },
    { name: "Ministry", href: "/ministry" },
    { name: "Contact", href: "/contact" },
  ]

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-white/10 text-white text-center py-2 px-4 text-xs font-light backdrop-blur-sm">
        NEW ARRIVALS HAVE LANDED | DISCOVER THE LATEST COLLECTION
      </div>

      {/* Main Header */}
      <header className="bg-transparent absolute top-0 left-0 right-0 z-50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <div className="text-center">
                <div className="text-2xl font-bold text-white tracking-wider">RR</div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center justify-center flex-1 space-x-8">
              {navItems.map((item) =>
                item.dropdown ? (
                  <Popover key={item.name}>
                    <PopoverTrigger asChild>
                      <Button
                        variant="link"
                        className="text-white/80 hover:text-white font-medium text-sm tracking-wide transition-colors flex items-center gap-1"
                      >
                        {item.name} <ChevronDown className="h-4 w-4" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-56 bg-black/80 border-white/20 backdrop-blur-lg">
                      <div className="grid gap-4 p-2">
                        {item.dropdown.map((subItem) => (
                          <a
                            key={subItem.name}
                            href={subItem.href}
                            className="text-sm text-white/80 hover:text-white transition-colors"
                          >
                            {subItem.name}
                          </a>
                        ))}
                      </div>
                    </PopoverContent>
                  </Popover>
                ) : (
                  <a
                    key={item.name}
                    href={item.href}
                    className="text-white/80 hover:text-white font-medium text-sm tracking-wide transition-colors"
                  >
                    {item.name}
                  </a>
                )
              )}
            </nav>

            {/* Right side icons */}
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="icon" className="text-white/80 hover:text-white">
                <Search className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="relative text-white/80 hover:text-white">
                <ShoppingCart className="h-5 w-5" />
                <span className="absolute top-1 right-1 bg-blue-500 text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center font-bold">
                  2
                </span>
              </Button>
              <Button variant="ghost" size="icon" className="text-white/80 hover:text-white lg:hidden">
                <Menu className="h-6 w-6" />
              </Button>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}
