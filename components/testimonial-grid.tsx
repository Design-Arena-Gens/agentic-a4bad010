'use client';

import { motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "NovaBank transforms treasury management into a predictive science. Their NovaPulse console saves us weeks of reconciliation every quarter.",
    name: "Dr. Elise Tan",
    role: "CFO, Helios Orbital Logistics"
  },
  {
    quote:
      "With WealthOS, our family office maintains human advisory nuance backed by constant AI vigilance. Returns are optimized, risks are choreographed.",
    name: "Rahul Gupta",
    role: "Managing Partner, Aria Venture Collective"
  },
  {
    quote:
      "Spectra Payments gives our global creators instant settlement and programmable compliance. Our finance operations feel effortless.",
    name: "Kai Moreno",
    role: "CEO, Prism Culture Studio"
  }
];

export function TestimonialGrid() {
  return (
    <section className="mt-24">
      <div className="mx-auto w-full max-w-6xl px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center text-3xl font-semibold text-slate-900 md:text-4xl dark:text-white"
        >
          Trusted by leaders building the future.
        </motion.h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="futuristic-card relative p-6"
            >
              <span className="absolute left-6 top-6 text-5xl text-primary/30">“</span>
              <p className="mt-10 text-sm text-slate-600 dark:text-slate-300">{item.quote}</p>
              <div className="mt-10 text-sm font-semibold text-slate-900 dark:text-white">{item.name}</div>
              <div className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">{item.role}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
