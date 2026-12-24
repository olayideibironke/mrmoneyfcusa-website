import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MR. MONEY FC USA | Independent Asake Fan Community",
  description: "From Omo Ope to the World. A premium, independent global community celebrating Asake's music, journey and culture.",
  metadataBase: new URL("https://www.mrmoneyfcusa.com"),
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "https://www.mrmoneyfcusa.com", siteName: "MR. MONEY FC USA", title: "MR. MONEY FC USA | Independent Asake Fan Community", description: "Asake music, albums, awards, concerts and fan community. From Omo Ope to the World." },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "MR. MONEY FC USA",
    url: "https://www.mrmoneyfcusa.com",
    description: "Independent, unofficial fan community celebrating Asake\u0027s music, concerts, awards and career.",
  };
  return <html lang="en"><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} /><a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#f4f0e7] focus:px-5 focus:py-3 focus:text-[#10100f]">Skip to main content</a>{children}</body></html>;
}
