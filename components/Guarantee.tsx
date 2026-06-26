const CALENDLY_URL = "https://calendly.com/marcel-tolius/30min";

export default function Guarantee() {
  return (
    <section id="guarantee" className="bg-accent section-pad px-6" aria-labelledby="guarantee-heading">
      <div className="max-w-3xl mx-auto text-center">
        <h2 id="guarantee-heading" className="text-3xl sm:text-4xl font-bold text-black mb-6">
          The 90-Day Tolius Guarantee.
        </h2>
        <p className="text-black text-base sm:text-lg mb-8">
          If we don&apos;t deliver measurable growth in the first 90 days, we keep
          working — free — until we do. No fine print. No excuses. Just results.
        </p>
        <a
          href={CALENDLY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-white text-black font-semibold px-8 py-4 rounded-sharp hover:opacity-90 transition-opacity"
        >
          Hold Us to It →
        </a>
      </div>
    </section>
  );
}
