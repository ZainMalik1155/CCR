import { Phone, ClipboardCheck, PencilRuler, FileText, Hammer } from "lucide-react";

const STEPS = [
  { icon: Phone, title: "Call", desc: "Reach a real person, day or night." },
  { icon: ClipboardCheck, title: "Inspection", desc: "On-site assessment by a licensed pro." },
  { icon: PencilRuler, title: "Design", desc: "Tailored plan that fits your space & budget." },
  { icon: FileText, title: "Estimate", desc: "Flat-rate quote — no hidden fees." },
  { icon: Hammer, title: "Execution", desc: "Clean, on-schedule, expertly delivered." },
];

export function Process() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="container-x">
        <div className="mb-12 text-center">
          <span className="font-display text-xs font-bold uppercase tracking-[0.25em] text-primary">Our Process</span>
          <h2 className="mt-3 text-4xl font-bold uppercase text-secondary md:text-5xl">
            Five steps. <span className="text-primary">Zero stress.</span>
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-5">
          {STEPS.map((s, i) => (
            <div key={s.title} className="flex flex-col items-center text-center">
              <div className="relative mb-4 grid h-20 w-20 place-items-center rounded-2xl bg-secondary text-primary shadow-soft">
                <s.icon className="h-9 w-9" />
                <span className="absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full bg-primary font-display text-xs font-bold text-white">
                  {i + 1}
                </span>
              </div>
              <h3 className="font-display text-lg font-bold uppercase text-secondary">{s.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
