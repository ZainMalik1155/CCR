import { Layout } from "@/components/Layout";
import { PageHero } from "@/components/PageHero";
import { PageMeta } from "@/components/PageMeta";
import { QuoteForm } from "@/components/home/QuoteForm";
import { Check, CreditCard, Calendar, Percent } from "lucide-react";

const FEATURES = [
  { icon: Percent, t: "0% Intro APR", d: "On qualifying remodeling projects for up to 18 months." },
  { icon: Calendar, t: "Flexible Terms", d: "12 to 84 month plans to fit any budget." },
  { icon: CreditCard, t: "Quick Approval", d: "Soft credit pull, decision in minutes." },
];

export default function FinancingPage() {
  return (
    <Layout>
      <PageMeta title="Financing — 0% Options on Remodeling | CCR" description="0% financing available on qualifying kitchen and bathroom remodeling projects." />
      <PageHero eyebrow="Financing" title="Build now. Pay over time." subtitle="0% financing available on qualifying remodeling projects." />
      <section className="bg-background py-20">
        <div className="container-x grid gap-6 md:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.t} className="rounded-2xl border bg-card p-7 shadow-soft">
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-lg bg-gradient-orange text-white">
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl font-bold uppercase text-secondary">{f.t}</h3>
              <p className="mt-2 text-muted-foreground">{f.d}</p>
            </div>
          ))}
        </div>
        <div className="container-x mt-12 rounded-2xl bg-muted p-10 text-center">
          <h2 className="font-display text-3xl font-bold uppercase text-secondary md:text-4xl">
            Apply in <span className="text-primary">minutes.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Soft credit check, no impact to your score. Find your rate before you commit.
          </p>
          <ul className="mx-auto mt-6 grid max-w-md gap-2 text-left">
            {["Personal info", "Project amount", "Choose your term", "Get approved"].map((s, i) => (
              <li key={s} className="flex items-center gap-3 text-sm">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-primary font-display text-xs font-bold text-white">{i + 1}</span>
                {s}
              </li>
            ))}
          </ul>
          <a href="/contact" className="mt-8 inline-flex rounded-md bg-primary px-8 py-4 font-display text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-orange transition hover:bg-accent">
            Start Application <Check className="ml-2 h-4 w-4" />
          </a>
        </div>
      </section>
      <QuoteForm />
    </Layout>
  );
}
