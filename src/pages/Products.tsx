import { useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSearchParams, Link } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { PRODUCTS } from "@/utils/constants";
import { ArrowRight, ExternalLink, Box, Rocket, ArrowLeft, Shield, Zap, Globe, Code2 } from "lucide-react";

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedSlug = searchParams.get("view");
  const activeCategory = searchParams.get("cat") || "Tools";

  const selectedProduct = useMemo(() =>
    PRODUCTS.find(p => p.slug === selectedSlug),
    [selectedSlug]);

  const filtered = PRODUCTS.filter(p => p.category === activeCategory);

  useEffect(() => {
    if (selectedProduct) {
      document.body.style.overflow = "hidden";
      document.title = `${selectedProduct.name} | NAMA Krityam Products`;
    } else {
      document.body.style.overflow = "unset";
      document.title = "NAMA Krityam Products | Internal Tools & Startups";
    }
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", selectedProduct
        ? selectedProduct.desc
        : "Discover high-performance internal tools and innovative startups built by NAMA Krityam Software Laboratory.");
    }
  }, [selectedProduct]);

  const setView = (slug: string | null) => {
    if (slug) {
      searchParams.set("view", slug);
    } else {
      searchParams.delete("view");
    }
    setSearchParams(searchParams);
  };

  const setCategory = (cat: string) => {
    searchParams.set("cat", cat);
    setSearchParams(searchParams);
  };

  return (
    <PageLayout>
      <div className="min-h-screen bg-[#050505] text-white selection:bg-white/10 font-sans">

        {/* ── Main View ────────────────────────────────────────────────── */}
        <div className={selectedProduct ? "opacity-20 blur-md pointer-events-none transition-all duration-700 scale-95" : "transition-all duration-700"}>

          {/* Hero */}
          <section className="pt-24 md:pt-36 pb-12 md:pb-20 relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-white/[0.02] rounded-full blur-[120px] pointer-events-none" />
            <div className="container-page relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <span className="inline-block text-[10px] md:text-xs font-semibold uppercase tracking-widest text-gray-500 mb-4 md:mb-6">Product Studio</span>
                <h1 className="text-3xl md:text-6xl lg:text-7xl font-display font-semibold leading-[1.05] max-w-5xl mb-6 md:mb-8">
                  Internal Tools &<br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white">Ventures Lab</span>
                </h1>
                <p className="text-gray-400 text-base md:text-xl max-w-2xl leading-relaxed mb-8 md:mb-12">
                  We build products that solve our own problems first. What starts as a technical solution often grows into an independent startup.
                </p>

                <div className="flex flex-wrap gap-6 text-sm text-gray-500 font-medium">
                  <span className="flex items-center gap-2"><Shield className="w-4 h-4 text-gray-400" /> Production tested</span>
                  <span className="flex items-center gap-2"><Zap className="w-4 h-4 text-gray-400" /> High-performance</span>
                  <span className="flex items-center gap-2"><Globe className="w-4 h-4 text-gray-400" /> Globally scalable</span>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Catalog Toggle */}
          <section className="pb-24 border-t border-white/5 pt-12 md:pt-16">
            <div className="container-page">
              <div className="grid grid-cols-2 gap-3 md:gap-6 mb-12 md:mb-16">
                <button
                  onClick={() => setCategory("Tools")}
                  className={`p-4 md:p-10 rounded-xl border transition-all text-left relative overflow-hidden group ${activeCategory === "Tools"
                    ? "bg-white text-black border-white"
                    : "bg-[#0A0A0A] text-white border-white/20 hover:border-white/40"
                    }`}
                >
                  <div className="relative z-10 flex flex-col h-full">
                    <div className="flex items-center justify-between md:block mb-3 md:mb-0">
                      <h3 className="text-sm md:text-2xl font-semibold md:mb-2">Tools</h3>
                      <Box className={`w-5 h-5 md:w-10 md:h-10 ${activeCategory === "Tools" ? "text-black/40" : "text-white/30"} md:absolute md:bottom-10 md:right-10`} />
                    </div>
                    <p className={`${activeCategory === "Tools" ? "text-gray-600" : "text-gray-500"} text-[10px] md:text-sm leading-relaxed max-w-xs`}>
                      Utilities built to streamline our engineering workflows.
                    </p>
                  </div>
                </button>

                <button
                  onClick={() => setCategory("Startups")}
                  className={`p-4 md:p-10 rounded-xl border transition-all text-left relative overflow-hidden group ${activeCategory === "Startups"
                    ? "bg-white text-black border-white"
                    : "bg-[#0A0A0A] text-white border-white/20 hover:border-white/40"
                    }`}
                >
                  <div className="relative z-10 flex flex-col h-full">
                    <div className="flex items-center justify-between md:block mb-3 md:mb-0">
                      <h3 className="text-sm md:text-2xl font-semibold md:mb-2">Startups</h3>
                      <Rocket className={`w-5 h-5 md:w-10 md:h-10 ${activeCategory === "Startups" ? "text-black/40" : "text-white/30"} md:absolute md:bottom-10 md:right-10`} />
                    </div>
                    <p className={`${activeCategory === "Startups" ? "text-gray-600" : "text-gray-500"} text-[10px] md:text-sm leading-relaxed max-w-xs`}>
                      Independent companies born in the Forge.
                    </p>
                  </div>
                </button>
              </div>

              {/* Product Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <AnimatePresence mode="popLayout">
                  {filtered.map((product) => (
                    <motion.div
                      key={product.name}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      className="group bg-white text-black rounded-xl overflow-hidden flex flex-col hover:shadow-2xl transition-all duration-500 border border-gray-100"
                    >
                      <div className="aspect-[16/10] overflow-hidden relative">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                      </div>
                      <div className="p-7 md:p-8 flex flex-col flex-1">
                        <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3 tracking-tight">{product.name}</h3>
                        <p className="text-gray-500 text-[13px] md:text-sm leading-relaxed mb-8 line-clamp-2">{product.desc}</p>
                        <div className="grid grid-cols-2 gap-3 mt-auto">
                          <button
                            onClick={() => setView(product.slug)}
                            className="flex items-center justify-center py-3.5 border border-black text-black text-[10px] font-black uppercase tracking-widest rounded-lg hover:bg-black hover:text-white transition-all"
                          >
                            Explore
                          </button>
                          <a
                            href={product.preview} target="_blank" rel="noopener noreferrer"
                            className="flex items-center justify-center py-3.5 bg-black text-white text-[10px] font-black uppercase tracking-widest rounded-lg hover:bg-gray-800 transition-all"
                          >
                            Live App <ArrowRight className="w-3 h-3 ml-1" />
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </section>

          {/* Technical Bedrock */}
          <section className="py-32 bg-[#0A0A0A] border-y border-white/5">
            <div className="container-page">
              <div className="grid lg:grid-cols-2 gap-20 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  <h2 className="text-3xl md:text-5xl font-display font-semibold mb-6 md:mb-8">Built on a <br /><span className="text-gray-600">Shared Foundation.</span></h2>
                  <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-8 md:mb-10">
                    We don't start from scratch. Every tool and startup inherits a battle-tested core designed for security, performance, and instant global scale.
                  </p>
                  <div className="space-y-4">
                    {[
                      { icon: Code2, t: "Type-Safe Core", d: "Strictly typed architectures using Rust and TypeScript for maximum reliability." },
                      { icon: Shield, t: "Hardened Security", d: "Enterprise-grade security protocols baked into every product layer." },
                      { icon: Zap, t: "Optimized Performance", d: "Sub-millisecond processing and ultra-lightweight delivery." }
                    ].map((item, i) => (
                      <div key={i} className="flex gap-5 p-6 rounded-xl bg-white/[0.02] border border-white/5">
                        <item.icon className="w-5 h-5 text-white shrink-0 mt-1" />
                        <div>
                          <h4 className="font-bold text-sm mb-1">{item.t}</h4>
                          <p className="text-gray-500 text-xs leading-relaxed">{item.d}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
                <div className="relative group/glow">
                  <div className="aspect-square bg-[#0D0D0D] rounded-xl border border-white/5 overflow-hidden group/img relative transition-all duration-500 group-hover/glow:border-white/20 group-hover/glow:shadow-[0_0_50px_rgba(255,255,255,0.1)]">
                    <img
                      src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&auto=format&fit=crop"
                      alt="Technical Bedrock"
                      className="w-full h-full object-cover opacity-80 group-hover/img:opacity-100 group-hover/img:scale-105 transition-all duration-700 bg-gray-900"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />

                    {/* Floating Tech Labels */}
                    <div className="absolute inset-0 flex flex-wrap gap-2 p-6 items-end justify-start">
                      {["Rust", "TypeScript", "Go", "AI/ML"].map((tech) => (
                        <span key={tech} className="px-3 py-1.5 bg-white/10 backdrop-blur-md border border-white/10 rounded-lg text-[10px] font-bold uppercase tracking-widest text-white/80 transition-all duration-300 hover:bg-white hover:text-black">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-[100px] group-hover/glow:bg-white/10 transition-colors duration-500" />
                </div>
              </div>
            </div>
          </section>

          {/* Lifecycle Timeline */}
          <section className="py-24 md:py-32">
            <div className="container-page">
              <div className="text-center max-w-2xl mx-auto mb-16">
                <h2 className="text-3xl md:text-5xl font-display font-semibold mb-6">Our Studio Lifecycle.</h2>
                <p className="text-gray-500 text-sm md:text-base">The journey from internal tool to global startup.</p>
              </div>

              <div className="grid md:grid-cols-3 gap-6 md:gap-8">
                {[
                  { step: "01", t: "Identify Friction", d: "If it slows us down, we build a solution to eliminate it permanently." },
                  { step: "02", t: "Stress Test", d: "Tools are hardened in our own production environments until they are bulletproof." },
                  { step: "03", t: "Scale & Spin-out", d: "High-impact tools are launched as independent ventures for the world to use." }
                ].map((item, i) => (
                  <div key={i} className="bg-[#0A0A0A] hover:bg-white p-8 md:p-10 rounded-xl border border-white/20 hover:border-white transition-all duration-500 group flex flex-col cursor-default">
                    <div className="text-4xl font-display font-black text-white/30 group-hover:text-black/20 transition-colors duration-500 mb-6">{item.step}</div>
                    <h3 className="text-xl font-bold mb-3 text-white group-hover:text-black transition-colors duration-500">{item.t}</h3>
                    <p className="text-gray-200 text-sm leading-relaxed group-hover:text-gray-600 transition-colors duration-500">{item.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Contact CTA */}
          <section className="py-32 border-t border-white/5">
            <div className="container-page text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white text-black rounded-xl p-16 md:p-24 relative overflow-hidden"
              >
                <div className="relative z-10">
                  <h2 className="text-4xl md:text-6xl font-display font-semibold mb-8 tracking-tight leading-none">Join the Ecosystem.</h2>
                  <p className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
                    Build on our bedrock or use our tools to power your next big thing.
                  </p>
                  <Link to="/contact" className="px-10 py-5 bg-black text-white text-xs font-bold uppercase tracking-widest rounded-lg hover:scale-105 transition-transform inline-flex items-center gap-3">
                    Talk to the Forge <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            </div>
          </section>

        </div>

        {/* ── Detail Overlay ── */}
        <AnimatePresence>
          {selectedProduct && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-[#050505]/98 backdrop-blur-3xl overflow-y-auto"
            >
              <div className="min-h-screen flex flex-col">
                <div className="container-page py-20 flex-1 flex flex-col justify-center">
                  <button
                    onClick={() => setView(null)}
                    className="group inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-gray-500 hover:text-white transition-all mb-16"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back to Catalog
                  </button>

                  <div className="grid lg:grid-cols-2 gap-16 md:gap-24 items-center">
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 }}
                    >
                      <h2 className="text-4xl md:text-7xl font-display font-semibold tracking-tighter leading-tight mb-6 md:mb-8">
                        {selectedProduct.name}
                      </h2>

                      <p className="text-gray-400 text-base md:text-xl leading-relaxed mb-8 md:mb-10 max-w-xl">
                        {selectedProduct.desc}
                      </p>

                      <a
                        href={selectedProduct.preview} target="_blank" rel="noopener noreferrer"
                        className="px-10 py-4 bg-white text-black text-[11px] font-bold uppercase tracking-widest rounded-lg hover:scale-105 transition-transform inline-flex items-center gap-3"
                      >
                        Launch App <ExternalLink className="w-4 h-4" />
                      </a>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2 }}
                      className="relative"
                    >
                      <div className="aspect-[16/10] bg-white rounded-xl overflow-hidden shadow-[0_0_80px_rgba(255,255,255,0.05)]">
                        <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </PageLayout>
  );
};

export default Products;
