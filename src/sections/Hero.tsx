import { ArrowRight, MessageCircle, Star } from "lucide-react";
import { site } from "@/site.config";
import { Img } from "@/components/shared/Img";
import { smsHref } from "./links";

export function Hero() {
  const { hero } = site;
  return (
    <section className="mx-auto grid max-w-6xl gap-8 px-5 pt-8 pb-16 md:grid-cols-[1.15fr_1fr] md:items-center md:gap-12 md:px-8 md:pt-14 md:pb-24">
      <div>
        <a href="#reviews" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface py-1.5 pr-4 pl-2 text-sm">
          <span className="flex gap-0.5 rounded-full bg-lime px-2 py-1 text-lime-ink">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-3.5 fill-current" />
            ))}
          </span>
          <span>
            <strong>{hero.rating}</strong> from {hero.reviewCount} reviews
          </span>
        </a>

        <h1 className="mt-6 text-[clamp(2.4rem,12vw,3.1rem)] leading-[0.95] sm:text-6xl lg:text-[5.25rem]">
          {hero.title} <span className="relative whitespace-nowrap">
            <span className="absolute inset-x-[-0.04em] bottom-[0.05em] -z-10 h-[0.42em] -rotate-1 rounded-sm bg-lime" aria-hidden />
            {hero.highlight}
          </span>
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">{hero.text}</p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#quote" className="btn btn-primary">
            Get a free quote
            <ArrowRight className="size-5" />
          </a>
          <a href={smsHref} className="btn btn-secondary">
            <MessageCircle className="size-5" />
            Text us
          </a>
        </div>
      </div>

      <div className="relative">
        <div className="aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] max-md:aspect-[5/4]">
          <Img src={hero.image} alt={hero.imageAlt} priority sizes="(min-width: 768px) 45vw, 100vw" />
        </div>
        <dl className="absolute right-3 bottom-3 left-3 grid grid-cols-2 gap-2 md:right-auto md:-bottom-6 md:-left-8 md:w-72">
          {hero.stats.map((s) => (
            <div key={s.label} className="rounded-2xl bg-surface/95 p-3.5 shadow-lg shadow-ink/10 backdrop-blur">
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-2xl leading-none font-bold">{s.value}</dd>
              <dd className="mt-1 text-sm text-muted">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
