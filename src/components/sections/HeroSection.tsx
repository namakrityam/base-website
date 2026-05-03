// File: HeroSection.tsx
// Purpose: Homepage hero — heading, supporting copy, CTAs, and code preview visual.
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/common/Button";
import { fadeUp, stagger } from "@/hooks/useScrollAnimation";

export const HeroSection = () => (
  <section className="relative overflow-hidden bg-hero">
    <div className="container-page pt-20 pb-12 md:pt-28">
      <motion.div initial="hidden" animate="visible" variants={stagger} className="mx-auto max-w-3xl text-center">
        <motion.span variants={fadeUp} className="eyebrow mb-6">
          <Sparkles className="h-3.5 w-3.5" /> Now in public beta
        </motion.span>
        <motion.h1 variants={fadeUp} className="font-display text-5xl leading-[1.02] md:text-7xl">
          Engineering the<br />next internet.
        </motion.h1>
        <motion.p variants={fadeUp} className="mx-auto mt-6 max-w-xl text-base text-muted-foreground md:text-lg">
          Nama Krityam is a technology platform for teams building serious software —
          security, AI, web, and infrastructure under one roof.
        </motion.p>
        <motion.div variants={fadeUp} className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button asChild size="lg"><Link to="/onboarding">Start building <ArrowRight className="h-4 w-4" /></Link></Button>
          <Button asChild size="lg" variant="outline"><Link to="/services">Explore services</Link></Button>
        </motion.div>
      </motion.div>

      {/* Code preview mock */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="mx-auto mt-14 max-w-4xl"
      >
        <div className="overflow-hidden rounded-2xl border border-border bg-surface-dark text-surface-dark-foreground shadow-soft">
          <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            <span className="ml-3 text-xs text-white/40">~/nk/agent.ts</span>
          </div>
          <pre className="overflow-x-auto p-6 text-[12px] leading-relaxed text-white/80 md:text-sm">
{`import { Agent, tool } from "@nk/atlas";

// Define an evaluated, tool-using agent
const ops = new Agent({
  model: "nk-pro",
  tools: [tool.search(), tool.deploy()],
  evals: ["latency", "groundedness"],
});

await ops.run("Roll out v1.42 to staging.");`}
          </pre>
        </div>
      </motion.div>
    </div>
  </section>
);
