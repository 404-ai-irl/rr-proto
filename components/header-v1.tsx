"use client"

import { useState } from "react"
import { Search, ShoppingCart, User, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export function HeaderV1() {
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  const navItems = [
    { name: "HOME", href: "/" },
    { name: "RR STORE", href: "/store" },
    { name: "RIGHTEOUS KICKS", href: "/kicks" },
    { name: "THE MOVEMENT", href: "/movement" },
    { name: "MINISTRY", href: "/ministry" },
    { name: "GALLERY", href: "/gallery" },
  ]

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-gradient-to-r from-amber-600 to-yellow-500 text-black text-center py-2 px-4 text-sm font-bold">
        🔥 FREE SHIPPING ON ALL US ORDERS • THANK YOU FOR ORDERING 🔥
      </div>

      {/* Main Header */}
      <header className="bg-black/95 backdrop-blur-sm border-b border-amber-600/30 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Mobile menu button */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden text-amber-400 hover:text-amber-300">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] bg-black border-amber-600/30">
                <nav className="flex flex-col space-y-6 mt-8">
                  {navItems.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className="text-lg font-bold text-amber-400 hover:text-yellow-300 transition-colors tracking-wider"
                    >
                      {item.name}
                    </a>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>

            {/* Logo */}
            <div className="flex items-center">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-black text-amber-400 tracking-tight leading-none">
                  RIGHTEOUS
                </div>
                <div className="text-sm md:text-base font-bold text-white tracking-widest">REPETITIONS</div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex space-x-8">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-amber-400 hover:text-yellow-300 font-bold text-sm tracking-wider transition-colors relative group"
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-400 group-hover:w-full transition-all duration-300"></span>
                </a>
              ))}
            </nav>

            {/* Right side icons */}
            <div className="flex items-center space-x-4">
              {/* Search */}
              <div className="relative">
                {isSearchOpen ? (
                  <div className="flex items-center">
                    <Input
                      type="search"
                      placeholder="Search the movement..."
                      className="w-64 pr-10 bg-gray-900 border-amber-600/50 text-white placeholder:text-gray-400"
                      autoFocus
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute right-0 text-amber-400 hover:text-amber-300"
                      onClick={() => setIsSearchOpen(false)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ) : (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsSearchOpen(true)}
                    className="text-amber-400 hover:text-amber-300"
                  >
                    <Search className="h-5 w-5" />
                  </Button>
                )}
              </div>

              {/* Cart */}
              <Button variant="ghost" size="icon" className="relative text-amber-400 hover:text-amber-300">
                <ShoppingCart className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 bg-amber-600 text-black text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                  2
                </span>
              </Button>

              {/* User */}
              <Button variant="ghost" size="icon" className="text-amber-400 hover:text-amber-300">
                <User className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}
