import { Layout } from "@/components/Layout";
import { PageHero } from "@/components/PageHero";
import { PageMeta } from "@/components/PageMeta";
import { Showcase } from "@/components/home/Showcase";
import { Process } from "@/components/home/Process";
import { QuoteForm } from "@/components/home/QuoteForm";

export default function KitchenRemodelingPage() {
  return (
    <Layout>
      <PageMeta title="Kitchen Remodeling | CCR Kitchen & Bath" description="Full-service kitchen remodeling — design, build, install. Custom cabinetry, stone counters, premium fixtures." />
      <PageHero
        eyebrow="Kitchen Remodeling"
        title="Your dream kitchen, delivered."
        subtitle="From layout to last detail — we design and build kitchens that feel as good as they look."
      />
      <Showcase />
      <Process />
      <QuoteForm />
    </Layout>
  );
}
