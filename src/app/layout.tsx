import type { Metadata } from "next";
import "./globals.css";
import { Header, Footer } from "@/components/sites/oh-car/Site";
export const metadata: Metadata = { title: { default: "OH! Car", template: "%s | OH! Car" }, description: "Hệ thống mua bán ô tô OH!Car", icons: { icon: "/sites/oh-car/img/icon-0e20c9c4.webp" } };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="vi" suppressHydrationWarning><head><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/><link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;600;700&display=swap" rel="stylesheet"/></head><body suppressHydrationWarning><Header/>{children}<Footer/></body></html>; }
