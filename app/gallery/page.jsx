"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Maximize2, 
  Sparkles,
  Grid,
  Camera
} from "lucide-react";
import Navbar from "../../components/lac-maison/Navbar";
import Footer from "../../components/lac-maison/Footer";
import { Playfair_Display } from "next/font/google";

// Dynamic import of elegant Google Serif Font
const playfair = Playfair_Display({ 
  subsets: ["latin"], 
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"]
});

// Photo Database with high-quality descriptions and categories
const galleryImages = [
  {
    id: 1,
    src: "/img/gallery/gallery1.jpg",
    category: "lakeside",
    title: "Lakeside Haven",
    description: "An aerial perspective of D Naina's Dreamland jutting out into Pawna Lake."
  },
  {
    id: 2,
    src: "/img/gallery/gallery2.jpg",
    category: "lakeside",
    title: "Kayaking Adventure",
    description: "Rowing across the calm, golden waters of Pawna Lake at sunset."
  },
  {
    id: 3,
    src: "/img/gallery/gallery3.jpg",
    category: "cottages",
    title: "Lakeside Cottages",
    description: "Our signature French stone cottages reflecting in the glassy lake water."
  },
  {
    id: 4,
    src: "/img/gallery/gallery4.jpeg",
    category: "cottages",
    title: "French Cottage Charm",
    description: "Beautiful bougainvillea blooms climbing the rustic stone walls of our stays."
  },
  {
    id: 5,
    src: "/img/gallery/gallery5.jpeg",
    category: "cottages",
    title: "Cozy Wooden Loft",
    description: "Warm, wood-beam details inside our premium lake-facing AC bedrooms."
  },
  {
    id: 6,
    src: "/img/gallery/gallery6.jpg",
    category: "restaurant",
    title: "Al Fresco Lakeside Dining",
    description: "Savoring regional cuisines on the water's edge at Baarish Restaurant."
  },
  {
    id: 7,
    src: "/img/gallery/gallery7.jpg",
    category: "cottages",
    title: "Scenic Pathways",
    description: "Manicured gardens and stone walkways leading to your private sanctuary."
  },
  {
    id: 8,
    src: "/img/gallery/gallery8.jpg",
    category: "cottages",
    title: "Amber Glow Lounge",
    description: "Relaxing by warm fires and comfortable couches inside our amber cottages."
  },
  {
    id: 9,
    src: "/img/gallery/gallery9.jpg",
    category: "restaurant",
    title: "Chef's Signature Platters",
    description: "Delicious multicuisine platters crafted by our culinary experts."
  },
  {
    id: 10,
    src: "/img/gallery/gallery10.jpg",
    category: "lakeside",
    title: "Sunset Kayak Drifting",
    description: "A tranquil evening floating on the water as the day gently fades."
  },
  {
    id: 11,
    src: "/img/gallery/gallery11.jpg",
    category: "cottages",
    title: "Dreamland Nights",
    description: "Charming cottages illuminated beneath the starlit Pawna sky."
  },
  {
    id: 12,
    src: "/img/gallery/gallery12.jpg",
    category: "restaurant",
    // title: "Breakfast with a View",
    description: "Freshly brewed coffee and warm pastries served overlooking the lake."
  }
];

// Categories definition
const categories = [
  { id: "all", name: "All Photos" },
  { id: "cottages", name: "Rooms & Cottages" },
  { id: "lakeside", name: "Lakeside Views" },
  { id: "restaurant", name: "Restaurant & Dining" }
];

