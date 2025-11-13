'use client';

import { motion } from "framer-motion";
import Link from "next/link";

const heroStats = [
  { label: "Assets Under Intelligence", value: "$2.4T" },
  { label: "Global Citizens", value: "92M" },
  { label: "Quantum Settlements", value: "4.7s" }
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute left-[-10%] top-[-20%] h-72 w-72 rounded-full bg-primary/30 blur-[120px]" />
      <div className="absolute right-[-15%] top-1/3 h-96 w-96 rounded-full bg-accent-soft/40 blur-[140px]" />
      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center gap-16 px-6 pt-10 text-center md:flex-row md:items-start md:text-left">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1"
        >
          <span className="inline-flex items-center rounded-full border border-white/40 bg-white/60 px-4 py-1 text-xs font-medium uppercase tracking-[0.4em] text-slate-600 shadow-soft backdrop-blur dark:border-slate-800/50 dark:bg-slate-900/50 dark:text-slate-400">
            Banking | Beyond
          </span>
          <h1 className="mt-6 text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl md:text-6xl dark:text-white">
            The autonomous bank for adaptive wealth.
          </h1>
          <p className="mt-6 max-w-xl text-base text-slate-600 md:text-lg dark:text-slate-300">
            NovaBank synchronizes your finances across dimensions with predictive intelligence, human-grade empathy, and quantum encryption that never sleeps. Step into tomorrow&apos;s banking experience today.
          </p>
          <div className="mt-8 flex flex-col gap-4 text-sm font-medium md:flex-row">
            <Link
              href="/services"
              className="rounded-full bg-gradient-accent px-8 py-3 text-center text-white shadow-glow transition-transform hover:-translate-y-0.5"
            >
              Explore Intelligent Services
            </Link>
            <Link
              href="#vision"
              className="rounded-full border border-slate-300/60 px-8 py-3 text-center text-slate-700 transition hover:border-primary hover:text-primary dark:border-slate-700 dark:text-slate-200"
            >
              Watch the Vision Deck
            </Link>
          </div>
          <div className="mt-12 grid gap-6 text-left sm:grid-cols-3">
            {heroStats.map(stat => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="futuristic-card p-5"
              >
                <p className="text-3xl font-semibold text-slate-900 dark:text-white">{stat.value}</p>
                <p className="mt-2 text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative flex-1"
        >
          <motion.div
            className="hero-grid relative aspect-[4/5] overflow-hidden rounded-[32px] border border-white/20 shadow-[0_40px_120px_rgba(30,64,170,0.35)]"
            animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }}
            transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(95,251,241,0.25),transparent_40%),radial-gradient(circle_at_80%_10%,rgba(26,115,232,0.35),transparent_45%),linear-gradient(135deg,rgba(26,115,232,0.25),rgba(18,216,216,0.2))]" />
            <motion.div
              className="absolute inset-5 rounded-[28px] border border-white/20 backdrop-blur-[30px]"
              animate={{ opacity: [0.7, 0.9, 0.7] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute inset-x-6 bottom-8 rounded-2xl bg-white/75 p-5 text-left shadow-glow backdrop-blur dark:bg-slate-950/70"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <p className="text-xs uppercase tracking-[0.3em] text-primary">NovaSense AI</p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Predictive cash flows locked with zero-knowledge trust.
              </p>
            </motion.div>
            <motion.div
              className="absolute -left-10 top-10 h-36 w-36 rounded-full bg-accent-soft/40 blur-3xl"
              animate={{ y: [0, 20, 0], opacity: [0.6, 0.9, 0.6] }}
              transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute -right-6 bottom-16 h-32 w-32 rounded-full bg-primary/40 blur-3xl"
              animate={{ y: [0, -15, 0], opacity: [0.6, 0.85, 0.6] }}
              transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
