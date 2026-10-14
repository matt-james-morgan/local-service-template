import { MapPin, Star } from "lucide-react";
import { site } from "@/site.config";
import { SectionHeading } from "./SectionHeading";

export function Reviews() {
  return (
    <section id="reviews" className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
      <SectionHeading eyebrow={`★ ${site.hero.rating} average`} title="Tails are wagging" />

      <div className="snap-row mt-10 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
        {site.reviews.map((r) => (
          <figure key={r.name} className="flex w-[85%] flex-col rounded-[var(--radius-card)] border border-line bg-surface p-6 sm:w-[60%] md:w-auto">
            <div className="flex gap-0.5" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-5 fill-ink" />
              ))}
            </div>
            <blockquote className="mt-4 flex-1 text-lg leading-relaxed">“{r.quote}”</blockquote>
            <figcaption className="mt-6">
              <span className="block font-semibold">{r.name}</span>
              <span className="text-sm text-muted">{r.pet}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-12 rounded-[var(--radius-card)] bg-lime p-6 text-lime-ink md:p-8">
        <p className="flex items-center gap-2 font-semibold">
          <MapPin className="size-5" />
          Areas we cover
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {site.areas.map((a) => (
            <li key={a} className="rounded-full bg-lime-ink/10 px-3.5 py-1.5 text-sm font-medium">
              {a}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm">Just outside these? Ask — we can often fit you in.</p>
      </div>
    </section>
  );
}
