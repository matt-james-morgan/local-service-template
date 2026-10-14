import { Camera, Clock, Heart, MapPin, ShieldCheck, Users, type LucideIcon } from "lucide-react";
import { site } from "@/site.config";
import { Img } from "@/components/shared/Img";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "./SectionHeading";

const icons: Record<string, LucideIcon> = { shield: ShieldCheck, camera: Camera, heart: Heart, map: MapPin, users: Users, clock: Clock };

export function Why() {
  const [first, ...rest] = site.gallery;
  return (
    <section id="why" className="bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <SectionHeading eyebrow="Why us" title="Treated like family" />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {site.features.map((f, i) => {
            const Icon = icons[f.icon] ?? Heart;
            return (
              <Reveal key={f.title} delay={i * 60}>
                <div className="h-full rounded-[var(--radius-card)] bg-bg p-6">
                  <Icon className="size-7" />
                  <h3 className="mt-5 font-sans text-lg font-semibold tracking-tight">{f.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{f.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Bento-style photo grid: 2 columns on phones, 4 on desktop */}
        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4 md:grid-rows-2">
          {first && (
            <div className="col-span-2 aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] md:row-span-2 md:aspect-auto">
              <Img src={first.src} alt={first.alt} sizes="(min-width: 768px) 50vw, 100vw" />
            </div>
          )}
          {rest.slice(0, 4).map((g) => (
            <div key={g.src} className="aspect-square overflow-hidden rounded-[var(--radius-card)]">
              <Img src={g.src} alt={g.alt} sizes="(min-width: 768px) 25vw, 50vw" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
