// File: Products.tsx
// Purpose: Catalog of tools, grouped by category (Security, Developer, AI).
import { useMemo } from "react";
import { motion } from "framer-motion";
import { PageLayout } from "@/components/layout/PageLayout";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import { PRODUCTS } from "@/utils/constants";
import { fadeUp, stagger, viewportOnce } from "@/hooks/useScrollAnimation";

const Products = () => {
  // Group products by category for sectioned rendering
  const grouped = useMemo(() => {
    return PRODUCTS.reduce<Record<string, typeof PRODUCTS>>((acc, p) => {
      (acc[p.category] ||= []).push(p);
      return acc;
    }, {});
  }, []);

  return (
    <PageLayout>
      <PageHeader eyebrow="Products" title="Tools we use to ship our own work."
        lede="Open enough to extend, opinionated enough to be useful on day one." />
      <section className="section">
        <div className="container-page space-y-16">
          {Object.entries(grouped).map(([cat, items]) => (
            <div key={cat}>
              <div className="mb-6 flex items-center gap-3">
                <h2 className="font-display text-2xl md:text-3xl">{cat}</h2>
                <Badge>{items.length} tools</Badge>
              </div>
              <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={viewportOnce}
                className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map(({ icon: Icon, name, desc }) => (
                  <motion.div key={name} variants={fadeUp}>
                    <Card className="h-full">
                      <Icon className="h-5 w-5 text-accent" />
                      <h3 className="mt-5 text-lg font-semibold">{name}</h3>
                      <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          ))}
        </div>
      </section>
    </PageLayout>
  );
};

export default Products;
