import { PageShell } from "@/components/page-shell";

const roles = [
  {
    title: "Lead Quantum Security Engineer",
    location: "New York / Remote",
    description: "Design and deploy post-quantum cryptography systems, hardware attestation, and zero-trust orchestration across NovaShield."
  },
  {
    title: "Senior Product Designer, Spatial Banking",
    location: "Singapore / Hybrid",
    description: "Craft immersive NovaBank experiences across holographic, AR, and spatial surfaces with a focus on human empathy."
  },
  {
    title: "Principal AI Systems Architect",
    location: "London / Remote",
    description: "Lead multi-agent orchestration for NovaSense and WealthOS to deliver adaptive advisory and risk intelligence."
  }
];

export default function CareersPage() {
  return (
    <PageShell className="pt-12">
      <div className="max-w-3xl">
        <p className="uppercase tracking-[0.35em] text-xs text-primary">Careers</p>
        <h1 className="mt-4 text-4xl font-semibold text-slate-900 dark:text-white">Join the guild designing banking&rsquo;s future.</h1>
        <p className="mt-4 text-base text-slate-600 dark:text-slate-300">
          We&rsquo;re assembling polymaths, artisans, and builders who thrive at the intersection of finance, design, and frontier technology. Explore pivotal roles shaping NovaBank&rsquo;s evolution.
        </p>
      </div>
      <div className="mt-12 space-y-6">
        {roles.map(role => (
          <div key={role.title} className="futuristic-card p-6">
            <p className="text-xs uppercase tracking-[0.35em] text-primary">Open Role</p>
            <h3 className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">{role.title}</h3>
            <p className="mt-2 text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">{role.location}</p>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{role.description}</p>
            <button className="mt-4 inline-flex items-center justify-center rounded-full border border-primary/40 px-6 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-primary transition hover:bg-primary/10">
              Begin Dialogue
            </button>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
