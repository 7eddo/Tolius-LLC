const CALENDLY_URL = "https://calendly.com/marcel-tolius/30min";

const CHECKLIST = [
  "Your business has real revenue and real growth goals",
  "You're ready to invest seriously in your marketing",
  "You want a partner, not just a vendor",
  "You're done with agencies that disappear after onboarding",
  "You want measurable results, not vanity metrics",
  "You're ready to move fast and trust the process",
];

function CheckIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0 mt-0.5"
    >
      <path
        d="M5 12.5l4.5 4.5L19 7"
        stroke="#E05A1A"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Qualifier() {
  return (
    <section className="bg-background section-pad px-6" aria-labelledby="qualifier-heading">
      <div className="max-w-4xl mx-auto">
        <h2 id="qualifier-heading" className="text-3xl sm:text-4xl font-bold text-white text-center mb-12">
          We don&apos;t work with everyone. Here&apos;s who we do.
        </h2>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-16">
          {CHECKLIST.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <CheckIcon />
              <span className="text-white text-base">{item}</span>
            </li>
          ))}
        </ul>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-[#222222] pt-12">
          <div>
            <p className="text-white font-bold text-xl mb-4">That&apos;s me.</p>
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-accent text-white font-semibold px-6 py-3 rounded-sharp hover:opacity-90 transition-opacity"
            >
              Get Your Free Audit →
            </a>
          </div>
          <div>
            <p className="text-white/50 text-base">
              Not quite yet. We&apos;ll be here when you&apos;re ready.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
