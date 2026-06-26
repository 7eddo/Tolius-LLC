const ITEMS = [
  "Social Media Management",
  "Website Design",
  "Reputation Management",
  "Paid Ads",
  "SEO",
  "Home Services",
  "Law Firms",
  "Med Spas",
  "Contractors",
  "Restaurants",
  "AI-Powered Delivery",
  "Performance-First Results",
];

export default function Ticker() {
  const content = ITEMS.join(" · ");

  return (
    <div
      className="bg-surface overflow-hidden py-4"
      role="region"
      aria-label="Services and industries we work with"
    >
      <div className="flex w-max animate-marquee whitespace-nowrap">
        <span className="text-accent/70 text-sm font-medium tracking-wide px-4">
          {content} ·
        </span>
        <span className="text-accent/70 text-sm font-medium tracking-wide px-4" aria-hidden="true">
          {content} ·
        </span>
      </div>
    </div>
  );
}
