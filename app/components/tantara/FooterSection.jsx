"use client";

import { useState } from "react";
import { FOOTER_COLUMNS } from "@/app/data/tantaraData";

export default function FooterSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer
      id="footer"
      className="w-full bg-[#4A3029] py-[65px] text-[#EAE2D7] lg:py-[80px]"
    >
      <div className="tantara-container">
        {/* Top Row: Brand Identity + Newsletter */}
        <div className="grid grid-cols-1 gap-12 border-b border-[#EAE2D7]/12 pb-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <a
              href="#top"
              className="inline-block font-display text-[32px] font-normal tracking-[5px] text-[#EAE2D7] uppercase md:text-[38px]"
            >
              TANTARA
            </a>
            <p className="mt-3 max-w-[340px] font-sans text-[14px] font-normal leading-[1.8] text-[#EAE2D7]/75">
              The beauty of tradition, woven for today.
            </p>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <p className="tantara-eyebrow text-[#EAE2D7]/65">NEWSLETTER</p>
            <h3 className="mt-2 font-display text-[26px] font-normal leading-snug text-[#EAE2D7] md:text-[30px]">
              Stories of craft, delivered thoughtfully.
            </h3>

            <form
              onSubmit={handleSubmit}
              className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <label htmlFor="tantara-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="tantara-newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="Enter your email address"
                className="w-full border border-[#EAE2D7]/25 bg-transparent px-4 py-3.5 font-sans text-[13px] text-[#EAE2D7] placeholder:text-[#EAE2D7]/45 focus:border-[#EAE2D7] focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 cursor-pointer border border-[#EAE2D7]/45 bg-transparent px-7 py-3.5 font-sans text-[11px] font-medium tracking-[1.8px] text-[#EAE2D7] uppercase transition-colors duration-300 hover:border-[#EAE2D7] hover:bg-[#EAE2D7] hover:text-[#4A3029]"
              >
                Subscribe
              </button>
            </form>

            {subscribed && (
              <p className="mt-3 font-sans text-[12px] text-[#E2D7CA]">
                Thank you. You are on the list for private previews and seasonal
                dispatches.
              </p>
            )}
          </div>
        </div>

        {/* Middle Row: 4 Navigation Columns */}
        <div className="grid grid-cols-2 gap-10 py-14 md:grid-cols-4">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h4 className="tantara-eyebrow text-[#EAE2D7]/55">
                {col.heading}
              </h4>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="tantara-link-line font-sans text-[13px] font-normal text-[#EAE2D7]/85 transition-colors hover:text-[#EAE2D7]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col justify-between gap-4 border-t border-[#EAE2D7]/12 pt-8 font-sans text-[11px] tracking-[1.2px] text-[#EAE2D7]/55 uppercase sm:flex-row sm:items-center">
          <p>&copy; 2026 TANTARA. All rights reserved.</p>
          <p>Handcrafted in India</p>
          <a
            href="https://www.kylixio.com/store-software"
            target="_blank"
            rel="noopener"
            className="tantara-link-line transition-colors hover:text-[#EAE2D7]"
          >
            Powered by Kylixio ↗
          </a>
        </div>
      </div>
    </footer>
  );
}
