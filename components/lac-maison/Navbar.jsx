"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, LogOut, LayoutDashboard } from "lucide-react";
import { useSession, signOut } from "next-auth/react";
import { useLoginModal } from "../LoginModalProvider";

const Navbar = ({ lightMode = false }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { data: session } = useSession();
  const { openLoginModal } = useLoginModal();

  const isAdmin = session?.user?.isAdmin;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Cottages", href: "/cottages" },
    { name: "Gallery", href: "/gallery" },
    { name: "About", href: "/#about" },
    // { name: "Contact", href: "/#contact" },
  ];

  const isActive = isScrolled || lightMode;

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isActive
          ? "bg-[#FDFBF7]/90 backdrop-blur-md py-3 shadow-sm border-b border-gray-100/50"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className={`text-2xl font-bold tracking-tight ${isActive ? "text-[#0F3433]" : "text-white"}`}>
           D Naina's <span className="italic">Dreamland</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-sm font-medium uppercase tracking-wider transition-colors hover:text-[#E67E22] ${
                isActive ? "text-[#0F3433]" : "text-white/90"
              }`}
            >
              {link.name}
            </Link>
          ))}

          {/* Admin Dashboard */}
          {isAdmin && (
            <Link
              href="/dashboard"
              className={`flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full border transition-all ${
                isActive
                  ? "border-[#0F3433]/20 text-[#0F3433] hover:bg-[#0F3433] hover:text-white"
                  : "border-white/20 text-white hover:bg-white hover:text-black"
              }`}
            >
              <LayoutDashboard size={14} />
              Dashboard
            </Link>
          )}

          {/* Authentication State */}
          {session ? (
            <div className="flex items-center gap-4">
              {session.user?.image && (
                <div className="relative group cursor-pointer">
                  <Image
                    src={session.user.image}
                    width={34}
                    height={34}
                    alt={session.user.name || "User Avatar"}
                    className="rounded-full border-2 border-[#E67E22] hover:scale-105 transition-transform"
                  />
                  <div className="absolute right-0 top-full mt-2 hidden group-hover:block bg-[#0F3433] text-white text-xs font-semibold px-3 py-1.5 rounded-lg whitespace-nowrap shadow-lg">
                    {session.user.name}
                  </div>
                </div>
              )}
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className={`text-xs font-bold uppercase tracking-wider hover:text-[#E67E22] transition-colors flex items-center gap-1 ${
                  isActive ? "text-[#0F3433]" : "text-white/95"
                }`}
              >
                <LogOut size={14} />
                Sign Out
              </button>
            </div>
          ) : (
            <button
              onClick={() => openLoginModal("/")}
              className={`text-sm font-semibold uppercase tracking-wider transition-colors hover:text-[#E67E22] ${
                isActive ? "text-[#0F3433]" : "text-white"
              }`}
            >
              Sign In
            </button>
          )}

          {/* Book Stay button */}
          {session ? (
            <Link
              href="/book"
              className="bg-[#E67E22] text-white px-6 py-2.5 rounded-full text-sm font-semibold uppercase tracking-widest hover:bg-[#D35400] transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-orange-500/20"
            >
              Book Stay
            </Link>
          ) : (
            <button
              onClick={() => openLoginModal("/book")}
              className="bg-[#E67E22] text-white px-6 py-2.5 rounded-full text-sm font-semibold uppercase tracking-widest hover:bg-[#D35400] transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-orange-500/20"
            >
              Book Stay
            </button>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-current animate-fade-in"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className={isActive ? "text-[#0F3433]" : "text-white"} size={28} />
          ) : (
            <Menu className={isActive ? "text-[#0F3433]" : "text-white"} size={28} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-2xl md:hidden border-b border-gray-100"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-[#0F3433] text-lg font-medium border-b border-gray-100 pb-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}

              {isAdmin && (
                <Link
                  href="/dashboard"
                  className="text-[#0F3433] text-lg font-bold border-b border-gray-100 pb-2 flex items-center gap-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <LayoutDashboard size={20} className="text-[#E67E22]" />
                  Admin Dashboard
                </Link>
              )}

              {session ? (
                <>
                  <div className="flex items-center gap-3 border-b border-gray-100 pb-2">
                    {session.user?.image && (
                      <Image
                        src={session.user.image}
                        width={30}
                        height={30}
                        alt="avatar"
                        className="rounded-full border border-[#E67E22]"
                      />
                    )}
                    <span className="text-gray-600 font-medium text-sm">{session.user.name}</span>
                  </div>
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      signOut({ callbackUrl: "/" });
                    }}
                    className="text-left text-red-500 font-bold uppercase tracking-wider text-xs flex items-center gap-2 py-2"
                  >
                    <LogOut size={16} />
                    Sign Out
                  </button>
                </>
              ) : (
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    openLoginModal("/");
                  }}
                  className="text-left text-[#0F3433] text-lg font-medium border-b border-gray-100 pb-2"
                >
                  Sign In
                </button>
              )}

              {session ? (
                <Link
                  href="/book"
                  className="bg-[#E67E22] text-white px-6 py-4 rounded-xl text-center font-bold uppercase tracking-widest mt-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Book Stay
                </Link>
              ) : (
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    openLoginModal("/book");
                  }}
                  className="bg-[#E67E22] text-white px-6 py-4 rounded-xl text-center font-bold uppercase tracking-widest mt-2"
                >
                  Book Stay
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
