"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import {
  Calendar,
  Users,
  Minus,
  Plus,
  Check,
  ChevronRight,
  MapPin,
  Maximize,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

/* ─────────────────────────────────────────────────────────
   DATA
───────────────────────────────────────────────────────── */
const COTTAGES = [
  {
    id: 1,
    name: "Buttercup Tiny French",
    desc: "Non-AC · 1 Queen Bed · Lake View",
    image: "/img/img2.jpeg",
    sleeps: 2,
    size: "9 m²",
    pricePerNight: 5027,
    ac: false,
  },
  {
    id: 2,
    name: "Cherry Blossom Tiny French",
    desc: "Non-AC · 1 Queen Bed · Lake View",
    image: "/img/img3.jpeg",
    sleeps: 2,
    size: "9 m²",
    pricePerNight: 5027,
    ac: false,
  },
  {
    id: 3,
    name: "Green Dream Tiny French",
    desc: "AC · 1 Queen Bed · Lake View",
    image: "/img/img4.jpeg",
    sleeps: 2,
    size: "9 m²",
    pricePerNight: 6507,
    ac: true,
  },
  {
    id: 4,
    name: "Cotton Candy Tiny French",
    desc: "AC · 1 Queen Bed · Lake View",
    image: "/img/img5.jpeg",
    sleeps: 2,
    size: "9 m²",
    pricePerNight: 6507,
    ac: true,
  },
  {
    id: 5,
    name: "Blueberry Bliss Tiny French",
    desc: "AC · 1 Queen Bed · Lake View",
    image: "/img/img6.jpeg",
    sleeps: 2,
    size: "9 m²",
    pricePerNight: 6507,
    ac: true,
  },
  {
    id: 6,
    name: "Amber Glow Tiny French",
    desc: "AC · 1 Queen Bed · Lake View (Premium)",
    image: "/img/img7.jpeg",
    sleeps: 2,
    size: "9 m²",
    pricePerNight: 6950,
    ac: true,
  },
];

const TAX_RATE = 0.18;

/* ─────────────────────────────────────────────────────────
   HELPERS
───────────────────────────────────────────────────────── */
function formatDate(dateStr) {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  if (isNaN(d)) return null;
  return d.toLocaleDateString("en-IN", { month: "short", day: "numeric" });
}

