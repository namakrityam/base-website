// File: Blog.tsx
// Purpose: List of recent posts.
import { motion } from "framer-motion";
import { PageLayout } from "@/components/layout/PageLayout";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/common/Card";
import { POSTS } from "@/utils/constants";
import { fadeUp, stagger, viewportOnce } from "@/hooks/useScrollAnimation";

const Blog = () => (
  <PageLayout>
    <PageHeader eyebrow="Blog" title="Field notes from the team."
      lede="Engineering essays, product updates, and lessons from production." />
    <section className="section">
      <div className="container-page">
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={viewportOnce}
          className="grid gap-5 md:grid-cols-3">
          {POSTS.map((p) => (
            <motion.div key={p.title} variants={fadeUp}>
              <Card className="h-full">
                <span className="text-xs text-muted-foreground">{p.date}</span>
                <h3 className="mt-3 font-display text-xl">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.excerpt}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  </PageLayout>
);

export default Blog;
