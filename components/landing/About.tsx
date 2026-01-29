import Image from "next/image";
import React from "react";
import { FaLocationDot } from "react-icons/fa6";


export default function About() {
  return (
    <div className="bg-rich-cho py-16 md:py-24">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Section */}
          <div className="relative h-100 md:h-150 rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="/imgs/work-01.jpeg"
              alt="Shabie Beauty House Make Up Artistry"
              fill
              className="object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          {/* Content Section */}
          <div className="space-y-6">
            <div>
              <h3 className="text-warm-terracotta text-lg md:text-xl font-semibold mb-2 uppercase tracking-wide">
                About Us
              </h3>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-playfair text-soft-almond mb-6 leading-tight">
                Who We Are
              </h2>
              <div className="bg-warm-terracotta h-1 w-20 rounded mb-6"></div>
            </div>

            <p className="text-soft-almond text-lg md:text-xl leading-relaxed font-light">
              Shabie Beauty House is a Lagos-based beauty brand specializing in
              professional makeup, hair styling, and bridal beauty services.
              With years of hands-on experience, we are committed to helping our
              clients look and feel their absolute best — whether it&apos;s for a
              special occasion or everyday elegance.
            </p>

            <p className="text-deep-cream text-base md:text-lg leading-relaxed">
              We also offer flexible home services and training opportunities
              for aspiring makeup artists, ensuring beauty expertise is
              accessible to all.
            </p>

            <div className="flex items-center gap-3 text-warm-terracotta pt-4">
              <FaLocationDot className="text-xl" />
              <p className="text-soft-almond text-base md:text-lg">
                <span className="font-semibold">Location:</span> Lagos State
                <span className="text-deep-cream ml-2">(Available to travel)</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
