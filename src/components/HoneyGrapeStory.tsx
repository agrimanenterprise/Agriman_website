import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowRight, Droplets, Sparkles } from "lucide-react";
import type { Product } from "@/data/products";
import { HoneyGrapeContinuousStage } from "@/components/HoneyGrapeMotion";

interface HoneyGrapeStoryProps {
  product: Product;
}

/**
 * Editorial 5-chapter layout for the Honey Grape 300ml product page.
 * All original imagery preserves the bottle, cap, label, proportions, and liquid colour.
 *
 * HoneyGrapeContinuousStage keeps the supplied frame sequence behind all six
 * chapters and scrubs it with scroll, while retaining readable reduced-motion content.
 */
export function HoneyGrapeStory({ product }: HoneyGrapeStoryProps) {
  const fallbackIntro = (
    <>
      <section
        id="chapter-intro"
        data-story-chapter="intro"
        aria-labelledby="product-title"
        className="relative isolate flex min-h-[calc(100svh-73px)] flex-col justify-end overflow-hidden bg-transparent px-6 py-12 text-ivory lg:px-10 lg:py-16"
      >
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/25 to-charcoal/10"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-end gap-12 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-7" data-story-intro-copy>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-grape-red" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-honey-gold">
                Chapter 01 · Introduction
              </p>
            </div>

            <h1
              id="product-title"
              data-story-title
              className="mt-5 font-display text-5xl leading-[1.0] tracking-tight text-ivory sm:text-7xl lg:text-[5rem]"
            >
              {product.name}
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-honey-gold/45 bg-charcoal/35 px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-honey-gold backdrop-blur-sm">
                {product.volume}
              </span>
              <span className="text-xs uppercase tracking-[0.2em] text-ivory/80">
                Faceted Hexagonal PET
              </span>
            </div>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-ivory/90 sm:text-lg">
              {product.storyIntro}
            </p>

            <a
              href="#chapter-ingredients"
              className="group mt-10 inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-ivory/80 transition-colors hover:text-honey-gold"
            >
              Scroll the story
              <ArrowDown
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </section>

      {/* Chapter 2: Ingredients on a tonal grayscale gradient */}
      <section
        id="chapter-ingredients"
        data-story-chapter="ingredients"
        aria-labelledby="ingredients-heading"
        className="relative overflow-hidden bg-gradient-to-b from-charcoal/65 via-grape-red/55 to-burgundy/65 px-6 py-28 text-ivory lg:px-10 lg:py-36"
      >
        <div
          className="honeycomb-surface pointer-events-none absolute inset-0 opacity-45"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-3">
              <span className="h-px w-8 bg-honey-gold" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-honey-gold">
                Chapter 02 · Ingredients
              </p>
              <span className="h-px w-8 bg-honey-gold" aria-hidden="true" />
            </div>

            <h2
              id="ingredients-heading"
              className="mt-5 font-display text-4xl tracking-tight text-ivory sm:text-5xl lg:text-6xl"
            >
              Honey &amp; Grapes
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ivory/82 sm:text-lg">
              Ingredients: Grapes, purified water, honey, sucralose, cardamom,
              preservatives.
            </p>
          </div>

          <div className="mt-16 grid items-center gap-10 lg:grid-cols-12">
            <div data-story-reveal className="overflow-hidden rounded-2xl border border-ivory/15 bg-charcoal/65 shadow-[0_24px_60px_rgba(0,0,0,0.35)] backdrop-blur-sm lg:col-span-5">
              <div className="relative aspect-[365/440] w-full overflow-hidden bg-burgundy">
                <Image
                  src={product.grapesImage}
                  alt={product.grapesImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="p-7">
                <div className="inline-flex items-center gap-2 text-honey-gold">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em]">
                    Grape Element
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl text-ivory">
                  Deep Burgundy Grapes
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/75">
                  Grape: Every grape is a little bottle of sunshine that was
                  too juicy to keep to itself.
                </p>
              </div>
            </div>

            <div className="hidden flex-col items-center justify-center gap-4 lg:col-span-2 lg:flex">
              <span className="h-24 w-px bg-gradient-to-b from-transparent via-honey-gold/60 to-transparent" />
              <span className="font-display text-2xl italic text-honey-gold">&amp;</span>
              <span className="h-24 w-px bg-gradient-to-b from-transparent via-honey-gold/60 to-transparent" />
            </div>

            <div data-story-reveal className="overflow-hidden rounded-2xl border border-honey-gold/25 bg-charcoal/65 shadow-[0_24px_60px_rgba(0,0,0,0.35)] backdrop-blur-sm lg:col-span-5">
              <div className="relative aspect-[365/360] w-full overflow-hidden bg-burgundy">
                <Image
                  src={product.honeyImage}
                  alt={product.honeyImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="p-7">
                <div className="inline-flex items-center gap-2 text-honey-gold">
                  <Droplets className="h-4 w-4" aria-hidden="true" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em]">
                    Honey Element
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl text-ivory">
                  Golden Honey Ribbon
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/75">
                  Honey: Thousands of tiny chefs spent their whole lives
                  perfecting this sweetness, and all you have to do is sip.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 3: Product reveal */}
      <section
        id="chapter-reveal"
        data-story-chapter="reveal"
        aria-labelledby="reveal-heading"
        className="relative overflow-hidden bg-burgundy/60 px-6 py-28 text-ivory lg:px-10 lg:py-36"
      >
        <div
          className="honey-glow pointer-events-none absolute left-1/2 top-1/2 h-[680px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-5xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-honey-gold">
            Chapter 03 · Product Reveal
          </p>
          <h2
            id="reveal-heading"
            className="mt-4 font-display text-5xl tracking-tight text-ivory sm:text-6xl lg:text-7xl"
          >
            {product.name}
          </h2>
          <p className="mt-4 inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.3em] text-honey-gold">
            <span className="h-px w-6 bg-honey-gold/70" aria-hidden="true" />
            {product.volume}
            <span className="h-px w-6 bg-honey-gold/70" aria-hidden="true" />
          </p>

          <div data-story-reveal className="relative mx-auto mt-14 max-w-lg rounded-[2rem] border border-honey-gold/45 bg-charcoal/45 p-3 shadow-[0_32px_90px_rgba(0,0,0,0.45)]">
            <div className="relative aspect-[540/560] w-full overflow-hidden rounded-[1.5rem] bg-burgundy">
              <Image
                src={product.productRevealImage}
                alt={product.productRevealImageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 512px"
                className="object-cover"
              />
            </div>
          </div>

          <p className="mx-auto mt-10 max-w-lg text-sm leading-relaxed text-ivory/75">
            Transparent hexagonal PET, deep burgundy liquid, ribbed black screw
            cap, and a black-and-gold honeycomb label.
          </p>
        </div>
      </section>
    </>
  );

  return (
    <article data-story-root={product.slug} className="w-full overflow-x-clip">
      {/* Slim editorial return bar */}
      <div className="border-b border-charcoal/10 bg-ivory px-6 py-3.5 lg:px-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 rounded-sm text-sm font-medium text-charcoal/80 transition-colors hover:text-burgundy"
          >
            <ArrowLeft
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            Back to Home
          </Link>
          <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-charcoal/55">
            {product.name} · {product.volume}
          </span>
        </div>
      </div>

      <HoneyGrapeContinuousStage product={product} fallbackIntro={fallbackIntro}>
        {/* Chapter 4: Story (editorial imagery with GPU-composited slow background wash) */}
        <section
          id="chapter-story"
          data-story-chapter="story"
          aria-labelledby="story-heading"
          className="relative scroll-mt-[76px] overflow-hidden bg-charcoal/55 px-6 py-24 text-ivory lg:px-10 lg:py-32"
        >
          <div
            data-story-wash
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-charcoal via-burgundy/80 to-charcoal opacity-0"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-honey-gold" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-[0.26em] text-honey-gold">
                  Chapter 04 · Story
                </p>
              </div>
              <h2
                id="story-heading"
                className="mt-4 font-display text-4xl tracking-tight text-ivory sm:text-5xl lg:text-6xl"
              >
                Behind the Bottle
              </h2>
            </div>

            <div className="mt-16 space-y-24">
              {product.storyChapters.map((chapter, index) => (
                <div
                  key={chapter.id}
                  data-story-editorial-row
                  className="grid items-center gap-12 lg:grid-cols-12"
                >
                  <div
                    data-story-editorial-copy
                    className={
                      index % 2 === 0 ? "lg:col-span-5" : "lg:col-span-5 lg:order-2"
                    }
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-honey-gold">
                      {chapter.eyebrow}
                    </p>
                    <h3 className="mt-3 font-display text-3xl leading-tight text-ivory sm:text-4xl">
                      {chapter.title}
                    </h3>
                    <blockquote className="mt-6 border-l-2 border-honey-gold pl-5 font-display text-lg italic text-ivory/90">
                      “{chapter.quote}”
                    </blockquote>
                    <p className="mt-6 text-sm leading-relaxed text-ivory/72 sm:text-base">
                      {chapter.body}
                    </p>
                  </div>

                  <div
                    data-story-editorial-media
                    className={
                      index % 2 === 0 ? "lg:col-span-7" : "lg:col-span-7 lg:order-1"
                    }
                  >
                    <div className="relative aspect-[990/618] w-full overflow-hidden rounded-2xl border border-ivory/15 shadow-[0_24px_65px_rgba(0,0,0,0.4)]">
                      {chapter.media.type === "video" ? (
                        <video
                          autoPlay
                          loop
                          muted
                          playsInline
                          preload="metadata"
                          poster={chapter.media.poster}
                          aria-label={chapter.media.alt}
                          className="h-full w-full object-cover"
                        >
                          <source src={chapter.media.src} type="video/mp4" />
                        </video>
                      ) : (
                        <Image
                          src={chapter.media.src}
                          alt={chapter.media.alt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 58vw"
                          className="object-cover"
                        />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Chapter 5: Final showcase */}
        <section
          id="chapter-final"
          data-story-chapter="final"
          aria-labelledby="final-heading"
          className="relative scroll-mt-[76px] overflow-hidden bg-burgundy/65 px-6 py-28 text-ivory lg:px-10 lg:py-36"
        >
          <div
            className="honeycomb-surface pointer-events-none absolute inset-0 opacity-60"
            aria-hidden="true"
          />
          <div
            className="honey-glow pointer-events-none absolute left-1/2 top-1/2 h-[760px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-5xl text-center">
            <div className="inline-flex items-center gap-3">
              <span className="h-px w-8 bg-honey-gold" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-honey-gold">
                Chapter 05 · Final Showcase
              </p>
              <span className="h-px w-8 bg-honey-gold" aria-hidden="true" />
            </div>

            <h2
              id="final-heading"
              className="mt-5 font-display text-4xl tracking-tight text-ivory sm:text-6xl"
            >
              {product.name}
              <span className="ml-3 text-honey-gold">{product.volume}</span>
            </h2>

            <div
              data-story-final-frame
              className="relative mx-auto mt-12 rounded-[1.75rem] border border-honey-gold/40 bg-charcoal/20 p-2.5 shadow-[0_36px_90px_rgba(0,0,0,0.48)]"
            >
              <div className="relative aspect-[990/618] w-full overflow-hidden rounded-[1.25rem]">
                <Image
                  src={product.heroImage}
                  alt={product.heroImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="mt-12 flex flex-col items-center gap-4">
              <Link
                href={product.ctaHref}
                className="group inline-flex items-center gap-2.5 rounded-full bg-honey-gold px-9 py-4 text-sm font-semibold text-charcoal shadow-[0_14px_34px_rgba(0,0,0,0.3)] transition-all duration-300 hover:scale-[1.02] hover:bg-ivory"
              >
                {product.ctaLabel}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <p className="text-xs text-ivory/60">{product.ctaNote}</p>
            </div>
          </div>
        </section>
      </HoneyGrapeContinuousStage>
    </article>
  );
}
