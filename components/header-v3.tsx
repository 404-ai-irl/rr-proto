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
      <div className="bg-gradient-to-r from-blue-900/20 via-slate-800/30 to-blue-900/20 text-white text-center py-3 px-4 text-sm font-medium backdrop-blur-md border-b border-white/10">
        <span className="inline-flex items-center gap-3">
          <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse"></span>
          NEW ARRIVALS HAVE LANDED | DISCOVER THE LATEST COLLECTION
          <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse"></span>
        </span>
      </div>

      {/* Main Header */}
      <header className="bg-black/20 backdrop-blur-xl absolute top-0 left-0 right-0 z-50 py-6 transition-all duration-500 hover:bg-black/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center group cursor-pointer">
              <div className="relative">
                <div className="text-3xl font-black text-white tracking-wider transition-all duration-300 group-hover:scale-110">
                  RR
                </div>
                <div className="absolute -inset-2 bg-gradient-to-r from-blue-500/20 to-slate-400/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center justify-center flex-1 space-x-10">
              {navItems.map((item) =>
                item.dropdown ? (
                  <Popover key={item.name}>
                    <PopoverTrigger asChild>
                      <Button
                        variant="link"
                        className="text-white/70 hover:text-white font-medium text-sm tracking-wide transition-all duration-300 flex items-center gap-1 relative group py-2"
                      >
                        {item.name} <ChevronDown className="h-4 w-4 group-hover:rotate-180 transition-transform duration-300" />
                        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-slate-300 rounded-full group-hover:w-full transition-all duration-300"></span>
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-56 bg-black/90 border-white/10 backdrop-blur-xl rounded-xl shadow-2xl">
                      <div className="grid gap-3 p-3">
                        {item.dropdown.map((subItem) => (
                          <a
                            key={subItem.name}
                            href={subItem.href}
                            className="text-sm text-white/70 hover:text-white transition-all duration-300 p-2 rounded-lg hover:bg-white/10"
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
                    className="text-white/70 hover:text-white font-medium text-sm tracking-wide transition-all duration-300 relative group py-2"
                  >
                    {item.name}
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-slate-300 rounded-full group-hover:w-full transition-all duration-300"></span>
                  </a>
                )
              )}
            </nav>

            {/* Right side icons */}
            <div className="flex items-center space-x-3">
              <Button variant="ghost" size="icon" className="text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-all duration-300 group">
                <Search className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
              </Button>
              <Button variant="ghost" size="icon" className="relative text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-all duration-300 group">
                <ShoppingCart className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-blue-500 to-slate-400 text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center font-bold animate-pulse">
                  2
                </span>
              </Button>
              <Button variant="ghost" size="icon" className="text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-all duration-300 lg:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}
