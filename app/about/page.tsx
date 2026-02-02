"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const experiences = [
    {
        role: "Senior Motion Designer",
        company: "Studio Alpha",
        period: "2023 — Present",
    },
    {
        role: "Freelance Art Director",
        company: "Self-employed",
        period: "2021 — 2023",
    },
    {
        role: "Motion Designer",
        company: "Creative Co.",
        period: "2019 — 2021",
    },
];

const services = [
    "2D/3D Motion Graphics",
    "Brand Animation Systems",
    "Kinetic Typography",
    "Art Direction",
    "UI/UX Interaction",
];

export default function About() {
    return (
        <main className="min-h-screen w-full px-6 md:px-12 pt-32 pb-24">
            {/* Bio Section */}
            <section className="flex flex-col md:flex-row gap-16 md:gap-32 mb-32">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="flex-1"
                >
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-charcoal dark:text-zinc-50 mb-8 leading-[0.9]">
                        Motion with <br />
                        <span className="text-zinc-400 dark:text-zinc-600">meaning.</span>
                    </h1>
                    <div className="aspect-[3/4] md:aspect-[4/3] w-full relative overflow-hidden bg-zinc-200 dark:bg-zinc-800 mt-12 rounded-sm">
                        <Image
                            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2787&auto=format&fit=crop"
                            alt="Portrait"
                            fill
                            className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                        />
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="flex-1 pt-4 md:pt-24"
                >
                    <h3 className="text-lg font-medium tracking-tight mb-8">About Me</h3>
                    <p className="text-xl md:text-2xl leading-relaxed text-zinc-600 dark:text-zinc-400 mb-12">
                        I'm a multidisciplinary motion designer based in San Francisco, focused on crafting cinematic digital experiences.
                        <br /><br />
                        My work sits at the intersection of brand identity and kinetic storytelling. I believe motion shouldn't just be decoration—it should be a core part of how a brand communicates its value and personality.
                        <br /><br />
                        With over 6 years of experience working with global brands and startups, I aim to bring a premium, editorial sensibility to every frame.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
                        <div>
                            <h4 className="text-sm font-semibold tracking-widest uppercase text-zinc-500 mb-6">Services</h4>
                            <ul className="space-y-3">
                                {services.map((service, i) => (
                                    <li key={i} className="text-lg text-charcoal dark:text-zinc-200 border-b border-zinc-100 dark:border-zinc-800 pb-2">{service}</li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-sm font-semibold tracking-widest uppercase text-zinc-500 mb-6">Experience</h4>
                            <ul className="space-y-6">
                                {experiences.map((exp, i) => (
                                    <li key={i}>
                                        <div className="text-lg font-medium text-charcoal dark:text-zinc-200">{exp.role}</div>
                                        <div className="text-base text-zinc-500">{exp.company}</div>
                                        <div className="text-sm text-zinc-400 mt-1">{exp.period}</div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </motion.div>
            </section>
        </main>
    );
}
