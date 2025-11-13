"use client";

import { motion } from "framer-motion";

export type Service = {
  id: string;
  title: string;
  description: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
};

export function ServiceGrid({ services }: { services: Service[] }) {
  return (
    <div className="mt-12 grid gap-8 lg:grid-cols-3">
      {services.map((service, index) => (
        <motion.article
          key={service.id}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: index * 0.08 }}
          id={service.id}
          className="futuristic-card flex h-full flex-col gap-6 p-7"
        >
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-primary">Nova Suite</span>
            <h3 className="mt-4 text-2xl font-semibold text-slate-900 dark:text-white">{service.title}</h3>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{service.description}</p>
          </div>
          <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
            {service.highlights.map(highlight => (
              <li key={highlight} className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary/70" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
          <div className="grid gap-3 text-sm">
            {service.metrics.map(metric => (
              <div key={metric.label} className="flex items-center justify-between rounded-2xl border border-white/30 bg-white/50 px-4 py-3 text-slate-700 shadow-sm dark:border-slate-800/60 dark:bg-slate-900/50 dark:text-slate-200">
                <span className="uppercase tracking-wide text-xs text-slate-500 dark:text-slate-400">{metric.label}</span>
                <span className="text-base font-semibold text-slate-900 dark:text-white">{metric.value}</span>
              </div>
            ))}
          </div>
        </motion.article>
      ))}
    </div>
  );
}
