import React from "react";
import Link from "next/link";
import {
  FaWhatsapp,
  FaPhone,
  FaInstagram,
  FaCheckCircle,
} from "react-icons/fa";

export default function CTASection() {
  const bookingSteps = [
    {
      step: 1,
      title: "Contact us via WhatsApp or Phone",
      icon: <FaWhatsapp size={32} />,
    },
    {
      step: 2,
      title: "Discuss your service needs",
      icon: <FaCheckCircle size={32} />,
    },
    {
      step: 3,
      title: "Confirm booking with a deposit",
      icon: <FaCheckCircle size={32} />,
    },
    {
      step: 4,
      title: "Get professionally styled ✨",
      icon: <FaCheckCircle size={32} />,
    },
  ];

  return (
    <div className="bg-deep-cream">
      {/* How to Book Section */}
      <div className="py-16 md:py-24">
        <div className="container mx-auto px-6 md:px-12">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h3 className="text-xl md:text-2xl text-warm-terracotta uppercase tracking-wide mb-2">
              Easy Booking
            </h3>
            <h2 className="text-4xl md:text-6xl font-playfair text-rich-cho mb-6">
              Simple Booking Process
            </h2>
            <div className="bg-warm-terracotta h-1 w-24 rounded mx-auto"></div>
          </div>

          {/* Booking Steps */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {bookingSteps.map((item) => (
              <div
                key={item.step}
                className="bg-soft-almond rounded-lg p-8 text-center shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <div className="bg-warm-terracotta text-soft-almond w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <div className="text-rich-cho mb-4 flex justify-center">
                  {item.icon}
                </div>
                <p className="text-rich-cho font-medium text-lg">
                  {item.title}
                </p>
              </div>
            ))}
          </div>

          {/* Contact Info */}
          <div className="flex flex-col md:flex-row justify-center items-center gap-6 text-center">
            <a
              href="tel:08124423047"
              className="flex items-center gap-3 bg-rich-cho text-soft-almond px-6 py-4 rounded-lg hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              <FaPhone size={20} />
              <span className="font-semibold">Call: 08124423047</span>
            </a>
            <a
              href="https://wa.me/2348124423047"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-green-600 text-white px-6 py-4 rounded-lg hover:bg-green-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              <FaWhatsapp size={20} />
              <span className="font-semibold">WhatsApp: 08124423047</span>
            </a>
            <a
              href="https://instagram.com/shabie_beauty_house"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-linear-to-r from-purple-500 to-pink-500 text-white px-6 py-4 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              <FaInstagram size={20} />
              <span className="font-semibold">@shabie_beauty_house</span>
            </a>
          </div>
        </div>
      </div>

      {/* Final CTA Section */}
      <div className="bg-rich-cho text-soft-almond py-16 md:py-20">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <h2 className="text-4xl md:text-6xl font-playfair mb-6 leading-tight">
            Ready to Look Your Best?
          </h2>
          <p className="text-lg md:text-xl text-deep-cream mb-4 max-w-3xl mx-auto leading-relaxed">
            Whether it&apos;s your big day, an event, or a professional shoot —
            Shabie Beauty House is here to deliver flawless results.
          </p>
          <p className="text-base md:text-lg text-soft-almond mb-8 max-w-2xl mx-auto">
            Book your session today and experience beauty done right.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/book-appointment"
              className="bg-warm-terracotta text-soft-almond px-10 py-4 rounded-lg font-semibold text-lg hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 shadow-xl"
            >
              Book Now →
            </Link>
            <Link
              href="/services"
              className="border-2 border-warm-terracotta text-soft-almond px-10 py-4 rounded-lg font-semibold text-lg hover:bg-warm-terracotta transition-all duration-300 transform hover:scale-105"
            >
              View Services
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
