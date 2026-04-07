import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Toaster } from "@/components/ui/sonner";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Lagos Carbon | Africa's First Environmental Market",
    template: "%s | Lagos Carbon",
  },
  description:
    "Lagos Carbon operates Africa's first compliance-driven Environmental Market — issuing Article 6-aligned carbon credits across solar, waste-to-energy, clean cooking, and transport projects in Lagos State.",
  keywords: [
    "Lagos Carbon",
    "Africa environmental market",
    "carbon credits Nigeria",
    "Article 6 Paris Agreement",
    "LASEPA",
  ],
  openGraph: {
    title: "Lagos Carbon | Africa's First Environmental Market",
    description:
      "A compliance-driven carbon credit market transforming Lagos State's 40M-tonne CO₂ challenge into investment opportunity.",
    locale: "en_NG",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="font-body min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
