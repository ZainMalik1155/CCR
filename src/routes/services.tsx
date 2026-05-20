import { Layout } from "@/components/Layout";
import { PageHero } from "@/components/PageHero";
import { PageMeta } from "@/components/PageMeta";
import { Services } from "@/components/home/Services";
import { Process } from "@/components/home/Process";
import { QuoteForm } from "@/components/home/QuoteForm";

export default function ServicesPage() {
  return (
    <Layout>
      <PageMeta title="Services — Plumbing, Kitchen & Bath Remodeling | CCR" description="From emergency plumbing to full remodels — twelve services, one trusted team." />
      <PageHero eyebrow="Services" title="Everything for your home." subtitle="Twelve specialties, one accountable crew." />
      <Services />
      <Process />
      <QuoteForm />
    </Layout>
  );
}
