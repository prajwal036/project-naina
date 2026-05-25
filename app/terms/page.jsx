"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { BookOpen, Calendar, HelpCircle, AlertCircle, AlertTriangle, HelpCircle as QuestionIcon, ShieldAlert, Scale, Mail, Phone, MapPin, ChevronRight } from "lucide-react";
import Navbar from "../../components/lac-maison/Navbar";
import Footer from "../../components/lac-maison/Footer";
import { Playfair_Display } from "next/font/google";

// elegant Serif Font
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"]
});

export default function TermsOfService() {
  const [activeSection, setActiveSection] = useState("agreement");

  useEffect(() => {
    document.title = "Terms of Service | D Naina's Dreamland";
  }, []);

  const sections = [
    { id: "agreement", label: "1. Acceptance of Terms", icon: BookOpen },
    { id: "bookings", label: "2. Reservations & Payments", icon: Calendar },
    { id: "stay", label: "3. Check-In & Stay Policies", icon: HelpCircle },
    { id: "cancellations", label: "4. Cancellation & Refunds", icon: AlertCircle },
    { id: "conduct", label: "5. Cottage Rules & Damage", icon: AlertTriangle },
    { id: "liability", label: "6. Limitation of Liability", icon: ShieldAlert },
    { id: "ip", label: "7. Intellectual Property", icon: Scale },
    { id: "law", label: "8. Governing Law", icon: Scale }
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
              Usage Agreement
            </span>
            <span className="w-6 h-[1.5px] bg-[#E07A5F]" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className={`text-4xl md:text-6xl font-semibold tracking-tight text-[#0F3433] ${playfair.className}`}
          >
            Terms of Service
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-500 text-sm md:text-base mt-4 leading-relaxed font-light"
          >
            Last Updated: May 24, 2026. Please read these terms carefully before booking a cottage or dining with us at D'Naina's Dreamland near Pawna Lake.
          </motion.p>
        </div>

        {/* Dynamic Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Sticky Left Navigation (Desktop only) */}
          <div className="hidden lg:block lg:col-span-4 sticky top-32 bg-white/60 backdrop-blur-md p-6 rounded-[2rem] border border-gray-200/50 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F3433] mb-4 pb-2 border-b border-gray-100">
              Sections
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

          {/* Terms Content Column */}
          <div className="col-span-1 lg:col-span-8 flex flex-col gap-10">
            {/* 1. Acceptance of Terms */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              id="agreement"
              className="bg-white p-8 md:p-10 rounded-[2rem] border border-gray-100 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-[#0F3433]/5 flex items-center justify-center text-[#E67E22]">
                  <BookOpen size={20} />
                </div>
                <h2 className={`text-2xl font-semibold text-[#0F3433] ${playfair.className}`}>
                  1. Acceptance of Terms
                </h2>
              </div>
              <div className="text-gray-600 text-sm md:text-base leading-relaxed space-y-4 font-light">
                <p>
                  These Terms of Service govern your use of the website of <strong>D Naina's Dreamland & Baarish Restaurant</strong>, our integrated digital booking software, and your physical occupancy of our lakeside property in Thakursai, Maharashtra.
                </p>
                <p>
                  By accessing, browsing, or placing a booking on this website, you confirm that you have read, understood, and agreed to be legally bound by these terms. <strong>If you do not agree with any part of these conditions, please refrain from using our booking services or visiting our resort.</strong>
                </p>
                <p>
                  <strong>Eligibility:</strong> You must be at least 18 years of age and possess legal authority to enter into a binding agreement to complete bookings or process online transactions.
                </p>
              </div>
            </motion.section>

            {/* 2. Reservations & Payments */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              id="bookings"
              className="bg-white p-8 md:p-10 rounded-[2rem] border border-gray-100 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-[#0F3433]/5 flex items-center justify-center text-[#E67E22]">
                  <Calendar size={20} />
                </div>
                <h2 className={`text-2xl font-semibold text-[#0F3433] ${playfair.className}`}>
                  2. Reservations & Payments
                </h2>
              </div>
              <div className="text-gray-600 text-sm md:text-base leading-relaxed space-y-4 font-light">
                <p>
                  Making reservations at D Naina's Dreamland is subject to the following rules:
                </p>
                <ul className="list-disc pl-5 space-y-3">
                  <li>
                    <strong>Rate & Taxes:</strong> Cottage pricing and dining package rates are detailed dynamically in the booking panel. All published room charges are subject to statutory Goods and Services Tax (GST) and local administrative service fees.
                  </li>
                  <li>
                    <strong>Advance Deposit:</strong> A valid advance booking fee or complete payment is required to confirm reservation dates. Bookings are considered confirmed only upon receipt of booking email confirmations containing serial invoices.
                  </li>
                  <li>
                    <strong>Secure Payment Processing:</strong> Payments are processed using third-party payment gateways (Razorpay). By completing a booking, you authorize our transaction partners to bill the exact price details to your specified credit card or bank details.
                  </li>
                  <li>
                    <strong>Price Changes:</strong> We reserve the right to modify room rates, activity charges, or restaurant menus due to peak holiday seasons, changes in local tax regulations, or operational shifts. Confirmed bookings will be honored at the original booked rates.
                  </li>
                </ul>
              </div>
            </motion.section>

            {/* 3. Check-In & Stay Policies */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              id="stay"
              className="bg-white p-8 md:p-10 rounded-[2rem] border border-gray-100 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-[#0F3433]/5 flex items-center justify-center text-[#E67E22]">
                  <HelpCircle size={20} />
                </div>
                <h2 className={`text-2xl font-semibold text-[#0F3433] ${playfair.className}`}>
                  3. Check-In & Stay Policies
                </h2>
              </div>
              <div className="text-gray-600 text-sm md:text-base leading-relaxed space-y-4 font-light">
                <p>
                  To ensure comfort and local compliance, all staying guests must respect the following scheduling and documentation rules:
                </p>
                <div className="bg-[#0F3433]/5 p-5 rounded-2xl border border-gray-100 my-4 grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-xs uppercase font-bold tracking-wider text-[#0F3433]">Check-In Time</span>
                    <p className="text-lg font-semibold text-[#E67E22] mt-1">2:00 PM onwards</p>
                    <p className="text-[10px] text-gray-500 font-light leading-snug">Early check-in is subject to cottage availability and additional fees.</p>
                  </div>
                  <div className="border-l border-gray-200 pl-4">
                    <span className="text-xs uppercase font-bold tracking-wider text-[#0F3433]">Check-Out Time</span>
                    <p className="text-lg font-semibold text-[#E67E22] mt-1">By 11:00 AM</p>
                    <p className="text-[10px] text-gray-500 font-light leading-snug">Late check-out request must be verified with front desk by 9:00 AM.</p>
                  </div>
                </div>
                <ul className="list-disc pl-5 space-y-3">
                  <li>
                    <strong>Guest Identification:</strong> According to local laws, every staying adult must present a valid government-issued photo identification (Aadhaar Card, Passport, or Voter ID) at check-in. PAN Cards are not accepted as proof of residential address.
                  </li>
                  <li>
                    <strong>Occupancy Restrictions:</strong> The maximum occupant capacity per French Cottage is restricted to 3 adults (or 2 adults and 2 children). Extra beds/mattresses are subject to billing charges and must be confirmed prior to check-in.
                  </li>
                  <li>
                    <strong>Foreign Nationals:</strong> Staying foreign nationals must present a valid international passport and an active Indian travel visa or OCI details for guest register records.
                  </li>
                </ul>
              </div>
            </motion.section>

            {/* 4. Cancellation & Refunds */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              id="cancellations"
              className="bg-white p-8 md:p-10 rounded-[2rem] border border-gray-100 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-[#0F3433]/5 flex items-center justify-center text-[#E67E22]">
                  <AlertCircle size={20} />
                </div>
                <h2 className={`text-2xl font-semibold text-[#0F3433] ${playfair.className}`}>
                  4. Cancellation & Refunds
                </h2>
              </div>
              <div className="text-gray-600 text-sm md:text-base leading-relaxed space-y-4 font-light">
                <p>
                  We understand that plans can change. Cancellations are subject to the following refund schedules:
                </p>
                <div className="space-y-3.5 border-l-2 border-[#E67E22] pl-5 my-4">
                  <div>
                    <h5 className="font-bold text-xs text-[#0F3433] uppercase">More than 7 Days Prior to Check-In</h5>
                    <p className="text-xs text-gray-500 font-light mt-0.5">Eligible for a 100% refund of the booking amount, minus a 3% gateway transaction processing charge.</p>
                  </div>
                  <div>
                    <h5 className="font-bold text-xs text-[#0F3433] uppercase">Between 3 to 7 Days Prior</h5>
                    <p className="text-xs text-gray-500 font-light mt-0.5">Eligible for a 50% refund, or a 100% booking credit coupon redeemable within 3 months of the original stay date.</p>
                  </div>
                  <div>
                    <h5 className="font-bold text-xs text-[#0F3433] uppercase">Less than 72 Hours Prior or No-Show</h5>
                    <p className="text-xs text-gray-500 font-light mt-0.5">No refunds or credits will be provided. The reservation amount will be fully forfeited.</p>
                  </div>
                </div>
                <p>
                  <strong>Weather & Dam Conditions:</strong> Pawna Lake is prone to heavy seasonal monsoons or fluctuating dam water releases. We do not offer cash refunds for bad weather unless the local administration orders complete regional evacuations or blocks access roads (Force Majeure).
                </p>
              </div>
            </motion.section>

            {/* 5. Cottage Rules & Damage */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              id="conduct"
              className="bg-white p-8 md:p-10 rounded-[2rem] border border-gray-100 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-[#0F3433]/5 flex items-center justify-center text-[#E67E22]">
                  <AlertTriangle size={20} />
                </div>
                <h2 className={`text-2xl font-semibold text-[#0F3433] ${playfair.className}`}>
                  5. Cottage Rules & Damage
                </h2>
              </div>
              <div className="text-gray-600 text-sm md:text-base leading-relaxed space-y-4 font-light">
                <p>
                  We are dedicated to preserving a peaceful, natural lakeside haven. Guests are expected to abide by our property guidelines:
                </p>
                <ul className="list-disc pl-5 space-y-3.5">
                  <li>
                    <strong>No Smoking Policy:</strong> Smoking of tobacco, e-cigarettes, or any illegal substances inside the wooden cottages or AC bedrooms is strictly prohibited. Smoking is allowed only in designated outdoor zones. A standard cleaning fee of ₹5,000 will be charged for violations.
                  </li>
                  <li>
                    <strong>Quiet Hours:</strong> Quiet hours are enforced between 10:30 PM and 7:00 AM out of respect for other staying guests and local wildlife. Loud music, shouting, or noisy outdoor gatherings near the lakeside deck during these hours are prohibited.
                  </li>
                  <li>
                    <strong>Damage to Property:</strong> Guests are responsible for any breakages, stains, structural damage, or lost room keys during their stay. We reserve the right to invoice and charge credit cards or request deposit adjustments to cover repair or replacement costs.
                  </li>
                  <li>
                    <strong>Pet Policy:</strong> Standard domesticated pets are permitted only under pre-confirmed "pet-friendly" cottage bookings. Pets must remain leashed in public gardens and are not allowed inside the main swimming or dining pools.
                  </li>
                </ul>
              </div>
            </motion.section>

            {/* 6. Limitation of Liability */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              id="liability"
              className="bg-white p-8 md:p-10 rounded-[2rem] border border-gray-100 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-[#0F3433]/5 flex items-center justify-center text-[#E67E22]">
                  <ShieldAlert size={20} />
                </div>
                <h2 className={`text-2xl font-semibold text-[#0F3433] ${playfair.className}`}>
                  6. Limitation of Liability
                </h2>
              </div>
              <div className="text-gray-600 text-sm md:text-base leading-relaxed space-y-4 font-light">
                <p>
                  D Naina's Dreamland provides luxury stays and adventure dining with the following liability limitations:
                </p>
                <ul className="list-disc pl-5 space-y-3">
                  <li>
                    <strong>Personal Belongings:</strong> We are not responsible for the loss, theft, or damage of personal valuable items, electronics, cash, or jewellery kept in cottages or left in vehicles within our parking areas. Guests are advised to use safety lockers or keep valuables secure.
                  </li>
                  <li>
                    <strong>Lakeside Activities & Kayaking:</strong> Participating in lake sports, kayaking, or hiking around Pawna Lake is entirely at the participant's risk. Guests must wear life jackets and follow instructions from safety guides. We assume no liability for personal injuries or accidents.
                  </li>
                  <li>
                    <strong>Force Majeure:</strong> We are not liable for service interruptions, power outages, local network issues, or cancellations resulting from natural disasters, heavy rains, landslides, government strikes, or pandemic shutdowns.
                  </li>
                </ul>
              </div>
            </motion.section>

            {/* 7. Intellectual Property */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              id="ip"
              className="bg-white p-8 md:p-10 rounded-[2rem] border border-gray-100 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-[#0F3433]/5 flex items-center justify-center text-[#E67E22]">
                  <Scale size={20} />
                </div>
                <h2 className={`text-2xl font-semibold text-[#0F3433] ${playfair.className}`}>
                  7. Intellectual Property
                </h2>
              </div>
              <div className="text-gray-600 text-sm md:text-base leading-relaxed space-y-4 font-light">
                <p>
                  The D'Naina's Dreamland brand assets, including logos, photographs, webpage layouts, graphics, menus, styling colors, booking code, and descriptions, are our exclusive intellectual property.
                </p>
                <p>
                  <strong>Restrictions:</strong> You may not copy, capture, distribute, display, hotlink, or reproduce any photos from our gallery, cottage descriptions, or brand assets for commercial purposes without explicit, signed consent from D'Naina's Dreamland management.
                </p>
              </div>
            </motion.section>

            {/* 8. Governing Law */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              id="law"
              className="bg-white p-8 md:p-10 rounded-[2rem] border border-gray-100 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-[#0F3433]/5 flex items-center justify-center text-[#E67E22]">
                  <Scale size={20} />
                </div>
                <h2 className={`text-2xl font-semibold text-[#0F3433] ${playfair.className}`}>
                  8. Governing Law
                </h2>
              </div>
              <div className="text-gray-600 text-sm md:text-base leading-relaxed space-y-4 font-light">
                <p>
                  These Terms of Service and your relationship with D'Naina's Dreamland are governed by, and interpreted in accordance with, the laws of the State of Maharashtra and India.
                </p>
                <p>
                  <strong>Jurisdiction:</strong> Any legal actions, claims, or dispute proceedings arising out of this agreement, booking transactions, or cottage occupancy shall be submitted exclusively to the jurisdiction of the competent courts in Lonavala or Pune, Maharashtra.
                </p>
                <p className="mt-8 border-t border-gray-100 pt-6">
                  If you have any questions or require clarification regarding our Terms of Service, please reach out to us at:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-[#0F3433]/5 p-6 rounded-2xl border border-gray-100 mt-4">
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
