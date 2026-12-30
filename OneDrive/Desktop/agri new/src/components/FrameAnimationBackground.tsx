"use client";

import { useEffect, useRef } from "react";

interface FrameAnimationBackgroundProps {
  frameDirectory: string;
  mobileFrameDirectory?: string;
  frameCount: number;
  frameExtension?: "jpg" | "webp";
  blendWithBackground?: boolean;
  frameRate?: number;
  loop?: boolean;
}

const BUFFER_SIZE = 8;

function getFrameSource(
  frameDirectory: string,
  frame: number,
  frameExtension: "jpg" | "webp"
) {
  return `${frameDirectory}/ezgif-frame-${String(frame).padStart(3, "0")}.${frameExtension}`;
}

export function FrameAnimationBackground({
  frameDirectory,
  mobileFrameDirectory,
  frameCount,
  frameExtension = "webp",
  blendWithBackground = false,
  frameRate = 24,
  loop = false,
}: FrameAnimationBackgroundProps) {
  const imageRef = useRef<HTMLImageElement>(null);
  const mobileSourceRef = useRef<HTMLSourceElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let active = true;
    let visible = true;
    let currentFrame = 1;
    let initialFrameIsVisible = true;
    let lastFrameAt = 0;
    let animationFrame: number | null = null;
    const decodedFrames = new Map<number, HTMLImageElement>();
    const pendingFrames = new Map<number, Promise<void>>();
    const pendingImages = new Map<number, HTMLImageElement>();
    const failedFrames = new Set<number>();
    const mobileMedia = window.matchMedia("(max-width: 767px)");
    let isMobile = mobileMedia.matches;

    const getSource = (frame: number) =>
      getFrameSource(
        isMobile && mobileFrameDirectory ? mobileFrameDirectory : frameDirectory,
        frame,
        frameExtension
      );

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

    const preload = (frame: number): Promise<void> => {
      if (frame < 1 || frame > frameCount || failedFrames.has(frame)) {
        return Promise.resolve();
      }
      if (decodedFrames.has(frame)) return Promise.resolve();
      const pending = pendingFrames.get(frame);
      if (pending) return pending;

      const visibleImage = imageRef.current;
      const source = getSource(frame);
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
      if (!usesVisibleImage) image.src = source;
      const request = image.decode().then(
        () => {
          if (!active || source !== getSource(frame)) return;
          decodedFrames.set(frame, image);
          if (currentFrame === frame) showFrame(frame);
        },
        (error: unknown) => {
          if (!active || source !== getSource(frame)) return;
          failedFrames.add(frame);
          console.error(
            `Unable to load animation frame ${frame} from ${frameDirectory}.`,
            error
          );
        }
      );

      pendingFrames.set(frame, request);
      if (!usesVisibleImage) pendingImages.set(frame, image);
      void request.then(() => {
        if (pendingFrames.get(frame) === request) {
          pendingFrames.delete(frame);
          pendingImages.delete(frame);
        }
      });
      return request;
    };

    const pruneDecodedFrames = () => {
      decodedFrames.forEach((_image, frame) => {
        if (frame < currentFrame - 1 || frame > currentFrame + BUFFER_SIZE) {
          decodedFrames.delete(frame);
        }
      });
    };

    const cancelPendingFrames = () => {
      pendingImages.forEach((image) => {
        image.src = "data:,";
      });
      pendingImages.clear();
      pendingFrames.clear();
    };

    const preloadAhead = () => {
      for (let distance = 1; distance <= BUFFER_SIZE; distance += 1) {
        const nextFrame = currentFrame + distance;
        if (!loop && nextFrame > frameCount) break;
        void preload(loop ? ((nextFrame - 1) % frameCount) + 1 : nextFrame);
      }
    };

    const scheduleAnimation = () => {
      if (!active || !visible || animationFrame !== null) return;
      animationFrame = window.requestAnimationFrame(advanceAnimation);
    };

    const advanceAnimation = (now: number) => {
      animationFrame = null;
      if (!active || !visible) return;

      if (!lastFrameAt) lastFrameAt = now;
      if (now - lastFrameAt >= 1000 / frameRate) {
        const nextFrame =
          currentFrame === frameCount ? (loop ? 1 : null) : currentFrame + 1;

        if (nextFrame === null) return;
        if (decodedFrames.has(nextFrame)) {
          currentFrame = nextFrame;
          lastFrameAt = now;
          showFrame(currentFrame);
          pruneDecodedFrames();
          preloadAhead();
        } else {
          lastFrameAt = now;
          void preload(nextFrame);
        }
      }

      scheduleAnimation();
    };

    const updateVisibility = () => {
      if (document.visibilityState === "visible" && visible) {
        scheduleAnimation();
      } else if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = null;
      }
    };

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateVisibility();
    });
    const container = imageRef.current?.parentElement;
    if (container) intersectionObserver.observe(container);

    const updateImageVariant = (event: MediaQueryListEvent) => {
      if (isMobile === event.matches) return;
      isMobile = event.matches;
      cancelPendingFrames();
      decodedFrames.clear();
      failedFrames.clear();
      showFrame(currentFrame);
      preloadAhead();
    };

    mobileMedia.addEventListener("change", updateImageVariant);
    document.addEventListener("visibilitychange", updateVisibility);

    void preload(1).then(() => {
      if (!active) return;
      showFrame(currentFrame);
      preloadAhead();
      scheduleAnimation();
    });

    return () => {
      active = false;
      intersectionObserver.disconnect();
      mobileMedia.removeEventListener("change", updateImageVariant);
      document.removeEventListener("visibilitychange", updateVisibility);
      if (animationFrame !== null) window.cancelAnimationFrame(animationFrame);
      cancelPendingFrames();
      decodedFrames.clear();
    };
  }, [
    frameCount,
    frameDirectory,
    frameExtension,
    frameRate,
    loop,
    mobileFrameDirectory,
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
        className={`absolute inset-0 h-full w-full object-cover${
          blendWithBackground ? " mix-blend-screen grayscale" : ""
        }`}
      />
    </picture>
  );
}
