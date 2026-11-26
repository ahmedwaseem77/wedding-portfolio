"use client";

import { STUDIO_INFO } from "@/data/films";
import { usePortfolioAudio } from "./AudioContext";

export function HeroShowcase() {
  const { canPlayHoverSound, isTouchPrimary, unlockSound } = usePortfolioAudio();

  const handleExploreClick = () => {
    unlockSound();
    const el = document.getElementById("films");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="relative overflow-hidden border-b border-[#1a1916]/10">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-12 lg:py-20">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.26em] text-[#9e7f4f]">
            <span className="h-px w-8 bg-[#9e7f4f]/60" aria-hidden="true" />
            <span>Bespoke Wedding Cinematography</span>
          </div>

          <h1 className="mt-5 font-serif text-4xl font-light leading-[1.06] tracking-[-0.015em] text-[#1a1916] sm:text-5xl lg:text-[3.75rem]">
            Timeless{" "}
            <span className="italic font-normal text-[#8e6f41]">Wedding</span>{" "}
            Films Crafted in Quiet Elegance
          </h1>

          <p className="mt-5 max-w-xl text-base font-light leading-relaxed text-[#5d584f] sm:text-[17px]">
            Created for discerning English and destination couples who value
            natural light, unhurried storytelling, and authentic sound—preserving
            your celebration with editorial poise.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={handleExploreClick}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#1a1916] px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#faf7f2] transition-all duration-300 hover:bg-[#312d26] hover:shadow-[0_14px_30px_-12px_rgba(26,25,22,0.45)]"
            >
              <span>
                {isTouchPrimary
                  ? "Explore Wedding Films"
                  : canPlayHoverSound
                    ? "Hover Sound Active · View Films"
                    : "Enable Sound & View Films"}
              </span>
              <svg
                viewBox="0 0 16 16"
                fill="none"
                className="h-3.5 w-3.5 text-[#c5a673]"
                aria-hidden="true"
              >
                <path
                  d="M8 3v10m0 0l4-4m-4 4L4 9"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <a
              href="#enquire"
              className="inline-flex items-center rounded-full border border-[#9e7f4f]/55 bg-[#f3ede3]/75 px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#1a1916] transition-colors duration-300 hover:border-[#9e7f4f] hover:bg-[#ebe2d3]"
            >
              Enquire for Your Date
            </a>
          </div>

          <p className="mt-6 flex items-center gap-2 text-xs text-[#5d584f]">
            <span
              className="inline-block h-1.5 w-1.5 rounded-full bg-[#9e7f4f]"
              aria-hidden="true"
            />
            {isTouchPrimary
              ? "Tap any film below to open in full 1080p cinema quality with sound."
              : "Hover over any film below to preview instantaneously with sound, or click to screen in 1080p."}
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-sm border border-[#1a1916]/12 bg-[#f3ede3] p-3 shadow-[0_28px_64px_-28px_rgba(26,25,22,0.28)] sm:p-4">
            <div className="relative aspect-video overflow-hidden border border-[#9e7f4f]/30 bg-[#1a1916]">
              <video
                src={STUDIO_INFO.heroReelSrc}
                poster={STUDIO_INFO.heroReelPoster}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className="h-full w-full object-cover"
                aria-label="Highlights showreel of recent wedding films"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#141311]/70 to-transparent"
                aria-hidden="true"
              />
              <div className="pointer-events-none absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.22em] text-[#faf7f2]/90">
                <span>Selected Commissions Reel</span>
                <span className="text-[#c5a673]">4 Couples</span>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between px-1 text-[11px] text-[#5d584f]">
              <span className="font-serif italic text-sm text-[#1a1916]">
                &ldquo;Quiet moments, faithfully remembered.&rdquo;
              </span>
              <span className="uppercase tracking-[0.18em] text-[#9e7f4f]">
                London · Cotswolds · Abroad
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
