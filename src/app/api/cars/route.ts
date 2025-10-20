import { NextResponse } from "next/server";

const carListings = [
  {
    id: 1,
    make: "Toyota",
    model: "Corolla",
    year: 2022,
    price: "5500000",
    mileage: "15000",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1616421233880-082b24a3f1c0?q=80&w=2940&auto=format&fit=crop",
    aiPrice: "5450000",
    transmission: "Automatic",
    fuelType: "Petrol",
  },
  {
    id: 2,
    make: "Honda",
    model: "Civic",
    year: 2021,
    price: "6200000",
    mileage: "25000",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=2940&auto=format&fit=crop",
    aiPrice: "6100000",
    transmission: "Automatic",
    fuelType: "Petrol",
  },
  {
    id: 3,
    make: "Suzuki",
    model: "Alto",
    year: 2023,
    price: "2800000",
    mileage: "5000",
    verified: false,
    image:
      "https://images.unsplash.com/photo-1627059129995-25c8b746a1a6?q=80&w=2940&auto=format&fit=crop",
    aiPrice: "2850000",
    transmission: "Manual",
    fuelType: "Petrol",
  },
  {
    id: 4,
    make: "Kia",
    model: "Sportage",
    year: 2022,
    price: "7800000",
    mileage: "18000",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1617469737323-95213c491b6e?q=80&w=2864&auto-format&fit=crop",
    aiPrice: "7900000",
    transmission: "Automatic",
    fuelType: "Petrol",
  },
  {
    id: 5,
    make: "Hyundai",
    model: "Tucson",
    year: 2023,
    price: "8200000",
    mileage: "12000",
    verified: true,
    image:
      "https://images.unsplash.com/photo-1617469737303-333553229a42?q=80&w=2940&auto-format&fit=crop",
    aiPrice: "8150000",
    transmission: "Automatic",
    fuelType: "Petrol",
  },
];

export async function GET(request: Request) {
  return NextResponse.json(carListings);
}