function formatDateFull(dateStr) {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  if (isNaN(d)) return null;
  return d.toLocaleDateString("en-IN", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function calcNights(from, to) {
  if (!from || !to) return 0;
  const d1 = new Date(from);
  const d2 = new Date(to);
  const diff = Math.round((d2 - d1) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 0;
}

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN").format(Math.round(amount));
}

/* ─────────────────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────────────────── */
export default function BookingPageClient() {
  const searchParams = useSearchParams();

  // Parse URL params
  const fromParam = searchParams.get("from") || "";
  const toParam = searchParams.get("to") || "";
  const guestsParam = parseInt(searchParams.get("guests") || "2", 10);

  // Form state
  const [checkIn, setCheckIn] = useState(fromParam);
  const [checkOut, setCheckOut] = useState(toParam);
  const [guests, setGuests] = useState(Math.max(1, Math.min(8, guestsParam)));
  const [selectedCottage, setSelectedCottage] = useState(COTTAGES[0]);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    requests: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // Derived
  const nights = calcNights(checkIn, checkOut);
  const subtotal = selectedCottage ? selectedCottage.pricePerNight * nights : 0;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  const checkInDisplay = formatDate(checkIn);
  const checkOutDisplay = formatDate(checkOut);
  const datesLabel =
    checkInDisplay && checkOutDisplay
      ? `${checkInDisplay} — ${checkOutDisplay}`
      : "Select dates";

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("--- Form Submission Attempt ---");
    console.log("Nights:", nights);
    console.log("Selected Cottage:", selectedCottage?.name);
    
    setLoading(true);

    const message = `🏡 *New Booking Request*

*Name:* ${form.firstName} ${form.lastName}
*Email:* ${form.email}
*Phone:* ${form.phone}
*Cottage:* ${selectedCottage?.name}
*Check-in:* ${formatDateFull(checkIn)}
*Check-out:* ${formatDateFull(checkOut)}
*Guests:* ${guests}
*Nights:* ${nights}
*Subtotal:* ₹${formatCurrency(subtotal)}
*Taxes (18%):* ₹${formatCurrency(tax)}
*Total Amount:* ₹${formatCurrency(total)}
*Special Requests:* ${form.requests || "None"}

_Please confirm availability and share payment details._`;

    const encodedMessage = encodeURIComponent(message);
    
    // ✅ No '+', no spaces — just digits with country code
    const managerPhone = "917017768036"; 
    const whatsappUrl = `https://wa.me/${managerPhone}?text=${encodedMessage}`;
    
    console.log("whatsappUrl: ", whatsappUrl);

    // Try to open WhatsApp immediately to avoid popup blockers
    const waWindow = window.open(whatsappUrl, "_blank");
    
    if (!waWindow) {
      console.warn("Popup blocked, trying fallback in timeout...");
    }

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      // Fallback if blocked or if we want to ensure it opens
      if (!waWindow) {
        window.open(whatsappUrl, "_blank");
      }
    }, 1500);
  };

  if (submitted) {
    return <SuccessScreen cottage={selectedCottage} form={form} nights={nights} total={total} />;
  }

  return (
    <div className="pt-24 pb-20 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-12">
        <span className="text-[#E67E22] text-xs font-bold uppercase tracking-[0.3em] block mb-3">
          Reserve
        </span>
        <h1 className="text-[#0F3433] text-5xl md:text-6xl font-serif font-bold mb-4">
          Book your stay
        </h1>
        <p className="text-gray-500 text-lg max-w-xl">
          A few details and you&apos;re set. We&apos;ll confirm by Whatsapp within an hour.
        </p>
      </div>

      {/* Two column layout */}
      <div className="flex flex-col lg:flex-row gap-10">
        {/* ─── Left: Form Steps ─── */}
        <div className="flex-1 flex flex-col gap-8 min-w-0">
          {/* Step 1 – Dates & Guests */}
          <StepCard number={1} title="Dates & guests">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Stay Dates */}
              <div>
                <label className="block text-sm font-semibold text-[#0F3433] mb-2">
                  Stay dates
                </label>
                <div className="relative border border-[#DDD9D2] rounded-xl bg-[#F9F7F4] px-4 py-3 flex items-center gap-3">
                  <Calendar size={18} className="text-[#E67E22] shrink-0" />
                  <span className="text-[#0F3433] font-medium text-sm">
                    {datesLabel}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3 mt-3">
                  <div>
                    <label className="block text-xs text-gray-400 mb-1 uppercase tracking-wider font-semibold">
                      Check-in
                    </label>
                    <input
                      type="date"
                      value={checkIn ? checkIn.slice(0, 10) : ""}
                      onChange={(e) =>
                        setCheckIn(e.target.value ? new Date(e.target.value).toISOString() : "")
                      }
                      className="w-full border border-[#DDD9D2] rounded-lg px-3 py-2 text-sm text-[#0F3433] bg-white focus:outline-none focus:ring-2 focus:ring-[#E67E22]/30 focus:border-[#E67E22] transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-400 mb-1 uppercase tracking-wider font-semibold">
                      Check-out
                    </label>
                    <input
                      type="date"
                      value={checkOut ? checkOut.slice(0, 10) : ""}
                      onChange={(e) =>
                        setCheckOut(e.target.value ? new Date(e.target.value).toISOString() : "")
                      }
                      className="w-full border border-[#DDD9D2] rounded-lg px-3 py-2 text-sm text-[#0F3433] bg-white focus:outline-none focus:ring-2 focus:ring-[#E67E22]/30 focus:border-[#E67E22] transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Guests */}
              <div>
                <label className="block text-sm font-semibold text-[#0F3433] mb-2">
                  Guests
                </label>
                <div className="border border-[#DDD9D2] rounded-xl bg-[#F9F7F4] px-4 py-3 flex items-center justify-between gap-3">
                  <Users size={18} className="text-[#E67E22] shrink-0" />
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.max(1, g - 1))}
                    className="w-8 h-8 rounded-full border border-[#DDD9D2] flex items-center justify-center hover:bg-[#0F3433] hover:text-white hover:border-[#0F3433] transition-all"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="text-[#0F3433] font-bold text-lg w-6 text-center">
                    {guests}
                  </span>
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.min(8, g + 1))}
                    className="w-8 h-8 rounded-full border border-[#DDD9D2] flex items-center justify-center hover:bg-[#0F3433] hover:text-white hover:border-[#0F3433] transition-all"
                  >
                    <Plus size={14} />
                  </button>
                </div>
                <p className="text-xs text-gray-400 mt-2">Max 8 guests per booking</p>
              </div>
            </div>
          </StepCard>

          {/* Step 2 – Choose cottage */}
          <StepCard number={2} title="Choose your cottage">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {COTTAGES.map((c) => (
                <CottageCard
                  key={c.id}
                  cottage={c}
                  selected={selectedCottage?.id === c.id}
                  onSelect={() => setSelectedCottage(c)}
                />
              ))}
            </div>
          </StepCard>

          {/* Step 3 – Your details */}
          <StepCard number={3} title="Your details">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <FormField
                  label="First name"
                  type="text"
                  placeholder="Priya"
                  value={form.firstName}
                  onChange={(v) => setForm((f) => ({ ...f, firstName: v }))}
                  required
                />
                <FormField
                  label="Last name"
                  type="text"
                  placeholder="Sharma"
                  value={form.lastName}
                  onChange={(v) => setForm((f) => ({ ...f, lastName: v }))}
                  required
                />
              </div>
              <FormField
                label="Email address"
                type="email"
                placeholder="priya@example.com"
                value={form.email}
                onChange={(v) => setForm((f) => ({ ...f, email: v }))}
                required
              />
              <FormField
                label="Phone"
                type="tel"
                placeholder="+91 98000 00000"
                value={form.phone}
                onChange={(v) => setForm((f) => ({ ...f, phone: v }))}
              />
              <div>
                <label className="block text-sm font-semibold text-[#0F3433] mb-2">
                  Special requests{" "}
                  <span className="text-gray-400 font-normal">(optional)</span>
                </label>
                <textarea
                  rows={4}
                  placeholder="Dietary requirements, celebration setup, arrival time…"
                  value={form.requests}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, requests: e.target.value }))
                  }
                  className="w-full border border-[#DDD9D2] rounded-xl px-4 py-3 text-sm text-[#0F3433] bg-white focus:outline-none focus:ring-2 focus:ring-[#E67E22]/30 focus:border-[#E67E22] transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading || nights === 0 || !selectedCottage}
                className="w-full bg-[#E67E22] text-white py-5 rounded-2xl font-bold uppercase tracking-widest text-sm hover:bg-[#D35400] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-lg shadow-orange-500/20 hover:shadow-orange-500/30 hover:scale-[1.01] active:scale-[0.99]"
              >
                {loading ? (
                  <span className="animate-pulse">Processing…</span>
                ) : (
                  <>
                    Reserve ·{" "}
                    {total > 0 ? `₹${formatCurrency(total)}` : "Select dates"}
                  </>
                )}
              </button>
              <p className="text-center text-xs text-gray-400">
                No charge yet — we&apos;ll confirm by Whatsapp and send a secure payment link.
              </p>
            </form>
          </StepCard>
        </div>

        {/* ─── Right: Sticky Summary ─── */}
        <aside className="lg:w-[380px] shrink-0">
          <div className="sticky top-28">
            <BookingSummary
              cottage={selectedCottage}
              checkIn={checkIn}
              checkOut={checkOut}
              guests={guests}
              nights={nights}
              subtotal={subtotal}
              tax={tax}
              total={total}
              onChangeCottage={() => {
                // scroll to step 2
                document
                  .getElementById("booking-step-2")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            />
          </div>
        </aside>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   SUB-COMPONENTS
───────────────────────────────────────────────────────── */
function StepCard({ number, title, children }) {
  return (
    <motion.div
      id={`booking-step-${number}`}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: number * 0.1 }}
      className="bg-white rounded-3xl border border-[#E8E4DC] p-8 shadow-sm"
    >
      <h2 className="text-[#0F3433] text-2xl font-serif font-bold mb-6">
        {number}. {title}
      </h2>
      {children}
    </motion.div>
  );
}

