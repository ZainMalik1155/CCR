import { Star } from "lucide-react";

const REVIEWS = [
  { name: "Cruze", role: "Homeowner", text: "CCR transformed my kitchen and fixed plumbing issues perfectly. The crew was on time, clean, and the result is stunning. Highly recommended." },
  { name: "Maria L.", role: "Arlington, VA", text: "Burst pipe at 2am — they were here in under an hour. Fast, fair, and friendly. They're our go-to plumber now." },
  { name: "James R.", role: "Bethesda, MD", text: "Full bath remodel finished on schedule and under budget. Quality workmanship from start to finish." },
];

export function Testimonials() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="container-x">
        <div className="mb-12 text-center">
          <span className="font-display text-xs font-bold uppercase tracking-[0.25em] text-primary">Reviews</span>
          <h2 className="mt-3 text-4xl font-bold uppercase text-secondary md:text-5xl">
            Loved by <span className="text-primary">homeowners</span>
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {REVIEWS.map((r) => (
            <figure key={r.name} className="flex flex-col rounded-2xl border bg-card p-7 shadow-soft transition hover:shadow-luxe">
              <div className="mb-3 flex gap-0.5 text-primary">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-primary" />)}
              </div>
              <blockquote className="flex-1 text-foreground/85">"{r.text}"</blockquote>
              <figcaption className="mt-5 border-t pt-4">
                <div className="font-display font-bold uppercase text-secondary">{r.name}</div>
                <div className="text-sm text-muted-foreground">{r.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
