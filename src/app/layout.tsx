import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer"; // <-- 1. Import Karein

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AutoSense - AI Powered Car Marketplace",
  description: "The smart way to buy and sell verified cars.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer /> {/* <-- 2. Yahan Add Karein */}
        </div>
      </body>
    </html>
  );
}
