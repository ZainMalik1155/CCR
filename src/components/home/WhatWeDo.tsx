import { Search, PencilRuler, Hammer, Plug, Wrench } from "lucide-react";

const STEPS = [
  { icon: Search, t: "Inspect", d: "Free on-site assessment." },
  { icon: PencilRuler, t: "Design", d: "Tailored plans + 3D renders." },
  { icon: Hammer, t: "Build", d: "Master-trade craftsmanship." },
  { icon: Plug, t: "Install", d: "Premium fixtures, expertly placed." },
  { icon: Wrench, t: "Maintain", d: "Lifetime workmanship warranty." },
];

export function WhatWeDo() {
  return (
    <section className="bg-gradient-dark py-20 text-white md:py-24">
      <div className="container-x">
        <div className="mb-12 text-center">
          <span className="font-display text-xs font-bold uppercase tracking-[0.25em] text-primary">What We Do</span>
          <h2 className="mt-3 text-4xl font-bold uppercase md:text-5xl">Inspect → Design → Build → Install → Maintain</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-5">
          {STEPS.map((s, i) => (
            <div key={s.t} className="relative rounded-lg border border-white/10 bg-white/5 p-6 text-center transition hover:border-primary">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-0.5 font-display text-xs font-bold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <s.icon className="mx-auto mb-3 h-9 w-9 text-primary" />
              <h3 className="font-display text-lg font-bold uppercase">{s.t}</h3>
              <p className="mt-1 text-sm text-white/70">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
