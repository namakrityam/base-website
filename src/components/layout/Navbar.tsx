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
    <>
      <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="sticky pt-2 top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur-xl"
    >
      <div className="container-page flex h-16 items-center justify-between">
        {/* Brand mark */}
        <Link to="/" className="flex items-center gap-2">
          <span
            className="text-xl md:text-2xl font-bold text-white tracking-tight"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            नमा कृत्यम्
          </span>
        </Link>

        {/* Desktop nav - Centered Pill */}
        <nav className="hidden items-center md:flex bg-white/10 rounded-full px-1 py-1 border border-white/10">
          {NAV_LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  isActive ? "bg-white text-black" : "text-white/70 hover:text-white hover:bg-white/5",
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="hidden sm:inline-flex bg-white text-black hover:bg-white/90 rounded-full px-6">
            <Link to="/onboarding">Get started</Link>
          </Button>
          <button
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className="md:hidden grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white"
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </div>

    </motion.header>
    <MobileMenu open={open} onClose={() => setOpen(false)} />
  </>
);
};
