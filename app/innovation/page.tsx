"use client";

import { motion } from "framer-motion";
import { PageShell } from "@/components/page-shell";

const labTracks = [
  {
    title: "Aurora Lab",
    description: "Collaborate on sensory banking interfaces, spatial computing dashboards, and extended reality branches.",
    focus: "Spatial Finance"
  },
  {
    title: "Helix Lab",
    description: "Prototype quantum-resilient security primitives and post-quantum cryptography for global payment networks.",
    focus: "Post-Quantum Trust"
  },
  {
    title: "Pulse Lab",
    description: "Evolve behavioral AI copilots that translate biometric signals and contextual intent into autonomous finance actions.",
    focus: "Neuro Adaptive AI"
  }
];

const timeline = [
  {
    year: "2024",
    title: "NovaSense 3.0 Release",
    detail: "Launched predictive wealth graph that adapts to real-time macroeconomic events across 76 data channels."
  },
  {
    year: "2025",
    title: "Spectra Mesh Upgrade",
    detail: "Deployed carbon-aware routing with 110% offsets and programmable ESG scoring across all settlements."
  },
  {
    year: "2026",
    title: "Orbital Presence",
    detail: "Opening immersive NovaPlex lounges in 12 global cities with biometric vaults and holo-concierge suites."
  }
];

const partnerships = [
  "Google Quantum AI",
  "SpaceX Starlink",
  "Ethereum Foundation",
  "MIT Media Lab",
  "UN Climate Pledge"
];

export default function InnovationPage() {
  return (
    <PageShell className="pt-12">
      <div className="max-w-3xl">
        <p className="uppercase tracking-[0.35em] text-xs text-primary">Innovation</p>
        <h1 className="mt-4 text-4xl font-semibold text-slate-900 dark:text-white">Building the unseen layers of finance.</h1>
        <p className="mt-4 text-base text-slate-600 dark:text-slate-300">
          NovaBank&rsquo;s innovation guild blends futurists, engineers, and designers crafting the next era of human-centric, autonomous banking. Explore our labs, breakthroughs, and partnerships shaping the financial horizon.
        </p>
      </div>
      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {labTracks.map((lab, index) => (
          <motion.div
            key={lab.title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="futuristic-card p-6"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-primary">{lab.focus}</p>
            <h3 className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">{lab.title}</h3>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{lab.description}</p>
          </motion.div>
        ))}
      </div>
      <section className="mt-20 grid gap-10 lg:grid-cols-[1fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="futuristic-card p-8"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-primary">Nova Timeline</p>
          <h2 className="mt-4 text-2xl font-semibold text-slate-900 dark:text-white">Milestones accelerating tomorrow.</h2>
          <div className="mt-6 space-y-6">
            {timeline.map(item => (
              <div key={item.title} className="rounded-2xl border border-white/20 bg-white/50 p-5 dark:border-slate-800/40 dark:bg-slate-900/50">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-500 dark:text-slate-400">{item.year}</p>
                <h3 className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.detail}</p>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[28px] border border-white/20 bg-gradient-to-br from-slate-900 via-primary to-accent-soft p-10 text-white shadow-[0_30px_90px_rgba(26,115,232,0.45)]"
        >
          <motion.div
            className="absolute -bottom-10 left-10 h-40 w-40 rounded-full bg-white/20 blur-3xl"
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute -top-12 right-12 h-36 w-36 rounded-full bg-white/25 blur-3xl"
            animate={{ opacity: [0.4, 0.8, 0.4] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          />
          <div className="relative z-10">
            <p className="text-xs uppercase tracking-[0.35em] text-white/70">Partner Network</p>
            <h2 className="mt-4 text-3xl font-semibold">Co-creating the future with visionaries.</h2>
            <div className="mt-6 grid gap-3 text-sm uppercase tracking-[0.25em] text-white/90">
              {partnerships.map(partner => (
                <div key={partner} className="rounded-full bg-white/10 px-4 py-2 text-center shadow-inner">
                  {partner}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>
    </PageShell>
  );
}
