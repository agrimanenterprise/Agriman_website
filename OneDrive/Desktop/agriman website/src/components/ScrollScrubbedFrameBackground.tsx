"use client";

import Image from "next/image";
import { useEffect, useState, type RefObject } from "react";

interface ScrollScrubbedFrameBackgroundProps {
  frameDirectory: string;
  frameCount: number;
  scrollTargetRef: RefObject<HTMLElement | null>;
  frameExtension?: "jpg" | "webp";
  topOffset?: number;
}

const PRELOAD_AHEAD = 4;

function getFrameSource(
  frameDirectory: string,
  frame: number,
  frameExtension: "jpg" | "webp"
) {
  return `${frameDirectory}/ezgif-frame-${String(frame).padStart(3, "0")}.${frameExtension}`;
}

export function ScrollScrubbedFrameBackground({
  frameDirectory,
  frameCount,
  scrollTargetRef,
  frameExtension = "webp",
  topOffset = 73,
}: ScrollScrubbedFrameBackgroundProps) {
  const [frame, setFrame] = useState(1);

  useEffect(() => {
    const target = scrollTargetRef.current;
    if (!target) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let active = true;
    let listeningToScroll = false;
    let currentFrame = 1;
    let direction = 1;
    let animationFrame: number | null = null;
    const decodedFrames = new Set<number>();
    const pendingFrames = new Map<number, Promise<void>>();

    const pruneDecodedFrames = () => {
      decodedFrames.forEach((loadedFrame) => {
        if (Math.abs(loadedFrame - currentFrame) > PRELOAD_AHEAD * 2) {
          decodedFrames.delete(loadedFrame);
        }
      });
    };

    const loadFrame = (frameToLoad: number, displayWhenReady: boolean) => {
      if (frameToLoad < 1 || frameToLoad > frameCount) return;
      if (decodedFrames.has(frameToLoad)) {
        if (displayWhenReady) setFrame(frameToLoad);
        return;
      }
      if (pendingFrames.has(frameToLoad)) return;

      const image = new window.Image();
      image.src = getFrameSource(frameDirectory, frameToLoad, frameExtension);
      const request = image.decode().then(
        () => {
          if (!active) return;
          decodedFrames.add(frameToLoad);
          pruneDecodedFrames();
          if (currentFrame === frameToLoad) setFrame(frameToLoad);
        },
        (error: unknown) => {
          console.error(
            `Unable to load animation frame ${frameToLoad} from ${frameDirectory}.`,
            error
          );
        }
      );

      pendingFrames.set(frameToLoad, request);
      void request.finally(() => pendingFrames.delete(frameToLoad));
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
          loadFrame(currentFrame, true);
          pruneDecodedFrames();
        } else if (decodedFrames.has(currentFrame)) {
          setFrame(currentFrame);
        } else {
          loadFrame(currentFrame, true);
        }

        for (let distance = 1; distance <= PRELOAD_AHEAD; distance += 1) {
          loadFrame(currentFrame + direction * distance, false);
        }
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
      window.addEventListener("resize", updateFrameFromScroll);
      updateFrameFromScroll();
    };

    const updateMotionPreference = (event: MediaQueryListEvent) => {
      if (event.matches) {
        stopListeningToScroll();
      } else {
        startListeningToScroll();
      }
    };

    mediaQuery.addEventListener("change", updateMotionPreference);
    if (mediaQuery.matches) {
      stopListeningToScroll();
    } else {
      startListeningToScroll();
    }

    return () => {
      active = false;
      stopListeningToScroll();
      mediaQuery.removeEventListener("change", updateMotionPreference);
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = null;
      }
    };
  }, [frameCount, frameDirectory, frameExtension, scrollTargetRef, topOffset]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <Image
        src={getFrameSource(frameDirectory, frame, frameExtension)}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
        priority
        unoptimized
      />
    </div>
  );
}
