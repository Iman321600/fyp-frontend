import { Car, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#1a1a1a] to-[#0d0d0d] text-gray-300 border-t border-gray-800">
      <div className="container mx-auto py-12 px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Section */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <Car className="h-8 w-8 text-[#3B82F6]" />
              <span className="text-2xl font-bold text-white tracking-wide">
                AutoSense
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              The most trusted AI-powered marketplace for buying and selling
              verified used cars in Pakistan.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {[
                { name: "Buy a Car", href: "/buy" },
                { name: "Sell Your Car", href: "/sell" },
                { name: "Find a Mechanic", href: "/mechanics" },
                { name: "About Us", href: "/about" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-[#3B82F6] transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-bold text-white mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              {[
                { name: "Privacy Policy", href: "/privacy" },
                { name: "Terms of Service", href: "/terms" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-[#3B82F6] transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="font-bold text-white mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <div className="flex items-center text-gray-400">
                  <MapPin className="h-4 w-4 mr-2 text-[#3B82F6]" />
                  Lahore, Pakistan
                </div>
              </li>
              <li>
                <a
                  href="tel:+923001234567"
                  className="flex items-center text-gray-400 hover:text-[#3B82F6] transition-colors duration-300"
                >
                  <Phone className="h-4 w-4 mr-2 text-[#3B82F6]" />
                  +92 300 1234567
                </a>
              </li>
              <li>
                <a
                  href="mailto:support@autosense.pk"
                  className="flex items-center text-gray-400 hover:text-[#3B82F6] transition-colors duration-300"
                >
                  <Mail className="h-4 w-4 mr-2 text-[#3B82F6]" />
                  support@autosense.pk
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          <p>
            &copy; {new Date().getFullYear()}{" "}
            <span className="text-[#3B82F6] font-semibold">AutoSense</span>. All
            Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
