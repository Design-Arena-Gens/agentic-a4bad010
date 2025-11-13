import Link from "next/link";
import { Logo } from "@/components/logo";

const footerLinks = [
  {
    title: "Company",
    links: [
      { label: "About", href: "/innovation" },
      { label: "Leadership", href: "/innovation#leadership" },
      { label: "Careers", href: "/careers" }
    ]
  },
  {
    title: "Solutions",
    links: [
      { label: "Digital Banking", href: "/services#digital" },
      { label: "Wealth Management", href: "/services#wealth" },
      { label: "Global Payments", href: "/services#payments" }
    ]
  },
  {
    title: "Resources",
    links: [
      { label: "Security Center", href: "/security" },
      { label: "Support", href: "/contact" },
      { label: "Status", href: "https://status.novabank.com" }
    ]
  }
];

export function SiteFooter() {
  return (
    <footer className="relative mt-24 border-t border-slate-200/60 py-16 dark:border-slate-800/60">
      <div className="absolute inset-x-0 top-0 -translate-y-1/2">
        <div className="mx-auto h-32 w-32 rounded-full bg-gradient-accent opacity-30 blur-3xl" />
      </div>
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 md:grid-cols-[1.2fr,1fr,1fr,1fr]">
        <div>
          <Logo />
          <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
            NovaBank pioneers adaptive finance with quantum-level security and real-time wealth intelligence for global citizens.
          </p>
          <div className="mt-6 flex gap-3">
            {[
              {
                label: "LinkedIn",
                href: "https://linkedin.com",
                icon: (
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.784 1.764-1.75 1.764zm13.5 11.268h-3v-5.604c0-1.337-.027-3.059-1.865-3.059-1.865 0-2.152 1.456-2.152 2.962v5.701h-3v-10h2.881v1.367h.041c.401-.76 1.379-1.562 2.838-1.562 3.036 0 3.6 2 3.6 4.597v5.598z" />
                  </svg>
                )
              },
              {
                label: "Twitter",
                href: "https://twitter.com",
                icon: (
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M23.954 4.569c-.885.389-1.83.654-2.825.775 1.014-.611 1.794-1.574 2.163-2.723-.949.564-2.005.974-3.127 1.195-.897-.959-2.173-1.559-3.591-1.559-2.717 0-4.92 2.203-4.92 4.917 0 .39.045.765.127 1.124-4.087-.205-7.713-2.163-10.141-5.144-.422.722-.664 1.561-.664 2.475 0 1.709.87 3.213 2.19 4.096-.807-.026-1.566-.248-2.229-.616v.061c0 2.388 1.698 4.384 3.946 4.835-.414.111-.849.171-1.296.171-.314 0-.615-.03-.916-.086.631 1.953 2.445 3.377 4.6 3.417-1.68 1.318-3.809 2.105-6.102 2.105-.397 0-.79-.023-1.17-.067 2.189 1.401 4.768 2.221 7.557 2.221 9.054 0 14-7.496 14-13.986 0-.21 0-.42-.015-.63.961-.695 1.8-1.562 2.46-2.549z" />
                  </svg>
                )
              }
            ].map(link => (
              <Link
                key={link.label}
                href={link.href}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/50 text-slate-600 shadow-soft transition hover:-translate-y-1 hover:text-primary dark:border-slate-800/50 dark:bg-slate-900/60 dark:text-slate-300"
              >
                <span className="sr-only">{link.label}</span>
                {link.icon}
              </Link>
            ))}
          </div>
        </div>
        {footerLinks.map(section => (
          <div key={section.title}>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {section.title}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
              {section.links.map(item => (
                <li key={item.label}>
                  <Link className="transition hover:text-primary" href={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-16 border-t border-slate-200/40 pt-8 text-center text-xs text-slate-500 dark:border-slate-800/40 dark:text-slate-500">
        © {new Date().getFullYear()} NovaBank. Quantum-secured. All rights reserved.
      </div>
    </footer>
  );
}
