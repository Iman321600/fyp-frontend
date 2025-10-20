"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { User, Menu, X } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="w-full bg-[#111114]/80 backdrop-blur-md border-b border-gray-100/10 fixed top-0 z-50">
      <div className="container mx-auto max-w-7xl px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2 group">
          <span className="text-2xl md:text-3xl font-extrabold text-white">
            <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent group-hover:brightness-125 transition-all">
              AutoSense
            </span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-300">
          <Link
            href="/buy"
            className="relative hover:text-white transition-colors after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:h-[2px] after:w-0 after:bg-violet-400 after:transition-all after:duration-300 hover:after:w-full"
          >
            Buy
          </Link>
          <Link
            href="/sell"
            className="relative hover:text-white transition-colors after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:h-[2px] after:w-0 after:bg-violet-400 after:transition-all after:duration-300 hover:after:w-full"
          >
            Sell
          </Link>
          <Link
            href="/inspection"
            className="relative hover:text-white transition-colors after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:h-[2px] after:w-0 after:bg-violet-400 after:transition-all after:duration-300 hover:after:w-full"
          >
            Inspection
          </Link>
        </div>

        {/* Action Buttons & Mobile Menu Trigger */}
        <div className="flex items-center gap-2">
          {/* Desktop Action Buttons */}
          <div className="hidden sm:flex items-center">
            {isLoggedIn ? (
              <Link href="/dashboard">
                <div className="h-10 w-10 rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 p-0.5 hover:scale-110 transition-transform duration-300 cursor-pointer">
                  <Avatar className="h-full w-full">
                    <AvatarImage
                      src="https://github.com/shadcn.png"
                      alt="User Avatar"
                    />
                    <AvatarFallback>AH</AvatarFallback>
                  </Avatar>
                </div>
              </Link>
            ) : (
              <div className="flex items-center space-x-2">
                <Link href="/auth">
                  <Button
                    variant="ghost"
                    className="text-gray-300 hover:bg-white/10 hover:text-white rounded-full"
                  >
                    Login
                  </Button>
                </Link>
                <Link href="/auth">
                  <Button className="rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 text-white shadow-lg hover:scale-105 active:scale-95 active:brightness-90 hover:shadow-[0_0_20px_rgba(139,92,246,0.5)] transition-all">
                    Sign In
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/10"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        className={cn(
          "md:hidden absolute top-full left-0 w-full bg-[#18181b]/95 backdrop-blur-lg transition-all duration-300 ease-in-out overflow-hidden",
          isMobileMenuOpen ? "max-h-screen" : "max-h-0"
        )}
      >
        <div className="container mx-auto flex flex-col space-y-2 p-4 text-center">
          <Link
            href="/buy"
            className="text-gray-300 text-lg hover:text-white py-3 rounded-md hover:bg-white/5 transition-colors"
          >
            Buy
          </Link>
          <Link
            href="/sell"
            className="text-gray-300 text-lg hover:text-white py-3 rounded-md hover:bg-white/5 transition-colors"
          >
            Sell
          </Link>
          <Link
            href="/inspection"
            className="text-gray-300 text-lg hover:text-white py-3 rounded-md hover:bg-white/5 transition-colors"
          >
            Inspection
          </Link>

          {/* Mobile Login/Signup Buttons */}
          <div className="sm:hidden flex flex-col space-y-2 pt-4 border-t border-white/10">
            {isLoggedIn ? (
              <Link href="/dashboard">
                <Button className="w-full">Dashboard</Button>
              </Link>
            ) : (
              <>
                <Link href="/auth">
                  <Button
                    variant="outline"
                    className="w-full border-violet-500 text-violet-400"
                  >
                    Login
                  </Button>
                </Link>
                <Link href="/auth">
                  <Button className="w-full bg-gradient-to-r from-violet-500 to-indigo-500">
                    Sign In
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
