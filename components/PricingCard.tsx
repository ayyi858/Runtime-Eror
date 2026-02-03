"use client";

import { useRef, useEffect } from "react";
import { Check } from "lucide-react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface PricingCardProps {
  name: string;
  price: string;
  period: string;
  features: string[];
  popular?: boolean;
  delay?: number;
}

export default function PricingCard({
  name,
  price,
  period,
  features,
  popular = false,
  delay = 0,
}: PricingCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    gsap.fromTo(
      card,
      {
        opacity: 0,
        y: 50,
        scale: 0.95,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        delay: delay * 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      }
    );
  }, [delay]);

  return (
    <div
      ref={cardRef}
      className={`relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 ${
        popular
          ? "border-blue-500 scale-105 md:scale-110"
          : "border-slate-200 hover:border-blue-300"
      }`}
    >
      {popular && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <span className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-1 rounded-full text-sm font-semibold">
            Paling Populer
          </span>
        </div>
      )}
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-slate-900 mb-2">{name}</h3>
        <div className="flex items-baseline justify-center">
          <span className="text-4xl font-bold text-slate-900">{price}</span>
          <span className="text-slate-600 ml-2">{period}</span>
        </div>
      </div>
      <ul className="space-y-4 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start">
            <Check className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
            <span className="text-slate-700">{feature}</span>
          </li>
        ))}
      </ul>
      <Link
        href="#order"
        className={`block w-full text-center py-3 rounded-full font-semibold transition-all duration-200 ${
          popular
            ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 transform hover:scale-105"
            : "bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-600 border-2 border-slate-200 hover:border-blue-300"
        }`}
      >
        Pilih Paket
      </Link>
    </div>
  );
}
