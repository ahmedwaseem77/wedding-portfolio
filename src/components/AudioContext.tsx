"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

interface AudioContextValue {
  hasUserGesture: boolean;
  soundEnabled: boolean;
  canPlayHoverSound: boolean;
  activePreviewId: string | null;
  isTouchPrimary: boolean;
  registerPreview: (id: string, el: HTMLVideoElement | null) => void;
  setActivePreviewId: (id: string | null) => void;
  unlockSound: () => void;
  toggleSound: () => void;
  pauseAllPreviews: () => void;
}

const PortfolioAudioContext = createContext<AudioContextValue | null>(null);

const TOUCH_QUERY = "(hover: none), (pointer: coarse)";

function subscribeToTouchMedia(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia(TOUCH_QUERY);
  mq.addEventListener("change", onStoreChange);
  return () => mq.removeEventListener("change", onStoreChange);
}

function getTouchSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia(TOUCH_QUERY).matches;
}

function getTouchServerSnapshot(): boolean {
  return false;
}

export function PortfolioAudioProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [hasUserGesture, setHasUserGesture] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [activePreviewId, setActivePreviewId] = useState<string | null>(null);

  const isTouchPrimary = useSyncExternalStore(
    subscribeToTouchMedia,
    getTouchSnapshot,
    getTouchServerSnapshot
  );

  const previewElementsRef = useRef<Map<string, HTMLVideoElement>>(new Map());
  const audioCtxRef = useRef<AudioContext | null>(null);

  const unlockAudioEngine = useCallback(() => {
    setHasUserGesture(true);
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        if (!audioCtxRef.current) {
          audioCtxRef.current = new AudioCtx();
        }
        if (audioCtxRef.current.state === "suspended") {
          void audioCtxRef.current.resume();
        }
      }
    } catch {
      // Ignore environments without Web Audio API
    }
  }, []);

  useEffect(() => {
    const handleFirstGesture = () => {
      unlockAudioEngine();
    };

    window.addEventListener("pointerdown", handleFirstGesture, {
      once: true,
      passive: true,
    });
    window.addEventListener("keydown", handleFirstGesture, {
      once: true,
      passive: true,
    });

    return () => {
      window.removeEventListener("pointerdown", handleFirstGesture);
      window.removeEventListener("keydown", handleFirstGesture);
    };
  }, [unlockAudioEngine]);

  const registerPreview = useCallback(
    (id: string, el: HTMLVideoElement | null) => {
      if (el) {
        previewElementsRef.current.set(id, el);
      } else {
        previewElementsRef.current.delete(id);
      }
    },
    []
  );

  const pauseAllPreviews = useCallback(() => {
    previewElementsRef.current.forEach((video) => {
      if (!video.paused) {
        video.pause();
      }
    });
    setActivePreviewId(null);
  }, []);

  const unlockSound = useCallback(() => {
    unlockAudioEngine();
    setSoundEnabled(true);
    if (activePreviewId) {
      const activeVideo = previewElementsRef.current.get(activePreviewId);
      if (activeVideo && !activeVideo.paused) {
        activeVideo.muted = false;
        activeVideo.volume = 1;
      }
    }
  }, [activePreviewId, unlockAudioEngine]);

  const toggleSound = useCallback(() => {
    unlockAudioEngine();
    setSoundEnabled((prev) => {
      const next = !prev;
      if (activePreviewId) {
        const activeVideo = previewElementsRef.current.get(activePreviewId);
        if (activeVideo) {
          activeVideo.muted = !next;
          if (next) {
            activeVideo.volume = 1;
          }
        }
      }
      return next;
    });
  }, [activePreviewId, unlockAudioEngine]);

  useEffect(() => {
    if (!activePreviewId) return;
    const activeVideo = previewElementsRef.current.get(activePreviewId);
    if (activeVideo && !activeVideo.paused) {
      activeVideo.muted = !(hasUserGesture && soundEnabled);
    }
  }, [activePreviewId, hasUserGesture, soundEnabled]);

  const value = useMemo<AudioContextValue>(
    () => ({
      hasUserGesture,
      soundEnabled,
      canPlayHoverSound: hasUserGesture && soundEnabled,
      activePreviewId,
      isTouchPrimary,
      registerPreview,
      setActivePreviewId,
      unlockSound,
      toggleSound,
      pauseAllPreviews,
    }),
    [
      hasUserGesture,
      soundEnabled,
      activePreviewId,
      isTouchPrimary,
      registerPreview,
      unlockSound,
      toggleSound,
      pauseAllPreviews,
    ]
  );

  return (
    <PortfolioAudioContext.Provider value={value}>
      {children}
    </PortfolioAudioContext.Provider>
  );
}

export function usePortfolioAudio() {
  const ctx = useContext(PortfolioAudioContext);
  if (!ctx) {
    throw new Error(
      "usePortfolioAudio must be used within a PortfolioAudioProvider"
    );
  }
  return ctx;
}
