// File: MobileMenu.tsx
// Purpose: Slide-down mobile navigation overlay.
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { NAV_LINKS } from "@/utils/constants";
import { Button } from "@/components/common/Button";
import { cn } from "@/lib/utils";

interface Props { open: boolean; onClose: () => void }

export const MobileMenu = ({ open, onClose }: Props) => (
  <AnimatePresence>
    {open && (
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-background md:hidden"
      >
        <div className="container-page flex h-16 items-center justify-between">
          <span className="font-semibold">Menu</span>
          <button aria-label="Close menu" onClick={onClose} className="grid h-10 w-10 place-items-center rounded-full border border-border">
            <X className="h-4 w-4" />
          </button>
        </div>
        <nav className="container-page mt-6 flex flex-col gap-1">
          {NAV_LINKS.map((l) => (
            <NavLink
              key={l.to} to={l.to} onClick={onClose}
              className={({ isActive }) => cn(
                "rounded-xl px-4 py-3 text-base",
                isActive ? "bg-secondary" : "hover:bg-secondary/60",
              )}
            >
              {l.label}
            </NavLink>
          ))}
          <Button asChild className="mt-4"><Link to="/onboarding" onClick={onClose}>Get Started</Link></Button>
        </nav>
      </motion.div>
    )}
  </AnimatePresence>
);
