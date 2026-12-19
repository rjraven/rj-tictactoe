import type { Metadata, Viewport } from "next";
import "@fontsource-variable/caveat";
import "@fontsource/patrick-hand";
import "./globals.css";

export const metadata: Metadata = {
  title: "RJ's Tic-Tac-Toe",
  description: "A Cebu summer Tic-Tac-Toe in watercolor: 🥭 Mango vs 🥥 Coconut. Built by RJ Raven Lariosa.",
};

export const viewport: Viewport = {
  themeColor: "#fbf6ec",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
