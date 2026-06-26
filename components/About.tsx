export default function About() {
  return (
    <section id="about" className="bg-background section-pad px-6" aria-labelledby="about-heading">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 id="about-heading" className="text-3xl sm:text-4xl font-bold text-white mb-6">
            About the Founder.
          </h2>
          <div className="text-white/70 text-base space-y-4">
            <p>
              Marcel is a 20-year-old entrepreneur, marketing strategist, and founder
              of Tolius LLC. What started as a passion for photography at 13 evolved
              into a professional career that has taken him into executive roles in
              marketing at law firms, hotels, and businesses across multiple industries.
            </p>
            <p>
              Marcel has managed social media accounts generating millions of views per
              month, developed brand strategies for businesses ranging from local
              service companies to national clients, and built a reputation as someone
              who understands both the creative and business sides of marketing.
            </p>
            <p>
              He founded Tolius with one mission: to build a marketing firm that
              actually delivers — one that treats every client&apos;s business like
              its own and measures success by real outcomes, not vanity metrics.
            </p>
            <p>
              Marcel studies Marketing at the University of Texas at Arlington, where
              he is also developing his public speaking career. Tolius is built on the
              belief that great marketing changes businesses, and great businesses
              change lives.
            </p>
          </div>
          <p className="text-white/40 text-sm mt-6">Built in Texas. Built to scale.</p>
        </div>

        <div
          className="relative aspect-square w-full rounded-sharp border border-[#222222] bg-surface overflow-hidden"
          role="img"
          aria-label="Abstract geometric graphic representing Tolius brand identity"
        >
          <svg className="absolute inset-0 w-full h-full opacity-20" aria-hidden="true">
            <defs>
              <pattern id="tri" width="48" height="48" patternUnits="userSpaceOnUse">
                <polygon points="24,4 44,40 4,40" fill="none" stroke="#E05A1A" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#tri)" />
          </svg>
        </div>
      </div>
    </section>
  );
}
