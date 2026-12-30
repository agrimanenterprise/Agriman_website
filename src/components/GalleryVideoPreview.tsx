"use client";

import { memo, useEffect, useRef, useState } from "react";
import { Film, Play } from "lucide-react";

interface GalleryVideoPreviewProps {
  src: string;
  mimeType: string;
  title: string;
}

/**
 * Lazy video thumbnail that stays unloaded until near the viewport and
 * fetches only metadata/first frame instead of downloading every video at once.
 */
function GalleryVideoPreviewComponent({
  src,
  mimeType,
  title,
}: GalleryVideoPreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [aspectRatio, setAspectRatio] = useState<string>("4 / 3");

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    if (!("IntersectionObserver" in window)) {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.videoWidth > 0 && video.videoHeight > 0) {
      setAspectRatio(`${video.videoWidth} / ${video.videoHeight}`);
    }

    // Seek slightly past 0 so browsers paint a crisp preview frame
    if (video.currentTime === 0 && Number.isFinite(video.duration) && video.duration > 0.1) {
      try {
        video.currentTime = Math.min(0.1, video.duration / 4);
      } catch {
        // Ignore seek errors on browsers that restrict pre-play seeking
      }
    }
  };

  const previewSrc = `${src}#t=0.1`;

  return (
    <div
      ref={containerRef}
      style={!isReady ? { aspectRatio } : undefined}
      className="relative w-full overflow-hidden bg-charcoal"
    >
      {shouldLoad && !hasError ? (
        <video
          ref={videoRef}
          muted
          playsInline
          preload="metadata"
          aria-label={title}
          onLoadedMetadata={handleLoadedMetadata}
          onLoadedData={() => setIsReady(true)}
          onSeeked={() => setIsReady(true)}
          onError={() => setHasError(true)}
          className={`block h-auto w-full transition-all duration-700 ease-out group-hover:scale-[1.03] ${
            isReady ? "opacity-100" : "opacity-0"
          }`}
        >
          <source src={previewSrc} type={mimeType} />
        </video>
      ) : null}

      {!isReady && (
        <div
          className="honeycomb-surface absolute inset-0 flex items-center justify-center bg-gradient-to-br from-burgundy/55 via-charcoal to-charcoal text-ivory/65"
          aria-hidden="true"
        >
          <Film className="h-7 w-7 opacity-70" />
        </div>
      )}

      {/* Subtle play indicator */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center bg-charcoal/18 transition-colors duration-300 group-hover:bg-charcoal/32"
        aria-hidden="true"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/55 bg-charcoal/65 text-white shadow-[0_10px_28px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-ivory group-hover:bg-ivory group-hover:text-burgundy">
          <Play className="ml-0.5 h-5 w-5 fill-current" />
        </span>
      </div>

      {/* Subtle film chip */}
      <span
        className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-charcoal/65 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-white/90 backdrop-blur-sm"
        aria-hidden="true"
      >
        <Film className="h-3 w-3" />
        Film
      </span>
    </div>
  );
}

export const GalleryVideoPreview = memo(GalleryVideoPreviewComponent);
