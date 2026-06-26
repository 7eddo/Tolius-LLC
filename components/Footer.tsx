"use client";

import { useState } from "react";

const links = [
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

const LEGAL_SECTIONS = [
  {
    title: "Services",
    body: "Tolius LLC provides digital marketing services including social media management, website design, reputation management, paid advertising, and search engine optimization. All services are delivered remotely. Scope of work is defined per client agreement.",
  },
  {
    title: "Payment & Cancellation",
    body: "All retainer agreements require a signed contract. Payment is due at the start of each billing cycle. Cancellation requires 30 days written notice. Project-based work requires a 50% deposit before work begins.",
  },
  {
    title: "Results Disclaimer",
    body: "Tolius LLC makes no guarantee of specific outcomes including revenue, leads, rankings, or follower counts. The 90-day growth guarantee refers to measurable marketing activity and progress, not specific financial results. Individual results vary based on industry, market conditions, budget, and client cooperation.",
  },
  {
    title: "Intellectual Property",
    body: "All creative work produced by Tolius LLC remains the property of Tolius LLC until payment is received in full. Upon full payment the client owns all deliverables. Tolius LLC reserves the right to use completed work in its portfolio unless otherwise agreed in writing.",
  },
];

export default function Footer() {
  const [legalOpen, setLegalOpen] = useState(false);

  return (
    <footer className="bg-background px-6 pt-16 pb-10" aria-label="Site footer">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-8 pb-10 border-b border-[#222222]">
          <div className="flex items-center gap-2">
            <span className="block w-5 h-5 bg-accent" aria-hidden="true" />
            <span className="text-white font-bold tracking-widest">TOLIUS</span>
          </div>

          <ul className="flex items-center gap-6">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-white/70 hover:text-white text-sm">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <a href="mailto:marce@tolius.com" className="text-white/70 hover:text-white text-sm">
              marce@tolius.com
            </a>
            <a href="#" aria-label="Tolius on Instagram" className="text-white/70 hover:text-white">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
            </a>
            <a href="#" aria-label="Tolius on LinkedIn" className="text-white/70 hover:text-white">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" />
                <path d="M7 10v7M7 7.5v.01M11 17v-4.5a2 2 0 0 1 4 0V17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </a>
            <a href="#" aria-label="Tolius on X" className="text-white/70 hover:text-white">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 4l16 16M20 4L4 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </a>
          </div>
        </div>

        <div className="text-center pt-8">
          <p className="text-white/40 text-sm">© 2026 Tolius LLC. All rights reserved.</p>
          <button
            type="button"
            onClick={() => setLegalOpen((v) => !v)}
            aria-expanded={legalOpen}
            className="text-white/50 hover:text-white text-sm underline mt-2"
          >
            Legal & Terms
          </button>
        </div>

        {legalOpen && (
          <div className="mt-8 bg-[#1a1a1a] border border-[#222222] rounded-sharp p-8 animate-accordion">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-white text-2xl font-bold">Terms & Legal</h2>
              <button
                type="button"
                onClick={() => setLegalOpen(false)}
                aria-label="Close legal panel"
                className="text-white"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <div className="space-y-8">
              {LEGAL_SECTIONS.map((s) => (
                <div key={s.title}>
                  <h3 className="text-white font-bold text-base mb-2">{s.title}</h3>
                  <p className="text-white/60 text-sm">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </footer>
  );
}
