import { useState, useEffect } from "react";
import { useParams, Navigate, Link } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, ChevronDown, ArrowRight, ArrowLeft, Calendar, Share2 } from "lucide-react";
import { POSTS, BLOG_CATEGORIES } from "@/utils/constants";

const INITIAL_COUNT = 8;

const Blog = () => {
  const { slug } = useParams();
  const [activeCategory, setActiveCategory] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Find post if slug exists
  const post = slug ? POSTS.find(p => p.slug === slug) : null;

  // SEO & Title Management
  useEffect(() => {
    if (post) {
      document.title = `${post.title} | NAMA Krityam Chronicles`;
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        // Use a cleaner snippet for meta description
        const snippet = post.content.split('\n')[0].substring(0, 155) + "...";
        metaDescription.setAttribute("content", `${snippet} | NAMA Krityam Engineering Blog`);
      }
    } else {
      document.title = "Engineering Chronicles | NAMA Krityam Software Laboratory";
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute("content", "Explore NAMA Krityam's engineering chronicles: deep-dives into AI development, zero-trust security architectures, and resilient system design.");
      }
    }
  }, [post]);

  const filteredPosts = activeCategory === "All"
    ? POSTS
    : POSTS.filter(p => p.category === activeCategory);

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setShowAll(false);
    setIsDropdownOpen(false);
  };

  const handleShare = () => {
    const url = window.location.href;
    const title = post?.title || "NAMA Krityam Chronicle";
    
    if (navigator.share) {
      navigator.share({
        title: title,
        url: url,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(url);
      alert("Link copied to clipboard");
    }
  };

  const visiblePosts = showAll ? filteredPosts : filteredPosts.slice(0, INITIAL_COUNT);
  const hasMore = !showAll && filteredPosts.length > INITIAL_COUNT;

  // ── Rendering ───────────────────────────────────────────────────────

  // If a slug was provided but no post was found, redirect to 404
  if (slug && !post) {
    return <Navigate to="/404" replace />;
  }

  return (
    <PageLayout>
      <div className="min-h-screen bg-[#050505] text-white selection:bg-white/10 font-sans">
        
        <AnimatePresence mode="wait">
          {post ? (
            // ── Single Post View ───────────────────────────────────────────
            <motion.div
              key="post-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              {/* Post Header Nav */}
              <div className="pt-24 pb-4 border-b border-white/5">
                <div className="container-page max-w-5xl">
                  <Link 
                    to="/blog" 
                    className="group inline-flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-white hover:border-white transition-all active:scale-95"
                  >
                    <ArrowLeft className="w-3 h-3 transition-transform group-hover:-translate-x-1" />
                    Back to Chronicles
                  </Link>
                </div>
              </div>

              <article className="pb-32">
                <div className="container-page max-w-5xl mt-6">
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                  >
                    {/* Main Reading Container */}
                    <div className="bg-[#0A0A0A] rounded-xl md:rounded-2xl border border-white/20 overflow-hidden shadow-2xl p-6 md:p-12 lg:p-16">
                      <header className="mb-12 md:mb-16">
                        <div className="flex flex-wrap items-center gap-4 mb-8">
                          <span className="px-3 py-1 bg-white/10 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-widest rounded-md border border-white/10">
                            {post.category}
                          </span>
                          <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-gray-500 whitespace-nowrap overflow-x-auto no-scrollbar">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-3 h-3" />
                              <span>{post.date}</span>
                            </div>
                            <span className="w-1 h-1 rounded-full bg-gray-800 shrink-0" />
                            <div className="flex items-center gap-2">
                              <Clock className="w-3 h-3" />
                              <span>{post.time.replace("Reading time", "READ")}</span>
                            </div>
                          </div>
                        </div>

                        <h1 className="text-3xl md:text-6xl lg:text-7xl font-display font-semibold leading-[1.1] text-white mb-12 tracking-tight">
                          {post.title}
                        </h1>

                        <div className="aspect-[21/9] bg-[#050505] rounded-md md:rounded-lg border border-white/20 overflow-hidden relative shadow-inner">
                          <img src={post.image} alt={post.title} className="w-full h-full object-cover opacity-80" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                        </div>
                      </header>

                      {/* Content Grid */}
                      <div className="grid lg:grid-cols-[1fr_240px] gap-12 lg:gap-20">
                        <div className="prose prose-invert prose-lg md:prose-xl prose-p:text-gray-400 prose-p:leading-relaxed prose-headings:text-white prose-headings:font-display prose-headings:font-semibold prose-strong:text-white prose-a:text-white max-w-none">
                          {post.content.split('\n').map((paragraph, idx) => (
                            <p key={idx} className="mb-6 md:mb-8">{paragraph}</p>
                          ))}
                        </div>

                        {/* Sidebar Info */}
                        <aside className="">
                          <div className="sticky top-32 space-y-12">
                            <div className="p-8 bg-white/5 rounded-xl border border-white/20">
                              <div className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-6 block text-center">Disseminate Research</div>
                              <button 
                                onClick={handleShare}
                                className="group w-full py-4 bg-white text-black rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-gray-200 transition-all active:scale-95 shadow-xl border border-white"
                              >
                                <Share2 className="w-4 h-4" />
                                <span>Share Chronicle</span>
                              </button>
                            </div>

                            <div className="space-y-6">
                              <div className="text-[10px] font-black uppercase tracking-widest text-gray-500 block px-2">Archival Status</div>
                              <div className="flex items-center gap-3 p-4 bg-white/5 rounded-lg border border-white/20">
                                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                                <span className="text-[10px] font-black uppercase tracking-widest text-white">Verified Analysis</span>
                              </div>
                            </div>
                          </div>
                        </aside>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </article>
            </motion.div>
          ) : (
            // ── Blog Index View ───────────────────────────────────────────
            <motion.div
              key="index-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <section className="pt-24 md:pt-36 pb-12 md:pb-16 relative overflow-hidden">
                <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-white/5 rounded-full blur-[140px]" />
                <div className="container-page relative z-10">
                  <span className="inline-block text-[10px] md:text-xs font-semibold uppercase tracking-widest text-gray-500 mb-4 md:mb-6">
                    Insights & Stories
                  </span>
                  <h1 className="text-4xl md:text-6xl lg:text-8xl font-display font-semibold leading-[1.05] mb-6 md:mb-8">
                    The Engineering <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white">Chronicles</span>
                  </h1>
                  <p className="text-gray-400 text-base md:text-xl max-w-2xl leading-relaxed">
                    A laboratory of thought on AI development, zero-trust security, and the future of resilient software architectures.
                  </p>
                </div>
              </section>

              {/* Filter Toolbar */}
              <section className="relative py-8 md:py-10 z-[40] border-y border-white/5 bg-[#080808]">
                <div className="container-page">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    {/* Mobile Dropdown */}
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
                              {BLOG_CATEGORIES.map((cat) => (
                                <button
                                  key={cat}
                                  onClick={() => handleCategoryChange(cat)}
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

                    {/* Desktop Tabs */}
                    <div className="hidden md:flex flex-wrap gap-2">
                      {BLOG_CATEGORIES.map((cat, i) => (
                        <button
                          key={i}
                          onClick={() => handleCategoryChange(cat)}
                          className={`px-6 py-2 rounded-full text-[10px] font-black tracking-widest uppercase transition-all border ${activeCategory === cat ? "bg-white text-black border-white" : "bg-white/5 text-gray-500 border-white/5 hover:border-white/20 hover:text-white"}`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>

                    <div className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 hidden md:block">
                      {filteredPosts.length} Total Articles
                    </div>
                  </div>
                </div>
              </section>

              {/* Grid */}
              <section className="pt-12 md:pt-20 pb-20 md:pb-32 relative z-[0]">
                <div className="container-page">
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    <AnimatePresence mode="popLayout">
                      {visiblePosts.map((p) => (
                        <motion.div
                          key={p.slug}
                          layout
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ duration: 0.4 }}
                        >
                          <Link 
                            to={`/blog/${p.slug}`} 
                            className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-black hover:-translate-y-2 transition-all duration-500 h-full shadow-lg hover:shadow-2xl"
                          >
                            <div className="aspect-[16/9] overflow-hidden relative">
                              <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                              <div className="absolute top-4 left-4">
                                <span className="px-2 py-0.5 bg-white/90 backdrop-blur-md text-black text-[8px] font-black uppercase tracking-widest rounded-md shadow-sm border border-gray-100">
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
                              <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between group/btn">
                                <span className="text-[9px] font-black uppercase tracking-[0.15em] text-black/40 group-hover:text-black transition-colors">Read Article</span>
                                <div className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-black group-hover:border-black transition-all duration-300">
                                  <ArrowRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-white" />
                                </div>
                              </div>
                            </div>
                          </Link>
                        </motion.div>
                      ))}

                      {hasMore && (
                        <motion.div key="load-more" layout className="h-full">
                          <button
                            onClick={() => setShowAll(true)}
                            className="group w-full h-full flex flex-col bg-[#0A0A0A] rounded-2xl border border-white/10 hover:border-white transition-all duration-500 relative overflow-hidden min-h-[400px] shadow-2xl hover:shadow-[0_20px_40px_rgba(255,255,255,0.1)]"
                          >
                            <div className="absolute inset-0 overflow-hidden">
                              {filteredPosts.slice(INITIAL_COUNT, INITIAL_COUNT + 3).reverse().map((previewPost, pi) => (
                                <img key={previewPost.slug} src={previewPost.image} alt="" className="absolute inset-0 w-full h-full object-cover" style={{ opacity: 0.15 - pi * 0.04, transform: `scale(${1.05 + pi * 0.05})` }} />
                              ))}
                              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/90 to-transparent" />
                            </div>
                            <div className="relative flex flex-col items-center justify-center flex-1 p-8 text-center">
                              <div className="flex -space-x-3 mb-6">
                                {filteredPosts.slice(INITIAL_COUNT, INITIAL_COUNT + 3).map((previewPost, pi) => (
                                  <div key={previewPost.slug} className="w-10 h-10 rounded-full border-2 border-black overflow-hidden ring-1 ring-white/10" style={{ zIndex: 3 - pi }}>
                                    <img src={previewPost.image} alt="" className="w-full h-full object-cover" />
                                  </div>
                                ))}
                                {filteredPosts.length - INITIAL_COUNT > 3 && (
                                  <div className="w-10 h-10 rounded-full border-2 border-black bg-gray-900 flex items-center justify-center text-[10px] font-black text-white ring-1 ring-white/10" style={{ zIndex: 0 }}>
                                    +{filteredPosts.length - INITIAL_COUNT - 3}
                                  </div>
                                )}
                              </div>
                              <div className="text-5xl font-display font-black text-white mb-2 group-hover:scale-110 transition-all">+{filteredPosts.length - INITIAL_COUNT}</div>
                              <div className="text-[10px] font-black uppercase tracking-[0.2em] text-white/60 mb-2 group-hover:text-white transition-colors">Archive Chronicles</div>
                              <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white transition-all shadow-xl mt-10">
                                <ChevronDown className="w-5 h-5 text-white group-hover:text-black" />
                              </div>
                            </div>
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </section>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageLayout>
  );
};

export default Blog;
