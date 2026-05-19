import type { Metadata } from "next";
import { Viewport } from "next";
import { Montserrat, Ephesis } from "next/font/google";
import "../globals.css";
import "@/styles/custom.scss";

import SessionTimeoutProvider from "@/app/components/providers/SessionTimeoutProvider";

import HeaderProvider from "@/app/components/providers/HeaderProvider";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

const ephesis = Ephesis({
  variable: "--font-ephesis",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TeamSignal - Break Free from Leadership Plateaus",
  description:
    "Stop guessing what's holding you back. Get clear, actionable insights from those who work with you every day",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  // userScalable: false, // Optional: strictly prevents user from manual pinching
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${ephesis.variable} ${montserrat.className} antialiased`}
    >
      <body>
        <header>
          <HeaderProvider />
        </header>
        <main className="lyt-login ">
          <SessionTimeoutProvider>{children}</SessionTimeoutProvider>
        </main>
        <GoogleAnalytics gaId="G-TKKLWWR8GS" />
      </body>
      <GoogleTagManager gtmId="GTM-K95J6XL3" />
    </html>
  );
}
