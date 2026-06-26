const CALENDLY_URL = "https://calendly.com/marcel-tolius/30min";

const ITEMS = [
  {
    title: "A clear diagnosis",
    body:
      "We review your current marketing and identify exactly what's working, what isn't, and what's costing you clients right now.",
  },
  {
    title: "A competitive snapshot",
    body:
      "We look at what your top competitors are doing and where you have room to take ground.",
  },
  {
    title: "A custom growth plan",
    body: "You leave with a clear picture of what Tolius would do differently — and why.",
  },
];

export default function AuditValue() {
  return (
    <section className="bg-surface section-pad px-6" aria-labelledby="audit-value-heading">
      <div className="max-w-5xl mx-auto">
        <h2 id="audit-value-heading" className="text-3xl sm:text-4xl font-bold text-white text-center mb-12">
          What you get in your free audit.
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-12">
          {ITEMS.map((item) => (
            <div key={item.title}>
              <h3 className="text-white font-bold text-lg mb-3">{item.title}</h3>
              <p className="text-white/60 text-sm">{item.body}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-white/70 mb-6">No pitch. No pressure. Just a plan.</p>
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-accent text-white font-semibold px-8 py-4 rounded-sharp hover:opacity-90 transition-opacity"
          >
            Get Your Free Audit →
          </a>
        </div>
      </div>
    </section>
  );
}