function CottageCard({ cottage, selected, onSelect }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`relative text-left rounded-2xl overflow-hidden border-2 transition-all duration-300 group ${
        selected
          ? "border-[#E67E22] shadow-lg shadow-orange-500/15"
          : "border-transparent hover:border-[#DDD9D2] hover:shadow-md"
      }`}
    >
      {/* Selected badge */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="absolute top-3 right-3 z-10 w-7 h-7 bg-[#E67E22] rounded-full flex items-center justify-center shadow-md"
          >
            <Check size={14} className="text-white" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Image */}
      <div className="relative h-44 overflow-hidden">
        <Image
          src={cottage.image}
          alt={cottage.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700"
        />
        {selected && (
          <div className="absolute inset-0 bg-[#E67E22]/10" />
        )}
      </div>

      {/* Info */}
      <div className="p-4 bg-white">
        <h3 className="text-[#0F3433] font-bold text-sm leading-snug mb-1">
          {cottage.name}
        </h3>
        <p className="text-gray-400 text-xs">
          Sleeps {cottage.sleeps} · ₹{formatCurrency(cottage.pricePerNight)}/night
        </p>
      </div>
    </button>
  );
}

function FormField({ label, type, placeholder, value, onChange, required }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-[#0F3433] mb-2">
        {label}
        {required && <span className="text-[#E67E22] ml-1">*</span>}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="w-full border border-[#DDD9D2] rounded-xl px-4 py-3 text-sm text-[#0F3433] bg-white focus:outline-none focus:ring-2 focus:ring-[#E67E22]/30 focus:border-[#E67E22] transition-all placeholder:text-gray-300"
      />
    </div>
  );
}

