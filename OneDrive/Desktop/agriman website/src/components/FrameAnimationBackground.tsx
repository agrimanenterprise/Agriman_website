"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

interface FrameAnimationBackgroundProps {
  frameDirectory: string;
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
  frameCount,
  frameExtension = "webp",
  blendWithBackground = false,
  frameRate = 24,
  loop = false,
}: FrameAnimationBackgroundProps) {
  const [frame, setFrame] = useState(frameCount);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let active = true;
    let stopped = false;
    let intervalId: number | null = null;
    let currentFrame = 0;
    const decodedFrames = new Map<number, HTMLImageElement>();
    const pendingFrames = new Map<number, Promise<void>>();

    const preload = (frameToLoad: number) => {
      if (decodedFrames.has(frameToLoad)) return Promise.resolve();
      const pending = pendingFrames.get(frameToLoad);
      if (pending) return pending;

      const image = new window.Image();
      image.src = getFrameSource(frameDirectory, frameToLoad, frameExtension);
      const request = image.decode().then(
        () => {
          if (active) decodedFrames.set(frameToLoad, image);
        },
        (error: unknown) => {
          stopped = true;
          if (intervalId !== null) window.clearInterval(intervalId);
          console.error(
            `Unable to load animation frame ${frameToLoad} from ${frameDirectory}.`,
            error
          );
        }
      );

      pendingFrames.set(frameToLoad, request);
      void request.finally(() => pendingFrames.delete(frameToLoad));
      return request;
    };

    const preloadAhead = () => {
      for (let distance = 1; distance <= BUFFER_SIZE; distance += 1) {
        const nextFrame = currentFrame + distance;
        if (!loop && nextFrame > frameCount) break;
        const frameToLoad = loop ? ((nextFrame - 1) % frameCount) + 1 : nextFrame;
        void preload(frameToLoad);
      }
    };

    const start = async () => {
      const initialFrames = Array.from(
        { length: Math.min(BUFFER_SIZE, frameCount) },
        (_, index) => preload(index + 1)
      );
      await Promise.all(initialFrames);
      if (!active || stopped) return;

      currentFrame = 1;
      decodedFrames.delete(currentFrame);
      setFrame(currentFrame);
      preloadAhead();

      intervalId = window.setInterval(() => {
        if (!active || stopped) return;

        const nextFrame =
          currentFrame === frameCount ? (loop ? 1 : null) : currentFrame + 1;
        if (nextFrame === null) {
          if (intervalId !== null) window.clearInterval(intervalId);
          return;
        }
        if (!decodedFrames.has(nextFrame)) return;

        currentFrame = nextFrame;
        decodedFrames.delete(currentFrame);
        setFrame(currentFrame);
        preloadAhead();
      }, 1000 / frameRate);
    };

    void start();

    return () => {
      active = false;
      if (intervalId !== null) window.clearInterval(intervalId);
    };
  }, [frameCount, frameDirectory, frameExtension, frameRate, loop]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <Image
        src={getFrameSource(frameDirectory, frame, frameExtension)}
        alt=""
        fill
        sizes="100vw"
        className={
          blendWithBackground
            ? "object-cover mix-blend-screen grayscale"
            : "object-cover"
        }
        priority
        unoptimized
      />
    </div>
  );
}
