"use client";

import Image from "next/image";
import React, { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import NavLink from "./NavLink";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const paths = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="bg-soft-almond border-b border-deep-cream sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="shrink-0">
            <Link href="/">
              <Image
                src="/brand_images/shabie_rv_nobg.png"
                alt="Shabie Beauty House Logo"
                width={120}
                height={80}
                className="w-auto object-cover object-center"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center">
            {paths.map((path) => (
              <NavLink key={path.href} name={path.name} href={path.href} />
            ))}

            <Link
              href="https://wa.me/2348124423047?text=Hi%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20Shabie%20Beauty%20House."
              className="ml-4 px-4 py-2 bg-warm-terracotta text-soft-almond rounded-md text-sm font-medium hover:bg-rich-cho transition-colors duration-200"
            >
              Book Appointment
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-rich-chocolate hover:bg-deep-cream focus:outline-none focus:ring-2 focus:ring-inset focus:ring-warm-terracotta transition-colors"
              aria-expanded={isOpen}
              aria-label="Toggle navigation menu"
            >
              {isOpen ? (
                <HiX className="block h-6 w-6" />
              ) : (
                <HiMenu className="block h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden border-t border-deep-cream overflow-hidden"
          >
            <motion.div
              initial={{ y: -20 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="px-2 pt-2 pb-3 space-y-5 text-center"
            >
              {paths.map((path, index) => (
                <motion.div
                  key={path.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 + index * 0.1 }}
                  onClick={() => setIsOpen(false)}
                >
                  <NavLink name={path.name} href={path.href} className="w-full" />
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.1 + paths.length * 0.1 }}
                onClick={() => setIsOpen(false)}
              >
                <Link
                  href="https://wa.me/2348124423047?text=Hi%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20Shabie%20Beauty%20House."
                  className="ml-4 px-4 py-2 bg-warm-terracotta text-soft-almond rounded-md text-sm font-medium hover:bg-rich-cho transition-colors duration-200"
                >
                  Book Appointment
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
