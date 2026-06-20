import { Link } from "@tanstack/react-router";

type FooterItem = {
  label: string;
  to?: string;
  hash?: string;
  href?: string;
};

export function Footer() {
  const clinicItems: FooterItem[] = [
    { label: "About", to: "/about" },
    { label: "Our Team", to: "/our-team" },
    { label: "Tour", to: "/tour" },
    { label: "Press", to: "/press" },
  ];

  const careItems: FooterItem[] = [
    { label: "Implants", to: "/", hash: "services" },
    { label: "Smile Design", to: "/", hash: "services" },
    { label: "Orthodontics", to: "/", hash: "services" },
    { label: "Whitening", to: "/", hash: "services" },
  ];

  const visitItems: FooterItem[] = [
    { label: "Book", to: "/", hash: "book" },
    { label: "Location", to: "/", hash: "why" }, // assuming why is near location or we link home
    { label: "Hours", to: "/", hash: "why" },
    { label: "WhatsApp", href: "https://wa.me/919121292306" },
  ];

  return (
    <footer className="bg-background py-20 border-t border-border">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:items-start">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-primary text-primary-foreground font-display text-xl">V</span>
              <div>
                <p className="font-display text-lg leading-tight">V.R. Dental Care</p>
                <p className="text-xs text-ink-soft">& Dental Implant Centre</p>
              </div>
            </div>
            <p className="mt-6 max-w-xs text-sm text-ink-soft leading-relaxed">
              A quieter way to do modern dentistry. Built around precision, comfort, and the people we treat like family.
            </p>
          </div>

          <FooterCol title="Clinic" items={clinicItems} />
          <FooterCol title="Care" items={careItems} />
          <FooterCol title="Visit" items={visitItems} />
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-3 border-t border-border pt-8 text-xs text-ink-soft md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} V.R. Dental Care & Dental Implant Centre. All rights reserved.</p>
          <p>Crafted with care.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: FooterItem[] }) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-[0.2em] text-ink-soft">{title}</p>
      <ul className="mt-5 space-y-3 text-sm">
        {items.map((item) => (
          <li key={item.label}>
            {item.href ? (
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="text-ink hover:text-ink-soft transition"
              >
                {item.label}
              </a>
            ) : item.to ? (
              <Link
                to={item.to}
                hash={item.hash}
                className="text-ink hover:text-ink-soft transition"
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-ink-soft">{item.label}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
