"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  CheckCircle2,
  Phone,
  MessageSquare,
  MapPin,
  Bot,
  X,
  Star,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";

type CarDetails = {
  id: number;
  make: string;
  model: string;
  year: number;
  price: string;
  mileage: string;
  verified: boolean;
  fuelType: string;
  transmission: string;
  engineSize: string;
  location: string;
  images: string[];
  features: string[];
  seller: { name: string };
  aiPrice: string;
};

// Dummy Reviews Data
const reviews = [
  {
    name: "Bilal Ahmed",
    rating: 5,
    comment:
      "Amazing car, exactly as described. The AI report was very accurate.",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Aisha Khan",
    rating: 4,
    comment: "Good condition, smooth drive. Seller was very cooperative.",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  },
];

// Loading Skeleton
const DetailsPageSkeleton = () => (
  <div className="container mx-auto py-8 px-4 animate-fadeIn">
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <Skeleton className="h-96 w-full rounded-xl bg-gray-200" />
        <div className="grid grid-cols-4 gap-4">
          <Skeleton className="h-28 w-full rounded-lg bg-gray-200" />
          <Skeleton className="h-28 w-full rounded-lg bg-gray-200" />
          <Skeleton className="h-28 w-full rounded-lg bg-gray-200" />
          <Skeleton className="h-28 w-full rounded-lg bg-gray-200" />
        </div>
        <Skeleton className="h-60 w-full rounded-xl bg-gray-200" />
      </div>
      <div className="lg:col-span-1">
        <Skeleton className="h-64 w-full rounded-xl bg-gray-200" />
      </div>
    </div>
  </div>
);

