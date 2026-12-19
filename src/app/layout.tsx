import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MR. MONEY FC USA | Independent Asake Fan Community",
  description: "From Omo Ope to the World. A premium, independent global community celebrating Asake's music, journey and culture.",
  metadataBase: new URL("https://mrmoneyfcusa-website.vercel.app"),
  openGraph: { type: "website", siteName: "MR. MONEY FC USA", title: "MR. MONEY FC USA", description: "From Omo Ope to the World. Independent Asake fan community." },
  twitter: { card: "summary_large_image" },
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#f4f0e7] focus:px-5 focus:py-3 focus:text-[#10100f]">Skip to main content</a>{children}</body></html>;
}
