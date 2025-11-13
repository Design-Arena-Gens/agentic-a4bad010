'use client';

import { motion } from "framer-motion";
import Link from "next/link";

const features = [
  {
    title: "NovaPulse Control",
    description:
      "Command every account, card, and currency through one adaptive cockpit with biometric authorization and generative insights.",
    tags: ["Unified view", "Predictive alerts", "Biometric trust"],
    href: "/services#digital"
  },
  {
    title: "WealthOS Channels",
    description:
      "Deploy autonomous portfolios powered by quantum scenario analysis, curated by human fiduciaries across 42 global markets.",
    tags: ["AI-led", "Human-backed", "Global reach"],
    href: "/services#wealth"
  },
  {
    title: "Spectra Payments Mesh",
    description:
      "Instant cross-border settlement with programmable compliance and carbon-neutral validation across 180 territories.",
    tags: ["Zero-latency", "Programmable", "Sustainable"],
    href: "/services#payments"
  }
];

export function FeaturePanels() {
  return (
    <section className="mt-24" id="vision">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold text-slate-900 md:text-4xl dark:text-white">Intelligence orchestrated for you.</h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-300">
            Every NovaBank capability harmonizes human expertise with adaptive AI layers. Navigate your financial universe with clarity, safety, and speed that feels almost telepathic.
          </p>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="futuristic-card relative flex flex-col gap-4 p-6"
            >
              <span className="text-xs uppercase tracking-[0.3em] text-primary">0{index + 1}</span>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{feature.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">{feature.description}</p>
              <div className="flex flex-wrap gap-2 text-[11px] uppercase tracking-wide">
                {feature.tags.map(tag => (
                  <span
                    key={tag}
                    className="rounded-full border border-slate-200/60 px-3 py-1 text-slate-500 transition dark:border-slate-700/60 dark:text-slate-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <Link
                href={feature.href}
                className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-primary"
              >
                Dive deeper
                <svg className="h-4 w-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <path d="M5 10h10" strokeLinecap="round" />
                  <path d="M10 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
