import { PageShell } from "@/components/page-shell";
import { ContactForm } from "@/components/contact-form";

const touchpoints = [
  {
    title: "Global Concierge",
    description: "24/7 multilingual team synchronizing travel, lifestyle, and wealth touchpoints for premier members.",
    contact: "concierge@novabank.com"
  },
  {
    title: "Enterprise Transformation",
    description: "Co-create adaptive finance infrastructure with our NovaPulse strategists and engineering guild.",
    contact: "enterprise@novabank.com"
  },
  {
    title: "Security Operations",
    description: "Direct hotline to our Cyber Fusion Center and NovaShield security leadership.",
    contact: "+1 (800) 777-NOVA"
  }
];

export default function ContactPage() {
  return (
    <PageShell className="pt-12">
      <div className="max-w-3xl">
        <p className="uppercase tracking-[0.35em] text-xs text-primary">Connect</p>
        <h1 className="mt-4 text-4xl font-semibold text-slate-900 dark:text-white">Craft your NovaBank immersion.</h1>
        <p className="mt-4 text-base text-slate-600 dark:text-slate-300">
          Tell us about your ambitions and we&rsquo;ll assemble a dedicated squad of strategists, designers, and engineers to craft your ideal NovaBank experience.
        </p>
      </div>
      <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <ContactForm />
        <div className="flex flex-col gap-6">
          {touchpoints.map(item => (
            <div key={item.title} className="futuristic-card p-6">
              <p className="text-xs uppercase tracking-[0.35em] text-primary">{item.title}</p>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{item.description}</p>
              <p className="mt-5 text-sm font-semibold text-slate-900 dark:text-white">{item.contact}</p>
            </div>
          ))}
          <div className="futuristic-card p-6">
            <p className="text-xs uppercase tracking-[0.35em] text-primary">Global Presence</p>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
              NovaBank lounges operate in New York, Singapore, Dubai, London, Tokyo, Zürich, São Paulo, and Sydney with holo-concierge suites.
            </p>
            <p className="mt-5 text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
              Coordinates
            </p>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">40.7128° N, 74.0060° W</p>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
