import { cn } from "@/lib/cn";

export function SectionHeading({ eyebrow, title, text, className }: { eyebrow: string; title: string; text?: string; className?: string }) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <p className="inline-block rounded-full bg-lime px-3 py-1 text-sm font-semibold text-lime-ink">{eyebrow}</p>
      <h2 className="mt-4 text-4xl leading-[1.05] md:text-6xl">{title}</h2>
      {text && <p className="mt-4 text-lg leading-relaxed text-muted">{text}</p>}
    </div>
  );
}
