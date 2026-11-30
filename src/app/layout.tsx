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
      <body suppressHydrationWarning>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
