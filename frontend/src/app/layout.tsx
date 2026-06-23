import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Instant Website Agency",
  description:
    "Autonomous SaaS for finding local businesses with poor websites, building demos, and booking sales calls on autopilot.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}