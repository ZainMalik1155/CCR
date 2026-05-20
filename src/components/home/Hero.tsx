import { Phone, Star, ShieldCheck, Award } from "lucide-react";
import { motion } from "motion/react";
import hero from "@/assets/hero-kitchen.jpg";
import heroVideo from "@/assets/stock/hero-construction-real.mp4";
import { SITE } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <video
        className="absolute inset-0 -z-10 h-full w-full object-cover"
        poster={hero}
        autoPlay
        muted
        loop
        playsInline
        aria-label="Home remodeling crew working on a real construction project"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>
      <div className="absolute inset-0 -z-10 bg-gradient-hero" />

      <div className="container-x flex min-h-[680px] flex-col justify-center py-24 text-white md:py-32">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-sm border border-white/20 bg-white/10 px-4 py-1.5 backdrop-blur">
            <Star className="h-3.5 w-3.5 fill-primary text-primary" />
            <span className="font-display text-xs font-semibold uppercase tracking-[0.25em]">Rated 5.0 on Google</span>
          </div>
          <h1 className="font-display text-6xl font-bold uppercase leading-[0.95] text-balance md:text-8xl">
            Your Home.
            <br />
            <span className="text-primary">Our Craft.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/85 md:text-xl">
            Expert kitchen remodeling, bathroom renovation, and 24/7 plumbing — trusted by homeowners across the DC Metro for over a decade.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="/contact" className="inline-flex items-center gap-2 rounded-md bg-primary px-7 py-4 font-display text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-orange transition hover:bg-accent">
              Get Free Quote →
            </a>
            <a href={SITE.phoneHref} className="inline-flex items-center gap-2 rounded-md bg-accent px-7 py-4 font-display text-sm font-bold uppercase tracking-wider text-accent-foreground transition hover:brightness-110">
              <Phone className="h-4 w-4" /> Call {SITE.phoneDisplay}
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-6 text-sm">
            <Badge icon={<ShieldCheck className="h-4 w-4" />} text="Licensed & Insured" />
            <Badge icon={<Award className="h-4 w-4" />} text="10+ Years Experience" />
            <Badge icon={<Star className="h-4 w-4 fill-primary text-primary" />} text="5-Star Rated" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Badge({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-center gap-2 text-white/90">
      <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-primary">{icon}</span>
      <span className="font-display font-semibold uppercase tracking-wider">{text}</span>
    </div>
  );
}
