"use client";

import Image from "next/image";
import { motion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1];
const HEADLINE_LINES = ["Elegance, woven", "through time."];

export default function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-[700px] w-full items-center overflow-hidden bg-[#E2D7CA] text-[#4A3029] lg:h-[100svh]"
    >
      {/* Separate Background Image Container */}
      <motion.div
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.4, ease: EASE }}
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <Image
          src="https://ik.imagekit.io/mhcpgbe5a/tantara/hero-tantara.jpg?tr=f-auto,q-auto"
          alt="TANTARA — Heritage rust silk saree campaign"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[74%_20%] md:object-[70%_20%] lg:object-center"
        />

        {/* Subtle warm editorial veil on left for crisp text legibility without hiding the architecture */}
        <div
          className="absolute inset-0 hidden lg:block"
          style={{
            background:
              "linear-gradient(90deg, rgba(234, 226, 215, 0.88) 0%, rgba(234, 226, 215, 0.68) 36%, rgba(234, 226, 215, 0.14) 58%, rgba(234, 226, 215, 0) 76%)",
          }}
        />
        {/* Subtle dark editorial vignette at bottom-left only on mobile/tablet so top image stays 100% pure */}
        <div
          className="absolute inset-0 lg:hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(20, 12, 10, 0) 0%, rgba(20, 12, 10, 0) 35%, rgba(20, 12, 10, 0.34) 100%)",
          }}
        />
      </motion.div>

      {/* Foreground Editorial Content Container */}
      <div className="relative z-10 w-full px-[20px] pt-24 pb-20 md:px-[5vw] lg:px-[7vw] lg:py-0">
        <div className="max-w-[550px] [text-shadow:0_2px_16px_rgba(20,12,10,0.45)] lg:[text-shadow:none]">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
            className="tantara-eyebrow text-white/90 lg:text-[#806E60]"
          >
            THE ART OF INDIAN WEAVING
          </motion.p>

          <h1 className="mt-5 font-display text-[clamp(2.625rem,1.4rem+4.8vw,5.25rem)] font-normal leading-[1.08] tracking-[-0.015em] text-white lg:text-[#4A3029]">
            {HEADLINE_LINES.map((line, index) => (
              <span
                key={line}
                className="block overflow-hidden pb-[0.12em] -mb-[0.12em]"
              >
                <motion.span
                  initial={{ opacity: 0, y: "100%" }}
                  animate={{ opacity: 1, y: "0%" }}
                  transition={{
                    duration: 0.85,
                    delay: 0.28 + index * 0.14,
                    ease: EASE,
                  }}
                  className="block"
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.58, ease: EASE }}
            className="mt-[22px] max-w-[410px] font-sans text-[14px] font-normal leading-[1.8] text-white/90 md:text-[15px] lg:text-[#806E60]"
          >
            Discover sarees shaped by heritage, artistry and the beauty of
            Indian craftsmanship.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75, ease: EASE }}
            className="mt-[30px] [text-shadow:none]"
          >
            <a
              href="#collections"
              className="inline-block border border-white/75 bg-black/15 px-[28px] py-[17px] font-sans text-[12px] font-medium tracking-[1.8px] text-white uppercase backdrop-blur-[2px] transition-colors duration-400 hover:border-white hover:bg-white hover:text-[#4A3029] lg:border-[#4A3029]/45 lg:bg-transparent lg:text-[#4A3029] lg:backdrop-blur-none lg:hover:border-[#4A3029] lg:hover:bg-[#4A3029] lg:hover:text-[#EAE2D7]"
            >
              EXPLORE COLLECTION
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom-left Editorial Index */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.9, ease: EASE }}
        className="absolute bottom-7 left-[20px] z-10 md:left-[5vw] lg:bottom-9 lg:left-[7vw]"
      >
        <span className="font-sans text-[10px] font-medium tracking-[2px] text-white/85 uppercase [text-shadow:0_1px_10px_rgba(20,12,10,0.45)] lg:text-[#806E60] lg:[text-shadow:none]">
          01 / THE HERITAGE EDIT
        </span>
      </motion.div>
    </section>
  );
}
