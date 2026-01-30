import React from "react";
import { FaCalendarAlt, FaGraduationCap, FaHome } from "react-icons/fa";
import { FaWandMagicSparkles } from "react-icons/fa6";

export default function TrustStrip() {
  const content = [
    {
      id: 1,
      icon: <FaCalendarAlt size={32} />,
      title: "Years of Experience",
      value: "Expert",
      subtitle: "Certified Artistry",
      services: [
        { name: "Makeup Consultation", amount: 15000 },
        { name: "Portfolio Shoot Makeup", amount: 25000 },
        { name: "Celebrity Glam", amount: 50000 },
      ],
    },
    {
      id: 2,
      icon: <FaWandMagicSparkles size={32} />,
      title: "Bridal Makeup",
      value: "500+",
      subtitle: "Beautiful Brides",
      services: [
        { name: "Bridal Makeup Only", amount: "80000 +" },
        { name: "Bridal + Bridal Party (5)", amount: "150000 +" },
        { name: "Full Bridal Package", amount: "250000 +" },
      ],
    },
    {
      id: 3,
      icon: <FaHome size={32} />,
      title: "Home Services",
      value: "300+",
      subtitle: "Doorstep Glam",
      services: [
        { name: "Event Makeup at Home", amount: 30000 },
        { name: "Party Makeup at Home", amount: 25000 },
        { name: "Photoshoot at Location", amount: 35000 },
      ],
    },
    {
      id: 4,
      icon: <FaGraduationCap size={32} />,
      title: "Students Trained",
      value: "150+",
      subtitle: "Skilled Artists",
      services: [
        { name: "3 Months Training", amount: 50000 },
        { name: "6 Months Training", amount: 70000 },
        { name: "Advanced Masterclass", amount: 100000 },
      ],
    },
  ];

  return (
    <div className="min-h-[80dvh] p-10 md:p-20 flex flex-col justify-center gap-10 md:gap-20">
      <div className="flex flex-col justify-center items-center">
        <h3 className="text-xl md:text-2xl text-center text-warm-terracotta">
          OUR EXPERTISE
        </h3>
        <h2 className="text-4xl md:text-6xl font-playfair text-center text-rich-cho my-2">
          Currated Treatment
        </h2>
        <div className="bg-warm-terracotta h-1 w-30 rounded mt-5"></div>
      </div>
      <div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-20"></div>
      </div>
      <div 
      className="flex flex-wrap justify-center items-center gap-6 md:gap-8"
      >
        {content.map((data) => (
          <div
            key={data.id}
            className="rounded-lg bg-soft-almond shadow-md p-8 flex flex-col items-center w-72 gap-3 hover:shadow-xl hover:scale-105 transition-all duration-300 group"
          >
            <div className="text-warm-terracotta group-hover:text-rich-cho transition-colors duration-300">
              {data.icon}
            </div>
            <h3 className="text-4xl md:text-5xl font-playfair font-bold text-rich-cho">
              {data.value}
            </h3>
            <p className="text-lg font-semibold text-rich-cho text-center">
              {data.title}
            </p>
            <p className="text-sm text-warm-terracotta text-center mb-3">
              {data.subtitle}
            </p>
            
            {/* Services List */}
            <div className="w-full border-t border-warm-terracotta pt-4">
              {data.services.map((service, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center py-2 text-sm"
                >
                  <span className="text-rich-cho font-medium">{service.name}</span>
                  <span className="text-warm-terracotta font-semibold">
                    ₦{service.amount.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
