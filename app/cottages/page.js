"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Users,
  Maximize,
  ArrowRight,
  Wifi,
  Wind,
  Coffee,
  Bath,
  Car,
  ChevronLeft,
  ChevronRight,
  Check,
  Phone,
  Mail,
  MapPin,
  Star,
  Bed,
  ArrowLeft,
} from "lucide-react";
import Navbar from "../../components/lac-maison/Navbar";
import Footer from "../../components/lac-maison/Footer";

// ── data ────────────────────────────────────────────────────────────────────
const cottages = [
  {
    id: 1,
    name: "Buttercup Tiny French",
    tagline: "A sunny non-AC hideaway with lake views.",
    description:
      "Wake up to the gentle shimmer of Pawna Lake from this cosy Buttercup cottage. A cheerful non-AC retreat featuring a queen bed, private bathroom, housekeeping, and lakeside serenity — perfect for a budget-friendly escape into nature.",
    price: "5,027",
    priceNum: 5027,
    sleeps: 2,
    size: "9 m²",
    beds: "1 Queen Bed",
    ac: false,
    images: ["/img/img2.jpeg", "/img/img5.jpeg", "/img/img8.jpeg"],
    amenities: ["Lake View", "Room Service", "Housekeeping", "Parking", "Free Wi-Fi", "Laundry"],
    amenityIcons: [MapPin, Coffee, Star, Car, Wifi, Bath],
    highlights: [
      "Stunning Pawna Lake views",
      "1 Queen bed with fresh linens",
      "Daily housekeeping",
      "Free onsite parking",
    ],
    tag: "Best Value",
    tagColor: "bg-amber-600",
  },
  {
    id: 2,
    name: "Cherry Blossom Tiny French",
    tagline: "Charming non-AC cottage with in-room dining.",
    description:
      "The Cherry Blossom cottage blends rustic French charm with lake-facing tranquillity. A non-AC unit offering in-room dining, complimentary mineral water, and daily housekeeping — ideal for those who love the breeze over the air conditioning.",
    price: "5,027",
    priceNum: 5027,
    sleeps: 2,
    size: "9 m²",
    beds: "1 Queen Bed",
    ac: false,
    images: ["/img/img3.jpeg", "/img/img6.jpeg", "/img/img9.jpeg"],
    amenities: ["Lake View", "In-room Dining", "Mineral Water", "Housekeeping", "Parking", "Free Wi-Fi"],
    amenityIcons: [MapPin, Coffee, Bath, Star, Car, Wifi],
    highlights: [
      "Lake-facing cottage",
      "In-room dining service",
      "Complimentary mineral water",
      "Daily housekeeping",
    ],
    tag: "Fan Favourite",
    tagColor: "bg-rose-500",
  },
  {
    id: 3,
    name: "Green Dream Tiny French",
    tagline: "Air-conditioned comfort meets lakeview bliss.",
    description:
      "Step into the Green Dream — a cool, air-conditioned haven with Pawna Lake framed through your window. This AC cottage includes laundry service, a private bathroom, and all the comfort you need for a refreshing retreat.",
    price: "6,507",
    priceNum: 6507,
    sleeps: 2,
    size: "9 m²",
    beds: "1 Queen Bed",
    ac: true,
    images: ["/img/img4.jpeg", "/img/img7.jpeg", "/img/img10.jpeg"],
    amenities: ["Lake View", "Air Conditioning", "Laundry", "Parking", "Free Wi-Fi", "Housekeeping"],
    amenityIcons: [MapPin, Wind, Bath, Car, Wifi, Star],
    highlights: [
      "Room-controlled air conditioning",
      "Private bathroom with geyser",
      "Laundry service available",
      "Scenic Pawna Lake views",
    ],
    tag: "AC Comfort",
    tagColor: "bg-[#0F3433]",
  },
  {
    id: 4,
    name: "Cotton Candy Tiny French",
    tagline: "Pastel-hued AC cottage with in-room dining.",
    description:
      "Light, airy, and utterly delightful — the Cotton Candy cottage brings together soft pastel interiors with the cool comfort of air conditioning. Enjoy in-room dining and daily housekeeping while Pawna Lake sparkles outside your window.",
    price: "6,507",
    priceNum: 6507,
    sleeps: 2,
    size: "9 m²",
    beds: "1 Queen Bed",
    ac: true,
    images: ["/img/img5.jpeg", "/img/img11.jpeg", "/img/img2.jpeg"],
    amenities: ["Lake View", "Air Conditioning", "In-room Dining", "Housekeeping", "Parking", "Free Wi-Fi"],
    amenityIcons: [MapPin, Wind, Coffee, Star, Car, Wifi],
    highlights: [
      "Room-controlled AC",
      "In-room dining service",
      "Daily housekeeping",
      "Lakeside setting",
    ],
    tag: "Most Popular",
    tagColor: "bg-[#E67E22]",
  },
  {
    id: 5,
    name: "Blueberry Bliss Tiny French",
    tagline: "Cool AC retreat with a lake-facing balcony.",
    description:
      "Sink into the Blueberry Bliss — a breezy AC cottage where cool interiors meet breathtaking lake panoramas. A queen bed, private bathroom, and a serene balcony overlooking Pawna Lake make this cottage a guest favourite.",
    price: "6,507",
    priceNum: 6507,
    sleeps: 2,
    size: "9 m²",
    beds: "1 Queen Bed",
    ac: true,
    images: ["/img/img6.jpeg", "/img/img12.jpeg", "/img/img3.jpeg"],
    amenities: ["Lake View", "Air Conditioning", "Private Balcony", "Housekeeping", "Parking", "Free Wi-Fi"],
    amenityIcons: [MapPin, Wind, Star, Bath, Car, Wifi],
    highlights: [
      "Private lake-facing balcony",
      "Room-controlled air conditioning",
      "Queen bed with premium linens",
      "Spectacular Pawna views",
    ],
    tag: "Lake Balcony",
    tagColor: "bg-blue-700",
  },
  {
    id: 6,
    name: "Amber Glow Tiny French",
    tagline: "Premium AC cottage with warm amber interiors.",
    description:
      "The Amber Glow is our most premium offering — a warm, AC-cooled sanctuary adorned with amber tones and natural textures. It features a queen bed, a sofa in select units, complimentary mineral water, and the finest lakeside views at the property.",
    price: "6,950",
    priceNum: 6950,
    sleeps: 2,
    size: "9 m²",
    beds: "1 Queen Bed",
    ac: true,
    images: ["/img/img7.jpeg", "/img/img13.jpeg", "/img/img4.jpeg"],
    amenities: ["Lake View", "Air Conditioning", "Sofa Lounge", "Mineral Water", "Parking", "Free Wi-Fi"],
    amenityIcons: [MapPin, Wind, Star, Bath, Car, Wifi],
    highlights: [
      "Premium amber-toned interiors",
      "Sofa lounge (select units)",
      "Complimentary mineral water",
      "Best-in-property lake views",
    ],
    tag: "Premium",
    tagColor: "bg-amber-700",
  },
];

