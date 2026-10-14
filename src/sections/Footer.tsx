import { site } from "@/site.config";
import { InstagramIcon } from "@/components/shared/SocialIcons";
import { telHref } from "./links";

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="mx-auto max-w-6xl px-5 pt-16 pb-10 md:px-8">
      <p className="font-display text-[13vw] leading-none font-bold tracking-tighter md:text-[7.5rem]">{site.name}</p>
      <div className="mt-8 flex flex-col gap-4 border-t border-line pt-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-x-6">
          <a href={telHref} className="py-3 font-semibold">
            {site.phone}
          </a>
          <a href={`mailto:${site.email}`} className="py-3 break-all text-muted hover:text-ink">
            {site.email}
          </a>
        </div>
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-muted">
            © {year} · {site.location}
          </p>
          {site.instagram && (
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex size-12 items-center justify-center rounded-full border border-line hover:bg-ink hover:text-bg">
              <InstagramIcon className="size-5" />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
