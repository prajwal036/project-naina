"use client";

import React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShieldCheck, Sparkles } from "lucide-react";
import { signIn } from "next-auth/react";

export default function LoginModal({ isOpen, onClose, callbackUrl = "/book" }) {
  if (!isOpen) return null;

  const handleGoogleSignIn = () => {
    signIn("google", { callbackUrl });
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
        {/* Backdrop overlay with blur */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#071918]/80 backdrop-blur-md"
        />

        {/* Modal content container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", duration: 0.6, bounce: 0.15 }}
          className="relative w-full max-w-4xl bg-[#FDFBF7] rounded-[2.5rem] overflow-hidden shadow-2xl border border-[#DDD9D2]/40 flex flex-col md:flex-row min-h-[500px]"
        >
          {/* Left panel: Immersive Brand Presentation */}
          <div className="relative w-full md:w-1/2 min-h-[250px] md:min-h-auto bg-[#0F3433] flex flex-col justify-between p-8 md:p-12 text-white overflow-hidden">
            {/* Decorative background gradients */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#E67E22]/20 to-transparent rounded-full filter blur-3xl pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-gradient-to-tr from-[#0F3433] to-[#E67E22]/10 rounded-full filter blur-2xl pointer-events-none" />

            <div className="relative z-10 flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#E67E22] bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm">
                Dreamland Escape
              </span>
            </div>

            <div className="relative z-10 my-auto py-8">
              <h2 className="text-3xl md:text-4xl font-serif leading-tight mb-4">
                Your lakeside <span className="italic text-[#E67E22]">retreat</span> awaits.
              </h2>
              <p className="text-white/70 text-sm leading-relaxed max-w-sm">
                Sign in to seamlessly secure your reservation, view past bookings, and experience ultimate lakeside hospitality.
              </p>
            </div>

            <div className="relative z-10 flex items-center gap-2 text-white/50 text-xs mt-auto">
              <Sparkles size={14} className="text-[#E67E22] shrink-0" />
              <span>Only premium slow living, right at Pawna Lake.</span>
            </div>
          </div>

          {/* Right panel: Login Actions */}
          <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-between relative bg-white">
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 rounded-full text-[#0F3433]/40 hover:text-[#0F3433] hover:bg-gray-100 transition-all duration-300 z-10"
              aria-label="Close dialog"
            >
              <X size={20} />
            </button>

            <div className="my-auto flex flex-col justify-center items-center text-center">
              <h3 className="text-[#0F3433] text-2xl font-serif font-bold mb-2">
                Welcome back
              </h3>
              <p className="text-gray-400 text-xs uppercase tracking-widest mb-8">
                Sign in to continue booking
              </p>

              {/* Custom Google Sign-In Button */}
              <button
                onClick={handleGoogleSignIn}
                className="w-full max-w-sm flex items-center justify-center gap-3 bg-white border border-[#DDD9D2] hover:border-[#E67E22] px-6 py-4 rounded-full text-sm font-semibold text-[#0F3433] hover:bg-gray-50/50 shadow-md shadow-gray-200/40 hover:shadow-lg hover:shadow-orange-500/5 hover:scale-[1.01] active:scale-[0.99] transition-all duration-300"
              >
                {/* Embedded SVG Google logo */}
                <svg
                  className="w-5 h-5 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    fill="#EA4335"
                  />
                </svg>
                <span>Continue with Google</span>
              </button>
            </div>

            {/* Bottom trust indicator */}
            <div className="flex items-center justify-center gap-2 text-[10px] text-gray-400 mt-8">
              <ShieldCheck size={14} className="text-[#0F3433]/70 shrink-0" />
              <span>NextAuth safe encryption · Instant redirection</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
