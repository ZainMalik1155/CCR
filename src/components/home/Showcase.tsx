import { MapPin } from "lucide-react";
import kitchen from "@/assets/hero-kitchen.jpg";
import bath from "@/assets/bathroom.jpg";
import kitchen2 from "@/assets/kitchen-2.jpg";

const ITEMS = [
  { img: kitchen, title: "Modern Marble Kitchen", area: "Arlington, VA" },
  { img: bath, title: "Spa Bath Renovation", area: "McLean, VA" },
  { img: kitchen2, title: "Navy & Brass Kitchen", area: "Bethesda, MD" },
];

export function Showcase() {
  return (
    <section className="bg-muted py-20 md:py-28">
      <div className="container-x">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-display text-xs font-bold uppercase tracking-[0.25em] text-primary">Featured Work</span>
            <h2 className="mt-3 text-4xl font-bold uppercase text-secondary md:text-5xl">Recent Transformations</h2>
          </div>
          <p className="max-w-md text-muted-foreground">
            Every project is a partnership. Here are a few homeowners who trusted us with their space.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {ITEMS.map((it) => (
            <div key={it.title} className="group relative overflow-hidden rounded-2xl shadow-soft transition hover:shadow-luxe">
              <img src={it.img} alt={it.title} loading="lazy" width={1280} height={960} className="h-80 w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-secondary via-secondary/60 to-transparent p-6 text-white">
                <div className="flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-widest text-primary">
                  <MapPin className="h-3 w-3" /> {it.area}
                </div>
                <h3 className="mt-1 font-display text-xl font-bold uppercase">{it.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
