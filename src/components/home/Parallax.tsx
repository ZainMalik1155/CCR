import bath from "@/assets/bathroom.jpg";

export function Parallax() {
  return (
    <section className="relative bg-cover bg-center bg-fixed py-28 text-white" style={{ backgroundImage: `url(${bath})` }}>
      <div className="absolute inset-0 bg-secondary/85" />
      <div className="container-x relative mx-auto max-w-4xl text-center">
        <h2 className="font-display text-4xl font-bold uppercase leading-tight md:text-6xl">
          Modern kitchens. Luxury baths. <span className="text-primary">Reliable plumbing.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-white/85">
          Whatever you're picturing — we've built it for someone in your zip code.
        </p>
        <a href="/contact" className="mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-8 py-4 font-display text-sm font-bold uppercase tracking-widest text-primary-foreground shadow-orange transition hover:bg-accent">
          Get Your Free Quote
        </a>
      </div>
    </section>
  );
}
