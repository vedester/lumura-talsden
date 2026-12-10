
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Lumura Talsden | Design, Construction & Project Management",
    template: "%s | Lumura Talsden",
  },
  description:
    "Lumura Talsden delivers refined interior design, professional construction management, and comprehensive project management solutions.",
  keywords: [
    "Lumura Talsden",
    "Interior Design",
    "Bespoke Wardrobes",
    "Custom Kitchens",
    "Construction Management",
    "Project Management",
  ],
  applicationName: "Lumura Talsden",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
