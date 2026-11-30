"use client";

import ImagePlaceholder from "./ImagePlaceholder";
import { MotionReveal } from "./MotionReveal";

export default function CraftsmanshipStory() {
  return (
    <section
      id="craftsmanship"
      className="w-full bg-[#E2D7CA] py-[80px] md:py-[105px] lg:py-[140px]"
    >
      <div className="tantara-container">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12 lg:gap-20">
          {/* Left: Large 4:5 Image Placeholder */}
          <MotionReveal className="md:col-span-6 lg:col-span-6" y={28}>
            <div className="aspect-[4/5] w-full overflow-hidden">
              <ImagePlaceholder
                src="https://ik.imagekit.io/mhcpgbe5a/tantara/craftsmanship-loom.jpg?tr=f-auto,q-auto"
                alt="Master weaver crafting a silk brocade saree on a traditional handloom"
                label="CRAFTSMANSHIP · 4:5"
                tone="rust"
                sizes="(max-width: 768px) 100vw, 50vw"
                className="h-full w-full"
              />
            </div>
          </MotionReveal>

          {/* Right: Vertically Centered Editorial Story */}
          <div className="md:col-span-6 lg:col-span-5 lg:col-start-8">
            <MotionReveal delay={0.1} y={24}>
              <p className="tantara-eyebrow text-[#806E60]">
                THE ART OF CRAFTSMANSHIP
              </p>

              <h2 className="mt-5 font-display text-[clamp(2.25rem,1.7rem+2.4vw,3.625rem)] font-normal leading-[1.06] tracking-[-0.01em] text-[#4A3029]">
                More than a weave. A legacy.
              </h2>

              <p className="mt-6 max-w-[440px] font-sans text-[14px] font-normal leading-[1.9] text-[#806E60] md:text-[15px]">
                Every thread carries the beauty of a craft passed through
                generations. Discover the artistry behind Indian textiles.
              </p>

              <div className="mt-9">
                <a
                  href="#journal"
                  className="inline-block border border-[#4A3029]/45 px-[28px] py-[16px] font-sans text-[12px] font-medium tracking-[1.8px] text-[#4A3029] uppercase transition-colors duration-400 hover:border-[#4A3029] hover:bg-[#4A3029] hover:text-[#EAE2D7]"
                >
                  DISCOVER OUR STORY
                </a>
              </div>
            </MotionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
