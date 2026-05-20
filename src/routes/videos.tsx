import { Layout } from "@/components/Layout";
import { PageHero } from "@/components/PageHero";
import { PageMeta } from "@/components/PageMeta";
import { VideoSection } from "@/components/home/VideoSection";

export default function VideosPage() {
  return (
    <Layout>
      <PageMeta title="Videos — Watch Our Remodeling & Plumbing Work | CCR" description="Timelapse remodels, plumbing demos, and bathroom transformations." />
      <PageHero eyebrow="Videos" title="See the craft in motion" subtitle="Project timelapses, repair demos, and finished walk-throughs." />
      <VideoSection />
      <VideoSection />
    </Layout>
  );
}
