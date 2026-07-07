import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TheActionTeam | Buy or Sell With Confidence",
  description:
    "Bilingual real estate support from TheActionTeam with preferred lending guidance from Cesar Rendon.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
