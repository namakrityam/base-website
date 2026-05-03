// File: StatsSection.tsx
// Purpose: Numerical proof points displayed as large cards.
import { motion } from "framer-motion";
import { METRICS } from "@/utils/constants";
import { fadeUp, stagger, viewportOnce } from "@/hooks/useScrollAnimation";

export const StatsSection = () => (
  <section className="section bg-secondary/40">
    <div className="container-page">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <h2 className="font-display text-3xl md:text-5xl">The numbers speak for themselves</h2>
        <p className="mt-4 text-muted-foreground">Built and trusted by teams shipping critical software every day.</p>
      </div>
      <motion.div
        variants={stagger} initial="hidden" whileInView="visible" viewport={viewportOnce}
        className="grid gap-5 md:grid-cols-3"
      >
        {METRICS.map((m) => (
          <motion.div key={m.label} variants={fadeUp}
            className="rounded-2xl border border-border bg-card p-8 text-center shadow-card">
            <div className="font-display text-5xl text-primary">{m.value}</div>
            <p className="mt-3 text-sm text-muted-foreground">{m.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);
