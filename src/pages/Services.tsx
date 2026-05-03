// File: Services.tsx
// Purpose: Lists all services grouped with description and use-case.
import { motion } from "framer-motion";
import { PageLayout } from "@/components/layout/PageLayout";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import { CTASection } from "@/components/sections/CTASection";
import { SERVICES } from "@/utils/constants";
import { fadeUp, stagger, viewportOnce } from "@/hooks/useScrollAnimation";

const Services = () => (
  <PageLayout>
    <PageHeader
      eyebrow="Services"
      title="Embedded teams, on demand."
      lede="Cybersecurity, AI, web engineering, and infrastructure — delivered as senior, accountable squads."
    />
    <section className="section">
      <div className="container-page">
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={viewportOnce} className="grid gap-5 md:grid-cols-2">
          {SERVICES.map(({ icon: Icon, title, desc, useCase, group }) => (
            <motion.div key={title} variants={fadeUp}>
              <Card className="h-full">
                <div className="flex items-start justify-between">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-secondary"><Icon className="h-5 w-5" /></div>
                  <Badge>{group}</Badge>
                </div>
                <h3 className="mt-6 text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
                <div className="mt-5 rounded-xl bg-secondary/60 p-4 text-sm">
                  <span className="font-medium">Use case · </span>
                  <span className="text-muted-foreground">{useCase}</span>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
    <CTASection />
  </PageLayout>
);

export default Services;
