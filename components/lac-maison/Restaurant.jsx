import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const Restaurant = () => {
  return (
    <section id="restaurant" className="py-24 bg-[#F9F6F1] overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          {/* Image Section */}
          <div className="relative w-full lg:w-1/2">
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl transform lg:-rotate-2 hover:rotate-0 transition-transform duration-700">
              <Image
                src="/img/img9.jpeg"
                alt="Lakeside Dining"
                width={800}
                height={1000}
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#E67E22]/10 rounded-full blur-3xl z-0" />
            <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-[#0F3433]/5 rounded-full blur-3xl z-0" />
          </div>

          {/* Content Section */}
          <div className="w-full lg:w-1/2">
            <span className="text-[#E67E22] text-sm font-bold uppercase tracking-[0.3em] mb-4 block">
              The Kitchen
            </span>
            <h2 className="text-[#0F3433] text-4xl md:text-6xl font-serif mb-8 leading-tight">
              A table by <br /> <span className="italic text-[#E67E22]">the water</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-10 max-w-xl">
              Our open-air restaurant pulls flavors from across the world — French 
              classics, Indian comfort food, Asian street favorites, and a 
              wood-fired oven that runs from sunrise to last light.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6">
              {/* <button className="bg-[#0F3433] text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-[#154645] transition-all flex items-center justify-center gap-2 group">
                Explore the menu
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button> */}
              <Link href="tel:+919892100098" target="_blank" className="bg-[#0F3433] text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-[#154645] transition-all flex items-center justify-center gap-2 group">
                Book a table
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Restaurant;
