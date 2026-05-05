import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { ArrowRight, CheckCircle2, ChevronDown } from "lucide-react";

// ─── SERVICE DATA ─────────────────────────────────────────────────────────────
const SERVICE_CATEGORIES = ["All", "Software Development", "AI Development", "Cybersecurity"];

const SERVICES = [
  {
    category: "Software Development",
    title: "Custom Web Applications",
    description: "High-performance, scalable web apps built with modern frameworks for seamless user experiences.",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=800&auto=format&fit=crop",
  },
  {
    category: "Software Development",
    title: "Mobile App Development",
    description: "Premium cross-platform mobile solutions delivering native performance on both iOS and Android.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=800&auto=format&fit=crop",
  },
  {
    category: "Software Development",
    title: "API & Infrastructure",
    description: "Robust backend architectures and secure APIs built to handle enterprise-level scale and traffic.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop",
  },
  {
    category: "Software Development",
    title: "UI/UX Design",
    description: "User-centric design systems and interactive prototypes that bridge the gap between vision and reality.",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=800&auto=format&fit=crop",
  },
  {
    category: "AI Development",
    title: "AI Chatbots & Assistants",
    description: "Intelligent, context-aware AI agents designed to automate customer support and internal workflows.",
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?q=80&w=800&auto=format&fit=crop",
  },
  {
    category: "AI Development",
    title: "Machine Learning Models",
    description: "Custom ML models trained on your proprietary data for predictive analytics and automation.",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop",
  },
  {
    category: "AI Development",
    title: "Data Intelligence",
    description: "Transforming raw data into actionable insights through advanced AI-powered analytics tools.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
  },
  {
    category: "AI Development",
    title: "LLM & RAG Systems",
    description: "Advanced retrieval-augmented generation systems for precise and grounded enterprise AI solutions.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800&auto=format&fit=crop",
  },
  {
    category: "Cybersecurity",
    title: "Security Audits",
    description: "Comprehensive penetration testing and vulnerability assessments to keep your digital assets safe.",
    image: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=800&auto=format&fit=crop",
  },
  {
    category: "Cybersecurity",
    title: "Enterprise Hardening",
    description: "Implementing zero-trust architectures and secure coding standards across your entire organization.",
    image: "https://images.unsplash.com/photo-1562813733-b31f71025d54?q=80&w=800&auto=format&fit=crop",
  },
  {
    category: "Cybersecurity",
    title: "Compliance Readiness",
    description: "Helping you navigate GDPR, ISO 27001, and SOC 2 frameworks with ease and precision.",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=800&auto=format&fit=crop",
  },
  {
    category: "Cybersecurity",
    title: "Incident Response",
    description: "Rapid containment and forensic investigation services to minimize downtime during a security breach.",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=800&auto=format&fit=crop",
  },
];

const PROCESS = [
  { step: "01", title: "Discovery Call", desc: "We start with a focused 30-minute call to understand your goals, constraints, and timeline." },
  { step: "02", title: "Proposal & Scoping", desc: "We send you a clear proposal with deliverables, milestones, pricing, and a realistic timeline — no fluff." },
  { step: "03", title: "Build & Iterate", desc: "We build in short sprints with regular check-ins, demos, and your feedback woven into every cycle." },
  { step: "04", title: "Launch & Handover", desc: "We deploy your product, hand over all code and documentation, and provide post-launch support." },
];

const TRUST = [
  "No long-term contracts required",
  "Dedicated project manager on every engagement",
  "Weekly progress updates and live demos",
  "Source code and IP fully owned by you",
  "Post-delivery support included",
  "NDAs available on request",
];

