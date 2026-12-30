"use client";

import { useEffect, useRef } from "react";

interface BackgroundVideoProps {
  src: string;
  poster?: string;
  loop?: boolean;
  blendWithBackground?: boolean;
}

export function BackgroundVideo({
  src,
  poster,
  loop = false,
  blendWithBackground = false,
}: BackgroundVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let isVisible = true;

    const syncPlayback = () => {
      const shouldPlay =
        !reducedMotionQuery.matches &&
        isVisible &&
        document.visibilityState === "visible" &&
        (loop || !video.ended);

      if (shouldPlay) {
        void video.play().catch((error: unknown) => {
          if (error instanceof DOMException && error.name === "AbortError") {
            return;
          }
          console.error(`Unable to play background video ${src}.`, error);
        });
      } else {
        video.pause();
      }
    };

    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver(([entry]) => {
            isVisible = entry.isIntersecting;
            syncPlayback();
          })
        : null;

    observer?.observe(video);
    reducedMotionQuery.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    syncPlayback();

    return () => {
      observer?.disconnect();
      reducedMotionQuery.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
    };
  }, [loop, src]);

  return (
    <video
      key={src}
      ref={videoRef}
      src={src}
      poster={poster}
      autoPlay
      loop={loop}
      muted
      playsInline
      preload="auto"
      disablePictureInPicture
      aria-hidden="true"
      tabIndex={-1}
      className={`pointer-events-none absolute inset-0 h-full w-full object-cover${
        blendWithBackground ? " mix-blend-screen grayscale" : ""
      }`}
    />
  );
}
