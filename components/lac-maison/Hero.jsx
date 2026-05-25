"use client";

import React, { useState, useRef } from "react";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Calendar, Users, ArrowRight, Minus, Plus } from "lucide-react";
import DateRangePicker from "./DateRangePicker";

import { useSession } from "next-auth/react";
import { useLoginModal } from "../LoginModalProvider";

/* ── helpers ────────────────────────────── */
function formatDisplay(date) {
  if (!date) return null;
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function fmtShort(date) {
  if (!date) return null;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

/* ── Hero ────────────────────────────────── */
const Hero = () => {
  const router = useRouter();
  const { data: session } = useSession();
  const { openLoginModal } = useLoginModal();

  const [checkIn, setCheckIn] = useState(null);   // Date | null
  const [checkOut, setCheckOut] = useState(null); // Date | null
  const [guests, setGuests] = useState(2);
  const [pickerOpen, setPickerOpen] = useState(false);

  const bookingBarRef = useRef(null);

  /* Navigation to booking page */
  const handleBook = () => {
    const params = new URLSearchParams();
    if (checkIn) params.set("from", checkIn.toISOString());
    if (checkOut) params.set("to", checkOut.toISOString());
    params.set("guests", String(guests));
    const targetUrl = `/book?${params.toString()}`;

    if (session) {
      router.push(targetUrl);
    } else {
      openLoginModal(targetUrl);
    }
  };

  /* Date label in the button */
  const dateLabel = (() => {
    if (checkIn && checkOut) {
      return `${fmtShort(checkIn)} — ${fmtShort(checkOut)}`;
    }
    if (checkIn) return `${fmtShort(checkIn)} → Check-out`;
    return "Check-in → Check-out";
  })();

  return (
    <section className="relative h-screen w-full flex items-center justify-center z-20">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-30 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-white text-lg md:text-xl font-medium uppercase tracking-[0.3em] mb-4">
            Welcome to D Naina's Dreamland
          </h2>
          <h1 className="text-white text-5xl md:text-8xl font-serif italic mb-8 leading-tight">
            Tiny French cottages.<br />
            <span className="not-italic">Endless lake.</span>
          </h1>
        </motion.div>

        {/* Booking Bar */}
        <motion.div
          ref={bookingBarRef}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="relative bg-white/10 backdrop-blur-xl border border-white/20 p-2 md:p-4 rounded-2xl md:rounded-full max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-4 shadow-2xl"
        >
          {/* Date picker popover (positioned relative to this bar) */}
          <DateRangePicker
            open={pickerOpen}
            startDate={checkIn}
            endDate={checkOut}
            onChange={({ start, end }) => {
              setCheckIn(start);
              setCheckOut(end);
            }}
            onClose={() => setPickerOpen(false)}
          />

          <div className="flex-1 w-full grid grid-cols-1 md:grid-cols-3 gap-4 md:divide-x divide-white/20">
            {/* Check-in / Check-out button */}
            <div
              className="md:col-span-2 flex items-center gap-3 px-6 py-2 cursor-pointer group"
              onClick={() => setPickerOpen((o) => !o)}
            >
              <Calendar
                className={`shrink-0 transition-colors ${pickerOpen ? "text-white" : "text-[#E67E22]"}`}
                size={20}
              />
              <div className="text-left flex-1">
                <p className="text-white/60 text-[10px] uppercase tracking-wider font-bold">
                  Check-in → Check-out
                </p>
                <p
                  className={`font-medium transition-colors ${
                    checkIn ? "text-white" : "text-white/50"
                  }`}
                >
                  {dateLabel}
                </p>
              </div>
              {/* Subtle highlight when open */}
              {pickerOpen && (
                <span className="w-2 h-2 rounded-full bg-[#E67E22] animate-pulse shrink-0" />
              )}
            </div>

            {/* Guests */}
            <div className="flex items-center gap-3 px-6 py-2 border-none">
              <Users className="text-[#E67E22]" size={20} />
              <div className="text-left flex-1">
                <p className="text-white/60 text-[10px] uppercase tracking-wider font-bold">
                  Guests
                </p>
                <p className="text-white font-medium">
                  {guests} {guests === 1 ? "Guest" : "Guests"}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  className="w-7 h-7 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white/20 transition-all"
                >
                  <Minus size={12} />
                </button>
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.min(8, g + 1))}
                  className="w-7 h-7 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white/20 transition-all"
                >
                  <Plus size={12} />
                </button>
              </div>
            </div>
          </div>

          <button
            onClick={handleBook}
            className="w-full md:w-auto bg-[#E67E22] text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest hover:bg-[#D35400] transition-all flex items-center justify-center gap-2 group whitespace-nowrap"
          >
            Book Stay
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
          </button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest font-bold">Scroll</span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-white/50 to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;
