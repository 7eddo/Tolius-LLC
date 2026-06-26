const CALENDLY_URL = "https://calendly.com/marcel-tolius/30min";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center justify-center bg-background overflow-hidden px-6"
      aria-label="Introduction"
    >
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.06]"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <pattern id="hex" width="56" height="100" patternUnits="userSpaceOnUse">
            <polygon
              points="28,0 56,16 56,48 28,64 0,48 0,16"
              fill="none"
              stroke="#111111"
              strokeWidth="1.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hex)" />
      </svg>

      <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center">
        <p className="text-white/50 text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase mb-6">
          Full-Service Marketing For Businesses Ready To Grow
        </p>

        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white leading-tight mb-6">
          Outmarket Everyone.
        </h1>

        <p className="text-white/80 text-base sm:text-lg max-w-[600px] mb-8">
          Tolius builds brands that dominate their market — with strategy, content,
          and technology your competition hasn&apos;t caught up to yet.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          <span className="text-accent text-xs font-semibold tracking-wide border border-[#222222] rounded-sharp px-3 py-1.5">
            90-Day Growth Guarantee
          </span>
          <span className="text-accent text-xs font-semibold tracking-wide border border-[#222222] rounded-sharp px-3 py-1.5">
            Limited Client Roster
          </span>
        </div>

        <a
          href={CALENDLY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-accent text-white font-semibold px-8 py-4 rounded-sharp hover:opacity-90 transition-opacity text-base"
        >
          Get Your Free Audit →
        </a>

        <p className="text-white/40 text-xs mt-4">
          We only take clients we know we can win for.
        </p>
      </div>
    </section>
  );
}
