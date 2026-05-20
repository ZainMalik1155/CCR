import { Layout } from "@/components/Layout";
import { PageHero } from "@/components/PageHero";
import { PageMeta } from "@/components/PageMeta";
import { QuoteForm } from "@/components/home/QuoteForm";
import { ServiceAreas } from "@/components/home/ServiceAreas";

export default function ContactPage() {
  return (
    <Layout>
      <PageMeta title="Contact CCR — Free Estimates 24/7" description="Call (703) 785-2062 or request a free estimate online. 24/7 emergency plumbing." />
      <PageHero eyebrow="Contact" title="Let's talk about your project." subtitle="Call, text, or request a free estimate — we respond within the hour." />
      <QuoteForm />
      <ServiceAreas />
    </Layout>
  );
}
