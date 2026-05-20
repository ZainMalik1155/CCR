import { Layout } from "@/components/Layout";
import { PageHero } from "@/components/PageHero";
import { PageMeta } from "@/components/PageMeta";
import { About } from "@/components/home/About";
import { WhyUs } from "@/components/home/WhyUs";
import { Stats } from "@/components/home/Stats";
import { Testimonials } from "@/components/home/Testimonials";

export default function AboutPage() {
  return (
    <Layout>
      <PageMeta title="About CCR — Kitchen, Bath & Plumbing Experts" description="Meet the team behind CCR — licensed remodelers and master plumbers with 10+ years serving homeowners." />
      <PageHero
        eyebrow="About Us"
        title="Built on craft. Run on trust."
        subtitle="A decade of remodeling and plumbing experience, delivered by people who treat your home like their own."
      />
      <About />
      <Stats />
      <WhyUs />
      <Testimonials />
    </Layout>
  );
}
