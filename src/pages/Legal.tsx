// File: Legal.tsx
// Purpose: Privacy and terms summary.
import { PageLayout } from "@/components/layout/PageLayout";
import { PageHeader } from "@/components/layout/PageHeader";

const Legal = () => (
  <PageLayout>
    <PageHeader eyebrow="Legal" title="Privacy, terms, and data handling."
      lede="A plain-language summary of how we operate. Full documents available on request." />
    <section className="section">
      <div className="container-page max-w-3xl space-y-8 text-sm leading-relaxed text-muted-foreground">
        <div>
          <h2 className="mb-2 font-display text-2xl text-foreground">Privacy</h2>
          <p>We collect only what we need to deliver the service. We never sell personal data. You can request a full export or deletion at any time.</p>
        </div>
        <div>
          <h2 className="mb-2 font-display text-2xl text-foreground">Terms</h2>
          <p>By using Nama Krityam you agree to use the platform lawfully and not to abuse, reverse engineer, or attempt to compromise the service.</p>
        </div>
        <div>
          <h2 className="mb-2 font-display text-2xl text-foreground">Data residency</h2>
          <p>Customer data is stored in the region you select at workspace creation. We support EU and US regions today.</p>
        </div>
      </div>
    </section>
  </PageLayout>
);

export default Legal;
