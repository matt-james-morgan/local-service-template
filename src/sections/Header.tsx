import { useCallback, useEffect, useState } from "react";
import { Menu, MessageCircle } from "lucide-react";
import { cn } from "@/lib/cn";
import { site } from "@/site.config";
import { MobileMenu } from "@/components/shared/MobileMenu";
import { smsHref } from "./links";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Floating pill header */}
      <header className="sticky top-0 z-50 px-3 pt-3 md:px-6 md:pt-4">
        <div
          className={cn(
            "mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full pr-1.5 pl-5 transition-all duration-300 md:h-16 md:pr-2 md:pl-6",
            scrolled ? "bg-surface/90 shadow-lg shadow-ink/5 ring-1 ring-line backdrop-blur-lg" : "bg-transparent"
          )}
        >
          <a href="#top" className="py-2 font-display text-lg font-bold tracking-tight md:text-xl">
            {site.name}
          </a>

          <nav className="hidden items-center gap-1 md:flex">
            {site.nav.slice(0, -1).map((item) => (
              <a key={item.href} href={item.href} className="rounded-full px-4 py-2.5 text-sm font-medium hover:bg-line/60">
                {item.label}
              </a>
            ))}
            <a href="#quote" className="btn btn-primary ml-2 min-h-11 px-5 text-sm">
              Get a quote
            </a>
          </nav>

          <button type="button" onClick={() => setOpen(true)} className="flex size-11 items-center justify-center rounded-full bg-ink text-bg md:hidden" aria-label="Open menu" aria-expanded={open}>
            <Menu className="size-5" />
          </button>
        </div>
      </header>

      <MobileMenu
        open={open}
        onClose={close}
        items={site.nav}
        footer={
          <div className="grid gap-3">
            <a href={smsHref} className="btn btn-secondary w-full">
              <MessageCircle className="size-5" />
              Text {site.phone}
            </a>
            <a href="#quote" className="btn btn-primary w-full">
              Get a free quote
            </a>
          </div>
        }
      />
    </>
  );
}
