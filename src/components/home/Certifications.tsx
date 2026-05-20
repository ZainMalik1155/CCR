import { ShieldCheck, Award, Leaf, FileCheck, Building2 } from "lucide-react";

const CERTS = [
  { icon: ShieldCheck, label: "Licensed Contractor" },
  { icon: Leaf, label: "EPA Certified" },
  { icon: Award, label: "BBB A+ Rated" },
  { icon: FileCheck, label: "OSHA Compliant" },
  { icon: Building2, label: "Local Authority Approved" },
];

export function Certifications() {
  return (
    <section className="border-y bg-muted py-10">
      <div className="container-x">
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-5">
          {CERTS.map((c) => (
            <div key={c.label} className="flex flex-col items-center gap-2 text-center">
              <div className="grid h-12 w-12 place-items-center rounded-full bg-background text-primary shadow-soft">
                <c.icon className="h-6 w-6" />
              </div>
              <span className="font-display text-xs font-bold uppercase tracking-wider text-secondary">
                {c.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
