import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/data/site";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-charcoal/10 bg-ivory/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5 lg:px-10">
        <Link
          href="/"
          className="group flex items-center gap-3 rounded-sm text-charcoal transition-opacity hover:opacity-85"
          aria-label={`${siteConfig.brandName} ${siteConfig.brandDescriptor} home`}
        >
          <span className="relative h-10 w-8 shrink-0 overflow-hidden rounded-sm border border-agriman-green/25 bg-agriman-green shadow-sm">
            <Image
              src="/images/agriman-monogram.jpg"
              alt={`${siteConfig.brandName} monogram`}
              fill
              sizes="32px"
              className="object-cover grayscale"
              priority
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-xl font-medium tracking-tight text-charcoal transition-colors group-hover:text-burgundy">
              {siteConfig.brandName}
            </span>
            <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.24em] text-charcoal/55">
              {siteConfig.brandDescriptor}
            </span>
          </span>
        </Link>

        <nav aria-label="Primary navigation">
          <ul className="flex items-center gap-5 sm:gap-8">
            {siteConfig.navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="relative rounded-sm py-1 text-sm font-medium text-charcoal/80 transition-colors hover:text-burgundy after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-grape-red after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
