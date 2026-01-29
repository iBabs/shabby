import type { Metadata } from "next";
import { Ephesis, Playfair_Display, Outfit } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/layouts/Navigation";
import Footer from "@/components/layouts/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "700"],
  display: "swap",
});

const ephesis = Ephesis({
  subsets: ["latin"],
  variable: "--font-ephesis",
  weight: ["400"],
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shabie Beauty House - Professional Makeup, Bridal & Hair Services in Lagos",
  description: "Lagos-based beauty brand offering expert makeup artistry, bridal makeup, hair styling, wig installation, home services, and beauty training. Transform your look with Shabie Beauty House - where professionalism meets elegance.",
  keywords: [
    "makeup artist Lagos",
    "bridal makeup Nigeria",
    "hair styling Lagos",
    "wig installation",
    "beauty house",
    "Hair salon Lagos",
    "professional makeup services",
    "home beauty services Lagos",
    "makeup training Nigeria",
    "beauty apprenticeship Lagos",
    "wedding makeup artist",
    "event makeup",
    "photoshoot makeup",
    "Shabie Beauty House",
    "mobile beauty services",
    "makeup classes Lagos",
    "bridal hair styling"
  ],
  authors: [{ name: "Shabie Beauty House" }],
  creator: "Shabie Beauty House",
  publisher: "Shabie Beauty House",
  openGraph: {
    title: "Shabie Beauty House - Professional Beauty Services in Lagos",
    description: "Expert makeup, bridal services, hair styling, and beauty training in Lagos. Book your transformation today!",
    type: "website",
    locale: "en_NG",
    siteName: "Shabie Beauty House"
  },
  twitter: {
    card: "summary_large_image",
    title: "Shabie Beauty House - Professional Beauty Services",
    description: "Expert makeup, bridal services & hair styling in Lagos. Transform your look today!"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={` ${playfair.variable} ${ephesis.variable} ${outfit.variable} antialiased`}
      >
        <Navigation />
        {children}
        <Footer/>
      </body>
    </html>
  );
}