const Services = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    document.title = "Engineering Services | NAMA Krityam Software Laboratory";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Expert software development, AI logic integration, and cybersecurity audits tailored for modern infrastructure.");
    }
  }, []);

  const filtered = activeCategory === "All"
    ? SERVICES
    : SERVICES.filter(s => s.category === activeCategory);

  return (
    <PageLayout>

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="pt-24 md:pt-36 pb-12 md:pb-20 relative overflow-hidden">
        <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-white/5 rounded-full blur-[140px]" />
        <div className="container-page relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block text-[10px] md:text-xs font-semibold uppercase tracking-widest text-gray-500 mb-4 md:mb-6">What We Build</span>
            <h1 className="text-3xl md:text-6xl lg:text-7xl font-display font-semibold leading-[1.05] max-w-5xl mb-6 md:mb-8">
              Professional services<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white">Real results</span>
            </h1>
            <p className="text-gray-400 text-base md:text-xl max-w-2xl leading-relaxed mb-8 md:mb-12">
              From custom web apps to AI integrations and cybersecurity audits — we deliver end-to-end software solutions that are built to last.
            </p>

            <div className="flex flex-wrap gap-4 md:gap-6 text-xs md:text-sm text-gray-500 font-medium">
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-gray-400" /> 50+ projects delivered</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-gray-400" /> 3 specialist tracks</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-gray-400" /> IP fully owned by you</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Category Filter + Service Cards ───────────────────────────────── */}
      <section className="pb-28">
        <div className="container-page">

          {/* Filter Section — High Fidelity Dropdown */}
          <div className="mb-10 md:mb-14">
            <div className="md:hidden relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="w-full bg-[#111] border border-white/20 text-white rounded-xl px-5 py-4 flex items-center justify-between transition-all hover:border-white group"
              >
                <div className="flex flex-col items-start">
                  <span className="text-[8px] font-black uppercase tracking-[0.2em] text-gray-500 mb-1">Select Archive</span>
                  <span className="text-sm font-bold">{activeCategory}</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                  <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                </div>
              </button>

              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 8, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute top-full left-0 right-0 z-[999] bg-[#111] border border-white/20 rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
                  >
                    <div className="p-2 space-y-1">
                      {SERVICE_CATEGORIES.map((cat) => (
                        <button
                          key={cat}
                          onClick={() => {
                            setActiveCategory(cat);
                            setIsDropdownOpen(false);
                          }}
                          className={`w-full px-5 py-4 text-left text-[10px] font-black uppercase tracking-widest transition-all rounded-xl border border-transparent ${
                            activeCategory === cat 
                              ? 'bg-white text-black border-white' 
                              : 'text-gray-300 hover:bg-white/5 hover:text-white hover:border-white/10'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Desktop Filter tabs */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="hidden md:flex flex-wrap gap-3"
            >
              {SERVICE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2.5 rounded-lg text-sm font-medium border transition-colors ${
                    activeCategory === cat
                      ? "bg-white text-black border-white"
                      : "bg-transparent text-gray-400 border-gray-800 hover:text-white hover:border-gray-600"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </motion.div>
          </div>

          {/* Cards grid — Standardized Rounding */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((service) => (
                <motion.div
                  key={service.title}
                  layout
                  initial={{ opacity: 0, scale: 0.93 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.93 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white text-black rounded-xl overflow-hidden flex flex-col group"
                >
                  {/* Image */}
                  <div className="aspect-[16/9] overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Body */}
                  <div className="p-6 md:p-7 flex flex-col flex-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">{service.category}</span>
                    <h3 className="text-xl font-semibold leading-tight mb-6 md:mb-8 text-black">{service.title}</h3>

                    <Link
                      to="/onboarding"
                      className="flex items-center justify-between w-full px-5 py-3.5 bg-black text-white text-sm font-semibold rounded-lg hover:bg-gray-800 transition-colors group/btn mt-auto"
                    >
                      Start Project
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ── Process ───────────────────────────────────────────────────────── */}
      <section className="py-20 md:py-24 border-t border-gray-800">
        <div className="container-page">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12 md:mb-16"
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-4 block">How We Work</span>
            <h2 className="text-2xl md:text-4xl font-display font-semibold max-w-xl leading-snug">
              A simple, transparent process — from idea to launch.
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-0 md:gap-8 relative">
            <div className="hidden md:block absolute top-7 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent pointer-events-none" />

            {PROCESS.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="relative pt-0 md:pt-0 mb-8 md:mb-0"
              >
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-[#111] border border-gray-800 flex items-center justify-center mb-5 md:mb-6 text-sm font-bold text-white font-mono relative z-10">
                  {step.step}
                </div>
                <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trust signals ─────────────────────────────────────────────────── */}
      <section className="py-20 md:py-24 border-t border-gray-800">
        <div className="container-page">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-4 block">Why Us</span>
              <h2 className="text-2xl md:text-4xl font-display font-semibold leading-snug mb-6">
                We treat your project like it's our own product.
              </h2>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                We've been on both sides — as founders who've shipped products and as developers who've built for clients. We know what it takes to bridge the gap between a great idea and a great product. Our engagements are built on transparency, accountability, and craft.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 gap-3 md:gap-4"
            >
              {TRUST.map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-4 bg-[#111] border border-gray-800 rounded-xl">
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-black" />
                  </div>
                  <span className="font-medium text-xs md:text-sm text-gray-200">{item}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Final CTA ─────────────────────────────────────────────────────── */}
      <section className="py-20 md:py-24 border-t border-gray-800">
        <div className="container-page">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white text-black rounded-xl p-10 md:p-20 text-center relative overflow-hidden"
          >
            <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-96 h-64 bg-gray-200 rounded-full blur-3xl opacity-50" />
            <h2 className="text-2xl md:text-5xl font-display font-semibold max-w-2xl mx-auto leading-tight mb-4 md:mb-6 relative z-10">
              Have a project in mind?
            </h2>
            <p className="text-gray-500 text-sm md:text-base max-w-md mx-auto leading-relaxed mb-8 md:mb-10 relative z-10">
              Tell us what you're building. We'll get back to you within 24 hours with a tailored plan and honest estimate.
            </p>
            <div className="flex flex-col md:flex-row gap-3 md:gap-4 justify-center relative z-10">
              <Link
                to="/onboarding"
                className="px-8 py-3.5 bg-black text-white font-semibold rounded-lg hover:bg-gray-800 transition-colors text-sm inline-flex items-center justify-center gap-2"
              >
                Start a Project <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="px-8 py-3.5 border border-gray-300 text-black font-semibold rounded-lg hover:border-gray-500 transition-colors text-sm inline-flex items-center justify-center"
              >
                Talk to Us First
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </PageLayout>
  );
};

export default Services;
