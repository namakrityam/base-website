// File: Onboarding.tsx
// Purpose: Step-based onboarding flow with simple stepper UI.
import { useState } from "react";
import { motion } from "framer-motion";
import { Check, ArrowRight, ArrowLeft } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/common/Button";
import { Card } from "@/components/common/Card";
import { ONBOARDING_STEPS } from "@/utils/constants";
import { cn } from "@/lib/utils";

const Onboarding = () => {
  // Track active step (0-indexed) for the stepper UI
  const [step, setStep] = useState(0);
  const total = ONBOARDING_STEPS.length;
  const Active = ONBOARDING_STEPS[step];

  return (
    <PageLayout>
      <PageHeader eyebrow="Onboarding" title="A guided start in 4 steps."
        lede="Set up your workspace, choose your domain, configure tooling, and start shipping." />
      <section className="section">
        <div className="container-page">
          {/* Stepper */}
          <ol className="mb-10 grid gap-3 sm:grid-cols-4">
            {ONBOARDING_STEPS.map((s, i) => {
              const done = i < step;
              const current = i === step;
              return (
                <li key={s.title}>
                  <button onClick={() => setStep(i)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-2xl border p-4 text-left transition-colors",
                      current ? "border-accent bg-secondary" : done ? "border-border bg-card" : "border-border bg-card hover:bg-secondary/60",
                    )}>
                    <span className={cn(
                      "grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-semibold",
                      done ? "bg-accent text-accent-foreground" : current ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground",
                    )}>
                      {done ? <Check className="h-4 w-4" /> : i + 1}
                    </span>
                    <span className="text-sm font-medium">{s.title}</span>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Active step panel */}
          <motion.div key={step} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
            <Card className="p-8 md:p-12">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-secondary"><Active.icon className="h-6 w-6" /></div>
              <h2 className="mt-6 font-display text-3xl md:text-4xl">Step {step + 1} — {Active.title}</h2>
              <p className="mt-3 max-w-xl text-muted-foreground">{Active.desc}</p>
              <div className="mt-8 flex justify-between">
                <Button variant="outline" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
                  <ArrowLeft className="h-4 w-4" /> Back
                </Button>
                <Button onClick={() => setStep((s) => Math.min(total - 1, s + 1))} disabled={step === total - 1}>
                  Next <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Onboarding;
