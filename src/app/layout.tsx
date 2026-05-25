import type { Metadata } from "next";
import { Teko, Inter } from "next/font/google";
import "./globals.css";
import CustomCursor from "./CustomCursor";
import AuthHandler from "@/components/AuthHandler";

const teko = Teko({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "HeroFit — Elite Performance Club",
  description:
    "Elite strength systems, recovery science, and high-performance coaching. Join 5,000+ athletes at HeroFit.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${teko.variable} ${inter.variable}`}
      style={{ scrollBehavior: "smooth" }}
    >
      <body className="bg-void text-white antialiased micro-grid">
        <CustomCursor />
        <AuthHandler />
        {children}
      </body>
    </html>
  );
}
