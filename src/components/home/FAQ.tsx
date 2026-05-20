import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const QA = [
  { q: "Do you offer 24/7 emergency plumbing?", a: "Yes. Burst pipes, floods, and major leaks get same-hour dispatch, any time of day." },
  { q: "Do you handle full kitchen & bath remodels?", a: "Absolutely. We're a true design-build team — from layout to final fixture." },
  { q: "How much does a kitchen remodel cost?", a: "Most full kitchen remodels range from $25k–$80k+ depending on scope, finishes, and layout changes." },
  { q: "Are you licensed and insured?", a: "Fully licensed, bonded, insured, and background-checked. We carry $2M in liability coverage." },
  { q: "Do you offer financing?", a: "Yes — 0% financing available for qualified remodeling projects. Ask for details." },
];

export function FAQ() {
  return (
    <section className="bg-muted py-20 md:py-28">
      <div className="container-x grid max-w-6xl gap-12 md:grid-cols-[1fr_1.4fr]">
        <div>
          <span className="font-display text-xs font-bold uppercase tracking-[0.25em] text-primary">FAQ</span>
          <h2 className="mt-3 text-4xl font-bold uppercase text-secondary md:text-5xl">Answers to common questions.</h2>
          <p className="mt-4 text-muted-foreground">Don't see yours? Call us — a real person picks up.</p>
        </div>
        <Accordion type="single" collapsible className="rounded-2xl border bg-card p-2">
          {QA.map((item, i) => (
            <AccordionItem key={i} value={`i${i}`} className="border-b last:border-0">
              <AccordionTrigger className="px-4 text-left font-display text-base font-bold uppercase text-secondary hover:no-underline">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="px-4 text-muted-foreground">{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
