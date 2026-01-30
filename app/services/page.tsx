import React from 'react';
import ParallaxSection from '@/components/ui/ParallaxSection';
import Link from 'next/link';
import Image from 'next/image';
import { servicesData } from '@/lib/servicesData';
import { 
  FaHome, 
  FaGraduationCap,
  FaWhatsapp,
  FaPhone,
  FaInstagram,
  FaCheckCircle
} from 'react-icons/fa';
// import { FaWandMagicSparkles, FaScissors } from 'react-icons/fa6';

export default function ServicesPage() {
  // Map imported services data to page-specific structure with images
  const pageServices = [
    {
      id: 'makeup',
      serviceData: servicesData[0], // Makeup Services
      tagline: 'Perfect for events, celebrations, and personal moments where you want to look your best.',
      bgImage: '/imgs/works/WhatsApp Image 2026-01-28 at 19.41.25 (1).jpeg',
      sideImage: '/imgs/works/WhatsApp Image 2026-01-28 at 19.41.25 (2).jpeg',
      features: [
        'Long-lasting finish',
        'Skin-friendly products',
        'Customized to your look and outfit'
      ]
    },
    {
      id: 'bridal',
      serviceData: servicesData[0], // Using Makeup Services data (includes bridal)
      title: 'Bridal Makeup & Hair',
      tagline: 'Your wedding day deserves a flawless, timeless look.',
      bgImage: '/imgs/works/sh_bride.jpeg',
      sideImage: '/imgs/works/WhatsApp Image 2026-01-28 at 19.41.24.jpeg',
      customOfferings: [
        'Bridal makeup',
        'Bridal hair styling',
        'Touch-ups (as agreed)',
        'Calm, professional on-site service'
      ],
      priceRange: '₦80,000 - ₦250,000 +',
      priceNote: 'Final price depends on look, location, and requirements'
    },
    {
      id: 'hair',
      serviceData: servicesData[1], // Hair Services
      tagline: 'Complete your look with professional hair styling.',
      bgImage: '/imgs/works/WhatsApp Image 2026-01-28 at 19.41.25.jpeg',
      sideImage: '/imgs/works/WhatsApp Image 2026-01-28 at 19.41.25 (1).jpeg'
    }
  ];

  return (
    <div className="min-h-screen bg-soft-almond">
      {/* Parallax Hero Section */}
      <ParallaxSection
        imageSrc="/imgs/works/sh_bride.jpeg"
        height="h-[70vh]"
        overlayOpacity={60}
        speed={0.5}
      >
        <div className="container mx-auto px-6 h-full flex flex-col justify-center items-center text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-playfair text-soft-almond mb-6 leading-tight">
            Professional Beauty Services
          </h1>
          <div className="bg-warm-terracotta h-1 w-32 rounded mb-6"></div>
          <p className="text-xl md:text-2xl text-deep-cream max-w-3xl font-light">
            Designed for Every Occasion
          </p>
          <p className="text-base md:text-lg text-soft-almond max-w-4xl mt-6 leading-relaxed">
            At Shabie Beauty House, we offer a range of beauty services tailored to suit your needs — whether it&apos;s a wedding, special event, photoshoot, or everyday glam. Every service is delivered with professionalism, attention to detail, and a commitment to quality.
          </p>
        </div>
      </ParallaxSection>

      {/* Services Sections */}
      <div className="container mx-auto px-6 py-16 md:py-24 space-y-24">
        {/* Makeup Services */}
        <section id={pageServices[0].id} className="scroll-mt-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Content */}
            <div 
              className="bg-rich-cho text-soft-almond p-8 md:p-12 rounded-2xl shadow-xl order-2 lg:order-1"
              style={{
                backgroundImage: `linear-gradient(rgba(84, 61, 50, 0.95), rgba(84, 61, 50, 0.95)), url('${pageServices[0].bgImage}')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="text-warm-terracotta">
                  {pageServices[0].serviceData.icon}
                </div>
                <h2 className="text-3xl md:text-5xl font-playfair font-bold">
                  {pageServices[0].serviceData.title}
                </h2>
              </div>
              
              <p className="text-deep-cream text-lg mb-8">
                {pageServices[0].tagline}
              </p>

              <div className="mb-8">
                <h3 className="text-xl font-bold text-warm-terracotta mb-4">Includes:</h3>
                <ul className="space-y-3">
                  {pageServices[0].serviceData.offerings.map((offering, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="text-warm-terracotta mt-1">•</span>
                      <span className="text-soft-almond">{offering.name}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-warm-terracotta/30 pt-6">
                {pageServices[0].features?.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3 mb-3">
                    <FaCheckCircle className="text-warm-terracotta shrink-0" />
                    <span className="text-deep-cream">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Image */}
            <div className="relative h-100 md:h-150 rounded-2xl overflow-hidden shadow-xl order-1 lg:order-2">
              <Image
                src={pageServices[0].sideImage}
                alt="Makeup Services"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Bridal Services */}
        <section id={pageServices[1].id} className="scroll-mt-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Image */}
            <div className="relative h-100 md:h-150 rounded-2xl overflow-hidden shadow-xl">
              <Image
                src={pageServices[1].sideImage}
                alt="Bridal Services"
                fill
                className="object-cover"
              />
            </div>

            {/* Content */}
            <div 
              className="bg-rich-cho text-soft-almond p-8 md:p-12 rounded-2xl shadow-xl"
              style={{
                backgroundImage: `linear-gradient(rgba(84, 61, 50, 0.95), rgba(84, 61, 50, 0.95)), url('${pageServices[1].bgImage}')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="text-warm-terracotta">
                  {pageServices[1].serviceData.icon}
                </div>
                <h2 className="text-3xl md:text-5xl font-playfair font-bold">
                  {pageServices[1].title}
                </h2>
              </div>
              
              <p className="text-deep-cream text-lg mb-8">
                {pageServices[1].tagline}
              </p>

              <div className="mb-8">
                <h3 className="text-xl font-bold text-warm-terracotta mb-4">Bridal Services Include:</h3>
                <ul className="space-y-3">
                  {pageServices[1].customOfferings?.map((offering, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="text-warm-terracotta mt-1">•</span>
                      <span className="text-soft-almond">{offering}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-warm-terracotta/20 border border-warm-terracotta/40 rounded-lg p-6">
                <h4 className="font-bold text-warm-terracotta mb-2">Bridal Makeup Price Range:</h4>
                <p className="text-2xl font-playfair text-soft-almond mb-2">
                  {pageServices[1].priceRange}
                </p>
                <p className="text-sm text-deep-cream italic">
                  {pageServices[1].priceNote}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Hair Services */}
        <section id={pageServices[2].id} className="scroll-mt-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Content */}
            <div 
              className="bg-rich-cho text-soft-almond p-8 md:p-12 rounded-2xl shadow-xl order-2 lg:order-1"
              style={{
                backgroundImage: `linear-gradient(rgba(84, 61, 50, 0.95), rgba(84, 61, 50, 0.95)), url('${pageServices[2].bgImage}')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="text-warm-terracotta">
                  {pageServices[2].serviceData.icon}
                </div>
                <h2 className="text-3xl md:text-5xl font-playfair font-bold">
                  {pageServices[2].serviceData.title}
                </h2>
              </div>
              
              <p className="text-deep-cream text-lg mb-8">
                {pageServices[2].tagline}
              </p>

              <div className="mb-8">
                <h3 className="text-xl font-bold text-warm-terracotta mb-4">Services Include:</h3>
                <ul className="space-y-3">
                  {pageServices[2].serviceData.offerings.map((offering, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="text-warm-terracotta mt-1">•</span>
                      <span className="text-soft-almond">{offering.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Image */}
            <div className="relative h-100 md:h-150 rounded-2xl overflow-hidden shadow-xl order-1 lg:order-2">
              <Image
                src={pageServices[2].sideImage}
                alt="Hair Services"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* CTA Section 1 */}
        <section className="bg-rich-cho text-soft-almond rounded-2xl p-8 md:p-12 text-center shadow-xl">
          <h3 className="text-3xl md:text-4xl font-playfair mb-4">
            Ready to Book Your Session?
          </h3>
          <p className="text-deep-cream text-lg mb-8">
            Let Shabie Beauty House bring out the best in you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="https://wa.me/2348124423047"
              target="_blank"
              className="bg-warm-terracotta hover:bg-warm-terracotta/90 text-soft-almond px-8 py-4 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-3"
            >
              <FaWhatsapp size={24} />
              Book Now
            </Link>
            <Link
              href="https://wa.me/2348124423047?text=Hi, I'd like to request a quote"
              target="_blank"
              className="bg-soft-almond hover:bg-deep-cream text-rich-cho px-8 py-4 rounded-lg font-semibold transition-all duration-300"
            >
              Request a Quote
            </Link>
          </div>
        </section>

        {/* Home & Destination Services */}
        <section className="bg-linear-to-br from-warm-terracotta/10 to-deep-cream/20 rounded-2xl p-8 md:p-12">
          <div className="flex items-center gap-4 mb-6">
            <FaHome className="text-warm-terracotta" size={40} />
            <h2 className="text-3xl md:text-5xl font-playfair font-bold text-rich-cho">
              Home & Destination Services
            </h2>
          </div>
          
          <p className="text-rich-cho/80 text-lg mb-6">
            For your comfort and convenience, we offer home service within Lagos and destination services upon request.
          </p>

          <div className="bg-white rounded-lg p-6 shadow-md inline-block">
            <h4 className="font-bold text-rich-cho mb-2">Home Service Fee:</h4>
            <p className="text-2xl font-playfair text-warm-terracotta">
              ₦25,000 - ₦35,000
            </p>
            <p className="text-sm text-rich-cho/60 mt-2">
              Varies by location and service type
            </p>
          </div>
        </section>

        {/* Apprenticeship & Training */}
        <section className="bg-rich-cho text-soft-almond rounded-2xl p-8 md:p-12 shadow-xl">
          <div className="flex items-center gap-4 mb-6">
            <FaGraduationCap className="text-warm-terracotta" size={40} />
            <h2 className="text-3xl md:text-5xl font-playfair font-bold">
              Beauty Training & Apprenticeship
            </h2>
          </div>
          
          <p className="text-deep-cream text-lg mb-8">
            We provide practical, hands-on training for individuals looking to start or improve their beauty careers.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-warm-terracotta mb-4">Training Covers:</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <FaCheckCircle className="text-warm-terracotta mt-1 shrink-0" />
                  <span>Basic to advanced makeup techniques</span>
                </li>
                <li className="flex items-start gap-3">
                  <FaCheckCircle className="text-warm-terracotta mt-1 shrink-0" />
                  <span>Client handling and professionalism</span>
                </li>
                <li className="flex items-start gap-3">
                  <FaCheckCircle className="text-warm-terracotta mt-1 shrink-0" />
                  <span>Real-life practice sessions</span>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <div className="bg-warm-terracotta/20 border border-warm-terracotta/40 rounded-lg p-4">
                <h4 className="font-bold text-warm-terracotta mb-2">Training Duration:</h4>
                <p className="text-soft-almond">3 weeks – 1 year</p>
              </div>
              <div className="bg-warm-terracotta/20 border border-warm-terracotta/40 rounded-lg p-4">
                <h4 className="font-bold text-warm-terracotta mb-2">Training Fee:</h4>
                <p className="text-soft-almond mb-1">₦50,000 - ₦100,000</p>
                <p className="text-sm text-deep-cream italic">
                  Depends on duration and training level
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How to Book */}
        <section className="bg-linear-to-br from-soft-almond to-deep-cream/30 rounded-2xl p-8 md:p-12">
          <h2 className="text-3xl md:text-5xl font-playfair font-bold text-rich-cho mb-8 text-center">
            Simple Booking Process
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { step: '01', text: 'Contact us via WhatsApp or Phone' },
              { step: '02', text: 'Discuss your service needs' },
              { step: '03', text: 'Confirm booking with a deposit' },
              { step: '04', text: 'Enjoy professional beauty services' }
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="bg-warm-terracotta text-soft-almond w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <p className="text-rich-cho">{item.text}</p>
              </div>
            ))}
          </div>

          <div className="bg-rich-cho text-soft-almond rounded-xl p-6 space-y-3">
            <div className="flex items-center justify-center gap-3 text-lg">
              <FaPhone className="text-warm-terracotta " />
              <FaWhatsapp className="text-warm-terracotta" />
              <span>Call / WhatsApp:</span>
              <Link 
                href="tel:08124423047"
                className="font-bold hover:text-warm-terracotta transition-colors"
              >
                08124423047
              </Link>
            </div>
            <div className="flex items-center justify-center gap-3 text-lg">
              <FaInstagram className="text-warm-terracotta" />
              <span>Instagram:</span>
              <Link 
                href="https://instagram.com/shabie_beauty_house"
                target="_blank"
                className="font-bold hover:text-warm-terracotta transition-colors"
              >
                @shabie_beauty_house
              </Link>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="bg-warm-terracotta text-soft-almond rounded-2xl p-8 md:p-16 text-center shadow-2xl">
          <h2 className="text-4xl md:text-5xl font-playfair mb-6">
            Ready to Book Your Session?
          </h2>
          <p className="text-xl md:text-2xl text-deep-cream mb-8 max-w-2xl mx-auto">
            Let Shabie Beauty House bring out the best in you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="https://wa.me/2348124423047"
              target="_blank"
              className="bg-soft-almond hover:bg-deep-cream text-rich-cho px-10 py-5 rounded-lg font-bold text-lg transition-all duration-300 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl"
            >
              <FaWhatsapp size={28} />
              Book Now
            </Link>
            <Link
              href="https://wa.me/2348124423047?text=Hi, I'd like to request a quote"
              target="_blank"
              className="bg-rich-cho hover:bg-rich-cho/90 text-soft-almond px-10 py-5 rounded-lg font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl border-2 border-soft-almond"
            >
              Request a Quote
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
