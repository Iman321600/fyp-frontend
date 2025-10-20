"use client";

import Image from "next/image";
import Link from "next/link";
import { Eye, ArrowLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

// --- Dummy Data (Full history) ---
const historyCars = [
  {
    id: 1,
    make: "Toyota",
    model: "Corolla",
    year: 2021,
    price: "4,200,000",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70",
  },
  {
    id: 4,
    make: "Audi",
    model: "A4",
    year: 2021,
    price: "9,500,000",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7",
  },
  {
    id: 2,
    make: "Honda",
    model: "Civic",
    year: 2022,
    price: "5,600,000",
    image: "https://images.unsplash.com/photo-1493238792000-8113da705763",
  },
  {
    id: 6,
    make: "Kia",
    model: "Sportage",
    year: 2022,
    price: "7,200,000",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d",
  },
];

export default function HistoryPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 text-gray-800 pt-24">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-8">
          <Button asChild variant="ghost" className="mb-4">
            <Link href="/buyer-dashboard">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Link>
          </Button>
          <div className="flex items-center gap-3">
            <Eye className="text-blue-500 w-8 h-8" />
            <h1 className="text-3xl font-bold text-gray-900">
              Viewing History
            </h1>
          </div>
          <p className="text-gray-500 mt-2">
            A list of all the cars you have recently viewed.
          </p>
        </div>

        <div className="space-y-4">
          {historyCars.map((car) => (
            <Link href={`/car/${car.id}`} key={car.id}>
              <Card className="flex items-center p-3 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 bg-white/90 backdrop-blur-sm">
                <Image
                  src={car.image}
                  alt={`${car.make} ${car.model}`}
                  width={100}
                  height={60}
                  className="w-28 h-20 object-cover rounded-lg flex-shrink-0"
                />
                <div className="ml-4 flex-grow">
                  <h3 className="font-semibold truncate text-lg text-gray-900">
                    {car.make} {car.model}
                  </h3>
                  <p className="text-xl font-bold text-indigo-600 mt-0.5">
                    PKR {car.price}
                  </p>
                </div>
                <ChevronRight className="h-5 w-5 text-gray-400 ml-auto flex-shrink-0" />
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
