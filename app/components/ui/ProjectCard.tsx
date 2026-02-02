"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface ProjectCardProps {
    title: string;
    category: string;
    image: string;
    video?: string;
    href: string;
    index: number;
}

export function ProjectCard({ title, category, image, video, href, index }: ProjectCardProps) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative cursor-pointer"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <Link href={href} className="block">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900">
                    <Image
                        src={image}
                        alt={title}
                        fill
                        className="object-cover transition-transform duration-700 ease-[0.16,1,0.3,1] group-hover:scale-105"
                    />

                    {video && isHovered && (
                        <video
                            src={video}
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                        />
                    )}

                    <div className="absolute inset-0 bg-black/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100 mix-blend-multiply dark:mix-blend-overlay" />
                </div>

                <div className="mt-4 flex items-baseline justify-between overflow-hidden">
                    <div className="flex flex-col">
                        <h3 className="text-lg font-medium tracking-tight text-charcoal dark:text-zinc-100 transition-colors duration-300">
                            {title}
                        </h3>
                        <span className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                            {category}
                        </span>
                    </div>

                    <motion.div
                        initial={{ x: -10, opacity: 0 }}
                        animate={{ x: isHovered ? 0 : -10, opacity: isHovered ? 1 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="text-sm font-medium text-charcoal dark:text-white"
                    >
                        View Case
                    </motion.div>
                </div>
            </Link>
        </motion.div>
    );
}
