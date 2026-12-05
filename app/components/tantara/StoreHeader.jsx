"use client";

import Link from "next/link";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import { useCart } from "./CartProvider";

export default function StoreHeader({
  backHref = "/#featured",
  backLabel = "Back to collection",
}) {
  const { count } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-[#4A3029]/10 bg-[#EAE2D7]/95 text-[#4A3029] backdrop-blur-md">
      <div className="tantara-container relative flex h-[68px] items-center justify-between md:h-[80px]">
        <Link
          href={backHref}
          className="hidden items-center gap-2 font-sans text-[11px] font-medium tracking-[1.5px] uppercase transition-colors hover:text-[#A65E43] sm:inline-flex"
        >
          <ArrowLeft className="h-3.5 w-3.5 stroke-[1.5]" />
          <span>{backLabel}</span>
        </Link>

        <Link
          href="/"
          aria-label="TANTARA home"
          className="font-display absolute left-1/2 -translate-x-1/2 text-[24px] font-normal tracking-[5px] text-[#4A3029] uppercase md:text-[28px]"
        >
          TANTARA
        </Link>

        <Link
          href="/cart"
          className="ml-auto inline-flex items-center gap-2 font-sans text-[11px] font-medium tracking-[1.5px] uppercase transition-colors hover:text-[#A65E43]"
        >
          <ShoppingBag className="h-3.5 w-3.5 stroke-[1.5]" />
          <span>Bag ({count})</span>
        </Link>
      </div>
    </header>
  );
}
