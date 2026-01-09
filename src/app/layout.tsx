import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollReveal from "@/components/ScrollReveal";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "WARP - Webflow Template Replicate",
  description: "A high-performance portfolio template",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased bg-[#f5f5f7] text-[#1a1a1a]`}>
        <ScrollReveal />
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
