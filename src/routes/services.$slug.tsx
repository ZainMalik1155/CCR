import { Link, useParams } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { PageHero } from "@/components/PageHero";
import { PageMeta } from "@/components/PageMeta";
import { QuoteForm } from "@/components/home/QuoteForm";
import { Check, ArrowRight } from "lucide-react";
import { SITE } from "@/lib/site";

type ServiceData = {
  title: string;
  tagline: string;
  description: string;
  features: string[];
  image: string;
};

export function ServicePage({ data }: { data: ServiceData }) {
  return (
    <Layout>
      <PageHero eyebrow="Service" title={data.title} subtitle={data.tagline} />
      <section className="bg-background py-20">
        <div className="container-x grid gap-12 md:grid-cols-2 md:items-center">
          <img src={data.image} alt={data.title} loading="lazy" className="rounded-2xl shadow-luxe" />
          <div>
            <h2 className="font-display text-4xl font-bold uppercase text-secondary">
              Why choose CCR for <span className="text-primary">{data.title.toLowerCase()}</span>?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">{data.description}</p>
            <ul className="mt-6 space-y-3">
              {data.features.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-6 w-6 place-items-center rounded-full bg-primary text-white">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  <span className="font-medium">{f}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex gap-3">
              <a href={SITE.phoneHref} className="rounded-md bg-primary px-6 py-3 font-display text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-orange transition hover:bg-accent">
                Call {SITE.phoneDisplay}
              </a>
              <Link to="/contact" className="inline-flex items-center gap-1 rounded-md border-2 border-secondary px-6 py-3 font-display text-sm font-bold uppercase tracking-wider text-secondary transition hover:bg-secondary hover:text-white">
                Get Quote <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <QuoteForm />
    </Layout>
  );
}

// ---------- individual service routes below ----------

import plumber from "@/assets/plumber.jpg";
import bath from "@/assets/bathroom.jpg";
import kitchen from "@/assets/hero-kitchen.jpg";

export const SERVICE_DATA: Record<string, ServiceData> = {
  "emergency-plumbing": {
    title: "Emergency Plumbing",
    tagline: "24/7 rapid response for burst pipes, floods & major leaks.",
    description: "When water is where it shouldn't be, every minute counts. Our emergency crews dispatch around the clock with the tools and parts to shut down disasters and start repair on the spot.",
    features: ["Same-hour dispatch, 24/7/365", "Burst pipe & flood response", "Water damage mitigation", "Live person on every call", "Upfront flat-rate pricing"],
    image: plumber,
  },
  "drain-cleaning": {
    title: "Drain Cleaning",
    tagline: "Hydro-jetting, snaking, and clog elimination — done right.",
    description: "Slow drains, recurring clogs, sewer backups — we diagnose with camera inspection and clear the line for good using commercial-grade equipment.",
    features: ["Video camera diagnostics", "Hydro-jetting", "Mechanical snaking", "Root removal", "90-day clog-free guarantee"],
    image: plumber,
  },
  "pipe-repair": {
    title: "Pipe Repair & Installation",
    tagline: "Re-piping, leak repair, and full upgrades to code.",
    description: "From a single fitting to a whole-home re-pipe, our master plumbers work in copper, PEX, and CPVC. Every joint pressure-tested before we leave.",
    features: ["Whole-home re-pipes", "Slab leak repair", "Copper, PEX & CPVC", "Permit & inspection handling", "Lifetime workmanship warranty"],
    image: plumber,
  },
  "water-heater": {
    title: "Water Heater Installation",
    tagline: "Tank, tankless, and hybrid — installed by certified pros.",
    description: "Cold showers? Rising energy bills? We install, replace, and service every major water heater type, sized right for your home and family.",
    features: ["Tankless conversions", "Same-day swaps available", "Gas, electric & hybrid", "10-year tank warranties", "Energy-efficient upgrades"],
    image: plumber,
  },
  "leak-detection": {
    title: "Leak Detection",
    tagline: "Non-invasive diagnostics with precision tools.",
    description: "Mystery water bill? Damp spots? We use acoustic, thermal, and pressure-test equipment to find leaks without tearing up walls and floors.",
    features: ["Acoustic & thermal imaging", "Pressure testing", "No-dig diagnostics", "Insurance documentation", "Free re-check if needed"],
    image: plumber,
  },
  "shower-remodeling": {
    title: "Shower Remodeling",
    tagline: "Walk-ins, tile work, and frameless glass enclosures.",
    description: "From tub-to-shower conversions to luxury walk-in spa showers, we handle waterproofing, tile, glass, and fixtures — all in one project.",
    features: ["Custom tile design", "Frameless glass enclosures", "Curbless / barrier-free options", "Niches, benches & lighting", "Waterproofing warranty"],
    image: bath,
  },
  "toilet-installation": {
    title: "Toilet Installation",
    tagline: "High-efficiency models, same-day swaps.",
    description: "Upgrade to a comfort-height, low-flow toilet from Toto or Kohler. Old unit hauled away, new one installed and tested same day.",
    features: ["Comfort-height options", "Dual-flush water saving", "ADA-compliant models", "Old toilet disposal included", "1-year install warranty"],
    image: bath,
  },
  "sewer-repair": {
    title: "Sewer Line Repair",
    tagline: "Trenchless options and full sewer replacements.",
    description: "Sewer backups, slow drains across the whole house, foul smells — we offer camera inspection, trenchless lining, and full dig-and-replace when needed.",
    features: ["Trenchless pipe lining", "Camera inspection included", "Root intrusion repair", "Permit handling", "50-year liner warranty"],
    image: plumber,
  },
  "gas-line": {
    title: "Gas Line Services",
    tagline: "Safe install & repair by licensed, certified pros.",
    description: "New gas line for a range, fireplace, or generator? Suspected gas leak? Our licensed gas technicians handle install, repair, and pressure testing safely.",
    features: ["New line installation", "Leak detection & repair", "Pressure testing", "Permit + inspection", "Licensed gas certification"],
    image: kitchen,
  },
};

export default function ServiceSlugPage() {
  const { slug = "" } = useParams();
  const data = SERVICE_DATA[slug];
  if (!data) {
    return (
      <Layout>
        <PageMeta title="Service Not Found | CCR" description="The requested CCR service could not be found." />
        <PageHero eyebrow="Service" title="Not found" subtitle="Try our full services page." />
      </Layout>
    );
  }
  return (
    <>
      <PageMeta title={`${data.title} | CCR Kitchen & Bath`} description={data.tagline} />
      <ServicePage data={data} />
    </>
  );
}
