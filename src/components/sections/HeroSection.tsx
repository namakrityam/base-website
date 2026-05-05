import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Star, Sparkles, Globe, Cpu, Database, Shield } from "lucide-react";
import { Button } from "@/components/common/Button";
import { fadeUp, stagger } from "@/hooks/useScrollAnimation";

export const HeroSection = () => (
  <section className="relative px-4 pt-2 md:px-8 md:pt-3 bg-black">
    <div className="mx-auto w-full max-w-6xl rounded-t-2xl md:rounded-2xl rounded-b-none md:rounded-b-2xl bg-white bg-[linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:32px_100%] text-black px-6 md:px-6 pt-20 md:pt-32 pb-0 text-center shadow-2xl relative overflow-hidden [mask-image:linear-gradient(to_bottom,black_95%,transparent_100%)] md:[mask-image:linear-gradient(to_bottom,black_90%,transparent_100%)]">
      <motion.div initial="hidden" animate="visible" variants={stagger} className="mx-auto max-w-4xl relative z-10">
        <motion.div variants={fadeUp} className="mb-8 flex items-center justify-center gap-2">
          <div className="px-4 md:px-5 py-1 md:py-1.5 rounded-full bg-black/[0.03] border border-black/10">
            <span className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em] md:tracking-[0.4em] text-gray-500">Software Development Studio</span>
          </div>
        </motion.div>

        <motion.h1 variants={fadeUp} className="font-display text-4xl font-bold md:font-semibold leading-[1.1] md:text-7xl lg:text-[5rem] tracking-tight text-gray-900">
          NAMA Krityam
        </motion.h1>

        <motion.p variants={fadeUp} className="mx-auto mt-6 max-w-sm md:max-w-2xl text-base md:text-xl text-gray-600 leading-relaxed md:leading-relaxed">
          An elite software development laboratory engineering the next generation of secure-by-design systems and deterministic AI logic. High-fidelity code, built for performance.
        </motion.p>

        <motion.div variants={fadeUp} className="mt-10 mb-12 md:mb-0 flex flex-row items-center justify-center gap-2 md:gap-4 px-2 md:px-0">
          <Button asChild size="lg" className="flex-1 md:flex-none rounded-full px-2 md:px-10 py-4 md:py-6 text-base bg-black text-white hover:bg-gray-900 border-2 border-black whitespace-nowrap h-auto md:h-14">
            <Link to="/onboarding">Get started</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="flex-1 md:flex-none rounded-full px-2 md:px-10 py-4 md:py-6 text-base bg-white border-2 border-black text-black hover:bg-black hover:text-white whitespace-nowrap h-auto md:h-14">
            <Link to="/services" className="inline-flex items-center justify-center gap-1.5">
              Services <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </motion.div>

      {/* IDE Interface Mockup */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="mx-auto mt-12 md:mt-20 max-w-4xl relative z-10"
      >
        <div className="overflow-hidden rounded-t-sm md:rounded-sm rounded-b-none md:rounded-b-sm border border-gray-800 bg-[#0d1117] shadow-2xl group transition-all duration-700 hover:scale-[1.02] hover:shadow-black/40">
          {/* Main Screenshot Integration with Premium Fade */}
          <div className="relative overflow-hidden max-h-[450px] md:max-h-[600px]">
            <img
              src="/hero-image.png"
              alt="NAMA Krityam Development Environment"
              className="w-full h-auto grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700 block"
            />
            {/* Refined Edge Fade - Matching requested aesthetic */}
            <div className="absolute inset-x-0 bottom-0 h-16 md:h-32 bg-gradient-to-t from-white to-transparent pointer-events-none z-20" />

            {/* Subtle Glossy Overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none" />
          </div>
        </div>
      </motion.div>
    </div>

    {/* Tech Stack Marquee Section - Full Width */}
    <div className="w-full pt-8 md:pt-12 pb-12 md:pb-20 bg-black overflow-hidden">
      <p className="text-center text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em] md:tracking-[0.4em] text-gray-500 mb-6 px-4">
        Built using modern technologies
      </p>

      <div className="relative">
        {/* Smooth Faded Edges Mask - Full Screen Edges */}
        <div className="absolute inset-y-0 left-0 w-6 md:w-60 bg-gradient-to-r from-black via-black/80 to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-6 md:w-60 bg-gradient-to-l from-black via-black/80 to-transparent z-10 pointer-events-none" />

        <TechMarquee />
      </div>
    </div>
  </section>
);

const TechMarquee = () => {
  const techs = [
    "HTML", "CSS", "JavaScript", "React", "Node.js", "Next.js", "OpenAI", "VS Code", "Supabase", "Firebase",
    "Vercel", "TypeScript", "Tailwind CSS", "Framer Motion", "Lucide React", "Git", "GitHub", "PostgreSQL",
    "MongoDB", "Docker", "AWS", "Google Cloud", "Azure", "Python", "Go", "Rust", "Redux", "TanStack Query",
    "Prisma", "Drizzle", "Vite", "Webpack", "Figma", "Adobe XD", "Postman", "Jest", "Cypress", "Storybook",
    "Radix UI", "Shadcn UI"
  ];

  const [shuffledTechs, setShuffledTechs] = useState<string[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setShuffledTechs([...techs].sort(() => Math.random() - 0.5));
  }, []);

  if (shuffledTechs.length === 0) return null;

  return (
    <div className="flex overflow-hidden">
      <motion.div
        animate={{
          x: ["0%", "-50%"],
        }}
        transition={{
          duration: 60,
          ease: "linear",
          repeat: Infinity,
        }}
        className="flex gap-3 md:gap-4 py-4 whitespace-nowrap"
      >
        {[...shuffledTechs, ...shuffledTechs].map((tech, i) => (
          <div
            key={i}
            className="px-3 md:px-8 py-2 md:py-4 rounded-lg md:rounded-2xl bg-[#080808] border border-white/5 text-gray-400 font-bold text-[9px] md:text-sm hover:border-white/20 hover:text-white hover:bg-[#111111] hover:scale-105 transition-all duration-700 cursor-default shadow-2xl flex items-center gap-2 md:gap-3"
          >
            <div className="w-1 h-1 rounded-full bg-blue-500/50 group-hover:bg-blue-500 transition-colors" />
            {tech}
          </div>
        ))}
      </motion.div>
    </div>
  );
};
