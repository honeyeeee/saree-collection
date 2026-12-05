"use client";

import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { useCart } from "@/app/components/tantara/CartProvider";
import StoreHeader from "@/app/components/tantara/StoreHeader";
import FooterSection from "@/app/components/tantara/FooterSection";
import ImagePlaceholder from "@/app/components/tantara/ImagePlaceholder";
import { inr } from "@/app/lib/whatsapp";

export default function CartPage() {
  const { items, ready, setQty, removeItem, subtotal, count } = useCart();

  return (
    <>
      <StoreHeader backHref="/#featured" backLabel="Continue shopping" />

      <main className="min-h-[62vh] bg-[#EAE2D7] text-[#4A3029]">
        <div className="tantara-container py-10 md:py-14">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#4A3029]/12 pb-6">
            <h1 className="font-display text-[clamp(2rem,1.6rem+1.8vw,3rem)] font-normal leading-none">
              Shopping Bag
            </h1>
            <p className="font-sans text-[12px] tracking-[1.2px] text-[#806E60] uppercase">
              {count} {count === 1 ? "piece" : "pieces"}
            </p>
          </div>

          {!ready ? (
            <p className="py-20 text-center font-sans text-[13px] text-[#806E60]">
              Loading your bag…
            </p>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center py-20 text-center">
              <p className="font-display text-[28px] font-normal">
                Your bag is empty.
              </p>
              <p className="mt-2 max-w-[340px] font-sans text-[13px] leading-[1.8] text-[#806E60]">
                Explore our curated weaves to select a piece.
              </p>
              <Link
                href="/#featured"
                className="mt-7 bg-[#4A3029] px-8 py-4 font-sans text-[11px] font-medium tracking-[1.8px] text-[#EAE2D7] uppercase transition-colors hover:bg-[#A65E43]"
              >
                Explore the collection
              </Link>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
              <ul className="divide-y divide-[#4A3029]/10 border-y border-[#4A3029]/10">
                {items.map((item) => (
                  <li key={item.key} className="flex gap-5 py-6 sm:gap-7">
                    <Link
                      href={`/product/${item.id}`}
                      className="h-[122px] w-[92px] shrink-0 overflow-hidden bg-[#E2D7CA] sm:h-[150px] sm:w-[112px]"
                    >
                      <ImagePlaceholder
                        src={item.image}
                        alt={item.name}
                        label="3:4"
                        tone="taupe"
                        sizes="112px"
                        imgClassName="object-top"
                        className="h-full w-full"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <Link
                              href={`/product/${item.id}`}
                              className="font-display text-[21px] leading-snug transition-colors hover:text-[#A65E43]"
                            >
                              {item.name}
                            </Link>
                            <p className="mt-0.5 font-sans text-[11px] tracking-[0.3px] text-[#806E60]">
                              {item.fabric}
                            </p>
                            {Object.entries(item.options).length > 0 && (
                              <p className="mt-1.5 font-sans text-[11px] text-[#806E60]">
                                {Object.entries(item.options)
                                  .map(([key, value]) => `${key}: ${value}`)
                                  .join(" · ")}
                              </p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.key)}
                            aria-label={`Remove ${item.name}`}
                            className="cursor-pointer p-1 text-[#806E60] transition-colors hover:text-[#762F35]"
                          >
                            <X className="h-4 w-4 stroke-[1.5]" />
                          </button>
                        </div>
                      </div>

                      <div className="mt-3 flex items-end justify-between gap-4">
                        <div className="inline-flex items-center border border-[#4A3029]/25">
                          <button
                            type="button"
                            onClick={() => setQty(item.key, item.qty - 1)}
                            aria-label="Decrease quantity"
                            className="flex h-9 w-9 cursor-pointer items-center justify-center transition-colors hover:bg-[#4A3029] hover:text-[#EAE2D7]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-8 text-center font-sans text-[12px]">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => setQty(item.key, item.qty + 1)}
                            aria-label="Increase quantity"
                            className="flex h-9 w-9 cursor-pointer items-center justify-center transition-colors hover:bg-[#4A3029] hover:text-[#EAE2D7]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="font-sans text-[14px]">
                          {inr(item.price * item.qty)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <aside className="h-fit border border-[#4A3029]/15 bg-[#E2D7CA]/35 p-6 sm:p-7 lg:sticky lg:top-[108px]">
                <h2 className="font-display text-[24px] font-normal">
                  Order summary
                </h2>

                <div className="mt-5 space-y-3 border-b border-[#4A3029]/12 pb-5 font-sans text-[13px]">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[#806E60]">Subtotal</span>
                    <span>{inr(subtotal)}</span>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-[#806E60]">Shipping</span>
                    <span>Complimentary</span>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-[#806E60]">Taxes</span>
                    <span>Included</span>
                  </div>
                </div>

                <div className="mt-4 flex items-baseline justify-between font-sans text-[15px]">
                  <span className="tantara-eyebrow text-[#4A3029]">Total</span>
                  <span>{inr(subtotal)}</span>
                </div>

                <Link
                  href="/checkout"
                  className="mt-6 block w-full bg-[#4A3029] px-6 py-4 text-center font-sans text-[11px] font-medium tracking-[1.8px] text-[#EAE2D7] uppercase transition-colors hover:bg-[#A65E43]"
                >
                  Proceed to checkout
                </Link>

                <p className="mt-3 font-sans text-[11px] leading-[1.7] text-[#806E60]">
                  Guest checkout — no account needed. Order details are sent
                  straight to TANTARA on WhatsApp.
                </p>
              </aside>
            </div>
          )}
        </div>
      </main>

      <FooterSection />
    </>
  );
}
