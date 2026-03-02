import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Manas Tiwari — Senior HR Business Partner",
  description:
    "Senior HR Business Partner with 7+ years of experience across HR operations, employee relations, compliance, POSH, talent management, and HRIS implementation.",
  keywords: ["HR Business Partner", "HRBP", "HR Operations", "Manas Tiwari", "Senior HR"],
  authors: [{ name: "Manas Tiwari" }],
  openGraph: {
    title: "Manas Tiwari — Senior HR Business Partner",
    description: "7+ years shaping people strategy, culture, and organizational excellence.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
