import { Layout } from "@/components/Layout";
import { PageHero } from "@/components/PageHero";
import { PageMeta } from "@/components/PageMeta";
import kitchen from "@/assets/hero-kitchen.jpg";
import bath from "@/assets/bathroom.jpg";
import kitchen2 from "@/assets/kitchen-2.jpg";
import plumber from "@/assets/plumber.jpg";

const ITEMS = [
  { img: kitchen, t: "Marble Kitchen", a: "Beverly Hills" },
  { img: bath, t: "Spa Bath", a: "Santa Monica" },
  { img: kitchen2, t: "Navy & Brass", a: "Pasadena" },
  { img: plumber, t: "Plumbing Service", a: "Los Angeles" },
  { img: kitchen, t: "Open-Plan Kitchen", a: "Hollywood" },
  { img: bath, t: "Luxury Master Bath", a: "Malibu" },
];

export default function GalleryPage() {
  return (
    <Layout>
      <PageMeta title="Gallery — Recent Projects | CCR" description="Browse real kitchen, bathroom, and plumbing projects from CCR clients." />
      <PageHero eyebrow="Gallery" title="Real projects. Real homes." />
      <section className="bg-background py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((it, i) => (
            <div key={i} className="group overflow-hidden rounded-2xl shadow-soft transition hover:shadow-luxe">
              <img src={it.img} alt={it.t} loading="lazy" className="h-80 w-full object-cover transition group-hover:scale-105" />
              <div className="bg-card p-5">
                <div className="text-xs font-bold uppercase tracking-widest text-accent">{it.a}</div>
                <div className="mt-1 font-bold text-navy">{it.t}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
