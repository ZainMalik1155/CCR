import { MapPin } from "lucide-react";

const AREAS = [
  "Arlington", "Alexandria", "Fairfax", "McLean", "Vienna", "Reston",
  "Falls Church", "Tysons", "Springfield", "Annandale", "Bethesda", "Rockville",
  "Silver Spring", "Washington DC", "Manassas", "Herndon",
];

export function ServiceAreas() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="container-x">
        <div className="mb-10 max-w-2xl">
          <span className="font-display text-xs font-bold uppercase tracking-[0.25em] text-primary">Coverage</span>
          <h2 className="mt-3 text-4xl font-bold uppercase text-secondary md:text-5xl">
            Proudly serving these <span className="text-primary">neighborhoods.</span>
          </h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {AREAS.map((a) => (
            <div key={a} className="flex items-center gap-3 rounded-lg border bg-card px-5 py-4 transition hover:border-primary hover:shadow-soft">
              <MapPin className="h-4 w-4 text-primary" />
              <span className="font-display font-bold uppercase text-secondary">{a}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
