import { useEffect } from "react";
import { motion } from "framer-motion";
import { PageLayout } from "@/components/layout/PageLayout";
import { FlaskConical, Globe, ArrowUpRight, BookOpen, GraduationCap, Link2, ExternalLink } from "lucide-react";

const RESEARCH_GUIDE = [
  { step: "01", t: "Question Everything", d: "Research begins with a problem. Identify technical bottlenecks or gaps in existing solutions before writing a single line of code." },
  { step: "02", t: "Literature Review", d: "Scan whitepapers and existing repos. Avoid reinventing the wheel by understanding how others have approached similar challenges." },
  { step: "03", t: "Prototyping & Stress", d: "Build minimal proofs-of-concept. Your goal isn't a product, but a validation of your hypothesis under real-world pressure." },
  { step: "04", t: "Scrutiny & Review", d: "Open your findings to the community. Research is only valid once it has been peer-reviewed and stress-tested by other engineers." }
];

const CURATED_RESEARCH = [
  {
    topic: "Web Vitals & Performance",
    writer: "Google Chrome Team",
    link: "https://web.dev/articles/vitals",
    desc: "A foundational study on how user-centric metrics impact engagement and business outcomes."
  },
  {
    topic: "Zero-Knowledge Foundations",
    writer: "Ethereum Foundation",
    link: "https://ethereum.org/en/zero-knowledge-proofs/",
    desc: "Comprehensive research on privacy-preserving cryptography for modern web architectures."
  },
  {
    topic: "The Future of React Server Components",
    writer: "Meta / Vercel Team",
    link: "https://react.dev/blog/2023/03/22/react-labs-what-we-have-been-working-on-march-2023",
    desc: "Exploration of the shift from client-side to server-side rendering for high-performance apps."
  },
  {
    topic: "Sustainable AI Architectures",
    writer: "Hugging Face Lab",
    link: "https://huggingface.co/blog/carbon-emissions-bloom",
    desc: "In-depth analysis of the environmental impact and optimization of large-scale machine learning."
  }
];

