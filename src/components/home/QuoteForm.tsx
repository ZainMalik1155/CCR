import { useState } from "react";
import { Phone, MapPin, Mail } from "lucide-react";
import { SITE } from "@/lib/site";
import { toast } from "sonner";

const SERVICES = ["Kitchen Remodeling", "Bathroom Remodeling", "Emergency Plumbing", "Drain Cleaning", "Water Heater", "Other"];

export function QuoteForm() {
  const [loading, setLoading] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Request received! We'll call you within 1 hour.");
      (e.target as HTMLFormElement).reset();
    }, 700);
  }

  return (
    <section id="quote" className="bg-secondary py-20 text-white md:py-28">
      <div className="container-x grid gap-12 md:grid-cols-2 md:items-start">
        <div>
          <span className="font-display text-xs font-bold uppercase tracking-[0.25em] text-primary">Get a Quote</span>
          <h2 className="mt-3 text-4xl font-bold uppercase md:text-5xl">
            Let's build something <span className="text-primary">beautiful.</span>
          </h2>
          <p className="mt-5 text-lg text-white/80">Tell us about your project. We'll call you within the hour with next steps and a free estimate.</p>

          <div className="mt-10 space-y-5">
            <Item icon={<Phone />} title="Call us anytime" sub={SITE.phoneDisplay} href={SITE.phoneHref} />
            <Item icon={<Mail />} title="Email us" sub={SITE.email} href={SITE.emailHref} />
            <Item icon={<MapPin />} title="Service area" sub={SITE.serviceArea} />
          </div>
        </div>

        <form onSubmit={onSubmit} className="rounded-2xl bg-card p-7 text-foreground shadow-luxe md:p-9">
          <h3 className="font-display text-2xl font-bold uppercase text-secondary">Request Free Estimate</h3>
          <p className="mt-1 text-sm text-muted-foreground">No obligation. No spam.</p>

          <div className="mt-6 space-y-4">
            <Field name="name" label="Full name" placeholder="Jane Doe" required />
            <Field name="phone" label="Phone" placeholder={SITE.phoneDisplay} type="tel" required />
            <Field name="address" label="Address" placeholder="123 Main St" />
            <div>
              <label className="mb-1.5 block font-display text-xs font-bold uppercase tracking-wider text-muted-foreground">Service</label>
              <select name="service" className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm">
                {SERVICES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block font-display text-xs font-bold uppercase tracking-wider text-muted-foreground">Message</label>
              <textarea name="message" rows={3} className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm" placeholder="Tell us about your project..." />
            </div>
          </div>

          <button type="submit" disabled={loading} className="mt-6 w-full rounded-md bg-primary px-6 py-4 font-display text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-orange transition hover:bg-accent disabled:opacity-60">
            {loading ? "Sending..." : "Get My Free Estimate"}
          </button>
        </form>
      </div>
    </section>
  );
}

function Field({ label, name, ...props }: { label: string; name: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block font-display text-xs font-bold uppercase tracking-wider text-muted-foreground">{label}</label>
      <input id={name} name={name} className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm" {...props} />
    </div>
  );
}

function Item({ icon, title, sub, href }: { icon: React.ReactNode; title: string; sub: string; href?: string }) {
  const Comp = href ? "a" : "div";
  return (
    <Comp href={href} className="group flex items-start gap-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-white/10 text-primary">{icon}</span>
      <div>
        <div className="font-display text-xs font-bold uppercase tracking-widest text-white/60">{title}</div>
        <div className={href ? "text-lg font-semibold text-white group-hover:text-primary" : "text-lg font-semibold text-white"}>{sub}</div>
      </div>
    </Comp>
  );
}
