import { ShieldCheck, DollarSign, Clock, Gem, FileCheck, Smile } from "lucide-react";

const REASONS = [
  { icon: ShieldCheck, t: "Licensed Experts", d: "Master plumbers & certified remodelers on every job." },
  { icon: DollarSign, t: "Affordable Pricing", d: "Honest flat-rate quotes, no surprise upcharges." },
  { icon: Clock, t: "Fast Service", d: "Same-day & 24/7 emergency response across the metro." },
  { icon: Gem, t: "Premium Materials", d: "Kohler, Moen, Delta, American Standard — the real deal." },
  { icon: FileCheck, t: "Transparent Quotes", d: "Itemized estimates before any work begins." },
  { icon: Smile, t: "Satisfaction Guaranteed", d: "We're not done until you love it." },
];

export function WhyUs() {
  return (
    <section className="bg-muted py-20 md:py-28">
      <div className="container-x">
        <div className="mb-12 max-w-2xl">
          <span className="font-display text-xs font-bold uppercase tracking-[0.25em] text-primary">Why Choose CCR</span>
          <h2 className="mt-3 text-4xl font-bold uppercase text-secondary md:text-5xl">
            Six reasons homeowners keep <span className="text-primary">calling us back.</span>
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {REASONS.map((r) => (
            <div key={r.t} className="rounded-2xl border bg-card p-7 shadow-soft transition hover:border-primary hover:shadow-orange">
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-lg bg-gradient-orange text-white">
                <r.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl font-bold uppercase text-secondary">{r.t}</h3>
              <p className="mt-2 text-muted-foreground">{r.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
