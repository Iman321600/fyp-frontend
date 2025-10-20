import { NextResponse } from "next/server";

const carListings = [
  {
    id: 1,
    make: "Toyota",
    model: "Corolla",
    year: 2022,
    price: "5,500,000",
    mileage: "15,000 km",
    verified: true,
    images: [
      "https://images.unsplash.com/photo-1616421233880-082b24a3f1c0?q=80&w=2940&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1511919884226-c37f6639082d?q=80&w=2940&auto=format&fit=crop",
    ],
    fuelType: "Petrol",
    transmission: "Automatic",
    engineSize: "1.8L",
    location: "Lahore",
    features: ["Air Conditioning", "Alloy Rims"],
    seller: { name: "Ali Hassan" },
  },
  {
    id: 2,
    make: "Honda",
    model: "Civic",
    year: 2021,
    price: "6,200,000",
    mileage: "25,000 km",
    verified: true,
    images: [
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=2940&auto=format&fit=crop",
    ],
    fuelType: "Petrol",
    transmission: "Automatic",
    engineSize: "1.8L",
    location: "Karachi",
    features: ["Sunroof", "Navigation"],
    seller: { name: "Fatima Khan" },
  },
  {
    id: 3,
    make: "Suzuki",
    model: "Alto",
    year: 2023,
    price: "2,800,000",
    mileage: "5,000 km",
    verified: false,
    images: [
      "https://images.unsplash.com/photo-1627059129995-25c8b746a1a6?q=80&w=2940&auto=format&fit=crop",
    ],
    fuelType: "Petrol",
    transmission: "Manual",
    engineSize: "0.6L",
    location: "Islamabad",
    features: ["Immobilizer Key"],
    seller: { name: "Ahmed Raza" },
  },
  {
    id: 4,
    make: "Kia",
    model: "Sportage",
    year: 2022,
    price: "7,800,000",
    mileage: "18,000 km",
    verified: true,
    images: [
      "https://images.unsplash.com/photo-1617469737323-95213c491b6e?q=80&w=2864&auto-format&fit=crop",
    ],
    fuelType: "Petrol",
    transmission: "Automatic",
    engineSize: "2.0L",
    location: "Lahore",
    features: ["Panoramic Roof", "Push Start"],
    seller: { name: "Saad Sheikh" },
  },
  {
    id: 5,
    make: "Hyundai",
    model: "Tucson",
    year: 2023,
    price: "8,200,000",
    mileage: "12,000 km",
    verified: true,
    images: [
      "https://images.unsplash.com/photo-1617469737303-333553229a42?q=80&w=2940&auto=format&fit=crop",
    ],
    fuelType: "Petrol",
    transmission: "Automatic",
    engineSize: "2.0L",
    location: "Faisalabad",
    features: ["Ventilated Seats", "Wireless Charging"],
    seller: { name: "Zainab Malik" },
  },
];

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const carId = parseInt(params.id, 10);
  const car = carListings.find((c) => c.id === carId);

  if (car) {
    return NextResponse.json(car);
  } else {
    return NextResponse.json({ error: "Car not found" }, { status: 404 });
  }
}
