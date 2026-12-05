"use client";

import { Heart, ShoppingBag } from "lucide-react";
import { FEATURED_PRODUCTS } from "@/app/data/tantaraData";
import ImagePlaceholder from "./ImagePlaceholder";
import { MotionReveal } from "./MotionReveal";

export default function FeaturedProducts({
  wishlistIds = [],
  onToggleWishlist,
  onOpenProduct,
}) {
  return (
    <section
      id="featured"
      className="w-full border-t border-[#4A3029]/8 bg-[#EAE2D7] py-[75px] md:py-[95px] lg:py-[120px]"
    >
      <div className="tantara-container">
        <MotionReveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-[520px]">
            <p className="tantara-eyebrow text-[#806E60]">CURATED ARCHIVE</p>
            <h2 className="mt-4 font-display text-[clamp(2.25rem,1.6rem+2.2vw,3.75rem)] font-normal leading-[1.06] tracking-[-0.01em] text-[#4A3029]">
              Pieces to treasure.
            </h2>
          </div>
          <p className="max-w-[360px] font-sans text-[14px] font-normal leading-[1.8] text-[#806E60] md:text-[15px]">
            Thoughtfully selected pieces for moments that deserve something
            special.
          </p>
        </MotionReveal>

        <div className="mt-10 grid grid-cols-2 gap-x-[14px] gap-y-10 md:mt-14 md:gap-x-[24px] lg:grid-cols-4 lg:gap-x-[28px]">
          {FEATURED_PRODUCTS.map((product, idx) => {
            const isWishlisted = wishlistIds.includes(product.id);

            return (
              <MotionReveal
                key={product.id}
                delay={idx * 0.09}
                y={22}
                className="group"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-none bg-[#E2D7CA]">
                  <ImagePlaceholder
                    src={product.image}
                    alt={product.name}
                    label={product.placeholderLabel}
                    tone={product.tone}
                    sizes="(max-width: 768px) 50vw, 25vw"
                    imgClassName="object-top"
                    className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />

                  {/* Wishlist Toggle */}
                  <button
                    type="button"
                    onClick={() => onToggleWishlist?.(product.id)}
                    aria-label={
                      isWishlisted
                        ? `Remove ${product.name} from wishlist`
                        : `Save ${product.name} to wishlist`
                    }
                    className="absolute right-3 top-3 flex h-8 w-8 cursor-pointer items-center justify-center bg-[#EAE2D7]/85 text-[#4A3029] backdrop-blur-xs transition-colors hover:bg-[#EAE2D7] sm:right-4 sm:top-4"
                  >
                    <Heart
                      className={`h-3.5 w-3.5 stroke-[1.5] transition-colors ${
                        isWishlisted ? "fill-[#762F35] text-[#762F35]" : ""
                      }`}
                    />
                  </button>

                  {/* Buy Now Trigger */}
                  <div className="absolute inset-x-0 bottom-0 p-3 opacity-100 transition-opacity duration-300 sm:p-4 lg:opacity-0 lg:group-hover:opacity-100">
                    <button
                      type="button"
                      onClick={() => onOpenProduct?.(product)}
                      className="flex w-full cursor-pointer items-center justify-center gap-2 border border-[#4A3029]/20 bg-[#EAE2D7]/95 py-2.5 font-sans text-[11px] font-medium tracking-[1.5px] text-[#4A3029] uppercase backdrop-blur-xs transition-colors hover:bg-[#4A3029] hover:text-[#EAE2D7]"
                    >
                      <ShoppingBag className="h-3.5 w-3.5 stroke-[1.5]" />
                      <span>Buy Now</span>
                    </button>
                  </div>
                </div>

                {/* Minimal Text Hierarchy Below Image */}
                <div className="mt-4 flex flex-col gap-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-[20px] font-normal leading-snug text-[#4A3029] md:text-[22px]">
                      {product.name}
                    </h3>
                    <span className="shrink-0 font-sans text-[13px] font-normal text-[#4A3029] md:text-[14px]">
                      {product.priceFormatted}
                    </span>
                  </div>
                  <p className="font-sans text-[12px] font-normal tracking-[0.4px] text-[#806E60]">
                    {product.fabric}
                  </p>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
