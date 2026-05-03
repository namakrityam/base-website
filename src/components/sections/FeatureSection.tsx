// File: FeatureSection.tsx
// Purpose: Grid of core capabilities with icon + title + description.
import { motion } from "framer-motion";
import { CAPABILITIES } from "@/utils/constants";
import { Card } from "@/components/common/Card";
import { fadeUp, stagger, viewportOnce } from "@/hooks/useScrollAnimation";

export const FeatureSection = () => (
  <section className="section">
    <div className="container-page">
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <span className="eyebrow mb-4">Capabilities</span>
        <h2 className="font-display text-3xl md:text-5xl">Everything you need, in one platform</h2>
        <p className="mt-4 text-muted-foreground">Modular building blocks that play well together — adopt one, or run the whole stack.</p>
      </div>
      <motion.div
        variants={stagger} initial="hidden" whileInView="visible" viewport={viewportOnce}
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {CAPABILITIES.map(({ icon: Icon, title, desc }) => (
          <motion.div key={title} variants={fadeUp}>
            <Card tone="dark" className="h-full">
              <Icon className="h-6 w-6 text-accent" />
              <h3 className="mt-6 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-white/60">{desc}</p>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);
