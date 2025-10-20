"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Car,
  Search,
  Wrench,
  DollarSign,
  ShieldCheck,
  Handshake,
  Tag,
  Cpu,
  BatteryCharging,
  Wind,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = () => {
    if (query.trim()) {
      router.push(`/buy?query=${query}`);
    } else {
      router.push("/buy");
    }
  };

  return (
    <>
      {/* ---------------- Dark Hero Section ---------------- */}
      <header className="bg-gradient-to-br from-[#0b0b0c] to-[#18181b] text-gray-100 overflow-x-hidden">
        <section
          className="relative h-screen flex flex-col items-center justify-center text-center px-4 sm:px-6"
          style={{
            backgroundImage: "url('/hero-image.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/70 to-[#0b0b0c]/95" />
          <div className="relative z-10 text-white animate-fadeIn">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight">
              <span className="bg-gradient-to-r from-violet-400 via-indigo-400 to-sky-500 bg-clip-text text-transparent">
                AutoSense
              </span>{" "}
              – The Future of Car Deals
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-gray-300">
              AI-powered, transparent and secure car marketplace — drive
              smarter.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row w-full max-w-xl mx-auto items-center space-y-2 sm:space-y-0 sm:space-x-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full shadow-lg p-2 hover:shadow-[0_0_25px_rgba(139,92,246,0.5)] transition-all duration-500">
              <Input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search your dream car..."
                className="w-full sm:flex-1 bg-transparent border-0 focus:ring-0 text-gray-100 px-4 placeholder-gray-400 text-center sm:text-left"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSearch();
                  }
                }}
              />
              <Button
                onClick={handleSearch}
                size="lg"
                className="w-full sm:w-auto rounded-full px-6 py-5 text-white bg-gradient-to-r from-violet-500 via-indigo-500 to-sky-500 hover:scale-105 transition-all duration-300 hover:shadow-[0_0_25px_rgba(139,92,246,0.5)]"
              >
                <Search className="h-5 w-5 mr-2" />
                Search
              </Button>
            </div>
          </div>
        </section>
      </header>

      {/* ---------------- Light Theme Content Starts Here ---------------- */}
      <div className="bg-white text-gray-800">
        <main>
          {/* Featured Brands Section */}
          <section className="py-16 bg-gray-50 border-b border-gray-200">
            <div className="container mx-auto text-center">
              <h3 className="text-sm font-bold tracking-widest text-gray-500 uppercase">
                Find Cars from Top Brands
              </h3>
              <div className="flex justify-center items-center flex-wrap gap-8 sm:gap-12 md:gap-16 mt-8">
                <Image
                  src="/images/brands/toyota.svg"
                  alt="Toyota"
                  width={100}
                  height={100}
                  className="h-8 sm:h-10 w-auto"
                />
                <Image
                  src="/images/brands/honda.svg"
                  alt="Honda"
                  width={100}
                  height={100}
                  className="h-8 sm:h-10 w-auto"
                />
                <Image
                  src="/images/brands/bmw.svg"
                  alt="BMW"
                  width={100}
                  height={100}
                  className="h-8 sm:h-10 w-auto"
                />
                <Image
                  src="/images/brands/suzuki.svg"
                  alt="Suzuki"
                  width={100}
                  height={100}
                  className="h-8 sm:h-10 w-auto"
                />
              </div>
            </div>
          </section>

          {/* Services Section */}
          <section className="py-20 px-6 md:px-12">
            <div className="container mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-3 text-gray-900">
                How Can We Help You?
              </h2>
              <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
                Choose a service to start your AutoSense journey, whether you're
                buying, selling, or just need a check-up.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                <Link href="/buy">
                  <Card className="group relative border border-gray-200 bg-white text-left rounded-2xl shadow-md overflow-hidden hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(130,144,255,0.15)] transition-all duration-300">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 opacity-0 group-hover:opacity-70 transition-opacity duration-500" />
                    <CardHeader>
                      <Car className="h-10 w-10 mb-3 text-blue-500" />
                      <CardTitle className="text-xl font-semibold text-gray-900">
                        Buy a Verified Car
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 group-hover:text-gray-800 transition-colors">
                        Browse verified cars with inspection reports & AI
                        pricing.
                      </p>
                    </CardContent>
                  </Card>
                </Link>
                <Link href="/inspection">
                  <Card className="group relative border border-gray-200 bg-white text-left rounded-2xl shadow-md overflow-hidden hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(130,144,255,0.15)] transition-all duration-300">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 opacity-0 group-hover:opacity-70 transition-opacity duration-500" />
                    <CardHeader>
                      <Wrench className="h-10 w-10 mb-3 text-indigo-500" />
                      <CardTitle className="text-xl font-semibold text-gray-900">
                        Book an Inspection
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 group-hover:text-gray-800 transition-colors">
                        Let certified mechanics inspect your car for accurate
                        value.
                      </p>
                    </CardContent>
                  </Card>
                </Link>
                <Link href="/sell">
                  <Card className="group relative border border-gray-200 bg-white text-left rounded-2xl shadow-md overflow-hidden hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(130,144,255,0.15)] transition-all duration-300">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 opacity-0 group-hover:opacity-70 transition-opacity duration-500" />
                    <CardHeader>
                      <DollarSign className="h-10 w-10 mb-3 text-purple-500" />
                      <CardTitle className="text-xl font-semibold text-gray-900">
                        Sell Your Car
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 group-hover:text-gray-800 transition-colors">
                        Get AI-powered price estimates and sell securely.
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              </div>
            </div>
          </section>

          {/* AI-Enhanced Vehicles Section with Local Images */}
          <section className="py-20 px-6 md:px-12 bg-gray-50">
            <div className="container mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
                Explore AI-Enhanced Vehicles
              </h2>
              <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
                Discover the next generation of smart cars, featuring
                cutting-edge AI technology available on our platform.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                <Card className="rounded-2xl overflow-hidden shadow-lg hover:-translate-y-2 transition-transform duration-300">
                  <Image
                    src="/images/ai-features/concept-car.jpg"
                    alt="Concept Car"
                    width={400}
                    height={300}
                    className="w-full h-56 object-cover"
                  />
                  <CardContent className="p-6 text-left">
                    <h3 className="text-lg font-semibold flex items-center gap-2">
                      <Cpu size={20} className="text-indigo-500" />
                      Predictive Maintenance
                    </h3>
                    <p className="text-sm text-gray-600 mt-2">
                      AI algorithms predict potential issues before they happen,
                      saving you time and money.
                    </p>
                  </CardContent>
                </Card>
                <Card className="rounded-2xl overflow-hidden shadow-lg hover:-translate-y-2 transition-transform duration-300">
                  <Image
                    src="/images/ai-features/electric-car.jpg"
                    alt="Electric Car"
                    width={400}
                    height={300}
                    className="w-full h-56 object-cover"
                  />
                  <CardContent className="p-6 text-left">
                    <h3 className="text-lg font-semibold flex items-center gap-2">
                      <BatteryCharging size={20} className="text-indigo-500" />
                      Smart Charging
                    </h3>
                    <p className="text-sm text-gray-600 mt-2">
                      Electric vehicles with AI that optimizes battery life and
                      charging schedules.
                    </p>
                  </CardContent>
                </Card>
                <Card className="rounded-2xl overflow-hidden shadow-lg hover:-translate-y-2 transition-transform duration-300">
                  <Image
                    src="/images/ai-features/aerodynamic-car.jpg"
                    alt="Aerodynamic Car"
                    width={400}
                    height={300}
                    className="w-full h-56 object-cover"
                  />
                  <CardContent className="p-6 text-left">
                    <h3 className="text-lg font-semibold flex items-center gap-2">
                      <Wind size={20} className="text-indigo-500" />
                      Dynamic Aerodynamics
                    </h3>
                    <p className="text-sm text-gray-600 mt-2">
                      AI adjusts the car's shape in real-time for optimal
                      performance and efficiency.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* Why Choose Us Section */}
          <section className="py-20 px-6 md:px-12 bg-white">
            <div className="container mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-900">
                Why Choose AutoSense?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
                <div className="flex items-start gap-4">
                  <ShieldCheck className="h-10 w-10 text-blue-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      AI-Powered Verification
                    </h3>
                    <p className="text-gray-600 mt-1">
                      Our AI inspects over 200 checkpoints to ensure quality and
                      transparency you can trust.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Handshake className="h-10 w-10 text-indigo-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      Secure & Transparent Deals
                    </h3>
                    <p className="text-gray-600 mt-1">
                      From verified sellers to secure payments, we provide a
                      trustworthy platform for everyone.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Tag className="h-10 w-10 text-purple-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      Fair Price Guarantee
                    </h3>
                    <p className="text-gray-600 mt-1">
                      Our AI analyzes market data to suggest fair prices,
                      ensuring you never overpay or undersell.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Ready Section */}
          <section className="bg-gray-100/70 text-center py-20 text-gray-900">
            <div className="container mx-auto">
              <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
                Ready to Experience the Future?
              </h2>
              <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                Join thousands of smart car buyers and sellers using AutoSense
                for AI-driven transparency.
              </p>
              <Link href="/buy">
                <Button className="bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 text-white px-8 py-4 rounded-full font-semibold hover:scale-105 hover:shadow-[0_8px_30px_rgba(130,144,255,0.3)] transition-all h-auto text-lg">
                  Get Started
                </Button>
              </Link>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
