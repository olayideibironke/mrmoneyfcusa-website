import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Asake Albums & Live Performances Archive | MR. MONEY FC USA",
  description: "Explore a fan-curated archive of Asake albums, performances and concert videos, with searchable venues and official video links.",
  alternates: { canonical: "/archive" },
};

export default function PageLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
