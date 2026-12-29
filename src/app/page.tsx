import { ArrowDown } from "lucide-react";
import { siteConfig } from "@/data/site";
import { ProductCarousel } from "@/components/ProductCarousel";
import { LandingMotion } from "@/components/LandingMotion";
import { FrameAnimationBackground } from "@/components/FrameAnimationBackground";

export default function HomePage() {
  return (
    <LandingMotion>
      {/* Hero section */}
      <section
        aria-labelledby="hero-heading"
        className="relative isolate flex min-h-[calc(100svh-73px)] flex-col justify-between overflow-hidden bg-charcoal px-6 py-12 lg:px-10 lg:py-16"
      >
        <FrameAnimationBackground
          frameDirectory="/images/home-frame-animation-v2/desktop"
          mobileFrameDirectory="/images/home-frame-animation-v2/mobile"
          frameCount={120}
          frameExtension="webp"
          blendWithBackground
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/35 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/75 via-charcoal/20 to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-end gap-14 pt-40 pb-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div
              data-hero-stagger
              className="inline-flex items-center gap-3 rounded-full border border-white/30 bg-charcoal/65 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-white/90 shadow-xs backdrop-blur-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-honey-gold" aria-hidden="true" />
              <span>{siteConfig.brandName}</span>
            </div>

            <h1
              id="hero-heading"
              data-hero-stagger
              className="mt-6 max-w-4xl font-display text-4xl leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-[5rem]"
            >
              Let&apos;s Honey Up
            </h1>

            <div data-hero-stagger className="mt-7 h-px w-20 bg-honey-gold" aria-hidden="true" />

            <p
              data-hero-stagger
              className="mt-6 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg"
            >
              {siteConfig.shortIntro}
            </p>

            <div data-hero-stagger className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#products"
                className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-charcoal/60 px-7 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-300 hover:border-honey-gold hover:bg-charcoal"
              >
                View Collection
              </a>
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="relative z-10 mx-auto mt-8 flex w-full max-w-7xl items-center justify-start border-t border-white/30 pt-6">
          <a
            href="#products"
            className="group inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/85 transition-colors hover:text-honey-gold"
          >
            <span>Scroll to explore</span>
            <ArrowDown
              data-scroll-cue-arrow
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </section>

      {/* Product showcase section */}
      <section
        id="products"
        aria-labelledby="products-heading"
        className="relative scroll-mt-[76px] border-t border-charcoal/10 bg-ivory px-6 py-24 lg:px-10 lg:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 border-b border-charcoal/10 pb-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-grape-red" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-[0.26em] text-grape-red">
                  Product Showcase
                </p>
              </div>
              <h2
                id="products-heading"
                className="mt-4 font-display text-4xl tracking-tight text-charcoal sm:text-5xl lg:text-6xl"
              >
                The Collection
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-charcoal/70 sm:text-base">
              Select a bottle to enter its dedicated scroll story. New releases
              added to the catalog configuration appear automatically here.
            </p>
          </div>

          <ProductCarousel />
        </div>
      </section>
    </LandingMotion>
  );
}
