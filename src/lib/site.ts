export const SITE = {
  name: "CCR Kitchen & Bath Remodeling Experts",
  short: "CCR Kitchen & Bath",
  phone: "7037852062",
  phoneDisplay: "(703) 785-2062",
  phoneHref: "tel:+17037852062",
  email: "info@ccrkitchenbath.us",
  emailHref: "mailto:info@ccrkitchenbath.us",
  tagline: "Expert Kitchen, Bathroom & Plumbing Solutions",
  serviceArea: "Northern Virginia · DC Metro · Maryland",
  address: "Serving the Greater DC Metro Area",
  license: "Licensed · Bonded · Insured",
};

export const SERVICES = [
  { label: "Kitchen Remodeling", path: "/kitchen-remodeling" },
  { label: "Bathroom Remodeling", path: "/bathroom-remodeling" },
  { label: "Emergency Plumbing", path: "/services/emergency-plumbing" },
  { label: "Drain Cleaning", path: "/services/drain-cleaning" },
  { label: "Pipe Repair", path: "/services/pipe-repair" },
  { label: "Water Heater Installation", path: "/services/water-heater" },
  { label: "Leak Detection", path: "/services/leak-detection" },
  { label: "Shower Remodeling", path: "/services/shower-remodeling" },
  { label: "Toilet Installation", path: "/services/toilet-installation" },
  { label: "Sewer Line Repair", path: "/services/sewer-repair" },
  { label: "Gas Line Services", path: "/services/gas-line" },
] as const;

export const NAV = [
  { label: "HOME", path: "/" as const },
  { label: "ABOUT", path: "/about" as const },
  { label: "SERVICES", path: "/services" as const, children: SERVICES },
  { label: "GALLERY", path: "/gallery" as const },
  { label: "VIDEOS", path: "/videos" as const },
  { label: "PRICING", path: "/pricing" as const },
  { label: "FINANCING", path: "/financing" as const },
  { label: "BLOG", path: "/blog" as const },
  { label: "AREAS", path: "/service-areas" as const },
  { label: "CONTACT", path: "/contact" as const },
];
