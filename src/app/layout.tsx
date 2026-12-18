import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MR. MONEY FC USA | Independent Asake Fan Community",
  description: "From Omo Ope to the World. A premium, independent global community celebrating Asake's music, journey and culture.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
