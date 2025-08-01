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
      <div className="bg-gradient-to-r from-slate-800 to-slate-600 text-white text-center py-2.5 px-4 text-sm font-semibold">
        SUMMER COLLECTION IS HERE • UP TO 40% OFF
      </div>

      {/* Main Header */}
      <header className="bg-slate-900/80 backdrop-blur-lg border-b border-slate-700/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-24">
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
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-extrabold text-white tracking-tighter leading-tight">
                  RIGHTEOUS
                </div>
                <div className="text-md md:text-lg font-medium text-slate-400 tracking-widest">REPETITIONS</div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex space-x-10">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-slate-300 hover:text-white font-semibold text-sm tracking-wider transition-colors relative group"
                >
                  {item.name}
                  <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-1 bg-white rounded-full group-hover:w-full transition-all duration-300"></span>
                </a>
              ))}
            </nav>

            {/* Right side icons */}
            <div className="flex items-center space-x-5">
              {/* Search */}
              <div className="relative">
                {isSearchOpen ? (
                  <div className="flex items-center">
                    <Input
                      type="search"
                      placeholder="Find your gear..."
                      className="w-72 pr-12 bg-slate-800 border-slate-600 text-white placeholder:text-slate-400 rounded-full"
                      autoFocus
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute right-1 top-1/2 -translate-y-1/2 text-slate-300 hover:text-white"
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
                    className="text-slate-300 hover:text-white"
                  >
                    <Search className="h-6 w-6" />
                  </Button>
                )}
              </div>

              {/* Cart */}
              <Button variant="ghost" size="icon" className="relative text-slate-300 hover:text-white">
                <ShoppingCart className="h-6 w-6" />
                <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                  2
                </span>
              </Button>

              {/* User */}
              <Button variant="ghost" size="icon" className="text-slate-300 hover:text-white">
                <User className="h-6 w-6" />
              </Button>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}
