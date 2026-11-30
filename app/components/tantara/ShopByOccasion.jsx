"use client";

import { ArrowUpRight } from "lucide-react";
import { OCCASIONS } from "@/app/data/tantaraData";
import ImagePlaceholder from "./ImagePlaceholder";
import { MotionReveal } from "./MotionReveal";

export default function ShopByOccasion() {
  return (
    <section
      id="occasions"
      className="w-full bg-[#EAE2D7] py-[75px] md:py-[95px] lg:py-[120px]"
    >
      <div className="tantara-container">
        <MotionReveal className="max-w-[540px]">
          <p className="tantara-eyebrow text-[#806E60]">DRESSING THE MOMENT</p>
          <h2 className="mt-4 font-display text-[clamp(2.25rem,1.6rem+2.2vw,3.75rem)] font-normal leading-[1.06] tracking-[-0.01em] text-[#4A3029]">
            Made for every occasion.
          </h2>
        </MotionReveal>

        {/* Desktop 3-column grid; Mobile editorial horizontal snap scroll */}
        <div className="no-scrollbar -mx-[20px] mt-10 flex snap-x snap-mandatory gap-[16px] overflow-x-auto px-[20px] md:mx-0 md:mt-14 md:grid md:grid-cols-3 md:gap-[28px] md:overflow-visible md:px-0">
          {OCCASIONS.map((item, idx) => (
            <MotionReveal
              key={item.id}
              delay={idx * 0.1}
              y={24}
              className="w-[78vw] shrink-0 snap-start sm:w-[58vw] md:w-auto"
            >
              <a href="#featured" className="group block">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#E2D7CA]">
                  <ImagePlaceholder
                    src={item.image}
                    alt={`${item.title} saree collection`}
                    label={item.placeholderLabel}
                    tone={item.tone}
                    sizes="(max-width: 768px) 78vw, 33vw"
                    imgClassName="object-top"
                    className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>

                <div className="mt-4 flex items-start justify-between gap-4 border-b border-[#4A3029]/12 pb-4">
                  <div>
                    <h3 className="font-display text-[26px] font-normal leading-tight text-[#4A3029] md:text-[30px]">
                      {item.title}
                    </h3>
                    <p className="mt-1 font-sans text-[13px] font-normal text-[#806E60]">
                      {item.caption}
                    </p>
                  </div>
                  <ArrowUpRight className="mt-1.5 h-4 w-4 shrink-0 stroke-[1.5] text-[#4A3029]/70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
