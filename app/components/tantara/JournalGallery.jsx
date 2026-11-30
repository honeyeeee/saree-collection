"use client";

import { JOURNAL_STORIES } from "@/app/data/tantaraData";
import ImagePlaceholder from "./ImagePlaceholder";
import { MotionReveal } from "./MotionReveal";

export default function JournalGallery() {
  return (
    <section
      id="journal"
      className="w-full bg-[#E2D7CA] py-[70px] md:py-[90px] lg:py-[110px]"
    >
      <div className="tantara-container">
        <MotionReveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="tantara-eyebrow text-[#806E60]">THE TANTARA JOURNAL</p>
            <h2 className="mt-4 font-display text-[clamp(2.25rem,1.6rem+2.2vw,3.75rem)] font-normal leading-[1.06] tracking-[-0.01em] text-[#4A3029]">
              Stories in every thread.
            </h2>
          </div>
          <p className="max-w-[340px] font-sans text-[14px] font-normal leading-[1.8] text-[#806E60]">
            Styling notes, macro textile studies and dispatches from our partner
            weaving clusters.
          </p>
        </MotionReveal>

        {/* Asymmetric Editorial Gallery (staggered columns & varied proportions) */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:mt-16 md:grid-cols-12 md:gap-8 lg:gap-10">
          {/* Story 1: Wide tall left */}
          <MotionReveal
            delay={0.05}
            y={26}
            className="md:col-span-5 lg:col-span-4"
          >
            <article className="group">
              <div className={`${JOURNAL_STORIES[0].aspect} w-full overflow-hidden`}>
                <ImagePlaceholder
                  src={JOURNAL_STORIES[0].image}
                  alt={JOURNAL_STORIES[0].title}
                  label={JOURNAL_STORIES[0].placeholderLabel}
                  tone={JOURNAL_STORIES[0].tone}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  imgClassName="object-top"
                  className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <p className="tantara-eyebrow mt-4 text-[#A65E43]">
                {JOURNAL_STORIES[0].category}
              </p>
              <h3 className="mt-1.5 font-display text-[26px] font-normal leading-snug text-[#4A3029]">
                {JOURNAL_STORIES[0].title}
              </h3>
              <p className="mt-1.5 font-sans text-[13px] leading-[1.7] text-[#806E60]">
                {JOURNAL_STORIES[0].excerpt}
              </p>
            </article>
          </MotionReveal>

          {/* Story 2: Offset downward middle */}
          <MotionReveal
            delay={0.14}
            y={26}
            className="md:col-span-4 md:mt-16 lg:col-span-3 lg:mt-24"
          >
            <article className="group">
              <div className={`${JOURNAL_STORIES[1].aspect} w-full overflow-hidden`}>
                <ImagePlaceholder
                  src={JOURNAL_STORIES[1].image}
                  alt={JOURNAL_STORIES[1].title}
                  label={JOURNAL_STORIES[1].placeholderLabel}
                  tone={JOURNAL_STORIES[1].tone}
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <p className="tantara-eyebrow mt-4 text-[#A65E43]">
                {JOURNAL_STORIES[1].category}
              </p>
              <h3 className="mt-1.5 font-display text-[24px] font-normal leading-snug text-[#4A3029]">
                {JOURNAL_STORIES[1].title}
              </h3>
              <p className="mt-1.5 font-sans text-[13px] leading-[1.7] text-[#806E60]">
                {JOURNAL_STORIES[1].excerpt}
              </p>
            </article>
          </MotionReveal>

          {/* Story 3 & 4: Right asymmetric pair */}
          <MotionReveal
            delay={0.22}
            y={26}
            className="md:col-span-3 lg:col-span-3 lg:mt-6"
          >
            <article className="group">
              <div className={`${JOURNAL_STORIES[2].aspect} w-full overflow-hidden`}>
                <ImagePlaceholder
                  src={JOURNAL_STORIES[2].image}
                  alt={JOURNAL_STORIES[2].title}
                  label={JOURNAL_STORIES[2].placeholderLabel}
                  tone={JOURNAL_STORIES[2].tone}
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <p className="tantara-eyebrow mt-4 text-[#A65E43]">
                {JOURNAL_STORIES[2].category}
              </p>
              <h3 className="mt-1.5 font-display text-[24px] font-normal leading-snug text-[#4A3029]">
                {JOURNAL_STORIES[2].title}
              </h3>
              <p className="mt-1.5 font-sans text-[13px] leading-[1.7] text-[#806E60]">
                {JOURNAL_STORIES[2].excerpt}
              </p>
            </article>
          </MotionReveal>

          <MotionReveal
            delay={0.3}
            y={26}
            className="md:col-span-5 md:col-start-8 lg:col-span-2 lg:col-start-auto lg:mt-36"
          >
            <article className="group">
              <div className={`${JOURNAL_STORIES[3].aspect} w-full overflow-hidden`}>
                <ImagePlaceholder
                  src={JOURNAL_STORIES[3].image}
                  alt={JOURNAL_STORIES[3].title}
                  label={JOURNAL_STORIES[3].placeholderLabel}
                  tone={JOURNAL_STORIES[3].tone}
                  sizes="(max-width: 768px) 100vw, 20vw"
                  className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <p className="tantara-eyebrow mt-4 text-[#A65E43]">
                {JOURNAL_STORIES[3].category}
              </p>
              <h3 className="mt-1.5 font-display text-[22px] font-normal leading-snug text-[#4A3029]">
                {JOURNAL_STORIES[3].title}
              </h3>
              <p className="mt-1.5 font-sans text-[13px] leading-[1.7] text-[#806E60]">
                {JOURNAL_STORIES[3].excerpt}
              </p>
            </article>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
