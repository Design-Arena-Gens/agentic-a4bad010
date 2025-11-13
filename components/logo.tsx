'use client';

import { motion } from "framer-motion";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`relative inline-flex items-center ${className}`}>
      <motion.span
        className="relative grid h-12 w-12 place-items-center rounded-2xl bg-gradient-accent shadow-glow"
        initial={{ scale: 0.8, rotate: -12, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 240, damping: 20, delay: 0.1 }}
      >
        <svg width="30" height="30" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M8 22C8 14.268 14.268 8 22 8C29.732 8 36 14.268 36 22C36 29.732 29.732 36 22 36C14.268 36 8 29.732 8 22Z"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M22 12V22L30 26"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <motion.span
          className="absolute inset-0 rounded-2xl border border-white/40"
          animate={{ opacity: [0.6, 0.2, 0.6] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
        />
      </motion.span>
      <div className="ml-3 select-none">
        <span className="block text-sm uppercase tracking-[0.4em] text-slate-500 dark:text-slate-400">Nova</span>
        <motion.span className="block text-xl font-semibold text-slate-900 dark:text-white" layoutId="logo-text">
          Bank
        </motion.span>
      </div>
    </div>
  );
}
