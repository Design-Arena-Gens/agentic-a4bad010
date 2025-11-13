import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Inter, Poppins } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-poppins" });

export const metadata: Metadata = {
  title: "NovaBank | Futuristic Digital Banking",
  description: "Experience the future of banking with NovaBank's immersive digital platform.",
  openGraph: {
    title: "NovaBank | Futuristic Digital Banking",
    description: "Experience banking ahead of its time.",
    url: "https://agentic-a4bad010.vercel.app",
    siteName: "NovaBank"
  },
  twitter: {
    card: "summary_large_image",
    title: "NovaBank",
    description: "Experience banking ahead of its time."
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${poppins.variable} bg-white text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100`}>
        <ThemeProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
