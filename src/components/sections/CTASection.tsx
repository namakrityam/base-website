// File: CTASection.tsx
// Purpose: Final call-to-action block on the homepage.
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/common/Button";

export const CTASection = () => (
  <section className="section">
    <div className="container-page">
      <div className="overflow-hidden rounded-2xl bg-surface-dark p-10 text-center text-surface-dark-foreground md:p-16">
        <h2 className="font-display text-3xl md:text-5xl">Start building with Nama Krityam</h2>
        <p className="mx-auto mt-4 max-w-xl text-white/60">
          Spin up a workspace in minutes. No credit card required.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button asChild size="lg" variant="accent"><Link to="/onboarding">Get started <ArrowRight className="h-4 w-4" /></Link></Button>
          <Button asChild size="lg" variant="ghost" className="text-white hover:bg-white/10"><Link to="/contact">Talk to sales</Link></Button>
        </div>
      </div>
    </div>
  </section>
);
