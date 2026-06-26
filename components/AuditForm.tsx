"use client";

import { useState, type FormEvent } from "react";

const CALENDLY_URL = "https://calendly.com/marcel-tolius/30min";

const BUDGET_OPTIONS = [
  "Under $1,000",
  "$1,000–$2,500",
  "$2,500–$5,000",
  "$5,000–$10,000",
  "$10,000+",
];

const SOURCE_OPTIONS = ["Google Search", "Social Media", "Referral", "Cold Outreach", "Other"];

type FormState = {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  website: string;
  budget: string;
  challenge: string;
  source: string;
  website_confirm: string;
};

const initialState: FormState = {
  fullName: "",
  businessName: "",
  email: "",
  phone: "",
  website: "",
  budget: "",
  challenge: "",
  source: "",
  website_confirm: "",
};

type Errors = Partial<Record<keyof FormState, string>>;

export default function AuditForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  function update<K extends keyof FormState>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function validate(): Errors {
    const e: Errors = {};
    if (!form.fullName.trim()) e.fullName = "Full name is required.";
    if (!form.businessName.trim()) e.businessName = "Business name is required.";
    if (!form.email.trim()) {
      e.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = "Enter a valid email address.";
    }
    return e;
  }

  async function handleSubmit(ev: FormEvent) {
    ev.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="bg-[#1a1a1a] border border-[#222222] rounded-sharp p-8 text-center max-w-xl mx-auto">
        <p className="text-white text-lg font-semibold mb-4">
          We got it. Expect to hear from us within 24 hours.
        </p>
        <a
          href={CALENDLY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent underline text-sm"
        >
          Want to talk sooner? Book a time on Calendly →
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-xl mx-auto space-y-5" noValidate>
      {/* Honeypot field - hidden from humans */}
      <div style={{ display: "none" }}>
        <label htmlFor="website_confirm">Website</label>
        <input
          type="text"
          id="website_confirm"
          name="website_confirm"
          tabIndex={-1}
          autoComplete="off"
          value={form.website_confirm}
          onChange={(e) => update("website_confirm", e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="fullName" className="block text-white text-sm font-medium mb-1.5">
          Full Name <span className="text-accent">*</span>
        </label>
        <input
          id="fullName"
          name="fullName"
          type="text"
          required
          value={form.fullName}
          onChange={(e) => update("fullName", e.target.value)}
          className="w-full bg-background border border-[#222222] rounded-sharp px-4 py-3 text-white focus:outline-none focus:border-accent"
        />
        {errors.fullName && <p className="text-accent text-xs mt-1">{errors.fullName}</p>}
      </div>

      <div>
        <label htmlFor="businessName" className="block text-white text-sm font-medium mb-1.5">
          Business Name <span className="text-accent">*</span>
        </label>
        <input
          id="businessName"
          name="businessName"
          type="text"
          required
          value={form.businessName}
          onChange={(e) => update("businessName", e.target.value)}
          className="w-full bg-background border border-[#222222] rounded-sharp px-4 py-3 text-white focus:outline-none focus:border-accent"
        />
        {errors.businessName && <p className="text-accent text-xs mt-1">{errors.businessName}</p>}
      </div>

      <div>
        <label htmlFor="email" className="block text-white text-sm font-medium mb-1.5">
          Email Address <span className="text-accent">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
          className="w-full bg-background border border-[#222222] rounded-sharp px-4 py-3 text-white focus:outline-none focus:border-accent"
        />
        {errors.email && <p className="text-accent text-xs mt-1">{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="phone" className="block text-white text-sm font-medium mb-1.5">
          Phone Number
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          value={form.phone}
          onChange={(e) => update("phone", e.target.value)}
          className="w-full bg-background border border-[#222222] rounded-sharp px-4 py-3 text-white focus:outline-none focus:border-accent"
        />
      </div>

      <div>
        <label htmlFor="website" className="block text-white text-sm font-medium mb-1.5">
          Website URL
        </label>
        <input
          id="website"
          name="website"
          type="url"
          value={form.website}
          onChange={(e) => update("website", e.target.value)}
          className="w-full bg-background border border-[#222222] rounded-sharp px-4 py-3 text-white focus:outline-none focus:border-accent"
        />
      </div>

      <div>
        <label htmlFor="budget" className="block text-white text-sm font-medium mb-1.5">
          Monthly Marketing Budget
        </label>
        <select
          id="budget"
          name="budget"
          value={form.budget}
          onChange={(e) => update("budget", e.target.value)}
          className="w-full bg-background border border-[#222222] rounded-sharp px-4 py-3 text-white focus:outline-none focus:border-accent"
        >
          <option value="">Select a range</option>
          {BUDGET_OPTIONS.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="challenge" className="block text-white text-sm font-medium mb-1.5">
          What&apos;s your biggest marketing challenge right now?
        </label>
        <textarea
          id="challenge"
          name="challenge"
          maxLength={500}
          rows={4}
          value={form.challenge}
          onChange={(e) => update("challenge", e.target.value)}
          className="w-full bg-background border border-[#222222] rounded-sharp px-4 py-3 text-white focus:outline-none focus:border-accent"
        />
        <p className="text-white/30 text-xs mt-1">{form.challenge.length}/500</p>
      </div>

      <div>
        <label htmlFor="source" className="block text-white text-sm font-medium mb-1.5">
          How did you hear about us?
        </label>
        <select
          id="source"
          name="source"
          value={form.source}
          onChange={(e) => update("source", e.target.value)}
          className="w-full bg-background border border-[#222222] rounded-sharp px-4 py-3 text-white focus:outline-none focus:border-accent"
        >
          <option value="">Select an option</option>
          {SOURCE_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {status === "error" && (
        <p className="text-accent text-sm">
          Something went wrong. Email us directly at marce@tolius.com
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full bg-accent text-white font-semibold px-6 py-4 rounded-sharp hover:opacity-90 transition-opacity disabled:opacity-60"
      >
        {status === "submitting" ? "Submitting…" : "Request My Free Audit →"}
      </button>
    </form>
  );
}
