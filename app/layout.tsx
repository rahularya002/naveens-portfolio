import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import clsx from "clsx";
import { Navigation } from "./components/ui/Navigation";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Motion Designer Portfolio",
  description: "Cinematic, minimal motion design portfolio.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={clsx(
          inter.variable,
          "antialiased bg-off-white text-charcoal dark:bg-zinc-950 dark:text-zinc-100 font-sans selection:bg-charcoal selection:text-white"
        )}
      >
        <Navigation />
        {children}
      </body>
    </html>
  );
}
