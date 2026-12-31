import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { BrowserSetup } from "@/components/browser-setup";
import { NAME } from "@/lib/site";
import "./globals.css";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

// Titles depend on saved data, so each page sets its own with <PageTitle>.
export const metadata: Metadata = {
  applicationName: NAME,
  description: "Price extra client requests and get a clear answer before the work starts.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} antialiased`}>
      <body><BrowserSetup />{children}</body>
    </html>
  );
}
