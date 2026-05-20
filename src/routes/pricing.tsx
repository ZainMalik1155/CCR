import { Layout } from "@/components/Layout";
import { PageHero } from "@/components/PageHero";
import { PageMeta } from "@/components/PageMeta";
import { Pricing } from "@/components/home/Pricing";
import { FinancingBanner } from "@/components/home/FinancingBanner";
import { FAQ } from "@/components/home/FAQ";
import { QuoteForm } from "@/components/home/QuoteForm";

export default function PricingPage() {
  return (
    <Layout>
      <PageMeta title="Pricing — Transparent Remodeling & Plumbing Rates | CCR" description="Flat-rate pricing for kitchen remodels, bathroom renovations, and plumbing service. No surprises." />
      <PageHero eyebrow="Pricing" title="Transparent rates. No surprises." subtitle="Flat-rate quotes before any work begins." />
      <Pricing />
      <FinancingBanner />
      <FAQ />
      <QuoteForm />
    </Layout>
  );
}
