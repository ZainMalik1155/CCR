import { Layout } from "@/components/Layout";
import { PageHero } from "@/components/PageHero";
import { PageMeta } from "@/components/PageMeta";
import { ServiceAreas } from "@/components/home/ServiceAreas";
import { QuoteForm } from "@/components/home/QuoteForm";

export default function ServiceAreasPage() {
  return (
    <Layout>
      <PageMeta title="Service Areas — DC Metro Plumbing & Remodeling | CCR" description="We serve Arlington, Alexandria, Fairfax, McLean, Bethesda, DC and more." />
      <PageHero eyebrow="Service Areas" title="Where we work" subtitle="Proudly serving the Greater DC Metro area and Northern Virginia." />
      <ServiceAreas />
      <QuoteForm />
    </Layout>
  );
}
