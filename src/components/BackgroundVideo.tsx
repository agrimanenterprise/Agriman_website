"use client";

import { useEffect, useRef } from "react";

interface BackgroundVideoProps {
  src: string;
  poster?: string;
  loop?: boolean;
  blendWithBackground?: boolean;
  className?: string;
}

export function BackgroundVideo({
  src,
  poster,
  loop = false,
  blendWithBackground = false,
  className,
}: BackgroundVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Ensure muted state is set on the DOM element for reliable autoplay.
    video.defaultMuted = true;
    video.muted = true;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    let isIntersecting = true;

    const syncPlayback = () => {
      if (
        reducedMotionQuery.matches ||
        document.visibilityState !== "visible" ||
        !isIntersecting
      ) {
        video.pause();
        return;
      }

      if (loop || !video.ended) {
        void video.play().catch(() => {
          // Autoplay can be blocked by browser policy or power-saving mode.
        });
      }
    };

    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver(([entry]) => {
            isIntersecting = entry.isIntersecting;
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

  const baseClassName = `pointer-events-none absolute inset-0 h-full w-full object-cover${
    blendWithBackground ? " mix-blend-screen grayscale" : ""
  }`;

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      autoPlay
      muted
      loop={loop}
      playsInline
      preload="auto"
      disableRemotePlayback
      aria-hidden="true"
      tabIndex={-1}
      className={className ? `${baseClassName} ${className}` : baseClassName}
    />
  );
}
