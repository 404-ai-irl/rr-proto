"use client"

import { useState } from "react"
import { Search, ShoppingCart, User, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export function HeaderV2() {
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
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white text-center py-3 px-4 text-sm font-medium tracking-wide">
        <span className="inline-flex items-center gap-2">
          <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
          SUMMER COLLECTION IS HERE • UP TO 40% OFF
          <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
        </span>
      </div>

      {/* Main Header */}
      <header className="bg-black/90 backdrop-blur-xl border-b border-slate-800/30 sticky top-0 z-50 transition-all duration-300 hover:bg-black/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Mobile menu button */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden text-slate-300 hover:text-white">
                  <Menu className="h-7 w-7" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] bg-slate-900 border-slate-700/50">
                <nav className="flex flex-col space-y-6 mt-10">
                  {navItems.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className="text-xl font-semibold text-slate-300 hover:text-white transition-colors tracking-wide"
                    >
                      {item.name}
                    </a>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>

            {/* Logo */}
            <div className="flex-1 flex justify-center md:justify-start">
              <div className="text-center group cursor-pointer">
                <div className="text-3xl md:text-4xl font-black text-white tracking-tight leading-none transition-all duration-300 group-hover:tracking-wide">
                  RIGHTEOUS
                </div>
                <div className="text-xs md:text-sm font-light text-slate-400 tracking-[0.3em] transition-all duration-300 group-hover:text-slate-300">
                  REPETITIONS
                </div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex space-x-8">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-slate-300 hover:text-white font-medium text-sm tracking-wide transition-all duration-300 relative group py-2"
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-red-500 to-orange-500 rounded-full group-hover:w-full transition-all duration-300"></span>
                </a>
              ))}
            </nav>

            {/* Right side icons */}
            <div className="flex items-center space-x-3">
              {/* Search */}
              <div className="relative">
                {isSearchOpen ? (
                  <div className="flex items-center">
                    <Input
                      type="search"
                      placeholder="Find your gear..."
                      className="w-72 pr-12 bg-slate-900/50 border-slate-700/50 text-white placeholder:text-slate-400 rounded-full backdrop-blur-sm focus:border-red-500/50 transition-all duration-300"
                      autoFocus
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute right-1 top-1/2 -translate-y-1/2 text-slate-300 hover:text-white transition-all duration-300"
                      onClick={() => setIsSearchOpen(false)}
                    >
                      <X className="h-5 w-5" />
                    </Button>
                  </div>
                ) : (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsSearchOpen(true)}
                    className="text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-full transition-all duration-300"
                  >
                    <Search className="h-5 w-5" />
                  </Button>
                )}
              </div>

              {/* Cart */}
              <Button variant="ghost" size="icon" className="relative text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-full transition-all duration-300 group">
                <ShoppingCart className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center font-bold text-[10px] animate-pulse">
                  2
                </span>
              </Button>

              {/* User */}
              <Button variant="ghost" size="icon" className="text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-full transition-all duration-300">
                <User className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}
