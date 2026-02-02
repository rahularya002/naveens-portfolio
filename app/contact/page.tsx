"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const socialLinks = [
    { name: "Instagram", href: "https://instagram.com" },
    { name: "LinkedIn", href: "https://linkedin.com" },
    { name: "Behance", href: "https://behance.net" },
    { name: "Vimeo", href: "https://vimeo.com" },
];

export default function Contact() {
    return (
        <main className="min-h-screen w-full px-6 md:px-12 pt-32 pb-24 flex flex-col justify-between">
            <section>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                    <h1 className="text-6xl md:text-[8vw] font-bold tracking-tighter text-charcoal dark:text-zinc-50 leading-[0.9] mb-8">
                        Let's start a <br />
                        <span className="text-zinc-400 dark:text-zinc-600">conversation.</span>
                    </h1>
                </motion.div>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-24">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                >
                    <h2 className="text-sm font-semibold tracking-widest uppercase text-zinc-500 mb-8">Contact Details</h2>
                    <a
                        href="mailto:hello@naveen.design"
                        className="block text-3xl md:text-5xl font-medium text-charcoal dark:text-zinc-100 hover:text-zinc-500 transition-colors mb-8"
                    >
                        hello@naveen.design
                    </a>
                    <p className="text-lg text-zinc-500 dark:text-zinc-400 max-w-sm leading-relaxed">
                        Currently available for freelance projects and collaborators.
                        Based in San Francisco, working globally.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                >
                    <h2 className="text-sm font-semibold tracking-widest uppercase text-zinc-500 mb-8">Socials</h2>
                    <ul className="flex flex-col gap-4">
                        {socialLinks.map((link) => (
                            <li key={link.name}>
                                <a
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 py-4 text-xl md:text-2xl text-charcoal dark:text-zinc-200 hover:pl-4 transition-all duration-300"
                                >
                                    {link.name}
                                    <ArrowUpRight className="w-5 h-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                                </a>
                            </li>
                        ))}
                    </ul>
                </motion.div>
            </section>
        </main>
    );
}
