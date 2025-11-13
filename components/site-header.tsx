"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { Menu, X } from "lucide-react";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/innovation", label: "Innovation" },
  { href: "/security", label: "Security" },
  { href: "/contact", label: "Contact" }
];

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={`sticky top-0 z-50 mx-auto w-full max-w-6xl px-6 transition-all duration-300 ${
        scrolled ? "mt-3" : "mt-6"
      }`}
    >
      <div
        className={`flex items-center justify-between rounded-2xl border border-white/20 bg-white/70 p-4 shadow-soft backdrop-blur-xl transition-all dark:border-slate-800/50 dark:bg-slate-900/70 ${
          scrolled ? "shadow-glow" : ""
        }`}
      >
        <Link href="/">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300 md:flex">
          {navItems.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className={`relative transition-colors duration-200 ${
                pathname === item.href ? "text-slate-900 dark:text-white" : "hover:text-primary"
              }`}
            >
              {pathname === item.href && (
                <motion.span
                  layoutId="active-pill"
                  className="absolute -inset-x-3 -inset-y-1 rounded-full bg-primary/10"
                  transition={{ type: "spring", stiffness: 260, damping: 25 }}
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/contact"
            className="rounded-full bg-gradient-accent px-5 py-2 text-sm font-semibold text-white shadow-glow transition-transform hover:-translate-y-0.5"
          >
            Become a Member
          </Link>
          <ThemeToggle />
        </div>
        <button
          className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/70 text-slate-900 shadow-soft backdrop-blur-lg dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100 md:hidden"
          onClick={() => setOpen(v => !v)}
          aria-label="Toggle navigation"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="mt-3 flex flex-col gap-3 rounded-2xl border border-white/20 bg-white/80 p-4 text-sm font-medium text-slate-600 shadow-soft backdrop-blur-xl dark:border-slate-800/50 dark:bg-slate-900/80 dark:text-slate-300 md:hidden"
        >
          {navItems.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-xl px-3 py-2 transition-colors ${
                pathname === item.href ? "bg-primary/10 text-slate-900 dark:text-white" : "hover:bg-primary/5"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="rounded-xl bg-gradient-accent px-3 py-2 text-center font-semibold text-white shadow-glow"
          >
            Become a Member
          </Link>
          <div className="flex justify-end">
            <ThemeToggle />
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
