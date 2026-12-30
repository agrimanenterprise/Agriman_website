import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Product } from "@/data/products";

interface ProductDetailTemplateProps {
  product: Product;
}

/**
 * Reusable fallback template for future products added to src/data/products.ts
 * that do not yet have a custom scroll-story component.
 */
export function ProductDetailTemplate({ product }: ProductDetailTemplateProps) {
  return (
    <article className="honeycomb-surface-light bg-ivory px-6 py-16 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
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

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-grape-red" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-grape-red">
                {product.category}
              </p>
            </div>
            <h1 className="mt-4 font-display text-5xl tracking-tight text-charcoal sm:text-6xl">
              {product.name}
            </h1>
            <p className="mt-3 text-sm font-semibold uppercase tracking-[0.22em] text-burgundy">
              {product.volume}
            </p>
            <p className="mt-6 text-base leading-relaxed text-charcoal/75">
              {product.shortDescription}
            </p>
            <Link
              href={product.ctaHref}
              className="group mt-9 inline-flex items-center gap-2.5 rounded-full bg-burgundy px-8 py-4 text-sm font-semibold text-ivory transition-colors hover:bg-grape-red"
            >
              {product.ctaLabel}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[1.75rem] border border-honey-gold/30 bg-ivory p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.1)]">
              <div className="relative aspect-[990/618] w-full overflow-hidden rounded-[1.25rem] bg-burgundy">
                <Image
                  src={product.heroImage}
                  alt={product.heroImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
