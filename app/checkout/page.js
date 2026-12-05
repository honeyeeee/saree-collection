"use client";

// Guest checkout — name + phone + address → WhatsApp deep link.
import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/app/components/tantara/CartProvider";
import StoreHeader from "@/app/components/tantara/StoreHeader";
import FooterSection from "@/app/components/tantara/FooterSection";
import { cartMessage, inr, waLink } from "@/app/lib/whatsapp";

export default function CheckoutPage() {
  const { items, ready, subtotal, clear } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState({});
  const [placed, setPlaced] = useState(false);

  const validate = () => {
    const next = {};
    if (name.trim().length < 2) next.name = "Please enter your full name.";
    if (phone.replace(/\D/g, "").length < 10)
      next.phone = "Please enter a 10-digit phone number.";
    if (address.trim().length < 6)
      next.address = "Please enter your full delivery address.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (event) => {
    event.preventDefault();
    if (items.length === 0) return;
    if (!validate()) return;

    const message = cartMessage(
      items.map((item) => ({
        name: item.name,
        price: item.price,
        qty: item.qty,
        options: item.options,
      })),
      {
        name: name.trim(),
        phone,
        address: address.trim(),
        city: city.trim(),
        pincode: pincode.trim(),
        notes: notes.trim(),
      }
    );

    window.open(waLink(message), "_blank");
    setPlaced(true);
    clear();
  };

  if (placed) {
    return (
      <>
        <StoreHeader backHref="/" backLabel="Back to home" />
        <main className="flex min-h-[62vh] items-center bg-[#EAE2D7] text-[#4A3029]">
          <div className="tantara-container py-16">
            <div className="mx-auto max-w-[560px] border border-[#4A3029]/15 bg-[#E2D7CA]/35 p-8 text-center sm:p-12">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#4A3029]/30 font-sans text-[18px]">
                ✓
              </div>
              <h1 className="mt-6 font-display text-[30px] font-normal leading-tight">
                Your order is ready in WhatsApp
              </h1>
              <p className="mt-3 font-sans text-[13px] leading-[1.8] text-[#806E60]">
                Press &ldquo;Send&rdquo; in WhatsApp to place the order. We will
                confirm availability and payment details there.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link
                  href="/"
                  className="border border-[#4A3029] px-7 py-3.5 font-sans text-[11px] font-medium tracking-[1.6px] uppercase transition-colors hover:bg-[#4A3029] hover:text-[#EAE2D7]"
                >
                  Continue shopping
                </Link>
                <Link
                  href="/#featured"
                  className="bg-[#4A3029] px-7 py-3.5 font-sans text-[11px] font-medium tracking-[1.6px] text-[#EAE2D7] uppercase transition-colors hover:bg-[#A65E43]"
                >
                  View the collection
                </Link>
              </div>
            </div>
          </div>
        </main>
        <FooterSection />
      </>
    );
  }

  if (!ready) {
    return (
      <>
        <StoreHeader backHref="/cart" backLabel="Back to bag" />
        <main className="flex min-h-[50vh] items-center bg-[#EAE2D7] text-[#4A3029]">
          <p className="tantara-container py-16 text-center font-sans text-[13px] text-[#806E60]">
            Loading checkout…
          </p>
        </main>
      </>
    );
  }

  if (items.length === 0) {
    return (
      <>
        <StoreHeader backHref="/" backLabel="Back to home" />
        <main className="flex min-h-[58vh] items-center bg-[#EAE2D7] text-[#4A3029]">
          <div className="tantara-container py-16 text-center">
            <h1 className="font-display text-[28px] font-normal">
              Your bag is empty
            </h1>
            <p className="mt-2 font-sans text-[13px] text-[#806E60]">
              Add a piece before heading to checkout.
            </p>
            <Link
              href="/#featured"
              className="mt-7 inline-block bg-[#4A3029] px-8 py-4 font-sans text-[11px] font-medium tracking-[1.8px] text-[#EAE2D7] uppercase transition-colors hover:bg-[#A65E43]"
            >
              Explore the collection
            </Link>
          </div>
        </main>
        <FooterSection />
      </>
    );
  }

  return (
    <>
      <StoreHeader backHref="/cart" backLabel="Back to bag" />

      <main className="bg-[#EAE2D7] text-[#4A3029]">
        <div className="tantara-container py-10 md:py-14">
          <p className="tantara-eyebrow text-[#A65E43]">Guest checkout</p>
          <h1 className="mt-3 font-display text-[clamp(2rem,1.6rem+1.8vw,3rem)] font-normal leading-none">
            Order details
          </h1>
          <p className="mt-3 max-w-[520px] font-sans text-[13px] leading-[1.8] text-[#806E60]">
            No account needed. Your order goes straight to TANTARA on WhatsApp
            for confirmation.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
            <form onSubmit={onSubmit} noValidate className="max-w-[560px]">
              <div className="grid grid-cols-1 gap-5">
                <div>
                  <label
                    htmlFor="ck-name"
                    className="tantara-eyebrow text-[#806E60]"
                  >
                    Full name *
                  </label>
                  <input
                    id="ck-name"
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      setErrors((prev) => ({ ...prev, name: "" }));
                    }}
                    autoComplete="name"
                    placeholder="Your full name"
                    className={`mt-2 w-full border bg-transparent px-4 py-3 font-sans text-[13px] text-[#4A3029] placeholder:text-[#806E60]/60 focus:outline-none ${
                      errors.name
                        ? "border-[#762F35]"
                        : "border-[#4A3029]/25 focus:border-[#4A3029]"
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 font-sans text-[11px] text-[#762F35]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="ck-phone"
                    className="tantara-eyebrow text-[#806E60]"
                  >
                    Phone (WhatsApp) *
                  </label>
                  <input
                    id="ck-phone"
                    value={phone}
                    onChange={(event) => {
                      setPhone(event.target.value);
                      setErrors((prev) => ({ ...prev, phone: "" }));
                    }}
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="10-digit mobile number"
                    className={`mt-2 w-full border bg-transparent px-4 py-3 font-sans text-[13px] text-[#4A3029] placeholder:text-[#806E60]/60 focus:outline-none ${
                      errors.phone
                        ? "border-[#762F35]"
                        : "border-[#4A3029]/25 focus:border-[#4A3029]"
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 font-sans text-[11px] text-[#762F35]">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="ck-address"
                    className="tantara-eyebrow text-[#806E60]"
                  >
                    Delivery address *
                  </label>
                  <textarea
                    id="ck-address"
                    value={address}
                    onChange={(event) => {
                      setAddress(event.target.value);
                      setErrors((prev) => ({ ...prev, address: "" }));
                    }}
                    autoComplete="street-address"
                    rows={3}
                    placeholder="House no., street, area"
                    className={`mt-2 w-full resize-none border bg-transparent px-4 py-3 font-sans text-[13px] text-[#4A3029] placeholder:text-[#806E60]/60 focus:outline-none ${
                      errors.address
                        ? "border-[#762F35]"
                        : "border-[#4A3029]/25 focus:border-[#4A3029]"
                    }`}
                  />
                  {errors.address && (
                    <p className="mt-1.5 font-sans text-[11px] text-[#762F35]">
                      {errors.address}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="ck-city"
                      className="tantara-eyebrow text-[#806E60]"
                    >
                      City
                    </label>
                    <input
                      id="ck-city"
                      value={city}
                      onChange={(event) => setCity(event.target.value)}
                      autoComplete="address-level2"
                      placeholder="Jaipur"
                      className="mt-2 w-full border border-[#4A3029]/25 bg-transparent px-4 py-3 font-sans text-[13px] text-[#4A3029] placeholder:text-[#806E60]/60 focus:border-[#4A3029] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="ck-pin"
                      className="tantara-eyebrow text-[#806E60]"
                    >
                      Pincode
                    </label>
                    <input
                      id="ck-pin"
                      value={pincode}
                      onChange={(event) => setPincode(event.target.value)}
                      inputMode="numeric"
                      autoComplete="postal-code"
                      placeholder="302017"
                      className="mt-2 w-full border border-[#4A3029]/25 bg-transparent px-4 py-3 font-sans text-[13px] text-[#4A3029] placeholder:text-[#806E60]/60 focus:border-[#4A3029] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="ck-notes"
                    className="tantara-eyebrow text-[#806E60]"
                  >
                    Note (optional)
                  </label>
                  <textarea
                    id="ck-notes"
                    value={notes}
                    onChange={(event) => setNotes(event.target.value)}
                    rows={2}
                    placeholder="Gift wrap, delivery timing, alterations…"
                    className="mt-2 w-full resize-none border border-[#4A3029]/25 bg-transparent px-4 py-3 font-sans text-[13px] text-[#4A3029] placeholder:text-[#806E60]/60 focus:border-[#4A3029] focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 w-full cursor-pointer bg-[#4A3029] px-6 py-4 font-sans text-[11px] font-medium tracking-[1.8px] text-[#EAE2D7] uppercase transition-colors hover:bg-[#A65E43]"
              >
                Send order on WhatsApp · {inr(subtotal)}
              </button>
              <p className="mt-3 text-center font-sans text-[11px] leading-[1.7] text-[#806E60]">
                WhatsApp opens with your order — press &ldquo;Send&rdquo; there
                to confirm.
              </p>
            </form>

            <aside className="h-fit border border-[#4A3029]/15 bg-[#E2D7CA]/35 p-6 sm:p-7 lg:sticky lg:top-[108px]">
              <h2 className="font-display text-[24px] font-normal">
                Order preview
              </h2>

              <ul className="mt-5 space-y-4 border-b border-[#4A3029]/12 pb-5">
                {items.map((item) => (
                  <li
                    key={item.key}
                    className="flex items-start justify-between gap-4 font-sans text-[12.5px]"
                  >
                    <div>
                      <p>
                        {item.name} × {item.qty}
                      </p>
                      {Object.entries(item.options).length > 0 && (
                        <p className="mt-0.5 text-[11px] text-[#806E60]">
                          {Object.entries(item.options)
                            .map(([key, value]) => `${key}: ${value}`)
                            .join(" · ")}
                        </p>
                      )}
                    </div>
                    <span className="shrink-0">
                      {inr(item.price * item.qty)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 space-y-2.5 font-sans text-[12.5px]">
                <div className="flex items-baseline justify-between">
                  <span className="text-[#806E60]">Shipping</span>
                  <span>Complimentary</span>
                </div>
                <div className="flex items-baseline justify-between border-t border-[#4A3029]/12 pt-3 text-[14px]">
                  <span>Total</span>
                  <span>{inr(subtotal)}</span>
                </div>
              </div>

              <p className="mt-4 font-sans text-[11px] leading-[1.7] text-[#806E60]">
                Payment is confirmed on WhatsApp. Insured shipping across India
                is included.
              </p>
            </aside>
          </div>
        </div>
      </main>

      <FooterSection />
    </>
  );
}
