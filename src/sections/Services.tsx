import { Check } from "lucide-react";
import { cn } from "@/lib/cn";
import { site } from "@/site.config";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "./SectionHeading";

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
      <SectionHeading eyebrow="Services & pricing" title="Simple, honest prices" text="No sign-up fees or contracts. Book weekly or as needed." />

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {site.services.map((s, i) => (
          <Reveal key={s.name} delay={i * 80} className="h-full">
            <article
              className={cn(
                "relative flex h-full flex-col rounded-[var(--radius-card)] p-6 md:p-7",
                s.featured ? "bg-ink text-bg" : "border border-line bg-surface"
              )}
            >
              {s.featured && (
                <span className="absolute top-6 right-6 rounded-full bg-lime px-3 py-1 text-xs font-bold text-lime-ink">Most popular</span>
              )}
              <h3 className="text-2xl">{s.name}</h3>
              <p className="mt-4 flex items-baseline gap-1">
                <span className="font-display text-5xl font-bold tracking-tight">{s.price}</span>
                <span className={s.featured ? "text-bg/60" : "text-muted"}>{s.unit}</span>
              </p>
              <p className={cn("mt-4 leading-relaxed", s.featured ? "text-bg/75" : "text-muted")}>{s.text}</p>
              <ul className="mt-6 mb-8 space-y-3">
                {s.features.map((f) => (
                  <li key={f} className="flex items-center gap-3">
                    <span className={cn("flex size-6 shrink-0 items-center justify-center rounded-full", s.featured ? "bg-lime text-lime-ink" : "bg-ink text-bg")}>
                      <Check className="size-3.5" strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#quote" className={cn("btn mt-auto w-full", s.featured ? "bg-lime text-lime-ink hover:brightness-105" : "btn-secondary")}>
                Book {s.name.toLowerCase()}
              </a>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
