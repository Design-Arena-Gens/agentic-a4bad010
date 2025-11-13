import { PageShell } from "@/components/page-shell";
import { ServiceGrid, type Service } from "@/components/service-grid";

const services: Service[] = [
  {
    id: "digital",
    title: "Digital Banking Core",
    description:
      "Hyper-personalized banking cockpit orchestrating payments, lending, treasury, and lifestyle services through NovaPulse.",
    highlights: [
      "Adaptive experience that evolves with real-time behavior signals",
      "Biometric passkeys + zero-trust session governance",
      "Predictive cash flow and anomaly detection dashboard"
    ],
    metrics: [
      { label: "Avg session", value: "2m 12s" },
      { label: "Fraud prevent", value: "99.8%" },
      { label: "Latency", value: "45ms" }
    ]
  },
  {
    id: "wealth",
    title: "Wealth Intelligence",
    description:
      "Autonomous portfolio design blending quantum simulations with human fiduciaries for multi-generational prosperity.",
    highlights: [
      "Dynamic risk calibration across 42 markets",
      "AI co-pilot drafting scenario planning instantly",
      "Unified reporting with immersive augmented reality reviews"
    ],
    metrics: [
      { label: "Coverage", value: "42 mkts" },
      { label: "Satisfaction", value: "97%" },
      { label: "Alpha boost", value: "+4.2%" }
    ]
  },
  {
    id: "payments",
    title: "Global Payments Mesh",
    description:
      "Programmable payment rail supporting multi-currency, carbon-neutral settlement with inline compliance automation.",
    highlights: [
      "Instant settlement across 180 territories",
      "Smart contracts aligning ESG commitments",
      "Treasury analytics streaming in under 6 seconds"
    ],
    metrics: [
      { label: "Territories", value: "180" },
      { label: "Compliance", value: "Automated" },
      { label: "Energy offset", value: "110%" }
    ]
  }
];

const experiences = [
  {
    title: "NovaPulse Control Center",
    detail:
      "Orchestrate enterprise finances with modular consoles, holographic inspo boards, and real-time collaborative approvals.",
    stat: "12.4k operators"
  },
  {
    title: "Orbital Concierge",
    detail:
      "White-glove concierge blending concierge AI with elite humans for lifestyle and travel intelligence across 90+ cities.",
    stat: "4.8 satisfaction"
  },
  {
    title: "Aurora Business Banking",
    detail:
      "Modern business stack with treasury automation, expense intelligence, and programmable access policies.",
    stat: "12m SMEs"
  }
];

export default function ServicesPage() {
  return (
    <PageShell className="pt-12">
      <div className="max-w-3xl">
        <p className="uppercase tracking-[0.35em] text-xs text-primary">Nova Services</p>
        <h1 className="mt-4 text-4xl font-semibold text-slate-900 dark:text-white">
          Crafted layers for every financial journey.
        </h1>
        <p className="mt-5 text-base text-slate-600 dark:text-slate-300">
          Our modular stack empowers individuals, families, and enterprises to operate with futuristic confidence. Each capability is composable, API-driven, and fortified by NovaBank&rsquo;s quantum-grade security fabric.
        </p>
      </div>
      <ServiceGrid services={services} />
      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {experiences.map(item => (
          <div key={item.title} className="futuristic-card p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-primary">Experience</p>
            <h3 className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">{item.title}</h3>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{item.detail}</p>
            <p className="mt-6 text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Active users</p>
            <span className="text-2xl font-semibold text-slate-900 dark:text-white">{item.stat}</span>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
