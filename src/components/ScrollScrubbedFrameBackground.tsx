"use client";

import { useEffect, useRef, type RefObject } from "react";

interface ScrollScrubbedFrameBackgroundProps {
  frameDirectory: string;
  mobileFrameDirectory?: string;
  frameCount: number;
  scrollTargetRef: RefObject<HTMLElement | null>;
  frameExtension?: "jpg" | "webp";
  topOffset?: number;
}

const PRELOAD_AHEAD = 4;
const PRELOAD_BEHIND = 2;
const MAX_CONCURRENT_LOADS = 4;

interface PendingFrame {
  frame: number;
  source: string;
  image: HTMLImageElement;
  usesVisibleImage: boolean;
  loading: boolean;
  cancelled: boolean;
}

function getFrameSource(
  frameDirectory: string,
  frame: number,
  frameExtension: "jpg" | "webp"
) {
  return `${frameDirectory}/ezgif-frame-${String(frame).padStart(3, "0")}.${frameExtension}`;
}

export function ScrollScrubbedFrameBackground({
  frameDirectory,
  mobileFrameDirectory,
  frameCount,
  scrollTargetRef,
  frameExtension = "webp",
  topOffset = 73,
}: ScrollScrubbedFrameBackgroundProps) {
  const imageRef = useRef<HTMLImageElement>(null);
  const mobileSourceRef = useRef<HTMLSourceElement>(null);

  useEffect(() => {
    const target = scrollTargetRef.current;
    if (!target) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileMedia = window.matchMedia("(max-width: 767px)");
    let active = true;
    let listeningToScroll = false;
    let isMobile = mobileMedia.matches;
    let currentFrame = 1;
    let initialFrameIsVisible = true;
    let direction = 1;
    let animationFrame: number | null = null;
    let activeLoads = 0;
    const decodedFrames = new Map<string, PendingFrame>();
    const pendingFrames = new Map<string, PendingFrame>();
    const queuedFrames = new Set<string>();

    const getSource = (frame: number) =>
      getFrameSource(
        isMobile && mobileFrameDirectory ? mobileFrameDirectory : frameDirectory,
        frame,
        frameExtension
      );

    const getFrameKey = (frame: number, source = getSource(frame)) =>
      `${frame}:${source}`;

    const showFrame = (frame: number) => {
      const image = imageRef.current;
      if (!image) return;
      if (frame !== 1) initialFrameIsVisible = false;
      const desktopSource = getFrameSource(frameDirectory, frame, frameExtension);
      const mobileSource = mobileFrameDirectory
        ? getFrameSource(mobileFrameDirectory, frame, frameExtension)
        : desktopSource;

      if (mobileSourceRef.current && mobileSourceRef.current.srcset !== mobileSource) {
        mobileSourceRef.current.srcset = mobileSource;
      }
      if (image.getAttribute("src") !== desktopSource) image.src = desktopSource;
    };

    const pruneDecodedFrames = () => {
      decodedFrames.forEach((entry, key) => {
        const relativeFrame = (entry.frame - currentFrame) * direction;
        const isInPreloadWindow =
          relativeFrame === 0 ||
          (relativeFrame > 0 && relativeFrame <= PRELOAD_AHEAD) ||
          (relativeFrame < 0 && -relativeFrame <= PRELOAD_BEHIND);

        if (
          entry.source !== getSource(entry.frame) ||
          !isInPreloadWindow
        ) {
          decodedFrames.delete(key);
        }
      });
    };

    const pumpQueue = () => {
      if (!active) return;

      const queued = Array.from(queuedFrames).sort((left, right) => {
        const leftFrame = pendingFrames.get(left)?.frame ?? currentFrame;
        const rightFrame = pendingFrames.get(right)?.frame ?? currentFrame;
        const score = (frame: number) => {
          const ahead = (frame - currentFrame) * direction >= 0;
          return Math.abs(frame - currentFrame) - (ahead ? 0.25 : 0);
        };
        return score(leftFrame) - score(rightFrame);
      });

      while (activeLoads < MAX_CONCURRENT_LOADS && queued.length > 0) {
        const key = queued.shift();
        if (!key) break;
        queuedFrames.delete(key);

        const request = pendingFrames.get(key);
        if (!request) continue;
        activeLoads += 1;
        request.loading = true;
        if (!request.usesVisibleImage) request.image.src = request.source;

        void request.image.decode().then(
          () => {
            if (
              !active ||
              request.cancelled ||
              request.source !== getSource(request.frame)
            ) {
              return;
            }
            decodedFrames.set(key, request);
            pruneDecodedFrames();
            if (currentFrame === request.frame) showFrame(request.frame);
          },
          (error: unknown) => {
            if (active && !request.cancelled) {
              console.error(
                `Unable to load animation frame ${request.frame} from ${frameDirectory}.`,
                error
              );
            }
          }
        ).then(() => {
          activeLoads -= 1;
          if (pendingFrames.get(key) === request) pendingFrames.delete(key);
          pumpQueue();
        });
      }
    };

    const queueFrame = (frame: number) => {
      if (frame < 1 || frame > frameCount) return;
      const source = getSource(frame);
      const key = getFrameKey(frame, source);
      if (decodedFrames.has(key) || pendingFrames.has(key)) return;

      const visibleImage = imageRef.current;
      const sourceUrl = new URL(source, window.location.href).href;
      const usesVisibleImage = Boolean(
        visibleImage &&
        ((frame === currentFrame &&
          (visibleImage.currentSrc === sourceUrl ||
            visibleImage.src === sourceUrl ||
            (mobileSourceRef.current?.srcset &&
              new URL(mobileSourceRef.current.srcset, window.location.href).href ===
                sourceUrl))) ||
          (frame === 1 && initialFrameIsVisible))
      );
      const image =
        usesVisibleImage && visibleImage ? visibleImage : new window.Image();
      image.decoding = "async";
      pendingFrames.set(key, {
        frame,
        source,
        image,
        usesVisibleImage,
        loading: false,
        cancelled: false,
      });
      queuedFrames.add(key);
    };

    const queueNeighborhood = () => {
      pruneDecodedFrames();
      const desiredFrames = [currentFrame];

      for (let distance = 1; distance <= PRELOAD_AHEAD; distance += 1) {
        desiredFrames.push(currentFrame + direction * distance);
      }
      for (let distance = 1; distance <= PRELOAD_BEHIND; distance += 1) {
        desiredFrames.push(currentFrame - direction * distance);
      }

      const desiredKeys = new Set(
        desiredFrames
          .filter((frame) => frame >= 1 && frame <= frameCount)
          .map((frame) => getFrameKey(frame))
      );
      pendingFrames.forEach((request, key) => {
        if (desiredKeys.has(key)) return;
        queuedFrames.delete(key);
        pendingFrames.delete(key);
        if (request.loading) {
          request.cancelled = true;
          if (!request.usesVisibleImage) request.image.src = "data:,";
        }
      });

      for (const frame of desiredFrames) {
        queueFrame(frame);
      }
      pumpQueue();
    };

    const updateFrameFromScroll = () => {
      if (animationFrame !== null) return;

      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = null;
        if (!active) return;

        const bounds = target.getBoundingClientRect();
        const scrollDistance = Math.max(
          1,
          target.offsetHeight - window.innerHeight + topOffset
        );
        const progress = Math.min(
          1,
          Math.max(0, (topOffset - bounds.top) / scrollDistance)
        );
        const nextFrame = 1 + Math.round(progress * (frameCount - 1));

        if (nextFrame !== currentFrame) {
          direction = nextFrame > currentFrame ? 1 : -1;
          currentFrame = nextFrame;
          const source = getSource(currentFrame);
          const key = getFrameKey(currentFrame, source);
          if (decodedFrames.has(key)) showFrame(currentFrame);
        }

        queueNeighborhood();
      });
    };

    const stopListeningToScroll = () => {
      if (!listeningToScroll) return;
      window.removeEventListener("scroll", updateFrameFromScroll);
      window.removeEventListener("resize", updateFrameFromScroll);
      listeningToScroll = false;
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = null;
      }
    };

    const startListeningToScroll = () => {
      if (listeningToScroll) return;
      listeningToScroll = true;
      window.addEventListener("scroll", updateFrameFromScroll, { passive: true });
      window.addEventListener("resize", updateFrameFromScroll, { passive: true });
      updateFrameFromScroll();
    };

    const updateMotionPreference = (event: MediaQueryListEvent) => {
      if (event.matches) {
        stopListeningToScroll();
      } else {
        startListeningToScroll();
      }
    };

    const updateImageVariant = (event: MediaQueryListEvent) => {
      if (isMobile === event.matches) return;
      isMobile = event.matches;
      decodedFrames.clear();
      showFrame(currentFrame);
      queueNeighborhood();
    };

    mediaQuery.addEventListener("change", updateMotionPreference);
    mobileMedia.addEventListener("change", updateImageVariant);
    if (mediaQuery.matches) {
      stopListeningToScroll();
    } else {
      startListeningToScroll();
    }

    return () => {
      active = false;
      stopListeningToScroll();
      mediaQuery.removeEventListener("change", updateMotionPreference);
      mobileMedia.removeEventListener("change", updateImageVariant);
      decodedFrames.clear();
      pendingFrames.clear();
      queuedFrames.clear();
    };
  }, [
    frameCount,
    frameDirectory,
    frameExtension,
    mobileFrameDirectory,
    scrollTargetRef,
    topOffset,
  ]);

  const initialFrame = getFrameSource(frameDirectory, 1, frameExtension);
  const initialMobileFrame = mobileFrameDirectory
    ? getFrameSource(mobileFrameDirectory, 1, frameExtension)
    : initialFrame;

  return (
    <picture className="pointer-events-none absolute inset-0 block overflow-hidden">
      {mobileFrameDirectory && (
        <source
          ref={mobileSourceRef}
          media="(max-width: 767px)"
          srcSet={initialMobileFrame}
        />
      )}
      <img
        ref={imageRef}
        src={initialFrame}
        alt=""
        fetchPriority="high"
        decoding="async"
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
      />
    </picture>
  );
}
