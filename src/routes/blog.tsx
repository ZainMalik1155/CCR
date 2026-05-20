import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { PageHero } from "@/components/PageHero";
import { PageMeta } from "@/components/PageMeta";
import { Calendar, ArrowRight } from "lucide-react";
import kitchen from "@/assets/hero-kitchen.jpg";
import bath from "@/assets/bathroom.jpg";
import plumber from "@/assets/plumber.jpg";
import kitchen2 from "@/assets/kitchen-2.jpg";

const POSTS = [
  { slug: "kitchen-trends-2026", img: kitchen, cat: "Kitchen", date: "May 12, 2026", title: "2026 Kitchen Remodeling Trends Homeowners Love" },
  { slug: "bathroom-value-upgrades", img: bath, cat: "Bathroom", date: "May 04, 2026", title: "10 Bathroom Upgrade Ideas That Actually Boost Value" },
  { slug: "plumbing-emergency-guide", img: plumber, cat: "Plumbing", date: "Apr 28, 2026", title: "The Homeowner's Guide to Plumbing Emergencies" },
  { slug: "remodel-cost-usa", img: kitchen2, cat: "Cost", date: "Apr 14, 2026", title: "What a Kitchen Remodel Really Costs in 2026" },
  { slug: "fixture-buying-guide", img: bath, cat: "Buying Guide", date: "Apr 02, 2026", title: "Choosing Faucets: Kohler vs Moen vs Delta" },
  { slug: "winter-pipe-protection", img: plumber, cat: "Maintenance", date: "Mar 18, 2026", title: "Protect Your Pipes This Winter — A Quick Guide" },
];

export default function BlogPage() {
  return (
    <Layout>
      <PageMeta title="Blog — Remodeling & Plumbing Tips | CCR" description="Expert tips on kitchen remodeling, bathroom upgrades, and home plumbing." />
      <PageHero eyebrow="Blog" title="Ideas, guides & how-tos" subtitle="Smart tips from our master remodelers and plumbers." />
      <section className="bg-background py-20">
        <div className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {POSTS.map((p) => (
            <article key={p.slug} className="group overflow-hidden rounded-2xl bg-card shadow-soft transition hover:shadow-luxe">
              <img src={p.img} alt={p.title} loading="lazy" className="h-56 w-full object-cover transition duration-700 group-hover:scale-105" />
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
                <Link to="/blog" className="mt-4 inline-flex items-center gap-1 font-display text-xs font-bold uppercase tracking-wider text-primary">
                  Read More <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </Layout>
  );
}
