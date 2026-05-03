// File: Footer.tsx
// Purpose: Site footer with grouped links and brand mark.
import { Link } from "react-router-dom";
import { BRAND, FOOTER_LINKS } from "@/utils/constants";

export const Footer = () => (
  <footer className="border-t border-border bg-secondary/40">
    <div className="container-page py-16">
      <div className="grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 font-semibold">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground text-sm">{BRAND.short}</span>
            {BRAND.name}
          </div>
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">{BRAND.tagline}</p>
        </div>
        {FOOTER_LINKS.map((g) => (
          <div key={g.group}>
            <h4 className="mb-4 text-sm font-semibold">{g.group}</h4>
            <ul className="space-y-2">
              {g.items.map((i) => (
                <li key={i.to}>
                  <Link to={i.to} className="text-sm text-muted-foreground hover:text-foreground">{i.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row md:items-center">
        <span>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</span>
        <Link to="/legal" className="hover:text-foreground">Privacy & Terms</Link>
      </div>
    </div>
  </footer>
);
