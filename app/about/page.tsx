import Line from "@/components/ui/Line";
import ParallaxSection from "@/components/ui/ParallaxSection";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import {
  
  FaHeart,
  FaUserGraduate,
  FaHome,
  FaStar,
  FaWhatsapp,
  FaInstagram,
} from "react-icons/fa";
import { FaWandMagicSparkles } from "react-icons/fa6";

export default function About() {
  const services = [
    "Professional makeup for events and special occasions",
    "Bridal makeup and bridal hair styling",
    "Photoshoot and creative makeup",
    "Hair styling and wig installation",
    "Home and destination beauty services",
  ];

  const values = [
    {
      icon: <FaStar size={32} />,
      title: "Experience",
      description: "Years of consistent, hands-on work",
    },
    {
      icon: <FaHeart size={32} />,
      title: "Professionalism",
      description: "Clean tools, punctual service, clear communication",
    },
    {
      icon: <FaHome size={32} />,
      title: "Flexibility",
      description: "Home services and custom packages",
    },
    {
      icon: <FaUserGraduate size={32} />,
      title: "Growth-Oriented",
      description: "Training and mentorship opportunities",
    },
  ];

  return (
    <div>
      <ParallaxSection
        imageSrc="/imgs/work-02.jpeg"
        imageAlt="About Shabie Beauty House"
        height="h-[75vh]"
        overlayOpacity={60}
        speed={0.5}
      >
        <div className="bg-rich-cho/30 h-full text-center text-soft-almond flex flex-col justify-center items-center gap-4 px-4">
          <h1 className="font-playfair text-5xl">About Us</h1>
          <p className="text-lg text-warm-terracotta">
            Where Beauty Meets Confidence
          </p>
        </div>
      </ParallaxSection>
      <div className="py-16 md:py-24 bg-soft-almond">
        <div className="container mx-auto px-6 md:px-12 max-w-4xl">
          <div className="flex flex-col justify-center items-center mb-12">
            <h3 className="text-xl md:text-2xl text-warm-terracotta uppercase tracking-wide mb-2">
              Journey
            </h3>
            <h2 className="font-playfair text-4xl md:text-5xl text-center text-rich-cho mb-6">
              Our Story
            </h2>
            <Line />
          </div>

          <div className="space-y-6 text-rich-cho">
            <p className="text-lg md:text-xl leading-relaxed text-center">
              Shabie Beauty House is a Lagos-based beauty brand dedicated to
              enhancing natural beauty through professional makeup artistry and
              hair styling. What started as a passion for beauty has grown into a
              trusted service for brides, event guests, and individuals who value
              quality, elegance, and confidence.
            </p>

            <p className="text-base md:text-lg leading-relaxed text-center text-gray-700">
              With 3–5 years of hands-on experience, we have worked with clients
              across Lagos and beyond, delivering looks that are timeless,
              polished, and tailored to each individual.
            </p>

            {/* Mission & Vision Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 pt-12 border-t border-warm-terracotta">
              <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-shadow duration-300">
                <h3 className="font-playfair text-2xl md:text-3xl text-warm-terracotta mb-4">
                  Our Mission
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  To empower individuals through exceptional beauty services that
                  enhance confidence and celebrate their unique style, making
                  professional makeup and hair styling accessible to all.
                </p>
              </div>

              <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-shadow duration-300">
                <h3 className="font-playfair text-2xl md:text-3xl text-warm-terracotta mb-4">
                  Our Vision
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  To be the leading beauty brand in Lagos, recognized for
                  delivering flawless results, exceptional customer service, and
                  empowering the next generation of beauty professionals.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Philosophy Section */}
      <div className="py-16 md:py-24 bg-rich-cho text-soft-almond">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-100 lg:h-125 rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/imgs/work-01.jpeg"
                alt="Our Approach to Beauty"
                fill
                className="object-cover"
              />
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl md:text-2xl text-warm-terracotta uppercase tracking-wide mb-2">
                  Philosophy
                </h3>
                <h2 className="font-playfair text-4xl md:text-5xl mb-6">
                  Our Approach to Beauty
                </h2>
                <div className="bg-warm-terracotta h-1 w-20 rounded mb-6"></div>
              </div>

              <p className="text-lg md:text-xl leading-relaxed text-deep-cream">
                At Shabie Beauty House, we believe beauty should feel
                comfortable, confident, and authentic. Every face is unique, and
                our work is guided by attention to detail, hygiene, and a deep
                understanding of skin tones, facial structure, and personal
                style.
              </p>

              <p className="text-base md:text-lg leading-relaxed text-soft-almond">
                We don&apos;t just apply makeup — we create looks that complement
                your personality and the moment you&apos;re stepping into.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* What We Do Section */}
      <div className="py-16 md:py-24 bg-deep-cream">
        <div className="container mx-auto px-6 md:px-12 max-w-6xl">
          <div className="flex flex-col justify-center items-center mb-12">
            <h3 className="text-xl md:text-2xl text-warm-terracotta uppercase tracking-wide mb-2">
              Expertise
            </h3>
            <h2 className="font-playfair text-4xl md:text-5xl text-center text-rich-cho mb-6">
              What We Do
            </h2>
            <Line />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-100 lg:h-120 rounded-2xl overflow-hidden shadow-2xl order-2 lg:order-1">
              <Image
                src="/imgs/work-03.jpeg"
                alt="Our Services"
                fill
                className="object-cover"
              />
            </div>

            <div className="space-y-6 order-1 lg:order-2">
              <p className="text-lg text-rich-cho mb-6">We specialize in:</p>
              <ul className="space-y-4">
                {services.map((service, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-4 text-rich-cho"
                  >
                    <FaWandMagicSparkles className="text-warm-terracotta text-xl mt-1 shrink-0" />
                    <span className="text-base md:text-lg">{service}</span>
                  </li>
                ))}
              </ul>

              <div className="bg-soft-almond rounded-lg p-6 mt-8">
                <p className="text-rich-cho">
                  In addition, we offer apprenticeship and training programs for
                  individuals who want to build a career in the beauty industry.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Training & Mentorship Section */}
      <div className="py-16 md:py-24 bg-soft-almond">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl md:text-2xl text-warm-terracotta uppercase tracking-wide mb-2">
                  Education
                </h3>
                <h2 className="font-playfair text-4xl md:text-5xl text-rich-cho mb-6">
                  Empowering the Next Generation
                </h2>
                <div className="bg-warm-terracotta h-1 w-20 rounded mb-6"></div>
              </div>

              <p className="text-lg md:text-xl leading-relaxed text-rich-cho">
                Beyond client services, Shabie Beauty House is passionate about
                teaching and mentorship. Our apprenticeship programs are
                designed to equip students with practical, real-world skills —
                from makeup techniques to client handling and professionalism.
              </p>

              <div className="bg-white rounded-lg p-6 shadow-md">
                <p className="text-rich-cho font-semibold mb-2">
                  Training Duration:
                </p>
                <p className="text-gray-700">
                  Programs range from 3 weeks to 1 year, depending on the level
                  and goals of the student.
                </p>
              </div>

              <Link
                href="/services"
                className="inline-block bg-warm-terracotta text-soft-almond px-8 py-4 rounded-lg hover:bg-rich-cho transition-all duration-300 transform hover:scale-105 font-semibold"
              >
                Explore Training Programs
              </Link>
            </div>

            <div className="relative h-100 lg:h-120 rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/imgs/shop-landscape-right.jpeg"
                alt="Training & Mentorship"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Location & Availability Section */}
      <div className="py-16 md:py-24 bg-rich-cho text-soft-almond">
        <div className="container mx-auto px-6 md:px-12 text-center max-w-4xl">
          <h3 className="text-xl md:text-2xl text-warm-terracotta uppercase tracking-wide mb-2">
            Location
          </h3>
          <h2 className="font-playfair text-4xl md:text-5xl mb-8">
            Based in Lagos, Available to Travel
          </h2>

          <p className="text-lg md:text-xl leading-relaxed text-deep-cream mb-8">
            We are proudly based in Lagos State, offering both studio and home
            services. For clients outside Lagos or those requiring destination
            services, travel arrangements can be made upon request.
          </p>

          <div className="relative h-75 md:h-100 rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="/imgs/shoplandscape.jpeg"
              alt="Shabie Beauty House Studio"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="py-16 md:py-24 bg-deep-cream">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col justify-center items-center mb-12">
            <h3 className="text-xl md:text-2xl text-warm-terracotta uppercase tracking-wide mb-2">
              Our Values
            </h3>
            <h2 className="font-playfair text-4xl md:text-5xl text-center text-rich-cho mb-6">
              What Sets Us Apart
            </h2>
            <Line />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-soft-almond rounded-xl p-8 text-center shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <div className="text-warm-terracotta mb-4 flex justify-center">
                  {value.icon}
                </div>
                <h4 className="font-playfair text-xl md:text-2xl text-rich-cho mb-3">
                  {value.title}
                </h4>
                <p className="text-gray-700 text-sm md:text-base">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Final CTA Section */}
      <div className="py-16 md:py-24 bg-rich-cho text-soft-almond">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <h2 className="font-playfair text-4xl md:text-6xl mb-6">
            Let&apos;s Create Something Beautiful
          </h2>
          <p className="text-lg md:text-xl text-deep-cream mb-8 max-w-3xl mx-auto">
            Whether you&apos;re preparing for a special event, your wedding day, or
            looking to learn a new skill — Shabie Beauty House is ready to work
            with you.
          </p>

          {/* Contact Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <a
              href="https://wa.me/2348124423047"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-green-600 text-white px-8 py-4 rounded-lg hover:bg-green-700 transition-all duration-300 transform hover:scale-105 shadow-lg font-semibold"
            >
              <FaWhatsapp size={24} />
              <span>Call / WhatsApp: 08124423047</span>
            </a>
            <a
              href="https://instagram.com/shabie_beauty_house"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-linear-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 shadow-lg font-semibold"
            >
              <FaInstagram size={24} />
              <span>@shabie_beauty_house</span>
            </a>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/book-appointment"
              className="bg-warm-terracotta text-soft-almond px-10 py-4 rounded-lg hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 font-semibold text-lg shadow-xl"
            >
              Book a Session →
            </Link>
            <Link
              href="/services"
              className="border-2 border-warm-terracotta text-soft-almond px-10 py-4 rounded-lg hover:bg-warm-terracotta transition-all duration-300 transform hover:scale-105 font-semibold text-lg"
            >
              Enroll for Training
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
