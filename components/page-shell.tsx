"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function PageShell({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn("mx-auto w-full max-w-6xl px-6 pb-24", className)}
    >
      {children}
    </motion.main>
  );
}
