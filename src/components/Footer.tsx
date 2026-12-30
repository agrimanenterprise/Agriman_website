import Link from "next/link";
import Image from "next/image";
import { FileText, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";

const leaders = [
  {
    name: "Shaheersha Shereef",
    title: "Chief Executive Officer",
    abbreviation: "CEO",
    image: "/images/leadership-ceo.jpeg",
    imageAlt: "Shaheersha Shereef, Chief Executive Officer",
    imagePosition: "object-[53%_center]",
  },
  {
    name: "Murali A Krishna",
    title: "Chief Operating Officer",
    abbreviation: "COO",
    image: "/images/leadership-coo.jpeg",
    imageAlt: "Murali A Krishna, Chief Operating Officer",
    imagePosition: "object-center",
  },
];

export function Footer() {
  return (
    <footer
      id="contact"
      className="relative scroll-mt-[76px] border-t border-honey-gold/30 bg-charcoal text-ivory"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-12">
          {/* Brand & contact details */}
          <div className="lg:col-span-7">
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

            <a
              href="https://www.instagram.com/agriman_enterprise?evlk=YTMwcm1kNHFrbzdm"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex max-w-full items-center gap-2.5 rounded-full border border-honey-gold/45 bg-ivory/5 px-5 py-3 text-sm font-medium text-ivory transition-all duration-300 hover:-translate-y-0.5 hover:border-honey-gold hover:bg-honey-gold hover:text-charcoal active:scale-[0.98]"
            >
              <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Follow us on Instagram</span>
            </a>
          </div>

          {/* Footer navigation */}
          <div className="lg:col-span-5 lg:pl-8">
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

        </div>

        <section
          aria-labelledby="leadership-heading"
          className="mt-16 border-t border-ivory/15 pt-14 lg:mt-20 lg:pt-16"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-honey-gold" aria-hidden="true" />
                <p className="text-xs font-medium uppercase tracking-[0.26em] text-honey-gold">
                  Leadership
                </p>
              </div>
              <h2
                id="leadership-heading"
                className="mt-4 font-display text-3xl font-normal tracking-tight text-ivory sm:text-4xl"
              >
                The People Behind the Vision
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ivory/65">
              Meet the leaders of {siteConfig.legalName}.
            </p>
          </div>

          <div className="mt-8 grid max-w-6xl gap-8 md:grid-cols-2 lg:gap-10">
            {leaders.map((leader, index) => (
              <figure
                key={leader.name}
                className="leadership-reveal group grid grid-cols-[minmax(7rem,0.8fr)_1.2fr] items-center gap-4 border-t border-ivory/15 pt-5 sm:gap-6"
                style={{ animationDelay: `${index * 140}ms` }}
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-ivory/5">
                  <Image
                    src={leader.image}
                    alt={leader.imageAlt}
                    fill
                    sizes="(max-width: 768px) 40vw, 280px"
                    className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025] motion-reduce:transition-none ${leader.imagePosition}`}
                  />
                </div>
                <figcaption>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-honey-gold">
                    {leader.abbreviation}
                  </p>
                  <h3 className="mt-3 font-display text-2xl leading-tight tracking-tight text-ivory sm:text-3xl">
                    {leader.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ivory/65 sm:text-sm">
                    {leader.title}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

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
