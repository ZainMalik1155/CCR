import { Layout } from "@/components/Layout";
import { PageHero } from "@/components/PageHero";
import { PageMeta } from "@/components/PageMeta";
import { Showcase } from "@/components/home/Showcase";
import { Process } from "@/components/home/Process";
import { QuoteForm } from "@/components/home/QuoteForm";

export default function BathroomRemodelingPage() {
  return (
    <Layout>
      <PageMeta title="Bathroom Remodeling | CCR Kitchen & Bath" description="Spa-quality bathroom renovations — walk-in showers, freestanding tubs, custom vanities." />
      <PageHero
        eyebrow="Bathroom Remodeling"
        title="Spa-grade bathrooms, built to last."
        subtitle="Luxury finishes, master craftsmanship, and a process that respects your home and your time."
      />
      <Showcase />
      <Process />
      <QuoteForm />
    </Layout>
  );
}
