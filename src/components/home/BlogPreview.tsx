import { Calendar, ArrowRight } from "lucide-react";
import kitchen from "@/assets/hero-kitchen.jpg";
import bath from "@/assets/bathroom.jpg";
import plumber from "@/assets/plumber.jpg";

const POSTS = [
  { img: kitchen, cat: "Kitchen", date: "May 12, 2026", title: "2026 Kitchen Remodeling Trends Homeowners Love" },
  { img: bath, cat: "Bathroom", date: "May 04, 2026", title: "10 Bathroom Upgrade Ideas That Actually Boost Value" },
  { img: plumber, cat: "Plumbing", date: "Apr 28, 2026", title: "The Homeowner's Guide to Plumbing Emergencies" },
];

export function BlogPreview() {
  return (
    <section className="bg-muted py-20 md:py-28">
      <div className="container-x">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-display text-xs font-bold uppercase tracking-[0.25em] text-primary">From The Blog</span>
            <h2 className="mt-3 text-4xl font-bold uppercase text-secondary md:text-5xl">Tips, ideas & guides</h2>
          </div>
          <a href="/blog" className="inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-primary hover:underline">
            View all posts <ArrowRight className="h-4 w-4" />
          </a>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {POSTS.map((p) => (
            <article key={p.title} className="group overflow-hidden rounded-2xl bg-card shadow-soft transition hover:shadow-luxe">
              <div className="overflow-hidden">
                <img src={p.img} alt={p.title} loading="lazy" className="h-56 w-full object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 text-xs">
                  <span className="rounded-full bg-primary/10 px-2.5 py-1 font-display font-bold uppercase tracking-wider text-primary">{p.cat}</span>
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <Calendar className="h-3 w-3" /> {p.date}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold uppercase leading-snug text-secondary transition group-hover:text-primary">
                  {p.title}
                </h3>
                <a href="/blog" className="mt-4 inline-flex items-center gap-1 font-display text-xs font-bold uppercase tracking-wider text-primary">
                  Read More <ArrowRight className="h-3 w-3" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
