"use client";

import Image from "next/image";
import React, { useCallback, useEffect, useRef, useState } from "react";
import type { WeddingFilm } from "@/data/films";
import { usePortfolioAudio } from "./AudioContext";

interface FilmCardProps {
  film: WeddingFilm;
  index: number;
  onOpenCinema: (film: WeddingFilm) => void;
}

export function FilmCard({ film, index, onOpenCinema }: FilmCardProps) {
  const {
    hasUserGesture,
    soundEnabled,
    canPlayHoverSound,
    activePreviewId,
    isTouchPrimary,
    registerPreview,
    setActivePreviewId,
    unlockSound,
  } = usePortfolioAudio();

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isHoveredRef = useRef(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [needsElementUnlock, setNeedsElementUnlock] = useState(false);

  const setRefs = useCallback(
    (node: HTMLVideoElement | null) => {
      videoRef.current = node;
      registerPreview(film.id, node);
    },
    [film.id, registerPreview]
  );

  // Stop this card cleanly if another card becomes active (prevents overlapping audio)
  useEffect(() => {
    if (activePreviewId !== film.id && isPlaying) {
      const video = videoRef.current;
      if (video && !video.paused) {
        video.pause();
      }
    }
  }, [activePreviewId, film.id, isPlaying]);

  const startHoverPreview = useCallback(async () => {
    const video = videoRef.current;
    if (!video || !isHoveredRef.current) return;

    setActivePreviewId(film.id);
    setNeedsElementUnlock(false);

    if (video.currentTime > 11.4 || video.ended) {
      video.currentTime = 0;
    }

    const shouldUnmute = hasUserGesture && soundEnabled;
    video.muted = !shouldUnmute;
    video.volume = 1;

    try {
      await video.play();
      if (!isHoveredRef.current) {
        video.pause();
        video.currentTime = 0;
        setIsPlaying(false);
        return;
      }
      setIsPlaying(true);
    } catch {
      // Browser blocked unmuted autoplay before direct interaction;
      // fall back to muted playback so video starts in <1s with zero stall.
      if (!isHoveredRef.current) return;
      try {
        video.muted = true;
        await video.play();
        if (!isHoveredRef.current) {
          video.pause();
          video.currentTime = 0;
          setIsPlaying(false);
          return;
        }
        setIsPlaying(true);
        if (shouldUnmute) {
          setNeedsElementUnlock(true);
        }
      } catch {
        setIsPlaying(false);
      }
    }
  }, [film.id, hasUserGesture, setActivePreviewId, soundEnabled]);

  const stopHoverPreview = useCallback(() => {
    const video = videoRef.current;
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
    setIsPlaying(false);
    setProgress(0);
    setNeedsElementUnlock(false);
    if (activePreviewId === film.id) {
      setActivePreviewId(null);
    }
  }, [activePreviewId, film.id, setActivePreviewId]);

  const handlePointerEnter = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch" || isTouchPrimary) return;
    isHoveredRef.current = true;
    setIsHovered(true);
    void startHoverPreview();
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch" || isTouchPrimary) return;
    isHoveredRef.current = false;
    setIsHovered(false);
    stopHoverPreview();
  };

  const handleUnmuteClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    unlockSound();
    setNeedsElementUnlock(false);
    const video = videoRef.current;
    if (video) {
      video.muted = false;
      video.volume = 1;
      if (video.paused) {
        void video.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    }
  };

  const handleCardOpen = () => {
    isHoveredRef.current = false;
    unlockSound();
    stopHoverPreview();
    setIsHovered(false);
    onOpenCinema(film);
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    setProgress(Math.min(100, (video.currentTime / video.duration) * 100));
  };

  const isPlayingWithSound =
    isPlaying && canPlayHoverSound && !needsElementUnlock;

  return (
    <article
      data-testid={`film-card-${film.id}`}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      className="group relative flex flex-col rounded-sm border border-[#1a1916]/12 bg-[#f3ede3]/75 p-3 transition-all duration-500 hover:border-[#9e7f4f]/60 hover:bg-[#f3ede3] hover:shadow-[0_28px_56px_-26px_rgba(26,25,22,0.22)] sm:p-4"
    >
      <div
        role="button"
        tabIndex={0}
        onClick={handleCardOpen}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleCardOpen();
          }
        }}
        aria-label={`Watch wedding film of ${film.couple} (${film.durationLabel})`}
        className="relative aspect-video w-full cursor-pointer overflow-hidden border border-[#9e7f4f]/25 bg-[#1a1916] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9e7f4f]"
      >
        <video
          ref={setRefs}
          src={film.previewSrc}
          poster={film.posterSrc}
          loop
          playsInline
          preload={isTouchPrimary ? "metadata" : "auto"}
          onTimeUpdate={handleTimeUpdate}
          onPause={() => setIsPlaying(false)}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        />

        <Image
          src={film.posterSrc}
          alt={`${film.couple} wedding film still`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          priority={index < 2}
          className={`pointer-events-none object-cover transition-opacity duration-300 ${
            isPlaying ? "opacity-0" : "opacity-100"
          }`}
        />

        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141311]/70 via-transparent to-[#141311]/25 opacity-80 transition-opacity duration-300 group-hover:opacity-65"
          aria-hidden="true"
        />

        {/* Top Bar Inside Video Frame */}
        <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
          <span className="rounded-full border border-[#faf7f2]/25 bg-[#1a1916]/65 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#faf7f2] backdrop-blur-sm">
            {film.orderLabel}
          </span>

          {isPlayingWithSound ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#c5a673]/55 bg-[#1a1916]/80 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#faf7f2] backdrop-blur-sm">
              <span className="flex h-2.5 items-end gap-[2px]" aria-hidden="true">
                <span className="animate-eq-1 h-full w-[2px] rounded-full bg-[#c5a673]" />
                <span className="animate-eq-2 h-full w-[2px] rounded-full bg-[#c5a673]" />
                <span className="animate-eq-3 h-full w-[2px] rounded-full bg-[#c5a673]" />
              </span>
              <span>Sound On</span>
            </span>
          ) : isPlaying ? (
            <button
              type="button"
              onClick={handleUnmuteClick}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#c5a673]/75 bg-[#faf7f2]/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1a1916] shadow-sm transition hover:bg-[#ffffff]"
            >
              <span>Muted · Click for Sound</span>
            </button>
          ) : (
            <span className="rounded-full border border-[#faf7f2]/25 bg-[#1a1916]/65 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#faf7f2]/95 backdrop-blur-sm">
              {isTouchPrimary ? `Tap · ${film.durationLabel}` : `Hover · ${film.durationLabel}`}
            </span>
          )}
        </div>

        {/* Center Play Medallion */}
        <div
          className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-all duration-300 ${
            isPlaying || isHovered ? "scale-95 opacity-0" : "opacity-100"
          }`}
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#faf7f2]/55 bg-[#1a1916]/55 text-[#faf7f2] backdrop-blur-sm transition-transform duration-300 group-hover:scale-105 sm:h-14 sm:w-14">
            <svg
              viewBox="0 0 20 20"
              fill="currentColor"
              className="ml-0.5 h-5 w-5"
              aria-hidden="true"
            >
              <path d="M6.3 4.4a1 1 0 011.5-.86l8.2 5.1a1 1 0 010 1.72l-8.2 5.1a1 1 0 01-1.5-.86V4.4z" />
            </svg>
          </span>
        </div>

        {/* Bottom Tone + Watch Full Film Pill */}
        <div className="pointer-events-none absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2 text-[10px] font-medium uppercase tracking-[0.18em] text-[#faf7f2]/90">
          <span>{film.toneLabel}</span>
          <span className="text-[#c5a673]">
            {isPlaying ? "Click for Full 1080p Film" : `Full Film ${film.durationLabel}`}
          </span>
        </div>

        {/* Fine Champagne Gold Preview Progress Bar */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] bg-[#faf7f2]/15"
          aria-hidden="true"
        >
          <div
            className="h-full bg-[#c5a673] transition-[width] duration-100 ease-linear"
            style={{ width: `${isPlaying ? progress : 0}%` }}
          />
        </div>
      </div>

      {/* Editorial Caption Plate */}
      <div className="mt-3.5 flex items-end justify-between gap-4 px-1 pb-0.5">
        <div>
          <h3 className="font-serif text-2xl font-medium tracking-tight text-[#1a1916] sm:text-[1.75rem]">
            {film.couple}
          </h3>
          <p className="mt-0.5 text-xs font-light text-[#5d584f] sm:text-sm">
            {film.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={handleCardOpen}
          className="shrink-0 cursor-pointer border-b border-[#9e7f4f]/45 pb-0.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#8e6f41] transition-colors hover:border-[#1a1916] hover:text-[#1a1916]"
        >
          Watch Film
        </button>
      </div>
    </article>
  );
}
