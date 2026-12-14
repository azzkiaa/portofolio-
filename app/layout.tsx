import type { Metadata } from "next";
import { Inter, Silkscreen } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const silkscreen = Silkscreen({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Muhammad Dzikri Azkia Ridwani | Web Developer",
  description: "Portfolio of Muhammad Dzikri Azkia Ridwani, a Web Developer & Frontend Engineer building clean, responsive websites and useful web applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${silkscreen.variable} bg-black text-white h-full antialiased`}>
      <body className="min-h-full flex flex-col selection:bg-white selection:text-black">
        {children}
      </body>
    </html>
  );
}
