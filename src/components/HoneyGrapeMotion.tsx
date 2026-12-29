"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { Product } from "@/data/products";
import { ScrollScrubbedFrameBackground } from "@/components/ScrollScrubbedFrameBackground";

interface HoneyGrapeContinuousStageProps {
  product: Product;
  fallbackIntro: ReactNode;
  children: ReactNode;
}

export function HoneyGrapeContinuousStage({
  product,
  fallbackIntro,
  children,
}: HoneyGrapeContinuousStageProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [motionEnabled, setMotionEnabled] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotionEnabled(!mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!motionEnabled || !rootRef.current) return;

    let cancelled = false;
    let revertAnimations: (() => void) | undefined;

    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([gsapModule, { ScrollTrigger }]) => {
        if (cancelled || !rootRef.current) return;

        const gsap = gsapModule.default;
        gsap.registerPlugin(ScrollTrigger);

        const context = gsap.context(() => {
          const introCopy = rootRef.current?.querySelector<HTMLElement>(
            "[data-story-intro-copy]"
          );
          if (introCopy) {
            gsap.fromTo(
              introCopy,
              { y: 34, opacity: 0.35 },
              {
                y: 0,
                opacity: 1,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: introCopy,
                  start: "top 88%",
                  end: "top 52%",
                  scrub: 0.5,
                },
              }
            );
          }

          const revealCards = gsap.utils.toArray<HTMLElement>("[data-story-reveal]");
          revealCards.forEach((card, index) => {
            gsap.fromTo(
              card,
              { y: 42, opacity: 0.2, scale: 0.97 },
              {
                y: 0,
                opacity: 1,
                scale: 1,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: card,
                  start: "top 88%",
                  end: "top 55%",
                  scrub: 0.55,
                  invalidateOnRefresh: true,
                },
                delay: index * 0.04,
              }
            );
          });

          const storySection =
            rootRef.current?.querySelector<HTMLElement>('[data-story-chapter="story"]');
          const storyWash = rootRef.current?.querySelector<HTMLElement>("[data-story-wash]");
          if (storySection && storyWash) {
            gsap.fromTo(
              storyWash,
              { opacity: 0 },
              {
                opacity: 0.45,
                ease: "none",
                scrollTrigger: {
                  trigger: storySection,
                  start: "top 70%",
                  end: "bottom 40%",
                  scrub: 0.8,
                },
              }
            );
          }

          const editorialRows = gsap.utils.toArray<HTMLElement>("[data-story-editorial-row]");
          editorialRows.forEach((row, index) => {
            const media = row.querySelector<HTMLElement>("[data-story-editorial-media]");
            const copy = row.querySelector<HTMLElement>("[data-story-editorial-copy]");

            if (media) {
              gsap.fromTo(
                media,
                { y: 34, opacity: 0.35, scale: 0.97 },
                {
                  y: -12,
                  opacity: 1,
                  scale: 1,
                  ease: "none",
                  scrollTrigger: {
                    trigger: row,
                    start: "top 92%",
                    end: "bottom 20%",
                    scrub: 0.6,
                  },
                }
              );
            }

            if (copy) {
              gsap.fromTo(
                copy,
                { x: index % 2 === 0 ? -28 : 28, y: 22, opacity: 0.2 },
                {
                  x: 0,
                  y: 0,
                  opacity: 1,
                  ease: "power2.out",
                  scrollTrigger: {
                    trigger: row,
                    start: "top 85%",
                    end: "top 50%",
                    scrub: 0.5,
                  },
                }
              );
            }
          });

          const finalFrame =
            rootRef.current?.querySelector<HTMLElement>("[data-story-final-frame]");
          if (finalFrame) {
            gsap.fromTo(
              finalFrame,
              { y: 38, scale: 0.95, opacity: 0.4 },
              {
                y: 0,
                scale: 1,
                opacity: 1,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: finalFrame,
                  start: "top 92%",
                  end: "top 48%",
                  scrub: 0.6,
                },
              }
            );
          }
        }, rootRef);

        revertAnimations = () => context.revert();
      }
    );

    return () => {
      cancelled = true;
      revertAnimations?.();
    };
  }, [motionEnabled]);

  return (
    <div
      ref={rootRef}
      data-story-scroll-track
      role="region"
      aria-label={`${product.name} animated product story`}
      className="relative w-full overflow-clip bg-charcoal"
    >
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="sticky top-[73px] h-[calc(100svh-73px)] w-full overflow-hidden bg-charcoal">
          <ScrollScrubbedFrameBackground
            frameDirectory="/images/honey-grape-scroll-animation-v2/desktop"
            mobileFrameDirectory="/images/honey-grape-scroll-animation-v2/mobile"
            frameCount={210}
            frameExtension="webp"
            scrollTargetRef={rootRef}
            topOffset={73}
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-charcoal/15 via-charcoal/20 to-charcoal/55"
            aria-hidden="true"
          />
        </div>
      </div>

      <div className="relative z-10 w-full">
        {fallbackIntro}
        {children}
      </div>
    </div>
  );
}
