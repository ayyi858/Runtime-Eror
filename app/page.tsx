"use client";

import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import FeatureCard from "@/components/FeatureCard";
import PricingCard from "@/components/PricingCard";
import StepCard from "@/components/StepCard";
import {
  Shirt,
  ShirtIcon,
  Layers,
  Flame,
  Truck,
  Zap,
  Leaf,
  Shield,
  Phone,
  Package,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  useEffect(() => {
    // Smooth scroll for anchor links
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const link = target.closest("a[href^='#']");
      if (link) {
        const href = link.getAttribute("href");
        if (href && href.startsWith("#")) {
          e.preventDefault();
          const targetId = href.substring(1);
          const targetElement = document.getElementById(targetId);
          if (targetElement) {
            targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }
      }
    };

    document.addEventListener("click", handleAnchorClick);
    return () => document.removeEventListener("click", handleAnchorClick);
  }, []);

  const services = [
    {
      icon: Shirt,
      title: "Cuci Kiloan",
      description: "Layanan cuci pakaian per kilogram dengan harga terjangkau dan kualitas terjamin.",
      features: [
        "Cuci dengan deterjen premium",
        "Setrika rapi dan rapi",
        "Pengemasan rapi",
        "Minimal 3 kg",
      ],
    },
    {
      icon: ShirtIcon,
      title: "Cuci Satuan",
      description: "Perawatan khusus untuk pakaian spesial seperti jas, gaun, dan pakaian premium.",
      features: [
        "Perawatan khusus per item",
        "Cuci dry clean",
        "Setrika profesional",
        "Pengemasan premium",
      ],
    },
    {
      icon: Layers,
      title: "Cuci Karpet",
      description: "Layanan cuci karpet dengan teknologi modern untuk hasil maksimal dan tahan lama.",
      features: [
        "Cuci dengan mesin khusus",
        "Pengeringan sempurna",
        "Anti jamur dan bau",
        "Berbagai ukuran karpet",
      ],
    },
    {
      icon: Flame,
      title: "Setrika Saja",
      description: "Layanan setrika cepat untuk pakaian yang sudah dicuci sendiri.",
      features: [
        "Setrika profesional",
        "Hasil rapi dan licin",
        "Layanan cepat",
        "Harga terjangkau",
      ],
    },
  ];

  const features = [
    {
      icon: Truck,
      title: "Pickup Gratis",
      description: "Kami menjemput pakaian Anda langsung dari rumah tanpa biaya tambahan.",
    },
    {
      icon: Zap,
      title: "Layanan Cepat",
      description: "Proses cuci dan setrika cepat, selesai dalam 24-48 jam sesuai kebutuhan.",
    },
    {
      icon: Leaf,
      title: "Ramah Lingkungan",
      description: "Menggunakan deterjen ramah lingkungan dan proses yang eco-friendly.",
    },
    {
      icon: Shield,
      title: "Terpercaya",
      description: "Lebih dari 10.000 pelanggan puas dengan layanan kami yang profesional.",
    },
  ];

  const pricingPlans = [
    {
      name: "Paket Basic",
      price: "Rp 8.000",
      period: "/kg",
      features: [
        "Cuci & Setrika",
        "Pengemasan Standar",
        "Minimal 3 kg",
        "Waktu 2-3 hari",
      ],
    },
    {
      name: "Paket Premium",
      price: "Rp 12.000",
      period: "/kg",
      features: [
        "Cuci & Setrika Premium",
        "Pengemasan Premium",
        "Minimal 5 kg",
        "Waktu 1-2 hari",
        "Pickup Gratis",
      ],
      popular: true,
    },
    {
      name: "Paket Express",
      price: "Rp 15.000",
      period: "/kg",
      features: [
        "Cuci & Setrika Express",
        "Pengemasan Premium",
        "Minimal 3 kg",
        "Waktu 24 jam",
        "Pickup Gratis",
        "Prioritas Layanan",
      ],
    },
  ];

  const steps = [
    {
      step: 1,
      icon: Phone,
      title: "Pesan via WhatsApp",
      description: "Hubungi kami melalui WhatsApp atau telepon untuk memesan layanan. Tim kami siap membantu Anda.",
    },
    {
      step: 2,
      icon: Truck,
      title: "Pickup Gratis",
      description: "Kami akan menjemput pakaian Anda di lokasi yang telah disepakati tanpa biaya tambahan.",
    },
    {
      step: 3,
      icon: Package,
      title: "Proses Cuci",
      description: "Pakaian Anda akan dicuci dengan standar tinggi, disetrika rapi, dan dikemas dengan baik.",
    },
    {
      step: 4,
      icon: CheckCircle,
      title: "Pengiriman",
      description: "Pakaian bersih dan rapi akan dikirim kembali ke alamat Anda sesuai jadwal yang disepakati.",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        {/* Hero Section */}
        <Hero />

        {/* Services Section */}
        <section id="services" className="py-24 bg-slate-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                Layanan Kami
              </h2>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                Berbagai layanan laundry berkualitas untuk memenuhi kebutuhan Anda
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {services.map((service, index) => (
                <ServiceCard
                  key={index}
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                  features={service.features}
                  delay={index}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                Mengapa Pilih Mallondri?
              </h2>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                Keunggulan yang membuat kami berbeda dari yang lain
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <FeatureCard
                  key={index}
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                  delay={index}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-24 bg-gradient-to-br from-blue-50 to-slate-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                Paket Harga
              </h2>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                Pilih paket yang sesuai dengan kebutuhan Anda
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {pricingPlans.map((plan, index) => (
                <PricingCard
                  key={index}
                  name={plan.name}
                  price={plan.price}
                  period={plan.period}
                  features={plan.features}
                  popular={plan.popular}
                  delay={index}
                />
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-24 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                Cara Kerja
              </h2>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                Proses yang mudah dan cepat untuk mendapatkan pakaian bersih
              </p>
            </div>
            <div className="max-w-4xl mx-auto space-y-8">
              {steps.map((step, index) => (
                <StepCard
                  key={index}
                  step={step.step}
                  icon={step.icon}
                  title={step.title}
                  description={step.description}
                  delay={index}
                />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section id="order" className="py-24 bg-gradient-to-r from-blue-600 to-blue-800">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center text-white">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Siap Memulai?
              </h2>
              <p className="text-xl mb-10 text-blue-100">
                Pesan layanan laundry Anda sekarang dan nikmati pakaian bersih dengan mudah
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group px-8 py-4 bg-white text-blue-600 rounded-full font-semibold text-lg hover:bg-blue-50 transform hover:scale-105 transition-all duration-200 shadow-xl hover:shadow-2xl flex items-center space-x-2"
                >
                  <Phone className="w-5 h-5" />
                  <span>WhatsApp Kami</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="tel:+6281234567890"
                  className="px-8 py-4 bg-blue-700 text-white rounded-full font-semibold text-lg border-2 border-blue-500 hover:bg-blue-600 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  Telepon Sekarang
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
