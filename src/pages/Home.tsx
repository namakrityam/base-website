import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Play, CheckCircle2, Terminal, Layout, ChevronDown, ArrowRight, ShieldCheck, Cpu, Database, Code2, Clock, Brain } from "lucide-react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { PageLayout } from "@/components/layout/PageLayout";
import { HeroSection } from "@/components/sections/HeroSection";
import { POSTS } from "@/utils/constants";

const Home = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [randomBlogs, setRandomBlogs] = useState<any[]>([]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"]
  });

  const headerOpacity = useTransform(scrollYProgress, [0.8, 0.95], [1, 0]);
  const headerY = useTransform(scrollYProgress, [0.8, 0.95], [0, -30]);

  useEffect(() => {
    const shuffled = [...POSTS].sort(() => 0.5 - Math.random());
    setRandomBlogs(shuffled.slice(0, 3));
  }, []);

  useEffect(() => {
    document.title = "NAMA Krityam | Premium Software Development & AI Laboratory";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "NAMA Krityam is an elite software development lab focusing on secure systems, AI logic integration, and high-performance digital infrastructure.");
    }
  }, []);

  const tabs = [
    {
      title: "Software",
      heading: "Custom Software Development",
      desc: "We build scalable, high-performance applications tailored to your business logic. From enterprise resource planning to consumer-facing mobile apps, our engineering team delivers production-ready code with architectural precision.",
      content: (
        <div className="space-y-6">
          <div className="flex gap-3">
            <div className="px-4 py-2 rounded-full bg-gray-100 border border-gray-200 text-[10px] font-bold text-gray-500 uppercase tracking-tighter">Backend.go</div>
            <div className="px-4 py-2 rounded-full bg-gray-100 border border-gray-200 text-[10px] font-bold text-gray-500 uppercase tracking-tighter">App.tsx</div>
            <div className="w-10 h-8 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center">
              <Code2 className="w-3 h-3 text-blue-600" />
            </div>
          </div>
          <div className="bg-gray-50 border border-gray-100 rounded-2xl p-8 font-mono text-sm leading-relaxed text-gray-800">
            <p className="text-pink-600 font-semibold">package <span className="text-gray-900">main</span></p>
            <p className="mt-2 text-gray-500">func <span className="text-blue-600">DeployCluster</span>(nodes <span className="text-orange-600">int</span>) {'{'}</p>
            <p className="ml-4 text-gray-400">// Initialize distributed system</p>
            <p className="text-gray-800">{'}'}</p>
          </div>
        </div>
      )
    },
    {
      title: "AI Logic",
      heading: "Neural Architectures & AI",
      desc: "Integrate advanced AI capabilities into your workflow. We specialize in LLM fine-tuning, retrieval-augmented generation (RAG), and predictive analytics systems that transform raw data into actionable business intelligence.",
      content: (
        <div className="bg-gray-50 border border-gray-100 rounded-2xl p-8 space-y-4">
          {[
            { name: "LLM Fine-tuning", icon: "🧠", stat: "98% Accuracy" },
            { name: "Agentic Workflows", icon: "🤖", stat: "Automated" },
            { name: "Neural Search", icon: "⚡", stat: "Sub-ms Latency" }
          ].map((item) => (
            <div key={item.name} className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-xl shadow-sm">
              <div className="flex items-center gap-4">
                <span className="text-xl">{item.icon}</span>
                <span className="font-bold text-sm text-gray-900">{item.name}</span>
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full">{item.stat}</span>
            </div>
          ))}
        </div>
      )
    },
    {
      title: "Security",
      heading: "Cyber Security & Zero Trust",
      desc: "Protect your digital assets with enterprise-grade security protocols. We implement Zero Trust architecture, end-to-end encryption, and automated threat detection to ensure your systems remain impenetrable.",
      content: (
        <div className="space-y-4">
          <div className="p-6 bg-gray-900 rounded-2xl border border-white/10 relative overflow-hidden group">
            <div className="absolute inset-0 bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="flex items-center gap-4 relative z-10">
              <ShieldCheck className="w-8 h-8 text-green-500" />
              <div>
                <h4 className="font-bold text-white">System Shield Active</h4>
                <p className="text-xs text-gray-400">Continuous threat monitoring enabled.</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-gray-50 border border-gray-100 rounded-xl text-center">
              <div className="text-2xl font-bold text-gray-900">AES-256</div>
              <div className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">Encryption</div>
            </div>
            <div className="p-4 bg-gray-50 border border-gray-100 rounded-xl text-center">
              <div className="text-2xl font-bold text-gray-900">MFA+</div>
              <div className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">Auth Layer</div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Cloud Ops",
      heading: "Managed Cloud & Scale",
      desc: "Seamlessly deploy and scale your infrastructure. Our DevOps experts handle orchestration, CI/CD pipelines, and high-availability clusters, allowing your team to focus solely on shipping features.",
      content: (
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: "Uptime", val: "99.99%", icon: Cpu },
            { label: "Latency", val: "12ms", icon: Database },
            { label: "Build Time", val: "45s", icon: Play },
            { label: "Clusters", val: "Active", icon: Layout }
          ].map((i) => (
            <div key={i.label} className="bg-gray-50 border border-gray-100 rounded-2xl p-6 flex flex-col justify-between group hover:bg-white hover:shadow-xl transition-all duration-300">
              <div className="flex justify-between items-center mb-4">
                <i.icon className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              </div>
              <div>
                <div className="text-xl font-bold text-gray-900">{i.val}</div>
                <div className="text-[10px] text-gray-400 uppercase tracking-widest">{i.label}</div>
              </div>
            </div>
          ))}
        </div>
      )
    }
  ];

  const faqs = [
    { q: "Do you support custom domains?", a: "Yes, you can easily map any custom domain with automatic SSL provisioning." },
    { q: "What frameworks are supported natively?", a: "We support all modern JavaScript frameworks like React, Next.js, Vue, Nuxt, and more." },
    { q: "Can I deploy Docker containers?", a: "Absolutely. You can deploy any Docker image directly from your registry." },
    { q: "How does billing work?", a: "We use usage-based billing. You only pay for the compute and bandwidth you actually consume." },
    { q: "Do you provide enterprise SLAs?", a: "Yes, our Enterprise plans include 99.99% uptime SLAs and dedicated account managers." },
    { q: "What regions are available for deployment?", a: "You can deploy to over 35 regions globally across NA, EU, and APAC." }
  ];

  const advantageItems = [
    {
      title: "Deterministic AI Logic",
      desc: "We build AI systems that aren't just smart—they're predictable. Production-grade evaluation harnesses for every model we deploy.",
      icon: <Brain className="w-7 h-7" />,
      tag: "LOGIC",
      specs: ["Model-Agnostic", "Real-time Eval"]
    },
    {
      title: "Zero-Trust Foundations",
      desc: "Security isn't a feature; it's our DNA. Every module is architected for maximum resilience against modern threat vectors.",
      icon: <ShieldCheck className="w-7 h-7" />,
      tag: "SECURITY",
      specs: ["AES-256", "MFA+ Integration"]
    },
    {
      title: "Global Edge Network",
      desc: "Sub-second TTFB and distributed edge computing built for the next generation of performance-critical digital tools.",
      icon: <Cpu className="w-7 h-7" />,
      tag: "INFRA",
      specs: ["35+ Regions", "12ms Latency"]
    },
    {
      title: "Resilient Data Layers",
      desc: "Architecting zero-loss database systems that scale infinitely without compromising data integrity or consistency.",
      icon: <Database className="w-7 h-7" />,
      tag: "DATA",
      specs: ["ACID Compliant", "Auto-Scale"]
    },
    {
      title: "Elite Lab Engineering",
      desc: "Direct partnership with senior laboratory engineers who handle your most complex architectural challenges.",
      icon: <Code2 className="w-7 h-7" />,
      tag: "EXPERTISE",
      specs: ["Direct Access", "Code Audit"]
    }
  ];

  return (
    <PageLayout>
      <div className="bg-black text-white selection:bg-white/10">
        <HeroSection />

        {/* Why Choose Nama Krityam ────────────────────────────────────────── */}
        <section className="py-20 md:py-32 relative overflow-hidden bg-black">
          <div className="container-page">
            <div className="text-center mb-8 md:mb-16">
              <h2 className="font-display text-3xl md:text-6xl font-semibold tracking-tight">Why Choose Nama Krityam</h2>
              <p className="mt-4 text-gray-400 text-sm md:text-lg max-w-sm md:max-w-none mx-auto">Leading Software Development, AI, and Cyber Security Solutions.</p>
            </div>

            <div className="max-w-6xl mx-auto">
              {!isMobile ? (
                <>
                  {/* Desktop Tab Navigation */}
                  <div className="flex flex-wrap gap-2 p-1.5 bg-gray-800/40 border border-white/5 rounded-2xl mb-6 relative z-10">
                    {tabs.map((tab, i) => (
                      <button
                        key={tab.title}
                        onClick={() => setActiveTab(i)}
                        className={`flex-1 relative px-6 py-4 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-500 ${activeTab === i ? 'text-black' : 'text-gray-400 hover:text-white'}`}
                      >
                        {activeTab === i && (
                          <motion.div
                            layoutId="activeTabPill"
                            className="absolute inset-0 bg-white rounded-xl shadow-lg"
                            transition={{ type: "spring", bounce: 0.15, duration: 0.6 }}
                          />
                        )}
                        <span className="relative z-10">{tab.title}</span>
                      </button>
                    ))}
                  </div>

                  {/* Desktop Content Card */}
                  <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden p-6 md:p-12 relative min-h-[400px] md:min-h-[450px] flex items-center shadow-[0_40px_100px_-20px_rgba(0,0,0,0.4)]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="flex flex-col lg:flex-row gap-8 md:gap-16 items-center text-left w-full"
                      >
                        <div className="flex-1 space-y-8">
                          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-100 text-[9px] font-bold text-gray-500 uppercase tracking-[0.15em]">
                            Module 0{activeTab + 1}
                          </div>
                          <h3 className="text-3xl md:text-5xl font-display font-semibold tracking-tighter leading-tight text-black">
                            {tabs[activeTab].heading}
                          </h3>
                          <p className="text-gray-600 text-lg font-light leading-relaxed max-w-xl">
                            {tabs[activeTab].desc}
                          </p>
                          <div className="pt-2">
                            <Link to="/services" className="inline-flex items-center gap-2 text-black text-sm font-bold group">
                              View Services <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Link>
                          </div>
                        </div>
                        <div className="flex-1 w-full max-w-lg">
                          {tabs[activeTab].content}
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </>
              ) : (
                /* Mobile Simple Cards Flow */
                <div className="flex flex-col gap-4">
                  {tabs.map((tab, i) => (
                    <motion.div
                      key={tab.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className="bg-white rounded-2xl p-10 border border-gray-100 shadow-xl flex flex-col justify-center"
                    >
                      <div className="space-y-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-100 text-[8px] font-bold text-gray-500 uppercase tracking-[0.15em] w-fit">
                          Module 0{i + 1}
                        </div>
                        <h3 className="text-2xl font-display font-semibold tracking-tighter leading-tight text-black">
                          {tab.heading}
                        </h3>
                        <p className="text-gray-600 text-sm font-light leading-relaxed">
                          {tab.desc}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Our Software Solutions */}
        <section className="section bg-black">
          <div className="container-page text-center">
            <h2 className="font-display text-3xl md:text-5xl font-semibold">Our Software Solutions</h2>
            <p className="mt-4 text-gray-400">A path for every project. High-performance infrastructure tailored to your needs.</p>

            <div className="mt-16 flex lg:grid lg:grid-cols-4 gap-6 overflow-x-auto lg:overflow-x-visible pb-8 lg:pb-0 snap-x snap-mandatory scrollbar-hide px-4 lg:px-0 -mx-4 lg:mx-0">
              {[
                {
                  title: "AI Architecture & Logic",
                  icon: Brain,
                  img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800"
                },
                {
                  title: "Distributed Cloud Systems",
                  icon: Database,
                  img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800"
                },
                {
                  title: "Precision Web Engineering",
                  icon: Code2,
                  img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800"
                },
                {
                  title: "Cyber-Security Protocols",
                  icon: ShieldCheck,
                  img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800"
                }
              ].map((item, i) => (
                <Link 
                  to="/services" 
                  key={i} 
                  className="min-w-[85vw] lg:min-w-0 snap-center rounded-xl md:rounded-2xl border border-white/10 bg-white overflow-hidden text-left hover:border-white/20 transition-all duration-500 flex flex-col group shadow-lg hover:shadow-2xl hover:-translate-y-1"
                >
                  <div className="h-48 md:h-40 w-full overflow-hidden">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                    />
                  </div>
                  <div className="p-6 md:p-6 flex flex-col justify-between flex-1">
                    <div className="flex justify-between items-start">
                      <h3 className="font-bold text-black text-xl md:text-base leading-tight">{item.title}</h3>
                      <div className="h-8 w-8 md:h-8 md:w-8 rounded-full bg-black text-white flex items-center justify-center group-hover:bg-gray-800 transition-colors shrink-0 ml-2">
                        <ArrowUpRight className="h-4 w-4 md:h-4 md:w-4" />
                      </div>
                    </div>
                    <item.icon className="h-8 w-8 md:h-8 md:w-8 text-gray-400 mt-6 md:mt-4 group-hover:text-black transition-colors" />
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-6 mx-auto rounded-xl md:rounded-2xl border border-white/10 bg-white p-6 md:p-12 flex flex-col md:flex-row items-center gap-6 md:gap-8 text-left shadow-xl">
              <div className="w-full md:w-1/3 bg-gray-100 h-40 md:h-48 rounded-xl md:rounded-2xl overflow-hidden relative shadow-inner">
                <img
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800"
                  alt="Consulting"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <div className="flex-1">
                <h3 className="text-xl md:text-3xl font-bold mb-3 md:mb-4 text-black tracking-tighter">Not Sure Which Solution to Choose?</h3>
                <p className="text-gray-500 mb-5 md:mb-6 text-base md:text-lg font-light leading-relaxed">Talk to our experts. We will help you find the perfect architecture for your project.</p>
                <Link to="/contact" className="inline-flex px-6 py-3 md:px-8 md:py-4 bg-black text-white rounded-full text-sm md:text-base font-bold items-center gap-2 hover:bg-gray-800 transition-all shadow-lg hover:shadow-black/20">
                  Consult Experts <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Advanced Layered Card Stack - Side-by-Side Layout */}
        <section ref={sectionRef} className="bg-black relative overflow-visible">
          <div className="container-page">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start">
              {/* Sticky Header - Left Column */}
              <div className="lg:sticky lg:top-40 lg:w-1/3 pt-16 pb-8 lg:py-20 h-fit">
                <motion.div
                  style={{
                    opacity: headerOpacity,
                    y: headerY
                  }}
                >
                  <h2 className="font-display text-4xl md:text-6xl font-semibold tracking-tight mb-6 text-white leading-[1.1]">
                    Advantage
                  </h2>
                  <p className="text-gray-500 text-lg font-light leading-relaxed max-w-sm">
                    NAMA Krityam Laboratory approach ensures that every project is engineered with mathematical precision and elite security standards.
                  </p>
                </motion.div>
              </div>

              {/* Layered Cards Stack - Right Column */}
              <div className="lg:w-2/3 w-full">
                {advantageItems.map((item, i) => (
                  <div key={i} className="lg:sticky lg:top-0 lg:h-screen flex items-center justify-center pointer-events-none mb-8 lg:mb-0">
                    <motion.div
                      initial={isMobile ? { opacity: 0 } : { opacity: 0, y: 100, scale: 0.9 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{
                        duration: 0.8,
                        ease: [0.16, 1, 0.3, 1]
                      }}
                      viewport={{ once: true, margin: "-10%" }}
                      className={`bg-white rounded-2xl border border-gray-100 pointer-events-auto group shadow-lg ${isMobile ? 'p-10 flex flex-col justify-center' : 'p-8 md:p-14 min-h-[350px] lg:h-[460px] w-full flex flex-col justify-center lg:shadow-[0_-40px_80px_-20px_rgba(0,0,0,0.15)]'}`}
                    >
                      {/* Professional Content Grouping */}
                      <div className={`flex flex-col ${isMobile ? 'gap-6' : 'gap-8 md:gap-10'}`}>
                        {/* Top Meta Info */}
                        <div className="flex justify-between items-start">
                          <div className="space-y-3">
                            <div className="text-[10px] font-black tracking-[0.25em] text-black/20 uppercase">0{i + 1} / Advantage</div>
                            <div className="px-3.5 py-1.5 rounded-full bg-black text-white text-[9px] font-black tracking-[0.15em] w-fit shadow-lg shadow-black/10 uppercase">
                              {item.tag}
                            </div>
                          </div>
                          <div className="w-14 h-14 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-black shadow-inner group-hover:scale-110 group-hover:rotate-6 transition-all duration-700 shrink-0">
                            {item.icon}
                          </div>
                        </div>

                        {/* Main Value Proposition */}
                        <div className="space-y-4">
                          <h3 className={`${isMobile ? 'text-2xl' : 'text-2xl md:text-4xl'} font-bold text-black tracking-tighter leading-[1.05]`}>{item.title}</h3>
                          <p className={`text-gray-500 font-medium leading-relaxed ${isMobile ? 'text-sm' : 'text-sm md:text-lg max-w-2xl'}`}>{item.desc}</p>
                        </div>

                        {/* Technical Specs Footer */}
                        <div className="pt-6 border-t border-gray-50 flex flex-wrap gap-4 items-center">
                          {item.specs.map(spec => (
                            <div key={spec} className="flex items-center gap-2">
                              <div className="w-1.5 h-1.5 rounded-full bg-black/10" />
                              <span className="text-[9px] font-bold text-black/40 uppercase tracking-widest">{spec}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Subtle Watermark */}
                      <div className="absolute top-1/2 right-12 -translate-y-1/2 opacity-[0.02] pointer-events-none scale-150">
                        {item.icon}
                      </div>
                    </motion.div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Engineering Chronicles - Blog Section */}
        <section className="py-24 bg-black text-white border-t border-white/5">
          <div className="container-page">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-display font-semibold tracking-tight mb-6">The Engineering Chronicles</h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                A deep-dive into the technical breakthroughs, AI logic, and secure architectures being forged within the NAMA Krityam laboratory.
              </p>
            </div>

            <div className="flex md:grid md:grid-cols-3 gap-6 md:gap-8 overflow-x-auto md:overflow-x-visible pb-8 md:pb-0 snap-x snap-mandatory scrollbar-hide px-4 md:px-0 -mx-4 md:mx-0">
              {randomBlogs.map((p, idx) => (
                <motion.div
                  key={p.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="min-w-[85vw] md:min-w-0 snap-center"
                >
                  <Link
                    to={`/blog/${p.slug}`}
                    className="group flex flex-col bg-white rounded-xl md:rounded-2xl overflow-hidden border border-gray-100 hover:border-black hover:-translate-y-2 transition-all duration-500 h-full shadow-lg hover:shadow-2xl"
                  >
                    <div className="aspect-[16/9] overflow-hidden relative">
                      <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      <div className="absolute top-4 left-4">
                        <span className="px-2 py-0.5 bg-white/90 backdrop-blur-md text-black text-[8px] font-black uppercase tracking-widest rounded shadow-sm border border-gray-100">
                          {p.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-5 md:p-6 flex flex-col flex-1">
                      <div className="flex items-center gap-3 text-gray-400 text-[9px] font-black uppercase tracking-widest mb-3 whitespace-nowrap overflow-hidden">
                        <span>{p.time.replace("Reading time", "READ")}</span>
                        <span className="w-1 h-1 rounded-full bg-gray-200 shrink-0" />
                        <span>{p.date}</span>
                      </div>
                      <h3 className="text-lg md:text-xl font-display font-semibold text-black leading-[1.3] tracking-tight line-clamp-2 mb-4 group-hover:text-gray-700 transition-colors">
                        {p.title}
                      </h3>
                      <div className="mt-auto pt-6 border-t border-gray-50 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-gray-900 flex items-center justify-center text-[10px] font-bold text-white">NK</div>
                          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">NAMA Lab</span>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-gray-300 group-hover:text-black transition-colors" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="mt-16 text-center">
              <Link to="/blog" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black rounded-full font-bold hover:bg-gray-100 transition-all shadow-xl">
                View All Chronicles <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 bg-black border-t border-white/5">
          <div className="container-page">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-display font-semibold mb-6">Frequently Asked</h2>
                <p className="text-gray-400">Everything you need to know about the NAMA Krityam Laboratory ecosystem.</p>
              </div>

              <div className="space-y-4">
                {faqs.map((faq, i) => (
                  <div key={i} className="border border-white/10 rounded-2xl overflow-hidden bg-white/5 hover:bg-white/[0.07] transition-colors">
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full px-8 py-6 flex items-center justify-between text-left"
                    >
                      <span className="font-bold text-white">{faq.q}</span>
                      <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {openFaq === i && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="px-8 pb-6 text-gray-400 text-sm leading-relaxed border-t border-white/5 pt-4">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        {/* Final CTA Section */}
        <section className="py-24 md:py-32 bg-[#080808] relative overflow-hidden">
          {/* Laboratory Background Elements */}
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,#111,transparent)]" />
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          </div>

          <div className="container-page relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="space-y-6 md:space-y-8"
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Initiate Collaboration</span>
                </div>
                
                <h2 className="text-4xl md:text-7xl font-display font-semibold tracking-tighter text-white leading-tight">
                  Start Your <span className="text-gray-500 italic">Project</span>
                </h2>

                <p className="text-gray-400 text-base md:text-xl max-w-xl mx-auto font-light leading-relaxed px-4 md:px-0">
                  Experience the precision of the NAMA Krityam Laboratory. Let's build the future of your software together.
                </p>

                <div className="pt-4 md:pt-8 flex justify-center">
                  <Link 
                    to="/onboarding" 
                    className="w-fit px-8 md:px-10 py-4 bg-white text-black rounded-full font-black text-base md:text-lg hover:bg-gray-100 transition-all shadow-[0_20px_40px_-15px_rgba(255,255,255,0.2)] flex items-center justify-center gap-3 group"
                  >
                    Get Started <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </PageLayout>
  );
};

export default Home;
