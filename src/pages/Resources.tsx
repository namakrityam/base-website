import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PageLayout } from "@/components/layout/PageLayout";
import { RESOURCE_CATEGORIES, RESOURCES_LIST } from "@/utils/constants";
import { Search, BookOpen, GraduationCap, Play, ArrowUpRight, Filter, Layers, ChevronDown, ExternalLink } from "lucide-react";

const Resources = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    document.title = "Engineering Resources | NAMA Krityam Knowledge Base";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Explore NAMA Krityam's curated library of software engineering resources, from deep-theory literature to production-ready architectural patterns.");
    }
  }, []);

  const filtered = activeCategory === "All" 
    ? RESOURCES_LIST 
    : RESOURCES_LIST.filter(r => r.category === activeCategory);

  return (
    <PageLayout>
      <div className="min-h-screen bg-[#050505] text-white selection:bg-white/10">
        
        {/* ── Background Decoration ───────────────────────────────────── */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-green-500/[0.02] rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/[0.02] rounded-full blur-[100px]" />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.15] pointer-events-none" />
        </div>

        {/* ── Hero ──────────────────────────────────────────────────────────── */}
        <section className="relative pt-40 pb-20 z-10">
          <div className="container-page">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block text-xs font-semibold uppercase tracking-widest text-gray-500 mb-6">Knowledge Base</span>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-semibold leading-[1.05] max-w-5xl mb-8">
                Master the <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white">Craft of Code</span>
              </h1>
              <p className="text-gray-400 text-xl max-w-2xl leading-relaxed mb-12">
                A curated selection of the finest free resources to help you transition from consumer to creator. Videos, books, and courses vetted by our engineering team.
              </p>

              <div className="flex flex-wrap gap-6 text-sm text-gray-500 font-medium">
                <span className="flex items-center gap-2"><BookOpen className="w-4 h-4 text-gray-400" /> Vetted literature</span>
                <span className="flex items-center gap-2"><GraduationCap className="w-4 h-4 text-gray-400" /> Structured paths</span>
                <span className="flex items-center gap-2"><Layers className="w-4 h-4 text-gray-400" /> Multi-stack depth</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Knowledge Philosophy Section ─────────────────────────────── */}
        <section className="relative py-24 z-10">
           <div className="container-page">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                 <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="p-8 md:p-10 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col text-black"
                 >
                    <div className="w-12 h-12 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center mb-6">
                       <Play className="w-5 h-5 text-red-500" />
                    </div>
                    <h3 className="text-xl font-bold mb-4">Visual Learning</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                       Highly interactive video content that breaks down complex architectural patterns into digestible mental models.
                    </p>
                 </motion.div>

                 <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="p-8 md:p-10 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col text-black"
                 >
                    <div className="w-12 h-12 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center mb-6">
                       <BookOpen className="w-5 h-5 text-blue-500" />
                    </div>
                    <h3 className="text-xl font-bold mb-4">Deep Theory</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                       The "gold standard" books that every senior engineer has on their shelf. Foundational knowledge that never goes out of style.
                    </p>
                 </motion.div>

                 <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="p-8 md:p-10 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col text-black"
                 >
                    <div className="w-12 h-12 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center mb-6">
                       <Layers className="w-5 h-5 text-green-500" />
                    </div>
                    <h3 className="text-xl font-bold mb-4">Guided Tracks</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                       Structured, project-based courses that take you from zero to production-ready deployments.
                    </p>
                 </motion.div>
              </div>
           </div>
        </section>

        {/* ── Resources Showcase ────────────────────────────────────────── */}
        <section className="relative py-24 md:py-32 z-10 border-t border-white/5">
           <div className="container-page">
              
              <div className="max-w-2xl mb-12 md:mb-20">
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-4 block">The Repository</span>
                <h2 className="text-3xl md:text-5xl font-display font-semibold mb-6">The Library of Execution.</h2>
                <p className="text-gray-400 text-lg leading-relaxed">
                  A filtered collection of technical assets, frameworks, and deep-dives used by our internal engineering lab to stay at the bleeding edge.
                </p>
              </div>

              {/* Toolbar */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12 md:mb-16">
                 {/* Mobile Filter Dropdown */}
                 <div className="md:hidden relative w-full">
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
                                {RESOURCE_CATEGORIES.map((cat) => (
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
                 <div className="hidden md:flex items-center gap-3">
                    {RESOURCE_CATEGORIES.map((cat) => (
                       <button
                          key={cat}
                          onClick={() => setActiveCategory(cat)}
                          className={`px-6 py-2.5 rounded-full text-[10px] font-black tracking-widest uppercase transition-all shrink-0 border ${
                             activeCategory === cat
                             ? "bg-white text-black border-white scale-105"
                             : "bg-white/5 text-gray-500 border-white/5 hover:border-white/20 hover:text-white"
                          }`}
                       >
                          {cat}
                       </button>
                    ))}
                 </div>
              </div>

              {/* Grid with min-height to prevent layout jumps */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 min-h-[600px] content-start">
                 <AnimatePresence mode="popLayout">
                    {filtered.map((item, i) => (
                       <motion.div
                          key={item.title}
                          layout
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ duration: 0.4, delay: i * 0.05 }}
                          className="group h-full"
                       >
                          <div className="h-full bg-white rounded-2xl p-6 md:p-8 flex flex-col transition-all duration-500 hover:shadow-2xl">
                             <div className="flex items-center justify-between mb-6 md:mb-8">
                                <span className="px-3 py-1 bg-gray-50 border border-gray-100 rounded-lg text-[9px] font-black uppercase tracking-widest text-gray-400">
                                   {item.category}
                                </span>
                                <div className="w-8 h-8 md:w-10 md:h-10 rounded-full border border-gray-100 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                   <ArrowUpRight className="w-4 h-4 text-black" />
                                </div>
                             </div>

                             <h3 className="text-xl md:text-2xl font-display font-semibold tracking-tight text-black mb-3 md:mb-4 leading-tight">
                                {item.title}
                             </h3>
                             
                             <div className="flex items-center gap-2 mb-6">
                                <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">By {item.provider}</span>
                             </div>

                             <p className="text-gray-600 text-xs md:text-sm leading-relaxed mb-8 md:mb-10 line-clamp-3">
                                {item.desc}
                             </p>

                             <a 
                                href={item.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-auto block w-full py-4 bg-black text-white rounded-lg text-[10px] font-black uppercase tracking-widest text-center hover:bg-gray-800 transition-colors"
                             >
                                Access Source
                             </a>
                          </div>
                       </motion.div>
                    ))}
                 </AnimatePresence>
              </div>
           </div>
        </section>

        {/* ── Request Section ─────────────────────────────────────────── */}
        <section className="relative py-24 md:py-32 z-10">
           <div className="container-page">
              <div className="bg-white text-black rounded-xl p-10 md:p-24 text-center relative overflow-hidden border border-gray-100 shadow-sm">
                 <h2 className="text-3xl md:text-6xl font-display font-semibold mb-6 md:mb-8 relative z-10">
                    Missing something? <br />
                    <span className="text-gray-400">Request a resource.</span>
                 </h2>
                 <p className="text-gray-500 max-w-xl mx-auto text-base md:text-lg leading-relaxed mb-10 md:mb-12 relative z-10">
                    If there's a book, course, or tool you think the community should know about, let us know. We're always expanding our knowledge base.
                 </p>
                 <button className="px-12 py-5 bg-black text-white font-black uppercase tracking-widest text-[10px] md:text-[11px] rounded-lg hover:scale-105 transition-transform relative z-10">
                    Submit Recommendation
                 </button>
              </div>
           </div>
        </section>


      </div>
    </PageLayout>
  );
};

export default Resources;
