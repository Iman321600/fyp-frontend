"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  Eye,
  Bot,
  Trash2,
  CalendarDays,
  GaugeCircle,
  Star,
  Gavel,
  ChevronRight,
  MessageSquare,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { cn } from "@/lib/utils";

// --- Dummy Data ---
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
];
const recentlyViewedCars = [
  {
    id: 1,
    make: "Toyota",
    model: "Corolla",
    year: 2021,
    price: "4,200,000",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70",
    mileage: "25,000 km",
    seller: { rating: 4.8 },
  },
  {
    id: 4,
    make: "Audi",
    model: "A4",
    year: 2021,
    price: "9,500,000",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c9d7",
    mileage: "30,000 km",
    seller: { rating: 4.6 },
  },
  {
    id: 2,
    make: "Honda",
    model: "Civic",
    year: 2022,
    price: "5,600,000",
    image: "https://images.unsplash.com/photo-1493238792000-8113da705763",
    mileage: "18,000 km",
    seller: { rating: 4.5 },
  },
];
const recommendedCar = {
  id: 6,
  make: "Kia",
  model: "Sportage",
  year: 2022,
  price: "7,200,000",
  image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d",
  mileage: "15,000 km",
  seller: { rating: 4.5 },
  reason: "Based on your interest in SUVs",
};
const recentActivity = [
  {
    icon: <MessageSquare size={18} />,
    text: "You sent a message about the Toyota Corolla.",
    time: "1h ago",
  },
  {
    icon: <Heart size={18} />,
    text: "You saved the BMW X5 to your favorites.",
    time: "3h ago",
  },
  {
    icon: <Wrench size={18} />,
    text: "You booked an inspection for a Honda City.",
    time: "1d ago",
  },
];

