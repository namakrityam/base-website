// File: Research.tsx
// Purpose: Lists research topics with title and summary.
import { motion } from "framer-motion";
import { PageLayout } from "@/components/layout/PageLayout";
import { PageHeader } from "@/components/layout/PageHeader";
import { RESEARCH } from "@/utils/constants";
import { fadeUp, stagger, viewportOnce } from "@/hooks/useScrollAnimation";

const Research = () => (
  <PageLayout>
    <PageHeader eyebrow="Research" title="Notes from the frontier."
      lede="Technical insights from the teams building security, AI, and infrastructure at scale." />
    <section className="section">
      <div className="container-page">
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={viewportOnce}
          className="grid gap-5 md:grid-cols-2">
          {RESEARCH.map((r) => (
            <motion.article key={r.title} variants={fadeUp}
              className="group rounded-2xl border border-border bg-card p-8 transition-shadow hover:shadow-soft">
              <h3 className="font-display text-2xl">{r.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{r.summary}</p>
              <span className="mt-6 inline-block text-xs font-medium text-accent group-hover:underline">Read insight →</span>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  </PageLayout>
);

export default Research;
