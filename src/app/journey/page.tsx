import type { Metadata } from "next";
import { getGalleryItems } from "@/lib/gallery";
import { JourneyGallery } from "@/components/JourneyGallery";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Journey",
  description: `A visual journal of experiences, milestones, events, and memorable moments from ${siteConfig.brandName}.`,
  openGraph: {
    title: `Journey | ${siteConfig.brandName}`,
    description: `A visual journal of experiences, milestones, events, and memorable moments from ${siteConfig.brandName}.`,
    type: "website",
  },
};

export default function JourneyPage() {
  const items = getGalleryItems();
  const photoCount = items.filter((item) => item.type === "image").length;
  const videoCount = items.filter((item) => item.type === "video").length;

  const summaryParts: string[] = [];
  if (photoCount > 0) {
    summaryParts.push(`${photoCount} ${photoCount === 1 ? "Photograph" : "Photographs"}`);
  }
  if (videoCount > 0) {
    summaryParts.push(`${videoCount} ${videoCount === 1 ? "Film" : "Films"}`);
  }

  return (
    <div
      className="relative isolate overflow-x-clip bg-charcoal text-ivory"
      style={{
        backgroundImage: [
          "radial-gradient(ellipse 85% 55% at 15% 0%, rgba(100, 36, 68, 0.58) 0%, rgba(68, 20, 44, 0.28) 42%, transparent 74%)",
          "radial-gradient(ellipse 75% 50% at 88% 18%, rgba(68, 20, 44, 0.52) 0%, rgba(12, 12, 20, 0) 70%)",
          "radial-gradient(ellipse 90% 45% at 50% 58%, rgba(100, 36, 68, 0.28) 0%, rgba(68, 20, 44, 0.14) 48%, transparent 78%)",
          "linear-gradient(180deg, #0c0c14 0%, #1d0c18 18%, #2e1022 42%, #240f1d 68%, #150b14 86%, #0c0c14 100%)",
        ].join(", "),
      }}
    >
      {/* Subtle architectural honeycomb texture fading seamlessly into the gallery */}
      <div
        className="honeycomb-surface pointer-events-none absolute inset-x-0 top-0 h-[620px] opacity-60 [mask-image:linear-gradient(to_bottom,black_0%,rgba(0,0,0,0.45)_52%,transparent_100%)]"
        aria-hidden="true"
      />

      {/* Editorial ambient top sheen */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
        aria-hidden="true"
      />

      {/* Soft hero header — blends seamlessly into the gallery canvas below */}
      <section
        aria-labelledby="journey-heading"
        className="relative z-10 px-5 pt-16 pb-12 sm:px-6 lg:px-10 lg:pt-24 lg:pb-16"
      >
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-ivory/80" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-ivory/85">
                Visual Journal
              </p>
            </div>
            <h1
              id="journey-heading"
              className="mt-4 font-display text-4xl font-normal tracking-tight text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.35)] sm:text-5xl lg:text-6xl"
            >
              The Journey
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-ivory/82 sm:text-base">
              A curated archive of experiences, projects, milestones, travels,
              and moments captured along the way.
            </p>
          </div>

          {summaryParts.length > 0 && (
            <div className="inline-flex items-center gap-3 self-start rounded-full border border-white/25 bg-charcoal/55 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-white shadow-[0_10px_28px_rgba(0,0,0,0.28)] backdrop-blur-md lg:self-end">
              <span
                className="h-1.5 w-1.5 rounded-full bg-ivory shadow-[0_0_8px_rgba(228,228,236,0.9)]"
                aria-hidden="true"
              />
              <span>{summaryParts.join(" · ")}</span>
            </div>
          )}
        </div>

        {/* Seamless hairline divider */}
        <div
          className="mx-auto mt-12 h-px max-w-7xl bg-gradient-to-r from-white/5 via-white/22 to-white/5 lg:mt-16"
          aria-hidden="true"
        />
      </section>

      {/* Editorial gallery grid on the continuous high-contrast canvas */}
      <section
        aria-label="Journey photographs and videos"
        className="relative z-10 mx-auto max-w-7xl px-5 pt-2 pb-20 sm:px-6 lg:px-10 lg:pb-28"
      >
        <JourneyGallery items={items} />
      </section>
    </div>
  );
}
