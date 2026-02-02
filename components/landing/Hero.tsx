"use client";

import Link from "next/link";
import React from "react";
import { FaCalendarCheck } from "react-icons/fa";
import { FaWandSparkles } from "react-icons/fa6";
import ParallaxSection from "../ui/ParallaxSection";

export default function Hero() {
  return (
    <ParallaxSection
      imageSrc="/imgs/shop-right.jpeg"
      imageAlt="Shabie Beauty House"
      height="h-screen"
      overlayOpacity={50}
      speed={0.5}
    >
      <div className="flex flex-col mx-auto justify-center items-center text-center px-4 h-full md:w-2/3 md:mx-auto">
        <h1 className="text-5xl md:text-7xl font-playfair text-soft-almond mb-4 animate-fade-in">
          Enhancing Beauty & Creating Confidence.
        </h1>
        <h2 className="text-xl sm:text-2xl font-outfit text-deep-cream animate-fade-in-delay font-thin">
          Professional makeup artistry for brides, events, photoshoots, and
          everyday glam; available across Lagos and beyond.
        </h2>

        <div className="flex flex-col sm:flex-row gap-4 my-8 w-full sm:w-auto animate-slide-up">
          <Link
            href="/services"
            className="block px-8 py-3 bg-warm-terracotta text-soft-almond rounded-lg hover:bg-rich-cho transition-all duration-300 transform hover:scale-105 hover:shadow-lg text-center font-semibold"
          >
            <FaWandSparkles className="inline mr-2" />
            Explore Services
          </Link>
          <Link
            href="https://wa.me/2348124423047?text=Hi%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20Shabie%20Beauty%20House."
            className="block px-8 py-3 border-2 border-warm-terracotta text-soft-almond rounded-lg hover:bg-warm-terracotta transition-all duration-300 transform hover:scale-105 hover:shadow-lg text-center font-semibold"
          >
            <FaCalendarCheck className="inline mr-2" />
            Book Appointment
          </Link>
        </div>
      </div>
    </ParallaxSection>
  );
}
