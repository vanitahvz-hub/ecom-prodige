import type { Metadata } from "next";
import { readTheme } from "@/lib/flash";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ecom Prodige",
  description: "Panel privé d’automatisation e-commerce",
  robots: { index: false, follow: false },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const theme = await readTheme();
  return (
    <html lang="fr" data-theme={theme}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400..800&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
