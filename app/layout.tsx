import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.tolius.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Tolius LLC | Full-Service Marketing Agency",
  description:
    "Tolius builds brands that dominate their market. Full-service digital marketing including social media, web design, SEO, paid ads, and reputation management. Get your free audit today.",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "Tolius LLC | Full-Service Marketing Agency",
    description:
      "Tolius builds brands that dominate their market. Full-service digital marketing including social media, web design, SEO, paid ads, and reputation management. Get your free audit today.",
    url: SITE_URL,
    siteName: "Tolius LLC",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Tolius LLC — Full-Service Marketing Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tolius LLC | Full-Service Marketing Agency",
    description:
      "Tolius builds brands that dominate their market. Full-service digital marketing including social media, web design, SEO, paid ads, and reputation management. Get your free audit today.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#business`,
      name: "Tolius LLC",
      description:
        "Tolius LLC is a full-service marketing agency offering social media management, website design, reputation management, paid advertising, and SEO.",
      url: SITE_URL,
      email: "marce@tolius.com",
      address: {
        "@type": "PostalAddress",
        addressRegion: "TX",
        addressCountry: "US",
      },
      areaServed: "US",
      sameAs: [],
    },
    {
      "@type": "MarketingAgency",
      "@id": `${SITE_URL}/#agency`,
      name: "Tolius LLC",
      url: SITE_URL,
      description:
        "Full-service digital marketing agency providing social media management, website design, reputation management, paid ads, and SEO for businesses ready to grow.",
      founder: {
        "@type": "Person",
        name: "Marcel",
      },
      serviceType: [
        "Social Media Management",
        "Website Design",
        "Reputation Management",
        "Paid Advertising",
        "Search Engine Optimization",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-background text-white">
        {children}
      </body>
    </html>
  );
}
