import Link from "next/link";
import { ArrowUpRight, FileText, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";

export function Footer() {
  const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.contact.address)}`;

  return (
    <footer
      id="contact"
      className="relative scroll-mt-[76px] border-t border-honey-gold/30 bg-charcoal text-ivory"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-12">
          {/* Brand & contact details */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-honey-gold" aria-hidden="true" />
              <p className="text-xs font-medium uppercase tracking-[0.26em] text-honey-gold">
                {siteConfig.contact.heading}
              </p>
            </div>

            <h2
              id="contact-heading"
              className="mt-4 font-display text-4xl font-normal tracking-tight text-ivory sm:text-5xl"
            >
              {siteConfig.brandName}
            </h2>
            <p className="mt-2 text-[11px] uppercase tracking-[0.2em] text-ivory/50">
              {siteConfig.brandDescriptor}
            </p>
            <p className="mt-5 max-w-md text-sm font-medium leading-relaxed text-ivory/85">
              {siteConfig.legalName}
            </p>

            <ul className="mt-9 space-y-4 text-sm text-ivory/85">
              <li className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-honey-gold/30 bg-honey-gold/10 text-honey-gold">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="pt-1">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-honey-gold">
                    Registered address
                  </span>
                  <br />
                  {siteConfig.contact.address}
                </span>
              </li>
              <li className="flex items-center gap-3.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-honey-gold/30 bg-honey-gold/10 text-honey-gold">
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>GSTIN: {siteConfig.contact.gstin}</span>
              </li>
              <li className="flex items-center gap-3.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-honey-gold/30 bg-honey-gold/10 text-honey-gold">
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                  className="underline decoration-honey-gold/45 underline-offset-4 transition-colors hover:text-honey-gold"
                >
                  Phone: {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-3.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-honey-gold/30 bg-honey-gold/10 text-honey-gold">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="underline decoration-honey-gold/45 underline-offset-4 transition-colors hover:text-honey-gold"
                >
                  Email: {siteConfig.contact.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Footer navigation */}
          <div className="lg:col-span-3 lg:pl-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-honey-gold">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-ivory/80 transition-colors hover:text-honey-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Registered address map link */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-honey-gold">
              Location Map
            </h3>
            <a
              href={mapHref}
              target="_blank"
              rel="noreferrer"
              aria-label={`View registered address in Google Maps: ${siteConfig.contact.address}`}
              className="map-grid-surface group relative mt-5 flex aspect-[16/10] w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-ivory/15 bg-burgundy/15 p-6 text-center transition-colors hover:border-honey-gold/50"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-honey-gold/40 bg-charcoal/80 text-honey-gold">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </div>
              <p className="mt-3 text-xs font-medium text-ivory/80">
                Registered address
              </p>
              <span className="mt-2 inline-flex items-center gap-1.5 text-xs text-honey-gold">
                Open in Google Maps
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </a>
          </div>
        </div>

        {/* Legal bar */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-ivory/12 pt-8 text-xs text-ivory/55 sm:flex-row sm:items-center">
          <p>{siteConfig.copyright}</p>
          <div className="flex items-center gap-6">
            {siteConfig.legalLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="transition-colors hover:text-honey-gold"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
