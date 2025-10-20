"use client";

import { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Bot,
  ChevronDown,
  Droplet,
  Heart,
  Settings,
  SlidersHorizontal,
  Star,
  GaugeCircle,
  CalendarDays,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

type Car = {
  id: number;
  make: string;
  model: string;
  year: number;
  price: string;
  mileage: string;
  verified: boolean;
  image: string;
  aiPrice: string;
  transmission: string;
  fuelType: string;
  seller: {
    name: string;
    rating: number;
  };
};

const CarGridSkeleton = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
    {Array.from({ length: 6 }).map((_, i) => (
      <div
        key={i}
        className="space-y-4 bg-white border border-gray-200/80 p-4 rounded-2xl animate-pulse"
      >
        <Skeleton className="h-48 w-full rounded-xl bg-gray-200" />
        <Skeleton className="h-5 w-3/4 bg-gray-200" />
        <Skeleton className="h-4 w-1/2 bg-gray-200" />
        <Skeleton className="h-8 w-1/2 mt-2 bg-gray-200" />
      </div>
    ))}
  </div>
);

function BuyPageContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("query") || "";

  const [allCars, setAllCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState("default");
  const [favorites, setFavorites] = useState<number[]>([]);

  const toggleFavorite = (carId: number, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setFavorites((prev) =>
      prev.includes(carId)
        ? prev.filter((id) => id !== carId)
        : [...prev, carId]
    );
  };

  const sampleImages = [
    "https://images.unsplash.com/photo-1503376780353-7e6692767b70",
    "https://images.unsplash.com/photo-1493238792000-8113da705763",
    "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd",
    "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7",
    "https://images.unsplash.com/photo-1554744512-d6c603f27c54",
    "https://images.unsplash.com/photo-1552519507-da3b142c6e3d",
  ];

  const filteredAndSortedCars = useMemo(() => {
    let filtered = allCars;
    if (initialQuery) {
      filtered = allCars.filter((car) =>
        `${car.make} ${car.model}`
          .toLowerCase()
          .includes(initialQuery.toLowerCase())
      );
    }
    let sorted = [...filtered];
    if (sortBy === "price_asc")
      sorted.sort((a, b) => parseInt(a.price) - parseInt(b.price));
    else if (sortBy === "price_desc")
      sorted.sort((a, b) => parseInt(b.price) - parseInt(a.price));
    else if (sortBy === "year_desc") sorted.sort((a, b) => b.year - a.year);
    return sorted;
  }, [initialQuery, allCars, sortBy]);

  useEffect(() => {
    setTimeout(() => {
      const data: Car[] = [
        {
          id: 1,
          make: "Toyota",
          model: "Corolla",
          year: 2021,
          price: "4200000",
          mileage: "25000",
          verified: true,
          aiPrice: "4100000",
          transmission: "Automatic",
          fuelType: "Petrol",
          image: sampleImages[0],
          seller: { name: "Ali Hassan", rating: 4.8 },
        },
        {
          id: 2,
          make: "Honda",
          model: "Civic",
          year: 2022,
          price: "5600000",
          mileage: "18000",
          verified: false,
          aiPrice: "5500000",
          transmission: "Automatic",
          fuelType: "Petrol",
          image: sampleImages[1],
          seller: { name: "Fatima Khan", rating: 4.5 },
        },
        {
          id: 3,
          make: "BMW",
          model: "X5",
          year: 2023,
          price: "17500000",
          mileage: "9000",
          verified: true,
          aiPrice: "17300000",
          transmission: "Automatic",
          fuelType: "Diesel",
          image: sampleImages[2],
          seller: { name: "Saad Sheikh", rating: 4.9 },
        },
        {
          id: 4,
          make: "Audi",
          model: "A4",
          year: 2021,
          price: "9500000",
          mileage: "30000",
          verified: false,
          aiPrice: "9400000",
          transmission: "Automatic",
          fuelType: "Petrol",
          image: sampleImages[3],
          seller: { name: "Zainab Malik", rating: 4.6 },
        },
        {
          id: 5,
          make: "Tesla",
          model: "Model 3",
          year: 2023,
          price: "22000000",
          mileage: "12000",
          verified: true,
          aiPrice: "21900000",
          transmission: "Automatic",
          fuelType: "Electric",
          image: sampleImages[4],
          seller: { name: "Ahmed Raza", rating: 4.7 },
        },
        {
          id: 6,
          make: "Kia",
          model: "Sportage",
          year: 2022,
          price: "7200000",
          mileage: "15000",
          verified: false,
          aiPrice: "7100000",
          transmission: "Automatic",
          fuelType: "Petrol",
          image: sampleImages[5],
          seller: { name: "Sana Ahmed", rating: 4.4 },
        },
      ];
      setAllCars(data);
      setLoading(false);
    }, 600);
  }, []);

  return (
    <div className="bg-gradient-to-b from-gray-50 to-white min-h-screen text-gray-900 pt-24">
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-4 gap-10 py-8 px-4">
        {/* Sidebar */}
        <aside className="lg:col-span-1 bg-white/70 backdrop-blur-sm border border-gray-200/70 shadow-lg p-6 rounded-2xl h-fit sticky top-28">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2 text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">
            <SlidersHorizontal size={20} /> Filters
          </h2>
          <div className="space-y-4">
            <div>
              <Label className="text-sm text-gray-600">Make</Label>
              <Select>
                <SelectTrigger className="bg-gray-100 border-gray-300 rounded-lg mt-2 focus:ring-2 focus:ring-indigo-400">
                  <SelectValue placeholder="Any Make" />
                </SelectTrigger>
                <SelectContent className="bg-white border-gray-200 shadow-md">
                  {["Toyota", "Honda", "BMW", "Audi"].map((brand) => (
                    <SelectItem key={brand} value={brand.toLowerCase()}>
                      {brand}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-sm text-gray-600">Price Range (PKR)</Label>
              <div className="flex items-center space-x-2 mt-2">
                <Input
                  type="number"
                  placeholder="Min"
                  className="bg-gray-100 border-gray-300 rounded-lg"
                />
                <span className="text-gray-400">-</span>
                <Input
                  type="number"
                  placeholder="Max"
                  className="bg-gray-100 border-gray-300 rounded-lg"
                />
              </div>
            </div>
            <div>
              <Label className="text-sm text-gray-600">Transmission</Label>
              <Select>
                <SelectTrigger className="bg-gray-100 border-gray-300 rounded-lg mt-2 focus:ring-2 focus:ring-indigo-400">
                  <SelectValue placeholder="Any" />
                </SelectTrigger>
                <SelectContent className="bg-white border-gray-200 shadow-md">
                  {["Automatic", "Manual"].map((t) => (
                    <SelectItem key={t} value={t.toLowerCase()}>
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-sm text-gray-600">Fuel Type</Label>
              <Select>
                <SelectTrigger className="bg-gray-100 border-gray-300 rounded-lg mt-2 focus:ring-2 focus:ring-indigo-400">
                  <SelectValue placeholder="Any" />
                </SelectTrigger>
                <SelectContent className="bg-white border-gray-200 shadow-md">
                  {["Petrol", "Diesel", "Hybrid", "Electric"].map((fuel) => (
                    <SelectItem key={fuel} value={fuel.toLowerCase()}>
                      {fuel}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center space-x-2 pt-2">
              <Checkbox
                id="verified"
                className="border-indigo-500 text-indigo-600"
              />
              <Label htmlFor="verified" className="text-sm text-gray-700">
                AI Verified Only
              </Label>
            </div>
            <Button className="w-full !mt-6 bg-gradient-to-r from-indigo-500 to-purple-500 hover:opacity-90 text-white rounded-xl shadow-lg transition-all">
              Apply Filters
            </Button>
          </div>
        </aside>

        {/* Car Listings */}
        <main className="lg:col-span-3">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent mb-4 sm:mb-0">
              {initialQuery
                ? `Results for "${initialQuery}"`
                : "Find Your Next Car"}
            </h1>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="border-indigo-400 text-indigo-600 hover:bg-indigo-600 hover:text-white rounded-lg transition-all"
                >
                  <span className="hidden sm:inline">Sort By</span>
                  <ChevronDown className="h-4 w-4 sm:ml-2" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-white border-gray-200 shadow-md">
                <DropdownMenuItem onSelect={() => setSortBy("default")}>
                  Default
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => setSortBy("price_asc")}>
                  Price: Low to High
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => setSortBy("price_desc")}>
                  Price: High to Low
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => setSortBy("year_desc")}>
                  Newest First
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {loading ? (
            <CarGridSkeleton />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredAndSortedCars.length > 0 ? (
                filteredAndSortedCars.map((car, i) => (
                  <Link href={`/car/${car.id}`} key={car.id}>
                    <Card className="bg-white border-0 shadow-lg shadow-gray-200/60 hover:shadow-2xl hover:shadow-indigo-500/20 hover:-translate-y-1.5 transition-all duration-300 cursor-pointer rounded-2xl overflow-hidden group">
                      <div className="relative overflow-hidden">
                        <Image
                          src={car.image}
                          alt={`${car.make} ${car.model}`}
                          width={400}
                          height={250}
                          className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent text-white">
                          <div className="flex items-center justify-between text-xs">
                            <span className="flex items-center gap-1">
                              <CalendarDays className="h-4 w-4" /> {car.year}
                            </span>
                            <span className="flex items-center gap-1">
                              <GaugeCircle className="h-4 w-4" />{" "}
                              {new Intl.NumberFormat().format(
                                parseInt(car.mileage)
                              )}{" "}
                              km
                            </span>
                          </div>
                        </div>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="absolute top-2 right-2 bg-black/30 backdrop-blur-sm text-white rounded-full h-8 w-8 hover:bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={(e) => toggleFavorite(car.id, e)}
                        >
                          <Heart
                            className={cn(
                              "h-4 w-4",
                              favorites.includes(car.id)
                                ? "fill-red-500 text-red-500"
                                : "text-white"
                            )}
                          />
                        </Button>
                      </div>
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start">
                          <h3 className="text-base font-bold truncate text-gray-900 pr-2">
                            {car.make} {car.model}
                          </h3>
                          {car.verified && (
                            <span className="text-xs font-semibold bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-2 py-1 rounded-full shadow-md flex-shrink-0">
                              AI Verified
                            </span>
                          )}
                        </div>
                        <p className="text-xl font-bold text-indigo-600 mt-2">
                          PKR{" "}
                          {new Intl.NumberFormat("en-IN").format(
                            parseInt(car.price)
                          )}
                        </p>
                        <div className="text-xs text-gray-600 mt-3 flex items-center gap-2 p-2 bg-gray-100 rounded-md border border-gray-200">
                          <Bot className="h-4 w-4 text-indigo-500" />
                          AI Suggestion:{" "}
                          <span className="font-semibold text-gray-900">
                            PKR{" "}
                            {new Intl.NumberFormat("en-IN").format(
                              parseInt(car.aiPrice)
                            )}
                          </span>
                        </div>
                        <div className="mt-3 flex items-center justify-between text-xs text-gray-500 pt-3 border-t border-gray-200">
                          <span className="flex items-center gap-1">
                            <Settings className="h-4 w-4" /> {car.transmission}
                          </span>
                          <span className="flex items-center gap-1">
                            <Droplet className="h-4 w-4" /> {car.fuelType}
                          </span>
                          <span className="flex items-center gap-1">
                            <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                            {car.seller.rating}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))
              ) : (
                <p className="text-gray-500 col-span-full text-center py-10">
                  No cars found matching your search.
                </p>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default function BuyPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gray-50 text-gray-800 flex items-center justify-center">
          Loading...
        </div>
      }
    >
      <BuyPageContent />
    </Suspense>
  );
}
