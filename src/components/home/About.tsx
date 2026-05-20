import { Check } from "lucide-react";
import plumber from "@/assets/plumber.jpg";

const POINTS = [
  "Licensed, insured, background-checked technicians",
  "Transparent flat-rate pricing — no surprises",
  "Same-day service & 24/7 emergency response",
  "Premium fixtures from Kohler, Moen, Delta & more",
];

export function About() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="container-x grid gap-12 md:grid-cols-2 md:items-center">
        <div className="relative">
          <img src={plumber} alt="CCR plumbing team at work" loading="lazy" width={1280} height={960} className="rounded-2xl shadow-luxe" />
          <div className="absolute -bottom-6 -right-6 hidden rounded-xl bg-gradient-orange p-6 text-white shadow-orange md:block">
            <div className="font-display text-5xl font-bold">10+</div>
            <div className="font-display text-xs uppercase tracking-widest">Years of Craft</div>
          </div>
        </div>

        <div>
          <span className="font-display text-xs font-bold uppercase tracking-[0.25em] text-primary">About Us</span>
          <h2 className="mt-3 text-4xl font-bold uppercase text-secondary md:text-5xl">
            Trusted Kitchen, Bath & <span className="text-primary">Plumbing Experts</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            For over a decade, CCR has been the team homeowners call when the job has to be done right —
            the first time. Master-trade craftsmanship paired with thoughtful design and no-surprise pricing.
          </p>

          <ul className="mt-7 space-y-3">
            {POINTS.map((p) => (
              <li key={p} className="flex items-start gap-3">
                <span className="mt-0.5 grid h-6 w-6 place-items-center rounded-full bg-primary text-white">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                <span className="font-medium text-foreground">{p}</span>
              </li>
            ))}
          </ul>

          <a href="/about" className="mt-8 inline-flex rounded-md bg-secondary px-6 py-3 font-display text-sm font-bold uppercase tracking-wider text-white transition hover:bg-primary">
            Learn More About Us →
          </a>
        </div>
      </div>
    </section>
  );
}
