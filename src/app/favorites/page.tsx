"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  ArrowLeft,
  Trash2,
  CalendarDays,
  GaugeCircle,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

// --- Dummy Data (Full list of saved cars) ---
const savedCars = [
  {
    id: 3,
    make: "BMW",
    model: "X5",
    year: 2023,
    price: "17,500,000",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70",
    mileage: "9,000 km",
    seller: { rating: 4.9 },
    lastUpdated: "5 mins ago",
  },
  {
    id: 5,
    make: "Tesla",
    model: "Model 3",
    year: 2023,
    price: "22,000,000",
    image: "https://images.unsplash.com/photo-1554744512-d6c603f27c54",
    mileage: "12,000 km",
    seller: { rating: 4.7 },
    lastUpdated: "1 hour ago",
  },
  {
    id: 1,
    make: "Toyota",
    model: "Corolla",
    year: 2021,
    price: "4,200,000",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70",
    mileage: "25,000 km",
    seller: { rating: 4.8 },
    lastUpdated: "3 hours ago",
  },
];

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState(savedCars);

  const removeFromFavorites = (id: number, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setFavorites((currentFavorites) =>
      currentFavorites.filter((car) => car.id !== id)
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 text-gray-800 pt-24">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <Button asChild variant="ghost" className="mb-4">
            <Link href="/buyer-dashboard">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Link>
          </Button>
          <div className="flex items-center gap-3">
            <Heart className="text-red-500 fill-red-500 w-8 h-8" />
            <h1 className="text-3xl font-bold text-gray-900">My Saved Cars</h1>
          </div>
          <p className="text-gray-500 mt-2">
            Here is a complete list of all the cars you've saved.
          </p>
        </div>

        {favorites.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favorites.map((car) => (
              <Link href={`/car/${car.id}`} key={car.id}>
                <Card className="flex flex-col h-full group overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white/90 backdrop-blur-sm">
                  <div className="relative">
                    <Image
                      src={car.image}
                      alt={`${car.make} ${car.model}`}
                      width={400}
                      height={250}
                      className="w-full h-48 object-cover"
                    />
                    <Button
                      onClick={(e) => removeFromFavorites(car.id, e)}
                      variant="destructive"
                      size="icon"
                      className="absolute top-3 right-3 h-9 w-9 opacity-0 group-hover:opacity-100 transition-opacity rounded-full z-10"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <CardContent className="p-4 flex-grow">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-bold truncate pr-2 text-gray-900">
                        {car.make} {car.model}
                      </h3>
                      <div className="flex items-center gap-1 text-sm text-gray-600 flex-shrink-0">
                        <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                        <span>{car.seller.rating}</span>
                      </div>
                    </div>
                    <p className="text-xl font-bold text-indigo-600">
                      PKR {car.price}
                    </p>
                    <p className="text-sm text-gray-500 mt-2">
                      This is a wider card with supporting text below as a
                      natural lead-in to additional content.
                    </p>
                  </CardContent>
                  <CardFooter className="bg-gray-50/70 p-3">
                    <small className="text-gray-500">
                      Last updated {car.lastUpdated}
                    </small>
                  </CardFooter>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 border border-dashed rounded-xl bg-gray-50 text-gray-500">
            <Heart className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <h2 className="text-xl font-medium">No Saved Cars</h2>
            <p className="mt-1">Your favorites list is empty.</p>
          </div>
        )}
      </div>
    </div>
  );
}
