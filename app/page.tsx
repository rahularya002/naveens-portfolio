"use client";

import { motion } from "framer-motion";
import { ProjectCard } from "./components/ui/ProjectCard";

const projects = [
  {
    title: "Lumina Interface",
    category: "Product Design / Motion",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop",
    video: "https://cdn.coverr.co/videos/coverr-gradient-purple-orange-background-4735/1080p.mp4", // Placeholder stock video
    href: "/work/lumina",
  },
  {
    title: "Apex Rebrand",
    category: "Brand Identity",
    image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2700&auto=format&fit=crop",
    href: "/work/apex",
  },
  {
    title: "Kinetic Type",
    category: "Experimental",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2670&auto=format&fit=crop",
    video: "https://cdn.coverr.co/videos/coverr-abstract-neon-lines-5374/1080p.mp4",
    href: "/work/kinetic",
  },
  {
    title: "Echo Audio",
    category: "Web Experience",
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2670&auto=format&fit=crop",
    href: "/work/echo",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen w-full px-6 md:px-12 pb-24">
      {/* Hero Section */}
      <section className="flex min-h-[90vh] flex-col justify-center pt-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
          <h1 className="text-6xl md:text-[7vw] font-bold leading-[0.9] tracking-tighter text-charcoal dark:text-zinc-50 mb-8">
            I design motion <br />
            <span className="text-zinc-400 dark:text-zinc-600">that communicates.</span>
          </h1>
          <p className="max-w-xl text-lg md:text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Helping brands tell their stories through meaningful interaction and cinematic visual experiences.
            Currently crafting digital motion at the intersection of brand and product.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-12 left-0 right-0 flex justify-center animate-bounce opacity-50"
        >
          <span className="text-xs tracking-widest uppercase text-zinc-400">Scroll</span>
        </motion.div>
      </section>

      {/* Work Section */}
      <section className="pt-24">
        <div className="flex items-baseline justify-between mb-16 border-b border-zinc-200 dark:border-zinc-800 pb-6">
          <h2 className="text-sm font-medium tracking-widest uppercase text-zinc-500">Selected Work (04)</h2>
          <span className="text-sm text-zinc-400">2023 — 2026</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
          {projects.map((project, index) => (
            <div key={project.title} className={index % 2 === 1 ? "md:mt-24" : ""}>
              <ProjectCard {...project} index={index} />
            </div>
          ))}
        </div>
      </section>

      {/* Footer / Contact Preview */}
      <section className="mt-32 py-24 border-t border-zinc-200 dark:border-zinc-800">
        <div className="flex flex-col items-start gap-8">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">Let's work together.</h2>
          <a href="mailto:hello@naveen.design" className="text-xl text-zinc-500 hover:text-charcoal dark:hover:text-white transition-colors underline decoration-1 underline-offset-4">
            hello@naveen.design
          </a>
        </div>
      </section>
    </main>
  );
}
