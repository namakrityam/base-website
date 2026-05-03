// File: Home.tsx
// Purpose: Homepage composing hero, capabilities, featured services/products, research, metrics, CTA.
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { PageLayout } from "@/components/layout/PageLayout";
import { HeroSection } from "@/components/sections/HeroSection";
import { FeatureSection } from "@/components/sections/FeatureSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { CTASection } from "@/components/sections/CTASection";
import { Card } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import { SERVICES, PRODUCTS, RESEARCH } from "@/utils/constants";
import { fadeUp, stagger, viewportOnce } from "@/hooks/useScrollAnimation";

const Home = () => (
  <PageLayout>
    <HeroSection />
    <FeatureSection />

    {/* Featured services */}
    <section className="section bg-secondary/40">
      <div className="container-page">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <span className="eyebrow mb-3">Services</span>
            <h2 className="font-display text-3xl md:text-5xl">Built for teams that ship</h2>
          </div>
          <Link to="/services" className="hidden items-center gap-1 text-sm font-medium hover:text-accent md:inline-flex">
            All services <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={viewportOnce} className="grid gap-5 md:grid-cols-2">
          {SERVICES.slice(0, 4).map(({ icon: Icon, title, desc, group }) => (
            <motion.div key={title} variants={fadeUp}>
              <Card className="h-full">
                <div className="flex items-start justify-between">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-secondary"><Icon className="h-5 w-5" /></div>
                  <Badge>{group}</Badge>
                </div>
                <h3 className="mt-6 text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>

    {/* Featured products */}
    <section className="section">
      <div className="container-page">
        <div className="mb-10">
          <span className="eyebrow mb-3">Products</span>
          <h2 className="font-display text-3xl md:text-5xl">Tools we ship ourselves</h2>
        </div>
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={viewportOnce} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.slice(0, 6).map(({ icon: Icon, name, desc, category }) => (
            <motion.div key={name} variants={fadeUp}>
              <Card className="h-full">
                <Icon className="h-5 w-5 text-accent" />
                <div className="mt-5 flex items-center gap-2">
                  <h3 className="text-lg font-semibold">{name}</h3>
                  <Badge>{category}</Badge>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>

    {/* Research highlights */}
    <section className="section bg-surface-dark text-surface-dark-foreground">
      <div className="container-page">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 text-xs text-white/60">Research</span>
            <h2 className="mt-4 font-display text-3xl md:text-5xl">Publishing what we learn</h2>
          </div>
          <Link to="/research" className="hidden items-center gap-1 text-sm hover:text-accent md:inline-flex">
            All research <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {RESEARCH.slice(0, 3).map((r) => (
            <article key={r.title} className="rounded-2xl border border-white/10 p-6">
              <h3 className="text-lg font-semibold">{r.title}</h3>
              <p className="mt-2 text-sm text-white/60">{r.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <StatsSection />
    <CTASection />
  </PageLayout>
);

export default Home;
