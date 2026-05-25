"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Users, Maximize, ArrowRight, Wind, Loader2 } from "lucide-react";

const Cottages = () => {
  const [cottages, setCottages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchCottages() {
      try {
        const res = await fetch("/api/cottages");
        if (!res.ok) throw new Error("Failed to fetch cottages");
        const json = await res.json();
        if (json.success && Array.isArray(json.data)) {
          setCottages(json.data);
        } else {
          throw new Error("Invalid response format");
        }
      } catch (err) {
        console.error("Error fetching cottages:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchCottages();
  }, []);

  if (loading) {
    return (
      <section id="cottages" className="py-24 bg-white">
        <div className="container mx-auto px-6 text-center py-20 flex flex-col items-center justify-center gap-4 text-[#0F3433]">
          <Loader2 size={36} className="animate-spin text-[#E67E22]" />
          <p className="text-sm text-gray-400 uppercase tracking-widest">
            Loading cottages…
          </p>
        </div>
      </section>
    );
  }

  if (error || cottages.length === 0) {
    return null; // Fallback to not rendering if there's an error or no cottages are found
  }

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
          {cottages.map((cottage) => (
            <div key={cottage._id || cottage.name} className="group flex flex-col bg-[#F9F6F1] rounded-[2.5rem] overflow-hidden hover:shadow-2xl hover:shadow-green-900/10 transition-all duration-700">
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={cottage.images?.[0] || cottage.image || "/img/img2.jpeg"}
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
                  {cottage.description || cottage.desc}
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
