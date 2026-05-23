import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Users, Maximize, ArrowRight, Wind } from "lucide-react";

const Cottages = () => {
  const cottages = [
    {
      name: "Buttercup Tiny French",
      image: "/img/img2.jpeg",
      desc: "A sunny, non-AC hideaway with queen bed and lake views.",
      sleeps: 2,
      size: "9 m²",
      price: "5,027",
      ac: false,
    },
    {
      name: "Cherry Blossom Tiny French",
      image: "/img/img3.jpeg",
      desc: "Charming non-AC cottage with in-room dining and mineral water.",
      sleeps: 2,
      size: "9 m²",
      price: "5,027",
      ac: false,
    },
    {
      name: "Green Dream Tiny French",
      image: "/img/img4.jpeg",
      desc: "Air-conditioned comfort with lake views and laundry service.",
      sleeps: 2,
      size: "9 m²",
      price: "6,507",
      ac: true,
    },
    {
      name: "Cotton Candy Tiny French",
      image: "/img/img5.jpeg",
      desc: "A pastel-hued AC cottage with housekeeping and in-room dining.",
      sleeps: 2,
      size: "9 m²",
      price: "6,507",
      ac: true,
    },
    {
      name: "Blueberry Bliss Tiny French",
      image: "/img/img6.jpeg",
      desc: "Cool AC retreat with queen bed and a dreamy lake-facing balcony.",
      sleeps: 2,
      size: "9 m²",
      price: "6,507",
      ac: true,
    },
    {
      name: "Amber Glow Tiny French",
      image: "/img/img7.jpeg",
      desc: "Premium AC cottage with warm amber tones, mineral water, and a sofa.",
      sleeps: 2,
      size: "9 m²",
      price: "6,950",
      ac: true,
    },
  ];

  return (
    <section id="cottages" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <span className="text-[#E67E22] text-sm font-bold uppercase tracking-[0.3em] mb-4 block">
              Stay with us
            </span>
            <h2 className="text-[#0F3433] text-4xl md:text-5xl font-serif leading-tight">
              Our <span className="italic">cottages</span>
            </h2>
          </div>
          <Link 
            href="/cottages" 
            className="group flex items-center gap-2 text-[#0F3433] font-bold uppercase tracking-widest text-sm border-b-2 border-[#0F3433]/10 pb-1 hover:border-[#E67E22] transition-all"
          >
            View all cottages
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {cottages.map((cottage, idx) => (
            <div key={idx} className="group flex flex-col bg-[#F9F6F1] rounded-[2.5rem] overflow-hidden hover:shadow-2xl hover:shadow-green-900/10 transition-all duration-700">
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={cottage.image}
                  alt={cottage.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-1000"
                />
                {/* Price badge */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full shadow-lg">
                  <p className="text-[#0F3433] font-bold text-sm">
                    ₹{cottage.price} <span className="text-[10px] uppercase text-gray-500 font-medium">/ night</span>
                  </p>
                </div>
                {/* AC badge */}
                <div className={`absolute top-4 left-4 flex items-center gap-1 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm ${cottage.ac ? "bg-[#0F3433] text-white" : "bg-amber-100 text-amber-800"}`}>
                  {cottage.ac && <Wind size={10} />}
                  {cottage.ac ? "AC" : "Non-AC"}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-[#0F3433] text-xl font-serif font-bold mb-2">{cottage.name}</h3>
                <p className="text-gray-500 text-sm mb-5 leading-relaxed">
                  {cottage.desc}
                </p>
                
                <div className="mt-auto flex items-center gap-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center gap-1.5 text-gray-400">
                    <Users size={14} />
                    <span className="text-xs font-bold uppercase tracking-tighter">Sleeps {cottage.sleeps}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-gray-400">
                    <Maximize size={14} />
                    <span className="text-xs font-bold uppercase tracking-tighter">{cottage.size}</span>
                  </div>
                  <span className="ml-auto text-[10px] font-bold text-[#E67E22] uppercase tracking-wider">Lake View</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Cottages;
