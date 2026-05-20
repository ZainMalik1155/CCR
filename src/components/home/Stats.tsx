const STATS = [
  { value: "3,500+", label: "Projects Completed" },
  { value: "24/7", label: "Emergency Service" },
  { value: "10+", label: "Years Experience" },
  { value: "5.0★", label: "Customer Rating" },
];

export function Stats() {
  return (
    <section className="bg-gradient-dark py-16 text-white">
      <div className="container-x grid gap-8 md:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="text-center">
            <div className="font-display text-5xl font-bold text-primary md:text-6xl">{s.value}</div>
            <div className="mt-2 font-display text-xs uppercase tracking-[0.25em] text-white/70">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
