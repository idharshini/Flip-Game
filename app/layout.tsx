import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Flip Game — Memory Card Matching",
  description:
    "Test your memory with this neon-themed card matching game. Flip cards, find pairs, and beat your best time!",
  openGraph: {
    title: "Flip Game — Memory Card Matching",
    description: "A stunning dark-neon memory matching game built with Next.js",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${outfit.variable} font-[family-name:var(--font-outfit)] antialiased text-white`}>
        {children}
      </body>
    </html>
  );
}
