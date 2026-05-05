import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PageLayout } from "@/components/layout/PageLayout";
import { Check, ArrowRight, ArrowLeft, Shield, Zap, MessageCircle, ChevronDown, Rocket, Code2, Globe, Cpu } from "lucide-react";
import { Link } from "react-router-dom";

import { toast } from "sonner";

const STEPS = [
   { id: "identity", title: "Identity", desc: "Contact details" },
   { id: "focus", title: "Focus", desc: "Project objective" },
   { id: "scope", title: "Scope", desc: "Scale & Timeline" },
   { id: "review", title: "Review", desc: "Finalize" }
];

const FAQ = [
   { q: "How long does the discovery phase take?", a: "Typically 3-5 days. We move fast to define the technical requirements and project scope so we can start building as soon as possible." },
   { q: "Do you offer post-launch support?", a: "Yes. Every project includes 30 days of post-launch hyper-care, with options for ongoing maintenance and scaling support." },
   { q: "Who owns the IP of the code?", a: "You do. 100%. Once the project is completed and the final payment is made, all intellectual property is transferred to you." },
   { q: "What stack do you usually use?", a: "We are stack-agnostic but specialize in high-performance environments using Rust, Go, TypeScript, and modern AI models." }
];

const Onboarding = () => {
   const [currentStep, setCurrentStep] = useState(0);
   const [formData, setFormData] = useState({
      name: "",
      email: "",
      company: "",
      service: "",
      budget: "",
      timeline: "",
      details: ""
   });
   const [submitted, setSubmitted] = useState(false);
   const [openFaq, setOpenFaq] = useState<number | null>(null);
   const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

   useEffect(() => {
      document.title = "Partner with NAMA Krityam | Get Started";
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
         metaDescription.setAttribute("content", "Initialize your project with NAMA Krityam's engineering team. Move from discovery to bedrock in 72 hours.");
      }
   }, []);

   const handleNext = () => {
      if (currentStep < STEPS.length - 1) {
         setCurrentStep(currentStep + 1);
      } else {
         setSubmitted(true);
         toast.success("Launch Sequence Initialized", {
            description: "Your technical proposal has been broadcasted to our engineering team.",
         });
      }
   };

   const handleBack = () => {
      if (currentStep > 0) setCurrentStep(currentStep - 1);
   };

   const isStepValid = () => {
      if (currentStep === 0) return formData.name && formData.email;
      if (currentStep === 1) return formData.service;
      if (currentStep === 2) return formData.budget && formData.timeline;
      return true;
   };

   const whatsappMessage = `Hello Nama Krityam, I have filled the onboarding form for my project. Please review it and get back to me. My name is ${formData.name}.`;
   const whatsappLink = `https://wa.me/${import.meta.env.VITE_WHATSAPP_NUMBER || "917300300481"}?text=${encodeURIComponent(whatsappMessage)}`;

   return (
      <PageLayout>
         <div className="min-h-screen bg-[#050505] text-white selection:bg-white/10 font-sans">

            {/* ── Professional Hero ────────────────────────────────────────────────── */}
            <section className="pt-28 pb-20 md:pt-48 md:pb-32 relative overflow-hidden">
               <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[800px] bg-blue-600/[0.03] rounded-full blur-[160px] pointer-events-none" />
               <div className="container-page relative z-10">
                  <motion.div
                     initial={{ opacity: 0, y: 30 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                     className="max-w-4xl"
                  >
                     <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/10 mb-8 md:mb-10">
                        <Rocket className="w-3.5 h-3.5 text-blue-400" />
                        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400">Launch Sequence</span>
                     </div>
                     <h1 className="text-4xl md:text-8xl font-display font-semibold tracking-tighter leading-tight md:leading-[0.85] mb-8 md:mb-12">
                        Partner with <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20">The Forge.</span>
                     </h1>
                     <p className="text-gray-400 text-lg md:text-2xl leading-relaxed font-light max-w-2xl">
                        Initialize your project with our engineering team. We move from discovery to bedrock in 72 hours.
                     </p>
                  </motion.div>
               </div>
            </section>

            {/* ── Refined Multi-Step Form ─────────────────────────────────────────── */}
            <section className="pb-24 md:pb-48 relative z-10">
               <div className="container-page max-w-4xl">
                  <div className="bg-white text-black rounded-xl md:rounded-2xl p-6 md:p-24 shadow-[0_40px_100px_rgba(0,0,0,0.4)] border border-gray-100 relative">

                     {!submitted ? (
                        <>
                           {/* Minimalist Progress Indicator */}
                           <div className="mb-12 md:mb-20">
                              <div className="flex justify-between items-center mb-10">
                                 {STEPS.map((s, i) => (
                                    <div key={s.id} className="flex-1 flex flex-col items-center gap-3 md:gap-4 relative">
                                       {/* Connector Line */}
                                       {i !== 0 && (
                                          <div className={`absolute left-0 right-1/2 top-4 md:top-5 h-[2px] -translate-x-full ${i <= currentStep ? 'bg-black' : 'bg-gray-200'}`} />
                                       )}
                                       <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center text-[9px] md:text-[10px] font-black transition-all relative z-10 ${i <= currentStep ? 'bg-black text-white' : 'bg-gray-50 text-gray-400 border border-gray-200'}`}>
                                          {i < currentStep ? <Check className="w-3 h-3 md:w-4 md:h-4" /> : i + 1}
                                       </div>
                                       <span className={`text-[8px] md:text-[10px] font-black uppercase tracking-widest ${i <= currentStep ? 'text-black' : 'text-gray-400'}`}>{s.title}</span>
                                    </div>
                                 ))}
                              </div>
                           </div>

                           {/* Step Content */}
                           <AnimatePresence mode="wait">
                              <motion.div
                                 key={currentStep}
                                 initial={{ opacity: 0, y: 10 }}
                                 animate={{ opacity: 1, y: 0 }}
                                 exit={{ opacity: 0, y: -10 }}
                                 transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                 className="min-h-0 md:min-h-[340px]"
                              >
                                 <h2 className="text-3xl md:text-4xl font-display font-semibold mb-2 md:mb-3 tracking-tight">{STEPS[currentStep].title}</h2>
                                 <p className="text-gray-400 md:text-gray-500 text-base md:text-lg mb-8 md:mb-12 font-light">{STEPS[currentStep].desc}</p>

                                 <div className="space-y-8">
                                    {currentStep === 0 && (
                                       <div className="grid md:grid-cols-2 gap-8">
                                          <div className="col-span-2 md:col-span-1">
                                             <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 block mb-3">Full Name</label>
                                             <input
                                                type="text"
                                                placeholder="E.g. John Doe"
                                                className="w-full px-6 md:px-8 py-4 md:py-5 bg-gray-50 border border-gray-200 rounded-lg md:rounded-xl focus:outline-none focus:border-black transition-all placeholder:text-gray-300"
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                             />
                                          </div>
                                          <div className="col-span-2 md:col-span-1">
                                             <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 block mb-3">Email Address</label>
                                             <input
                                                type="email"
                                                placeholder="john@company.com"
                                                className="w-full px-6 md:px-8 py-4 md:py-5 bg-gray-50 border border-gray-200 rounded-lg md:rounded-xl focus:outline-none focus:border-black transition-all placeholder:text-gray-300"
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                             />
                                          </div>
                                          <div className="col-span-2">
                                             <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 block mb-3">Organization</label>
                                             <input
                                                type="text"
                                                placeholder="Company or Venture name"
                                                className="w-full px-6 md:px-8 py-4 md:py-5 bg-gray-50 border border-gray-200 rounded-lg md:rounded-xl focus:outline-none focus:border-black transition-all placeholder:text-gray-300"
                                                value={formData.company}
                                                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                             />
                                          </div>
                                       </div>
                                    )}

                                    {currentStep === 1 && (
                                       <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                                          {["Software Dev", "AI/ML", "Security", "Infrastructure", "UI/UX", "Venture"].map((svc) => (
                                             <button
                                                key={svc}
                                                onClick={() => setFormData({ ...formData, service: svc })}
                                                className={`p-5 md:p-8 rounded-lg md:rounded-2xl border text-center transition-all ${formData.service === svc ? 'bg-black text-white border-black shadow-xl' : 'bg-gray-50 border-gray-200 hover:border-black/20'}`}
                                             >
                                                <h4 className="font-bold text-[9px] md:text-[11px] uppercase tracking-widest">{svc}</h4>
                                             </button>
                                          ))}
                                       </div>
                                    )}

                                    {currentStep === 2 && (
                                       <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                                          <div>
                                             <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 block mb-3">Budget Range</label>
                                             <div className="relative">
                                                <button
                                                   type="button"
                                                   onClick={() => setActiveDropdown(activeDropdown === 'budget' ? null : 'budget')}
                                                   className="w-full px-6 md:px-8 py-4 md:py-5 bg-gray-50 border border-gray-200 rounded-lg md:rounded-xl flex items-center justify-between transition-all hover:border-black group"
                                                >
                                                   <span className="text-sm font-bold">{formData.budget ? (
                                                      formData.budget === "5-15k" ? "$5k — $15k" :
                                                      formData.budget === "15-50k" ? "$15k — $50k" :
                                                      formData.budget === "50-100k" ? "$50k — $100k" : "$100k+"
                                                   ) : "Select Range"}</span>
                                                   <div className={`w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center transition-all group-hover:bg-black group-hover:text-white ${activeDropdown === 'budget' ? 'rotate-180 bg-black text-white' : ''}`}>
                                                      <ChevronDown className="w-4 h-4" />
                                                   </div>
                                                </button>
                                                
                                                <AnimatePresence>
                                                   {activeDropdown === 'budget' && (
                                                      <motion.div
                                                         initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                                         animate={{ opacity: 1, y: 5, scale: 1 }}
                                                         exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                                         className="absolute top-full left-0 right-0 z-50 mt-2 bg-white border border-gray-200 rounded-xl overflow-hidden shadow-2xl"
                                                      >
                                                         <div className="p-1 space-y-1">
                                                            {[
                                                               { v: "5-15k", l: "$5k — $15k" },
                                                               { v: "15-50k", l: "$15k — $50k" },
                                                               { v: "50-100k", l: "$50k — $100k" },
                                                               { v: "100k+", l: "$100k+" }
                                                            ].map((item) => (
                                                               <button
                                                                  key={item.v}
                                                                  type="button"
                                                                  onClick={() => {
                                                                     setFormData({ ...formData, budget: item.v });
                                                                     setActiveDropdown(null);
                                                                  }}
                                                                  className={`w-full px-5 py-4 text-left text-sm font-bold rounded-lg transition-all ${
                                                                     formData.budget === item.v ? 'bg-black text-white' : 'text-gray-500 hover:bg-gray-50 hover:text-black'
                                                                  }`}
                                                               >
                                                                  {item.l}
                                                               </button>
                                                            ))}
                                                         </div>
                                                      </motion.div>
                                                   )}
                                                </AnimatePresence>
                                             </div>
                                          </div>
                                          <div>
                                             <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 block mb-3">Target Launch</label>
                                             <div className="relative">
                                                <button
                                                   type="button"
                                                   onClick={() => setActiveDropdown(activeDropdown === 'timeline' ? null : 'timeline')}
                                                   className="w-full px-6 md:px-8 py-4 md:py-5 bg-gray-50 border border-gray-200 rounded-lg md:rounded-xl flex items-center justify-between transition-all hover:border-black group"
                                                >
                                                   <span className="text-sm font-bold">{formData.timeline ? (
                                                      formData.timeline === "urgent" ? "Within 30 Days" :
                                                      formData.timeline === "standard" ? "1 — 3 Months" : "Q3/Q4 Roadmap"
                                                   ) : "Select Timeline"}</span>
                                                   <div className={`w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center transition-all group-hover:bg-black group-hover:text-white ${activeDropdown === 'timeline' ? 'rotate-180 bg-black text-white' : ''}`}>
                                                      <ChevronDown className="w-4 h-4" />
                                                   </div>
                                                </button>
                                                
                                                <AnimatePresence>
                                                   {activeDropdown === 'timeline' && (
                                                      <motion.div
                                                         initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                                         animate={{ opacity: 1, y: 5, scale: 1 }}
                                                         exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                                         className="absolute top-full left-0 right-0 z-50 mt-2 bg-white border border-gray-200 rounded-xl overflow-hidden shadow-2xl"
                                                      >
                                                         <div className="p-1 space-y-1">
                                                            {[
                                                               { v: "urgent", l: "Within 30 Days" },
                                                               { v: "standard", l: "1 — 3 Months" },
                                                               { v: "long", l: "Q3/Q4 Roadmap" }
                                                            ].map((item) => (
                                                               <button
                                                                  key={item.v}
                                                                  type="button"
                                                                  onClick={() => {
                                                                     setFormData({ ...formData, timeline: item.v });
                                                                     setActiveDropdown(null);
                                                                  }}
                                                                  className={`w-full px-5 py-4 text-left text-sm font-bold rounded-lg transition-all ${
                                                                     formData.timeline === item.v ? 'bg-black text-white' : 'text-gray-500 hover:bg-gray-50 hover:text-black'
                                                                  }`}
                                                               >
                                                                  {item.l}
                                                               </button>
                                                            ))}
                                                         </div>
                                                      </motion.div>
                                                   )}
                                                </AnimatePresence>
                                             </div>
                                          </div>
                                       </div>
                                    )}

                                    {currentStep === 3 && (
                                       <div className="space-y-10">
                                          <div className="grid grid-cols-2 gap-10 border-b border-gray-200 pb-10">
                                             <div><p className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">Identity</p><p className="font-bold text-lg">{formData.name}</p></div>
                                             <div><p className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">Service</p><p className="font-bold text-lg">{formData.service}</p></div>
                                          </div>
                                          <div>
                                             <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 block mb-3">Additional Context</label>
                                             <textarea
                                                rows={4}
                                                placeholder="Tell us about the technical challenges..."
                                                className="w-full px-6 md:px-8 py-4 md:py-5 bg-gray-50 border border-gray-200 rounded-lg md:rounded-xl focus:outline-none focus:border-black transition-all resize-none placeholder:text-gray-300"
                                                value={formData.details}
                                                onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                                             />
                                          </div>
                                       </div>
                                    )}
                                 </div>
                              </motion.div>
                           </AnimatePresence>

                           {/* Navigation Buttons — Professional Tones */}
                           <div className="mt-12 md:mt-20 flex gap-4 md:gap-6">
                              {currentStep > 0 && (
                                 <button
                                    onClick={handleBack}
                                    className="px-6 md:px-10 py-4 md:py-5 bg-gray-50 text-black font-black uppercase tracking-widest text-[9px] md:text-[11px] rounded-lg md:rounded-xl border border-gray-200 hover:bg-gray-100 transition-all flex items-center gap-3 md:gap-4"
                                 >
                                    <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" /> Back
                                 </button>
                              )}
                              <button
                                 disabled={!isStepValid()}
                                 onClick={handleNext}
                                 className={`flex-1 py-4 md:py-5 font-black uppercase tracking-widest text-[9px] md:text-[11px] rounded-lg md:rounded-xl transition-all flex items-center justify-center gap-3 md:gap-4 ${isStepValid() ? 'bg-black text-white hover:bg-gray-800' : 'bg-gray-100 text-gray-300 cursor-not-allowed border border-gray-200'}`}
                              >
                                 {currentStep === STEPS.length - 1 ? "Submit Proposal" : "Next Stage"} <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
                              </button>
                           </div>
                        </>
                     ) : (
                        <motion.div
                           initial={{ opacity: 0, scale: 0.98 }}
                           animate={{ opacity: 1, scale: 1 }}
                           className="text-center py-12"
                        >
                           <div className="w-24 h-24 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-12 shadow-2xl">
                              <Check className="w-12 h-12 stroke-[3px]" />
                           </div>
                           <h2 className="text-5xl font-display font-semibold mb-6 tracking-tighter">Request Broadcasted.</h2>
                           <p className="text-gray-500 text-xl mb-16 max-w-sm mx-auto font-light leading-relaxed">
                              The Forge team has been notified. We will review your requirements and reach out within 24 hours.
                           </p>

                           <div className="flex flex-col gap-4 max-w-sm mx-auto">
                              <a
                                 href={whatsappLink}
                                 target="_blank"
                                 rel="noopener noreferrer"
                                 className="w-full py-5 md:py-6 bg-black text-white font-black uppercase tracking-widest text-[10px] md:text-xs rounded-lg md:rounded-xl hover:bg-gray-800 transition-all flex items-center justify-center gap-4 shadow-2xl"
                              >
                                 <MessageCircle className="w-5 h-5 fill-white" /> WhatsApp Review
                              </a>
                              <Link to="/" className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-black transition-colors pt-4">
                                 Back to Site
                              </Link>
                           </div>
                        </motion.div>
                     )}

                  </div>
               </div>
            </section>

            {/* ── High-Fidelity Bento Bedrock Section ──────────────────────────── */}
            <section className="pt-24 md:pt-48 pb-16 md:pb-24 bg-white text-black relative overflow-hidden">
               {/* Grid Line Decoration */}
               <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000005_1px,transparent_1px),linear-gradient(to_bottom,#00000005_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

               <div className="container-page relative z-10">
                  <div className="text-center max-w-4xl mx-auto mb-20 md:mb-32">
                     <h2 className="text-4xl md:text-8xl font-display font-semibold tracking-tighter mb-6 md:mb-10 leading-none">Engineering <br /><span className="text-gray-400">Excellence.</span></h2>
                     <p className="text-gray-600 text-lg md:text-2xl font-light">Every project launched through the Forge inherits our core technical bedrock, ensuring stability at infinite scale.</p>
                  </div>

                  <div className="grid lg:grid-cols-12 gap-8">
                     {/* Bento Card 1 */}
                     <div className="lg:col-span-8 bg-gray-50 rounded-2xl p-8 md:p-16 border border-black/10 hover:border-black/20 transition-colors group">
                        <div className="flex justify-between items-start mb-12 md:mb-20">
                           <Shield className="w-10 h-10 md:w-12 md:h-12 text-black/20 group-hover:text-black transition-colors" />
                           <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Security Core</span>
                        </div>
                        <h3 className="text-2xl md:text-4xl font-display font-semibold mb-4 md:mb-6 tracking-tight">Zero-Trust Backbone</h3>
                        <p className="text-gray-500 text-base md:text-xl font-light leading-relaxed max-w-xl">
                           We don't just add security; we bake it into the binary. Every application uses encrypted communication channels and decentralized identity by default.
                        </p>
                     </div>

                     {/* Bento Card 2 */}
                     <div className="lg:col-span-4 bg-black text-white rounded-2xl p-8 md:p-16 relative overflow-hidden group border border-white/10">
                        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop')] bg-cover opacity-10 grayscale group-hover:scale-110 transition-transform duration-[5s]" />
                        <div className="relative z-10 h-full flex flex-col justify-between">
                           <Zap className="w-10 h-10 md:w-12 md:h-12 text-blue-500 mb-12 md:mb-20" />
                           <div>
                              <h3 className="text-2xl md:text-3xl font-display font-semibold mb-3 md:mb-4 tracking-tight">Edge Latency</h3>
                              <p className="text-white/60 text-xs md:text-sm font-light">Sub-50ms global response time via our decentralized mesh network.</p>
                           </div>
                        </div>
                     </div>

                     {/* Bento Card 3 */}
                     <div className="lg:col-span-4 bg-gray-50 rounded-2xl p-8 md:p-16 border border-black/10 flex flex-col justify-between group hover:border-black/20 transition-colors">
                        <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-black/5 flex items-center justify-center mb-12 md:mb-20">
                           <Code2 className="w-5 h-5 md:w-6 md:h-6 text-black/40 group-hover:text-black transition-colors" />
                        </div>
                        <div>
                           <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4">Clean Code</h3>
                           <p className="text-gray-500 text-xs md:text-sm">Strict typing, modular architecture, and 100% test coverage.</p>
                        </div>
                     </div>

                     {/* Bento Card 4 */}
                     <div className="lg:col-span-8 bg-gray-100 rounded-2xl p-8 md:p-16 border border-black/10 group relative overflow-hidden hover:border-black/20 transition-colors">
                        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center relative z-10">
                           <div>
                              <h3 className="text-2xl md:text-3xl font-display font-semibold mb-4 md:mb-6 tracking-tight">AI Integrated</h3>
                              <p className="text-gray-500 text-base md:text-lg font-light leading-relaxed">
                                 Our core framework includes native support for LLM integrations and autonomous agent workflows.
                              </p>
                           </div>
                           <div className="grid grid-cols-2 gap-3 md:gap-4">
                              <div className="aspect-square bg-white rounded-lg md:rounded-2xl flex items-center justify-center shadow-sm border border-black/[0.03]"><Cpu className="w-6 h-6 md:w-8 md:h-8 text-black/10" /></div>
                              <div className="aspect-square bg-white rounded-lg md:rounded-2xl flex items-center justify-center shadow-sm border border-black/[0.03]"><Globe className="w-6 h-6 md:w-8 md:h-8 text-black/10" /></div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </section>

            {/* ── Professional Animated FAQ ─────────────────────────────────────── */}
            <section className="py-32 bg-[#050505] text-white">
               <div className="container-page max-w-4xl">
                  <div className="text-center mb-24">
                     <h2 className="text-5xl md:text-7xl font-display font-semibold tracking-tighter">Inquiries.</h2>
                     <p className="text-gray-500 mt-6 text-xl font-light">Direct answers for the discerning technical partner.</p>
                  </div>

                  <div className="space-y-4">
                     {FAQ.map((item, i) => (
                        <div key={i} className="border-b border-white/5 last:border-0">
                           <button
                              onClick={() => setOpenFaq(openFaq === i ? null : i)}
                              className="w-full py-6 md:py-10 flex items-center justify-between group text-left gap-4"
                           >
                              <span className={`text-lg md:text-2xl font-display font-semibold transition-all ${openFaq === i ? 'text-white' : 'text-gray-500 group-hover:text-white'}`}>
                                 {item.q}
                              </span>
                              <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/10 flex items-center justify-center transition-all shrink-0 ${openFaq === i ? 'bg-white text-black rotate-180' : 'bg-transparent text-gray-500'}`}>
                                 <ChevronDown className="w-5 h-5 md:w-6 md:h-6" />
                              </div>
                           </button>
                           <AnimatePresence>
                              {openFaq === i && (
                                 <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                    className="overflow-hidden"
                                 >
                                    <p className="pb-8 md:pb-12 text-gray-400 text-base md:text-xl leading-relaxed font-light">
                                       {item.a}
                                    </p>
                                 </motion.div>
                              )}
                           </AnimatePresence>
                        </div>
                     ))}
                  </div>
               </div>
            </section>

         </div>
      </PageLayout>
   );
};

export default Onboarding;
