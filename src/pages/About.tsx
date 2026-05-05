import { useEffect } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Shield, Cpu, Code2, Globe, ArrowRight, CheckCircle2 } from "lucide-react";

// ─── VALUES ───────────────────────────────────────────────────────────────────
const VALUES = [
  {
    number: "01",
    title: "Secured by Default",
    desc: "We don't treat security as an afterthought. Every line of code is written with a zero-trust mindset, ensuring your architecture is hardened from the first commit."
  },
  {
    number: "02",
    title: "Intelligence-First",
    desc: "We integrate context-aware AI not as a gimmick, but as a core layer that optimizes workflows, automates complex logic, and provides actionable insights."
  },
  {
    number: "03",
    title: "Technical Rigor",
    desc: "Our lab operates with the precision of a research facility. We benchmark, stress-test, and scrutinize every module before it ever reaches a production environment."
  },
  {
    number: "04",
    title: "IP Ownership",
    desc: "Transparency is our foundation. You own 100% of the source code, intellectual property, and documentation we produce. No vendor lock-in, ever."
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const About = () => {
  useEffect(() => {
    document.title = "The Software Laboratory | NAMA Krityam";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "A specialized software development lab bridging the gap between technical research and production-ready AI and cybersecurity systems.");
    }
  }, []);

  return (
    <PageLayout>
      <div className="min-h-screen bg-[#050505] text-white selection:bg-white/10 font-sans">
        
        {/* ── Hero ─────────────────────────────────────────────────────────── */}
        <section className="pt-24 md:pt-36 pb-10 md:pb-20 relative overflow-hidden">
          <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-white/5 rounded-full blur-[140px]" />
          
          <div className="container-page relative z-10">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
              className="max-w-5xl"
            >
              <motion.span
                variants={fadeUp}
                transition={{ duration: 0.5 }}
                className="inline-block text-[10px] md:text-xs font-semibold uppercase tracking-widest text-gray-500 mb-4 md:mb-6"
              >
                The Software Laboratory
              </motion.span>

              <motion.h1
                variants={fadeUp}
                transition={{ duration: 0.5 }}
                className="text-4xl md:text-6xl lg:text-8xl font-display font-semibold leading-[1.05] mb-6 md:mb-8"
              >
                Building the <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white">
                  Secure Systems
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                transition={{ duration: 0.5 }}
                className="text-gray-400 text-base md:text-xl max-w-2xl leading-relaxed mb-8 md:mb-12"
              >
                NAMA Krityam is a specialized software development lab. We bridge the gap between abstract technical research and production-ready applications, focusing exclusively on AI integration and cybersecurity hardening.
              </motion.p>

              <motion.div
                variants={fadeUp}
                transition={{ duration: 0.5 }}
                className="flex flex-wrap gap-4"
              >
                <Link
                  to="/onboarding"
                  className="w-full sm:w-auto px-8 py-3.5 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition-colors text-xs md:text-sm flex items-center justify-center gap-2"
                >
                  Start a Project <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ── Specializations ──────────────────────────────────────────────── */}
        <section className="py-16 md:py-24 border-t border-white/5 relative z-10">
          <div className="container-page">
            <div className="grid md:grid-cols-2 gap-4 md:gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white p-6 md:p-12 rounded-xl text-black flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center mb-6 md:mb-8">
                    <Cpu className="w-5 h-5 md:w-6 md:h-6 text-black" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-display font-semibold mb-4 md:mb-6">AI Development</h2>
                  <p className="text-gray-600 text-sm md:text-lg leading-relaxed mb-6 md:mb-8">
                    We build custom LLM implementations, RAG systems, and ML pipelines that turn proprietary data into a competitive advantage.
                  </p>
                </div>
                <ul className="space-y-2 md:space-y-3 mb-6 md:mb-10">
                  {["Custom LLM Fine-tuning", "RAG System Architecture", "Predictive Analytics", "AI Agent Workflows"].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-[10px] md:text-sm font-medium text-gray-500">
                      <CheckCircle2 className="w-3.5 h-3.5 text-black" /> {item}
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-white p-6 md:p-12 rounded-xl text-black flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center mb-6 md:mb-8">
                    <Shield className="w-5 h-5 md:w-6 md:h-6 text-black" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-display font-semibold mb-4 md:mb-6">Cybersecurity</h2>
                  <p className="text-gray-600 text-sm md:text-lg leading-relaxed mb-6 md:mb-8">
                    We implement zero-trust architectures, end-to-end encryption, and automated scanning to ensure your assets are protected.
                  </p>
                </div>
                <ul className="space-y-2 md:space-y-3 mb-6 md:mb-10">
                  {["Zero-Trust Implementation", "Penetration Testing", "Secure Code Audits", "Incident Response Labs"].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-[10px] md:text-sm font-medium text-gray-500">
                      <CheckCircle2 className="w-3.5 h-3.5 text-black" /> {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── Values ───────────────────────────────────────────────────────── */}
        <section className="py-16 md:py-32 border-t border-white/5 bg-[#0A0A0A]">
          <div className="container-page">
            <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start">
              <div className="md:sticky md:top-32">
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-3 md:mb-4 block">The Lab Ethos</span>
                <h2 className="text-2xl md:text-5xl font-display font-semibold leading-[1.1]">
                  Our principles define every module we deploy.
                </h2>
                <p className="text-gray-400 text-base md:text-lg mt-4 md:mt-8 max-w-md">
                  We operate at the intersection of academic research and industrial-grade software engineering.
                </p>
              </div>

              <div className="space-y-3 md:space-y-6">
                {VALUES.map((val, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="p-6 md:p-8 bg-white rounded-xl text-black border border-gray-100 shadow-sm"
                  >
                    <div className="flex items-center gap-4 mb-4 md:mb-6">
                      <span className="text-3xl md:text-4xl font-display font-black text-black/10 leading-none">{val.number}</span>
                      <h3 className="text-lg md:text-xl font-bold">{val.title}</h3>
                    </div>
                    <p className="text-gray-600 text-xs md:text-sm leading-relaxed">{val.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Closing CTA ──────────────────────────────────────────────────── */}
        <section className="py-16 md:py-32">
          <div className="container-page">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white text-black rounded-xl p-8 md:p-24 text-center relative overflow-hidden border border-gray-100 shadow-sm"
            >
              <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-96 h-64 bg-gray-200 rounded-full blur-3xl opacity-50" />
              
              <h2 className="text-2xl md:text-6xl font-display font-semibold max-w-3xl mx-auto leading-tight mb-4 md:mb-8 relative z-10">
                Ready to secure <br />your intelligent future?
              </h2>
              <p className="text-gray-500 max-w-lg mx-auto text-sm md:text-xl leading-relaxed mb-8 md:mb-12 relative z-10">
                Whether you're building a new AI platform or hardening infrastructure, our lab is ready to assist.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center relative z-10">
                <Link
                  to="/onboarding"
                  className="w-full sm:w-auto px-10 py-4 bg-black text-white font-bold rounded-lg hover:bg-gray-800 transition-colors text-[10px] md:text-xs uppercase tracking-widest flex items-center justify-center"
                >
                  Start a Project
                </Link>
                <Link
                  to="/contact"
                  className="w-full sm:w-auto px-10 py-4 border border-gray-300 text-black font-bold rounded-lg hover:border-gray-500 transition-colors text-[10px] md:text-xs uppercase tracking-widest flex items-center justify-center"
                >
                  Talk to Us
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

      </div>
    </PageLayout>
  );
};

export default About;
