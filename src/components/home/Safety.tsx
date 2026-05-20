import { Droplets, ShieldAlert, HardHat, Wind } from "lucide-react";

const ITEMS = [
  { icon: Droplets, t: "Water Safety", d: "Backflow prevention, water quality testing, and lead-free fittings on every install." },
  { icon: Wind, t: "Mold Prevention", d: "Proper ventilation, leak detection, and moisture management built into every remodel." },
  { icon: ShieldAlert, t: "Code Compliance", d: "Every job inspected to meet or exceed local plumbing and building codes." },
  { icon: HardHat, t: "Job-Site Safety", d: "OSHA-trained crews with full PPE, dust containment, and daily clean-up." },
];

export function Safety() {
  return (
    <section className="bg-background py-20 md:py-24">
      <div className="container-x">
        <div className="mb-12 max-w-2xl">
          <span className="font-display text-xs font-bold uppercase tracking-[0.25em] text-primary">Safety First</span>
          <h2 className="mt-3 text-4xl font-bold text-secondary md:text-5xl">
            Your home, <span className="text-primary">protected.</span>
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((i) => (
            <div key={i.t} className="rounded-lg border-l-4 border-primary bg-muted p-6 shadow-soft">
              <i.icon className="mb-3 h-9 w-9 text-primary" />
              <h3 className="font-display text-lg font-bold text-secondary">{i.t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{i.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
