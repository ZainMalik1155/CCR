import { Layout } from "@/components/Layout";
import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { Certifications } from "@/components/home/Certifications";
import { About } from "@/components/home/About";
import { Services } from "@/components/home/Services";
import { Stats } from "@/components/home/Stats";
import { Safety } from "@/components/home/Safety";
import { WhatWeDo } from "@/components/home/WhatWeDo";
import { Parallax } from "@/components/home/Parallax";
import { Specialty } from "@/components/home/Specialty";
import { Process } from "@/components/home/Process";
import { Partners } from "@/components/home/Partners";
import { FinancingBanner } from "@/components/home/FinancingBanner";
import { Pricing } from "@/components/home/Pricing";
import { Showcase } from "@/components/home/Showcase";
import { VideoSection } from "@/components/home/VideoSection";
import { WhyUs } from "@/components/home/WhyUs";
import { Testimonials } from "@/components/home/Testimonials";
import { FAQ } from "@/components/home/FAQ";
import { BlogPreview } from "@/components/home/BlogPreview";
import { QuoteForm } from "@/components/home/QuoteForm";
import { ServiceAreas } from "@/components/home/ServiceAreas";
import { CTABanner } from "@/components/home/CTABanner";

export default function HomePage() {
  return (
    <Layout>
      <Hero />
      <Marquee />
      <Certifications />
      <About />
      <Services />
      <Stats />
      <Safety />
      <WhatWeDo />
      <Parallax />
      <Specialty />
      <Process />
      <Partners />
      <FinancingBanner />
      <Pricing />
      <Showcase />
      <VideoSection />
      <WhyUs />
      <Testimonials />
      <FAQ />
      <BlogPreview />
      <QuoteForm />
      <ServiceAreas />
      <CTABanner />
    </Layout>
  );
}
