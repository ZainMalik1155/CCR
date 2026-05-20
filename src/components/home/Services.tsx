import { Bath, ChefHat, Droplets, Flame, Pipette, Wrench, ShowerHead, Gauge, Hammer, Sparkles, Settings, Zap } from "lucide-react";
import { motion } from "motion/react";

const SERVICES = [
  { icon: Droplets, title: "Emergency Plumbing", desc: "24/7 rapid response for leaks, bursts, and floods." },
  { icon: ChefHat, title: "Kitchen Remodeling", desc: "Full-service design-build kitchen transformations." },
  { icon: Bath, title: "Bathroom Remodeling", desc: "Spa-quality bath renovations from concept to finish." },
  { icon: Pipette, title: "Drain Cleaning", desc: "Hydro-jetting, snaking, and clog elimination." },
  { icon: Wrench, title: "Pipe Installation", desc: "Re-piping, repairs, and upgrades to code." },
  { icon: Gauge, title: "Leak Detection", desc: "Non-invasive diagnostics with precision tools." },
  { icon: Flame, title: "Water Heater Services", desc: "Tank, tankless, install & repair." },
  { icon: Hammer, title: "Sink & Faucet Install", desc: "Designer fixtures, expertly installed." },
  { icon: ShowerHead, title: "Shower Remodeling", desc: "Walk-ins, tile work, glass enclosures." },
  { icon: Sparkles, title: "Toilet Installation", desc: "High-efficiency models, same-day swaps." },
  { icon: Settings, title: "Sewer Line Repair", desc: "Trenchless options and full replacements." },
  { icon: Zap, title: "Gas Line Services", desc: "Safe install & repair by certified pros." },
];

export function Services() {
  return (
    <section id="services" className="bg-muted py-20 md:py-28">
      <div className="container-x">
        <div className="mb-14 max-w-2xl">
          <span className="font-display text-xs font-bold uppercase tracking-[0.25em] text-primary">Our Services</span>
          <h2 className="mt-3 text-4xl font-bold uppercase text-secondary md:text-5xl">
            Twelve services. <span className="text-primary">One trusted team.</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            From a quick faucet fix to a full gut renovation — every job gets the same craft and accountability.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.03 }}
              className="group relative overflow-hidden rounded-xl border bg-card p-6 shadow-soft transition hover:-translate-y-1 hover:border-primary hover:shadow-orange"
            >
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-lg bg-secondary text-primary transition group-hover:bg-primary group-hover:text-white">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-bold uppercase text-secondary">{s.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
