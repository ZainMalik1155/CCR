import { Sparkles, Bath, Zap } from "lucide-react";
import kitchen from "@/assets/kitchen-2.jpg";
import bath from "@/assets/bathroom.jpg";
import plumber from "@/assets/plumber.jpg";

const ITEMS = [
  { icon: Sparkles, img: kitchen, title: "Luxury Kitchen Remodeling", desc: "Custom cabinetry, stone countertops, designer fixtures." },
  { icon: Bath, img: bath, title: "Modern Bathroom Designs", desc: "Spa-quality walk-ins, freestanding tubs, smart lighting." },
  { icon: Zap, img: plumber, title: "Emergency Plumbing 24/7", desc: "Burst pipes, leaks, water damage — we're on the way." },
];

export function Specialty() {
  return (
    <section className="bg-background py-20 md:py-24">
      <div className="container-x">
        <div className="mb-12 max-w-2xl">
          <span className="font-display text-xs font-bold uppercase tracking-[0.25em] text-primary">Specialty Solutions</span>
          <h2 className="mt-3 text-4xl font-bold uppercase text-secondary md:text-5xl">
            Built for the work <span className="text-primary">others won't touch.</span>
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {ITEMS.map((it) => (
            <div key={it.title} className="group relative overflow-hidden rounded-2xl shadow-soft transition hover:shadow-luxe">
              <img src={it.img} alt={it.title} loading="lazy" className="h-64 w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/70 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <it.icon className="mb-2 h-7 w-7 text-primary" />
                <h3 className="font-display text-xl font-bold uppercase">{it.title}</h3>
                <p className="mt-1 text-sm text-white/85">{it.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
