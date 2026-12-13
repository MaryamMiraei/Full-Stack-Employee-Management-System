import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl =
  "https://quick-esm-employee-management-system.m-miraei94.workers.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "QuickESM | Employee Management System",
    template: "%s | QuickESM",
  },

  description:
    "A modern Employee Management System built with Next.js, TypeScript, and Cloudflare D1. Featuring role-based authentication and employee management.",

  applicationName: "QuickESM",

  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "QuickESM",
    title: "QuickESM | Employee Management System",
    description:
      "A modern Employee Management System with role-based authentication and employee management.",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "QuickESM Employee Management System",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "QuickESM | Employee Management System",
    description:
      "A modern Employee Management System built with Next.js and Cloudflare D1.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
