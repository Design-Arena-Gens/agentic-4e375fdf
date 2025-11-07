import "@/app/globals.css";
import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import clsx from "clsx";
import { ThemeProvider } from "@/components/theme-provider";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"]
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"]
});

export const metadata: Metadata = {
  title: "Aloha Nails AI Photoshoot Pro",
  description:
    "Generate flawless, high-fashion product photography campaigns with AI-powered styling for Aloha Nails."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={clsx("bg-brand-obsidian text-white", playfair.variable, inter.variable)}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
