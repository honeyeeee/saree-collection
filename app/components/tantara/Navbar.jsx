"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Search, User, ShoppingBag } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1];

export default function Navbar({
  bagCount = 0,
  onOpenBag,
  onOpenSearch,
  onOpenAccount,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE }}
        className={`z-30 w-full transition-all duration-500 ${
          scrolled
            ? "fixed top-0 left-0 border-b border-[#4A3029]/10 bg-[#EAE2D7]/95 text-[#4A3029] backdrop-blur-md"
            : "absolute top-[30px] left-0 bg-transparent text-[#4A3029]"
        }`}
      >
        <div className="tantara-container flex h-[68px] items-center justify-between md:h-[85px]">
          {/* Desktop Left Navigation */}
          <nav
            aria-label="Primary Left"
            className="hidden items-center gap-8 md:flex"
          >
            <a
              href="#collections"
              className="tantara-link-line font-sans text-[12px] font-medium tracking-[1.5px] uppercase"
            >
              Collections
            </a>
            <a
              href="#craftsmanship"
              className="tantara-link-line font-sans text-[12px] font-medium tracking-[1.5px] uppercase"
            >
              Our Story
            </a>
          </nav>

          {/* Mobile Left Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="flex h-10 w-10 items-center justify-start text-[#4A3029] md:hidden"
          >
            <Menu className="h-5 w-5 stroke-[1.5]" />
          </button>

          {/* Center Brand Logo */}
          <a
            href="#top"
            className="font-display text-[26px] font-normal tracking-[5px] text-[#4A3029] uppercase md:text-[32px]"
          >
            TANTARA
          </a>

          {/* Desktop Right Navigation */}
          <div className="hidden items-center gap-7 md:flex">
            <button
              type="button"
              onClick={onOpenSearch}
              className="tantara-link-line inline-flex cursor-pointer items-center gap-1.5 font-sans text-[12px] font-medium tracking-[1.5px] uppercase"
            >
              <Search className="h-3.5 w-3.5 stroke-[1.5]" />
              <span>Search</span>
            </button>
            <button
              type="button"
              onClick={onOpenAccount}
              className="tantara-link-line inline-flex cursor-pointer items-center gap-1.5 font-sans text-[12px] font-medium tracking-[1.5px] uppercase"
            >
              <User className="h-3.5 w-3.5 stroke-[1.5]" />
              <span>Account</span>
            </button>
            <button
              type="button"
              onClick={onOpenBag}
              className="tantara-link-line inline-flex cursor-pointer items-center gap-1.5 font-sans text-[12px] font-medium tracking-[1.5px] uppercase"
            >
              <ShoppingBag className="h-3.5 w-3.5 stroke-[1.5]" />
              <span>Bag ({bagCount})</span>
            </button>
          </div>

          {/* Mobile Right Bag */}
          <button
            type="button"
            onClick={onOpenBag}
            aria-label="Open shopping bag"
            className="relative flex h-10 w-10 items-center justify-end text-[#4A3029] md:hidden"
          >
            <ShoppingBag className="h-5 w-5 stroke-[1.5]" />
            {bagCount > 0 && (
              <span className="absolute -right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#A65E43] px-1 font-sans text-[9px] font-medium text-[#EAE2D7]">
                {bagCount}
              </span>
            )}
          </button>
        </div>
      </motion.header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-[#4A3029]/40 backdrop-blur-xs md:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.45, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-[82%] max-w-[340px] flex-col justify-between bg-[#EAE2D7] px-6 py-8 text-[#4A3029]"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#4A3029]/12 pb-6">
                  <span className="font-display text-[24px] font-normal tracking-[4px] uppercase">
                    TANTARA
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="p-1 text-[#4A3029]"
                  >
                    <X className="h-5 w-5 stroke-[1.5]" />
                  </button>
                </div>

                <nav className="mt-10 flex flex-col gap-6">
                  {[
                    { label: "Collections", href: "#collections" },
                    { label: "Featured Pieces", href: "#featured" },
                    { label: "Our Story", href: "#craftsmanship" },
                    { label: "The Heritage Edit", href: "#campaign" },
                    { label: "Occasions", href: "#occasions" },
                    { label: "Journal", href: "#journal" },
                  ].map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="font-display text-[26px] font-normal tracking-wide text-[#4A3029] transition-colors hover:text-[#A65E43]"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="flex flex-col gap-4 border-t border-[#4A3029]/12 pt-6">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenSearch?.();
                  }}
                  className="flex items-center gap-3 font-sans text-[12px] tracking-[1.5px] uppercase"
                >
                  <Search className="h-4 w-4 stroke-[1.5]" />
                  Search Archive
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAccount?.();
                  }}
                  className="flex items-center gap-3 font-sans text-[12px] tracking-[1.5px] uppercase"
                >
                  <User className="h-4 w-4 stroke-[1.5]" />
                  Client Account
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
