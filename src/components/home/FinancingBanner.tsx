import { CreditCard, ArrowRight } from "lucide-react";

export function FinancingBanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-orange py-14 text-white">
      <div className="container-x relative z-10 flex flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex items-center gap-5">
          <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-white/20 backdrop-blur">
            <CreditCard className="h-8 w-8" />
          </div>
          <div>
            <div className="font-display text-xs font-semibold uppercase tracking-[0.25em] opacity-90">Special Offer</div>
            <h2 className="font-display text-3xl font-bold uppercase leading-tight md:text-4xl">
              0% Financing on Remodeling Projects
            </h2>
            <p className="mt-1 text-sm opacity-90">Easy approval · Flexible terms · No prepayment penalty</p>
          </div>
        </div>
        <a
          href="/financing"
          className="inline-flex items-center gap-2 rounded-md bg-white px-7 py-4 font-display text-sm font-bold uppercase tracking-wider text-accent shadow-luxe transition hover:bg-secondary hover:text-white"
        >
          Apply Now <ArrowRight className="h-4 w-4" />
        </a>
      </div>
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
    </section>
  );
}
