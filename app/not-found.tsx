import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaHome, FaEnvelope } from "react-icons/fa";

export default function not_found() {
  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-8 sm:px-6 lg:px-8">
      <div className="max-w-2xl w-full text-center space-y-6 sm:space-y-8">
        {/* Logo/Image */}
        <div className="flex justify-center animate-slide-up">
          <Image
            src="/brand_images/shabie_plain_nobg.png"
            alt="404 Not Found"
            width={300}
            height={300}
            className="w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 object-contain"
            priority
          />
        </div>

        {/* Text Content */}
        <div className="space-y-3 sm:space-y-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-rich-cho font-playfair">
            404 - Page Not Found
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-warm-terracotta max-w-md mx-auto px-4">
            Oops! The page you are looking for seems to have wandered off.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
          <Link 
            href="/" 
            className="w-full sm:w-auto border-2 border-rich-cho rounded-lg py-3 px-6 sm:px-8 flex items-center justify-center gap-2 hover:bg-rich-cho hover:text-deep-cream transition-all duration-300 font-medium text-sm sm:text-base"
          >
            <FaHome size={20} />
            Go back to Home
          </Link>
          <Link 
            href="/contact" 
            className="w-full sm:w-auto bg-warm-terracotta text-white rounded-lg py-3 px-6 sm:px-8 flex items-center justify-center gap-2 hover:bg-opacity-90 transition-all duration-300 font-medium text-sm sm:text-base"
          >
            <FaEnvelope size={18} />
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
