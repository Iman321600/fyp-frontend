"use client";

import { useState, useEffect, ChangeEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import {
  ArrowLeft,
  ArrowRight,
  UploadCloud,
  CheckCircle,
  ShieldCheck,
  Home,
  Edit,
  Loader2,
} from "lucide-react";
import dynamic from "next/dynamic";
import { cn } from "@/lib/utils";

// Dynamically import Confetti component with SSR turned off
const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function SellPage() {
  const [step, setStep] = useState(1);
  const router = useRouter();
  const searchParams = useSearchParams();

  // Form State
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [mileage, setMileage] = useState("");
  const [price, setPrice] = useState("");
  const [engine, setEngine] = useState("");
  const [transmission, setTransmission] = useState("");
  const [fuelType, setFuelType] = useState("petrol");
  const [description, setDescription] = useState("");
  const [photos, setPhotos] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [wantsInspection, setWantsInspection] = useState(true);
  const [isClient, setIsClient] = useState(false);
  const [photoPreviews, setPhotoPreviews] = useState<string[]>([]);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    // Pre-fill form if editing from dashboard
    const makeParam = searchParams.get("make");
    if (makeParam) {
      setMake(makeParam);
      setModel(searchParams.get("model") || "");
      setYear(searchParams.get("year") || "");
      setMileage(searchParams.get("mileage") || "");
      setPrice(searchParams.get("price") || "");
    }
  }, [searchParams]);

  const steps = [
    "Basic Info",
    "Car Details",
    "Upload Photos",
    "AI Inspection",
    "Review",
    "Submit",
  ];

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);
  const goToStep = (stepNumber: number) => setStep(stepNumber);

  const handleSubmit = () => {
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
      setIsSubmitting(false);
    }, 1500);
  };

  // Effect to handle photo previews and prevent memory leaks
  useEffect(() => {
    const newPreviews = photos.map((file) => URL.createObjectURL(file));
    setPhotoPreviews(newPreviews);
    return () => {
      newPreviews.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [photos]);

  // Effect to handle post-submission logic
  useEffect(() => {
    if (submitted) {
      const timer = setTimeout(() => {
        router.push("/dashboard");
      }, 1500); // Redirect after 1.5 seconds
      return () => clearTimeout(timer);
    }
  }, [submitted, router]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-white text-gray-800 flex items-center justify-center px-4 py-12">
      {isClient && submitted && (
        <Confetti recycle={false} numberOfPieces={300} />
      )}
      <Card className="w-full max-w-3xl bg-white/80 border border-gray-200/80 rounded-2xl shadow-2xl shadow-indigo-500/10 backdrop-blur-lg animate-fadeIn">
        {/* Header + Step Indicators */}
        <CardHeader className="text-center space-y-4 p-6">
          <CardTitle className="text-3xl font-extrabold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
            {searchParams.get("make")
              ? "Edit Your Car Listing"
              : "List Your Car for Sale"}
          </CardTitle>
          <div className="flex justify-between items-start text-gray-500 text-sm pt-4">
            {steps.map((label, idx) => {
              const stepNum = idx + 1;
              const isActive = step === stepNum;
              const isCompleted = step > stepNum;
              return (
                <div key={label} className="flex-1 text-center">
                  <div className="relative">
                    <div
                      className={`w-8 h-8 mx-auto rounded-full border-2 ${
                        isActive
                          ? "border-indigo-500 bg-indigo-500 text-white font-bold"
                          : isCompleted
                          ? "border-indigo-500 bg-indigo-500 text-white"
                          : "border-gray-300 text-gray-400"
                      } flex items-center justify-center transition-all duration-300`}
                    >
                      {isCompleted ? <CheckCircle size={18} /> : stepNum}
                    </div>
                    {idx < steps.length - 1 && (
                      <div
                        className={`absolute top-1/2 left-1/2 w-full h-0.5 ${
                          isCompleted ? "bg-indigo-500" : "bg-gray-300"
                        } -translate-y-1/2 z-[-1]`}
                      />
                    )}
                  </div>
                  <p
                    className={`mt-2 text-xs font-medium ${
                      isActive || isCompleted
                        ? "text-gray-800"
                        : "text-gray-400"
                    }`}
                  >
                    {label}
                  </p>
                </div>
              );
            })}
          </div>
        </CardHeader>

        {/* Step 1: Basic Info */}
        {step === 1 && (
          <CardContent className="space-y-4 p-6 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Make</Label>
                <Input
                  value={make}
                  onChange={(e) => setMake(e.target.value)}
                  placeholder="e.g., Toyota"
                />
              </div>
              <div className="space-y-2">
                <Label>Model</Label>
                <Input
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  placeholder="e.g., Corolla"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Year</Label>
                <Input
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  type="number"
                  placeholder="e.g., 2022"
                />
              </div>
              <div className="space-y-2">
                <Label>Mileage (km)</Label>
                <Input
                  value={mileage}
                  onChange={(e) => setMileage(e.target.value)}
                  type="number"
                  placeholder="e.g., 25000"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Asking Price (PKR)</Label>
              <Input
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                type="number"
                placeholder="e.g., 5,500,000"
              />
            </div>
          </CardContent>
        )}

        {/* Step 2: Car Details */}
        {step === 2 && (
          <CardContent className="space-y-4 p-6 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Engine Size</Label>
                <Select value={engine} onValueChange={setEngine}>
                  <SelectTrigger className="bg-gray-50 border-gray-300 text-gray-800">
                    <SelectValue placeholder="Select engine size" />
                  </SelectTrigger>
                  <SelectContent className="bg-white">
                    <SelectItem value="0.8L">0.8L (800cc)</SelectItem>
                    <SelectItem value="1.0L">1.0L (1000cc)</SelectItem>
                    <SelectItem value="1.3L">1.3L (1300cc)</SelectItem>
                    <SelectItem value="1.5L">1.5L (1500cc)</SelectItem>
                    <SelectItem value="1.8L">1.8L (1800cc)</SelectItem>
                    <SelectItem value="2.0L">2.0L (2000cc)</SelectItem>
                    <SelectItem value="2.5L">2.5L (2500cc)</SelectItem>
                    <SelectItem value="3.0L+">3.0L+ (3000cc+)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Transmission</Label>
                <Select value={transmission} onValueChange={setTransmission}>
                  <SelectTrigger className="bg-gray-50 border-gray-300 text-gray-800">
                    <SelectValue placeholder="Select transmission" />
                  </SelectTrigger>
                  <SelectContent className="bg-white">
                    <SelectItem value="automatic">Automatic</SelectItem>
                    <SelectItem value="manual">Manual</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-3">
              <Label>Fuel Type</Label>
              <RadioGroup
                value={fuelType}
                onValueChange={setFuelType}
                className="flex flex-wrap gap-4 pt-2"
              >
                {["Petrol", "Diesel", "Hybrid"].map((fuel) => (
                  <div key={fuel} className="flex items-center space-x-2">
                    <RadioGroupItem value={fuel.toLowerCase()} id={fuel} />
                    <Label
                      htmlFor={fuel}
                      className="hover:text-gray-900 transition"
                    >
                      {fuel}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Add any extra details about your car..."
                className="h-24"
              />
            </div>
          </CardContent>
        )}

        {/* Step 3: Upload Photos */}
        {step === 3 && (
          <CardContent className="text-center p-6 animate-fadeIn">
            <input
              type="file"
              id="photo-upload"
              multiple
              className="hidden"
              onChange={(e) => {
                const files = e.target.files;
                if (files) {
                  setPhotos((prev) => [...prev, ...Array.from(files)]);
                  e.target.value = "";
                }
              }}
            />
            <label
              htmlFor="photo-upload"
              className="cursor-pointer border-2 border-dashed border-gray-300 rounded-2xl p-10 bg-gray-50 hover:bg-gray-100/80 transition-all duration-300 block"
            >
              <UploadCloud className="mx-auto h-10 w-10 text-indigo-500" />
              <p className="mt-4 text-gray-500 text-sm">
                Drag & drop your car photos here, or click to browse
              </p>
              <Button
                variant="outline"
                className="mt-4 border-indigo-500 text-indigo-600 hover:bg-indigo-600 hover:text-white transition-all"
              >
                Browse Files
              </Button>
            </label>
            {photos.length > 0 && (
              <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3 w-full">
                {photoPreviews.map((previewUrl, idx) => (
                  <div
                    key={idx}
                    className="relative group border rounded-lg overflow-hidden transition-transform transform hover:scale-105 hover:shadow-lg"
                  >
                    <img
                      src={previewUrl}
                      alt="car"
                      className="w-full h-24 object-cover"
                    />
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() =>
                        setPhotos((prev) => prev.filter((_, i) => i !== idx))
                      }
                      className="absolute top-1 right-1 h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition"
                    >
                      X
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        )}

        {/* Step 4: AI Inspection */}
        {step === 4 && (
          <CardContent className="space-y-6 p-6 animate-fadeIn text-center">
            <ShieldCheck className="mx-auto h-14 w-14 text-indigo-500" />
            <h2 className="text-xl font-bold text-gray-900">
              Get AI-Verified!
            </h2>
            <p className="text-gray-600 max-w-md mx-auto text-sm">
              Verified listings sell 70% faster and for a better price. Let our
              experts inspect your car and provide a certified report.
            </p>
            <div
              onClick={() => setWantsInspection(!wantsInspection)}
              className={cn(
                "p-4 rounded-lg border-2 cursor-pointer transition-all",
                wantsInspection
                  ? "bg-indigo-50 border-indigo-500"
                  : "bg-gray-50 border-gray-300 hover:border-gray-400"
              )}
            >
              <div className="flex items-center">
                <Checkbox
                  checked={wantsInspection}
                  id="inspection-check"
                  className="mr-4"
                />
                <Label
                  htmlFor="inspection-check"
                  className="text-base font-semibold cursor-pointer"
                >
                  Yes, I want to book a certified inspection.
                </Label>
              </div>
            </div>
          </CardContent>
        )}

        {/* Step 5: Review Details */}
        {step === 5 && (
          <CardContent className="p-6 animate-fadeIn">
            <div className="space-y-6">
              <div className="border-b pb-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-lg font-semibold text-gray-800">
                    Basic Information
                  </h3>
                  <Button variant="ghost" size="sm" onClick={() => goToStep(1)}>
                    <Edit className="mr-2 h-4 w-4" />
                    Edit
                  </Button>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Make:</span>
                    <span className="font-semibold">{make}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Model:</span>
                    <span className="font-semibold">{model}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Year:</span>
                    <span className="font-semibold">{year}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Mileage:</span>
                    <span className="font-semibold">{mileage} km</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Price:</span>
                    <span className="font-semibold">
                      PKR{" "}
                      {new Intl.NumberFormat("en-IN").format(parseInt(price))}
                    </span>
                  </div>
                </div>
              </div>
              <div className="border-b pb-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-lg font-semibold text-gray-800">
                    Car Details
                  </h3>
                  <Button variant="ghost" size="sm" onClick={() => goToStep(2)}>
                    <Edit className="mr-2 h-4 w-4" />
                    Edit
                  </Button>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Engine:</span>
                    <span className="font-semibold">{engine}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Transmission:</span>
                    <span className="font-semibold capitalize">
                      {transmission}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Fuel Type:</span>
                    <span className="font-semibold capitalize">{fuelType}</span>
                  </div>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-lg font-semibold text-gray-800">
                    Photos & Inspection
                  </h3>
                  <Button variant="ghost" size="sm" onClick={() => goToStep(3)}>
                    <Edit className="mr-2 h-4 w-4" />
                    Edit
                  </Button>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>AI Inspection:</span>
                    <span className="font-semibold">
                      {wantsInspection ? "Requested" : "Skipped"}
                    </span>
                  </div>
                </div>
                {photos.length > 0 && (
                  <div className="mt-2">
                    <div className="grid grid-cols-4 gap-2">
                      {photoPreviews.map((previewUrl, idx) => (
                        <img
                          key={idx}
                          src={previewUrl}
                          alt="car"
                          className="w-full h-20 object-cover rounded-md"
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        )}

        {/* Step 6: Submit */}
        {step === 6 && (
          <CardContent className="p-8 animate-fadeIn relative">
            {submitted ? (
              <>
                {isClient && <Confetti recycle={false} numberOfPieces={300} />}
                <div className="flex flex-col items-center text-center space-y-4">
                  <CheckCircle className="h-16 w-16 text-green-500" />
                  <h2 className="text-2xl font-bold text-gray-900">
                    Submitted Successfully! 🚗
                  </h2>
                  <p className="text-gray-600 max-w-md">
                    Your listing is under review. You will be redirected to your
                    dashboard shortly.
                  </p>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center text-center space-y-4">
                <h2 className="text-xl font-bold">Ready to Submit?</h2>
                <p className="text-gray-600 text-sm">
                  Click below to finalize your listing for approval.
                </p>
                <Button
                  size="lg"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="rounded-full bg-gradient-to-r from-green-500 to-emerald-500 hover:opacity-90 transition-all text-white"
                >
                  {isSubmitting ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <CheckCircle className="mr-2 h-4 w-4" />
                  )}
                  {isSubmitting ? "Submitting..." : "Submit for Approval"}
                </Button>
              </div>
            )}
          </CardContent>
        )}

        {/* Navigation */}
        <CardFooter className="flex justify-between items-center border-t bg-gray-50/50 rounded-b-2xl px-6 py-3">
          {step === 1 ? (
            <Button variant="outline" onClick={() => router.back()}>
              <Home className="mr-2 h-4 w-4" /> Back to Home
            </Button>
          ) : step < 6 && !submitted ? (
            <Button variant="outline" onClick={prevStep}>
              <ArrowLeft className="mr-2 h-4 w-4" /> Previous
            </Button>
          ) : (
            <div></div>
          )}

          {step < 5 && !submitted && (
            <Button
              onClick={nextStep}
              className="ml-auto rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 hover:opacity-90 transition-all"
            >
              Next <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          )}
          {step === 5 && !submitted && (
            <Button
              onClick={nextStep}
              className="ml-auto rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 hover:opacity-90 transition-all"
            >
              Proceed to Submit <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          )}
        </CardFooter>
      </Card>
    </main>
  );
}
