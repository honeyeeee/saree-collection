"use client";

import { ArrowRight } from "lucide-react";
import { COLLECTIONS } from "@/app/data/tantaraData";
import ImagePlaceholder from "./ImagePlaceholder";
import { MotionReveal } from "./MotionReveal";

export default function ShopByCollection({ onSelectCollection }) {
  return (
    <section
      id="collections"
      className="w-full bg-[#EAE2D7] py-[75px] md:py-[95px] lg:py-[125px]"
    >
      <div className="tantara-container">
        <MotionReveal className="max-w-[540px]">
          <p className="tantara-eyebrow text-[#806E60]">
            EXPLORE THE WORLD OF TANTARA
          </p>
          <h2 className="mt-4 font-display text-[clamp(2.25rem,1.6rem+2.2vw,3.75rem)] font-normal leading-[1.06] tracking-[-0.01em] text-[#4A3029]">
            Discover the art of draping.
          </h2>
          <p className="mt-4 font-sans text-[14px] font-normal leading-[1.8] text-[#806E60] md:text-[15px]">
            An expression of heritage, craftsmanship and timeless elegance.
          </p>
        </MotionReveal>

        <div className="mt-10 grid grid-cols-2 gap-[14px] md:mt-14 md:gap-[24px] lg:grid-cols-4 lg:gap-[28px]">
          {COLLECTIONS.map((item, idx) => (
            <MotionReveal key={item.id} delay={idx * 0.09} y={24}>
              <button
                type="button"
                onClick={() => onSelectCollection?.(item)}
                className="group block w-full cursor-pointer text-left"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-none bg-[#E2D7CA]">
                  <ImagePlaceholder
                    src={item.image}
                    alt={`${item.title} saree collection`}
                    label={item.placeholderLabel}
                    tone={item.tone}
                    sizes="(max-width: 768px) 50vw, 25vw"
                    imgClassName="object-top"
                    className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />

                  {/* Subtle bottom gradient for clean editorial legibility */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#2A1814]/70 via-[#2A1814]/20 to-transparent"
                  />

                  {/* Bottom Text */}
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 sm:p-6">
                    <div>
                      <span className="block font-sans text-[10px] tracking-[1.8px] text-[#EAE2D7]/85 uppercase">
                        {item.subtitle}
                      </span>
                      <h3 className="mt-1 font-display text-[22px] font-normal leading-tight text-[#EAE2D7] md:text-[27px]">
                        {item.title}
                      </h3>
                    </div>

                    <ArrowRight className="mb-1 h-4 w-4 shrink-0 stroke-[1.5] text-[#EAE2D7] transition-transform duration-400 group-hover:translate-x-1.5" />
                  </div>
                </div>
              </button>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
