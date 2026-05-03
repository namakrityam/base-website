// File: Resources.tsx
// Purpose: Library of guides, tutorials, and documentation.
import { motion } from "framer-motion";
import { PageLayout } from "@/components/layout/PageLayout";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import { RESOURCES } from "@/utils/constants";
import { fadeUp, stagger, viewportOnce } from "@/hooks/useScrollAnimation";

const Resources = () => (
  <PageLayout>
    <PageHeader eyebrow="Resources" title="Learn the platform."
      lede="Hands-on guides, tutorials, and reference material to help you ship faster." />
    <section className="section">
      <div className="container-page">
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={viewportOnce}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {RESOURCES.map(({ icon: Icon, category, title }) => (
            <motion.div key={title} variants={fadeUp}>
              <Card className="h-full">
                <div className="flex items-center justify-between">
                  <Icon className="h-5 w-5 text-accent" />
                  <Badge>{category}</Badge>
                </div>
                <h3 className="mt-6 text-lg font-semibold leading-snug">{title}</h3>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  </PageLayout>
);

export default Resources;
