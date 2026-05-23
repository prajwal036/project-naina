import React from "react";
import { Star } from "lucide-react";

const Testimonial = () => {
  return (
    <section className="py-32 bg-[#0F3433] relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 border-[40px] border-white rounded-full" />
        <div className="absolute -bottom-48 -right-24 w-[600px] h-[600px] border-[20px] border-white rounded-full" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="flex justify-center gap-1 mb-10">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={24} fill="#E67E22" className="text-[#E67E22]" />
          ))}
        </div>

        <blockquote className="max-w-4xl mx-auto">
          <p className="text-white text-3xl md:text-5xl font-serif italic leading-tight mb-12">
            “Three nights felt like a season. The lake at dawn, the dumplings 
            at dusk — we're already planning the return.”
          </p>
          <footer className="text-white/60 uppercase tracking-[0.4em] font-bold text-sm">
            Ananya & Rohan, Bengaluru
          </footer>
        </blockquote>
      </div>
    </section>
  );
};

export default Testimonial;