export default function BuyerDashboardPage() {
  const [favorites, setFavorites] = useState(savedCars);
  const [removingId, setRemovingId] = useState<number | null>(null);

  const savedRef = useRef<HTMLElement>(null);
  const viewedRef = useRef<HTMLElement>(null);
  const recommendedRef = useRef<HTMLElement>(null);

  const plugin = useRef(Autoplay({ delay: 3000, stopOnInteraction: true }));

  const scrollToSection = (ref: React.RefObject<HTMLElement | null>) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  const removeFromFavorites = (id: number, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setRemovingId(id);
    setTimeout(() => {
      setFavorites((currentFavorites) =>
        currentFavorites.filter((car) => car.id !== id)
      );
      setRemovingId(null);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 text-gray-800 pt-24">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Buyer Dashboard</h1>
          <p className="text-gray-500 mt-1">
            Manage your saved cars and buying activity.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          <Card
            onClick={() => scrollToSection(savedRef)}
            className="cursor-pointer shadow-lg hover:shadow-xl transition-shadow duration-300 rounded-xl bg-white/90 backdrop-blur-sm"
          >
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Saved Cars
              </CardTitle>
              <Heart className="h-4 w-4 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">
                {favorites.length}
              </div>
              <p className="text-xs text-gray-500 mt-1">View your shortlists</p>
            </CardContent>
          </Card>
          <Card
            onClick={() => scrollToSection(viewedRef)}
            className="cursor-pointer shadow-lg hover:shadow-xl transition-shadow duration-300 rounded-xl bg-white/90 backdrop-blur-sm"
          >
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Recently Viewed
              </CardTitle>
              <Eye className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">
                {recentlyViewedCars.length}
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Last cars you checked
              </p>
            </CardContent>
          </Card>
          <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 rounded-xl bg-white/90 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Active Bids
              </CardTitle>
              <Gavel className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">0</div>
              <p className="text-xs text-gray-500 mt-1">No active bids yet</p>
            </CardContent>
          </Card>
          <Card
            onClick={() => scrollToSection(recommendedRef)}
            className="cursor-pointer shadow-lg hover:shadow-xl transition-shadow duration-300 rounded-xl bg-white/90 backdrop-blur-sm"
          >
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                AI Recommendations
              </CardTitle>
              <Bot className="h-4 w-4 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">1</div>
              <p className="text-xs text-gray-500 mt-1">A car picked for you</p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-12">
          <section ref={savedRef} className="scroll-mt-24">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Heart className="text-red-500 fill-red-500 w-6 h-6" />
                <h2 className="text-2xl font-semibold text-gray-900">
                  My Saved Cars
                </h2>
              </div>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/favorites">
                  View All <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </Button>
            </div>
            {favorites.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {favorites.map((car) => (
                  <Link href={`/car/${car.id}`} key={car.id}>
                    <Card
                      className={cn(
                        "flex flex-col h-full group overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 bg-white/90 backdrop-blur-sm",
                        removingId === car.id && "opacity-0 scale-95"
                      )}
                    >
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
              <div className="text-center py-10 border border-dashed rounded-xl bg-gray-50 text-gray-500">
                <Heart className="mx-auto h-10 w-10 text-gray-400 mb-3" />
                <p className="text-lg font-medium">
                  You haven't saved any cars yet.
                </p>
                <p className="text-sm mt-1">
                  Start browsing to add your favorite vehicles!
                </p>
                <Button
                  asChild
                  className="mt-5 bg-gradient-to-r from-indigo-500 to-blue-500 hover:from-indigo-600 hover:to-blue-600 text-white rounded-lg shadow-md"
                >
                  <Link href="/buy">
                    Browse Cars <ChevronRight className="h-4 w-4 ml-1" />
                  </Link>
                </Button>
              </div>
            )}
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <section ref={viewedRef} className="scroll-mt-24">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Eye className="text-blue-500 w-6 h-6" />
                  <h2 className="text-2xl font-semibold text-gray-900">
                    Recently Viewed
                  </h2>
                </div>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/history">
                    View All <ChevronRight className="h-4 w-4 ml-1" />
                  </Link>
                </Button>
              </div>
              <Carousel
                plugins={[plugin.current]}
                className="w-full"
                onMouseEnter={plugin.current.stop}
                onMouseLeave={plugin.current.reset}
              >
                <CarouselContent>
                  {recentlyViewedCars.map((car) => (
                    <CarouselItem key={car.id} className="md:basis-1/2">
                      <Link href={`/car/${car.id}`}>
                        <Card className="overflow-hidden rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 bg-white/90 backdrop-blur-sm">
                          <Image
                            src={car.image}
                            alt={`${car.make} ${car.model}`}
                            width={400}
                            height={250}
                            className="w-full h-48 object-cover"
                          />
                          <CardContent className="p-4">
                            <h3 className="font-semibold truncate text-base text-gray-900">
                              {car.make} {car.model}
                            </h3>
                            <p className="text-lg font-bold text-indigo-600 mt-0.5">
                              PKR {car.price}
                            </p>
                          </CardContent>
                        </Card>
                      </Link>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="left-4" />
                <CarouselNext className="right-4" />
              </Carousel>
            </section>

            <section>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Bot className="text-purple-500 w-6 h-6" />
                  <h2 className="text-2xl font-semibold text-gray-900">
                    Recent Activity
                  </h2>
                </div>
              </div>
              <Card className="p-4 rounded-2xl shadow-md bg-white/90 backdrop-blur-sm">
                <CardContent className="p-2 space-y-4">
                  {recentActivity.map((activity) => (
                    <div
                      key={activity.time}
                      className="flex items-center gap-4"
                    >
                      <div className="bg-purple-100 text-purple-600 p-2 rounded-full">
                        {activity.icon}
                      </div>
                      <div className="flex-grow">
                        <p className="text-sm font-medium">{activity.text}</p>
                      </div>
                      <p className="text-xs text-gray-500 flex-shrink-0">
                        {activity.time}
                      </p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </section>
          </div>

          <section ref={recommendedRef} className="scroll-mt-24">
            <div className="flex items-center gap-3 mb-4">
              <Bot className="text-purple-500 w-6 h-6" />
              <h2 className="text-2xl font-semibold text-gray-900">
                Recommended For You
              </h2>
            </div>
            <Link href={`/car/${recommendedCar.id}`}>
              <Card className="group overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white/90 backdrop-blur-sm border-2 border-purple-300/50">
                <div className="grid grid-cols-1 md:grid-cols-2">
                  <Image
                    src={recommendedCar.image}
                    alt={`${recommendedCar.make} ${recommendedCar.model}`}
                    width={600}
                    height={400}
                    className="w-full h-64 object-cover md:rounded-l-2xl"
                  />
                  <div className="p-6 flex flex-col justify-center">
                    <Badge className="bg-purple-100 text-purple-700 w-fit mb-2">
                      AI Pick
                    </Badge>
                    <h3 className="text-2xl font-bold text-gray-900">
                      {recommendedCar.make} {recommendedCar.model}
                    </h3>
                    <p className="text-gray-500 mt-1 mb-3">
                      {recommendedCar.reason}
                    </p>
                    <p className="text-2xl font-bold text-indigo-600">
                      PKR {recommendedCar.price}
                    </p>
                    <Button className="mt-4 w-full md:w-auto bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-lg">
                      View Details <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                </div>
              </Card>
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}
