import React from "react";
import { servicesData } from "@/lib/servicesData";

export default function Services() {
  const services = servicesData;

  return (
    <div className="min-h-screen bg-deep-cream py-16 md:py-24">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header Section */}
        <div className="flex flex-col justify-center items-center mb-16">
          <h3 className="text-xl md:text-2xl text-center text-warm-terracotta uppercase tracking-wide mb-2">
            Our Expertise
          </h3>
          <h2 className="text-4xl md:text-6xl font-playfair text-center text-rich-cho mb-6">
            Our Beauty Services
          </h2>
          <div className="bg-warm-terracotta h-1 w-24 rounded"></div>
        </div>

        {/* Services Grid */}
        <div className="space-y-12">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-soft-almond rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
            >
              {/* Service Header */}
              <div className="bg-rich-cho text-soft-almond p-8">
                <div className="flex items-center gap-4 mb-3">
                  <div className="text-warm-terracotta">{service.icon}</div>
                  <h3 className="text-3xl md:text-4xl font-playfair font-bold">
                    {service.title}
                  </h3>
                </div>
                <p className="text-deep-cream text-lg">{service.description}</p>
              </div>

              {/* Offerings Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-8">
                {service.offerings.map((offering, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg p-6 border-2 border-deep-cream hover:border-warm-terracotta transition-all duration-300 hover:shadow-md"
                  >
                    <h4 className="text-xl font-semibold text-rich-cho mb-2">
                      {offering.name}
                    </h4>
                    <p className="text-gray-600 text-sm mb-4 min-h-10">
                      {offering.description}
                    </p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-playfair font-bold text-warm-terracotta">
                        ₦{offering.price.toLocaleString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center bg-rich-cho text-soft-almond rounded-2xl p-12">
          <h3 className="text-3xl md:text-4xl font-playfair mb-4">
            Ready to Get Started?
          </h3>
          <p className="text-lg text-deep-cream mb-8 max-w-2xl mx-auto">
            Book your appointment today and experience the Shabie Beauty House difference.
            We&apos;re here to make you look and feel amazing!
          </p>
          <button className="px-8 py-4 bg-warm-terracotta text-soft-almond rounded-lg hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 font-semibold text-lg shadow-lg">
            Book Appointment Now
          </button>
        </div>
      </div>
    </div>
  );
}
