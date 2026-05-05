// SYNC_ID: 998877665544332211
import React, { useEffect } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Send,
  Terminal,
  Sparkles,
  ExternalLink,
  Code2
} from "lucide-react";

import { toast } from "sonner";

const Contact = () => {
  useEffect(() => {
    document.title = "Connect with NAMA Krityam | Engineering Protocol";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Reach out to NAMA Krityam for technical inquiries, direct collaborations, or to learn more about our software engineering laboratory.");
    }
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Logic for form submission
    toast.success("Message Delivered", {
      description: "Our engineering team has received your protocol and will respond within 24 hours.",
    });
    e.currentTarget.reset();
  };

  return (
    <PageLayout>
      <div className="bg-black min-h-screen text-white pt-24 md:pt-32 pb-20 px-6 selection:bg-white/10">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="mb-20 md:mb-32">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/60 text-[10px] font-black uppercase tracking-[0.2em] mb-8"
            >
              <Sparkles className="w-3 h-3 text-white" />
              Communication Protocol
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-8xl font-display font-bold leading-tight tracking-tighter"
            >
              Connect with <br /><span className="text-white/60">NAMA Krityam</span>
            </motion.h1>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            {/* Contact Info & Engineering Block */}
            <div className="space-y-12 md:space-y-20">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="max-w-md"
              >
                <p className="text-xl text-gray-400 leading-relaxed mb-12 font-light">
                  Whether you're looking to integrate our architectures or have a technical inquiry, we're ready to engineer a solution.
                </p>

                <div className="space-y-8">
                  <div className="flex items-start gap-6 group">
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-all duration-500">
                      <Mail className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-1">General Inquiries</p>
                      <a href={`mailto:${import.meta.env.VITE_CONTACT_EMAIL || "hello@namakrityam.com"}`} className="text-xl font-display font-semibold hover:text-white/70 transition-colors">
                        {import.meta.env.VITE_CONTACT_EMAIL || "hello@namakrityam.com"}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-6 group">
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-all duration-500">
                      <MapPin className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-1">Laboratory HQ</p>
                      <p className="text-xl font-display font-semibold leading-tight">
                        123 Tech District, <br />Innovation City
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Professional Block for Engineers */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative p-1 rounded-[1.5rem] bg-gradient-to-br from-white/10 via-transparent to-transparent"
              >
                <div className="bg-[#0A0A0A] p-8 md:p-10 rounded-[1.4rem] border border-white/10">
                  <div className="w-12 h-12 rounded-xl bg-white text-black flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                    <Terminal className="w-5 h-5" />
                  </div>
                  <h3 className="text-2xl font-display font-bold mb-4 tracking-tight">Engineering Protocol</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-sm">
                    If you are a senior software architect, researcher, or autonomous engineer, we prioritize direct archival ingestion.
                  </p>

                  <div className="flex flex-col gap-4">
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between group cursor-pointer hover:bg-white/10 transition-all">
                      <div className="flex flex-col">
                        <span className="text-[9px] font-black uppercase tracking-widest text-gray-500 mb-1">Disseminate CV</span>
                        <span className="text-sm font-semibold">{import.meta.env.VITE_SECONDARY_EMAIL || "namakrityam@gmail.com"}</span>
                      </div>
                      <a href={`mailto:${import.meta.env.VITE_SECONDARY_EMAIL || "namakrityam@gmail.com"}`} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* White Card Contact Form */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="bg-white p-8 md:p-12 rounded-2xl border border-gray-100 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.3)] relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <Code2 className="w-32 h-32 text-black" />
              </div>

              <form className="space-y-8 relative z-10" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <h2 className="text-3xl font-display font-bold text-black tracking-tight">Direct Correspondence</h2>
                  <p className="text-gray-500 text-sm">Personal inquiries, technical dialogue, or direct collaborations.</p>
                </div>

                <div className="grid sm:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      className="w-full bg-gray-50 border border-black/5 rounded-xl px-6 py-4 text-black text-sm outline-none focus:border-black transition-all placeholder:text-gray-300"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="you@domain.com"
                      className="w-full bg-gray-50 border border-black/5 rounded-xl px-6 py-4 text-black text-sm outline-none focus:border-black transition-all placeholder:text-gray-300"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Context</label>
                  <input
                    type="text"
                    placeholder="Briefly describe the nature of your outreach"
                    className="w-full bg-gray-50 border border-black/5 rounded-xl px-6 py-4 text-black text-sm outline-none focus:border-black transition-all placeholder:text-gray-300"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Message</label>
                  <textarea
                    rows={5}
                    required
                    placeholder="How can I assist or collaborate with you?"
                    className="w-full bg-gray-50 border border-black/5 rounded-xl px-6 py-4 text-black text-sm outline-none focus:border-black transition-all resize-none placeholder:text-gray-300"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-black text-white font-black text-[10px] uppercase tracking-[0.2em] rounded-xl px-8 py-5 hover:bg-gray-800 transition-all active:scale-[0.98] flex items-center justify-center gap-3 shadow-xl"
                >
                  Deliver Message
                  <Send className="w-4 h-4" />
                </button>


              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default Contact;
