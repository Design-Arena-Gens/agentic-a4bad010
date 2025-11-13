'use client';

import { motion } from "framer-motion";
import Link from "next/link";

export function CTABanner() {
  return (
    <section className="relative mt-32">
      <div className="mx-auto w-full max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[30px] border border-white/20 bg-gradient-to-br from-primary to-accent-soft p-10 shadow-[0_30px_90px_rgba(26,115,232,0.45)]"
        >
          <motion.div
            className="absolute -top-10 right-10 h-32 w-32 rounded-full bg-white/40 blur-3xl"
            animate={{ opacity: [0.4, 0.7, 0.4], x: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute -bottom-16 left-12 h-44 w-44 rounded-full bg-white/20 blur-[120px]"
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
          />
          <div className="relative z-10 flex flex-col gap-6 text-white md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <p className="uppercase tracking-[0.35em] text-xs text-white/70">Experience Nova</p>
              <h3 className="mt-3 text-3xl font-semibold leading-tight md:text-4xl">
                Launch your adaptive wealth journey in under 7 minutes.
              </h3>
            </div>
            <div className="flex flex-col gap-3 md:flex-row">
              <Link
                href="/contact"
                className="rounded-full bg-white px-6 py-3 text-center text-sm font-semibold text-primary shadow-lg transition hover:-translate-y-0.5"
              >
                Book an Immersion
              </Link>
              <Link
                href="/innovation"
                className="rounded-full border border-white/70 px-6 py-3 text-center text-sm font-semibold text-white transition hover:-translate-y-0.5"
              >
                Explore Innovation Lab
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
