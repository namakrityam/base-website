// File: useScrollAnimation.ts
// Purpose: Reusable Framer Motion variants for scroll-triggered reveals.
import type { Variants } from "framer-motion";

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

// Standard viewport options for whileInView reveals
export const viewportOnce = { once: true, amount: 0.2 } as const;
