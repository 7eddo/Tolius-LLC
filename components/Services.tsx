const SERVICES = [
  {
    name: "Social Media Management",
    outcome:
      "Content that stops the scroll, builds your brand, and turns followers into clients.",
  },
  {
    name: "Website Design",
    outcome: "A site that does the selling before you ever pick up the phone.",
  },
  {
    name: "Reputation Management",
    outcome: "Own your online presence and turn every review into a growth asset.",
  },
  {
    name: "Paid Ads & SEO",
    outcome: "Get in front of the right people at the right time — consistently.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-background section-pad px-6" aria-labelledby="services-heading">
      <div className="max-w-5xl mx-auto">
        <h2 id="services-heading" className="text-3xl sm:text-4xl font-bold text-white text-center mb-12">
          Everything your brand needs to dominate.
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {SERVICES.map((s) => (
            <div
              key={s.name}
              className="bg-surface border-l-[3px] border-accent rounded-sharp p-6"
            >
              <h3 className="text-white font-bold text-lg mb-2">{s.name}</h3>
              <p className="text-white/60 text-sm">{s.outcome}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
