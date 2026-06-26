const CALENDLY_URL = "https://calendly.com/marcel-tolius/30min";

export default function FinalCta() {
  return (
    <section id="contact" className="bg-accent section-pad px-6" aria-labelledby="final-cta-heading">
      <div className="max-w-2xl mx-auto text-center">
        <h2 id="final-cta-heading" className="text-3xl sm:text-4xl font-bold text-black mb-4">
          Ready to outmarket everyone?
        </h2>
        <p className="text-black text-base sm:text-lg mb-8">
          Get a free audit and find out exactly what&apos;s costing you clients right now.
        </p>
        <a
          href={CALENDLY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-white text-black font-semibold px-8 py-4 rounded-sharp hover:opacity-90 transition-opacity"
        >
          Get Your Free Audit →
        </a>
        <p className="text-black/70 text-sm mt-4">Limited spots available each month.</p>
      </div>
    </section>
  );
}
