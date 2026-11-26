"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import type { WeddingFilm } from "@/data/films";

interface CinemaModalProps {
  film: WeddingFilm | null;
  films: WeddingFilm[];
  onClose: () => void;
  onSelectFilm: (film: WeddingFilm) => void;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

function CinemaPlayerContent({
  film,
  onClose,
  onPrev,
  onNext,
}: {
  film: WeddingFilm;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(film.durationSeconds);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        onPrev();
      } else if (e.key === "ArrowRight") {
        onNext();
      } else if (e.key === " ") {
        e.preventDefault();
        const video = videoRef.current;
        if (video) {
          if (video.paused) {
            void video.play();
          } else {
            video.pause();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, onNext, onPrev]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    video.volume = 1;
    void video.play().catch(() => {
      video.muted = true;
      void video.play().catch(() => {});
    });
  }, []);

  const togglePlayPause = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
    } else {
      video.pause();
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current;
    const value = Number(e.target.value);
    if (video) {
      video.currentTime = value;
      setCurrentTime(value);
    }
  };

  const handleFullscreen = () => {
    const video = videoRef.current;
    if (!video) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else if (video.requestFullscreen) {
      void video.requestFullscreen();
    }
  };

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="flex w-full max-w-5xl flex-col rounded-sm border border-[#c5a673]/30 bg-[#1a1916] p-3.5 text-[#faf7f2] shadow-2xl sm:p-6"
    >
      <div className="mb-3.5 flex items-start justify-between gap-4">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#c5a673]">
            {film.orderLabel} · {film.toneLabel}
          </p>
          <h2 className="mt-1 font-serif text-2xl font-normal tracking-wide text-[#faf7f2] sm:text-3xl">
            {film.couple}
          </h2>
          <p className="mt-0.5 text-xs font-light text-[#faf7f2]/70 sm:text-sm">
            {film.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close cinema player"
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#faf7f2]/20 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#faf7f2]/90 transition hover:border-[#c5a673] hover:text-[#c5a673]"
        >
          <span>Close</span>
          <span aria-hidden="true">✕</span>
        </button>
      </div>

      <div className="relative aspect-video w-full overflow-hidden border border-[#c5a673]/25 bg-black">
        <video
          ref={videoRef}
          src={film.fullSrc}
          poster={film.posterSrc}
          playsInline
          preload="auto"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onVolumeChange={(e) => setIsMuted(e.currentTarget.muted)}
          onLoadedMetadata={(e) =>
            setDuration(e.currentTarget.duration || film.durationSeconds)
          }
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onClick={togglePlayPause}
          className="h-full w-full cursor-pointer object-contain"
        />
      </div>

      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={togglePlayPause}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#c5a673]/50 bg-[#faf7f2]/10 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#faf7f2] transition hover:bg-[#c5a673] hover:text-[#1a1916]"
          >
            {isPlaying ? "Pause" : "Play"}
          </button>

          <button
            type="button"
            onClick={toggleMute}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#faf7f2]/20 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#faf7f2]/85 transition hover:border-[#c5a673]"
          >
            {isMuted ? "Unmute" : "Mute"}
          </button>

          <span className="text-xs tabular-nums text-[#faf7f2]/75">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>
        </div>

        <div className="order-3 w-full sm:order-2 sm:flex-1 sm:px-3">
          <input
            type="range"
            aria-label="Seek film timeline"
            min={0}
            max={duration}
            step={0.1}
            value={currentTime}
            onChange={handleSeek}
            className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#faf7f2]/20 accent-[#c5a673]"
          />
        </div>

        <div className="order-2 flex items-center gap-2 sm:order-3">
          <button
            type="button"
            onClick={onPrev}
            className="cursor-pointer rounded-full border border-[#faf7f2]/20 px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#faf7f2]/80 transition hover:border-[#c5a673] hover:text-[#faf7f2]"
          >
            ← Prev
          </button>
          <button
            type="button"
            onClick={onNext}
            className="cursor-pointer rounded-full border border-[#faf7f2]/20 px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#faf7f2]/80 transition hover:border-[#c5a673] hover:text-[#faf7f2]"
          >
            Next →
          </button>
          <button
            type="button"
            onClick={handleFullscreen}
            aria-label="Toggle fullscreen"
            className="cursor-pointer rounded-full border border-[#faf7f2]/20 px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#faf7f2]/80 transition hover:border-[#c5a673] hover:text-[#faf7f2]"
          >
            Fullscreen
          </button>
        </div>
      </div>
    </div>
  );
}

export function CinemaModal({
  film,
  films,
  onClose,
  onSelectFilm,
}: CinemaModalProps) {
  const currentIndex = film ? films.findIndex((item) => item.id === film.id) : -1;

  const goPrev = useCallback(() => {
    if (!film || currentIndex < 0) return;
    const prevIndex = (currentIndex - 1 + films.length) % films.length;
    onSelectFilm(films[prevIndex]);
  }, [currentIndex, film, films, onSelectFilm]);

  const goNext = useCallback(() => {
    if (!film || currentIndex < 0) return;
    const nextIndex = (currentIndex + 1) % films.length;
    onSelectFilm(films[nextIndex]);
  }, [currentIndex, film, films, onSelectFilm]);

  useEffect(() => {
    if (!film) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [film]);

  if (!film) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${film.couple} full wedding film`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141311]/95 p-3 backdrop-blur-md sm:p-6 lg:p-10"
    >
      <CinemaPlayerContent
        key={film.id}
        film={film}
        onClose={onClose}
        onPrev={goPrev}
        onNext={goNext}
      />
    </div>
  );
}
