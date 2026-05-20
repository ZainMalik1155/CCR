import { Link, useLocation } from "react-router-dom";
import { Phone, Mail, MapPin, Menu, X, ChevronDown } from "lucide-react";
import { useState } from "react";
import { NAV, SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
import logo from "@/assets/logo-ccr.png";


export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <StickyCall />
      <FloatingQuote />
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <>
      {/* Top bar */}
      <div className="bg-secondary py-2 text-xs text-secondary-foreground">
        <div className="container-x flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-4">
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3 w-3" />
              {SITE.serviceArea}
            </span>
            <a href={SITE.emailHref} className="hidden items-center gap-1.5 transition hover:text-primary md:flex">
              <Mail className="h-3 w-3" />
              {SITE.email}
            </a>
          </div>
          <a href={SITE.phoneHref} className="flex items-center gap-1.5 font-semibold transition hover:text-primary">
            <Phone className="h-3 w-3" />
            {SITE.phoneDisplay}
          </a>
        </div>
      </div>

      {/* Main nav */}
      <header className="sticky top-0 z-50 bg-background/95 shadow-md backdrop-blur">
        <div className="container-x flex items-center justify-between gap-4 py-3">
          <Link to="/" className="flex shrink-0 items-center gap-3" aria-label="CCR Kitchen & Bath — Home">
            <img src={logo} alt="CCR Kitchen & Bath logo" width={56} height={56} className="h-14 w-14 object-contain" />
            <div className="leading-tight">
              <div className="font-display text-xl font-bold tracking-tight">
                CCR <span className="text-primary">Kitchen & Bath</span>
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Remodeling · Plumbing Experts
              </div>
            </div>
          </Link>


          {/* Desktop nav */}
          <nav className="hidden items-center xl:flex">
            {NAV.map((item) =>
              "children" in item && item.children ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <Link
                    to={item.path}
                    className={cn(
                      "flex items-center gap-1 px-3 py-2 font-display text-sm font-semibold tracking-wide transition hover:text-primary",
                      pathname.startsWith("/services") || pathname.startsWith("/kitchen") || pathname.startsWith("/bathroom")
                        ? "text-primary" : "text-foreground"
                    )}
                  >
                    {item.label} <ChevronDown className="h-3 w-3" />
                  </Link>
                  {servicesOpen && (
                    <div className="absolute left-0 top-full z-50 min-w-[260px] rounded-lg border bg-background py-3 shadow-2xl">
                      {item.children.map((c) => (
                        <Link
                          key={c.path}
                          to={c.path}
                          className="block px-4 py-2 text-sm transition hover:bg-primary hover:text-primary-foreground"
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.label}
                  to={item.path}
                  className={cn(
                    "px-3 py-2 font-display text-sm font-semibold tracking-wide transition hover:text-primary",
                    pathname === item.path ? "text-primary" : "text-foreground"
                  )}
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              to="/contact"
              className="hidden rounded-md bg-primary px-4 py-2.5 font-display text-sm font-bold tracking-wide text-primary-foreground transition hover:bg-accent sm:inline-flex"
            >
              FREE QUOTE
            </Link>
            <a
              href={SITE.phoneHref}
              className="hidden items-center gap-1.5 rounded-md bg-secondary px-4 py-2.5 font-display text-sm font-bold tracking-wide text-secondary-foreground transition hover:bg-secondary/80 md:inline-flex"
            >
              <Phone className="h-4 w-4" /> CALL
            </a>
            <button className="grid h-10 w-10 place-items-center rounded-md border xl:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {open && (
          <div className="max-h-[80vh] space-y-1 overflow-y-auto border-t bg-background px-4 py-4 xl:hidden">
            {NAV.map((item) =>
              "children" in item && item.children ? (
                <div key={item.label}>
                  <button
                    onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                    className="flex w-full items-center justify-between py-2 font-display font-semibold transition hover:text-primary"
                  >
                    {item.label}
                    <ChevronDown className={cn("h-4 w-4 transition-transform", mobileServicesOpen && "rotate-180")} />
                  </button>
                  {mobileServicesOpen && item.children.map((c) => (
                    <Link
                      key={c.path}
                      to={c.path}
                      onClick={() => setOpen(false)}
                      className="block py-1.5 pl-4 text-sm text-muted-foreground hover:text-primary"
                    >
                      {c.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link
                  key={item.label}
                  to={item.path}
                  onClick={() => setOpen(false)}
                  className="block py-2 font-display font-semibold hover:text-primary"
                >
                  {item.label}
                </Link>
              )
            )}
            <div className="mt-3 flex flex-col gap-2 border-t pt-3">
              <a href={SITE.phoneHref} className="rounded-md bg-secondary px-4 py-3 text-center font-display font-bold text-secondary-foreground">
                <Phone className="mr-1 inline h-4 w-4" /> {SITE.phoneDisplay}
              </a>
              <Link to="/contact" onClick={() => setOpen(false)} className="rounded-md bg-primary px-4 py-3 text-center font-display font-bold text-primary-foreground">
                FREE QUOTE
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}

function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container-x grid grid-cols-1 gap-10 py-16 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="mb-4 flex items-center gap-3">
            <img src={logo} alt="CCR Kitchen & Bath logo" width={64} height={64} loading="lazy" className="h-16 w-16 rounded-md bg-white/95 p-1 object-contain" />
            <div className="leading-tight">
              <div className="font-display text-2xl font-bold">CCR <span className="text-primary">Kitchen & Bath</span></div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70">Remodeling · Plumbing</div>
            </div>
          </div>

          <p className="mb-4 max-w-sm text-sm opacity-80">
            The DC Metro's trusted source for kitchen remodeling, bathroom renovation, and 24/7 plumbing — built on 10+ years of craft and honest pricing.
          </p>
          <div className="grid max-w-xs grid-cols-3 gap-2 text-center text-[10px] font-semibold uppercase tracking-wider opacity-80">
            <span className="rounded border border-white/15 px-2 py-1.5">Licensed</span>
            <span className="rounded border border-white/15 px-2 py-1.5">Insured</span>
            <span className="rounded border border-white/15 px-2 py-1.5">BBB A+</span>
            <span className="rounded border border-white/15 px-2 py-1.5">EPA Cert.</span>
            <span className="rounded border border-white/15 px-2 py-1.5">5★ Rated</span>
            <span className="rounded border border-white/15 px-2 py-1.5">24/7</span>
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-display text-lg font-bold text-primary">SERVICES</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/kitchen-remodeling" className="transition hover:text-primary">Kitchen Remodeling</Link></li>
            <li><Link to="/bathroom-remodeling" className="transition hover:text-primary">Bathroom Remodeling</Link></li>
            <li><Link to="/services/emergency-plumbing" className="transition hover:text-primary">Emergency Plumbing</Link></li>
            <li><Link to="/services/drain-cleaning" className="transition hover:text-primary">Drain Cleaning</Link></li>
            <li><Link to="/services/water-heater" className="transition hover:text-primary">Water Heaters</Link></li>
            <li><Link to="/services/leak-detection" className="transition hover:text-primary">Leak Detection</Link></li>
            <li><Link to="/services/sewer-repair" className="transition hover:text-primary">Sewer Line Repair</Link></li>
            <li><Link to="/services/gas-line" className="transition hover:text-primary">Gas Line Services</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-display text-lg font-bold text-primary">COMPANY</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="transition hover:text-primary">About Us</Link></li>
            <li><Link to="/gallery" className="transition hover:text-primary">Project Gallery</Link></li>
            <li><Link to="/videos" className="transition hover:text-primary">Videos</Link></li>
            <li><Link to="/pricing" className="transition hover:text-primary">Pricing</Link></li>
            <li><Link to="/financing" className="transition hover:text-primary">Financing</Link></li>
            <li><Link to="/blog" className="transition hover:text-primary">Blog</Link></li>
            <li><Link to="/service-areas" className="transition hover:text-primary">Service Areas</Link></li>
            <li><Link to="/contact" className="transition hover:text-primary">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-display text-lg font-bold text-primary">CONTACT</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-primary" />
              <a href={SITE.phoneHref} className="transition hover:text-primary">{SITE.phoneDisplay}</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-primary" />
              <a href={SITE.emailHref} className="break-all transition hover:text-primary">{SITE.email}</a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>{SITE.address}</span>
            </li>
            <li className="mt-3 text-xs opacity-70">
              {SITE.license}<br />24/7 Emergency Service
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/20">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-4 text-xs opacity-60 md:flex-row">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p>Privacy Policy · Terms of Service · Sitemap</p>
        </div>
      </div>
    </footer>
  );
}

function StickyCall() {
  return (
    <a
      href={SITE.phoneHref}
      className="fixed inset-x-4 bottom-4 z-50 flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-4 font-display text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-orange md:hidden"
    >
      <Phone className="h-5 w-5" /> Call Now · {SITE.phoneDisplay}
    </a>
  );
}

function FloatingQuote() {
  return (
    <a
      href="/contact"
      className="fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 rotate-180 rounded-l-lg bg-accent px-3 py-5 font-display text-xs font-bold uppercase tracking-[0.25em] text-accent-foreground shadow-orange transition hover:bg-primary md:block"
      style={{ writingMode: "vertical-rl" }}
    >
      <span className="inline-block rotate-180">Instant Free Quote</span>
    </a>
  );
}
