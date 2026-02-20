import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rent or Buy Calculator — Compare the Financial Outcome",
  description:
    "A comprehensive rent vs buy calculator with country-specific tax rules, live mortgage rates, and detailed financial modeling.",
  openGraph: {
    title: "Rent or Buy Calculator",
    description: "Should you rent or buy? Compare net worth outcomes over time.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