export default function CarDetailsPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const [carData, setCarData] = useState<CarDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      setTimeout(() => {
        const demoCar: CarDetails = {
          id: Number(id),
          make: "Toyota",
          model: "Corolla Altis",
          year: 2022,
          price: "4800000",
          mileage: "25000",
          verified: true,
          fuelType: "Petrol",
          transmission: "Automatic",
          engineSize: "1.6L",
          location: "Lahore, Pakistan",
          images: [
            "/images/cars/1/main.jpg",
            "/images/cars/1/thumb-1.jpg",
            "/images/cars/1/thumb-2.jpg",
            "/images/cars/1/thumb-3.jpg",
          ],
          features: [
            "ABS",
            "Air Conditioning",
            "Power Windows",
            "Reverse Camera",
            "Cruise Control",
            "Bluetooth",
          ],
          seller: { name: "Ahmed Khan" },
          aiPrice: "4650000",
        };
        setCarData(demoCar);
        setLoading(false);
      }, 700);
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-gray-100">
        <DetailsPageSkeleton />
      </div>
    );
  }
  if (!carData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white to-gray-100 text-gray-700 flex items-center justify-center">
        Car not found.
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-white via-gray-50 to-gray-100 text-gray-800 animate-fadeIn pt-24">
      {/* Image Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage}
                alt="Car zoomed"
                className="w-full h-auto max-h-[90vh] object-contain rounded-2xl"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-2 -right-2 bg-white/80 hover:bg-white text-gray-800 rounded-full p-2 shadow-lg transition"
              >
                <X className="h-5 w-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* --- Left: Car Info --- */}
          <div className="lg:col-span-2">
            {/* Images */}
            <div className="mb-6 rounded-2xl shadow-lg shadow-gray-200/50">
              <img
                src={carData.images?.[0]}
                alt={`${carData.make} ${carData.model}`}
                onClick={() => setSelectedImage(carData.images?.[0])}
                className="w-full h-auto object-cover rounded-2xl border border-gray-200 cursor-pointer transition-transform duration-300 hover:scale-[1.02]"
              />
              <div className="grid grid-cols-4 gap-3 mt-3">
                {carData.images?.map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    alt={`view ${index + 1}`}
                    onClick={() => setSelectedImage(img)}
                    className="w-full h-24 object-cover rounded-lg border border-gray-200 cursor-pointer transition-transform duration-300 hover:scale-105 hover:opacity-90"
                  />
                ))}
              </div>
            </div>

            {/* Car Details */}
            <Card className="bg-white/80 backdrop-blur-md border border-gray-200 rounded-2xl shadow-sm mb-8">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">
                      {carData.make} {carData.model}
                    </CardTitle>
                    <p className="text-gray-500 mt-1 text-sm">
                      {carData.year} Model
                    </p>
                  </div>
                  {carData.verified && (
                    <Badge className="bg-gradient-to-r from-indigo-500 to-blue-500 text-white border-none shadow-sm">
                      <CheckCircle2 className="w-4 h-4 mr-1" /> AI Verified
                    </Badge>
                  )}
                </div>
                <p className="text-3xl font-bold text-indigo-600 pt-3">
                  PKR{" "}
                  {new Intl.NumberFormat("en-IN").format(
                    parseInt(carData.price)
                  )}
                </p>
                <div className="text-xs text-gray-600 mt-2 flex items-center gap-1.5 p-2 bg-gray-100 rounded-md border border-gray-200 w-fit">
                  <Bot className="h-4 w-4 text-indigo-500" />
                  AI Suggestion:{" "}
                  <span className="font-semibold text-gray-800">
                    PKR{" "}
                    {new Intl.NumberFormat("en-IN").format(
                      parseInt(carData.aiPrice)
                    )}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm py-4 border-t border-b border-gray-200">
                  <div>
                    <span className="text-gray-500 text-xs">Mileage</span>
                    <p className="font-semibold text-base">
                      {new Intl.NumberFormat().format(
                        parseInt(carData.mileage)
                      )}{" "}
                      km
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-500 text-xs">Fuel</span>
                    <p className="font-semibold text-base">
                      {carData.fuelType}
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-500 text-xs">Transmission</span>
                    <p className="font-semibold text-base">
                      {carData.transmission}
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-500 text-xs">Engine</span>
                    <p className="font-semibold text-base">
                      {carData.engineSize}
                    </p>
                  </div>
                </div>
                <div className="mt-6">
                  <h3 className="text-lg font-semibold mb-3">Features</h3>
                  <div className="flex flex-wrap gap-2">
                    {carData.features?.map((feature) => (
                      <Badge
                        key={feature}
                        variant="secondary"
                        className="bg-indigo-100 text-indigo-700 border-none px-2.5 py-1 text-xs"
                      >
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* --- Ratings & Reviews Section --- */}
            <Card className="bg-white/80 backdrop-blur-md border border-gray-200 rounded-2xl shadow-sm mb-8">
              <CardHeader>
                <CardTitle className="text-2xl font-bold">
                  Ratings & Reviews
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-b pb-6">
                  <div className="flex flex-col items-center justify-center">
                    <p className="text-5xl font-bold text-indigo-600">4.9</p>
                    <div className="flex text-yellow-400 mt-1">
                      <Star className="h-5 w-5 fill-current" />
                      <Star className="h-5 w-5 fill-current" />
                      <Star className="h-5 w-5 fill-current" />
                      <Star className="h-5 w-5 fill-current" />
                      <Star className="h-5 w-5 fill-current text-gray-300" />
                    </div>
                    <p className="text-sm text-gray-500 mt-2">
                      Based on {reviews.length} reviews
                    </p>
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <span className="w-12 text-gray-500">5 star</span>
                      <Progress value={80} className="w-full h-2" />
                      <span>80%</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="w-12 text-gray-500">4 star</span>
                      <Progress value={15} className="w-full h-2" />
                      <span>15%</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="w-12 text-gray-500">3 star</span>
                      <Progress value={5} className="w-full h-2" />
                      <span>5%</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="w-12 text-gray-500">2 star</span>
                      <Progress value={0} className="w-full h-2" />
                      <span>0%</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="w-12 text-gray-500">1 star</span>
                      <Progress value={0} className="w-full h-2" />
                      <span>0%</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-6 mt-6">
                  {reviews.map((review, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <Avatar>
                        <AvatarImage src={review.avatar} />
                        <AvatarFallback>
                          {review.name.slice(0, 2)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold">{review.name}</p>
                        <div className="flex text-yellow-400 mt-1">
                          {Array.from({ length: review.rating }).map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-current" />
                          ))}
                        </div>
                        <p className="text-gray-600 mt-2 text-sm">
                          {review.comment}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 border-t pt-6">
                  <h3 className="font-semibold mb-2">Write a Review</h3>
                  <Textarea
                    placeholder="Share your experience..."
                    className="mb-3"
                  />
                  <Button className="bg-gradient-to-r from-indigo-500 to-blue-500 text-white hover:opacity-90 transition-opacity">
                    Submit Review
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* --- Right: Seller Info --- */}
          <div className="lg:col-span-1">
            <Card className="sticky top-28 bg-white/80 backdrop-blur-md border border-gray-200 rounded-2xl shadow-sm">
              <CardHeader>
                <CardTitle className="text-indigo-600 text-lg">
                  Seller Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="flex items-center space-x-3">
                  <div className="bg-gradient-to-br from-indigo-500 to-blue-500 h-12 w-12 rounded-full flex items-center justify-center text-xl font-bold text-white shadow-md">
                    {carData.seller.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-lg text-gray-900">
                      {carData.seller.name}
                    </p>
                  </div>
                </div>
                <div className="text-sm text-gray-500 flex items-center">
                  <MapPin className="w-4 h-4 mr-2 text-indigo-500" />
                  {carData.location}
                </div>
                <div className="space-y-3 pt-3 border-t border-gray-200">
                  <Button className="w-full h-11 text-sm font-semibold bg-gradient-to-r from-indigo-500 to-blue-500 text-white hover:scale-105 shadow-md transition-all">
                    <Phone className="w-4 h-4 mr-2" /> Show Phone Number
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full h-11 text-sm font-semibold border-indigo-300 text-indigo-600 hover:bg-indigo-50 transition-all"
                  >
                    <MessageSquare className="w-4 h-4 mr-2" /> Send Message
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
