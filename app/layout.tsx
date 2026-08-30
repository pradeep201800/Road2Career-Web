import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Road2Career — Clear Career Roadmaps for Students",
  description: "Explore practical career roadmaps, learn job-ready skills and build real projects for your first job.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en"><body>{children}</body></html>
  );
}
