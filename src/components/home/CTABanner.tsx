import { Phone } from "lucide-react";
import { SITE } from "@/lib/site";

export function CTABanner() {
  return (
    <section className="relative overflow-hidden bg-secondary py-16 text-white">
      <div className="container-x relative z-10 flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
        <div>
          <div className="font-display text-xs font-bold uppercase tracking-[0.25em] text-primary">Ready to Get Started?</div>
          <h2 className="mt-2 font-display text-3xl font-bold uppercase leading-tight md:text-4xl">
            Need Kitchen, Bath or Plumbing Service?
          </h2>
          <p className="mt-1 text-white/70">Free estimates · 24/7 emergency response · Honest pricing</p>
        </div>
        <a
          href={SITE.phoneHref}
          className="inline-flex items-center gap-3 rounded-md bg-primary px-8 py-5 font-display text-base font-bold uppercase tracking-wider text-primary-foreground shadow-orange transition hover:bg-accent"
        >
          <Phone className="h-5 w-5" /> Call Now: {SITE.phoneDisplay}
        </a>
      </div>
      <div className="absolute -left-20 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl" />
    </section>
  );
}
