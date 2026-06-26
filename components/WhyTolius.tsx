const REASONS = [
  {
    title: "AI-Powered Delivery",
    body:
      "We use AI to produce better work faster than any traditional agency. Your brand moves at a speed your competitors can't match.",
  },
  {
    title: "7 Years of Visual Storytelling",
    body:
      "Marketing starts with attention. Our creative instincts — built through years of professional photography and content production — make your brand impossible to ignore.",
  },
  {
    title: "Performance-First Model",
    body: "We tie our success to yours. We don't win unless you do.",
  },
];

export default function WhyTolius() {
  return (
    <section id="why-tolius" className="bg-surface section-pad px-6" aria-labelledby="why-heading">
      <div className="max-w-5xl mx-auto">
        <h2 id="why-heading" className="text-3xl sm:text-4xl font-bold text-white text-center mb-12">
          Why Tolius.
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {REASONS.map((r) => (
            <div key={r.title}>
              <h3 className="text-white font-bold text-lg mb-3">{r.title}</h3>
              <p className="text-white/60 text-sm">{r.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
