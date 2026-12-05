"use client";

// Product page buy panel — variants, quantity, inline validation,
// WhatsApp order (Noor Jewels jaisa flow).
import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, Minus, Plus } from "lucide-react";
import { productMessage, waLink } from "@/app/lib/whatsapp";
import { useCart } from "./CartProvider";

function WhatsAppIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.2c-.2.6-1.2 1.2-1.7 1.2-.4.1-1 .1-1.6-.1-.4-.1-.9-.3-1.5-.5a11.6 11.6 0 0 1-4.4-3.9c-1.1-1.7-1.2-3-.9-3.7.2-.6.8-1.3 1.2-1.5.3-.2.7-.1.9.2l.9 1.6c.1.3.1.5 0 .7l-.5.8c-.1.2-.1.4 0 .6a8.9 8.9 0 0 0 3.2 2.6c.2.1.5.1.6-.1l.7-.8c.2-.2.4-.2.7-.1l1.8.9c.3.1.5.3.5.6 0 .1 0 .7-.2 1.1Z" />
    </svg>
  );
}

export default function ProductBuyPanel({ product }) {
  const { addItem } = useCart();
  const [options, setOptions] = useState({});
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");
  const [toast, setToast] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("tantara-wishlist-v1") || "[]"
      );
      setWishlisted(saved.includes(product.id));
    } catch {
      // ignore corrupt storage
    }
  }, [product.id]);

  const toggleWishlist = () => {
    setWishlisted((current) => {
      const next = !current;
      try {
        const saved = new Set(
          JSON.parse(localStorage.getItem("tantara-wishlist-v1") || "[]")
        );
        if (next) saved.add(product.id);
        else saved.delete(product.id);
        localStorage.setItem(
          "tantara-wishlist-v1",
          JSON.stringify([...saved])
        );
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const missing = product.variants.filter((group) => !options[group.name]);
  const lowStock = product.stock <= 3;

  const pick = (name, value) => {
    setOptions((prev) => ({ ...prev, [name]: value }));
    setError("");
  };

  const validate = () => {
    if (!missing.length) return true;
    setError(
      `Please select ${missing
        .map((group) => group.name.toLowerCase())
        .join(" and ")} first.`
    );
    return false;
  };

  const onBuyNow = () => {
    if (!validate()) return;
    window.open(waLink(productMessage(product, options, qty)), "_blank");
  };

  const onAddToBag = () => {
    if (!validate()) return;
    addItem({
      id: product.id,
      name: product.name,
      fabric: product.fabric,
      image: product.image,
      price: product.price,
      qty,
      options,
    });
    setToast(true);
    window.setTimeout(() => setToast(false), 3200);
  };

  return (
    <div className="flex flex-col">
      <p className="tantara-eyebrow text-[#A65E43]">{product.origin}</p>
      <h1 className="mt-3 font-display text-[clamp(2.1rem,1.6rem+2vw,3.4rem)] font-normal leading-[1.05] tracking-[-0.01em] text-[#4A3029]">
        {product.name}
      </h1>
      <p className="mt-2 font-sans text-[13px] text-[#806E60]">
        {product.fabric}
      </p>
      <p className="mt-5 font-sans text-[20px] font-normal text-[#4A3029]">
        {product.priceFormatted}
      </p>
      <p className="mt-1 font-sans text-[11px] tracking-[1.2px] text-[#806E60] uppercase">
        Inclusive of all taxes
      </p>

      <p className="mt-6 max-w-[460px] font-sans text-[14px] leading-[1.85] text-[#806E60]">
        {product.description}
      </p>

      <div className="mt-7 border-t border-[#4A3029]/12 pt-5">
        <dl className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
          <div>
            <dt className="tantara-eyebrow text-[#806E60]">Fabric</dt>
            <dd className="mt-1 font-sans text-[13px] text-[#4A3029]">
              {product.fabric}
            </dd>
          </div>
          <div>
            <dt className="tantara-eyebrow text-[#806E60]">Origin</dt>
            <dd className="mt-1 font-sans text-[13px] text-[#4A3029]">
              {product.origin}
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="tantara-eyebrow text-[#806E60]">Includes</dt>
            <dd className="mt-1 font-sans text-[13px] leading-[1.7] text-[#4A3029]">
              {product.length}
            </dd>
          </div>
        </dl>
      </div>

      {product.variants.map((group) => (
        <div key={group.name} className="mt-6">
          <div className="flex items-baseline justify-between">
            <span className="tantara-eyebrow text-[#806E60]">
              {group.name}
            </span>
            {options[group.name] && (
              <span className="font-sans text-[12px] text-[#4A3029]">
                {options[group.name]}
              </span>
            )}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {group.options.map((value) => {
              const active = options[group.name] === value;
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => pick(group.name, value)}
                  aria-pressed={active}
                  className={`cursor-pointer border px-5 py-2.5 font-sans text-[11px] font-medium tracking-[1.2px] uppercase transition-colors ${
                    active
                      ? "border-[#4A3029] bg-[#4A3029] text-[#EAE2D7]"
                      : "border-[#4A3029]/25 text-[#4A3029] hover:border-[#4A3029]"
                  }`}
                >
                  {value}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      <div className="mt-6">
        <span className="tantara-eyebrow text-[#806E60]">Quantity</span>
        <div className="mt-3 inline-flex items-center border border-[#4A3029]/25">
          <button
            type="button"
            onClick={() => setQty((value) => Math.max(1, value - 1))}
            aria-label="Decrease quantity"
            className="flex h-11 w-11 cursor-pointer items-center justify-center text-[#4A3029] transition-colors hover:bg-[#4A3029] hover:text-[#EAE2D7]"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span className="w-10 text-center font-sans text-[13px]">{qty}</span>
          <button
            type="button"
            onClick={() => setQty((value) => Math.min(5, value + 1))}
            aria-label="Increase quantity"
            className="flex h-11 w-11 cursor-pointer items-center justify-center text-[#4A3029] transition-colors hover:bg-[#4A3029] hover:text-[#EAE2D7]"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <p
        className={`mt-4 font-sans text-[12px] ${
          lowStock ? "text-[#762F35]" : "text-[#806E60]"
        }`}
      >
        {lowStock
          ? `Only ${product.stock} pieces left — made in small batches.`
          : "In stock · dispatched in 1–2 days"}
      </p>

      {error && (
        <p
          role="alert"
          className="mt-3 border-l-2 border-[#762F35] bg-[#762F35]/6 px-3 py-2 font-sans text-[12px] text-[#762F35]"
        >
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3">
        <button
          type="button"
          onClick={onBuyNow}
          className="flex w-full cursor-pointer items-center justify-center gap-2.5 bg-[#4A3029] px-6 py-4 font-sans text-[11px] font-medium tracking-[1.8px] text-[#EAE2D7] uppercase transition-colors hover:bg-[#A65E43]"
        >
          <WhatsAppIcon />
          <span>Buy Now — Order on WhatsApp</span>
        </button>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={onAddToBag}
            className="flex-1 cursor-pointer border border-[#4A3029] px-6 py-3.5 font-sans text-[11px] font-medium tracking-[1.8px] text-[#4A3029] uppercase transition-colors hover:bg-[#4A3029] hover:text-[#EAE2D7]"
          >
            Add to Bag
          </button>
          <button
            type="button"
            onClick={toggleWishlist}
            aria-label="Toggle wishlist"
            aria-pressed={wishlisted}
            className="flex h-[47px] w-[47px] cursor-pointer items-center justify-center border border-[#4A3029]/25 transition-colors hover:border-[#4A3029]"
          >
            <Heart
              className={`h-4 w-4 stroke-[1.5] ${
                wishlisted ? "fill-[#762F35] text-[#762F35]" : ""
              }`}
            />
          </button>
        </div>
      </div>

      <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#4A3029]/12 pt-5 font-sans text-[11px] tracking-[0.6px] text-[#806E60]">
        <li>Complimentary insured shipping</li>
        <li>7-day easy returns</li>
        <li>WhatsApp order support</li>
      </ul>

      {toast && (
        <div className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-4 bg-[#4A3029] px-5 py-3.5 text-[#EAE2D7] shadow-lg">
          <span className="font-sans text-[12px] tracking-[0.4px]">
            Added to your bag
          </span>
          <Link
            href="/cart"
            className="font-sans text-[11px] font-medium tracking-[1.4px] text-[#E2D7CA] uppercase underline underline-offset-4"
          >
            View bag
          </Link>
        </div>
      )}
    </div>
  );
}
