import { Check, Star } from "lucide-react";

const TIERS = [
  {
    name: "Basic Plumbing Repair",
    price: "$149",
    sub: "starting from",
    features: ["Diagnostic visit", "Minor leak repair", "Faucet/fixture fix", "Same-day service", "30-day warranty"],
    cta: "Book Service",
  },
  {
    name: "Kitchen Remodel Package",
    price: "$25,900",
    sub: "starting from",
    features: ["Custom design & 3D render", "Cabinetry & countertops", "Plumbing & electrical", "Premium fixtures", "Project management", "1-year warranty"],
    cta: "Get Estimate",
    featured: true,
  },
  {
    name: "Full Bathroom Renovation",
    price: "$14,500",
    sub: "starting from",
    features: ["Demolition & disposal", "Tile + waterproofing", "Vanity & fixtures", "Walk-in shower / tub", "Painting & finishes", "1-year warranty"],
    cta: "Get Estimate",
  },
];

export function Pricing() {
  return (
    <section className="bg-muted py-20 md:py-28">
      <div className="container-x">
        <div className="mb-12 text-center">
          <span className="font-display text-xs font-bold uppercase tracking-[0.25em] text-primary">Transparent Pricing</span>
          <h2 className="mt-3 text-4xl font-bold uppercase text-secondary md:text-5xl">No surprises. <span className="text-primary">Ever.</span></h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {TIERS.map((t) => (
            <div
              key={t.name}
              className={
                t.featured
                  ? "relative rounded-2xl border-2 border-primary bg-secondary p-8 text-white shadow-orange md:-mt-4"
                  : "rounded-2xl border bg-card p-8 shadow-soft"
              }
            >
              {t.featured && (
                <span className="absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-primary px-4 py-1 font-display text-[10px] font-bold uppercase tracking-widest text-primary-foreground">
                  <Star className="h-3 w-3 fill-current" /> Most Popular
                </span>
              )}
              <h3 className={"font-display text-xl font-bold uppercase " + (t.featured ? "text-primary" : "text-secondary")}>
                {t.name}
              </h3>
              <div className="mt-4 flex items-end gap-2">
                <span className="font-display text-5xl font-bold">{t.price}</span>
                <span className={"pb-2 text-xs uppercase tracking-wider " + (t.featured ? "text-white/70" : "text-muted-foreground")}>{t.sub}</span>
              </div>
              <ul className="mt-6 space-y-2.5">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={3} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href="/contact"
                className={
                  "mt-7 block rounded-md py-3 text-center font-display text-sm font-bold uppercase tracking-wider transition " +
                  (t.featured
                    ? "bg-primary text-primary-foreground hover:brightness-110"
                    : "border-2 border-secondary text-secondary hover:bg-secondary hover:text-white")
                }
              >
                {t.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
