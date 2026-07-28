import type { Metadata, Viewport } from "next";
import "./globals.css";
import { BackgroundMusic } from "@/components/ui/BackgroundMusic";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Orbital Archive｜星际观测站演示",
  description: "从海洋科学驶向人工智能未知领域的沉浸式个人宇宙。",
  openGraph: {
    title: "Orbital Archive",
    description: "Ocean Science · Artificial Intelligence · Future Exploration",
    type: "website",
    locale: "zh_CN",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Orbital Archive 星际观测站演示" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Orbital Archive",
    description: "Ocean Science · Artificial Intelligence · Future Exploration",
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#030303",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}<BackgroundMusic /></body>
    </html>
  );
}
