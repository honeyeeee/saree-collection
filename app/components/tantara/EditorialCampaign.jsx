"use client";

import ImagePlaceholder from "./ImagePlaceholder";
import { MotionReveal } from "./MotionReveal";

export default function EditorialCampaign() {
  return (
    <section
      id="campaign"
      className="w-full bg-[#4A3029] py-[75px] text-[#EAE2D7] md:py-[95px] lg:py-[120px]"
    >
      <div className="tantara-container">
        <MotionReveal y={28}>
          <div className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-[16/9] lg:aspect-[16/7]">
            <ImagePlaceholder
              src="https://ik.imagekit.io/mhcpgbe5a/tantara/campaign-heritage.jpg?tr=f-auto,q-auto"
              alt="The Heritage Edit campaign by TANTARA"
              label="CAMPAIGN · 16:7"
              tone="dark"
              sizes="(max-width: 1440px) 92vw, 1320px"
              imgClassName="object-[center_20%]"
              className="h-full w-full"
            />

            {/* Bottom-Left Dramatic Campaign Overlay */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2A1814]/80 via-[#2A1814]/20 to-transparent" />

            <div className="absolute bottom-7 left-6 right-6 z-10 max-w-[540px] sm:bottom-10 sm:left-10 lg:bottom-12 lg:left-12">
              <p className="tantara-eyebrow text-[#EAE2D7]/80">
                THE HERITAGE EDIT
              </p>
              <h2 className="mt-3 font-display text-[clamp(2.25rem,1.5rem+2.5vw,3.75rem)] font-normal leading-[1.04] text-[#EAE2D7]">
                An ode to timeless elegance.
              </h2>
              <div className="mt-6">
                <a
                  href="#featured"
                  className="inline-block border border-[#EAE2D7]/45 px-[26px] py-[15px] font-sans text-[12px] font-medium tracking-[1.8px] text-[#EAE2D7] uppercase transition-colors duration-400 hover:border-[#EAE2D7] hover:bg-[#EAE2D7] hover:text-[#4A3029]"
                >
                  EXPLORE THE EDIT
                </a>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
