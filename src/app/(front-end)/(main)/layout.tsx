import type { Metadata } from "next";
import { Viewport } from "next";
import { Montserrat, Ephesis } from "next/font/google";
import "../globals.css";
import Header from "../../components/common/header";
import Footer from "../../components/common/footer";
import "@/styles/custom.scss";
import { cookies } from "next/headers";
import SessionTimeoutProvider from "@/app/components/providers/SessionTimeoutProvider";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import SmoothScroll from "@/app/components/smoothScroll/SmoothScroll";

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
    "Stop guessing what's holding you back. Get clear, …y stage and unlock the next level of performance.",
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
  const cookieStore = await cookies();
  const session = cookieStore.get("user_session")?.value;

  const isLoggedIn = !!session;

  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${ephesis.variable} ${montserrat.className} antialiased`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <SmoothScroll />
        <header>
          <Header isLoggedIn={isLoggedIn} />
        </header>
        <main className="lyt-main">
          <SessionTimeoutProvider>{children}</SessionTimeoutProvider>
        </main>
        <footer>
          <Footer />
        </footer>
        <GoogleAnalytics gaId="G-TKKLWWR8GS" />
      </body>
      <GoogleTagManager gtmId="GTM-K95J6XL3" />
    </html>
  );
}