// ── CottageImageCarousel ────────────────────────────────────────────────────
function CottageImageCarousel({ images, name }) {
  const [active, setActive] = useState(0);

  const prev = () => setActive((p) => (p - 1 + images.length) % images.length);
  const next = () => setActive((p) => (p + 1) % images.length);

  return (
    <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden group">
      {images.map((src, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-700 ${
            i === active ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={src}
            alt={`${name} - view ${i + 1}`}
            fill
            className="object-cover"
          />
        </div>
      ))}

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

      {/* Arrows */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:bg-white"
      >
        <ChevronLeft size={20} className="text-[#0F3433]" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:bg-white"
      >
        <ChevronRight size={20} className="text-[#0F3433]" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`rounded-full transition-all duration-300 ${
              i === active ? "w-6 h-2 bg-white" : "w-2 h-2 bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

// ── Page ────────────────────────────────────────────────────────────────────
export default function CottagesPage() {
  return (
    <main className="min-h-screen bg-[#F9F6F1]">
      <Navbar />

      {/* ── Hero ── */}
      <section className="relative h-[70vh] min-h-[480px] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/img/img1.jpeg"
            alt="Cottages at D Naina's Dreamland"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/20" />
        </div>

        <div className="relative z-10 text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block text-[#E67E22] text-xs md:text-sm font-bold uppercase tracking-[0.35em] mb-5">
              Stay with us
            </span>
            <h1 className="text-white text-5xl md:text-7xl font-serif italic mb-6 leading-tight">
              Our <span className="not-italic font-bold">Cottages</span>
            </h1>
            <p className="text-white/80 max-w-xl mx-auto text-base md:text-lg leading-relaxed font-light">
              Each cottage is a handcrafted story — designed for intimacy,
              steeped in nature, and built for memories that last a lifetime.
            </p>
          </motion.div>

          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-8 flex items-center justify-center gap-3 text-white/60 text-xs uppercase tracking-widest"
          >
            <Link href="/" className="hover:text-[#E67E22] transition-colors flex items-center gap-1">
              <ArrowLeft size={12} /> Home
            </Link>
            <span>/</span>
            <span className="text-white">Cottages</span>
          </motion.div>
        </div>
      </section>

      {/* ── Quick Stats Bar ── */}
      <section className="bg-[#0F3433] py-6">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { label: "Cottages", value: "6" },
              { label: "Lake Views", value: "100%" },
              { label: "Guest Rating", value: "4.9 ★" },
              { label: "Nights Booked", value: "2,400+" },
            ].map((s, i) => (
              <div key={i}>
                <p className="text-[#E67E22] text-2xl md:text-3xl font-bold font-serif">{s.value}</p>
                <p className="text-white/60 text-xs uppercase tracking-widest mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Cottages Listing ── */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-6">
          {cottages.map((cottage, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.div
                key={cottage.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className={`flex flex-col ${
                  isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                } gap-10 xl:gap-16 items-center mb-24 md:mb-36 last:mb-0`}
              >
                {/* Image side */}
                <div className="w-full lg:w-1/2 h-[380px] md:h-[500px] relative">
                  <CottageImageCarousel images={cottage.images} name={cottage.name} />

                  {/* Tag badge */}
                  <div
                    className={`absolute top-6 left-6 z-10 ${cottage.tagColor} text-white text-[10px] uppercase tracking-widest font-bold px-4 py-1.5 rounded-full shadow-lg`}
                  >
                    {cottage.tag}
                  </div>

                  {/* Price badge */}
                  <div className="absolute bottom-6 right-6 z-10 bg-white/90 backdrop-blur-md px-5 py-3 rounded-2xl shadow-xl">
                    <p className="text-[#0F3433] font-bold text-lg leading-none">
                      ₹{cottage.price}
                    </p>
                    <p className="text-gray-400 text-[10px] uppercase tracking-wider mt-1">
                      per night
                    </p>
                  </div>
                </div>

                {/* Content side */}
                <div className="w-full lg:w-1/2">
                  {/* Number */}
                  <span className="text-[#E67E22]/20 text-7xl font-bold font-serif leading-none select-none">
                    0{idx + 1}
                  </span>

                  <div className="-mt-4">
                    <span className="text-[#E67E22] text-xs font-bold uppercase tracking-[0.3em]">
                      {cottage.tagline}
                    </span>
                    <h2 className="text-[#0F3433] text-3xl md:text-4xl font-serif font-bold mt-2 mb-4">
                      {cottage.name}
                    </h2>
                    <p className="text-gray-500 leading-relaxed mb-6 text-sm md:text-base">
                      {cottage.description}
                    </p>

                    {/* Quick specs */}
                    <div className="flex flex-wrap gap-5 mb-8 py-6 border-y border-gray-200">
                      <div className="flex items-center gap-2 text-gray-500 text-sm">
                        <Users size={16} className="text-[#E67E22]" />
                        <span>Sleeps <strong className="text-[#0F3433]">{cottage.sleeps}</strong></span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-500 text-sm">
                        <Maximize size={16} className="text-[#E67E22]" />
                        <span><strong className="text-[#0F3433]">{cottage.size}</strong></span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-500 text-sm">
                        <Bed size={16} className="text-[#E67E22]" />
                        <span><strong className="text-[#0F3433]">{cottage.beds}</strong></span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-500 text-sm">
                        <Wind size={16} className="text-[#E67E22]" />
                        <span><strong className="text-[#0F3433]">{cottage.ac ? "AC" : "Non-AC"}</strong></span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-500 text-sm">
                        <Star size={16} className="text-[#E67E22] fill-[#E67E22]" />
                        <span><strong className="text-[#0F3433]">4.9</strong> rating</span>
                      </div>
                    </div>

                    {/* Highlights */}
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 mb-8">
                      {cottage.highlights.map((h, i) => (
                        <li key={i} className="flex items-center gap-2 text-gray-600 text-sm">
                          <span className="w-5 h-5 bg-[#E67E22]/10 rounded-full flex items-center justify-center shrink-0">
                            <Check size={12} className="text-[#E67E22]" />
                          </span>
                          {h}
                        </li>
                      ))}
                    </ul>

                    {/* Amenity icons */}
                    <div className="flex flex-wrap gap-3 mb-8">
                      {cottage.amenities.map((label, i) => {
                        const Icon = cottage.amenityIcons[i];
                        return (
                          <div
                            key={i}
                            title={label}
                            className="flex items-center gap-2 bg-white rounded-xl px-3 py-2 shadow-sm text-[#0F3433] text-xs font-medium border border-gray-100"
                          >
                            <Icon size={14} className="text-[#E67E22]" />
                            {label}
                          </div>
                        );
                      })}
                    </div>

                    {/* CTA */}
                    <div className="flex flex-wrap gap-4">
                      <Link
                        href="#booking"
                        className="bg-[#E67E22] text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-[#D35400] transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-orange-500/20 flex items-center gap-2 group"
                      >
                        Book This Cottage
                        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </Link>
                      <Link
                        href="#booking"
                        className="border-2 border-[#0F3433] text-[#0F3433] px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-[#0F3433] hover:text-white transition-all"
                      >
                        Check Availability
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ── Amenities Grid ── */}
      <section className="bg-white py-20 md:py-28">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-[#E67E22] text-xs font-bold uppercase tracking-[0.3em] mb-4 block">
              What's included
            </span>
            <h2 className="text-[#0F3433] text-4xl md:text-5xl font-serif">
              Every cottage <span className="italic">includes</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { icon: Wifi, label: "High-Speed Wi-Fi" },
              { icon: Wind, label: "Air Conditioning" },
              { icon: MapPin, label: "Lake View" },
              { icon: Bath, label: "Private Bathroom" },
              { icon: Star, label: "Housekeeping" },
              { icon: Car, label: "Free Parking" },
            ].map((a, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="group flex flex-col items-center text-center p-6 rounded-3xl bg-[#F9F6F1] hover:bg-[#0F3433] transition-all duration-500"
              >
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-4 shadow-sm group-hover:bg-[#E67E22] transition-all duration-500">
                  <a.icon size={22} className="text-[#0F3433] group-hover:text-white transition-colors duration-500" />
                </div>
                <p className="text-[#0F3433] group-hover:text-white text-xs font-bold uppercase tracking-wider transition-colors duration-500">
                  {a.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Gallery Strip ── */}
      <section className="py-20 md:py-28 bg-[#F9F6F1] overflow-hidden">
        <div className="container mx-auto px-6 mb-12">
          <span className="text-[#E67E22] text-xs font-bold uppercase tracking-[0.3em] mb-4 block">
            Life at the lake
          </span>
          <h2 className="text-[#0F3433] text-4xl md:text-5xl font-serif">
            A glimpse of <span className="italic">paradise</span>
          </h2>
        </div>
        <div className="flex gap-4 pl-6 overflow-x-auto pb-4 scrollbar-hide">
          {[
            "/img/img8.jpeg",
            "/img/img9.jpeg",
            "/img/img10.jpeg",
            "/img/img11.jpeg",
            "/img/img12.jpeg",
            "/img/img13.jpeg",
          ].map((src, i) => (
            <div
              key={i}
              className="relative shrink-0 w-72 md:w-80 h-64 md:h-80 rounded-3xl overflow-hidden"
            >
              <Image
                src={src}
                alt={`Gallery image ${i + 1}`}
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          ))}
        </div>
      </section>

      {/* ── Booking CTA ── */}
      <section id="booking" className="bg-[#0F3433] py-20 md:py-28 relative overflow-hidden">
        {/* Decorative circle */}
        <div className="absolute -right-32 -top-32 w-96 h-96 rounded-full border border-white/5" />
        <div className="absolute -left-20 -bottom-20 w-72 h-72 rounded-full border border-white/5" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-[#E67E22] text-xs font-bold uppercase tracking-[0.3em] mb-4 block">
              Ready to escape?
            </span>
            <h2 className="text-white text-4xl md:text-5xl font-serif mb-6">
              Reserve your <span className="italic">lakeside stay</span>
            </h2>
            <p className="text-white/60 mb-10 leading-relaxed max-w-xl mx-auto">
              Join us for a season on the lake. All cottages include lakefront
              access, complimentary breakfast, and all the slow mornings you
              deserve.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="tel:+919000012345"
                className="flex items-center justify-center gap-3 bg-[#E67E22] text-white px-8 py-5 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-[#D35400] transition-all transform hover:scale-105 shadow-lg shadow-orange-500/20 group"
              >
                <Phone size={16} />
                Call to Book
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="mailto:hello@dnainasdreamland.com"
                className="flex items-center justify-center gap-3 border border-white/20 text-white px-8 py-5 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-white/10 transition-all"
              >
                <Mail size={16} />
                Email Us
              </Link>
            </div>

            <div className="flex items-center justify-center gap-3 mt-8 text-white/40 text-xs">
              <MapPin size={14} className="text-[#E67E22]" />
              Lakeside Road, Pawna Lake, Lonavala, Maharashtra
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
