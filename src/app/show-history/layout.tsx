import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Asake Concert History & Venues | MR. MONEY FC USA",
  description: "Explore documented Asake concerts, tour history, venues and performances across countries. An independent fan-curated archive.",
  alternates: { canonical: "/show-history" },
};

export default function PageLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
