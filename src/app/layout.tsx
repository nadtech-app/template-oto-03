import Script from "next/script";
import type { Metadata } from "next";
import "./globals.css";
import { Header, Footer } from "@/components/sites/oh-car/Site";

export const metadata: Metadata = {
  title: { default: "OH! Car", template: "%s" },
  description: "Hệ thống mua bán ô tô OH!Car",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap" /><link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css" /><link rel="stylesheet" href="/fa-icon-size.css" /></head>
      <body suppressHydrationWarning>
        <Header />
        {children}
        <Footer />
        <Script src="/gsap-fx.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
