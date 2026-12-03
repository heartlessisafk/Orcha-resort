"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { WEDDING_ASSETS } from "@/lib/wedding-assets";
import { ArrowDown } from "lucide-react";
import { LUXURY_EASE } from "@/lib/motion";

export function WeddingHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const heroAsset = WEDDING_ASSETS.royalCoupleMandap;

  // Track scroll progress through the hero section (0 to 1)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Subtle cinematic scroll-driven zoom keeping couple crisp
  const imageScale = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [1, 1] : [1.0, 1.1]
  );

  // Subtle upward crane/dolly movement keeping the couple as the primary focal point
  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [0, -24]
  );

  // Text content dissolves softly as visitor scrolls into the hero
  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.48],
    [1, 0]
  );
  const contentY = useTransform(
    scrollYProgress,
    [0, 0.48],
    shouldReduceMotion ? [0, 0] : [0, -32]
  );

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative h-screen min-h-[700px] overflow-hidden bg-[#080D15] text-white"
    >
      {/* ─────────────────────────────────────────────────────────────────
          1. ULTRA-HD RESPONSIVE PHOTOGRAPH WITH SCROLL-DRIVEN ZOOM
          Delivers native 2400x1350 AVIF/WebP on desktop and crisp 960x1350
          portrait AVIF/WebP on mobile without artificial enlargement.
          ───────────────────────────────────────────────────────────────── */}
      <motion.div
        style={{
          scale: imageScale,
          y: imageY,
          transformOrigin: "center bottom",
        }}
        className="absolute inset-0 w-full h-full transform-gpu will-change-transform"
      >
        <picture className="block w-full h-full">
          {heroAsset.mobileAvifSrc && (
            <source
              media="(max-width: 767px)"
              srcSet={heroAsset.mobileAvifSrc}
              type="image/avif"
            />
          )}
          {heroAsset.mobileSrc && (
            <source
              media="(max-width: 767px)"
              srcSet={heroAsset.mobileSrc}
              type="image/webp"
            />
          )}
          {heroAsset.avifSrc && (
            <source
              media="(min-width: 768px)"
              srcSet={heroAsset.avifSrc}
              type="image/avif"
            />
          )}
          <img
            src={heroAsset.src}
            alt={heroAsset.alt}
            width={heroAsset.width}
            height={heroAsset.height}
            fetchPriority="high"
            decoding="sync"
            className="w-full h-full object-cover object-bottom md:object-[center_82%]"
          />
        </picture>

        {/* Minimal top sky gradient for effortless typography legibility */}
        <div className="absolute inset-x-0 top-0 h-[46%] sm:h-[38%] bg-gradient-to-b from-black/60 via-black/25 to-transparent pointer-events-none" />

        {/* Whisper-light bottom edge transition into the next section */}
        <div className="absolute inset-x-0 bottom-0 h-[10%] bg-gradient-to-t from-[#080D15]/70 to-transparent pointer-events-none" />
      </motion.div>

      {/* ─────────────────────────────────────────────────────────────────
          2. EDITORIAL TYPOGRAPHY & REFINED LUXURY CTAS
          Positioned in the upper night-sky canvas so the lotus mandap
          and royal couple remain completely unobstructed below.
          ───────────────────────────────────────────────────────────────── */}
      <motion.div
        style={{
          opacity: contentOpacity,
          y: contentY,
        }}
        className="relative z-10 flex flex-col h-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-8 text-center transform-gpu"
      >
        {/* Editorial Heading, Description & CTAs */}
        <div className="space-y-4 sm:space-y-5 max-w-4xl mx-auto">
          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: LUXURY_EASE }}
            className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-normal text-[#FAF6F0] leading-[1.12] tracking-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]"
          >
            Where Royal Heritage Becomes{" "}
            <span className="italic font-serif text-[#E6CA85] whitespace-nowrap">
              Your Forever
            </span>
          </motion.h1>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: LUXURY_EASE }}
            className="font-sans text-xs sm:text-base md:text-lg text-white/95 max-w-2xl mx-auto font-light leading-relaxed tracking-wide [text-shadow:0_2px_18px_rgba(0,0,0,0.95),0_1px_4px_rgba(0,0,0,0.9)] text-balance"
          >
            Exchange eternal vows amidst illuminated riverside banquet lawns, fragrant floral canopies,
            and the timeless grace of 16th-century Bundelkhand majesty.
          </motion.p>

          {/* Refined Action CTAs */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.28, ease: LUXURY_EASE }}
            className="pt-1 sm:pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 max-w-md sm:max-w-none mx-auto w-full"
          >
            <button
              onClick={() => scrollToSection("wedding-enquiry")}
              className="group w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 bg-[#C5A059] hover:bg-[#D4AF37] text-[#0A1018] font-sans text-xs sm:text-sm font-semibold tracking-wider uppercase rounded-md shadow-[0_4px_20px_rgba(0,0,0,0.5)] transition-all duration-300 hover:shadow-[0_6px_28px_rgba(197,160,89,0.4)] hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
            >
              <span>Enquire About Your Wedding</span>
              <ArrowDown className="w-3.5 h-3.5 ml-2.5 transition-transform duration-300 group-hover:translate-y-0.5" />
            </button>

            <button
              onClick={() => scrollToSection("wedding-venues")}
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 bg-black/35 hover:bg-black/55 border border-white/40 hover:border-[#C5A059] text-white hover:text-[#F4DFC0] font-sans text-xs sm:text-sm font-medium tracking-wider uppercase rounded-md backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
            >
              <span>Explore Wedding Spaces</span>
            </button>
          </motion.div>
        </div>

        {/* Lower Showcase Space: Unobstructed view of the couple, lotus mandap & fireworks */}
        <div className="flex-1" />
      </motion.div>
    </section>
  );
}
