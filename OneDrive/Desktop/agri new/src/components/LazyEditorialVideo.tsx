"use client";

import { useEffect, useRef, useState } from "react";

interface LazyEditorialVideoProps {
  src: string;
  poster: string;
  alt: string;
  className?: string;
}

export function LazyEditorialVideo({
  src,
  poster,
  alt,
  className,
}: LazyEditorialVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (!("IntersectionObserver" in window)) {
      setShouldLoad(true);
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
        if (entry.isIntersecting) setShouldLoad(true);
      },
      { rootMargin: "250px 0px" }
    );
    observer.observe(video);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoad) return;

    if (isVisible) {
      void video.play().catch((error: unknown) => {
        console.error(`Unable to play editorial video ${src}.`, error);
      });
    } else {
      video.pause();
    }
  }, [isVisible, shouldLoad, src]);

  return (
    <video
      ref={videoRef}
      loop
      muted
      playsInline
      preload={shouldLoad ? "metadata" : "none"}
      poster={shouldLoad ? poster : undefined}
      aria-label={alt}
      className={className}
    >
      {shouldLoad && <source src={src} type="video/mp4" />}
    </video>
  );
}
