"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

const navItems = [
    { name: "Work", href: "/" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
];

export function Navigation() {
    const pathname = usePathname();

    return (
        <motion.header
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 md:px-12 pointer-events-none mix-blend-difference text-white"
        >
            <Link href="/" className="text-xl font-bold tracking-tighter pointer-events-auto">
                NAVEEN
            </Link>

            <nav className="flex gap-6 pointer-events-auto">
                {navItems.map((item) => (
                    <Link
                        key={item.name}
                        href={item.href}
                        className={clsx(
                            "text-sm font-medium transition-opacity duration-300 hover:opacity-100",
                            pathname === item.href ? "opacity-100" : "opacity-60"
                        )}
                    >
                        {item.name}
                    </Link>
                ))}
            </nav>
        </motion.header>
    );
}
