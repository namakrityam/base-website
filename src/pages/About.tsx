// File: About.tsx
// Purpose: Company story, values, and team summary.
import { PageLayout } from "@/components/layout/PageLayout";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/common/Card";

const VALUES = [
  { title: "Engineering rigor", desc: "We measure what matters and ship what works." },
  { title: "Operator empathy", desc: "We've run the systems we now help others build." },
  { title: "Quiet excellence", desc: "We let our work — and our customers — speak for us." },
];

const About = () => (
  <PageLayout>
    <PageHeader eyebrow="About" title="A team of engineers, for engineers."
      lede="Nama Krityam was founded by operators who've shipped at scale and wanted a better platform to do it on." />
    <section className="section">
      <div className="container-page grid gap-6 md:grid-cols-3">
        {VALUES.map((v) => (
          <Card key={v.title}>
            <h3 className="text-lg font-semibold">{v.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
          </Card>
        ))}
      </div>
    </section>
  </PageLayout>
);

export default About;
