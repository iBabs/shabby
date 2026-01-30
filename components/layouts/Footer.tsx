import React from "react";
import Link from "next/link";
import { FaWhatsapp, FaTiktok, FaInstagram, FaHeart } from "react-icons/fa";
import Image from "next/image";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
  ];

  const socialLinks = [
    {
      name: "WhatsApp",
      href: "https://wa.me/2348123456789",
      icon: <FaWhatsapp size={24} />,
      color: "hover:text-green-500",
    },
    {
      name: "TikTok",
      href: "https://tiktok.com/@shabie_beauty_house",
      icon: <FaTiktok size={24} />,
      color: "hover:text-pink-500",
    },
    {
      name: "Instagram",
      href: "https://instagram.com/shabie_beauty_house",
      icon: <FaInstagram size={24} />,
      color: "hover:text-pink-600",
    },
  ];

  return (
    <footer className="bg-rich-cho text-soft-almond">
      <div className="container mx-auto px-6 md:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="mb-4">
              <Image
                src="/brand_images/shabie_nobg.png"
                alt="Shabie Beauty House Logo"
                width={150}
                height={70}
                className="w-auto brightness-200"
              />
            </div>
            <p className="text-deep-cream text-sm leading-relaxed">
              Professional makeup artistry for brides, events, photoshoots, and
              everyday glam. Available across Lagos and beyond.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-playfair font-bold text-warm-terracotta mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-deep-cream hover:text-warm-terracotta transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-playfair font-bold text-warm-terracotta mb-4">
              Services
            </h3>
            <ul className="space-y-3 text-sm text-deep-cream">
              <li>Bridal Makeup</li>
              <li>Hair Styling</li>
              <li>Home Services</li>
              <li>Training & Apprenticeship</li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="text-xl font-playfair font-bold text-warm-terracotta mb-4">
              Connect With Us
            </h3>
            <div className="space-y-4">
              <div className="text-sm text-deep-cream">
                <p className="mb-1">Lagos State, Nigeria</p>
                <p>(Available to travel)</p>
              </div>

              {/* Social Icons */}
              <div className="flex gap-4 pt-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-soft-almond ${social.color} transition-all duration-300 transform hover:scale-110`}
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-warm-terracotta mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-deep-cream">
            <p>© {currentYear} Shabie Beauty House. All rights reserved.</p>
            <p className="flex items-center gap-2">
              Made with <FaHeart className="text-warm-terracotta" /> for beauty
              enthusiasts
            </p>
            <p>
              <small>
                Made by{" "}
                <a
                  href="https://qcwix.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-warm-terracotta hover:underline"
                >
                  Qcwix
                </a>
              </small>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
