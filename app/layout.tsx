import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Mallondri - Laundry Service Premium | Cuci Kiloan, Satuan & Karpet",
  description: "Layanan laundry premium dengan pickup gratis, layanan cepat, dan ramah lingkungan. Cuci kiloan, satuan, karpet, dan berbagai jenis pakaian dengan kualitas terbaik.",
  keywords: "laundry, cuci pakaian, laundry kiloan, laundry satuan, cuci karpet, jasa laundry, pickup gratis",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
