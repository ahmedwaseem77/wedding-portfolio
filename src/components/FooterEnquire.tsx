"use client";

import { useState } from "react";
import { STUDIO_INFO } from "@/data/films";

const CURRENT_YEAR = 2026;

export function FooterEnquire() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <footer
      id="enquire"
      className="border-t border-[#1a1916]/10 bg-[#f3ede3]/75"
    >
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.26em] text-[#9e7f4f]">
            <span className="h-px w-8 bg-[#9e7f4f]/50" aria-hidden="true" />
            <span>Private Commissions &amp; Bookings</span>
            <span className="h-px w-8 bg-[#9e7f4f]/50" aria-hidden="true" />
          </div>

          <h2 className="mt-4 font-serif text-3xl font-light tracking-tight text-[#1a1916] sm:text-5xl">
            Enquire for Your{" "}
            <span className="italic text-[#8e6f41]">Wedding</span> Date
          </h2>

          <p className="mt-4 text-sm font-light leading-relaxed text-[#5d584f] sm:text-base">
            Serving couples across the United Kingdom and destination weddings
            worldwide. Reach out directly by email or WhatsApp to check your
            date and receive our bespoke film collections guide.
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-4 md:grid-cols-3">
          {/* Email Card */}
          <div className="flex flex-col justify-between rounded-sm border border-[#1a1916]/12 bg-[#faf7f2] p-5 transition-colors hover:border-[#9e7f4f]/55">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#9e7f4f]">
                Direct Email
              </p>
              <p className="mt-2 break-all font-serif text-lg font-medium text-[#1a1916]">
                {STUDIO_INFO.email}
              </p>
            </div>
            <div className="mt-5 flex items-center gap-2">
              <a
                href={`mailto:${STUDIO_INFO.email}?subject=Wedding%20Film%20Enquiry`}
                className="inline-flex flex-1 items-center justify-center rounded-full bg-[#1a1916] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#faf7f2] transition hover:bg-[#312d26]"
              >
                Send Email
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="cursor-pointer rounded-full border border-[#1a1916]/20 px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#1a1916] transition hover:border-[#9e7f4f] hover:text-[#8e6f41]"
              >
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>

          {/* Two WhatsApp Lines */}
          {STUDIO_INFO.whatsappNumbers.map((item) => (
            <div
              key={item.raw}
              className="flex flex-col justify-between rounded-sm border border-[#1a1916]/12 bg-[#faf7f2] p-5 transition-colors hover:border-[#9e7f4f]/55"
            >
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#9e7f4f]">
                  {item.label}
                </p>
                <p className="mt-2 font-serif text-xl font-medium text-[#1a1916]">
                  {item.display}
                </p>
                <p className="mt-0.5 text-xs font-light text-[#5d584f]">
                  Local ref: {item.raw}
                </p>
              </div>
              <div className="mt-5">
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#9e7f4f]/60 bg-[#f3ede3] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#1a1916] transition hover:border-[#9e7f4f] hover:bg-[#ebe2d3]"
                >
                  <span>Message on WhatsApp</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-[#1a1916]/10 pt-6 text-xs text-[#5d584f] sm:flex-row">
          <p>
            &copy; {CURRENT_YEAR} {STUDIO_INFO.brandName} &mdash;{" "}
            {STUDIO_INFO.brandTag}. All rights reserved.
          </p>
          <p className="uppercase tracking-[0.2em] text-[#9e7f4f]">
            Curated Wedding Cinematography
          </p>
        </div>
      </div>
    </footer>
  );
}
