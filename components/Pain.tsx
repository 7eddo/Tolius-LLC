const PAIN_POINTS = [
  {
    title: "You're paying an agency and seeing nothing.",
    body: "Retainers disappearing with no accountability and no results.",
  },
  {
    title: "Your brand looks like everyone else's.",
    body: "Generic content that could belong to any business in your industry.",
  },
  {
    title: "You have no idea what your marketing is actually doing.",
    body: "No clear reporting, no attribution, no ROI you can point to.",
  },
  {
    title: "Your business is ready to scale but your marketing isn't.",
    body: "You've outgrown what got you here and need a real partner.",
  },
];

export default function Pain() {
  return (
    <section className="bg-surface section-pad px-6" aria-labelledby="pain-heading">
      <div className="max-w-5xl mx-auto">
        <h2 id="pain-heading" className="text-3xl sm:text-4xl font-bold text-white text-center mb-12">
          Sound familiar?
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px sm:gap-6">
          {PAIN_POINTS.map((p) => (
            <div
              key={p.title}
              className="bg-background border border-[#222222] rounded-sharp p-6"
            >
              <h3 className="text-white font-semibold text-lg mb-2">{p.title}</h3>
              <p className="text-white/60 text-sm">{p.body}</p>
            </div>
          ))}
        </div>

        <p className="text-white/70 italic text-center mt-12">
          That&apos;s exactly why Tolius exists.
        </p>
      </div>
    </section>
  );
}
