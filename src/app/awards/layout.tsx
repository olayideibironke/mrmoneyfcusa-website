import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Asake Awards & Nominations | MR. MONEY FC USA",
  description: "Browse a sourced, fan-curated record of Asake award wins and nominations, searchable by year and recognition.",
  alternates: { canonical: "/awards" },
};

export default function PageLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
