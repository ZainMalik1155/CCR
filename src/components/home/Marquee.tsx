const ITEMS = [
  "24/7 Emergency Plumbing",
  "Kitchen Remodeling",
  "Bathroom Renovation",
  "Drain Cleaning",
  "Water Damage Repair",
  "Free Estimates",
];

export function Marquee() {
  return (
    <div className="overflow-hidden border-y bg-secondary py-4 text-white">
      <div className="marquee flex w-max gap-12 whitespace-nowrap font-display text-sm font-bold uppercase tracking-[0.3em]">
        {[...ITEMS, ...ITEMS, ...ITEMS].map((t, i) => (
          <span key={i} className="flex items-center gap-12">
            <span className="text-primary">◆</span>
            <span>{t}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
