"use client";

import { useState } from "react";
import { WEDDING_FILMS, type WeddingFilm } from "@/data/films";
import { PortfolioAudioProvider, usePortfolioAudio } from "./AudioContext";
import { CinemaModal } from "./CinemaModal";
import { FilmCard } from "./FilmCard";
import { FooterEnquire } from "./FooterEnquire";
import { Header } from "./Header";
import { HeroShowcase } from "./HeroShowcase";

function PortfolioContent() {
  const [selectedFilm, setSelectedFilm] = useState<WeddingFilm | null>(null);
  const { pauseAllPreviews, isTouchPrimary, canPlayHoverSound, unlockSound } =
    usePortfolioAudio();

  const handleOpenCinema = (film: WeddingFilm) => {
    pauseAllPreviews();
    setSelectedFilm(film);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <HeroShowcase />

        <section
          id="films"
          aria-labelledby="featured-films-heading"
          className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-12"
        >
          <div className="flex flex-col justify-between gap-6 border-b border-[#1a1916]/10 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#9e7f4f]">
                Selected Commissions · 01 — 04
              </p>
              <h2
                id="featured-films-heading"
                className="mt-2 font-serif text-3xl font-light tracking-tight text-[#1a1916] sm:text-5xl"
              >
                Featured Wedding{" "}
                <span className="italic text-[#8e6f41]">Films</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <p className="max-w-md text-xs font-light leading-relaxed text-[#5d584f] sm:text-sm">
                {isTouchPrimary
                  ? "Tap any couple's film below to experience the full feature with sound."
                  : "Move your cursor over any film to play an instant highlight with sound. Click any card to watch the full 1080p film."}
              </p>

              {!isTouchPrimary && !canPlayHoverSound && (
                <button
                  type="button"
                  onClick={unlockSound}
                  className="cursor-pointer rounded-full border border-[#9e7f4f]/55 bg-[#f3ede3] px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#1a1916] transition hover:bg-[#ebe2d3]"
                >
                  Enable Sound
                </button>
              )}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:gap-10">
            {WEDDING_FILMS.map((film, index) => (
              <FilmCard
                key={film.id}
                film={film}
                index={index}
                onOpenCinema={handleOpenCinema}
              />
            ))}
          </div>
        </section>
      </main>

      <FooterEnquire />

      <CinemaModal
        film={selectedFilm}
        films={WEDDING_FILMS}
        onClose={() => setSelectedFilm(null)}
        onSelectFilm={setSelectedFilm}
      />
    </div>
  );
}

export function PortfolioClient() {
  return (
    <PortfolioAudioProvider>
      <PortfolioContent />
    </PortfolioAudioProvider>
  );
}
