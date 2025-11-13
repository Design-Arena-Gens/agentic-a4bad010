"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const initialState = {
  name: "",
  email: "",
  company: "",
  message: "",
  segment: "enterprise"
};

type FormState = typeof initialState & { submitted?: boolean };

export function ContactForm() {
  const [state, setState] = useState<FormState>(initialState);
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  function handleChange(event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value } = event.target;
    setState(prev => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    await new Promise(resolve => setTimeout(resolve, 1200));
    setStatus("success");
    setState(prev => ({ ...prev, submitted: true }));
  }

  return (
    <motion.form
      layout
      onSubmit={handleSubmit}
      className="futuristic-card relative flex flex-col gap-5 p-7"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
    >
      <div className="grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
          Full Name
          <input
            required
            name="name"
            value={state.name}
            onChange={handleChange}
            placeholder="Alex Morgan"
            className="rounded-2xl border border-slate-200/70 bg-white/70 px-4 py-3 text-sm text-slate-800 shadow-inner focus:border-primary focus:outline-none dark:border-slate-700/60 dark:bg-slate-900/60 dark:text-slate-100"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
          Work Email
          <input
            required
            type="email"
            name="email"
            value={state.email}
            onChange={handleChange}
            placeholder="name@company.com"
            className="rounded-2xl border border-slate-200/70 bg-white/70 px-4 py-3 text-sm text-slate-800 shadow-inner focus:border-primary focus:outline-none dark:border-slate-700/60 dark:bg-slate-900/60 dark:text-slate-100"
          />
        </label>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
          Company / DAO
          <input
            name="company"
            value={state.company}
            onChange={handleChange}
            placeholder="Nova Collective"
            className="rounded-2xl border border-slate-200/70 bg-white/70 px-4 py-3 text-sm text-slate-800 shadow-inner focus:border-primary focus:outline-none dark:border-slate-700/60 dark:bg-slate-900/60 dark:text-slate-100"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
          Segment
          <select
            name="segment"
            value={state.segment}
            onChange={handleChange}
            className="rounded-2xl border border-slate-200/70 bg-white/70 px-4 py-3 text-sm text-slate-800 shadow-inner focus:border-primary focus:outline-none dark:border-slate-700/60 dark:bg-slate-900/60 dark:text-slate-100"
          >
            <option value="enterprise">Enterprise</option>
            <option value="private">Private Wealth</option>
            <option value="startup">Startup</option>
            <option value="public">Public Sector</option>
          </select>
        </label>
      </div>
      <label className="flex flex-col gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
        Vision
        <textarea
          required
          name="message"
          value={state.message}
          onChange={handleChange}
          placeholder="Share your ambitions..."
          rows={4}
          className="rounded-2xl border border-slate-200/70 bg-white/70 px-4 py-3 text-sm text-slate-800 shadow-inner focus:border-primary focus:outline-none dark:border-slate-700/60 dark:bg-slate-900/60 dark:text-slate-100"
        />
      </label>
      <motion.button
        type="submit"
        whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(30,200,255,0.45)" }}
        whileTap={{ scale: 0.96 }}
        className="mt-4 inline-flex items-center justify-center rounded-full bg-gradient-accent px-8 py-3 text-sm font-semibold text-white shadow-glow"
      >
        {status === "idle" && "Request Strategic Session"}
        {status === "submitting" && "Calibrating..."}
        {status === "success" && "Transmission Sent"}
      </motion.button>
      {status === "success" && (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-primary/40 bg-primary/10 p-4 text-sm text-primary"
        >
          Our concierge team will contact you within 2 hours to curate your NovaBank immersion.
        </motion.p>
      )}
    </motion.form>
  );
}