function BookingSummary({
  cottage,
  checkIn,
  checkOut,
  guests,
  nights,
  subtotal,
  tax,
  total,
  onChangeCottage,
}) {
  const checkInDisplay = formatDate(checkIn);
  const checkOutDisplay = formatDate(checkOut);

  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="bg-white rounded-3xl border border-[#E8E4DC] overflow-hidden shadow-xl shadow-stone-200/60"
    >
      {/* Cottage image */}
      {cottage && (
        <div className="relative h-52">
          <Image
            src={cottage.image}
            alt={cottage.name}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        </div>
      )}

      <div className="p-6">
        {/* Cottage name */}
        {cottage && (
          <div className="mb-6">
            <h3 className="text-[#0F3433] text-xl font-serif font-bold">
              {cottage.name}
            </h3>
            <p className="text-gray-400 text-sm mt-1">{cottage.desc}</p>
          </div>
        )}

        {/* Details */}
        <div className="flex flex-col gap-4 mb-6 border-b border-[#E8E4DC] pb-6">
          <SummaryRow
            label="Dates"
            value={
              checkInDisplay && checkOutDisplay
                ? `${checkInDisplay} → ${checkOutDisplay}`
                : "—"
            }
          />
          <SummaryRow label="Guests" value={guests} />
          <SummaryRow label="Nights" value={nights || "—"} />
        </div>

        {/* Pricing */}
        {nights > 0 && cottage && (
          <div className="flex flex-col gap-3 mb-6">
            <SummaryRow
              label={`₹${formatCurrency(cottage.pricePerNight)} × ${nights}`}
              value={`₹${formatCurrency(subtotal)}`}
            />
            <SummaryRow
              label="Taxes (18%)"
              value={`₹${formatCurrency(tax)}`}
            />
            <div className="pt-3 border-t border-[#E8E4DC] flex justify-between items-baseline">
              <span className="text-[#0F3433] font-bold text-base">Total</span>
              <span className="text-[#E67E22] font-bold text-xl">
                ₹{formatCurrency(total)}
              </span>
            </div>
          </div>
        )}

        {/* Change cottage */}
        <button
          type="button"
          onClick={onChangeCottage}
          className="text-xs text-gray-400 hover:text-[#E67E22] transition-colors font-medium underline underline-offset-2 mt-2"
        >
          Change cottage
        </button>
      </div>
    </motion.div>
  );
}

function SummaryRow({ label, value }) {
  return (
    <div className="flex justify-between items-center text-sm">
      <span className="text-gray-400">{label}</span>
      <span className="text-[#0F3433] font-semibold">{value}</span>
    </div>
  );
}

function SuccessScreen({ cottage, form, nights, total }) {
  return (
    <div className="pt-32 pb-20 px-4 max-w-2xl mx-auto text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center gap-8"
      >
        <div className="w-20 h-20 bg-[#0F3433] rounded-full flex items-center justify-center shadow-2xl shadow-green-900/30">
          <Check size={36} className="text-[#E67E22]" />
        </div>
        <div>
          <span className="text-[#E67E22] text-xs font-bold uppercase tracking-[0.3em] block mb-3">
            Request received
          </span>
          <h1 className="text-[#0F3433] text-4xl md:text-5xl font-serif font-bold mb-4">
            You&apos;re almost in!
          </h1>
          <p className="text-gray-500 text-lg leading-relaxed max-w-md mx-auto">
            We&apos;ve received your request for{" "}
            <strong className="text-[#0F3433]">{cottage?.name}</strong> —{" "}
            {nights} night{nights !== 1 ? "s" : ""} for ₹
            {formatCurrency(total)}. We&apos;ll confirm by Whatsapp and send a secure
            payment link shortly.
          </p>
        </div>
        <div className="bg-white rounded-3xl border border-[#E8E4DC] p-8 w-full max-w-md text-left shadow-lg">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">
            Booking summary
          </p>
          <div className="flex flex-col gap-3">
            <SummaryRow label="Name" value={`${form.firstName} ${form.lastName}`} />
            <SummaryRow label="Email" value={form.email} />
            <SummaryRow label="Cottage" value={cottage?.name} />
            <SummaryRow label="Duration" value={`${nights} night${nights !== 1 ? "s" : ""}`} />
            <SummaryRow label="Total" value={`₹${formatCurrency(total)}`} />
          </div>
        </div>
        <a
          href="/"
          className="bg-[#0F3433] text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-[#1a4a49] transition-all hover:scale-105 active:scale-95"
        >
          Back to home
        </a>
      </motion.div>
    </div>
  );
}
