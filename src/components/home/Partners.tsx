const BRANDS = ["Kohler", "Moen", "Delta", "IKEA Kitchen", "American Standard", "Toto", "Grohe", "Rohl"];

export function Partners() {
  return (
    <section className="border-y bg-background py-14">
      <div className="container-x">
        <div className="mb-8 text-center">
          <span className="font-display text-xs font-bold uppercase tracking-[0.25em] text-primary">Trusted Partners</span>
          <h2 className="mt-2 text-2xl font-bold uppercase text-secondary md:text-3xl">We install only premium brands</h2>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 md:grid-cols-8">
          {BRANDS.map((b) => (
            <div
              key={b}
              className="flex h-16 items-center justify-center rounded-md border bg-muted px-4 font-display text-sm font-bold uppercase tracking-wider text-secondary/70 transition hover:border-primary hover:text-primary"
            >
              {b}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
