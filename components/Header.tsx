"use client";

import { useState, useEffect } from "react";
import { Menu, X, Phone, Mail } from "lucide-react";
import Link from "next/link";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-md"
          : "bg-white/80 backdrop-blur-sm"
      }`}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center transform group-hover:scale-110 transition-transform">
              <span className="text-white font-bold text-xl">M</span>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              Mallondri
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="#services"
              className="text-slate-700 hover:text-blue-600 font-medium transition-colors"
            >
              Layanan
            </Link>
            <Link
              href="#features"
              className="text-slate-700 hover:text-blue-600 font-medium transition-colors"
            >
              Keunggulan
            </Link>
            <Link
              href="#pricing"
              className="text-slate-700 hover:text-blue-600 font-medium transition-colors"
            >
              Harga
            </Link>
            <Link
              href="#how-it-works"
              className="text-slate-700 hover:text-blue-600 font-medium transition-colors"
            >
              Cara Kerja
            </Link>
            <div className="flex items-center space-x-4 pl-4 border-l border-slate-200">
              <a
                href="tel:+6281234567890"
                className="flex items-center space-x-2 text-slate-700 hover:text-blue-600 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span className="text-sm font-medium">Hubungi Kami</span>
              </a>
              <Link
                href="#order"
                className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-full font-semibold hover:from-blue-700 hover:to-blue-800 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Pesan Sekarang
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-slate-700 hover:text-blue-600 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-200 animate-in slide-in-from-top">
            <div className="flex flex-col space-y-4">
              <Link
                href="#services"
                className="text-slate-700 hover:text-blue-600 font-medium transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Layanan
              </Link>
              <Link
                href="#features"
                className="text-slate-700 hover:text-blue-600 font-medium transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Keunggulan
              </Link>
              <Link
                href="#pricing"
                className="text-slate-700 hover:text-blue-600 font-medium transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Harga
              </Link>
              <Link
                href="#how-it-works"
                className="text-slate-700 hover:text-blue-600 font-medium transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Cara Kerja
              </Link>
              <a
                href="tel:+6281234567890"
                className="flex items-center space-x-2 text-slate-700 hover:text-blue-600 transition-colors py-2"
              >
                <Phone className="w-4 h-4" />
                <span className="font-medium">Hubungi Kami</span>
              </a>
              <Link
                href="#order"
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-full font-semibold text-center hover:from-blue-700 hover:to-blue-800 transition-all"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Pesan Sekarang
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
