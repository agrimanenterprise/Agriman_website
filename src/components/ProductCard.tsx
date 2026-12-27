import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Heart } from "lucide-react";
import type { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex h-full flex-col rounded-3xl border border-charcoal/10 bg-white p-3 shadow-[0_16px_40px_rgba(68,20,44,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-grape-red/35 hover:shadow-[0_22px_52px_rgba(68,20,44,0.16)] focus-visible:border-grape-red"
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-[1.35rem] bg-burgundy">
        <Image
          src={product.bottlePortrait}
          alt={product.bottlePortraitAlt}
          width={540}
          height={560}
          sizes="(max-width: 768px) 82vw, 352px"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/45 via-transparent to-charcoal/10"
          aria-hidden="true"
        />
        <span className="absolute left-4 top-4 rounded-full bg-ivory/95 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-burgundy shadow-sm">
          {product.category}
        </span>
        <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/75 bg-ivory/90 text-burgundy shadow-sm">
          <Heart className="h-4 w-4" aria-hidden="true" />
        </span>
        <span className="absolute bottom-4 left-4 rounded-full border border-white/75 bg-charcoal/75 px-3 py-1 text-[11px] font-medium tracking-[0.12em] text-white backdrop-blur-sm">
          {product.volume}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-4 pb-4 pt-5 sm:px-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-grape-red">
          Featured beverage
        </p>
        <h3 className="mt-2 font-display text-2xl tracking-tight text-charcoal transition-colors duration-300 group-hover:text-burgundy sm:text-3xl">
          {product.name}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal/70">
          {product.shortDescription}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-charcoal/10 pt-4">
          <span className="text-xs font-medium uppercase tracking-[0.16em] text-charcoal/55">
            {product.volume}
          </span>
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-burgundy">
            Explore Story
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}
