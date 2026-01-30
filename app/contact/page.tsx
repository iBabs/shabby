'use client';

import React from 'react';
import { FaWhatsapp, FaPhone, FaComments, FaUserCircle } from 'react-icons/fa';
import { MdSchedule } from 'react-icons/md';

export default function ContactPage() {
  const whatsappNumber = '+2348124423047'; // Replace with your actual WhatsApp number
  const whatsappLink = `https://wa.me/${whatsappNumber}`;
  
  const contactOptions = [
    {
      icon: FaComments,
      title: 'General Inquiry',
      description: 'Have questions about our services? Let\'s chat!',
      message: 'Hello! I have a question about your services.',
      bgColor: 'bg-soft-almond',
    },
    {
      icon: MdSchedule,
      title: 'Book a Consultation',
      description: 'Schedule a free consultation with our team.',
      message: 'Hello! I would like to book a consultation.',
      bgColor: 'bg-deep-cream',
    },
    {
      icon: FaUserCircle,
      title: 'Get a Quote',
      description: 'Request a custom quote for your project.',
      message: 'Hello! I would like to get a quote for my project.',
      bgColor: 'bg-soft-almond',
    },
  ];

  const handleWhatsAppClick = (message: string) => {
    const encodedMessage = encodeURIComponent(message);
    window.open(`${whatsappLink}?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="min-h-screen py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12 sm:mb-16 space-y-4">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-rich-cho font-playfair">
            Get In Touch
          </h1>
          <p className="text-lg sm:text-xl text-warm-terracotta max-w-2xl mx-auto">
            We&apos;re just a message away! Connect with us on WhatsApp for instant support.
          </p>
        </div>

        {/* Main WhatsApp CTA */}
        <div className="mb-12 sm:mb-16">
          <div className="bg-linear-to-br from-warm-terracotta to-[#c46841] rounded-2xl p-8 sm:p-10 lg:p-12 text-center shadow-xl transform hover:scale-[1.02] transition-all duration-300">
            <div className="flex justify-center mb-6">
              <div className="bg-white rounded-full p-6 sm:p-8">
                <FaWhatsapp className="text-5xl sm:text-6xl lg:text-7xl text-[#25D366]" />
              </div>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 font-playfair">
              Chat With Us on WhatsApp
            </h2>
            <p className="text-white/90 text-base sm:text-lg mb-8 max-w-xl mx-auto">
              Quick responses, real-time support, and personalized assistance. We&apos;re here to help!
            </p>
            <button
              onClick={() => handleWhatsAppClick('Hello! I would like to connect with you.')}
              className="bg-white text-warm-terracotta px-8 sm:px-10 py-4 rounded-full font-bold text-base sm:text-lg hover:bg-soft-almond transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-3 mx-auto"
            >
              <FaPhone className="text-xl" />
              Start Conversation    
            </button>
          </div>
        </div>

        {/* Contact Options Grid */}
        <div className="mb-12">
          <h3 className="text-2xl sm:text-3xl font-bold text-rich-cho text-center mb-8 font-playfair">
            What Can We Help You With?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {contactOptions.map((option, index) => (
              <div
                key={index}
                className={`${option.bgColor} rounded-xl p-6 sm:p-8 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2 border-2 border-transparent hover:border-warm-terracotta`}
                onClick={() => handleWhatsAppClick(option.message)}
              >
                <div className="flex justify-center mb-4">
                  <div className="bg-warm-terracotta rounded-full p-4">
                    <option.icon className="text-3xl sm:text-4xl text-white" />
                  </div>
                </div>
                <h4 className="text-xl sm:text-2xl font-bold text-rich-cho mb-3 text-center">
                  {option.title}
                </h4>
                <p className="text-rich-cho/80 text-center text-sm sm:text-base mb-4">
                  {option.description}
                </p>
                <div className="flex justify-center">
                  <button className="text-warm-terracotta font-semibold text-sm sm:text-base hover:underline flex items-center gap-2">
                    <FaWhatsapp className="text-xl" />
                    Chat Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Why WhatsApp Section */}
        <div className="bg-soft-almond rounded-2xl p-8 sm:p-10 lg:p-12">
          <h3 className="text-2xl sm:text-3xl font-bold text-rich-cho text-center mb-8 font-playfair">
            Why Chat on WhatsApp?
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '⚡', title: 'Instant Replies', desc: 'Get quick responses' },
              { icon: '🔒', title: 'Secure', desc: 'End-to-end encrypted' },
              { icon: '📱', title: 'Convenient', desc: 'Chat anytime, anywhere' },
              { icon: '💬', title: 'Personal', desc: 'Direct conversation' },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl sm:text-5xl mb-3">{item.icon}</div>
                <h4 className="font-bold text-rich-cho mb-2 text-base sm:text-lg">{item.title}</h4>
                <p className="text-rich-cho/70 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Note */}
        <div className="text-center mt-12 sm:mt-16">
          <p className="text-rich-cho/60 text-sm sm:text-base">
            Available Monday - Saturday, 9 AM - 6 PM
          </p>
          <p className="text-warm-terracotta font-medium mt-2 text-sm sm:text-base">
            We typically respond within minutes!
          </p>
        </div>
      </div>
    </div>
  );
}
