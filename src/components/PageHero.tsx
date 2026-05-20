import { Phone } from "lucide-react";
import { SITE } from "@/lib/site";

export function PageHero({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <section className="bg-gradient-dark py-20 text-white md:py-28">
      <div className="container-x mx-auto max-w-5xl text-center">
        <span className="font-display text-xs font-bold uppercase tracking-[0.25em] text-primary">{eyebrow}</span>
        <h1 className="mt-3 font-display text-5xl font-bold uppercase leading-[1.05] text-balance md:text-7xl">{title}</h1>
        {subtitle && <p className="mx-auto mt-5 max-w-2xl text-lg text-white/80">{subtitle}</p>}
        <a href={SITE.phoneHref} className="mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-7 py-4 font-display text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-orange transition hover:bg-accent">
          <Phone className="h-4 w-4" /> Call {SITE.phoneDisplay}
        </a>
      </div>
    </section>
  );
}
