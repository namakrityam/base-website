// File: Navbar.tsx
// Purpose: Top navigation with logo, route links, active highlighting, and mobile menu trigger.
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu } from "lucide-react";
import { motion } from "framer-motion";
import { BRAND, NAV_LINKS } from "@/utils/constants";
import { Button } from "@/components/common/Button";
import { MobileMenu } from "./MobileMenu";
import { cn } from "@/lib/utils";

export const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur-xl"
    >
      <div className="container-page flex h-16 items-center justify-between">
        {/* Brand mark */}
        <Link to="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground text-sm">{BRAND.short}</span>
          <span className="hidden sm:inline text-base">{BRAND.name}</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                cn(
                  "rounded-full px-3.5 py-2 text-sm transition-colors",
                  isActive ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground",
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" variant="primary" className="hidden sm:inline-flex">
            <Link to="/onboarding">Get Started</Link>
          </Button>
          <button
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className="md:hidden grid h-10 w-10 place-items-center rounded-full border border-border"
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </div>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </motion.header>
  );
};