const Page = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);

  // SEO Tab Title update
  useEffect(() => {
    document.title = "Through the Lens | D Naina's Dreamland Gallery";
  }, []);

  // Filter photos based on category select
  const filteredImages = galleryImages.filter(
    (img) => activeFilter === "all" || img.category === activeFilter
  );

  // Keyboard navigation & body scroll locking for Lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedImageIndex === null) return;
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "Escape") setSelectedImageIndex(null);
    };

    if (selectedImageIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [selectedImageIndex, filteredImages]);

  const handleNext = (e) => {
    e?.stopPropagation();
    setSelectedImageIndex((prevIndex) =>
      prevIndex === null ? 0 : (prevIndex + 1) % filteredImages.length
    );
  };

  const handlePrev = (e) => {
    e?.stopPropagation();
    setSelectedImageIndex((prevIndex) =>
      prevIndex === null ? 0 : (prevIndex - 1 + filteredImages.length) % filteredImages.length
    );
  };

  return (
    <main className="min-h-screen bg-[#FDFBF7] text-[#0F3433] flex flex-col font-sans selection:bg-[#E67E22]/20 selection:text-[#E67E22]">
      {/* Dynamic light-theme navbar */}
      <Navbar lightMode={true} />

      {/* Main Container */}
      <div className="flex-grow pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto w-full">
        
        {/* Header Section */}
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-2 mb-3"
          >
            <span className="w-6 h-[1.5px] bg-[#E07A5F]" />
            <span className="text-[#E07A5F] text-xs font-bold uppercase tracking-[0.4em]">
              Through the Lens
            </span>
            <span className="w-6 h-[1.5px] bg-[#E07A5F]" />
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className={`text-5xl md:text-7xl font-semibold tracking-tight text-[#0F3433] ${playfair.className}`}
          >
            Gallery
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-500 text-sm md:text-base mt-4 leading-relaxed font-light"
          >
            A visual journey through our French cottages, lakeside gazebos, and slow sun-drenched afternoons by Pawna Lake.
          </motion.p>
        </div>

        {/* Categories Filtering Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-2 md:gap-4 mb-16"
        >
          {categories.map((cat) => {
            const count = cat.id === "all" 
              ? galleryImages.length 
              : galleryImages.filter(img => img.category === cat.id).length;

            return (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveFilter(cat.id);
                  setSelectedImageIndex(null); // Reset lightbox active state
                }}
                className={`relative px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 z-10 flex items-center gap-2 ${
                  activeFilter === cat.id 
                    ? "text-[#FDFBF7]" 
                    : "text-[#0F3433] hover:text-[#E67E22] bg-white/40 hover:bg-white/70 shadow-sm border border-gray-200/50"
                }`}
              >
                {activeFilter === cat.id && (
                  <motion.span
                    layoutId="activeFilterBackground"
                    className="absolute inset-0 bg-[#0F3433] rounded-full -z-10 shadow-md shadow-[#0F3433]/10"
                    transition={{ type: "spring", stiffness: 350, damping: 28 }}
                  />
                )}
                <span>{cat.name}</span>
                <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${
                  activeFilter === cat.id ? "bg-white/20 text-white" : "bg-gray-100 text-gray-500"
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </motion.div>

        {/* Gallery Image Grid (Staggered Column Puzzle Layout) */}
        <motion.div 
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6 w-full"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image, index) => {
              // Custom height aspect ratios to create a perfect masonry visual rhythm
              const isVertical = image.src.endsWith(".jpeg"); 
              const cardAspect = isVertical 
                ? "aspect-[3/4] md:aspect-[2/3]" 
                : "aspect-[4/3] md:aspect-[3/2]";

              return (
                <motion.div
                  layout
                  key={image.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5 }}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`relative overflow-hidden rounded-[2rem] bg-white shadow-md border border-gray-100 cursor-pointer group break-inside-avoid shadow-black/5 hover:shadow-xl hover:shadow-black/10 transition-all duration-500 ${cardAspect}`}
                >
                  {/* High Quality Image */}
                  <Image
                    src={image.src}
                    alt={image.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    priority={image.id <= 3}
                    className="object-cover group-hover:scale-[1.04] transition-transform duration-700 ease-out"
                  />

                  {/* Dark Elegant Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F3433]/90 via-[#0F3433]/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6 md:p-8">
                    
                    {/* Zoom Icon indicator */}
                    <div className="absolute top-6 right-6 w-11 h-11 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 transform scale-75 group-hover:scale-100 opacity-0 group-hover:opacity-100 transition-all duration-500">
                      <Maximize2 size={16} className="text-white" />
                    </div>

                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                      <span className="text-[#E07A5F] text-[10px] font-bold uppercase tracking-widest block mb-2">
                        {image.category === "cottages" ? "Rooms & Cottages" : image.category === "lakeside" ? "Lakeside Views" : "Baarish Restaurant"}
                      </span>
                      <h3 className={`text-white text-xl md:text-2xl font-medium mb-2 ${playfair.className}`}>
                        {image.title}
                      </h3>
                      <p className="text-white/70 text-xs font-light leading-relaxed">
                        {image.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Empty State in case of no images */}
        {filteredImages.length === 0 && (
          <div className="text-center py-24 bg-white/40 rounded-3xl border border-dashed border-gray-300">
            <Camera className="mx-auto text-gray-300 mb-4" size={48} />
            <p className="text-gray-400 font-light text-sm">No photographs found under this category.</p>
          </div>
        )}
      </div>

      {/* FULL-SCREEN LIGHTBOX OVERLAY */}
      <AnimatePresence>
        {selectedImageIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] flex flex-col bg-black/95 backdrop-blur-xl select-none"
            onClick={() => setSelectedImageIndex(null)}
          >
            {/* Top Bar (Header + Close Button) */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 w-full text-white">
              <div className="flex items-center gap-2">
                <span className="text-[#E07A5F] text-[10px] font-bold uppercase tracking-[0.25em]">
                  Dreamland Gallery
                </span>
                <span className="text-white/20">|</span>
                <span className="text-xs text-white/60 font-mono">
                  {selectedImageIndex + 1} of {filteredImages.length}
                </span>
              </div>
              <button
                onClick={() => setSelectedImageIndex(null)}
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center border border-white/10 hover:rotate-90 transition-all duration-300"
              >
                <X size={20} className="text-white" />
              </button>
            </div>

            {/* Central Slide Carousel Area */}
            <div className="flex-grow relative flex items-center justify-center px-4 md:px-20 py-6">
              
              {/* Left Arrow Button */}
              <button
                onClick={handlePrev}
                className="absolute left-6 md:left-10 w-14 h-14 bg-white/5 hover:bg-white/10 active:scale-95 border border-white/10 rounded-full flex items-center justify-center hover:text-[#E67E22] text-white transition-all z-20"
              >
                <ChevronLeft size={28} />
              </button>

              {/* Central Active Large Image with framer motion slide */}
              <div 
                className="relative w-full max-w-4xl h-[55vh] md:h-[65vh] rounded-2xl overflow-hidden shadow-2xl shadow-black"
                onClick={(e) => e.stopPropagation()} // Prevent closing when clicking the image
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedImageIndex}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={filteredImages[selectedImageIndex].src}
                      alt={filteredImages[selectedImageIndex].title}
                      fill
                      priority
                      className="object-contain"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right Arrow Button */}
              <button
                onClick={handleNext}
                className="absolute right-6 md:right-10 w-14 h-14 bg-white/5 hover:bg-white/10 active:scale-95 border border-white/10 rounded-full flex items-center justify-center hover:text-[#E67E22] text-white transition-all z-20"
              >
                <ChevronRight size={28} />
              </button>
            </div>

            {/* Bottom Caption & Thumbnails Area */}
            <div 
              className="bg-black/40 border-t border-white/5 py-6 px-6 flex flex-col items-center gap-5 w-full z-10"
              onClick={(e) => e.stopPropagation()}
            >
              
              {/* Active Slide Text Metadata */}
              <div className="text-center max-w-xl">
                <span className="text-[#E07A5F] text-[10px] font-bold uppercase tracking-widest block mb-1">
                  {filteredImages[selectedImageIndex].category === "cottages" ? "Rooms & Cottages" : filteredImages[selectedImageIndex].category === "lakeside" ? "Lakeside Views" : "Baarish Restaurant"}
                </span>
                <h2 className={`text-white text-xl md:text-2xl font-medium mb-1.5 ${playfair.className}`}>
                  {filteredImages[selectedImageIndex].title}
                </h2>
                <p className="text-white/60 text-xs md:text-sm font-light leading-relaxed">
                  {filteredImages[selectedImageIndex].description}
                </p>
              </div>

              {/* Thumbnail Strip */}
              <div className="flex gap-2.5 overflow-x-auto max-w-full pb-1 scrollbar-hide px-4 justify-start md:justify-center">
                {filteredImages.map((thumb, idx) => (
                  <button
                    key={thumb.id}
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`relative w-14 h-14 md:w-16 md:h-16 rounded-xl overflow-hidden flex-shrink-0 transition-all duration-300 ${
                      idx === selectedImageIndex 
                        ? "border-2 border-[#E67E22] scale-105 opacity-100 ring-4 ring-[#E67E22]/20" 
                        : "opacity-40 hover:opacity-75 border border-white/10"
                    }`}
                  >
                    <Image
                      src={thumb.src}
                      alt={thumb.title}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Footer component */}
      <Footer />
    </main>
  );
};

export default Page;
