import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI时代的巨大希望",
  description: "一个野生独立创造者的 21 天 · 滚动驱动的网页电影",
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="antialiased">
      <body>{children}</body>
    </html>
  );
}
