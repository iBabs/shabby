import {  FaHome, FaGraduationCap } from "react-icons/fa";
import { FaWandMagicSparkles, FaScissors } from "react-icons/fa6";
import { JSX } from "react";

export interface ServiceOffering {
  name: string;
  price: number | string;
  description: string;
}

export interface Service {
  id: number;
  title: string;
  icon: JSX.Element;
  description: string;
  offerings: ServiceOffering[];
}

export const servicesData: Service[] = [
  {
    id: 1,
    title: "Makeup Services",
    icon: <FaWandMagicSparkles size={40} />,
    description: "Professional makeup artistry for every occasion",
    offerings: [
      { name: "Everyday Glam", price: 15000, description: "Natural, polished look for daily elegance" },
      { name: "Event Makeup", price: 30000, description: "Stunning looks for parties and events" },
      { name: "Bridal Makeup", price: "80,000 - 250,000 +", description: "Flawless bridal beauty that lasts" },
      { name: "Photoshoots & Special Occasions", price: 35000, description: "Camera-ready perfection" },
    ],
  },
  {
    id: 2,
    title: "Hair Services",
    icon: <FaScissors size={40} />,
    description: "Expert hair styling for all hair types",
    offerings: [
      { name: "Hair Styling", price: 20000, description: "Beautiful styles for any occasion" },
      { name: "Wig Installation", price: 25000, description: "Professional wig fitting and styling" },
      { name: "Bridal Hair Styling", price: "60,000 - 100,000", description: "Elegant bridal hair designs" },
    ],
  },
  {
    id: 3,
    title: "Home Services",
    icon: <FaHome size={40} />,
    description: "We come to you for convenience and comfort",
    offerings: [
      { name: "Home Makeup Session", price: 30000, description: "Professional makeup at your doorstep" },
      { name: "Home Hair Styling", price: 25000, description: "Expert hair styling at your location" },
      { name: "Full Glam Package (Home)", price: 50000, description: "Complete makeup & hair at home" },
    ],
  },
  {
    id: 4,
    title: "Training & Apprenticeship",
    icon: <FaGraduationCap size={40} />,
    description: "Hands-on beauty training for beginners and professionals",
    offerings: [
      { name: "3 Months Training", price: 50000, description: "Foundation course in makeup artistry" },
      { name: "6 Months Training", price: 70000, description: "Comprehensive beauty training program" },
      { name: "Advanced Masterclass", price: 100000, description: "Expert-level techniques and business skills" },
    ],
  },
];
