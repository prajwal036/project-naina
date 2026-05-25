"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import {
  Calendar,
  Users,
  Minus,
  Plus,
  Check,
  MapPin,
  Loader2,
  AlertCircle,
  ShieldCheck,
  Ban,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import DateRangePicker from "./DateRangePicker";
import {
  loadRazorpayScript,
  openRazorpayCheckout,
} from "./RazorpayCheckout";
import { useSession } from "next-auth/react";
import { useLoginModal } from "../LoginModalProvider";

/* ─────────────────────────────────────────────────────────
   CONSTANTS
───────────────────────────────────────────────────────── */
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

  const fromParam = searchParams.get("from") || "";
  const toParam = searchParams.get("to") || "";
  const guestsParam = parseInt(searchParams.get("guests") || "2", 10);
  const cottageIdParam = searchParams.get("cottageId") || null;

  const { data: session, status } = useSession();
  const { openLoginModal } = useLoginModal();

  // ── State ─────────────────────────────────────────────
  const [cottages, setCottages] = useState([]);
  const [cottagesLoading, setCottagesLoading] = useState(true);
  const [cottagesError, setCottagesError] = useState(null);

  const [checkIn, setCheckIn] = useState(fromParam);
  const [checkOut, setCheckOut] = useState(toParam);
  const [guests, setGuests] = useState(Math.max(1, Math.min(8, guestsParam)));
  const [selectedCottage, setSelectedCottage] = useState(null);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    requests: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [bookingId, setBookingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [paymentError, setPaymentError] = useState("");
  const [pickerOpen, setPickerOpen] = useState(false);

  // ── Availability ─────────────────────────────────────
  const [unavailableCottageIds, setUnavailableCottageIds] = useState([]);
  const [availabilityLoading, setAvailabilityLoading] = useState(false);
  const [availabilityError, setAvailabilityError] = useState(null);

  // ── Prefill form from session ─────────────────────────
  useEffect(() => {
    if (session?.user) {
      const fullName = session.user.name || "";
      const parts = fullName.trim().split(" ");
      const firstName = parts[0] || "";
      const lastName = parts.slice(1).join(" ") || "";
      setForm((f) => ({
        ...f,
        firstName: f.firstName || firstName,
        lastName: f.lastName || lastName,
        email: f.email || session.user.email || "",
      }));
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session]);

  // ── Fetch cottages from API ────────────────────────────
  useEffect(() => {
    async function fetchCottages() {
      try {
        const res = await fetch("/api/cottages");
        if (!res.ok) throw new Error("Failed to load cottages");
        const json = await res.json();
        const data = json.data || [];
        setCottages(data);

        // Pre-select the cottage from URL param, or fall back to first
        if (cottageIdParam) {
          const match = data.find((c) => c._id === cottageIdParam);
          setSelectedCottage(match || data[0] || null);
        } else {
          setSelectedCottage(data[0] || null);
        }
      } catch (err) {
        setCottagesError(err.message);
      } finally {
        setCottagesLoading(false);
      }
    }
    fetchCottages();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Check availability whenever dates change ──────────
  const checkAvailability = useCallback(async (from, to) => {
    if (!from || !to) {
      setUnavailableCottageIds([]);
      setAvailabilityError(null);
      return;
    }
    setAvailabilityLoading(true);
    setAvailabilityError(null);
    try {
      const params = new URLSearchParams({ checkIn: from, checkOut: to });
      const res = await fetch(`/api/cottages/availability?${params}`);
      if (!res.ok) throw new Error("Could not check availability");
      const json = await res.json();
      const booked = json.bookedCottageIds || [];
      setUnavailableCottageIds(booked);

      // Deselect current cottage if it just became unavailable
      setSelectedCottage((prev) => {
        if (prev && booked.includes(String(prev._id))) return null;
        return prev;
      });
    } catch (err) {
      setAvailabilityError(err.message);
    } finally {
      setAvailabilityLoading(false);
    }
  }, []);

  useEffect(() => {
    checkAvailability(checkIn, checkOut);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checkIn, checkOut]);

  // ── Auth protection ──────────────────────────────────
  if (status === "loading") {
    return (
      <div className="pt-40 pb-20 flex flex-col items-center justify-center gap-4 text-[#0F3433]">
        <Loader2 size={36} className="animate-spin text-[#E67E22]" />
        <p className="text-sm text-gray-400 uppercase tracking-widest">
          Verifying session…
        </p>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="pt-40 pb-28 px-4 max-w-xl mx-auto text-center">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-[2.5rem] border border-[#E8E4DC] p-10 md:p-12 shadow-xl flex flex-col items-center gap-8"
        >
          <div className="w-16 h-16 bg-[#0F3433]/5 rounded-full flex items-center justify-center">
            <ShieldCheck size={32} className="text-[#E67E22]" />
          </div>
          <div>
            <h2 className="text-[#0F3433] text-3xl font-serif font-bold mb-3">
              Authentication Required
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed">
              To proceed with booking your lakeside stay, please sign in. This ensures your reservation is securely linked to your account.
            </p>
          </div>
          <button
            onClick={() => openLoginModal(`/book?from=${checkIn}&to=${checkOut}&guests=${guests}`)}
            className="w-full bg-[#E67E22] text-white py-4 rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-[#D35400] transition-all transform hover:scale-[1.01] active:scale-[0.99] shadow-lg shadow-orange-500/10"
          >
            Sign in to continue
          </button>
        </motion.div>
      </div>
    );
  }

  // ── Derived values ────────────────────────────────────
  const nights = calcNights(checkIn, checkOut);
  const subtotal = selectedCottage ? selectedCottage.priceNum * nights : 0;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  const checkInDisplay = formatDate(checkIn);
  const checkOutDisplay = formatDate(checkOut);
  const datesLabel =
    checkInDisplay && checkOutDisplay
      ? `${checkInDisplay} — ${checkOutDisplay}`
      : "Select dates";

  // ── Payment handler ───────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    setPaymentError("");
    setLoading(true);

    try {
      // 1. Load Razorpay script
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        throw new Error(
          "Razorpay could not be loaded. Check your internet connection."
        );
      }

      // 2. Create order on server
      const orderRes = await fetch("/api/payment/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: total,
          cottageId: selectedCottage._id,
          cottageName: selectedCottage.name,
          checkIn,
          checkOut,
          guests,
          guestDetails: form,
        }),
      });

      const orderData = await orderRes.json();
      if (!orderData.success) throw new Error(orderData.message);

      // 3. Open Razorpay checkout
      const paymentResponse = await openRazorpayCheckout({
        key: orderData.key,
        amount: orderData.amount,
        currency: orderData.currency,
        orderId: orderData.orderId,
        description: `${selectedCottage.name} · ${nights} night${nights !== 1 ? "s" : ""}`,
        prefill: {
          name: `${form.firstName} ${form.lastName}`.trim(),
          email: form.email,
          contact: form.phone,
        },
      });

      // 4. Verify payment on server + save booking
      const verifyRes = await fetch("/api/payment/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...paymentResponse,
          cottageId: selectedCottage._id,
          checkIn,
          checkOut,
          nights,
          guests,
          price: total,
          guestDetails: form,
        }),
      });

      const verifyData = await verifyRes.json();
      if (!verifyData.success) throw new Error(verifyData.message);

      setBookingId(verifyData.bookingId);
      setSubmitted(true);
    } catch (err) {
      // Payment was cancelled or failed — save declined record
      if (
        selectedCottage &&
        err.message !== "Payment cancelled by user" &&
        !err.message.includes("cancelled")
      ) {
        // Only show error for actual failures, not user-initiated cancellation
        setPaymentError(err.message || "Payment failed. Please try again.");
      } else if (err.message?.includes("cancelled")) {
        setPaymentError("Payment was cancelled. You can try again.");
      } else {
        setPaymentError(err.message || "Something went wrong.");
      }

      // Save declined booking record in background (best-effort)
      try {
        await fetch("/api/payment/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            razorpay_order_id: "declined",
            razorpay_payment_id: null,
            razorpay_signature: "declined",
            cottageId: selectedCottage?._id,
            checkIn,
            checkOut,
            nights,
            guests,
            price: total,
            guestDetails: form,
          }),
        });
      } catch {
        // Silently ignore — this is a best-effort audit record
      }
    } finally {
      setLoading(false);
    }
  };

  // ── Success screen ────────────────────────────────────
  if (submitted) {
    return (
      <SuccessScreen
        cottage={selectedCottage}
        form={form}
        nights={nights}
        total={total}
        checkIn={checkIn}
        checkOut={checkOut}
        bookingId={bookingId}
      />
    );
  }

  // ── Cottage loading states ────────────────────────────
  if (cottagesLoading) {
    return (
      <div className="pt-40 pb-20 flex flex-col items-center justify-center gap-4 text-[#0F3433]">
        <Loader2 size={36} className="animate-spin text-[#E67E22]" />
        <p className="text-sm text-gray-400 uppercase tracking-widest">
          Loading cottages…
        </p>
      </div>
    );
  }

  if (cottagesError) {
    return (
      <div className="pt-40 pb-20 flex flex-col items-center justify-center gap-4 text-red-500">
        <AlertCircle size={36} />
        <p>{cottagesError}</p>
      </div>
    );
  }

  // ── Main render ───────────────────────────────────────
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
          A few details and you&apos;re set. Secure payment powered by Razorpay.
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
              <div className="relative">
                <label className="block text-sm font-semibold text-[#0F3433] mb-2">
                  Stay dates
                </label>
                <div
                  className="relative border border-[#DDD9D2] rounded-xl bg-[#F9F7F4] px-4 py-3 flex items-center gap-3 cursor-pointer hover:border-[#E67E22] transition-colors select-none"
                  onClick={() => setPickerOpen((o) => !o)}
                >
                  <Calendar size={18} className="text-[#E67E22] shrink-0" />
                  <span className="text-[#0F3433] font-medium text-sm flex-1">
                    {datesLabel}
                  </span>
                  {pickerOpen && (
                    <span className="w-2 h-2 rounded-full bg-[#E67E22] animate-pulse shrink-0" />
                  )}
                </div>

                <DateRangePicker
                  open={pickerOpen}
                  startDate={checkIn ? new Date(checkIn) : null}
                  endDate={checkOut ? new Date(checkOut) : null}
                  onChange={({ start, end }) => {
                    setCheckIn(start ? start.toISOString() : "");
                    setCheckOut(end ? end.toISOString() : "");
                  }}
                  onClose={() => setPickerOpen(false)}
                />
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
                <p className="text-xs text-gray-400 mt-2">
                  Max 8 guests per booking
                </p>
              </div>
            </div>
          </StepCard>

          {/* Step 2 – Choose cottage */}
          <StepCard number={2} title="Choose your cottage">
            {/* Date-selection prompt */}
            {(!checkIn || !checkOut) && (
              <div className="flex items-center gap-3 mb-5 px-4 py-3 bg-amber-50 border border-amber-200 rounded-xl">
                <Calendar size={16} className="text-amber-500 shrink-0" />
                <p className="text-amber-700 text-sm">
                  Select your stay dates above to see available cottages.
                </p>
              </div>
            )}

            {/* Availability loading */}
            {availabilityLoading && (
              <div className="flex items-center gap-2 mb-5 text-sm text-gray-400">
                <Loader2 size={14} className="animate-spin text-[#E67E22]" />
                Checking availability…
              </div>
            )}

            {/* Availability error */}
            {availabilityError && (
              <div className="flex items-center gap-2 mb-5 text-sm text-red-500">
                <AlertCircle size={14} />
                {availabilityError}
              </div>
            )}

            {/* Available count badge */}
            {checkIn && checkOut && !availabilityLoading && (
              <p className="text-xs text-gray-400 mb-4 uppercase tracking-widest">
                {cottages.length - unavailableCottageIds.length} of {cottages.length} cottages available
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {cottages.map((c) => {
                const isUnavailable =
                  checkIn && checkOut && unavailableCottageIds.includes(String(c._id));
                return (
                  <CottageCard
                    key={c._id}
                    cottage={c}
                    selected={selectedCottage?._id === c._id}
                    onSelect={() => !isUnavailable && setSelectedCottage(c)}
                    unavailable={isUnavailable}
                  />
                );
              })}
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
                required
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

              {/* Payment error */}
              <AnimatePresence>
                {paymentError && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-xl px-4 py-3"
                  >
                    <AlertCircle
                      size={18}
                      className="text-red-500 shrink-0 mt-0.5"
                    />
                    <p className="text-red-600 text-sm">{paymentError}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="submit"
                disabled={loading || nights === 0 || !selectedCottage}
                className="w-full bg-[#E67E22] text-white py-5 rounded-2xl font-bold uppercase tracking-widest text-sm hover:bg-[#D35400] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-lg shadow-orange-500/20 hover:shadow-orange-500/30 hover:scale-[1.01] active:scale-[0.99]"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Processing…
                  </>
                ) : (
                  <>
                    Pay & Reserve ·{" "}
                    {total > 0 ? `₹${formatCurrency(total)}` : "Select dates"}
                  </>
                )}
              </button>

              {/* Trust badges */}
              <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
                <ShieldCheck size={14} className="text-[#0F3433]" />
                Secure payment via Razorpay · 256-bit SSL encrypted
              </div>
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

function CottageCard({ cottage, selected, onSelect, unavailable }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      disabled={unavailable}
      title={unavailable ? "Not available for selected dates" : undefined}
      className={`relative text-left rounded-2xl overflow-hidden border-2 transition-all duration-300 group ${
        unavailable
          ? "border-transparent opacity-50 cursor-not-allowed"
          : selected
          ? "border-[#E67E22] shadow-lg shadow-orange-500/15"
          : "border-transparent hover:border-[#DDD9D2] hover:shadow-md"
      }`}
    >
      <AnimatePresence>
        {selected && !unavailable && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="absolute top-3 right-3 z-10 w-7 h-7 bg-[#E67E22] rounded-full flex items-center justify-center shadow-md"
          >
            <Check size={14} className="text-white" />
          </motion.div>
        )}
        {unavailable && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute top-3 right-3 z-10 w-7 h-7 bg-gray-500 rounded-full flex items-center justify-center shadow-md"
          >
            <Ban size={13} className="text-white" />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative h-44 overflow-hidden">
        <Image
          src={cottage.images?.[0] || "/img/img2.jpeg"}
          alt={cottage.name}
          fill
          className={`object-cover transition-transform duration-700 ${
            unavailable ? "grayscale" : "group-hover:scale-105"
          }`}
        />
        {selected && !unavailable && <div className="absolute inset-0 bg-[#E67E22]/10" />}
        {unavailable && (
          <div className="absolute inset-0 bg-gray-900/30 flex items-end justify-center pb-3">
            <span className="bg-gray-900/70 text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full">
              Unavailable
            </span>
          </div>
        )}
      </div>

      <div className="p-4 bg-white">
        <h3 className="text-[#0F3433] font-bold text-sm leading-snug mb-1">
          {cottage.name}
        </h3>
        <p className="text-gray-400 text-xs">
          Sleeps {cottage.sleeps} · ₹{formatCurrency(cottage.priceNum)}/night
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
      {cottage && (
        <div className="relative h-52">
          <Image
            src={cottage.images?.[0] || "/img/img2.jpeg"}
            alt={cottage.name}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        </div>
      )}

      <div className="p-6">
        {cottage && (
          <div className="mb-6">
            <h3 className="text-[#0F3433] text-xl font-serif font-bold">
              {cottage.name}
            </h3>
            <p className="text-gray-400 text-sm mt-1">
              {cottage.ac ? "AC" : "Non-AC"} · {cottage.beds} · Lake View
            </p>
          </div>
        )}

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

        {nights > 0 && cottage && (
          <div className="flex flex-col gap-3 mb-6">
            <SummaryRow
              label={`₹${formatCurrency(cottage.priceNum)} × ${nights}`}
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

        {/* Razorpay badge */}
        <div className="flex items-center gap-2 py-3 px-4 bg-[#F9F7F4] rounded-xl mb-4">
          <ShieldCheck size={16} className="text-[#0F3433]" />
          <p className="text-xs text-gray-500">
            Payments secured by{" "}
            <span className="font-bold text-[#0F3433]">Razorpay</span>
          </p>
        </div>

        <button
          type="button"
          onClick={onChangeCottage}
          className="text-xs text-gray-400 hover:text-[#E67E22] transition-colors font-medium underline underline-offset-2"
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

function SuccessScreen({ cottage, form, nights, total, checkIn, checkOut, bookingId }) {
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
            Payment confirmed
          </span>
          <h1 className="text-[#0F3433] text-4xl md:text-5xl font-serif font-bold mb-4">
            You&apos;re booked!
          </h1>
          <p className="text-gray-500 text-lg leading-relaxed max-w-md mx-auto">
            Your stay at{" "}
            <strong className="text-[#0F3433]">{cottage?.name}</strong> has
            been confirmed — {nights} night{nights !== 1 ? "s" : ""} for ₹
            {formatCurrency(total)}.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-[#E8E4DC] p-8 w-full max-w-md text-left shadow-lg">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">
            Booking confirmation
          </p>
          <div className="flex flex-col gap-3">
            <SummaryRow
              label="Name"
              value={`${form.firstName} ${form.lastName}`}
            />
            <SummaryRow label="Email" value={form.email} />
            <SummaryRow label="Cottage" value={cottage?.name} />
            <SummaryRow
              label="Check-in"
              value={formatDateFull(checkIn) || "—"}
            />
            <SummaryRow
              label="Check-out"
              value={formatDateFull(checkOut) || "—"}
            />
            <SummaryRow
              label="Duration"
              value={`${nights} night${nights !== 1 ? "s" : ""}`}
            />
            <SummaryRow label="Total paid" value={`₹${formatCurrency(total)}`} />
            {bookingId && (
              <SummaryRow
                label="Booking ID"
                value={
                  <span className="font-mono text-xs text-gray-500">
                    {String(bookingId).slice(-8).toUpperCase()}
                  </span>
                }
              />
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-gray-400">
          <MapPin size={14} className="text-[#E67E22]" />
          Lakeside Road, Pawna Lake, Lonavala, Maharashtra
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