const Research = () => {
  useEffect(() => {
    document.title = "The Research Laboratory | NAMA Krityam Engineering Logic";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Explore the technical research at NAMA Krityam. From deterministic AI agents to zero-knowledge proofs, we build the foundations of the next web.");
    }
  }, []);

  return (
    <PageLayout>
      <div className="min-h-screen bg-[#050505] text-white selection:bg-white/10 font-sans">

        {/* Hero */}
        <section className="pt-24 md:pt-36 pb-12 md:pb-20 relative overflow-hidden">
          <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-white/5 rounded-full blur-[140px]" />
          <div className="container-page relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block text-[10px] md:text-xs font-semibold uppercase tracking-widest text-gray-500 mb-4 md:mb-6">Educational Hub</span>
              <h1 className="text-3xl md:text-6xl lg:text-7xl font-display font-semibold leading-[1.05] max-w-5xl mb-6 md:mb-8">
                Mastering <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white">Technical Research</span>
              </h1>
              <p className="text-gray-400 text-base md:text-xl max-w-2xl leading-relaxed mb-8 md:mb-12">
                Research is the bridge between a vague idea and a production-grade breakthrough. We teach you how to scrutinize, validate, and build the foundations of the next web.
              </p>

              <div className="flex flex-wrap gap-4 md:gap-6 text-xs md:text-sm text-gray-500 font-medium">
                <span className="flex items-center gap-2"><BookOpen className="w-4 h-4 text-gray-400" /> Learn Methodology</span>
                <span className="flex items-center gap-2"><GraduationCap className="w-4 h-4 text-gray-400" /> Apply Principles</span>
                <span className="flex items-center gap-2"><FlaskConical className="w-4 h-4 text-gray-400" /> Practical Prototyping</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* What is Research Section */}
        <section className="py-24 md:py-32 border-t border-white/5 relative z-10">
          <div className="container-page">
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-3xl md:text-5xl font-display font-semibold mb-8 tracking-tight">What is Technical Research?</h2>
                <div className="space-y-6 text-gray-400 text-base md:text-lg leading-relaxed">
                  <p>
                    Research at <span className="text-white font-semibold">NAMA Krityam</span> is the systematic investigation into the technical bedrock of the next generation of the internet. We don't just explore theories; we architect solutions that bridge the gap between academic complexity and production-grade reliability.
                  </p>
                  <p>
                    Our focus lies at the intersection of <span className="text-white">Applied Intelligence</span>, <span className="text-white">Decentralized Systems</span>, and <span className="text-white">Cybersecurity Protocols</span>. By scrutinizing existing architectures and identifying fundamental bottlenecks, we build the proofs-of-concept that eventually scale into independent ventures and global open-source tools.
                  </p>
                  <p>
                    For us, research is the ultimate act of engineering—proving that a better, faster, and more secure future is not just possible, but programmable.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="relative group"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-white/10 to-transparent rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000" />
                <div className="relative aspect-square md:aspect-video lg:aspect-square rounded-2xl overflow-hidden border border-white/10">
                  <img 
                    src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=1200" 
                    alt="Scientific research and technical observation" 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
                  <div className="absolute bottom-8 left-8">
                    <span className="text-[10px] font-black uppercase tracking-widest text-white/60">Research Asset #092</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Methodology: How to Research */}
        <section className="py-24 border-t border-white/5 relative z-10">
          <div className="container-page">
            <div className="max-w-2xl mb-16">
              <h2 className="text-3xl md:text-5xl font-display font-semibold mb-6">The Researcher's Roadmap.</h2>
              <p className="text-gray-400 text-lg">A structured approach to taking an abstract idea to a production-ready standard.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
              {RESEARCH_GUIDE.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-6 md:p-10 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col cursor-default text-black"
                >
                  <div className="text-3xl md:text-4xl font-display font-black text-black/10 mb-4 md:mb-6">{m.step}</div>
                  <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3 tracking-tight">{m.t}</h3>
                  <p className="text-gray-600 text-[11px] md:text-sm leading-relaxed">{m.d}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Research Tools: The Toolset Roadmap */}
        <section className="py-24 border-t border-white/5 relative z-10 overflow-hidden">
          <div className="container-page">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-20">
              <div className="max-w-2xl">
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-4 block">The Research Stack</span>
                <h2 className="text-3xl md:text-5xl font-display font-semibold mb-6">Toolset Roadmap.</h2>
                <p className="text-gray-400 text-base md:text-lg">The essential platforms we use at every stage of the discovery cycle — from literature review to open-source release.</p>
              </div>
            </div>

            <div className="relative">
              {/* Desktop Connecting Line */}
              <div className="hidden lg:block absolute top-1/2 left-0 w-full h-[1px] bg-white/5 -translate-y-1/2 z-0" />
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 relative z-10">
                {[
                  { name: "ArXiv", desc: "Start with literature. Access the latest whitepapers in CS and Physics.", stage: "Discovery", link: "https://arxiv.org" },
                  { name: "Papers with Code", desc: "Bridge paper to logic. See how research is implemented in real codebases.", stage: "Verification", link: "https://paperswithcode.com" },
                  { name: "Hugging Face", desc: "Build & evaluate. The core platform for training and deploying AI models.", stage: "Development", link: "https://huggingface.co" },
                  { name: "GitHub OSS", desc: "Release to the world. Open-source your findings for community review.", stage: "Open Science", link: "https://github.com" }
                ].map((tool, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 }}
                    className="group"
                  >
                    <div className="bg-white p-6 md:p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 h-full flex flex-col text-black">
                      <div className="flex items-center justify-between mb-6">
                        <span className="text-[9px] font-black uppercase tracking-widest text-gray-400 px-2 py-1 bg-gray-50 rounded-md">{tool.stage}</span>
                        <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all border border-gray-100">
                          <ExternalLink className="w-3.5 h-3.5" />
                        </div>
                      </div>
                      <h3 className="text-xl font-display font-semibold mb-3 tracking-tight">{tool.name}</h3>
                      <p className="text-gray-600 text-xs md:text-sm leading-relaxed mb-6 flex-grow">{tool.desc}</p>
                      <a 
                        href={tool.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-[10px] font-black uppercase tracking-widest text-gray-400 group-hover:text-black flex items-center gap-2 transition-colors"
                      >
                        Visit Platform <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Curated Research Section */}
        <section className="py-24 md:py-32 bg-[#0A0A0A] border-y border-white/5 relative z-10">
          <div className="container-page">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 md:gap-8 mb-12 md:mb-20">
              <div className="max-w-2xl">
                <h2 className="text-3xl md:text-5xl font-display font-semibold mb-4 md:mb-6">Curated Open Research</h2>
                <p className="text-gray-400 text-base md:text-lg">Most trending and useful open-source research you can apply to your projects today.</p>
              </div>
              <div className="flex items-center gap-3 text-[9px] md:text-[10px] font-black uppercase tracking-widest text-gray-500">
                <Globe className="w-4 h-4" /> Global Scrutiny Standard
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
              {CURATED_RESEARCH.map((res, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.98 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="p-6 md:p-10 bg-white rounded-xl text-black border border-gray-100 flex flex-col justify-between hover:shadow-2xl transition-all duration-500 group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6 md:mb-8">
                      <span className="px-2.5 py-1 bg-gray-100 rounded-lg text-[9px] md:text-[10px] font-black uppercase tracking-widest text-gray-400">Research Asset</span>
                      <a href={res.link} target="_blank" rel="noopener noreferrer" className="w-8 h-8 md:w-10 md:h-10 rounded-full border border-gray-100 flex items-center justify-center hover:bg-black hover:text-white transition-all">
                        <Link2 className="w-3.5 h-3.5 md:w-4 md:h-4" />
                      </a>
                    </div>
                    <h3 className="text-xl md:text-3xl font-display font-semibold mb-3 md:mb-4 tracking-tight leading-tight">{res.topic}</h3>
                    <p className="text-gray-500 text-xs md:text-base leading-relaxed mb-8 md:mb-10">{res.desc}</p>
                  </div>

                  <div className="pt-6 md:pt-8 border-t border-gray-100 flex flex-row items-center justify-between gap-4">
                    <div className="flex flex-col">
                      <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-gray-300 mb-0.5 md:mb-1">Publisher / Writer</span>
                      <span className="text-xs md:text-sm font-bold truncate max-w-[150px] md:max-w-none">{res.writer}</span>
                    </div>
                    <a href={res.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 md:gap-2 text-[10px] md:text-xs font-black uppercase tracking-widest hover:translate-x-1 transition-transform shrink-0">
                      Read Paper <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="py-20 md:py-32">
          <div className="container-page text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white text-black rounded-xl p-8 md:p-24 relative overflow-hidden border border-gray-100 shadow-sm"
            >
              <h2 className="text-3xl md:text-6xl font-display font-semibold mb-6 md:mb-8 tracking-tight">Ready to Contribute?</h2>
              <p className="text-gray-500 text-sm md:text-xl max-w-2xl mx-auto mb-8 md:mb-12 leading-relaxed">
                Start your own inquiry or scrutinize our existing work on GitHub. The best research is done together.
              </p>
              <div className="flex justify-center">
                <button className="w-full sm:w-auto px-10 py-4 md:py-5 bg-black text-white text-[10px] md:text-xs font-black uppercase tracking-widest rounded-lg hover:scale-105 transition-transform flex items-center justify-center gap-3">
                  Visit our GitHub Forge <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>
        </section>

      </div>
    </PageLayout>
  );
};

export default Research;

