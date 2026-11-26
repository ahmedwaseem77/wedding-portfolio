"use client";

import { STUDIO_INFO } from "@/data/films";
import { usePortfolioAudio } from "./AudioContext";

export function Header() {
  const { hasUserGesture, soundEnabled, unlockSound, toggleSound } =
    usePortfolioAudio();

  const soundActive = hasUserGesture && soundEnabled;

  return (
    <header className="sticky top-0 z-40 border-b border-[#1a1916]/10 bg-[#faf7f2]/88 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8 lg:px-12">
        <a
          href="#"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Ahmed Ali Wedding Films home"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#9e7f4f]/45 bg-[#f3ede3] transition-colors duration-300 group-hover:border-[#9e7f4f]">
            <svg
              viewBox="0 0 36 36"
              fill="none"
              className="h-6 w-6 text-[#9e7f4f]"
              aria-hidden="true"
            >
              <circle
                cx="18"
                cy="18"
                r="14.5"
                stroke="currentColor"
                strokeWidth="0.85"
                strokeOpacity="0.65"
              />
              <path
                d="M11 23.5L15.1 12.5L19.2 23.5M12.3 20.1H17.9"
                stroke="#1a1916"
                strokeWidth="1.15"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M19.5 23.5L22.6 12.5L25.7 23.5M20.5 20.1H24.7"
                stroke="currentColor"
                strokeWidth="1.15"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-lg font-medium tracking-wide text-[#1a1916] sm:text-xl">
              {STUDIO_INFO.brandName}
            </span>
            <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.24em] text-[#9e7f4f]">
              {STUDIO_INFO.brandTag}
            </span>
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 text-xs font-medium uppercase tracking-[0.2em] text-[#5d584f] md:flex"
        >
          <a
            href="#films"
            className="transition-colors duration-200 hover:text-[#1a1916]"
          >
            Selected Films
          </a>
          <a
            href="#enquire"
            className="transition-colors duration-200 hover:text-[#1a1916]"
          >
            Enquire
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={hasUserGesture ? toggleSound : unlockSound}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-medium tracking-wide transition-all duration-300 ${
              soundActive
                ? "border-[#9e7f4f]/50 bg-[#1a1916] text-[#faf7f2] shadow-sm"
                : "border-[#9e7f4f]/45 bg-[#f3ede3] text-[#1a1916] hover:border-[#9e7f4f] hover:bg-[#ebe2d3]"
            }`}
            aria-pressed={soundActive}
          >
            {!hasUserGesture ? (
              <>
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#9e7f4f] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#9e7f4f]" />
                </span>
                <span className="hidden sm:inline">Enable Hover Sound</span>
                <span className="sm:hidden">Sound</span>
              </>
            ) : soundEnabled ? (
              <>
                <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
                  <span className="animate-eq-1 h-full w-[2px] rounded-full bg-[#c5a673]" />
                  <span className="animate-eq-2 h-full w-[2px] rounded-full bg-[#c5a673]" />
                  <span className="animate-eq-3 h-full w-[2px] rounded-full bg-[#c5a673]" />
                </span>
                <span>Sound On</span>
              </>
            ) : (
              <>
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  className="h-3.5 w-3.5 text-[#5d584f]"
                  aria-hidden="true"
                >
                  <path
                    d="M3 8v4h3.5l4.5 3.5V4.5L6.5 8H3zm11.5 0l3 3m0-3l-3 3"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>Muted</span>
              </>
            )}
          </button>

          <a
            href="#enquire"
            className="hidden rounded-full border border-[#1a1916]/20 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#1a1916] transition-colors duration-200 hover:border-[#1a1916] hover:bg-[#1a1916] hover:text-[#faf7f2] sm:inline-flex"
          >
            Enquire
          </a>
        </div>
      </div>
    </header>
  );
}
