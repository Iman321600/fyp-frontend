"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Wrench, Search, CheckCircle } from "lucide-react";
import dynamic from "next/dynamic";

// Dynamically import Confetti to avoid SSR issues
const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

type SearchResult = {
  exists: boolean;
  car?: {
    plate: string;
    make: string;
    status: "Inspected" | "Pending";
  };
} | null;

// Dummy database
const demoDB = [
  { plate: "ABC-123", make: "Toyota Corolla 2020", status: "Inspected" },
  { plate: "XYZ-999", make: "Honda Civic 2019", status: "Pending" },
] as const;

export default function InspectionPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResult, setSearchResult] = useState<SearchResult>(null);
  const [loading, setLoading] = useState(false);
  const [carModel, setCarModel] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (searchTerm.trim().length < 3) {
      setSearchResult(null);
      return;
    }
    const delayDebounce = setTimeout(() => {
      setLoading(true);
      setTimeout(() => {
        const car = demoDB.find(
          (c) => c.plate.toLowerCase() === searchTerm.toLowerCase()
        );
        setSearchResult(car ? { exists: true, car } : { exists: false });
        setCarModel(car?.make || "");
        setLoading(false);
      }, 400);
    }, 600);
    return () => clearTimeout(delayDebounce);
  }, [searchTerm]);

  const handleAppointmentRequest = (e: React.FormEvent) => {
    e.preventDefault(); // Prevent page from reloading
    setIsSubmitted(true);
  };

  const isDisabled =
    searchResult?.exists && searchResult.car?.status === "Inspected";

  const getResultTextColor = () => {
    if (!searchResult) return "";
    if (!searchResult.exists) return "text-red-600";
    if (searchResult.car?.status === "Inspected") return "text-green-600";
    return "text-yellow-600";
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 text-gray-800 flex items-center justify-center px-4 py-16">
      {isClient && isSubmitted && (
        <Confetti recycle={false} numberOfPieces={200} />
      )}
      <Card className="w-full max-w-5xl bg-white/80 border border-gray-200/80 rounded-2xl shadow-2xl shadow-indigo-500/10 backdrop-blur-lg animate-fadeIn">
        <CardHeader className="text-center space-y-2 p-8">
          <div className="flex justify-center">
            <div className="bg-gradient-to-r from-indigo-500 to-purple-500 p-3 rounded-full shadow-lg shadow-indigo-500/30">
              <Wrench className="h-8 w-8 text-white" />
            </div>
          </div>
          <CardTitle className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
            Book a Certified Car Inspection
          </CardTitle>
          <CardDescription className="text-gray-600 text-base">
            Get a detailed, AI-assisted report from our expert mechanics.
          </CardDescription>
        </CardHeader>

        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-10 p-8">
          {/* How It Works */}
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              How It Works
            </h2>
            {[
              {
                step: "1",
                title: "Schedule Your Appointment",
                desc: "Fill out the form with your details and preferred time.",
              },
              {
                step: "2",
                title: "Mechanic Inspects Your Car",
                desc: "Our certified mechanic will visit your location for a detailed 200+ point check.",
              },
              {
                step: "3",
                title: "Receive Your Digital Report",
                desc: "Get a professional AI-assisted report in your dashboard within 24 hours.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="flex items-start space-x-4 p-4 rounded-xl bg-gray-50/80 border border-gray-200/80 hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-300"
              >
                <div className="flex-shrink-0 bg-gradient-to-br from-indigo-500 to-purple-500 h-10 w-10 rounded-full flex items-center justify-center text-white font-bold shadow-md shadow-indigo-500/40">
                  {item.step}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Booking Form */}
          <div className="bg-gray-50/80 border border-gray-200/80 rounded-2xl p-8 shadow-lg shadow-indigo-500/10">
            {isSubmitted ? (
              <div className="text-center flex flex-col items-center justify-center h-full animate-fadeIn">
                <CheckCircle className="h-20 w-20 text-green-500 mb-4" />
                <h2 className="text-2xl font-bold text-gray-900">
                  Appointment Requested!
                </h2>
                <p className="text-gray-600 mt-2 max-w-sm">
                  Thank you! Our team will contact you shortly to confirm your
                  inspection details.
                </p>
              </div>
            ) : (
              <>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Schedule an Inspection
                </h3>
                <p className="text-gray-600 mb-6 text-sm">
                  We’ll contact you to confirm your booking details.
                </p>

                <div className="relative mb-4">
                  <Input
                    placeholder="Search by Car Plate or VIN"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="h-12 w-full text-base pl-12 rounded-lg bg-white border-gray-300 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                  />
                  <Search className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
                </div>

                {loading && (
                  <p className="text-sm text-gray-500 mb-4">
                    Checking database...
                  </p>
                )}
                {searchResult && (
                  <p
                    className={`text-sm mb-4 font-medium ${getResultTextColor()}`}
                  >
                    {searchResult.exists
                      ? searchResult.car?.status === "Inspected"
                        ? `✅ ${searchResult.car?.make} already inspected`
                        : `⚠️ ${searchResult.car?.make} pending inspection`
                      : "❌ No record found — please proceed to schedule inspection"}
                  </p>
                )}

                <form onSubmit={handleAppointmentRequest} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Full Name</Label>
                      <Input
                        placeholder="Your Name"
                        disabled={isDisabled}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Phone Number</Label>
                      <Input
                        placeholder="0300-1234567"
                        disabled={isDisabled}
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Car Make & Model</Label>
                    <Input
                      placeholder="e.g., Toyota Corolla 2022"
                      value={carModel}
                      onChange={(e) => setCarModel(e.target.value)}
                      disabled={isDisabled}
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Preferred Date</Label>
                      <Input type="date" required />
                    </div>
                    <div className="space-y-2">
                      <Label>Preferred Time</Label>
                      <Input type="time" required />
                    </div>
                  </div>
                  <Button
                    type="submit"
                    className="w-full mt-2 h-12 rounded-full text-base font-semibold bg-gradient-to-r from-indigo-500 to-purple-500 hover:scale-105 hover:shadow-lg hover:shadow-indigo-500/30 transition-all"
                    disabled={isDisabled}
                  >
                    Request Appointment
                  </Button>
                </form>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
