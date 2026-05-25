"use client";

import React, { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const fallbackTestimonials = [
  {
    name: "Ananya Deshmukh",
    designation: "Local Guide (Google Review)",
    quote: "An absolute slice of heaven in Pawna. The French-themed cottages are stunningly designed, and the lake views at sunrise are breathtaking. 5 stars are not enough!",
    rating: 5,
  },
  {
    name: "Rohan Mehta",
    designation: "Google Reviewer",
    quote: "Three nights of pure bliss. The attention to detail in the Buttercup cottage was exquisite. Sitting by the bonfire with lake views was magical.",
    rating: 5,
  },
  {
    name: "Priya Nair",
    designation: "Local Guide (Google Review)",
    quote: "The hospitality here is unmatched. The staff went out of their way to set up a private lakeside dinner. Highly recommend the Amber Glow cottage!",
    rating: 5,
  },
];

const Testimonial = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const res = await fetch("/api/testimonials");
        const json = await res.json();
        if (json.success && json.data?.length > 0) {
          setTestimonials(json.data);
        } else {
          setTestimonials(fallbackTestimonials);
        }
      } catch (err) {
        console.error("Error fetching testimonials:", err);
        setTestimonials(fallbackTestimonials);
      } finally {
        setLoading(false);
      }
    };
    fetchTestimonials();
  }, []);

  // 5-second automatic carousel timer
  useEffect(() => {
    if (testimonials.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [testimonials]);

  if (loading) {
    return (
      <section className="py-32 bg-[#0F3433] relative overflow-hidden flex items-center justify-center min-h-[400px]">
        <div className="animate-pulse flex flex-col items-center">
          <div className="flex gap-1 mb-10">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="w-6 h-6 bg-white/10 rounded-full" />
            ))}
          </div>
          <div className="h-8 bg-white/15 rounded-lg w-[300px] md:w-[600px] mb-8" />
          <div className="h-4 bg-white/10 rounded-lg w-48" />
        </div>
      </section>
    );
  }

  const activeReview = testimonials[currentIndex] || fallbackTestimonials[0];

  return (
    <section className="py-32 bg-[#0F3433] relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 border-[40px] border-white rounded-full" />
        <div className="absolute -bottom-48 -right-24 w-[600px] h-[600px] border-[20px] border-white rounded-full" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        {/* Star Ratings */}
        <div className="flex justify-center gap-1 mb-10">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={24} fill="#E67E22" className="text-[#E67E22]" />
          ))}
        </div>

        {/* Carousel Transition Area */}
        <div className="max-w-4xl mx-auto min-h-[220px] md:min-h-[180px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={currentIndex}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="w-full"
            >
              <p className="text-white text-2xl md:text-4xl font-serif italic leading-tight mb-10">
                “{activeReview.quote}”
              </p>
              <footer className="text-white/60 uppercase tracking-[0.4em] font-bold text-sm">
                {activeReview.name}
                {activeReview.designation ? ` | ${activeReview.designation}` : ""}
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        {/* Navigation Dot Indicators */}
        {testimonials.length > 1 && (
          <div className="flex justify-center gap-2 mt-12">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  currentIndex === index ? "w-8 bg-[#E67E22]" : "w-2.5 bg-white/20 hover:bg-white/40"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Testimonial;
