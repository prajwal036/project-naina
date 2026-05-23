import React from "react";
import Link from "next/link";
import { Instagram, Facebook, Twitter, Mail, MapPin, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-white pt-24 pb-12 border-t border-gray-100">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="text-2xl font-bold tracking-tight text-[#0F3433]">
              D Naina's <span className="italic">Dreamland</span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              A vibrant lakeside hideaway of charming French cottages and a multicuisine 
              kitchen by the water.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <Link key={i} href="#" className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-[#0F3433] hover:text-white hover:border-[#0F3433] transition-all">
                  <Icon size={18} />
                </Link>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-[#0F3433] font-bold uppercase tracking-widest text-xs mb-8">Explore</h4>
            <ul className="flex flex-col gap-4">
              {["Cottages", "Restaurant", "Gallery", "About Us", "Sustainability"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-gray-500 hover:text-[#E67E22] transition-colors text-sm">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit */}
          <div>
            <h4 className="text-[#0F3433] font-bold uppercase tracking-widest text-xs mb-8">Visit</h4>
            <ul className="flex flex-col gap-6">
              <li className="flex gap-4 text-gray-500 text-sm">
                <MapPin size={20} className="text-[#E67E22] shrink-0" />
                <span>Lakeside Road, Coorg, India</span>
              </li>
              <li className="flex gap-4 text-gray-500 text-sm">
                <Phone size={20} className="text-[#E67E22] shrink-0" />
                <span>+91 90000 12345</span>
              </li>
              <li className="flex gap-4 text-gray-500 text-sm">
                <Mail size={20} className="text-[#E67E22] shrink-0" />
                <span>hello@dnainasdreamland.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter/Action */}
          <div className="bg-[#0F3433] p-8 rounded-[2rem] text-white">
            <h4 className="font-bold uppercase tracking-widest text-xs mb-4">Book your stay</h4>
            <p className="text-white/60 text-sm mb-6">Join us for a season on the lake.</p>
            <Link 
              href="/book" 
              className="bg-[#E67E22] text-white w-full py-4 rounded-xl font-bold uppercase tracking-widest text-xs flex items-center justify-center hover:bg-[#D35400] transition-all"
            >
              Check Availability
            </Link>
          </div>
        </div>

        <div className="pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-400 text-xs">
            © 2026 D Naina's Dreamland. Crafted with love for the lake.
          </p>
          <div className="flex gap-8">
            <Link href="#" className="text-gray-400 hover:text-gray-600 text-xs">Privacy Policy</Link>
            <Link href="#" className="text-gray-400 hover:text-gray-600 text-xs">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
