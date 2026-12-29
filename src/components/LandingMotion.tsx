"use client";

import { useEffect, useRef } from "react";

interface LandingMotionProps {
  children: React.ReactNode;
}

/**
 * Restrained, progressive-enhancement motion wrapper for the landing page.
 * All content renders visible with zero JS and honours prefers-reduced-motion.
 */
export function LandingMotion({ children }: LandingMotionProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !containerRef.current) return;

    let cancelled = false;
    let revertAnimation: (() => void) | undefined;

    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([gsapModule, { ScrollTrigger }]) => {
        if (cancelled || !containerRef.current) return;

        const gsap = gsapModule.default;
        gsap.registerPlugin(ScrollTrigger);

        const context = gsap.context(() => {
          gsap.fromTo(
            "[data-hero-stagger]",
            { y: 20, opacity: 0.25 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              stagger: 0.08,
              ease: "power3.out",
              clearProps: "transform",
            }
          );

          gsap.to("[data-scroll-cue-arrow]", {
            y: 4,
            repeat: -1,
            yoyo: true,
            duration: 1.3,
            ease: "sine.inOut",
          });

          const cards = gsap.utils.toArray<HTMLElement>("[data-showcase-card]");
          cards.forEach((card) => {
            gsap.fromTo(
              card,
              { y: 30, opacity: 0.35 },
              {
                y: 0,
                opacity: 1,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: card,
                  start: "top 92%",
                  end: "top 62%",
                  scrub: 0.5,
                },
              }
            );
          });
        }, containerRef);

        revertAnimation = () => context.revert();
      }
    );

    return () => {
      cancelled = true;
      revertAnimation?.();
    };
  }, []);

  return <div ref={containerRef}>{children}</div>;
}
