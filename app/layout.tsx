
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BriefReady | Briefs Made Clear",
  description:
    "Turn unclear client messages into clear, actionable project briefs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
