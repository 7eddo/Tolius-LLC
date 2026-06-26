"use client";

import { useEffect, useState } from "react";

const CALENDLY_URL = "https://calendly.com/marcel-tolius/30min";

const links = [
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-background border-b border-border" : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4"
      >
        <a href="#top" className="flex items-center gap-2" aria-label="Tolius home">
          <span
            className="block w-6 h-6 bg-accent"
            aria-hidden="true"
          />
          <span className="text-white font-bold tracking-widest text-lg">
            TOLIUS
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-white/80 hover:text-white text-sm tracking-wide"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={CALENDLY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-block bg-accent text-white text-sm font-semibold px-5 py-2.5 rounded-sharp hover:opacity-90 transition-opacity"
        >
          Get Your Free Audit
        </a>

        <button
          type="button"
          className="md:hidden text-white"
          aria-label="Open menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M3 6h18M3 12h18M3 18h18" stroke="white" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </nav>

      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-background flex flex-col">
          <div className="flex items-center justify-between px-6 py-4">
            <span className="text-white font-bold tracking-widest text-lg">TOLIUS</span>
            <button
              type="button"
              aria-label="Close menu"
              className="text-white"
              onClick={() => setMenuOpen(false)}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" stroke="white" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <ul className="flex flex-col items-center justify-center gap-8 flex-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-white text-2xl font-semibold"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="bg-accent text-white font-semibold px-6 py-3 rounded-sharp"
              >
                Get Your Free Audit
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
