"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Plus, Minus, Heart, Search } from "lucide-react";
import { FEATURED_PRODUCTS } from "@/app/data/tantaraData";
import ImagePlaceholder from "./ImagePlaceholder";

const EASE = [0.22, 1, 0.36, 1];

export function QuickViewModal({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToBag,
  onClose,
}) {
  useEffect(() => {
    if (!product) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#4A3029]/45 p-4 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.35, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-[820px] grid-cols-1 overflow-hidden bg-[#EAE2D7] text-[#4A3029] md:grid-cols-2"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close quick view"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center bg-[#EAE2D7]/90 text-[#4A3029] transition-colors hover:bg-[#4A3029] hover:text-[#EAE2D7]"
            >
              <X className="h-4 w-4 stroke-[1.5]" />
            </button>

            <div className="aspect-[3/4] w-full bg-[#E2D7CA]">
              <ImagePlaceholder
                src={product.image}
                alt={product.name}
                label={product.placeholderLabel}
                tone={product.tone}
                sizes="(max-width: 768px) 100vw, 410px"
                imgClassName="object-top"
                className="h-full w-full"
              />
            </div>

            <div className="flex flex-col justify-between p-7 sm:p-10">
              <div>
                <p className="tantara-eyebrow text-[#A65E43]">
                  {product.origin}
                </p>
                <h3 className="mt-3 font-display text-[32px] font-normal leading-tight text-[#4A3029]">
                  {product.name}
                </h3>
                <p className="mt-1 font-sans text-[13px] text-[#806E60]">
                  {product.fabric}
                </p>
                <p className="mt-4 font-sans text-[18px] font-normal text-[#4A3029]">
                  {product.priceFormatted}
                </p>

                <p className="mt-6 font-sans text-[14px] leading-[1.8] text-[#806E60]">
                  {product.description}
                </p>

                <div className="mt-6 border-t border-[#4A3029]/12 pt-4 font-sans text-[12px] text-[#806E60]">
                  {product.length}
                </div>
              </div>

              <div className="mt-8 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onAddToBag(product);
                    onClose();
                  }}
                  className="flex-1 cursor-pointer border border-[#4A3029] bg-[#4A3029] px-6 py-4 font-sans text-[11px] font-medium tracking-[1.8px] text-[#EAE2D7] uppercase transition-colors hover:bg-[#A65E43] hover:border-[#A65E43]"
                >
                  Add to Bag
                </button>
                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-label="Toggle wishlist"
                  className="flex h-[50px] w-[50px] cursor-pointer items-center justify-center border border-[#4A3029]/25 text-[#4A3029] transition-colors hover:border-[#4A3029]"
                >
                  <Heart
                    className={`h-4 w-4 stroke-[1.5] ${
                      isWishlisted ? "fill-[#762F35] text-[#762F35]" : ""
                    }`}
                  />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ShoppingBagDrawer({
  isOpen,
  items = [],
  onUpdateQty,
  onClose,
}) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-[#4A3029]/40 backdrop-blur-xs"
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-[420px] flex-col justify-between bg-[#EAE2D7] p-6 text-[#4A3029] sm:p-8"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#4A3029]/12 pb-5">
                <h3 className="font-display text-[26px] font-normal">
                  Shopping Bag
                </h3>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close bag"
                  className="cursor-pointer p-1 text-[#4A3029]"
                >
                  <X className="h-5 w-5 stroke-[1.5]" />
                </button>
              </div>

              {items.length === 0 ? (
                <div className="py-16 text-center">
                  <p className="font-display text-[22px] text-[#4A3029]">
                    Your bag is empty.
                  </p>
                  <p className="mt-2 font-sans text-[13px] text-[#806E60]">
                    Explore our curated weaves to select a piece.
                  </p>
                </div>
              ) : (
                <ul className="mt-6 space-y-6">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-start justify-between gap-4 border-b border-[#4A3029]/10 pb-5"
                    >
                      <div className="h-20 w-16 shrink-0 bg-[#E2D7CA]">
                        <ImagePlaceholder
                          src={item.image}
                          alt={item.name}
                          label="3:4"
                          tone={item.tone}
                          sizes="64px"
                          imgClassName="object-top"
                          className="h-full w-full"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-display text-[20px] leading-tight">
                          {item.name}
                        </h4>
                        <p className="mt-0.5 font-sans text-[12px] text-[#806E60]">
                          {item.fabric}
                        </p>
                        <div className="mt-3 flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            aria-label="Decrease quantity"
                            className="flex h-6 w-6 cursor-pointer items-center justify-center border border-[#4A3029]/25"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="font-sans text-[12px]">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, 1)}
                            aria-label="Increase quantity"
                            className="flex h-6 w-6 cursor-pointer items-center justify-center border border-[#4A3029]/25"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                      <span className="font-sans text-[13px]">
                        ₹{(item.price * item.qty).toLocaleString("en-IN")}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-[#4A3029]/12 pt-5">
                <div className="flex items-baseline justify-between">
                  <span className="tantara-eyebrow text-[#806E60]">
                    SUBTOTAL
                  </span>
                  <span className="font-sans text-[16px]">
                    ₹{subtotal.toLocaleString("en-IN")}
                  </span>
                </div>
                <p className="mt-1.5 font-sans text-[12px] text-[#806E60]">
                  Complimentary insured shipping across India.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-5 w-full cursor-pointer bg-[#4A3029] py-4 font-sans text-[11px] font-medium tracking-[1.8px] text-[#EAE2D7] uppercase transition-colors hover:bg-[#A65E43]"
                >
                  Proceed to Inquiry
                </button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function SearchModal({ isOpen, onClose, onSelectProduct }) {
  const [query, setQuery] = useState("");
  const filtered = FEATURED_PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.fabric.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#4A3029]/45 px-4 pt-20 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[640px] bg-[#EAE2D7] p-6 text-[#4A3029] sm:p-8"
          >
            <div className="flex items-center gap-3 border-b border-[#4A3029]/20 pb-3">
              <Search className="h-4 w-4 stroke-[1.5] text-[#806E60]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Banarasi, Silk, Organza, Bridal..."
                className="w-full bg-transparent font-sans text-[14px] text-[#4A3029] placeholder:text-[#806E60] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="cursor-pointer p-1"
              >
                <X className="h-4 w-4 stroke-[1.5]" />
              </button>
            </div>

            <div className="mt-6 space-y-3">
              {filtered.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectProduct(item);
                    onClose();
                  }}
                  className="flex w-full cursor-pointer items-center justify-between border-b border-[#4A3029]/8 py-3 text-left transition-colors hover:text-[#A65E43]"
                >
                  <div>
                    <p className="font-display text-[20px]">{item.name}</p>
                    <p className="font-sans text-[12px] text-[#806E60]">
                      {item.fabric}
                    </p>
                  </div>
                  <span className="font-sans text-[13px]">
                    {item.priceFormatted}
                  </span>
                </button>
              ))}
              {filtered.length === 0 && (
                <p className="py-4 font-sans text-[13px] text-[#806E60]">
                  No pieces matched your search.
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function AccountModal({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#4A3029]/45 p-4 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.3, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[440px] bg-[#EAE2D7] p-8 text-[#4A3029]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close account modal"
              className="absolute right-4 top-4 cursor-pointer p-1"
            >
              <X className="h-4 w-4 stroke-[1.5]" />
            </button>
            <p className="tantara-eyebrow text-[#A65E43]">PRIVATE ATELIER</p>
            <h3 className="mt-3 font-display text-[30px] font-normal">
              Client Account
            </h3>
            <p className="mt-3 font-sans text-[14px] leading-[1.8] text-[#806E60]">
              Sign-in and bridal trousseau wishlists will be connected in the
              next phase. You can currently preview pieces, save favorites, and
              build your bag on this page.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-7 w-full cursor-pointer border border-[#4A3029] py-3.5 font-sans text-[11px] font-medium tracking-[1.8px] uppercase transition-colors hover:bg-[#4A3029] hover:text-[#EAE2D7]"
            >
              Continue Exploring
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
