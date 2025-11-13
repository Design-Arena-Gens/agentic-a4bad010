"use client";

import { motion } from "framer-motion";
import { PageShell } from "@/components/page-shell";

const pillars = [
  {
    title: "Quantum-Resilient Encryption",
    description:
      "Post-quantum lattice cryptography layered with continuous key rotation, hardware root-of-trust, and biometric co-factors.",
    icon: (
      <svg viewBox="0 0 32 32" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M16 3l12 7v12l-12 7-12-7V10l12-7z" />
        <path d="M16 3v26" />
        <path d="M4 10l12 6 12-6" />
        <path d="M4 22l12-6 12 6" />
      </svg>
    )
  },
  {
    title: "Zero-Trust Fabric",
    description:
      "Continuous authentication with behavioral biometrics, AI anomaly detection, and micro-segmented access policies.",
    icon: (
      <svg viewBox="0 0 32 32" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="16" cy="10" r="5" />
        <path d="M4 28c0-6 5-9 12-9s12 3 12 9" />
      </svg>
    )
  },
  {
    title: "Autonomous Defense Grid",
    description:
      "NovaShield AI orchestrates honeypots, deception layers, and automated incident response with human oversight.",
    icon: (
      <svg viewBox="0 0 32 32" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M16 4l12 5v6c0 8-5 13-12 15-7-2-12-7-12-15V9l12-5z" />
        <path d="M11 17l3 3 7-7" />
      </svg>
    )
  }
];

const compliance = [
  "ISO 27001",
  "SOC 2 Type II",
  "PCI DSS Level 1",
  "FIPS 140-3",
  "GDPR",
  "MAS TRM"
];

const responsePlaybook = [
  {
    title: "Predict",
    detail: "NovaShield anticipates threats through multi-signal intelligence, sandbox simulations, and cross-institution telemetry."
  },
  {
    title: "Prevent",
    detail: "Runtime policies isolate anomalies in under 200ms while automated workflows lock assets and notify guardians."
  },
  {
    title: "Protect",
    detail: "Immutable audit trails, encrypted backups, and rapid restoration ensure resilience against all vectors."
  }
];

export default function SecurityPage() {
  return (
    <PageShell className="pt-12">
      <div className="max-w-3xl">
        <p className="uppercase tracking-[0.35em] text-xs text-primary">Security</p>
        <h1 className="mt-4 text-4xl font-semibold text-slate-900 dark:text-white">Fortified trust engineered for tomorrow.</h1>
        <p className="mt-4 text-base text-slate-600 dark:text-slate-300">
          Security is the core of NovaBank&rsquo;s DNA. Our multi-layer program blends quantum-ready cryptography, zero-trust orchestration, and autonomous defense to safeguard every microscopic interaction.
        </p>
      </div>
      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {pillars.map((pillar, index) => (
          <motion.div
            key={pillar.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="futuristic-card p-7"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-primary">
              {pillar.icon}
            </div>
            <h3 className="mt-5 text-lg font-semibold text-slate-900 dark:text-white">{pillar.title}</h3>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{pillar.description}</p>
          </motion.div>
        ))}
      </div>
      <section className="mt-20 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="futuristic-card p-8"
        >
          <p className="text-xs uppercase tracking-[0.35em] text-primary">Response Playbook</p>
          <h2 className="mt-4 text-2xl font-semibold text-slate-900 dark:text-white">NovaShield lifecycle.
          </h2>
          <div className="mt-6 space-y-6">
            {responsePlaybook.map(item => (
              <div key={item.title} className="rounded-2xl border border-white/20 bg-white/60 p-5 dark:border-slate-800/40 dark:bg-slate-900/50">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">{item.title}</p>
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
          className="futuristic-card flex flex-col gap-6 p-8"
        >
          <p className="text-xs uppercase tracking-[0.35em] text-primary">Compliance Matrix</p>
          <div className="grid gap-3">
            {compliance.map(item => (
              <div key={item} className="flex items-center justify-between rounded-2xl border border-white/20 bg-white/60 px-4 py-3 text-sm font-medium text-slate-600 dark:border-slate-800/40 dark:bg-slate-900/50 dark:text-slate-300">
                <span>{item}</span>
                <span className="rounded-full bg-primary/15 px-3 py-1 text-xs uppercase tracking-wide text-primary">Certified</span>
              </div>
            ))}
          </div>
          <div className="rounded-2xl border border-primary/40 bg-primary/10 p-5 text-sm text-primary">
            24/7 Cyber Fusion Center monitoring 9.2B events daily with average response time of 37 seconds.
          </div>
        </motion.div>
      </section>
    </PageShell>
  );
}
