import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import { Analytics } from "@vercel/analytics/react";
import { Toaster } from "@/components/ui/toaster";
import Footer from "@/components/footer";
import Script from "next/script";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Analyzr - Real-time Analytics for Modern Applications",
  description:
    "Privacy-focused website analytics and event tracking tool for developers. Monitor user journeys, capture custom events, and get real-time insights with customizable tracking and Discord notifications.",
  keywords: [
    "web analytics",
    "event tracking",
    "real-time analytics",
    "developer tools",
    "privacy focused",
    "website monitoring",
    "user tracking",
    "discord notifications",
    "performance insights",
  ],
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`bg-gradient-to-b from-black to-neutral-950 text-neutral-50 ${inter.className} antialiased`}
      >
        <Header />
        {children}
        <Analytics />
        <Toaster />
        <Footer />

        <Script
          defer
          data-domain="getanalyzr.vercel.app"
          src="https://getanalyzr.vercel.app/tracking-script.js"
        />
      </body>
    </html>
  );
}
