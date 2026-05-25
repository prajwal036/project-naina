"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Shield, Eye, Lock, RefreshCw, FileText, ChevronRight, Mail, Phone, MapPin } from "lucide-react";
import Navbar from "../../components/lac-maison/Navbar";
import Footer from "../../components/lac-maison/Footer";
import { Playfair_Display } from "next/font/google";

// elegant Serif Font
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"]
});

export default function PrivacyPolicy() {
  const [activeSection, setActiveSection] = useState("intro");

  useEffect(() => {
    document.title = "Privacy Policy | D Naina's Dreamland";
  }, []);

  const sections = [
    { id: "intro", label: "1. Introduction", icon: Shield },
    { id: "collect", label: "2. Information We Collect", icon: Eye },
    { id: "use", label: "3. How We Use Information", icon: FileText },
    { id: "security", label: "4. Data Security & Storage", icon: Lock },
    { id: "sharing", label: "5. Sharing & Disclosures", icon: RefreshCw },
    { id: "cookies", label: "6. Cookies & Tracking", icon: FileText },
    { id: "rights", label: "7. Your Rights & Choices", icon: Shield },
    { id: "contact", label: "8. Contact Information", icon: Mail }
  ];

  const handleScrollTo = (id) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const offset = 120; // accounting for sticky nav
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <main className="min-h-screen bg-[#FDFBF7] text-[#0F3433] flex flex-col font-sans selection:bg-[#E67E22]/20 selection:text-[#E67E22]">
      {/* Light theme navbar */}
      <Navbar lightMode={true} />

      {/* Main Content Area */}
      <div className="flex-grow pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto w-full">
        {/* Page Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-2 mb-3"
          >
            <span className="w-6 h-[1.5px] bg-[#E07A5F]" />
            <span className="text-[#E07A5F] text-xs font-bold uppercase tracking-[0.4em]">
              Security & Trust
            </span>
            <span className="w-6 h-[1.5px] bg-[#E07A5F]" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className={`text-4xl md:text-6xl font-semibold tracking-tight text-[#0F3433] ${playfair.className}`}
          >
            Privacy Policy
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-500 text-sm md:text-base mt-4 leading-relaxed font-light"
          >
            Last Updated: May 24, 2026. Discover how we protect, store, and carefully handle your booking and personal information at D'Naina's Dreamland.
          </motion.p>
        </div>

        {/* Dynamic Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Sticky Left Navigation (Desktop only) */}
          <div className="hidden lg:block lg:col-span-4 sticky top-32 bg-white/60 backdrop-blur-md p-6 rounded-[2rem] border border-gray-200/50 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F3433] mb-4 pb-2 border-b border-gray-100">
              Table of Contents
            </h3>
            <ul className="space-y-1.5">
              {sections.map((sec) => {
                const IconComponent = sec.icon;
                const isActive = activeSection === sec.id;
                return (
                  <li key={sec.id}>
                    <button
                      onClick={() => handleScrollTo(sec.id)}
                      className={`w-full flex items-center justify-between text-left text-sm py-3 px-4 rounded-xl font-medium transition-all ${
                        isActive
                          ? "bg-[#0F3433] text-white shadow-md shadow-[#0F3433]/10"
                          : "text-gray-600 hover:bg-[#0F3433]/5 hover:text-[#0F3433]"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <IconComponent size={16} className={isActive ? "text-[#E67E22]" : "text-gray-400"} />
                        <span>{sec.label}</span>
                      </div>
                      <ChevronRight size={14} className={isActive ? "opacity-100" : "opacity-0"} />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Privacy Terms Content Column */}
          <div className="col-span-1 lg:col-span-8 flex flex-col gap-10">
            {/* 1. Introduction */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              id="intro"
              className="bg-white p-8 md:p-10 rounded-[2rem] border border-gray-100 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-[#0F3433]/5 flex items-center justify-center text-[#E67E22]">
                  <Shield size={20} />
                </div>
                <h2 className={`text-2xl font-semibold text-[#0F3433] ${playfair.className}`}>
                  1. Introduction
                </h2>
              </div>
              <div className="text-gray-600 text-sm md:text-base leading-relaxed space-y-4 font-light">
                <p>
                  At <strong>D Naina's Dreamland & Baarish Restaurant</strong> ("we", "us", "our"), your privacy is of utmost importance. This Privacy Policy details how we gather, utilize, protect, and process your personal information when you access our website, use our digital booking system, dine at our lakeside restaurant, or reside at our premium cottages near Pawna Lake, Lonavala.
                </p>
                <p>
                  By booking a stay, dining at our restaurant, or browsing our web platforms, you consent to the practices outlined in this policy. We guarantee that your information is kept secure and handled with appropriate discretion.
                </p>
              </div>
            </motion.section>

            {/* 2. Information We Collect */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              id="collect"
              className="bg-white p-8 md:p-10 rounded-[2rem] border border-gray-100 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-[#0F3433]/5 flex items-center justify-center text-[#E67E22]">
                  <Eye size={20} />
                </div>
                <h2 className={`text-2xl font-semibold text-[#0F3433] ${playfair.className}`}>
                  2. Information We Collect
                </h2>
              </div>
              <div className="text-gray-600 text-sm md:text-base leading-relaxed space-y-4 font-light">
                <p>
                  To offer you a customized booking and luxury hospitality experience, we collect specific information from you. This includes:
                </p>
                <ul className="list-disc pl-5 space-y-3.5 mt-2">
                  <li>
                    <strong>Personal Identity Information:</strong> Full name, age, email address, contact number, home address, and government-approved photo identification (Aadhaar, Passport, PAN Card, or Driver’s License) provided during booking or check-in.
                  </li>
                  <li>
                    <strong>Booking & Stay Details:</strong> Dates of stay, specific French cottage selection, special requests, dietary restrictions, and accompanying guest information.
                  </li>
                  <li>
                    <strong>Financial Information:</strong> Payment details, transaction history, billing addresses, and invoice amounts processed securely through our verified payment gateway partners (e.g., Razorpay). We do not directly store complete credit/debit card numbers on our servers.
                  </li>
                  <li>
                    <strong>Digital Footprint:</strong> Device specifications, IP address, geographical location, web browser configuration, and interactions with our web components collected via system logs and analytics.
                  </li>
                </ul>
              </div>
            </motion.section>

            {/* 3. How We Use Information */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              id="use"
              className="bg-white p-8 md:p-10 rounded-[2rem] border border-gray-100 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-[#0F3433]/5 flex items-center justify-center text-[#E67E22]">
                  <FileText size={20} />
                </div>
                <h2 className={`text-2xl font-semibold text-[#0F3433] ${playfair.className}`}>
                  3. How We Use Information
                </h2>
              </div>
              <div className="text-gray-600 text-sm md:text-base leading-relaxed space-y-4 font-light">
                <p>
                  We rely on the collected information to ensure exceptional service and smooth transactions. The details are used for:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div className="p-5 rounded-2xl bg-[#0F3433]/5 border border-[#0F3433]/5">
                    <h4 className="font-bold text-sm text-[#0F3433] mb-2">Reservation Fulfillment</h4>
                    <p className="text-xs text-gray-500 leading-relaxed font-light">
                      Confirming, altering, or executing bookings, validating guest details at check-in, and customizing cottage settings for comfort.
                    </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-[#0F3433]/5 border border-[#0F3433]/5">
                    <h4 className="font-bold text-sm text-[#0F3433] mb-2">Secure Transactions</h4>
                    <p className="text-xs text-gray-500 leading-relaxed font-light">
                      Executing room deposits, coordinating dining invoice settlement, processing refunds, and preventing fraudulent payment transactions.
                    </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-[#0F3433]/5 border border-[#0F3433]/5">
                    <h4 className="font-bold text-sm text-[#0F3433] mb-2">Service Communication</h4>
                    <p className="text-xs text-gray-500 leading-relaxed font-light">
                      Transmitting booking invoices, safety guidelines, reservation reminders, and responding directly to inquiries or feedback.
                    </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-[#0F3433]/5 border border-[#0F3433]/5">
                    <h4 className="font-bold text-sm text-[#0F3433] mb-2">Platform Enhancement</h4>
                    <p className="text-xs text-gray-500 leading-relaxed font-light">
                      Analyzing website interaction trends, correcting system bugs, optimizing visual page loading, and developing features.
                    </p>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* 4. Data Security & Storage */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              id="security"
              className="bg-white p-8 md:p-10 rounded-[2rem] border border-gray-100 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-[#0F3433]/5 flex items-center justify-center text-[#E67E22]">
                  <Lock size={20} />
                </div>
                <h2 className={`text-2xl font-semibold text-[#0F3433] ${playfair.className}`}>
                  4. Data Security & Storage
                </h2>
              </div>
              <div className="text-gray-600 text-sm md:text-base leading-relaxed space-y-4 font-light">
                <p>
                  We are deeply committed to ensuring guest data safety. We utilize robust organizational, physical, and industry-standard electronic security measures to shield your details from unauthorized access, accidental alteration, disclosure, or destruction.
                </p>
                <p>
                  <strong>Secure Processing:</strong> Data transmission over our web server is protected using Secure Sockets Layer (SSL) encryption technology. Payment transactions are executed directly via Razorpay's PCI-DSS compliant secure infrastructure, ensuring card credentials remain confidential.
                </p>
                <p>
                  <strong>Data Retention:</strong> We store personal information only as long as necessary to complete booking fulfillments, comply with legal hotel guest registration regulations, or resolve standard dispute procedures.
                </p>
              </div>
            </motion.section>

            {/* 5. Sharing & Disclosures */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              id="sharing"
              className="bg-white p-8 md:p-10 rounded-[2rem] border border-gray-100 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-[#0F3433]/5 flex items-center justify-center text-[#E67E22]">
                  <RefreshCw size={20} />
                </div>
                <h2 className={`text-2xl font-semibold text-[#0F3433] ${playfair.className}`}>
                  5. Sharing & Disclosures
                </h2>
              </div>
              <div className="text-gray-600 text-sm md:text-base leading-relaxed space-y-4 font-light">
                <p>
                  D Naina's Dreamland strictly respects guest confidentiality. <strong>We do not sell, rent, trade, or lease your personal information to third parties.</strong>
                </p>
                <p>
                  Your information is shared only under the following restricted scenarios:
                </p>
                <ul className="list-disc pl-5 space-y-3.5">
                  <li>
                    <strong>Service Providers:</strong> Sharing details with trusted external operators supporting our business, including payment processors (Razorpay), databases, and email transmission services, under binding confidentiality agreements.
                  </li>
                  <li>
                    <strong>Legal & Law Enforcement:</strong> Disclosing information if required by local authorities, central government departments, or court orders to verify identity, report hotel registrations, or protect our legal safety.
                  </li>
                  <li>
                    <strong>Safety & Asset Protection:</strong> To enforce booking agreements, prevent security breaches, investigate credit risks, or protect the property and staff of D'Naina's Dreamland.
                  </li>
                </ul>
              </div>
            </motion.section>

            {/* 6. Cookies & Tracking */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              id="cookies"
              className="bg-white p-8 md:p-10 rounded-[2rem] border border-gray-100 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-[#0F3433]/5 flex items-center justify-center text-[#E67E22]">
                  <FileText size={20} />
                </div>
                <h2 className={`text-2xl font-semibold text-[#0F3433] ${playfair.className}`}>
                  6. Cookies & Tracking
                </h2>
              </div>
              <div className="text-gray-600 text-sm md:text-base leading-relaxed space-y-4 font-light">
                <p>
                  Our web application uses cookies and minor tracking files to offer seamless features and analyze system traffic.
                </p>
                <p>
                  <strong>Types of Cookies Used:</strong>
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li><strong>Essential Cookies:</strong> Essential for processing bookings and maintaining active login states (NextAuth sessions).</li>
                  <li><strong>Preference Cookies:</strong> Remembers your preferred check-in dates, guest counts, and interface preferences.</li>
                  <li><strong>Analytical Cookies:</strong> Monitors how visitors navigate our sections so we can improve structural usability.</li>
                </ul>
                <p className="mt-4">
                  Guests can choose to disable cookies in their web browser settings. However, doing so may restrict certain booking configurations or limit custom interactive states.
                </p>
              </div>
            </motion.section>

            {/* 7. Your Rights & Choices */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              id="rights"
              className="bg-white p-8 md:p-10 rounded-[2rem] border border-gray-100 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-[#0F3433]/5 flex items-center justify-center text-[#E67E22]">
                  <Shield size={20} />
                </div>
                <h2 className={`text-2xl font-semibold text-[#0F3433] ${playfair.className}`}>
                  7. Your Rights & Choices
                </h2>
              </div>
              <div className="text-gray-600 text-sm md:text-base leading-relaxed space-y-4 font-light">
                <p>
                  We honor your control over personal data. You are entitled to the following rights:
                </p>
                <ul className="list-disc pl-5 space-y-3.5">
                  <li>
                    <strong>Access & Export:</strong> Request confirmation on whether we hold your personal records and request a copy of the stored data details.
                  </li>
                  <li>
                    <strong>Rectification:</strong> Request direct corrections to inaccurate contact numbers, email spellings, or booking identification records.
                  </li>
                  <li>
                    <strong>Data Deletion:</strong> Ask us to remove or erase your personal information, except when restricted by standard hotel registration records, tax audits, or active booking obligations.
                  </li>
                  <li>
                    <strong>Communication Choices:</strong> Opt-out of receiving promotional materials, festival greeting newsletters, or regional booking deals by clicking unsubscribe in our emailers.
                  </li>
                </ul>
              </div>
            </motion.section>

            {/* 8. Contact Information */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              id="contact"
              className="bg-white p-8 md:p-10 rounded-[2rem] border border-gray-100 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-[#0F3433]/5 flex items-center justify-center text-[#E67E22]">
                  <Mail size={20} />
                </div>
                <h2 className={`text-2xl font-semibold text-[#0F3433] ${playfair.className}`}>
                  8. Contact Information
                </h2>
              </div>
              <div className="text-gray-600 text-sm md:text-base leading-relaxed space-y-6 font-light">
                <p>
                  For any inquiries, data deletion requests, or questions regarding this Privacy Policy, please reach out to us at:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-[#0F3433]/5 p-6 rounded-2xl border border-gray-100">
                  <div className="flex flex-col gap-2 items-center text-center p-2">
                    <Mail className="text-[#E67E22]" size={20} />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#0F3433]">Email</span>
                    <a href="mailto:info.dreamlandnaina@gmail.com" className="text-xs text-gray-500 hover:text-[#E67E22] transition-colors break-all">
                      info.dreamlandnaina@gmail.com
                    </a>
                  </div>
                  <div className="flex flex-col gap-2 items-center text-center p-2 border-y md:border-y-0 md:border-x border-gray-200/60">
                    <Phone className="text-[#E67E22]" size={20} />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#0F3433]">Phone</span>
                    <a href="tel:+919892100098" className="text-xs text-gray-500 hover:text-[#E67E22] transition-colors">
                      +91 98921 00098
                    </a>
                  </div>
                  <div className="flex flex-col gap-2 items-center text-center p-2">
                    <MapPin className="text-[#E67E22]" size={20} />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#0F3433]">Location</span>
                    <span className="text-[10px] text-gray-500 leading-tight">
                      Pawna Lake, Thakursai, Maharashtra 410406
                    </span>
                  </div>
                </div>
              </div>
            </motion.section>
          </div>
        </div>
      </div>

      {/* Global Footer */}
      <Footer />
    </main>
  );
}
